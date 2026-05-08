import { Controller, Get } from '@nestjs/common';
import { AcuerdosService } from './acuerdos.service';

@Controller('acuerdos')
export class AcuerdosController {
    constructor(private readonly acuerdosService: AcuerdosService) {}

    @Get('sync')
    async sync() {
        return this.acuerdosService.sync();
    }
}
