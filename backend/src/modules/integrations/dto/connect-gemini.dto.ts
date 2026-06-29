import { IsNotEmpty, IsString } from 'class-validator';

export class ConnectGeminiDto {
  @IsString()
  @IsNotEmpty({ message: 'API Key is required' })
  apiKey: string;
}
