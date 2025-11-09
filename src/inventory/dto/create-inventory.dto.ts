import { IsString, IsNumber, IsOptional } from 'class-validator';

export class CreateInventoryDto {
    @IsString()
    name: string;

    @IsString()
    type: string;

    @IsString()
    car_brand: string;

    @IsString()
    car_model: string;

    @IsNumber()
    quantity: number;

    @IsNumber()
    price: number;

    @IsOptional()
    @IsString()
    status?: string;
}
