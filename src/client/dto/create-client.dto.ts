import { IsString } from 'class-validator';

export class CreateClientDto {
    @IsString()
    full_name: string;

    @IsString()
    phone: string;

    @IsString()
    address: string;
}
