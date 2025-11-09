import { IsNumber } from 'class-validator';

export class CreateOrderServiceDto {
    @IsNumber()
    service_id: number;

    @IsNumber()
    order_id: number;

    @IsNumber()
    price: number;

    @IsNumber()
    duration_minutes: number;
}
