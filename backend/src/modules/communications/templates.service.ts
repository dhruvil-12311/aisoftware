import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';

@Injectable()
export class TemplatesService {
  constructor(private prisma: PrismaService) {}

  async create(
    params: {
      name: string;
      category: string; // SMS, WHATSAPP, VOICE_SCRIPT
      folder?: string;
      content: string;
      variables?: string[];
    },
    companyId: string
  ) {
    const exist = await this.prisma.template.findFirst({
      where: { companyId, name: params.name, category: params.category },
    });

    if (exist) {
      throw new BadRequestException('Template with this name and category already exists.');
    }

    return this.prisma.template.create({
      data: {
        companyId,
        name: params.name,
        category: params.category,
        folder: params.folder || 'General',
        content: params.content,
        variables: params.variables || [],
      },
    });
  }

  async update(
    id: string,
    params: {
      name?: string;
      content?: string;
      folder?: string;
      variables?: string[];
    },
    companyId: string
  ) {
    const template = await this.prisma.template.findFirst({
      where: { id, companyId },
    });

    if (!template) {
      throw new BadRequestException('Template not found');
    }

    return this.prisma.template.update({
      where: { id },
      data: {
        name: params.name,
        content: params.content,
        folder: params.folder,
        variables: params.variables,
      },
    });
  }

  async delete(id: string, companyId: string) {
    const template = await this.prisma.template.findFirst({
      where: { id, companyId },
    });

    if (!template) {
      throw new BadRequestException('Template not found');
    }

    await this.prisma.template.delete({
      where: { id },
    });

    return { success: true, message: 'Template deleted successfully' };
  }

  async list(companyId: string) {
    return this.prisma.template.findMany({
      where: { companyId },
      orderBy: { name: 'asc' },
    });
  }

  async render(templateId: string, customerId: string, companyId: string) {
    const [template, customer] = await Promise.all([
      this.prisma.template.findFirst({ where: { id: templateId, companyId } }),
      this.prisma.customer.findFirst({ where: { id: customerId, companyId } }),
    ]);

    if (!template) throw new BadRequestException('Template not found');
    if (!customer) throw new BadRequestException('Customer not found');

    let renderedContent = template.content;

    // Simple variable interpolation mapping
    const variableMap: any = {
      firstName: customer.firstName,
      lastName: customer.lastName,
      fullName: customer.fullName,
      companyName: customer.companyName || '',
      email: customer.email || '',
      phone: customer.phone || '',
      status: customer.status,
      priority: customer.priority,
    };

    Object.keys(variableMap).forEach((key) => {
      const regex = new RegExp(`{{${key}}}`, 'g');
      renderedContent = renderedContent.replace(regex, variableMap[key]);
    });

    return {
      templateId,
      customerId,
      rendered: renderedContent,
    };
  }
}
