import { Controller, Post, Body, Get, Put, Delete, Param, UseGuards } from '@nestjs/common';
import { SettingsService } from './settings.service';
import { ChangePasswordDto } from './dto/change-password.dto';
import { CreateApiKeyDto } from './dto/create-api-key.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';

@UseGuards(JwtAuthGuard)
@Controller('settings')
export class SettingsController {
  constructor(private settingsService: SettingsService) {}

  @Put('profile')
  async updateProfile(@CurrentUser('id') userId: string, @Body('name') name: string) {
    return this.settingsService.updateProfile(userId, name);
  }

  @Post('change-password')
  async changePassword(@CurrentUser('id') userId: string, @Body() dto: ChangePasswordDto) {
    return this.settingsService.changePassword(dto, userId);
  }

  @Get('apikeys')
  async listApiKeys(@CurrentUser('companyId') companyId: string) {
    return this.settingsService.listApiKeys(companyId);
  }

  @Post('apikeys')
  async createApiKey(
    @Body() dto: CreateApiKeyDto,
    @CurrentUser('companyId') companyId: string,
    @CurrentUser('id') userId: string,
  ) {
    return this.settingsService.createApiKey(dto, companyId, userId);
  }

  @Delete('apikeys/:id')
  async deleteApiKey(
    @Param('id') id: string,
    @CurrentUser('companyId') companyId: string,
    @CurrentUser('id') userId: string,
  ) {
    return this.settingsService.deleteApiKey(id, companyId, userId);
  }

  @Get('audit-logs')
  async getAuditLogs(@CurrentUser('id') userId: string) {
    return this.settingsService.getAuditLogs(userId);
  }
}
