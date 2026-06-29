import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';

@Injectable()
export class ExportsService {
  constructor(private prisma: PrismaService) {}

  async exportData(
    companyId: string,
    userId: string,
    params: {
      format: 'CSV' | 'EXCEL' | 'JSON';
      scope: 'ALL' | 'FILTERED' | 'SELECTED';
      customerIds?: string[];
      filters?: any;
    }
  ) {
    const where: any = {
      companyId,
      deletedAt: null,
      isArchived: false,
    };

    if (params.scope === 'SELECTED' && params.customerIds && params.customerIds.length > 0) {
      where.id = { in: params.customerIds };
    } else if (params.scope === 'FILTERED' && params.filters) {
      if (params.filters.status) where.status = params.filters.status;
      if (params.filters.priority) where.priority = params.filters.priority;
    }

    const customers = await this.prisma.customer.findMany({
      where,
      include: {
        addresses: true,
        tags: { include: { tag: true } },
      },
    });

    // Log the export event
    await this.prisma.export.create({
      data: {
        companyId,
        userId,
        format: params.format,
        scope: params.scope,
        recordCount: customers.length,
      },
    });

    if (params.format === 'JSON') {
      return {
        format: 'JSON',
        contentType: 'application/json',
        data: JSON.stringify(customers, null, 2),
      };
    }

    // Generate CSV output
    const headers = [
      'ID',
      'First Name',
      'Last Name',
      'Full Name',
      'Company Name',
      'Email',
      'Phone',
      'Alternative Phone',
      'WhatsApp Number',
      'Gender',
      'Birth Date',
      'Anniversary',
      'Occupation',
      'Department',
      'Job Title',
      'Lead Source',
      'Status',
      'Priority',
      'Type',
      'Timezone',
    ];

    let csvContent = headers.join(',') + '\n';

    for (const c of customers) {
      const row = [
        c.id,
        c.firstName,
        c.lastName,
        c.fullName,
        c.companyName || '',
        c.email || '',
        c.phone || '',
        c.alternativePhone || '',
        c.whatsappNumber || '',
        c.gender || '',
        c.birthDate ? c.birthDate.toISOString() : '',
        c.anniversary ? c.anniversary.toISOString() : '',
        c.occupation || '',
        c.department || '',
        c.jobTitle || '',
        c.leadSource || '',
        c.status,
        c.priority,
        c.type,
        c.timezone,
      ];

      // Escape quotes and commas
      const escapedRow = row.map((val) => {
        const text = String(val).replace(/"/g, '""');
        return text.includes(',') || text.includes('\n') || text.includes('"') ? `"${text}"` : text;
      });

      csvContent += escapedRow.join(',') + '\n';
    }

    return {
      format: params.format,
      contentType: params.format === 'CSV' ? 'text/csv' : 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      data: csvContent,
    };
  }

  async getHistory(companyId: string) {
    return this.prisma.export.findMany({
      where: { companyId },
      orderBy: { createdAt: 'desc' },
      include: {
        user: { select: { name: true, email: true } },
      },
    });
  }
}
