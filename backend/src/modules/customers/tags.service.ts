import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';

@Injectable()
export class TagsService {
  constructor(private prisma: PrismaService) {}

  async create(name: string, color: string, companyId: string) {
    const exist = await this.prisma.tag.findFirst({
      where: { companyId, name: { equals: name, mode: 'insensitive' } },
    });

    if (exist) {
      throw new BadRequestException('Tag with this name already exists.');
    }

    return this.prisma.tag.create({
      data: {
        companyId,
        name,
        color: color || '#3b82f6',
      },
    });
  }

  async update(id: string, name: string, color: string, companyId: string) {
    const tag = await this.prisma.tag.findFirst({
      where: { id, companyId },
    });

    if (!tag) {
      throw new BadRequestException('Tag not found.');
    }

    return this.prisma.tag.update({
      where: { id },
      data: { name, color },
    });
  }

  async delete(id: string, companyId: string) {
    const tag = await this.prisma.tag.findFirst({
      where: { id, companyId },
    });

    if (!tag) {
      throw new BadRequestException('Tag not found.');
    }

    await this.prisma.tag.delete({
      where: { id },
    });

    return { success: true, message: 'Tag deleted successfully' };
  }

  async list(companyId: string) {
    return this.prisma.tag.findMany({
      where: { companyId },
      orderBy: { name: 'asc' },
    });
  }

  async getPopular(companyId: string, limit = 10) {
    const tags = await this.prisma.tag.findMany({
      where: { companyId },
      take: limit,
      include: {
        _count: {
          select: { customers: true },
        },
      },
      orderBy: {
        customers: {
          _count: 'desc',
        },
      },
    });

    return tags.map((t) => ({
      id: t.id,
      name: t.name,
      color: t.color,
      count: t._count.customers,
    }));
  }

  async assignBulk(customerIds: string[], tagIds: string[], companyId: string) {
    return this.prisma.$transaction(async (tx) => {
      for (const customerId of customerIds) {
        for (const tagId of tagIds) {
          const exist = await tx.customerTag.findUnique({
            where: {
              customerId_tagId: { customerId, tagId },
            },
          });

          if (!exist) {
            await tx.customerTag.create({
              data: { customerId, tagId },
            });
          }
        }
      }
      return { success: true, message: 'Tags assigned successfully' };
    });
  }
}
