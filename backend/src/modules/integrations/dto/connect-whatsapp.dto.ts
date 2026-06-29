import { IsNotEmpty, IsString, IsOptional } from 'class-validator';

export class ConnectWhatsappDto {
  @IsString()
  @IsNotEmpty({ message: 'Access Token is required' })
  accessToken: string;

  @IsString()
  @IsOptional()
  appId?: string;

  @IsString()
  @IsOptional()
  appSecret?: string;
}
