import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import axios from 'axios';
import { Producto } from './entities/producto.entity';
import { CanalDifusion } from '../canal-difusion-sync/entities/canal-difusion.entity';

@Injectable()
export class ProductosService {
    private readonly logger = new Logger(ProductosService.name);

    constructor(
        @InjectRepository(Producto)
        private readonly productoRepo: Repository<Producto>,
        @InjectRepository(CanalDifusion)
        private readonly canalDifusionRepo: Repository<CanalDifusion>,
    ) {}

    async sync(): Promise<any> {
        try {
            // 1. Obtener todos los registros de canal_difusion
            const canales = await this.canalDifusionRepo.find();
            
            let totalSynced = 0;

            // 2. Iterar sobre cada canal y hacer la petición a la API
            for (const canal of canales) {
                if (!canal.externalId) {
                    continue;
                }

                this.logger.log(`Sincronizando productos para el canal: ${canal.externalId}`);
                
                try {
                    // Se usa process.env.API_URL tal como en el servicio de canal-difusion
                    const response = await axios.get(`${process.env.API_URL}/canal-difusion/find?code=${canal.externalId}`);
                    const responseData = response.data?.data;
                    
                    if (responseData && Array.isArray(responseData.products)) {
                        const products: any[] = responseData.products;

                        // 3. Mapear los productos recibidos para guardar en la base de datos
                        const mappedProductos = products.map((item) => ({
                            externalId: String(item.id).trim(), // .trim() para limpiar espacios como "SOC   "
                            nombre: item.nombre,
                            canalDifusionId: canal.id, // Relacionamos con el id interno del canal de difusión
                            estado: 'terminado',
                            syncedAt: new Date(),
                        }));

                        if (mappedProductos.length > 0) {
                            // 4. Upsert (actualizar o insertar) los productos en la base de datos
                            await this.productoRepo.upsert(mappedProductos, {
                                conflictPaths: ['externalId'], // Actualizará si ya existe un externalId
                                skipUpdateIfNoValuesChanged: true,
                            });
                            
                            totalSynced += mappedProductos.length;
                            this.logger.log(`Canal ${canal.externalId}: Sincronizados ${mappedProductos.length} productos.`);
                        }
                    } else {
                        this.logger.warn(`Canal ${canal.externalId}: No se encontraron productos o el formato no es válido.`);
                    }
                } catch (apiError) {
                    this.logger.error(`Error obteniendo productos para el canal ${canal.externalId}`, apiError.message);
                }
            }

            this.logger.log(`Sincronización total de productos completada: ${totalSynced} registros en total.`);
            return { message: 'Sincronización de productos completada', totalSynced };
            
        } catch (error) {
            this.logger.error('Error general en sync de productos', error.stack);
            throw error;
        }
    }
}
