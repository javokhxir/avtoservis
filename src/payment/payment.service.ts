import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Payment } from './entities/payment.entity';
import { CreatePaymentDto } from './dto/create-payment.dto';
import { UpdatePaymentDto } from './dto/update-payment.dto';

@Injectable()
export class PaymentService {
  constructor(
    @InjectRepository(Payment)
    private readonly repo: Repository<Payment>,
  ) { }

  create(createDto: CreatePaymentDto) {
    const payment = this.repo.create(createDto);
    return this.repo.save(payment);
  }

  findAll() {
    return this.repo.find();
  }

  async findOne(id: number) {
    const payment = await this.repo.findOne({ where: { id } });
    if (!payment) throw new NotFoundException('Payment not found');
    return payment;
  }

  async update(id: number, updateDto: UpdatePaymentDto) {
    const payment = await this.findOne(id);
    Object.assign(payment, updateDto);
    return this.repo.save(payment);
  }

  async remove(id: number) {
    const payment = await this.findOne(id);
    return this.repo.remove(payment);
  }
}
