import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';
import { ConnectGeminiDto } from './dto/connect-gemini.dto';
import { ConnectMsg91Dto } from './dto/connect-msg91.dto';
import { ConnectWhatsappDto } from './dto/connect-whatsapp.dto';
import { ConnectTwilioDto } from './dto/connect-twilio.dto';

@Injectable()
export class IntegrationsService {
  constructor(private prisma: PrismaService) {}

  async connectGemini(dto: ConnectGeminiDto, companyId: string, userId: string) {
    return this.upsertConnection(companyId, 'GEMINI', { apiKey: dto.apiKey }, userId);
  }

  async connectMsg91(dto: ConnectMsg91Dto, companyId: string, userId: string) {
    return this.upsertConnection(companyId, 'MSG91', { authKey: dto.authKey, senderId: dto.senderId }, userId);
  }

  async connectWhatsapp(dto: ConnectWhatsappDto, companyId: string, userId: string) {
    return this.upsertConnection(companyId, 'META_WHATSAPP', { accessToken: dto.accessToken, appId: dto.appId, appSecret: dto.appSecret }, userId);
  }

  async connectTwilio(dto: ConnectTwilioDto, companyId: string, userId: string) {
    return this.upsertConnection(companyId, 'TWILIO', { accountSid: dto.accountSid, authToken: dto.authToken, phoneNumberSid: dto.phoneNumberSid }, userId);
  }

  async getConnections(companyId: string) {
    const connections = await this.prisma.providerConnection.findMany({
      where: { companyId },
      select: {
        id: true,
        provider: true,
        createdAt: true,
        updatedAt: true,
        config: true,
      },
    });

    return connections.map((conn) => {
      const config = conn.config as any;
      const maskedConfig: any = {};
      if (config) {
        Object.keys(config).forEach((key) => {
          const val = config[key];
          if (typeof val === 'string') {
            maskedConfig[key] = val.length > 8 ? `${val.substring(0, 4)}...${val.substring(val.length - 4)}` : '••••••••';
          } else {
            maskedConfig[key] = val;
          }
        });
      }
      return {
        ...conn,
        config: maskedConfig,
      };
    });
  }

  private async upsertConnection(companyId: string, provider: string, config: any, userId: string) {
    if (!companyId) {
      throw new BadRequestException('User is not linked to any company. Onboarding required.');
    }

    const conn = await this.prisma.providerConnection.upsert({
      where: {
        companyId_provider: {
          companyId,
          provider,
        },
      },
      update: { config },
      create: {
        companyId,
        provider,
        config,
      },
    });

    await this.prisma.auditLog.create({
      data: {
        userId,
        action: `PROVIDER_CONNECTED_${provider}`,
        details: `Saved connection credentials for ${provider}`,
      },
    });

    return {
      success: true,
      message: `${provider} credentials saved successfully`,
      id: conn.id,
    };
  }
}
