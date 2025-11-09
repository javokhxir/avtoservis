import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OrderService } from './entities/order_service.entity';
import { OrderServiceService } from './order_service.service';
import { OrderServiceController } from './order_service.controller';

@Module({
  imports: [TypeOrmModule.forFeature([OrderService])],
  controllers: [OrderServiceController],
  providers: [OrderServiceService],
})
export class OrderServiceModule { }
