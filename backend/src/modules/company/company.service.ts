import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';
import { CreateCompanyDto } from './dto/create-company.dto';

@Injectable()
export class CompanyService {
  constructor(private prisma: PrismaService) {}

  async createCompany(dto: CreateCompanyDto, userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
    });

    if (user?.companyId) {
      throw new BadRequestException('User is already associated with a company');
    }

    const company = await this.prisma.$transaction(async (tx) => {
      const newCompany = await tx.company.create({
        data: {
          name: dto.name,
          businessType: dto.businessType,
          country: dto.country,
          timezone: dto.timezone,
          logoUrl: dto.logoUrl,
        },
      });

      await tx.user.update({
        where: { id: userId },
        data: { companyId: newCompany.id },
      });

      return newCompany;
    });

    await this.prisma.auditLog.create({
      data: {
        userId,
        action: 'COMPANY_CREATED',
        details: `Company '${dto.name}' created and linked to owner`,
      },
    });

    return {
      success: true,
      message: 'Company successfully onboarded',
      company,
    };
  }

  async getCompanyDetails(companyId: string) {
    const company = await this.prisma.company.findUnique({
      where: { id: companyId },
    });
    if (!company) {
      throw new BadRequestException('Company not found');
    }
    return { success: true, company };
  }

  async updateCompany(companyId: string, dto: CreateCompanyDto, userId: string) {
    const company = await this.prisma.company.update({
      where: { id: companyId },
      data: {
        name: dto.name,
        businessType: dto.businessType,
        country: dto.country,
        timezone: dto.timezone,
        logoUrl: dto.logoUrl,
      },
    });

    await this.prisma.auditLog.create({
      data: {
        userId,
        action: 'COMPANY_UPDATED',
        details: `Company '${dto.name}' updated settings`,
      },
    });

    return { success: true, company };
  }
}
