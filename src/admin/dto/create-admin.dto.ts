import { IsString, IsEmail, IsBoolean, IsOptional } from 'class-validator';

export class CreateAdminDto {
  @IsString()
  first_name: string;

  @IsString()
  last_name: string;

  @IsEmail()
  email: string;

  @IsString()
  password: string;

  @IsOptional()
  @IsBoolean()
  is_creator?: boolean;
}
