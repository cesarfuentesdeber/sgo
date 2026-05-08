import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    UpdateDateColumn,
    Index,
    ManyToOne,
    JoinColumn
} from 'typeorm';
import { Cliente } from '../../../cliente/entities/cliente.entity';

@Entity('acuerdo')
export class Acuerdo {
    @PrimaryGeneratedColumn({ type: 'bigint' })
    id: number;

    @Index({ unique: true })
    @Column({ name: 'external_id', type: 'text', nullable: true })
    externalId: string;

    @Column({ type: 'date', nullable: true })
    fecha: Date;

    @Column({ type: 'text', nullable: true })
    titulo: string;

    @Column({ type: 'text', nullable: true })
    texto: string;

    @Column({ name: 'fecha_inicio', type: 'date', nullable: true })
    fechaInicio: Date;

    @Column({ name: 'fecha_final', type: 'date', nullable: true })
    fechaFinal: Date;

    @Column({ name: 'importe_total', type: 'numeric', precision: 12, scale: 2, nullable: true })
    importeTotal: number;

    @Column({ name: 'consumo_propio', type: 'boolean', nullable: true })
    consumoPropio: boolean;

    @Column({ name: 'cliente_id', type: 'bigint', nullable: true })
    clienteId: number;

    @ManyToOne(() => Cliente)
    @JoinColumn({ name: 'cliente_id' })
    cliente: Cliente;

    @Column({ type: 'varchar', length: 20, nullable: true })
    estado: string;

    @UpdateDateColumn({ name: 'updated_at', type: 'timestamptz', nullable: true })
    updatedAt: Date;

    @Column({ name: 'synced_at', type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP', nullable: true })
    syncedAt: Date;
}
