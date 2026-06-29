import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';

@Injectable()
export class TasksService {
  constructor(private prisma: PrismaService) {}

  async create(
    params: {
      customerId?: string;
      title: string;
      description?: string;
      dueDate?: string;
      priority?: string;
      assignedTo?: string;
    },
    companyId: string
  ) {
    return this.prisma.task.create({
      data: {
        companyId,
        customerId: params.customerId || null,
        title: params.title,
        description: params.description || null,
        dueDate: params.dueDate ? new Date(params.dueDate) : null,
        priority: params.priority || 'MEDIUM',
        status: 'PENDING',
        assignedTo: params.assignedTo || null,
        comments: JSON.stringify([]),
      },
    });
  }

  async update(
    id: string,
    params: {
      title?: string;
      description?: string;
      dueDate?: string;
      priority?: string;
      status?: string;
      assignedTo?: string;
    },
    companyId: string
  ) {
    const task = await this.prisma.task.findFirst({
      where: { id, companyId },
    });

    if (!task) throw new NotFoundException('Task not found');

    const data: any = { ...params };
    if (params.dueDate) data.dueDate = new Date(params.dueDate);

    return this.prisma.task.update({
      where: { id },
      data,
    });
  }

  async addComment(id: string, commentText: string, userName: string, companyId: string) {
    const task = await this.prisma.task.findFirst({
      where: { id, companyId },
    });

    if (!task) throw new NotFoundException('Task not found');

    let currentComments: any[] = [];
    try {
      currentComments = task.comments ? JSON.parse(task.comments as string) : [];
    } catch (e) {
      currentComments = [];
    }

    currentComments.push({
      user: userName,
      comment: commentText,
      date: new Date().toISOString(),
    });

    return this.prisma.task.update({
      where: { id },
      data: {
        comments: JSON.stringify(currentComments),
      },
    });
  }

  async list(companyId: string, customerId?: string) {
    const where: any = { companyId };
    if (customerId) {
      where.customerId = customerId;
    }

    return this.prisma.task.findMany({
      where,
      orderBy: { dueDate: 'asc' },
      include: {
        customer: { select: { id: true, fullName: true, phone: true } },
        assignee: { select: { id: true, name: true, email: true } },
      },
    });
  }

  async delete(id: string, companyId: string) {
    const task = await this.prisma.task.findFirst({
      where: { id, companyId },
    });

    if (!task) throw new NotFoundException('Task not found');

    await this.prisma.task.delete({
      where: { id },
    });

    return { success: true, message: 'Task deleted successfully' };
  }
}
