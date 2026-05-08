import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CanalDifusion } from './entities/canal-difusion.entity';
import { CanalDifusionSyncService } from './canal-difusion-sync.service';
import { CanalDifusionSyncController } from './canal-difusion-sync.controller';

@Module({
    imports: [TypeOrmModule.forFeature([CanalDifusion])],
    providers: [CanalDifusionSyncService],
    controllers: [CanalDifusionSyncController],
})
export class CanalDifusionSyncModule {}
