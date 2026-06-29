import { Controller, Post, UseInterceptors, UploadedFile, Get, Param, Res, UseGuards } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { UploadsService } from './uploads.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import * as express from 'express';

@UseGuards(JwtAuthGuard)
@Controller('uploads')
export class UploadsController {
  constructor(private uploadsService: UploadsService) {}

  @Post()
  @UseInterceptors(FileInterceptor('file'))
  async uploadFile(
    @UploadedFile() file: Express.Multer.File,
    @CurrentUser('companyId') companyId: string,
    @CurrentUser('id') userId: string,
  ) {
    return this.uploadsService.saveFile(file, companyId, userId);
  }

  @Get('list')
  async listFiles(@CurrentUser('companyId') companyId: string) {
    return this.uploadsService.listFiles(companyId);
  }

  @Get(':id')
  async downloadFile(
    @Param('id') id: string,
    @CurrentUser('companyId') companyId: string,
    @Res() res: express.Response,
  ) {
    const upload = await this.uploadsService.getFile(id, companyId);
    
    res.setHeader('Content-Type', upload.mimeType);
    res.setHeader('Content-Disposition', `attachment; filename="${upload.fileName}"`);
    res.send(upload.fileData);
  }
}
