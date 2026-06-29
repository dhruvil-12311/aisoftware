import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';

@Injectable()
export class ImportsService {
  constructor(private prisma: PrismaService) {}

  async preview(csvString: string, columnMap: any) {
    const lines = this.parseCSV(csvString);
    if (lines.length === 0) {
      throw new BadRequestException('Empty CSV payload provided.');
    }

    const headers = lines[0];
    const previewRows: any[] = [];
    const validationErrors: any[] = [];

    // Take up to 10 rows for preview
    const limitRows = lines.slice(1, 11);

    limitRows.forEach((row, idx) => {
      const mappedRow: any = {};
      Object.keys(columnMap).forEach((dbField) => {
        const csvColIdx = columnMap[dbField];
        if (csvColIdx !== undefined && csvColIdx !== null && csvColIdx < row.length) {
          mappedRow[dbField] = row[csvColIdx];
        }
      });

      // Simple validation check
      const errors: string[] = [];
      if (!mappedRow.firstName) errors.push('First name missing');
      if (!mappedRow.lastName) errors.push('Last name missing');
      if (mappedRow.email && !mappedRow.email.includes('@')) errors.push('Invalid email format');

      previewRows.push({
        rowNumber: idx + 1,
        data: mappedRow,
        errors,
        isValid: errors.length === 0,
      });
    });

    return {
      success: true,
      headers,
      preview: previewRows,
      totalRows: lines.length - 1,
    };
  }

  async executeImport(
    csvString: string,
    columnMap: any,
    fileName: string,
    companyId: string,
    userId: string
  ) {
    const lines = this.parseCSV(csvString);
    if (lines.length <= 1) {
      throw new BadRequestException('No rows to import.');
    }

    const importRecord = await this.prisma.import.create({
      data: {
        companyId,
        userId,
        fileName,
        status: 'PROCESSING',
        totalRows: lines.length - 1,
      },
    });

    // In a production setup, this could run asynchronously in a queue.
    // For immediate usability, we execute the transaction batch.
    let successCount = 0;
    let failedCount = 0;

    const dataRows = lines.slice(1);

    for (let idx = 0; idx < dataRows.length; idx++) {
      const row = dataRows[idx];
      const mappedRow: any = {};
      
      Object.keys(columnMap).forEach((dbField) => {
        const csvColIdx = columnMap[dbField];
        if (csvColIdx !== undefined && csvColIdx !== null && csvColIdx < row.length) {
          mappedRow[dbField] = row[csvColIdx];
        }
      });

      const rowNumber = idx + 1;

      if (!mappedRow.firstName || !mappedRow.lastName) {
        failedCount++;
        await this.prisma.importLog.create({
          data: {
            importId: importRecord.id,
            rowNumber,
            status: 'FAILED',
            errorDetails: 'Missing required field: firstName or lastName',
            rowData: JSON.stringify(mappedRow),
          },
        });
        continue;
      }

      try {
        const fullName = `${mappedRow.firstName} ${mappedRow.lastName}`.trim();
        
        // Save in Transaction
        const customer = await this.prisma.$transaction(async (tx) => {
          // Check duplicate
          let isDuplicate = false;
          if (mappedRow.email) {
            const exist = await tx.customer.findFirst({
              where: { companyId, email: mappedRow.email, deletedAt: null },
            });
            if (exist) isDuplicate = true;
          }

          if (isDuplicate) {
            throw new Error('Duplicate customer email detected');
          }

          const cust = await tx.customer.create({
            data: {
              companyId,
              firstName: mappedRow.firstName,
              lastName: mappedRow.lastName,
              fullName,
              email: mappedRow.email || null,
              phone: mappedRow.phone || null,
              alternativePhone: mappedRow.alternativePhone || null,
              whatsappNumber: mappedRow.whatsappNumber || null,
              companyName: mappedRow.companyName || null,
              status: mappedRow.status || 'ACTIVE',
              priority: mappedRow.priority || 'MEDIUM',
              leadSource: mappedRow.leadSource || 'IMPORT',
              createdBy: userId,
              assignedTo: userId,
            },
          });

          if (mappedRow.address || mappedRow.city || mappedRow.state || mappedRow.country || mappedRow.postalCode) {
            await tx.customerAddress.create({
              data: {
                customerId: cust.id,
                addressType: 'BILLING',
                address: mappedRow.address || '',
                city: mappedRow.city || '',
                state: mappedRow.state || '',
                country: mappedRow.country || '',
                postalCode: mappedRow.postalCode || '',
              },
            });
          }

          await tx.activity.create({
            data: {
              companyId,
              customerId: cust.id,
              type: 'IMPORTED',
              description: 'Customer profile was imported via batch csv upload.',
              userId,
            },
          });

          return cust;
        });

        successCount++;
        await this.prisma.importLog.create({
          data: {
            importId: importRecord.id,
            rowNumber,
            status: 'SUCCESS',
            customerId: customer.id,
            rowData: JSON.stringify(mappedRow),
          },
        });
      } catch (err: any) {
        failedCount++;
        await this.prisma.importLog.create({
          data: {
            importId: importRecord.id,
            rowNumber,
            status: 'FAILED',
            errorDetails: err.message || 'Unknown database constraint error',
            rowData: JSON.stringify(mappedRow),
          },
        });
      }
    }

    const finalStatus = failedCount === dataRows.length ? 'FAILED' : 'COMPLETED';

    await this.prisma.import.update({
      where: { id: importRecord.id },
      data: {
        status: finalStatus,
        successRows: successCount,
        failedRows: failedCount,
      },
    });

    return {
      success: true,
      importId: importRecord.id,
      status: finalStatus,
      totalRows: dataRows.length,
      successRows: successCount,
      failedRows: failedCount,
    };
  }

