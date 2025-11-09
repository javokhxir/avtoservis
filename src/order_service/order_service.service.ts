import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { OrderService } from './entities/order_service.entity';
import { CreateOrderServiceDto } from './dto/create-order_service.dto';
import { UpdateOrderServiceDto } from './dto/update-order_service.dto';

@Injectable()
export class OrderServiceService {
  constructor(
    @InjectRepository(OrderService)
    private readonly repo: Repository<OrderService>,
  ) { }

  create(createDto: CreateOrderServiceDto) {
    const orderService = this.repo.create(createDto);
    return this.repo.save(orderService);
  }

  findAll() {
    return this.repo.find();
  }

  async findOne(id: number) {
    const orderService = await this.repo.findOne({ where: { id } });
    if (!orderService) throw new NotFoundException('OrderService not found');
    return orderService;
  }

  async update(id: number, updateDto: UpdateOrderServiceDto) {
    const orderService = await this.findOne(id);
    Object.assign(orderService, updateDto);
    return this.repo.save(orderService);
  }

  async remove(id: number) {
    const orderService = await this.findOne(id);
    return this.repo.remove(orderService);
  }
}
