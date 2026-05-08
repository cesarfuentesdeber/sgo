import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductosService } from './productos.service';
import { ProductosController } from './productos.controller';
import { Producto } from './entities/producto.entity';
import { CanalDifusion } from '../canal-difusion-sync/entities/canal-difusion.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Producto, CanalDifusion])],
  providers: [ProductosService],
  controllers: [ProductosController]
})
export class ProductosModule {}
