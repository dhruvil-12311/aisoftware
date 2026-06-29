import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';

@Injectable()
export class NotificationsService {
  constructor(private prisma: PrismaService) {}

  async create(title: string, message: string, userId: string, companyId: string) {
    return this.prisma.notification.create({
      data: {
        companyId,
        userId,
        title,
        message,
        isRead: false,
      },
    });
  }

  async list(userId: string, companyId: string) {
    return this.prisma.notification.findMany({
      where: { userId, companyId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async markAsRead(id: string, userId: string, companyId: string) {
    const notif = await this.prisma.notification.findFirst({
      where: { id, userId, companyId },
    });

    if (!notif) throw new NotFoundException('Notification not found');

    return this.prisma.notification.update({
      where: { id },
      data: { isRead: true },
    });
  }

  async markAllRead(userId: string, companyId: string) {
    await this.prisma.notification.updateMany({
      where: { userId, companyId, isRead: false },
      data: { isRead: true },
    });

    return { success: true, message: 'All notifications marked as read' };
  }

  async getUnreadCount(userId: string, companyId: string) {
    const count = await this.prisma.notification.count({
      where: { userId, companyId, isRead: false },
    });

    return { count };
  }
}
