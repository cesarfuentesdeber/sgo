import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import axios from 'axios';
import { Acuerdo } from './dto/entities/acuerdos.entity';
import { Cliente } from '../cliente/entities/cliente.entity';

@Injectable()
export class AcuerdosService {
    private readonly logger = new Logger(AcuerdosService.name);

    constructor(
        @InjectRepository(Acuerdo)
        private readonly acuerdoRepo: Repository<Acuerdo>,
        @InjectRepository(Cliente)
        private readonly clienteRepo: Repository<Cliente>,
    ) {}

    async sync(): Promise<any> {
        try {
            this.logger.log('Iniciando sincronización de acuerdos...');
            
            // Realizamos la solicitud a la API para obtener todos los acuerdos
            const response = await axios.get(`${process.env.API_URL}/acuerdo/alls`);
            
            let data = response.data?.data || response.data;
            if (!Array.isArray(data)) {
                if (data && data.id) {
                    // It's a single object
                    data = [data];
                } else {
                    data = [];
                }
            }

            if (!data || data.length === 0) {
                this.logger.warn('No se encontraron acuerdos para sincronizar o el formato de respuesta no es válido.');
                return { message: 'No hay datos de acuerdos' };
            }

            // Obtain clients to map externalId to internal database id
            const clientes = await this.clienteRepo.find({ select: ['id', 'externalId'] });
            const clienteMap = new Map(clientes.map(c => [c.externalId, c.id]));

            const mappedAcuerdos: any[] = [];
            for (const item of data) {
                if (!item || !item.id) continue;

                const clienteExternalId = item.cliente?.id ? String(item.cliente.id).trim() : null;
                const internalClienteId = clienteExternalId ? clienteMap.get(clienteExternalId) : null;

                // Handle string to boolean conversion for consumoPropio
                let consumoPropio = false;
                if (item.consumo_propio) {
                    const parseConsumo = parseFloat(item.consumo_propio);
                    if (!isNaN(parseConsumo) && parseConsumo > 0) {
                        consumoPropio = true;
                    } else if (item.consumo_propio === true || item.consumo_propio === 'true') {
                        consumoPropio = true;
                    }
                }

                // estado in API is boolean. false -> 'terminado', true -> 'pendiente'
                const estadoStr = item.estado ? 'pendiente' : 'terminado';

                mappedAcuerdos.push({
                    externalId: String(item.id).trim(),
                    fecha: item.fecha ? new Date(item.fecha) : null,
                    titulo: item.titulo || null,
                    texto: item.texto || null,
                    fechaInicio: item.fecha_inicio ? new Date(item.fecha_inicio) : null,
                    fechaFinal: item.fecha_fin ? new Date(item.fecha_fin) : null, // Mapped from fecha_fin to fechaFinal
                    importeTotal: item.importe_total ? parseFloat(item.importe_total) : null,
                    consumoPropio: consumoPropio,
                    clienteId: internalClienteId || null,
                    estado: estadoStr,
                    syncedAt: new Date()
                });
            }

            if (mappedAcuerdos.length > 0) {
                // Upsert bulk
                await this.acuerdoRepo.upsert(mappedAcuerdos, {
                    conflictPaths: ['externalId'],
                    skipUpdateIfNoValuesChanged: true,
                });
                
                this.logger.log(`Sincronización completada: ${mappedAcuerdos.length} acuerdos procesados.`);
            }

            return { 
                message: 'Sincronización de acuerdos completada', 
                totalSynced: mappedAcuerdos.length 
            };
            
        } catch (error) {
            this.logger.error('Error en sync acuerdo', error.message || error);
            throw error;
        }
    }
}
