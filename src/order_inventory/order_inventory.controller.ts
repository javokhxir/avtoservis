import { Controller, Get, Post, Patch, Delete, Body, Param, ParseIntPipe } from '@nestjs/common';
import { OrderInventoryService } from './order_inventory.service';
import { CreateOrderInventoryDto } from './dto/create-order_inventory.dto';
import { UpdateOrderInventoryDto } from './dto/update-order_inventory.dto';

@Controller('order-inventory')
export class OrderInventoryController {
  constructor(private readonly service: OrderInventoryService) { }

  @Post()
  create(@Body() createDto: CreateOrderInventoryDto) {
    return this.service.create(createDto);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() updateDto: UpdateOrderInventoryDto) {
    return this.service.update(id, updateDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
