import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import axios from 'axios';
import { Cliente } from './entities/cliente.entity';

@Injectable()
export class ClienteService {
    private readonly logger = new Logger(ClienteService.name);

    constructor(
        @InjectRepository(Cliente)
        private readonly clienteRepo: Repository<Cliente>,
    ) {}

    async sync(): Promise<any> {
        try {
            this.logger.log('Iniciando sincronización de clientes...');
            
            // Realizamos la solicitud a la API para obtener todos los clientes
            const response = await axios.get(`${process.env.API_URL}/clients/alls`);
            const data: any[] = response.data?.data;

            if (!data || !Array.isArray(data)) {
                this.logger.warn('No se encontraron clientes para sincronizar o el formato de respuesta no es válido.');
                return { message: 'No hay datos de clientes' };
            }

            // Mapeamos los clientes a la entidad
            const mappedClientes = data.map((item) => {
                // Convertimos "" a null para evitar que falle el constraint UNIQUE
                const correoNormalizado = item.correo && item.correo.trim() !== "" ? item.correo.trim() : null;

                return {
                    externalId: String(item.id).trim(),
                    nombre: item.nombre,
                    celular: item.celular || null,
                    correo: correoNormalizado,
                    estado: 'terminado',
                    syncedAt: new Date(),
                };
            });

            if (mappedClientes.length > 0) {
                // Upsert bulk
                await this.clienteRepo.upsert(mappedClientes, {
                    conflictPaths: ['externalId'],
                    skipUpdateIfNoValuesChanged: true,
                });
                
                this.logger.log(`Sincronización completada: ${mappedClientes.length} clientes procesados.`);
            }

            return { 
                message: 'Sincronización de clientes completada', 
                totalSynced: mappedClientes.length 
            };
            
        } catch (error) {
            this.logger.error('Error en sync cliente', error.message || error);
            throw error;
        }
    }
}
