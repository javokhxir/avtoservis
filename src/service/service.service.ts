import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Service } from './entities/service.entity';
import { CreateServiceDto } from './dto/create-service.dto';
import { UpdateServiceDto } from './dto/update-service.dto';

@Injectable()
export class ServiceService {
  constructor(
    @InjectRepository(Service)
    private readonly repo: Repository<Service>,
  ) { }

  create(createDto: CreateServiceDto) {
    const service = this.repo.create(createDto);
    return this.repo.save(service);
  }

  findAll() {
    return this.repo.find();
  }

  async findOne(id: number) {
    const service = await this.repo.findOne({ where: { id } });
    if (!service) throw new NotFoundException('Service not found');
    return service;
  }

  async update(id: number, updateDto: UpdateServiceDto) {
    const service = await this.findOne(id);
    Object.assign(service, updateDto);
    return this.repo.save(service);
  }

  async remove(id: number) {
    const service = await this.findOne(id);
    return this.repo.remove(service);
  }
}
