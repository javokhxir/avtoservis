import { IsNumber, IsString, IsOptional, IsDateString } from 'class-validator';

export class CreateAppointmentDto {
    @IsNumber()
    staff_id: number;

    @IsNumber()
    client_id: number;

    @IsDateString()
    appointment_time: Date;

    @IsNumber()
    car_id: number;

    @IsOptional()
    @IsString()
    status?: string;

    @IsOptional()
    @IsString()
    notes?: string;
}
