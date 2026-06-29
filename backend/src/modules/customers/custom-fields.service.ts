import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';

@Injectable()
export class CustomFieldsService {
  constructor(private prisma: PrismaService) {}

  async create(
    params: {
      name: string;
      type: string;
      options?: string[];
      isRequired?: boolean;
      defaultValue?: string;
    },
    companyId: string
  ) {
    const exist = await this.prisma.customField.findFirst({
      where: { companyId, name: { equals: params.name, mode: 'insensitive' } },
    });

    if (exist) {
      throw new BadRequestException('Custom field with this name already exists.');
    }

    const validTypes = [
      'TEXT',
      'NUMBER',
      'DATE',
      'DROPDOWN',
      'CHECKBOX',
      'RADIO',
      'EMAIL',
      'PHONE',
      'URL',
      'CURRENCY',
      'BOOLEAN',
    ];

    if (!validTypes.includes(params.type)) {
      throw new BadRequestException(`Invalid field type. Allowed: ${validTypes.join(', ')}`);
    }

    return this.prisma.customField.create({
      data: {
        companyId,
        name: params.name,
        type: params.type,
        options: params.options || [],
        isRequired: params.isRequired || false,
        defaultValue: params.defaultValue || null,
      },
    });
  }

  async update(
    id: string,
    params: {
      name?: string;
      options?: string[];
      isRequired?: boolean;
      defaultValue?: string;
    },
    companyId: string
  ) {
    const field = await this.prisma.customField.findFirst({
      where: { id, companyId },
    });

    if (!field) {
      throw new BadRequestException('Custom field not found.');
    }

    return this.prisma.customField.update({
      where: { id },
      data: {
        name: params.name,
        options: params.options,
        isRequired: params.isRequired,
        defaultValue: params.defaultValue,
      },
    });
  }

  async delete(id: string, companyId: string) {
    const field = await this.prisma.customField.findFirst({
      where: { id, companyId },
    });

    if (!field) {
      throw new BadRequestException('Custom field not found.');
    }

    await this.prisma.customField.delete({
      where: { id },
    });

    return { success: true, message: 'Custom field deleted successfully' };
  }

  async list(companyId: string) {
    return this.prisma.customField.findMany({
      where: { companyId },
      orderBy: { name: 'asc' },
    });
  }
}
