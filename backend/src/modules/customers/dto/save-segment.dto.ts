import { IsString, IsNotEmpty, IsOptional, IsEnum, IsObject, IsArray } from 'class-validator';

export class SaveSegmentDto {
  @IsString()
  @IsNotEmpty({ message: 'Segment name is required' })
  name: string;

  @IsString()
  @IsNotEmpty()
  @IsEnum(['STATIC', 'DYNAMIC'])
  type: string;

  @IsObject()
  @IsNotEmpty({ message: 'Filter configuration is required' })
  filters: any;

  @IsArray()
  @IsOptional()
  customerIds?: string[]; // for static segments list mapping
}
