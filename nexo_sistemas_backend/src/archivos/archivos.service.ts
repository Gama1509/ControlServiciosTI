
import { Injectable, NotFoundException, BadRequestException, InternalServerErrorException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ArchivoAdjunto } from './entities/archivo-adjunto.entity';
import { Servicio } from '../servicios/entities/servicio.entity';
import { Usuario } from '../users/entities/user.entity';
import { HistorialService } from '../historial/historial.service';
import { promises as fs } from 'fs';
import { join } from 'path';

@Injectable()
export class ArchivosService {
  constructor(
    @InjectRepository(ArchivoAdjunto)
    private readonly archivoRepository: Repository<ArchivoAdjunto>,
    @InjectRepository(Servicio)
    private readonly servicioRepository: Repository<Servicio>,
    private readonly historialService: HistorialService,
  ) {}

  async uploadFiles(id_servicio: string, files: Array<Express.Multer.File>, user: Usuario): Promise<ArchivoAdjunto[]> {
    const servicio = await this.servicioRepository.findOneBy({ id_servicio });
    if (!servicio) {
      // Borrar archivos subidos si el servicio no existe
      await Promise.all(files.map(file => fs.unlink(file.path)));
      throw new NotFoundException(`Servicio con ID "${id_servicio}" no encontrado.`);
    }

    if (files.length === 0) {
        throw new BadRequestException('No se proporcionaron archivos para subir.');
    }

    const archivosGuardados = [];
    for (const file of files) {
      const newArchivo = this.archivoRepository.create({
        id_servicio,
        nombre_archivo: file.originalname,
        ruta_archivo: file.path,
        tipo_archivo: file.mimetype,
        tamano: file.size,
      });
      const savedArchivo = await this.archivoRepository.save(newArchivo);
      archivosGuardados.push(savedArchivo);
    }

    const servicioConEstado = await this.servicioRepository.findOne({
        where: { id_servicio },
        relations: ['estado']
    });

    await this.historialService.create(
      id_servicio,
      user.id_usuario,
      servicioConEstado.estado.nombre,
      servicioConEstado.estado.nombre,
      `Se adjuntaron ${files.length} archivo(s).`,
    );

    return archivosGuardados;
  }

  async findOne(id: string): Promise<ArchivoAdjunto> {
    const archivo = await this.archivoRepository.findOneBy({ id_archivo: id });
    if (!archivo) {
      throw new NotFoundException(`Archivo con ID "${id}" no encontrado.`);
    }
    return archivo;
  }

  async getFilePath(id: string): Promise<string> {
    const archivo = await this.findOne(id);
    return join(process.cwd(), archivo.ruta_archivo);
  }
}
