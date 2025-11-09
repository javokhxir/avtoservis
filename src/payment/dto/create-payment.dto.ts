import { IsNumber, IsString, IsOptional, IsDateString } from 'class-validator';

export class CreatePaymentDto {
    @IsNumber()
    client_id: number;

    @IsNumber()
    order_id: number;

    @IsNumber()
    amount: number;

    @IsString()
    method: string;

    @IsOptional()
    @IsString()
    status?: string;

    @IsOptional()
    @IsDateString()
    paid_at?: Date;
}
