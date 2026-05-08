import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AcuerdosService } from './acuerdos.service';
import { AcuerdosController } from './acuerdos.controller';
import { Acuerdo } from './dto/entities/acuerdos.entity';
import { Cliente } from '../cliente/entities/cliente.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Acuerdo, Cliente])],
  providers: [AcuerdosService],
  controllers: [AcuerdosController]
})
export class AcuerdosModule {}
