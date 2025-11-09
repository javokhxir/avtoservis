import { Controller, Get, Post, Patch, Delete, Body, Param, ParseIntPipe } from '@nestjs/common';
import { OrderServiceService } from './order_service.service';
import { CreateOrderServiceDto } from './dto/create-order_service.dto';
import { UpdateOrderServiceDto } from './dto/update-order_service.dto';

@Controller('order-service')
export class OrderServiceController {
  constructor(private readonly service: OrderServiceService) { }

  @Post()
  create(@Body() createDto: CreateOrderServiceDto) {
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
  update(@Param('id', ParseIntPipe) id: number, @Body() updateDto: UpdateOrderServiceDto) {
    return this.service.update(id, updateDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
