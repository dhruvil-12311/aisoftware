import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';
import { SaveSegmentDto } from './dto/save-segment.dto';

@Injectable()
export class SegmentsService {
  constructor(private prisma: PrismaService) {}

  async create(dto: SaveSegmentDto, companyId: string) {
    const exist = await this.prisma.segment.findFirst({
      where: { companyId, name: { equals: dto.name, mode: 'insensitive' } },
    });

    if (exist) {
      throw new BadRequestException('Segment with this name already exists.');
    }

    return this.prisma.$transaction(async (tx) => {
      const segment = await tx.segment.create({
        data: {
          companyId,
          name: dto.name,
          type: dto.type,
          filters: dto.filters ? JSON.stringify(dto.filters) : '{}',
        },
      });

      if (dto.type === 'STATIC' && dto.customerIds && dto.customerIds.length > 0) {
        for (const cid of dto.customerIds) {
          await tx.customerSegment.create({
            data: { customerId: cid, segmentId: segment.id },
          });
        }
      }

      return segment;
    });
  }

  async update(id: string, dto: Partial<SaveSegmentDto>, companyId: string) {
    const segment = await this.prisma.segment.findFirst({
      where: { id, companyId },
    });

    if (!segment) {
      throw new NotFoundException('Segment not found');
    }

    return this.prisma.$transaction(async (tx) => {
      const data: any = {};
      if (dto.name) data.name = dto.name;
      if (dto.filters) data.filters = JSON.stringify(dto.filters);

      const updated = await tx.segment.update({
        where: { id },
        data,
      });

      if (dto.type === 'STATIC' && dto.customerIds !== undefined) {
        await tx.customerSegment.deleteMany({
          where: { segmentId: id },
        });

        for (const cid of dto.customerIds) {
          await tx.customerSegment.create({
            data: { customerId: cid, segmentId: id },
          });
        }
      }

      return updated;
    });
  }

  async delete(id: string, companyId: string) {
    const segment = await this.prisma.segment.findFirst({
      where: { id, companyId },
    });

    if (!segment) {
      throw new NotFoundException('Segment not found');
    }

    await this.prisma.segment.delete({
      where: { id },
    });

    return { success: true, message: 'Segment deleted successfully' };
  }

  async list(companyId: string) {
    return this.prisma.segment.findMany({
      where: { companyId },
      orderBy: { name: 'asc' },
    });
  }

  async getMembers(id: string, companyId: string) {
    const segment = await this.prisma.segment.findFirst({
      where: { id, companyId },
    });

    if (!segment) {
      throw new NotFoundException('Segment not found');
    }

    if (segment.type === 'STATIC') {
      const mappings = await this.prisma.customerSegment.findMany({
        where: { segmentId: id },
        include: {
          customer: {
            include: {
              addresses: true,
              tags: { include: { tag: true } },
            },
          },
        },
      });
      return mappings.map((m) => m.customer);
    }

    // Dynamic segments execution
    let filterObj: any = {};
    try {
      filterObj = typeof segment.filters === 'string' ? JSON.parse(segment.filters) : segment.filters;
    } catch (e) {
      filterObj = {};
    }

    const where: any = {
      companyId,
      deletedAt: null,
      isArchived: false,
    };

    // Predefined dynamic presets
    if (filterObj.preset === 'BIRTHDAY_TODAY') {
      const today = new Date();
      const month = today.getMonth() + 1;
      const day = today.getDate();
      
      // Raw query in prisma or custom logic
      // In this sandbox, filter using JS date mapping or specific criteria
      const allCustomers = await this.prisma.customer.findMany({
        where: { companyId, deletedAt: null, isArchived: false },
        include: { addresses: true, tags: { include: { tag: true } } },
      });
      return allCustomers.filter((c) => {
        if (!c.birthDate) return false;
        const d = new Date(c.birthDate);
        return d.getMonth() + 1 === month && d.getDate() === day;
      });
    }

    if (filterObj.preset === 'INACTIVE_30_DAYS') {
      const past30Days = new Date();
      past30Days.setDate(past30Days.getDate() - 30);
      where.updatedAt = { lte: past30Days };
    }

    if (filterObj.preset === 'PREMIUM') {
      where.priority = 'HIGH';
    }

    if (filterObj.status) {
      where.status = filterObj.status;
    }

    if (filterObj.priority) {
      where.priority = filterObj.priority;
    }

    return this.prisma.customer.findMany({
      where,
      include: {
        addresses: true,
        tags: { include: { tag: true } },
      },
    });
  }
}
