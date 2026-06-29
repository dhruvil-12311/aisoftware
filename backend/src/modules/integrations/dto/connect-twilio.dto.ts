import { IsNotEmpty, IsString, IsOptional } from 'class-validator';

export class ConnectTwilioDto {
  @IsString()
  @IsNotEmpty({ message: 'Account SID is required' })
  accountSid: string;

  @IsString()
  @IsNotEmpty({ message: 'Auth Token is required' })
  authToken: string;

  @IsString()
  @IsOptional()
  phoneNumberSid?: string;
}
