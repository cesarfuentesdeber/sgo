import { Controller, Get } from '@nestjs/common';
import { AgentesService } from './agentes.service';

@Controller('agentes')
export class AgentesController {
    constructor(private readonly agentesService: AgentesService) { }

    @Get('sync')
    async sync() {
        return await this.agentesService.sync();
    }
}
