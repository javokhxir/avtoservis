import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Client } from './entities/client.entity';
import { CreateClientDto } from './dto/create-client.dto';
import { UpdateClientDto } from './dto/update-client.dto';

@Injectable()
export class ClientService {
  constructor(
    @InjectRepository(Client)
    private readonly repo: Repository<Client>,
  ) { }

  create(createDto: CreateClientDto) {
    const client = this.repo.create(createDto);
    return this.repo.save(client);
  }

  findAll() {
    return this.repo.find();
  }

  async findOne(id: number) {
    const client = await this.repo.findOne({ where: { id } });
    if (!client) throw new NotFoundException('Client not found');
    return client;
  }

  async update(id: number, updateDto: UpdateClientDto) {
    const client = await this.findOne(id);
    Object.assign(client, updateDto);
    return this.repo.save(client);
  }

  async remove(id: number) {
    const client = await this.findOne(id);
    return this.repo.remove(client);
  }
}
