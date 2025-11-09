import { PartialType } from '@nestjs/mapped-types';
import { CreateOrderServiceDto } from './create-order_service.dto';

export class UpdateOrderServiceDto extends PartialType(CreateOrderServiceDto) { }
