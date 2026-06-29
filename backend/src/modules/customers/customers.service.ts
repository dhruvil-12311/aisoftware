import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';
import { CreateCustomerDto } from './dto/create-customer.dto';
import { UpdateCustomerDto } from './dto/update-customer.dto';

@Injectable()
export class CustomersService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateCustomerDto, companyId: string, userId: string) {
    // 1. Duplicate Detection
    const duplicate = await this.detectDuplicates(
      { email: dto.email, phone: dto.phone, firstName: dto.firstName, lastName: dto.lastName },
      companyId
    );

    if (duplicate.isDuplicate && duplicate.exactMatch) {
      throw new BadRequestException(`A customer already exists with this ${duplicate.matchedField}.`);
    }

    const fullName = `${dto.firstName} ${dto.lastName}`.trim();

    return this.prisma.$transaction(async (tx) => {
      // Create Customer
      const customer = await tx.customer.create({
        data: {
          companyId,
          firstName: dto.firstName,
          lastName: dto.lastName,
          fullName,
          companyName: dto.companyName,
          email: dto.email,
          phone: dto.phone,
          alternativePhone: dto.alternativePhone,
          whatsappNumber: dto.whatsappNumber,
          gender: dto.gender,
          birthDate: dto.birthDate ? new Date(dto.birthDate) : null,
          anniversary: dto.anniversary ? new Date(dto.anniversary) : null,
          occupation: dto.occupation,
          department: dto.department,
          jobTitle: dto.jobTitle,
          leadSource: dto.leadSource,
          status: dto.status || 'ACTIVE',
          type: dto.type || 'INDIVIDUAL',
          priority: dto.priority || 'MEDIUM',
          language: dto.language || 'en',
          timezone: dto.timezone || 'UTC',
          notes: dto.notes,
          profileImage: dto.profileImage,
          createdBy: userId,
          assignedTo: dto.assignedTo || userId,
        },
      });

      // Create address if provided
      if (dto.address || dto.city || dto.state || dto.country || dto.postalCode) {
        await tx.customerAddress.create({
          data: {
            customerId: customer.id,
            addressType: 'BILLING',
            address: dto.address,
            city: dto.city,
            state: dto.state,
            country: dto.country,
            postalCode: dto.postalCode,
          },
        });
      }

      // Link Tags
      if (dto.tags && dto.tags.length > 0) {
        for (const tagName of dto.tags) {
          let tag = await tx.tag.findFirst({
            where: { companyId, name: { equals: tagName, mode: 'insensitive' } },
          });

          if (!tag) {
            tag = await tx.tag.create({
              data: { companyId, name: tagName, color: '#3b82f6' },
            });
          }

          await tx.customerTag.create({
            data: { customerId: customer.id, tagId: tag.id },
          });
        }
      }

      // Link Custom Fields
      if (dto.customFields && dto.customFields.length > 0) {
        for (const cf of dto.customFields) {
          await tx.customerCustomField.create({
            data: {
              customerId: customer.id,
              customFieldId: cf.customFieldId,
              value: String(cf.value),
            },
          });
        }
      }

      // Record Activity
      await tx.activity.create({
        data: {
          companyId,
          customerId: customer.id,
          type: 'CUSTOMER_CREATED',
          description: `Customer profile for ${fullName} was created.`,
          userId,
        },
      });

      return customer;
    });
  }

  async findAll(
    companyId: string,
    params: {
      page?: number;
      limit?: number;
      search?: string;
      status?: string;
      priority?: string;
      leadSource?: string;
      assignedTo?: string;
      tag?: string;
      isArchived?: boolean;
      isFavorite?: boolean;
      sortBy?: string;
      sortOrder?: 'asc' | 'desc';
    }
  ) {
    const page = params.page || 1;
    const limit = params.limit || 20;
    const skip = (page - 1) * limit;

    const where: any = {
      companyId,
      deletedAt: null,
      isArchived: params.isArchived !== undefined ? params.isArchived : false,
    };

    if (params.isFavorite !== undefined) {
      where.isFavorite = params.isFavorite;
    }

    if (params.status) {
      where.status = params.status;
    }

    if (params.priority) {
      where.priority = params.priority;
    }

    if (params.leadSource) {
      where.leadSource = params.leadSource;
    }

    if (params.assignedTo) {
      where.assignedTo = params.assignedTo;
    }

    if (params.tag) {
      where.tags = {
        some: {
          tag: {
            name: { equals: params.tag, mode: 'insensitive' },
          },
        },
      };
    }

    if (params.search) {
      where.OR = [
        { firstName: { contains: params.search, mode: 'insensitive' } },
        { lastName: { contains: params.search, mode: 'insensitive' } },
        { fullName: { contains: params.search, mode: 'insensitive' } },
        { email: { contains: params.search, mode: 'insensitive' } },
        { phone: { contains: params.search, mode: 'insensitive' } },
        { companyName: { contains: params.search, mode: 'insensitive' } },
      ];
    }

    const sortBy = params.sortBy || 'createdAt';
    const sortOrder = params.sortOrder || 'desc';

    const [total, customers] = await Promise.all([
      this.prisma.customer.count({ where }),
      this.prisma.customer.findMany({
        where,
        skip,
        take: limit,
        orderBy: { [sortBy]: sortOrder },
        include: {
          addresses: true,
          tags: {
            include: { tag: true },
          },
          assignee: {
            select: { id: true, name: true, email: true },
          },
        },
      }),
    ]);

    return {
      success: true,
      data: customers,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findOne(id: string, companyId: string) {
    const customer = await this.prisma.customer.findFirst({
      where: { id, companyId, deletedAt: null },
      include: {
        addresses: true,
        tags: { include: { tag: true } },
        customFields: { include: { customField: true } },
        files: true,
        assignee: { select: { id: true, name: true, email: true } },
        creator: { select: { id: true, name: true, email: true } },
      },
    });

    if (!customer) {
      throw new NotFoundException('Customer not found');
    }

    return customer;
  }

  async update(id: string, dto: UpdateCustomerDto, companyId: string, userId: string) {
    const customer = await this.findOne(id, companyId);

    return this.prisma.$transaction(async (tx) => {
      const updatedData: any = { ...dto };
      delete updatedData.tags;
      delete updatedData.customFields;
      delete updatedData.address;
      delete updatedData.city;
      delete updatedData.state;
      delete updatedData.country;
      delete updatedData.postalCode;

      if (dto.firstName || dto.lastName) {
        const first = dto.firstName || customer.firstName;
        const last = dto.lastName || customer.lastName;
        updatedData.fullName = `${first} ${last}`.trim();
      }

      if (dto.birthDate) updatedData.birthDate = new Date(dto.birthDate);
      if (dto.anniversary) updatedData.anniversary = new Date(dto.anniversary);

      // Update basic fields
      const updatedCustomer = await tx.customer.update({
        where: { id },
        data: updatedData,
      });

      // Update address if provided
      if (dto.address || dto.city || dto.state || dto.country || dto.postalCode) {
        const address = await tx.customerAddress.findFirst({
          where: { customerId: id },
        });

        if (address) {
          await tx.customerAddress.update({
            where: { id: address.id },
            data: {
              address: dto.address,
              city: dto.city,
              state: dto.state,
              country: dto.country,
              postalCode: dto.postalCode,
            },
          });
        } else {
          await tx.customerAddress.create({
            data: {
              customerId: id,
              addressType: 'BILLING',
              address: dto.address,
              city: dto.city,
              state: dto.state,
              country: dto.country,
              postalCode: dto.postalCode,
            },
          });
        }
      }

      // Update tags if provided
      if (dto.tags) {
        // Delete old customer tag associations
        await tx.customerTag.deleteMany({
          where: { customerId: id },
        });

        // Insert new associations
        for (const tagName of dto.tags) {
          let tag = await tx.tag.findFirst({
            where: { companyId, name: { equals: tagName, mode: 'insensitive' } },
          });

          if (!tag) {
            tag = await tx.tag.create({
              data: { companyId, name: tagName, color: '#3b82f6' },
            });
          }

          await tx.customerTag.create({
            data: { customerId: id, tagId: tag.id },
          });
        }
      }

      // Update Custom fields values
      if (dto.customFields) {
        for (const cf of dto.customFields) {
          await tx.customerCustomField.upsert({
            where: {
              customerId_customFieldId: {
                customerId: id,
                customFieldId: cf.customFieldId,
              },
            },
            update: { value: String(cf.value) },
            create: {
              customerId: id,
              customFieldId: cf.customFieldId,
              value: String(cf.value),
            },
          });
        }
      }

      // Record Activity
      await tx.activity.create({
        data: {
          companyId,
          customerId: id,
          type: 'PROFILE_UPDATED',
          description: `Customer profile was updated by the operator.`,
          userId,
        },
      });

      return updatedCustomer;
    });
  }

  async softDelete(id: string, companyId: string, userId: string) {
    const customer = await this.findOne(id, companyId);

    await this.prisma.customer.update({
      where: { id },
      data: { deletedAt: new Date() },
    });

    await this.prisma.activity.create({
      data: {
        companyId,
        customerId: id,
        type: 'PROFILE_UPDATED',
        description: `Customer profile was moved to trash.`,
        userId,
      },
    });

    return { success: true, message: 'Customer soft deleted successfully' };
  }

  async restore(id: string, companyId: string, userId: string) {
    const customer = await this.prisma.customer.findFirst({
      where: { id, companyId, deletedAt: { not: null } },
    });

    if (!customer) {
      throw new NotFoundException('Soft deleted customer not found');
    }

    await this.prisma.customer.update({
      where: { id },
      data: { deletedAt: null },
    });

    await this.prisma.activity.create({
      data: {
        companyId,
        customerId: id,
        type: 'PROFILE_UPDATED',
        description: `Customer profile was restored from trash.`,
        userId,
      },
    });

    return { success: true, message: 'Customer restored successfully' };
  }

  async detectDuplicates(
    params: { email?: string; phone?: string; firstName?: string; lastName?: string },
    companyId: string
  ) {
    if (params.email) {
      const match = await this.prisma.customer.findFirst({
        where: { companyId, email: params.email, deletedAt: null },
      });
      if (match) return { isDuplicate: true, exactMatch: true, matchedField: 'email', customer: match };
    }

    if (params.phone) {
      const match = await this.prisma.customer.findFirst({
        where: { companyId, phone: params.phone, deletedAt: null },
      });
      if (match) return { isDuplicate: true, exactMatch: true, matchedField: 'phone', customer: match };
    }

    if (params.firstName && params.lastName) {
      const fullName = `${params.firstName} ${params.lastName}`.trim();
      const match = await this.prisma.customer.findFirst({
        where: { companyId, fullName: { equals: fullName, mode: 'insensitive' }, deletedAt: null },
      });
      if (match) return { isDuplicate: true, exactMatch: false, matchedField: 'name', customer: match };
    }

    return { isDuplicate: false, exactMatch: false };
  }

  async merge(primaryId: string, secondaryId: string, companyId: string, userId: string) {
    const [primary, secondary] = await Promise.all([
      this.findOne(primaryId, companyId),
      this.findOne(secondaryId, companyId),
    ]);

    return this.prisma.$transaction(async (tx) => {
      // Transfer notes
      await tx.note.updateMany({
        where: { customerId: secondaryId },
        data: { customerId: primaryId },
      });

      // Transfer custom field values (ignore conflicts, keep primary)
      const secondaryCFs = await tx.customerCustomField.findMany({
        where: { customerId: secondaryId },
      });

      for (const cf of secondaryCFs) {
        const exist = await tx.customerCustomField.findFirst({
          where: { customerId: primaryId, customFieldId: cf.customFieldId },
        });
        if (!exist) {
          await tx.customerCustomField.update({
            where: { id: cf.id },
            data: { customerId: primaryId },
          });
        } else {
          await tx.customerCustomField.delete({ where: { id: cf.id } });
        }
      }

      // Transfer files
      await tx.customerFile.updateMany({
        where: { customerId: secondaryId },
        data: { customerId: primaryId },
      });

      // Transfer tasks
      await tx.task.updateMany({
        where: { customerId: secondaryId },
        data: { customerId: primaryId },
      });

      // Transfer communications
      await tx.communication.updateMany({
        where: { customerId: secondaryId },
        data: { customerId: primaryId },
      });

      // Transfer activities
      await tx.activity.updateMany({
        where: { customerId: secondaryId },
        data: { customerId: primaryId },
      });

      // Move addresses if primary doesn't have any
      const primaryAddress = await tx.customerAddress.findFirst({ where: { customerId: primaryId } });
      if (!primaryAddress) {
        await tx.customerAddress.updateMany({
          where: { customerId: secondaryId },
          data: { customerId: primaryId },
        });
      }

      // Finally, delete the secondary customer
      await tx.customer.delete({
        where: { id: secondaryId },
      });

      // Log activity
      await tx.activity.create({
        data: {
          companyId,
          customerId: primaryId,
          type: 'PROFILE_UPDATED',
          description: `Merged customer profile of ${secondary.fullName} into this profile.`,
          userId,
        },
      });

      return primary;
    });
  }

  // Bulk actions
  async bulkDelete(ids: string[], companyId: string, userId: string) {
    await this.prisma.customer.updateMany({
      where: { id: { in: ids }, companyId },
      data: { deletedAt: new Date() },
    });
    return { success: true, message: `Successfully archived ${ids.length} customers` };
  }

  async bulkUpdate(ids: string[], updates: Partial<UpdateCustomerDto>, companyId: string) {
    const data: any = {};
    if (updates.status) data.status = updates.status;
    if (updates.priority) data.priority = updates.priority;
    if (updates.type) data.type = updates.type;

    await this.prisma.customer.updateMany({
      where: { id: { in: ids }, companyId },
      data,
    });

    return { success: true, message: `Successfully updated ${ids.length} customers` };
  }

  async bulkAssign(ids: string[], assignedTo: string, companyId: string) {
    await this.prisma.customer.updateMany({
      where: { id: { in: ids }, companyId },
      data: { assignedTo },
    });
    return { success: true, message: `Successfully assigned ${ids.length} customers` };
  }

  async getTimeline(customerId: string, companyId: string) {
    const activities = await this.prisma.activity.findMany({
      where: { customerId, companyId },
      orderBy: { createdAt: 'desc' },
      include: {
        user: { select: { name: true, email: true } },
      },
    });
    return { success: true, activities };
  }
}
