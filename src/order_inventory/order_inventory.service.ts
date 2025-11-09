import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { OrderInventory } from './entities/order_inventory.entity';
import { CreateOrderInventoryDto } from './dto/create-order_inventory.dto';
import { UpdateOrderInventoryDto } from './dto/update-order_inventory.dto';

@Injectable()
export class OrderInventoryService {
  constructor(
    @InjectRepository(OrderInventory)
    private readonly repo: Repository<OrderInventory>,
  ) { }

  create(createDto: CreateOrderInventoryDto) {
    const orderInventory = this.repo.create(createDto);
    return this.repo.save(orderInventory);
  }

  findAll() {
    return this.repo.find();
  }

  async findOne(id: number) {
    const item = await this.repo.findOne({ where: { id } });
    if (!item) throw new NotFoundException('OrderInventory not found');
    return item;
  }

  async update(id: number, updateDto: UpdateOrderInventoryDto) {
    const item = await this.findOne(id);
    Object.assign(item, updateDto);
    return this.repo.save(item);
  }

  async remove(id: number) {
    const item = await this.findOne(id);
    return this.repo.remove(item);
  }
}
