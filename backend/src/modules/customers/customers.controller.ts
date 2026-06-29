import { 
  Controller, 
  Get, 
  Post, 
  Put, 
  Delete, 
  Body, 
  Param, 
  Query, 
  UseGuards, 
  Res,
  HttpStatus
} from '@nestjs/common';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { CustomersService } from './customers.service';
import { TagsService } from './tags.service';
import { CustomFieldsService } from './custom-fields.service';
import { NotesService } from './notes.service';
import { SegmentsService } from './segments.service';
import { ImportsService } from '../imports/imports.service';
import { ExportsService } from '../exports/exports.service';
import { CreateCustomerDto } from './dto/create-customer.dto';
import { UpdateCustomerDto } from './dto/update-customer.dto';
import { SaveSegmentDto } from './dto/save-segment.dto';
import * as express from 'express';

@UseGuards(JwtAuthGuard)
@Controller('customers')
export class CustomersController {
  constructor(
    private customersService: CustomersService,
    private tagsService: TagsService,
    private customFieldsService: CustomFieldsService,
    private notesService: NotesService,
    private segmentsService: SegmentsService,
    private importsService: ImportsService,
    private exportsService: ExportsService,
  ) {}

  // ----------------------------------------------------
  // CUSTOMER PROFILE MANAGEMENT
  // ----------------------------------------------------
  @Post()
  async create(
    @Body() dto: CreateCustomerDto,
    @CurrentUser('companyId') companyId: string,
    @CurrentUser('id') userId: string,
  ) {
    return this.customersService.create(dto, companyId, userId);
  }

  @Get('list')
  async findAll(
    @CurrentUser('companyId') companyId: string,
    @Query('page') page?: string,
    @Query('limit') limit?: string,
    @Query('search') search?: string,
    @Query('status') status?: string,
    @Query('priority') priority?: string,
    @Query('leadSource') leadSource?: string,
    @Query('assignedTo') assignedTo?: string,
    @Query('tag') tag?: string,
    @Query('isArchived') isArchived?: string,
    @Query('isFavorite') isFavorite?: string,
    @Query('sortBy') sortBy?: string,
    @Query('sortOrder') sortOrder?: 'asc' | 'desc',
  ) {
    return this.customersService.findAll(companyId, {
      page: page ? parseInt(page) : undefined,
      limit: limit ? parseInt(limit) : undefined,
      search,
      status,
      priority,
      leadSource,
      assignedTo,
      tag,
      isArchived: isArchived === 'true' ? true : isArchived === 'false' ? false : undefined,
      isFavorite: isFavorite === 'true' ? true : isFavorite === 'false' ? false : undefined,
      sortBy,
      sortOrder,
    });
  }

  @Get('duplicates')
  async checkDuplicates(
    @CurrentUser('companyId') companyId: string,
    @Query('email') email?: string,
    @Query('phone') phone?: string,
    @Query('firstName') firstName?: string,
    @Query('lastName') lastName?: string,
  ) {
    return this.customersService.detectDuplicates({ email, phone, firstName, lastName }, companyId);
  }

  @Post('merge')
  async merge(
    @Body('primaryId') primaryId: string,
    @Body('secondaryId') secondaryId: string,
    @CurrentUser('companyId') companyId: string,
    @CurrentUser('id') userId: string,
  ) {
    return this.customersService.merge(primaryId, secondaryId, companyId, userId);
  }

  @Get(':id')
  async findOne(
    @Param('id') id: string,
    @CurrentUser('companyId') companyId: string,
  ) {
    return this.customersService.findOne(id, companyId);
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() dto: UpdateCustomerDto,
    @CurrentUser('companyId') companyId: string,
    @CurrentUser('id') userId: string,
  ) {
    return this.customersService.update(id, dto, companyId, userId);
  }

  @Delete(':id')
  async softDelete(
    @Param('id') id: string,
    @CurrentUser('companyId') companyId: string,
    @CurrentUser('id') userId: string,
  ) {
    return this.customersService.softDelete(id, companyId, userId);
  }

