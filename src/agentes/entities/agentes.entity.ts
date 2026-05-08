import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    UpdateDateColumn,
    Index
} from 'typeorm';

@Entity('agente')
export class Agente {
    @PrimaryGeneratedColumn({ type: 'bigint' })
    id: number;

    @Index({ unique: true })
    @Column({ name: 'external_id', type: 'text', nullable: true })
    externalId: string;

    @Column({ type: 'text' })
    nombre: string;

    @Column({ type: 'varchar', length: 20, nullable: true })
    estado: string;

    @UpdateDateColumn({ name: 'updated_at', type: 'timestamptz', nullable: true })
    updatedAt: Date;

    @Column({ name: 'synced_at', type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP', nullable: true })
    syncedAt: Date;
}
