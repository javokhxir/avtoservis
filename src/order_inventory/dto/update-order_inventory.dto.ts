import { PartialType } from '@nestjs/mapped-types';
import { CreateOrderInventoryDto } from './create-order_inventory.dto';

export class UpdateOrderInventoryDto extends PartialType(CreateOrderInventoryDto) { }
