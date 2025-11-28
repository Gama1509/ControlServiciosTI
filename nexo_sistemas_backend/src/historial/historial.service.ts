
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { HistorialServicio } from './entities/historial-servicio.entity';

@Injectable()
export class HistorialService {
  constructor(
    @InjectRepository(HistorialServicio)
    private readonly historialRepository: Repository<HistorialServicio>,
  ) {}

  async create(
    id_servicio: string,
    id_usuario: string,
    estado_anterior: string,
    estado_nuevo: string,
    comentario: string,
  ): Promise<HistorialServicio> {
    const newHistorial = this.historialRepository.create({
      id_servicio,
      id_usuario,
      estado_anterior,
      estado_nuevo,
      comentario,
    });
    return this.historialRepository.save(newHistorial);
  }

  findByServicio(id_servicio: string): Promise<HistorialServicio[]> {
    return this.historialRepository.find({
      where: { id_servicio },
      order: { fecha_movimiento: 'DESC' },
      relations: ['usuario'],
    });
  }
}
