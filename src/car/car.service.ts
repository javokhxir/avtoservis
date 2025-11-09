import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Car } from './entities/car.entity';
import { CreateCarDto } from './dto/create-car.dto';
import { UpdateCarDto } from './dto/update-car.dto';

@Injectable()
export class CarService {
  constructor(
    @InjectRepository(Car)
    private readonly repo: Repository<Car>,
  ) { }

  create(createDto: CreateCarDto) {
    const car = this.repo.create(createDto);
    return this.repo.save(car);
  }

  findAll() {
    return this.repo.find();
  }

  async findOne(id: number) {
    const car = await this.repo.findOne({ where: { id } });
    if (!car) throw new NotFoundException('Car not found');
    return car;
  }

  async update(id: number, updateDto: UpdateCarDto) {
    const car = await this.findOne(id);
    Object.assign(car, updateDto);
    return this.repo.save(car);
  }

  async remove(id: number) {
    const car = await this.findOne(id);
    return this.repo.remove(car);
  }
}
