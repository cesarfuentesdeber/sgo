import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
    Index
} from 'typeorm';

@Entity('cliente')
export class Cliente {
    @PrimaryGeneratedColumn({ type: 'bigint' })
    id: number;

    @Index({ unique: true })
    @Column({ name: 'external_id', type: 'text', nullable: true })
    externalId: string;

    @Column({ type: 'text' })
    nombre: string;

    @Column({ type: 'text', nullable: true })
    celular: string;

    @Index({ unique: true })
    @Column({ type: 'text', nullable: true })
    correo: string;

    @Column({ type: 'varchar', length: 20, nullable: true })
    estado: string;

    @CreateDateColumn({ name: 'created_at' })
    createdAt: Date;

    @UpdateDateColumn({ name: 'updated_at', type: 'timestamptz', nullable: true })
    updatedAt: Date;

    @Column({ name: 'synced_at', type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP', nullable: true })
    syncedAt: Date;
}
