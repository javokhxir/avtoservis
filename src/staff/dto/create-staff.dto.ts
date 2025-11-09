import { IsString, IsEmail, IsOptional } from 'class-validator';

export class CreateStaffDto {
    @IsString()
    full_name: string;

    @IsString()
    phone: string;

    @IsString()
    role: string;

    @IsEmail()
    email: string;

    @IsString()
    password: string;
}