  @Post(':id/restore')
  async restore(
    @Param('id') id: string,
    @CurrentUser('companyId') companyId: string,
    @CurrentUser('id') userId: string,
  ) {
    return this.customersService.restore(id, companyId, userId);
  }

  @Get(':id/timeline')
  async getTimeline(
    @Param('id') id: string,
    @CurrentUser('companyId') companyId: string,
  ) {
    return this.customersService.getTimeline(id, companyId);
  }

  // ----------------------------------------------------
  // BULK OPERATIONS
  // ----------------------------------------------------
  @Post('bulk-delete')
  async bulkDelete(
    @Body('ids') ids: string[],
    @CurrentUser('companyId') companyId: string,
    @CurrentUser('id') userId: string,
  ) {
    return this.customersService.bulkDelete(ids, companyId, userId);
  }

  @Post('bulk-update')
  async bulkUpdate(
    @Body('ids') ids: string[],
    @Body('updates') updates: Partial<UpdateCustomerDto>,
    @CurrentUser('companyId') companyId: string,
  ) {
    return this.customersService.bulkUpdate(ids, updates, companyId);
  }

  @Post('bulk-assign')
  async bulkAssign(
    @Body('ids') ids: string[],
    @Body('assignedTo') assignedTo: string,
    @CurrentUser('companyId') companyId: string,
  ) {
    return this.customersService.bulkAssign(ids, assignedTo, companyId);
  }

  // ----------------------------------------------------
  // CUSTOM TAGS OPERATIONS
  // ----------------------------------------------------
  @Post('tags')
  async createTag(
    @Body('name') name: string,
    @Body('color') color: string,
    @CurrentUser('companyId') companyId: string,
  ) {
    return this.tagsService.create(name, color, companyId);
  }

  @Get('tags/list')
  async listTags(@CurrentUser('companyId') companyId: string) {
    return this.tagsService.list(companyId);
  }

  @Get('tags/popular')
  async popularTags(@CurrentUser('companyId') companyId: string) {
    return this.tagsService.getPopular(companyId);
  }

  @Post('tags/assign-bulk')
  async assignTagsBulk(
    @Body('customerIds') customerIds: string[],
    @Body('tagIds') tagIds: string[],
    @CurrentUser('companyId') companyId: string,
  ) {
    return this.tagsService.assignBulk(customerIds, tagIds, companyId);
  }

  @Delete('tags/:id')
  async deleteTag(
    @Param('id') id: string,
    @CurrentUser('companyId') companyId: string,
  ) {
    return this.tagsService.delete(id, companyId);
  }

  // ----------------------------------------------------
  // CUSTOM FIELDS OPERATIONS
  // ----------------------------------------------------
  @Post('custom-fields')
  async createCustomField(
    @Body() body: { name: string; type: string; options?: string[]; isRequired?: boolean; defaultValue?: string },
    @CurrentUser('companyId') companyId: string,
  ) {
    return this.customFieldsService.create(body, companyId);
  }

  @Get('custom-fields/list')
  async listCustomFields(@CurrentUser('companyId') companyId: string) {
    return this.customFieldsService.list(companyId);
  }

  @Delete('custom-fields/:id')
  async deleteCustomField(
    @Param('id') id: string,
    @CurrentUser('companyId') companyId: string,
  ) {
    return this.customFieldsService.delete(id, companyId);
  }

  // ----------------------------------------------------
  // CUSTOM NOTES OPERATIONS
  // ----------------------------------------------------
  @Post('notes')
  async createNote(
    @Body() body: { customerId: string; content: string; isPinned?: boolean; attachments?: any[] },
    @CurrentUser('companyId') companyId: string,
    @CurrentUser('id') userId: string,
  ) {
    return this.notesService.create(body, companyId, userId);
  }

