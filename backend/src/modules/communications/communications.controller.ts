import { 
  Controller, 
  Get, 
  Post, 
  Put, 
  Delete, 
  Body, 
  Param, 
  Query, 
  UseGuards 
} from '@nestjs/common';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { TwilioService } from './twilio.service';
import { TemplatesService } from './templates.service';
import { CampaignsService } from './campaigns.service';
import { TasksService } from './tasks.service';
import { NotificationsService } from './notifications.service';
import { RemindersService } from './reminders.service';
import { DashboardService } from './dashboard.service';

@UseGuards(JwtAuthGuard)
@Controller()
export class CommunicationsController {
  constructor(
    private twilioService: TwilioService,
    private templatesService: TemplatesService,
    private campaignsService: CampaignsService,
    private tasksService: TasksService,
    private notificationsService: NotificationsService,
    private remindersService: RemindersService,
    private dashboardService: DashboardService,
  ) {}

  // ----------------------------------------------------
  // DASHBOARD METRICS
  // ----------------------------------------------------
  @Get('dashboard/metrics')
  async getDashboardMetrics(@CurrentUser('companyId') companyId: string) {
    return this.dashboardService.getMetrics(companyId);
  }

  // ----------------------------------------------------
  // SINGLE COMMUNICATIONS DISPATCH
  // ----------------------------------------------------
  @Post('communication/send-sms')
  async sendSMS(
    @Body('to') to: string,
    @Body('body') body: string,
    @CurrentUser('companyId') companyId: string,
  ) {
    return this.twilioService.sendSMS(companyId, to, body);
  }

  @Post('communication/send-whatsapp')
  async sendWhatsApp(
    @Body('to') to: string,
    @Body('body') body: string,
    @Body('mediaUrl') mediaUrl: string,
    @CurrentUser('companyId') companyId: string,
  ) {
    return this.twilioService.sendWhatsApp(companyId, to, body, mediaUrl);
  }

  @Post('communication/make-call')
  async makeCall(
    @Body('to') to: string,
    @Body('voiceScript') voiceScript: string,
    @CurrentUser('companyId') companyId: string,
  ) {
    return this.twilioService.makeCall(companyId, to, voiceScript);
  }

  // ----------------------------------------------------
  // TEMPLATES MANAGEMENT
  // ----------------------------------------------------
  @Post('templates')
  async createTemplate(
    @Body() body: { name: string; category: string; folder?: string; content: string; variables?: string[] },
    @CurrentUser('companyId') companyId: string,
  ) {
    return this.templatesService.create(body, companyId);
  }

  @Get('templates/list')
  async listTemplates(@CurrentUser('companyId') companyId: string) {
    return this.templatesService.list(companyId);
  }

  @Get('templates/:id/render/:customerId')
  async renderTemplate(
    @Param('id') id: string,
    @Param('customerId') customerId: string,
    @CurrentUser('companyId') companyId: string,
  ) {
    return this.templatesService.render(id, customerId, companyId);
  }

  @Delete('templates/:id')
  async deleteTemplate(
    @Param('id') id: string,
    @CurrentUser('companyId') companyId: string,
  ) {
    return this.templatesService.delete(id, companyId);
  }

  // ----------------------------------------------------
  // CAMPAIGNS MANAGEMENT
  // ----------------------------------------------------
  @Post('campaigns')
  async createCampaign(
    @Body() body: { name: string; type: string; templateId?: string; scheduleTime?: string; filters?: any },
    @CurrentUser('companyId') companyId: string,
  ) {
    return this.campaignsService.create(body, companyId);
  }

  @Post('campaigns/:id/trigger')
  async triggerCampaign(
    @Param('id') id: string,
    @CurrentUser('companyId') companyId: string,
  ) {
    return this.campaignsService.triggerCampaign(id, companyId);
  }

  @Get('campaigns/list')
  async listCampaigns(@CurrentUser('companyId') companyId: string) {
    return this.campaignsService.list(companyId);
  }

  @Get('campaigns/:id/analytics')
  async getCampaignAnalytics(
    @Param('id') id: string,
    @CurrentUser('companyId') companyId: string,
  ) {
    return this.campaignsService.getAnalytics(id, companyId);
  }

  @Put('campaigns/:id/status')
  async updateCampaignStatus(
    @Param('id') id: string,
    @Body('status') status: string,
    @CurrentUser('companyId') companyId: string,
  ) {
    return this.campaignsService.updateStatus(id, status, companyId);
  }

  // ----------------------------------------------------
  // TASKS MANAGEMENT
  // ----------------------------------------------------
  @Post('tasks')
  async createTask(
    @Body() body: { customerId?: string; title: string; description?: string; dueDate?: string; priority?: string; assignedTo?: string },
    @CurrentUser('companyId') companyId: string,
  ) {
    return this.tasksService.create(body, companyId);
  }

  @Put('tasks/:id')
  async updateTask(
    @Param('id') id: string,
    @Body() body: { title?: string; description?: string; dueDate?: string; priority?: string; status?: string; assignedTo?: string },
    @CurrentUser('companyId') companyId: string,
  ) {
    return this.tasksService.update(id, body, companyId);
  }

  @Post('tasks/:id/comment')
  async addComment(
    @Param('id') id: string,
    @Body('comment') comment: string,
    @CurrentUser('name') userName: string,
    @CurrentUser('companyId') companyId: string,
  ) {
    return this.tasksService.addComment(id, comment, userName, companyId);
  }

  @Get('tasks/list')
  async listTasks(
    @CurrentUser('companyId') companyId: string,
    @Query('customerId') customerId?: string,
  ) {
    return this.tasksService.list(companyId, customerId);
  }

  @Delete('tasks/:id')
  async deleteTask(
    @Param('id') id: string,
    @CurrentUser('companyId') companyId: string,
  ) {
    return this.tasksService.delete(id, companyId);
  }

  // ----------------------------------------------------
  // NOTIFICATIONS
  // ----------------------------------------------------
  @Get('notifications/list')
  async listNotifications(
    @CurrentUser('id') userId: string,
    @CurrentUser('companyId') companyId: string,
  ) {
    return this.notificationsService.list(userId, companyId);
  }

  @Get('notifications/unread-count')
  async getUnreadCount(
    @CurrentUser('id') userId: string,
    @CurrentUser('companyId') companyId: string,
  ) {
    return this.notificationsService.getUnreadCount(userId, companyId);
  }

  @Put('notifications/:id/read')
  async markNotificationRead(
    @Param('id') id: string,
    @CurrentUser('id') userId: string,
    @CurrentUser('companyId') companyId: string,
  ) {
    return this.notificationsService.markAsRead(id, userId, companyId);
  }

  @Put('notifications/mark-all-read')
  async markAllNotificationsRead(
    @CurrentUser('id') userId: string,
    @CurrentUser('companyId') companyId: string,
  ) {
    return this.notificationsService.markAllRead(userId, companyId);
  }

  // ----------------------------------------------------
  // REMINDERS TRIGGER
  // ----------------------------------------------------
  @Post('reminders/process')
  async processReminders(
    @CurrentUser('companyId') companyId: string,
    @CurrentUser('id') userId: string,
  ) {
    return this.remindersService.processSystemReminders(companyId, userId);
  }
}
