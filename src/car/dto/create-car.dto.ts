import { IsNumber, IsString } from 'class-validator';

export class CreateCarDto {
    @IsNumber()
    client_id: number;

    @IsString()
    brand: string;

    @IsString()
    model: string;

    @IsNumber()
    year: number;

    @IsString()
    registration_number: string;
}
