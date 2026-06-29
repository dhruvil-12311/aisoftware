import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';

@Injectable()
export class DashboardService {
  constructor(private prisma: PrismaService) {}

  async getMetrics(companyId: string) {
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const [
      totalCustomers,
      newCustomers,
      activeCustomers,
      inactiveCustomers,
      totalCampaigns,
      totalSms,
      totalWhatsapp,
      totalCalls,
      recentActivities,
      tags,
      segments
    ] = await Promise.all([
      // Total customers count
      this.prisma.customer.count({
        where: { companyId, deletedAt: null, isArchived: false },
      }),
      // New customers (past 30 days)
      this.prisma.customer.count({
        where: {
          companyId,
          deletedAt: null,
          isArchived: false,
          createdAt: { gte: thirtyDaysAgo },
        },
      }),
      // Active customers
      this.prisma.customer.count({
        where: { companyId, status: 'ACTIVE', deletedAt: null },
      }),
      // Inactive customers
      this.prisma.customer.count({
        where: { companyId, status: 'INACTIVE', deletedAt: null },
      }),
      // Campaigns total count
      this.prisma.campaign.count({
        where: { companyId },
      }),
      // SMS Count
      this.prisma.communication.count({
        where: { companyId, type: 'SMS' },
      }),
      // WhatsApp Count
      this.prisma.communication.count({
        where: { companyId, type: 'WHATSAPP' },
      }),
      // Voice Calls Count
      this.prisma.communication.count({
        where: { companyId, type: 'VOICE' },
      }),
      // Recent activity logs
      this.prisma.activity.findMany({
        where: { companyId },
        orderBy: { createdAt: 'desc' },
        take: 10,
        include: {
          customer: { select: { id: true, fullName: true } },
          user: { select: { name: true } },
        },
      }),
      // Tags distribution
      this.prisma.tag.findMany({
        where: { companyId },
        take: 5,
        include: {
          _count: { select: { customers: true } },
        },
        orderBy: {
          customers: { _count: 'desc' },
        },
      }),
      // Segments distribution
      this.prisma.segment.findMany({
        where: { companyId },
        take: 5,
        orderBy: { createdAt: 'desc' },
      })
    ]);

    // Simple growth calculation
    const growth = totalCustomers > 0 ? parseFloat(((newCustomers / totalCustomers) * 100).toFixed(1)) : 0.0;

    return {
      success: true,
      metrics: {
        totalCustomers,
        newCustomers,
        activeCustomers,
        inactiveCustomers,
        growth,
        totalCampaigns,
        communication: {
          smsSent: totalSms,
          whatsappSent: totalWhatsapp,
          callsMade: totalCalls,
        },
      },
      topTags: tags.map((t) => ({ name: t.name, color: t.color, count: t._count.customers })),
      topSegments: segments.map((s) => ({ id: s.id, name: s.name, type: s.type })),
      recentActivity: recentActivities.map((a) => ({
        id: a.id,
        type: a.type,
        description: a.description,
        customerName: a.customer?.fullName || 'System',
        operatorName: a.user?.name || 'System',
        createdAt: a.createdAt,
      })),
    };
  }
}
