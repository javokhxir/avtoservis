import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('order_service')
export class OrderService {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    service_id: number;

    @Column()
    order_id: number;

    @Column('decimal')
    price: number;

    @Column('int')
    duration_minutes: number;
}
