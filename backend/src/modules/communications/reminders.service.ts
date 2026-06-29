import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';
import { NotificationsService } from './notifications.service';
import { TasksService } from './tasks.service';

@Injectable()
export class RemindersService {
  constructor(
    private prisma: PrismaService,
    private notificationsService: NotificationsService,
    private tasksService: TasksService,
  ) {}

  async processSystemReminders(companyId: string, userId: string) {
    const today = new Date();
    const month = today.getMonth() + 1;
    const day = today.getDate();

    const customers = await this.prisma.customer.findMany({
      where: { companyId, deletedAt: null, isArchived: false },
    });

    let generatedReminders = 0;

    for (const customer of customers) {
      // 1. Birthdays Today
      if (customer.birthDate) {
        const bdate = new Date(customer.birthDate);
        if (bdate.getMonth() + 1 === month && bdate.getDate() === day) {
          // Check if task already generated today
          const exists = await this.prisma.task.findFirst({
            where: {
              companyId,
              customerId: customer.id,
              title: `Birthday follow-up: ${customer.fullName}`,
              createdAt: {
                gte: new Date(today.setHours(0, 0, 0, 0)),
              },
            },
          });

          if (!exists) {
            await this.tasksService.create(
              {
                customerId: customer.id,
                title: `Birthday follow-up: ${customer.fullName}`,
                description: `Send birthday greetings and offers to ${customer.fullName}.`,
                priority: 'MEDIUM',
                assignedTo: userId,
              },
              companyId
            );

            await this.notificationsService.create(
              `Birthday Alert: ${customer.fullName}`,
              `Today is ${customer.fullName}'s birthday! Reach out to them.`,
              userId,
              companyId
            );

            generatedReminders++;
          }
        }
      }

      // 2. Anniversary Today
      if (customer.anniversary) {
        const adate = new Date(customer.anniversary);
        if (adate.getMonth() + 1 === month && adate.getDate() === day) {
          const exists = await this.prisma.task.findFirst({
            where: {
              companyId,
              customerId: customer.id,
              title: `Anniversary follow-up: ${customer.fullName}`,
              createdAt: {
                gte: new Date(today.setHours(0, 0, 0, 0)),
              },
            },
          });

          if (!exists) {
            await this.tasksService.create(
              {
                customerId: customer.id,
                title: `Anniversary follow-up: ${customer.fullName}`,
                description: `Send anniversary greetings to ${customer.fullName}.`,
                priority: 'LOW',
                assignedTo: userId,
              },
              companyId
            );

            generatedReminders++;
          }
        }
      }
    }

    return {
      success: true,
      processedCustomersCount: customers.length,
      generatedRemindersCount: generatedReminders,
    };
  }
}
