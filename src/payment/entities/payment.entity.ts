import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('payment')
export class Payment {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    client_id: number;

    @Column()
    order_id: number;

    @Column('decimal')
    amount: number;

    @Column()
    method: string;

    @Column({ default: 'pending' })
    status: string;

    @Column({ type: 'timestamp', nullable: true })
    paid_at: Date;

    @CreateDateColumn({ type: 'timestamp' })
    created_at: Date;

    @UpdateDateColumn({ type: 'timestamp' })
    updated_at: Date;
}
