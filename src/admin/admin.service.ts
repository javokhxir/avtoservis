import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Admin } from './entities/admin.entity';
import { CreateAdminDto } from './dto/create-admin.dto';
import { UpdateAdminDto } from './dto/update-admin.dto';

@Injectable()
export class AdminService {
  constructor(
    @InjectRepository(Admin)
    private readonly repo: Repository<Admin>,
  ) { }

  create(createDto: CreateAdminDto) {
    const admin = this.repo.create(createDto);
    return this.repo.save(admin);
  }

  findAll() {
    return this.repo.find();
  }

  async findOne(id: number) {
    const admin = await this.repo.findOne({ where: { id } });
    if (!admin) throw new NotFoundException('Admin not found');
    return admin;
  }

  async update(id: number, updateDto: UpdateAdminDto) {
    const admin = await this.findOne(id);
    Object.assign(admin, updateDto);
    return this.repo.save(admin);
  }

  async remove(id: number) {
    const admin = await this.findOne(id);
    return this.repo.remove(admin);
  }
}
