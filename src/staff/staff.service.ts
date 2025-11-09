import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Staff } from './entities/staff.entity';
import { CreateStaffDto } from './dto/create-staff.dto';
import { UpdateStaffDto } from './dto/update-staff.dto';

@Injectable()
export class StaffService {
  constructor(
    @InjectRepository(Staff)
    private readonly repo: Repository<Staff>,
  ) { }

  create(createDto: CreateStaffDto) {
    const staff = this.repo.create(createDto);
    return this.repo.save(staff);
  }

  findAll() {
    return this.repo.find();
  }

  async findOne(id: number) {
    const staff = await this.repo.findOne({ where: { id } });
    if (!staff) throw new NotFoundException('Staff not found');
    return staff;
  }

  async update(id: number, updateDto: UpdateStaffDto) {
    const staff = await this.findOne(id);
    Object.assign(staff, updateDto);
    return this.repo.save(staff);
  }

  async remove(id: number) {
    const staff = await this.findOne(id);
    return this.repo.remove(staff);
  }
}