  async rollback(importId: string, companyId: string) {
    const importRecord = await this.prisma.import.findFirst({
      where: { id: importId, companyId },
    });

    if (!importRecord) {
      throw new NotFoundException('Import record not found');
    }

    if (importRecord.status === 'ROLLED_BACK') {
      throw new BadRequestException('This import is already rolled back.');
    }

    const logs = await this.prisma.importLog.findMany({
      where: { importId, status: 'SUCCESS', customerId: { not: null } },
    });

    const customerIds = logs.map((l) => l.customerId) as string[];

    await this.prisma.$transaction(async (tx) => {
      // Delete customers (will cascade delete activities, addresses etc.)
      await tx.customer.deleteMany({
        where: { id: { in: customerIds }, companyId },
      });

      // Update import status
      await tx.import.update({
        where: { id: importId },
        data: { status: 'ROLLED_BACK' },
      });
    });

    return {
      success: true,
      message: `Rollback completed. Removed ${customerIds.length} imported customer profiles.`,
    };
  }

  async list(companyId: string) {
    return this.prisma.import.findMany({
      where: { companyId },
      orderBy: { createdAt: 'desc' },
      include: {
        user: { select: { name: true, email: true } },
      },
    });
  }

  async getLogs(importId: string) {
    return this.prisma.importLog.findMany({
      where: { importId },
      orderBy: { rowNumber: 'asc' },
    });
  }

  // Simple CSV Parser supporting quotes
  private parseCSV(csvString: string): string[][] {
    const lines: string[][] = [];
    let row: string[] = [];
    let inQuotes = false;
    let entry = '';

    for (let idx = 0; idx < csvString.length; idx++) {
      const char = csvString[idx];
      const nextChar = csvString[idx + 1];

      if (char === '"') {
        if (inQuotes && nextChar === '"') {
          entry += '"'; // Double quotes escape
          idx++;
        } else {
          inQuotes = !inQuotes;
        }
      } else if (char === ',' && !inQuotes) {
        row.push(entry.trim());
        entry = '';
      } else if ((char === '\r' || char === '\n') && !inQuotes) {
        if (char === '\r' && nextChar === '\n') idx++;
        row.push(entry.trim());
        lines.push(row);
        row = [];
        entry = '';
      } else {
        entry += char;
      }
    }

    if (entry || row.length > 0) {
      row.push(entry.trim());
      lines.push(row);
    }

    // Filter empty lines
    return lines.filter((l) => l.length > 0 && l.some((val) => val !== ''));
  }
}
