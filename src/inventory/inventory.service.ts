import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Inventory } from './entities/inventory.entity';
import { CreateInventoryDto } from './dto/create-inventory.dto';
import { UpdateInventoryDto } from './dto/update-inventory.dto';

@Injectable()
export class InventoryService {
  constructor(
    @InjectRepository(Inventory)
    private readonly inventoryRepo: Repository<Inventory>,
  ) { }

  create(createDto: CreateInventoryDto) {
    const inventory = this.inventoryRepo.create(createDto);
    return this.inventoryRepo.save(inventory);
  }

  findAll() {
    return this.inventoryRepo.find();
  }

  async findOne(id: number) {
    const inventory = await this.inventoryRepo.findOne({ where: { id } });
    if (!inventory) throw new NotFoundException('Inventory not found');
    return inventory;
  }

  async update(id: number, updateDto: UpdateInventoryDto) {
    const inventory = await this.findOne(id);
    Object.assign(inventory, updateDto);
    return this.inventoryRepo.save(inventory);
  }

  async remove(id: number) {
    const inventory = await this.findOne(id);
    return this.inventoryRepo.remove(inventory);
  }
}
