import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AgentesService } from './agentes.service';
import { AgentesController } from './agentes.controller';
import { Agente } from './entities/agentes.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Agente])],
  providers: [AgentesService],
  controllers: [AgentesController],
  exports: [AgentesService]
})
export class AgentesModule {}
