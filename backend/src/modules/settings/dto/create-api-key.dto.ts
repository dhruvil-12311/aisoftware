import { IsNotEmpty, IsString, IsOptional, IsDateString } from 'class-validator';

export class CreateApiKeyDto {
  @IsString()
  @IsNotEmpty({ message: 'API Key name is required' })
  name: string;

  @IsDateString()
  @IsOptional()
  expiresAt?: string;
}
