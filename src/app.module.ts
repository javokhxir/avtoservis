import { Module } from '@nestjs/common';
import { AdminModule } from './admin/admin.module';
import { StaffModule } from './staff/staff.module';
import { ClientModule } from './client/client.module';
import { InventoryModule } from './inventory/inventory.module';
import { OrderInventoryModule } from './order_inventory/order_inventory.module';
import { AppointmentModule } from './appointment/appointment.module';
import { PaymentModule } from './payment/payment.module';
import { OrderModule } from './order/order.module';
import { OrderServiceModule } from './order_service/order_service.module';
import { ServiceModule } from './service/service.module';
import { CarModule } from './car/car.module';

import { TypeOrmModule } from "@nestjs/typeorm"

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres', 
      host: 'localhost',
      port: 5432,       
      username: 'postgres',
      password: '1234',
      database: 'imtihon_5',
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: true,
    }),
    AdminModule, StaffModule, ClientModule, InventoryModule, OrderInventoryModule, AppointmentModule, PaymentModule, OrderModule, OrderServiceModule, ServiceModule, CarModule],
})
export class AppModule { }
