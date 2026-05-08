import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DatabaseModule } from './database/database.module';
import { ClienteModule } from './cliente/cliente.module';
import { CanalDifusionSyncModule } from './canal-difusion-sync/canal-difusion-sync.module';
import { ProductosModule } from './productos/productos.module';
import { AgentesModule } from './agentes/agentes.module';
import { AcuerdosModule } from './acuerdos/acuerdos.module';
import { PedidosModule } from './pedidos/pedidos.module';

@Module({
  imports: [DatabaseModule, ClienteModule, CanalDifusionSyncModule, ProductosModule, AgentesModule, AcuerdosModule, PedidosModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
