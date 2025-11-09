import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('appointment')
export class Appointment {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    staff_id: number;

    @Column()
    client_id: number;

    @Column('timestamp')
    appointment_time: Date;

    @Column()
    car_id: number;

    @Column({ default: 'scheduled' })
    status: string;

    @Column({ nullable: true })
    notes: string;

    @CreateDateColumn({ type: 'timestamp' })
    created_at: Date;

    @UpdateDateColumn({ type: 'timestamp' })
    updated_at: Date;
}
