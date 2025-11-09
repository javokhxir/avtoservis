import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order } from './entities/order.entity';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';

@Injectable()
export class OrderService {
  constructor(
    @InjectRepository(Order)
    private readonly repo: Repository<Order>,
  ) { }

  create(createDto: CreateOrderDto) {
    const order = this.repo.create(createDto);
    return this.repo.save(order);
  }

  findAll() {
    return this.repo.find();
  }

  async findOne(id: number) {
    const order = await this.repo.findOne({ where: { id } });
    if (!order) throw new NotFoundException('Order not found');
    return order;
  }

  async update(id: number, updateDto: UpdateOrderDto) {
    const order = await this.findOne(id);
    Object.assign(order, updateDto);
    return this.repo.save(order);
  }

  async remove(id: number) {
    const order = await this.findOne(id);
    return this.repo.remove(order);
  }
}
