import { Controller, Post, Body, Get, Put, UseGuards } from '@nestjs/common';
import { CompanyService } from './company.service';
import { CreateCompanyDto } from './dto/create-company.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';

@UseGuards(JwtAuthGuard)
@Controller('company')
export class CompanyController {
  constructor(private companyService: CompanyService) {}

  @Post('onboard')
  async onboard(@Body() dto: CreateCompanyDto, @CurrentUser('id') userId: string) {
    return this.companyService.createCompany(dto, userId);
  }

  @Get('details')
  async details(@CurrentUser('companyId') companyId: string) {
    return this.companyService.getCompanyDetails(companyId);
  }

  @Put('update')
  async update(
    @Body() dto: CreateCompanyDto,
    @CurrentUser('companyId') companyId: string,
    @CurrentUser('id') userId: string,
  ) {
    return this.companyService.updateCompany(companyId, dto, userId);
  }
}
