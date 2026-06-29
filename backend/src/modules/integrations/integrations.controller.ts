import { Controller, Post, Body, Get, UseGuards } from '@nestjs/common';
import { IntegrationsService } from './integrations.service';
import { ConnectGeminiDto } from './dto/connect-gemini.dto';
import { ConnectMsg91Dto } from './dto/connect-msg91.dto';
import { ConnectWhatsappDto } from './dto/connect-whatsapp.dto';
import { ConnectTwilioDto } from './dto/connect-twilio.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';

@UseGuards(JwtAuthGuard)
@Controller('integrations')
export class IntegrationsController {
  constructor(private integrationsService: IntegrationsService) {}

  @Post('gemini')
  async connectGemini(
    @Body() dto: ConnectGeminiDto,
    @CurrentUser('companyId') companyId: string,
    @CurrentUser('id') userId: string,
  ) {
    return this.integrationsService.connectGemini(dto, companyId, userId);
  }

  @Post('msg91')
  async connectMsg91(
    @Body() dto: ConnectMsg91Dto,
    @CurrentUser('companyId') companyId: string,
    @CurrentUser('id') userId: string,
  ) {
    return this.integrationsService.connectMsg91(dto, companyId, userId);
  }

  @Post('whatsapp')
  async connectWhatsapp(
    @Body() dto: ConnectWhatsappDto,
    @CurrentUser('companyId') companyId: string,
    @CurrentUser('id') userId: string,
  ) {
    return this.integrationsService.connectWhatsapp(dto, companyId, userId);
  }

  @Post('twilio')
  async connectTwilio(
    @Body() dto: ConnectTwilioDto,
    @CurrentUser('companyId') companyId: string,
    @CurrentUser('id') userId: string,
  ) {
    return this.integrationsService.connectTwilio(dto, companyId, userId);
  }

  @Get('list')
  async getConnections(@CurrentUser('companyId') companyId: string) {
    return this.integrationsService.getConnections(companyId);
  }
}
