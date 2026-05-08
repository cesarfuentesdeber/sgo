import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    UpdateDateColumn,
    Index,
    ManyToOne,
    JoinColumn
} from 'typeorm';
import { CanalDifusion } from '../../canal-difusion-sync/entities/canal-difusion.entity';

@Entity('producto')
export class Producto {
    @PrimaryGeneratedColumn({ type: 'bigint' })
    id: number;

    @Index({ unique: true })
    @Column({ name: 'external_id', type: 'text', nullable: true })
    externalId: string;

    @Column({ type: 'text' })
    nombre: string;

    @Column({ name: 'canal_difusion_id', type: 'bigint', nullable: true })
    canalDifusionId: number;

    @Column({ type: 'varchar', length: 20, nullable: true })
    estado: string;

    @UpdateDateColumn({ name: 'updated_at', type: 'timestamptz', nullable: true })
    updatedAt: Date;

    @Column({ name: 'synced_at', type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP', nullable: true })
    syncedAt: Date;

    @ManyToOne(() => CanalDifusion)
    @JoinColumn({ name: 'canal_difusion_id' })
    canalDifusion: CanalDifusion;
}
