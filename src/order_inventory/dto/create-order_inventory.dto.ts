import { IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateOrderInventoryDto {
    @IsNumber()
    order_id: number;

    @IsNumber()
    inventory_id: number;

    @IsNumber()
    quantity: number;

    @IsNumber()
    price: number;

    @IsOptional()
    @IsString()
    source?: string;
}