  @Get('notes/customer/:customerId')
  async getNotes(
    @Param('customerId') customerId: string,
    @CurrentUser('companyId') companyId: string,
  ) {
    return this.notesService.findByCustomer(customerId, companyId);
  }

  @Put('notes/:id')
  async updateNote(
    @Param('id') id: string,
    @Body() body: { content?: string; isPinned?: boolean; attachments?: any[] },
    @CurrentUser('companyId') companyId: string,
    @CurrentUser('id') userId: string,
  ) {
    return this.notesService.update(id, body, companyId, userId);
  }

  @Delete('notes/:id')
  async deleteNote(
    @Param('id') id: string,
    @CurrentUser('companyId') companyId: string,
  ) {
    return this.notesService.delete(id, companyId);
  }

  // ----------------------------------------------------
  // SEGMENTS OPERATIONS
  // ----------------------------------------------------
  @Post('segments')
  async createSegment(
    @Body() dto: SaveSegmentDto,
    @CurrentUser('companyId') companyId: string,
  ) {
    return this.segmentsService.create(dto, companyId);
  }

  @Get('segments/list')
  async listSegments(@CurrentUser('companyId') companyId: string) {
    return this.segmentsService.list(companyId);
  }

  @Get('segments/:id/members')
  async getSegmentMembers(
    @Param('id') id: string,
    @CurrentUser('companyId') companyId: string,
  ) {
    return this.segmentsService.getMembers(id, companyId);
  }

  @Delete('segments/:id')
  async deleteSegment(
    @Param('id') id: string,
    @CurrentUser('companyId') companyId: string,
  ) {
    return this.segmentsService.delete(id, companyId);
  }

  // ----------------------------------------------------
  // IMPORTS OPERATIONS
  // ----------------------------------------------------
  @Post('imports/preview')
  async previewImport(
    @Body('csvData') csvData: string,
    @Body('columnMap') columnMap: any,
  ) {
    return this.importsService.preview(csvData, columnMap);
  }

  @Post('imports/execute')
  async executeImport(
    @Body('csvData') csvData: string,
    @Body('columnMap') columnMap: any,
    @Body('fileName') fileName: string,
    @CurrentUser('companyId') companyId: string,
    @CurrentUser('id') userId: string,
  ) {
    return this.importsService.executeImport(csvData, columnMap, fileName, companyId, userId);
  }

  @Post('imports/:id/rollback')
  async rollbackImport(
    @Param('id') id: string,
    @CurrentUser('companyId') companyId: string,
  ) {
    return this.importsService.rollback(id, companyId);
  }

  @Get('imports/list')
  async listImports(@CurrentUser('companyId') companyId: string) {
    return this.importsService.list(companyId);
  }

  @Get('imports/:id/logs')
  async getImportLogs(@Param('id') id: string) {
    return this.importsService.getLogs(id);
  }

  // ----------------------------------------------------
  // EXPORTS OPERATIONS
  // ----------------------------------------------------
  @Post('exports/execute')
  async exportCustomers(
    @CurrentUser('companyId') companyId: string,
    @CurrentUser('id') userId: string,
    @Body() body: { format: 'CSV' | 'EXCEL' | 'JSON'; scope: 'ALL' | 'FILTERED' | 'SELECTED'; customerIds?: string[]; filters?: any },
    @Res() res: express.Response,
  ) {
    const result = await this.exportsService.exportData(companyId, userId, body);
    
    if (body.format === 'JSON') {
      res.setHeader('Content-Type', result.contentType);
      res.status(HttpStatus.OK).send(result.data);
    } else {
      res.setHeader('Content-Type', result.contentType);
      res.setHeader('Content-Disposition', `attachment; filename="customers_export_${Date.now()}.csv"`);
      res.status(HttpStatus.OK).send(result.data);
    }
  }

  @Get('exports/history')
  async exportHistory(@CurrentUser('companyId') companyId: string) {
    return this.exportsService.getHistory(companyId);
  }
}
