import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';
import { TwilioService } from './twilio.service';
import { TemplatesService } from './templates.service';

@Injectable()
export class CampaignsService {
  constructor(
    private prisma: PrismaService,
    private twilioService: TwilioService,
    private templatesService: TemplatesService,
  ) {}

  async create(
    params: {
      name: string;
      type: string; // SMS, WHATSAPP, VOICE
      templateId?: string;
      scheduleTime?: string;
      filters?: any; // E.g. { segmentId: '...' }
    },
    companyId: string
  ) {
    return this.prisma.campaign.create({
      data: {
        companyId,
        name: params.name,
        type: params.type,
        status: 'DRAFT',
        templateId: params.templateId || null,
        scheduleTime: params.scheduleTime ? new Date(params.scheduleTime) : null,
        filters: params.filters || {},
      },
    });
  }

  async triggerCampaign(campaignId: string, companyId: string) {
    const campaign = await this.prisma.campaign.findFirst({
      where: { id: campaignId, companyId },
      include: { template: true },
    });

    if (!campaign) throw new NotFoundException('Campaign not found');
    if (campaign.status === 'RUNNING' || campaign.status === 'COMPLETED') {
      throw new BadRequestException('Campaign is already running or completed.');
    }

    // Update status to Running
    await this.prisma.campaign.update({
      where: { id: campaignId },
      data: { status: 'RUNNING' },
    });

    // Compile targets list
    let targetCustomers: any[] = [];
    let filterObj: any = {};
    try {
      filterObj = typeof campaign.filters === 'string' ? JSON.parse(campaign.filters as string) : campaign.filters;
    } catch (e) {
      filterObj = {};
    }

    if (filterObj?.segmentId) {
      const segment = await this.prisma.segment.findUnique({
        where: { id: filterObj.segmentId },
      });

      if (segment) {
        if (segment.type === 'STATIC') {
          const mappings = await this.prisma.customerSegment.findMany({
            where: { segmentId: segment.id },
            include: { customer: true },
          });
          targetCustomers = mappings.map((m) => m.customer).filter((c) => !c.deletedAt && !c.isArchived);
        } else {
          // Dynamic segment fallback
          targetCustomers = await this.prisma.customer.findMany({
            where: { companyId, deletedAt: null, isArchived: false },
          });
        }
      }
    } else {
      // Default: all non-archived customers
      targetCustomers = await this.prisma.customer.findMany({
        where: { companyId, deletedAt: null, isArchived: false },
      });
    }

    // Execute async dispatch mapping (represented sequentially to monitor stats)
    let sent = 0;
    let failed = 0;

    for (const customer of targetCustomers) {
      // Check if phone or email exists depending on communication type
      const destination = campaign.type === 'WHATSAPP' ? customer.whatsappNumber || customer.phone : customer.phone;

      if (!destination) {
        failed++;
        await this.prisma.campaignMessage.create({
          data: {
            campaignId,
            customerId: customer.id,
            status: 'FAILED',
            errorMessage: 'Destination phone number missing',
          },
        });
        continue;
      }

      // Render content
      let renderedContent = campaign.template
        ? (await this.templatesService.render(campaign.templateId!, customer.id, companyId)).rendered
        : `Hello ${customer.firstName}, this is a broadcast message from our platform.`;

      try {
        let result: any;
        if (campaign.type === 'SMS') {
          result = await this.twilioService.sendSMS(companyId, destination, renderedContent);
        } else if (campaign.type === 'WHATSAPP') {
          result = await this.twilioService.sendWhatsApp(companyId, destination, renderedContent);
        } else if (campaign.type === 'VOICE') {
          result = await this.twilioService.makeCall(companyId, destination, renderedContent);
        }

        sent++;
        // Save Communication Log
        const comm = await this.prisma.communication.create({
          data: {
            companyId,
            customerId: customer.id,
            type: campaign.type,
            direction: 'OUTBOUND',
            status: 'SENT',
            content: renderedContent,
            twilioSid: result.sid,
          },
        });

        await this.prisma.campaignMessage.create({
          data: {
            campaignId,
            customerId: customer.id,
            status: 'SENT',
          },
        });

        // Record Activity
        await this.prisma.activity.create({
          data: {
            companyId,
            customerId: customer.id,
            type: campaign.type === 'SMS' ? 'SMS_SENT' : campaign.type === 'WHATSAPP' ? 'WHATSAPP_SENT' : 'CALL_MADE',
            description: `Campaign message broadcasted successfully via ${campaign.type}`,
          },
        });
      } catch (err: any) {
        failed++;
        await this.prisma.campaignMessage.create({
          data: {
            campaignId,
            customerId: customer.id,
            status: 'FAILED',
            errorMessage: err.message || 'Delivery error',
          },
        });
      }
    }

    await this.prisma.campaign.update({
      where: { id: campaignId },
      data: {
        status: 'COMPLETED',
        sentCount: sent,
        failedCount: failed,
        deliveredCount: sent, // Assumed delivered for initial status
      },
    });

    return {
      success: true,
      message: 'Campaign processed successfully',
      sent,
      failed,
    };
  }

  async list(companyId: string) {
    return this.prisma.campaign.findMany({
      where: { companyId },
      orderBy: { createdAt: 'desc' },
      include: { template: true },
    });
  }

  async getAnalytics(id: string, companyId: string) {
    const campaign = await this.prisma.campaign.findFirst({
      where: { id, companyId },
      include: {
        messages: {
          include: {
            customer: { select: { id: true, fullName: true, phone: true } },
          },
        },
      },
    });

    if (!campaign) throw new NotFoundException('Campaign not found');

    return campaign;
  }

  async updateStatus(id: string, status: string, companyId: string) {
    const campaign = await this.prisma.campaign.findFirst({
      where: { id, companyId },
    });

    if (!campaign) throw new NotFoundException('Campaign not found');

    return this.prisma.campaign.update({
      where: { id },
      data: { status },
    });
  }
}
