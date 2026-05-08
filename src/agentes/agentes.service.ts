import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import axios from 'axios';
import { Agente } from './entities/agentes.entity';

@Injectable()
export class AgentesService {
    private readonly logger = new Logger(AgentesService.name);

    constructor(
        @InjectRepository(Agente)
        private readonly agenteRepo: Repository<Agente>,
    ) {}

    async sync(): Promise<any> {
        try {
            this.logger.log('Iniciando sincronización de agentes...');
            
            // Realizamos la solicitud a la API para obtener todos los agentes
            const response = await axios.get(`${process.env.API_URL}/agents/alls`);
            const data: any[] = response.data?.data || response.data;

            if (!data || !Array.isArray(data)) {
                this.logger.warn('No se encontraron agentes para sincronizar o el formato de respuesta no es válido.');
                return { message: 'No hay datos de agentes' };
            }

            // Mapeamos los agentes a la entidad
            const mappedAgentes = data.map((item) => {
                let estado = 'pendiente';
                if (item.fecha_baja && item.fecha_baja.trim() !== '') {
                    estado = 'terminado';
                }

                return {
                    externalId: String(item.id).trim(),
                    nombre: item.nombre,
                    estado: estado,
                    syncedAt: new Date(),
                };
            });

            if (mappedAgentes.length > 0) {
                // Upsert bulk
                await this.agenteRepo.upsert(mappedAgentes, {
                    conflictPaths: ['externalId'],
                    skipUpdateIfNoValuesChanged: true,
                });
                
                this.logger.log(`Sincronización completada: ${mappedAgentes.length} agentes procesados.`);
            }

            return { 
                message: 'Sincronización de agentes completada', 
                totalSynced: mappedAgentes.length 
            };
            
        } catch (error) {
            this.logger.error('Error en sync agente', error.message || error);
            throw error;
        }
    }
}
