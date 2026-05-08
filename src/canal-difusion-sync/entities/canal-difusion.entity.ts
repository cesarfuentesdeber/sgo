import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
    Index,
} from 'typeorm';

@Entity('canal_difusion')
export class CanalDifusion {
    @PrimaryGeneratedColumn()
    id: number;

    @Index({ unique: true })
    @Column({ name: 'external_id' })
    externalId: string;

    @Column({ nullable: true })
    nombre: string;

    @Column({ name: 'fecha_baja', type: 'date', nullable: true })
    fechaBaja: string | null;

    @Column({ default: 'terminado' })
    estado: string;

    @UpdateDateColumn({ name: 'updated_at' })
    updatedAt: Date;

    @Column({ name: 'synced_at', type: 'timestamptz', nullable: true })
    syncedAt: Date;

    @CreateDateColumn({ name: 'created_at' })
    createdAt: Date;
}
