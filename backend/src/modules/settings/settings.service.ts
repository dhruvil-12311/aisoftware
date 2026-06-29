import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';
import { ChangePasswordDto } from './dto/change-password.dto';
import { CreateApiKeyDto } from './dto/create-api-key.dto';
import * as bcrypt from 'bcrypt';
import * as crypto from 'crypto';

@Injectable()
export class SettingsService {
  constructor(private prisma: PrismaService) {}

  async changePassword(dto: ChangePasswordDto, userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      throw new BadRequestException('User not found');
    }

    const isMatch = await bcrypt.compare(dto.currentPassword, user.password);
    if (!isMatch) {
      throw new BadRequestException('Current password does not match');
    }

    const hashedPassword = await bcrypt.hash(dto.newPassword, 10);
    await this.prisma.user.update({
      where: { id: userId },
      data: { password: hashedPassword },
    });

    await this.prisma.auditLog.create({
      data: {
        userId,
        action: 'PASSWORD_CHANGED',
        details: 'User changed password from profile settings',
      },
    });

    return { success: true, message: 'Password changed successfully' };
  }

  async listApiKeys(companyId: string) {
    const keys = await this.prisma.apiKey.findMany({
      where: { companyId },
      select: {
        id: true,
        key: true,
        name: true,
        createdAt: true,
        expiresAt: true,
      },
    });

    return keys.map((k) => ({
      id: k.id,
      name: k.name,
      createdAt: k.createdAt,
      expiresAt: k.expiresAt,
      key: `ncx_live_••••${k.key.substring(k.key.length - 4)}`,
    }));
  }

  async createApiKey(dto: CreateApiKeyDto, companyId: string, userId: string) {
    if (!companyId) {
      throw new BadRequestException('User has no company linked');
    }

    const generatedKey = `ncx_live_${crypto.randomBytes(24).toString('hex')}`;

    const keyRecord = await this.prisma.apiKey.create({
      data: {
        name: dto.name,
        key: generatedKey,
        companyId,
        userId,
        expiresAt: dto.expiresAt ? new Date(dto.expiresAt) : null,
      },
    });

    await this.prisma.auditLog.create({
      data: {
        userId,
        action: 'API_KEY_CREATED',
        details: `Created API key '${dto.name}'`,
      },
    });

    return {
      success: true,
      message: 'API Key created successfully',
      apiKey: {
        id: keyRecord.id,
        name: keyRecord.name,
        key: generatedKey,
        createdAt: keyRecord.createdAt,
        expiresAt: keyRecord.expiresAt,
      },
    };
  }

  async deleteApiKey(id: string, companyId: string, userId: string) {
    const key = await this.prisma.apiKey.findFirst({
      where: { id, companyId },
    });

    if (!key) {
      throw new BadRequestException('API Key not found');
    }

    await this.prisma.apiKey.delete({
      where: { id },
    });

    await this.prisma.auditLog.create({
      data: {
        userId,
        action: 'API_KEY_REVOKED',
        details: `Revoked API key '${key.name}'`,
      },
    });

    return { success: true, message: 'API Key successfully revoked' };
  }

  async getAuditLogs(userId: string) {
    const logs = await this.prisma.auditLog.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      take: 20,
    });
    return { success: true, logs };
  }

  async updateProfile(userId: string, name: string) {
    const user = await this.prisma.user.update({
      where: { id: userId },
      data: { name },
      select: { id: true, name: true, email: true },
    });
    return { success: true, user };
  }
}
