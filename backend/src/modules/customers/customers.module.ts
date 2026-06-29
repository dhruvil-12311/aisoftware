import { Module } from '@nestjs/common';
import { PrismaModule } from '../../common/prisma/prisma.module';
import { CustomersController } from './customers.controller';
import { CustomersService } from './customers.service';
import { TagsService } from './tags.service';
import { CustomFieldsService } from './custom-fields.service';
import { NotesService } from './notes.service';
import { SegmentsService } from './segments.service';
import { ImportsService } from '../imports/imports.service';
import { ExportsService } from '../exports/exports.service';

@Module({
  imports: [PrismaModule],
  controllers: [CustomersController],
  providers: [
    CustomersService,
    TagsService,
    CustomFieldsService,
    NotesService,
    SegmentsService,
    ImportsService,
    ExportsService,
  ],
  exports: [CustomersService],
})
export class CustomersModule {}
