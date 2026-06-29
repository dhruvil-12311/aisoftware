import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';

@Injectable()
export class NotesService {
  constructor(private prisma: PrismaService) {}

  async create(
    params: {
      customerId: string;
      content: string;
      isPinned?: boolean;
      attachments?: { name: string; url: string; size: number }[];
    },
    companyId: string,
    userId: string
  ) {
    // Verify customer belongs to company
    const customer = await this.prisma.customer.findFirst({
      where: { id: params.customerId, companyId, deletedAt: null },
    });

    if (!customer) {
      throw new NotFoundException('Customer not found');
    }

    return this.prisma.$transaction(async (tx) => {
      const note = await tx.note.create({
        data: {
          customerId: params.customerId,
          userId,
          content: params.content,
          isPinned: params.isPinned || false,
          attachments: params.attachments || [],
          history: [],
        },
      });

      // Record Activity
      await tx.activity.create({
        data: {
          companyId,
          customerId: params.customerId,
          type: 'NOTE_CREATED',
          description: `A new note was added.`,
          userId,
        },
      });

      return note;
    });
  }

  async update(
    id: string,
    params: {
      content?: string;
      isPinned?: boolean;
      attachments?: { name: string; url: string; size: number }[];
    },
    companyId: string,
    userId: string
  ) {
    const note = await this.prisma.note.findFirst({
      where: { id, customer: { companyId } },
    });

    if (!note) {
      throw new NotFoundException('Note not found');
    }

    const data: any = {};
    if (params.isPinned !== undefined) {
      data.isPinned = params.isPinned;
    }

    if (params.attachments !== undefined) {
      data.attachments = params.attachments;
    }

    if (params.content !== undefined && params.content !== note.content) {
      data.content = params.content;

      // Update History log
      let currentHistory: any[] = [];
      try {
        currentHistory = note.history ? (typeof note.history === 'string' ? JSON.parse(note.history) : note.history) as any[] : [];
      } catch (e) {
        currentHistory = [];
      }

      currentHistory.push({
        content: note.content,
        updatedAt: new Date().toISOString(),
        userId,
      });

      data.history = currentHistory;
    }

    return this.prisma.note.update({
      where: { id },
      data,
    });
  }

  async delete(id: string, companyId: string) {
    const note = await this.prisma.note.findFirst({
      where: { id, customer: { companyId } },
    });

    if (!note) {
      throw new NotFoundException('Note not found');
    }

    await this.prisma.note.delete({
      where: { id },
    });

    return { success: true, message: 'Note deleted successfully' };
  }

  async findByCustomer(customerId: string, companyId: string) {
    return this.prisma.note.findMany({
      where: { customerId, customer: { companyId } },
      orderBy: [
        { isPinned: 'desc' },
        { createdAt: 'desc' },
      ],
      include: {
        user: { select: { name: true, email: true } },
      },
    });
  }
}
