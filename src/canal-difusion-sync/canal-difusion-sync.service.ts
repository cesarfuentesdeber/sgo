import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import axios from 'axios';
import { CanalDifusion } from './entities/canal-difusion.entity';

@Injectable()
export class CanalDifusionSyncService {
    private readonly logger = new Logger(CanalDifusionSyncService.name);

    constructor(
        @InjectRepository(CanalDifusion)
        private readonly repo: Repository<CanalDifusion>,
    ) {}

    async sync(): Promise<void> {
        try {
            const response = await axios.get(`${process.env.API_URL}/canal-difusion/alls`);
            const data: any[] = response.data.data;

            const mapped = data.map((item) => ({
                externalId: String(item.id),
                nombre: item.name ?? null,
                fechaBaja: this.parseFecha(item.fecha_baja),
                estado: 'terminado',
                syncedAt: new Date(),
            }));

            await this.repo.upsert(mapped, {
                conflictPaths: ['externalId'],
                skipUpdateIfNoValuesChanged: true,
            });

            this.logger.log(`Sync completado: ${mapped.length} registros`);
        } catch (error) {
            this.logger.error('Error en sync canal-difusion', error);
        }
    }

    private parseFecha(fecha: string | null): string | null {
        if (!fecha) return null;
        // El formato que llega es "2023/12/31"
        return fecha.replace(/\//g, '-');
    }
}
