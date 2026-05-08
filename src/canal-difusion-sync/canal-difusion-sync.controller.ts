import { Controller, Get } from '@nestjs/common';
import { CanalDifusionSyncService } from './canal-difusion-sync.service';

@Controller('canal')
export class CanalDifusionSyncController {
    constructor(private readonly service: CanalDifusionSyncService) { }

    @Get('sync')
    async sync() {
        await this.service.sync();
        return { message: 'Sync ejecutado' };
    }
}
