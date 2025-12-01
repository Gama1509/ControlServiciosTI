
import { Controller, Get, Param, UseGuards, Res, ParseUUIDPipe } from '@nestjs/common';
import { Response } from 'express';
import { ArchivosService } from './archivos.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('archivos')
@UseGuards(JwtAuthGuard)
export class ArchivosController {
  constructor(private readonly archivosService: ArchivosService) {}

  @Get(':id')
  async downloadFile(@Param('id', ParseUUIDPipe) id: string, @Res() res: Response) {
    const filePath = await this.archivosService.getFilePath(id);
    const archivo = await this.archivosService.findOne(id);
    res.download(filePath, archivo.nombre_archivo);
  }
}
