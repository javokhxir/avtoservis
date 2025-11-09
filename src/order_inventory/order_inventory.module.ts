import { Module } from '@nestjs/common';
import { OrderInventoryService } from './order_inventory.service';
import { OrderInventoryController } from './order_inventory.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OrderInventory } from './entities/order_inventory.entity';

@Module({
  imports: [TypeOrmModule.forFeature([OrderInventory])],
  controllers: [OrderInventoryController],
  providers: [OrderInventoryService],
})
export class OrderInventoryModule {}
