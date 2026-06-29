import { IsNotEmpty, IsString, IsOptional } from 'class-validator';

export class ConnectMsg91Dto {
  @IsString()
  @IsNotEmpty({ message: 'Auth Key is required' })
  authKey: string;

  @IsString()
  @IsOptional()
  senderId?: string;
}
