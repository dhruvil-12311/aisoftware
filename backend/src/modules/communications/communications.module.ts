import { Module } from '@nestjs/common';
import { PrismaModule } from '../../common/prisma/prisma.module';
import { CommunicationsController } from './communications.controller';
import { TwilioService } from './twilio.service';
import { TemplatesService } from './templates.service';
import { CampaignsService } from './campaigns.service';
import { TasksService } from './tasks.service';
import { NotificationsService } from './notifications.service';
import { RemindersService } from './reminders.service';
import { DashboardService } from './dashboard.service';

@Module({
  imports: [PrismaModule],
  controllers: [CommunicationsController],
  providers: [
    TwilioService,
    TemplatesService,
    CampaignsService,
    TasksService,
    NotificationsService,
    RemindersService,
    DashboardService,
  ],
  exports: [
    TwilioService,
    TasksService,
    NotificationsService,
    DashboardService,
  ],
})
export class CommunicationsModule {}
