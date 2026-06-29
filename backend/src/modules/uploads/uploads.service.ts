import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';

@Injectable()
export class UploadsService {
  constructor(private prisma: PrismaService) {}

  async saveFile(
    file: Express.Multer.File,
    companyId: string,
    userId: string,
  ) {
    if (!companyId) {
      throw new BadRequestException('User is not associated with a company. Onboarding required.');
    }
    if (!file) {
      throw new BadRequestException('No file provided');
    }

    const allowedMimeTypes = [
      'image/png', 'image/jpeg', 'image/gif', 'image/webp',
      'text/csv',
      'application/pdf',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'application/vnd.ms-excel',
    ];

    if (!allowedMimeTypes.includes(file.mimetype)) {
      throw new BadRequestException('Unsupported file format. Allowed: Images, PDF, CSV, Excel.');
    }

    const upload = await this.prisma.upload.create({
      data: {
        companyId,
        userId,
        fileName: file.originalname,
        fileType: file.mimetype.split('/')[0],
        mimeType: file.mimetype,
        fileSize: file.size,
        fileData: file.buffer as any,
      },
      select: {
        id: true,
        fileName: true,
        fileType: true,
        mimeType: true,
        fileSize: true,
        createdAt: true,
      },
    });

    await this.prisma.auditLog.create({
      data: {
        userId,
        action: 'FILE_UPLOADED',
        details: `Uploaded file '${file.originalname}' (${file.size} bytes)`,
      },
    });

    return {
      success: true,
      message: 'File uploaded successfully',
      file: upload,
    };
  }

  async getFile(id: string, companyId: string) {
    const upload = await this.prisma.upload.findFirst({
      where: { id, companyId },
    });

    if (!upload) {
      throw new NotFoundException('File not found or access denied');
    }

    return upload;
  }

  async listFiles(companyId: string) {
    const uploads = await this.prisma.upload.findMany({
      where: { companyId },
      select: {
        id: true,
        fileName: true,
        fileType: true,
        mimeType: true,
        fileSize: true,
        createdAt: true,
      },
      orderBy: { createdAt: 'desc' },
    });

    return { success: true, files: uploads };
  }
}
