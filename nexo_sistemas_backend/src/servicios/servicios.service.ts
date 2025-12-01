
import { Injectable, NotFoundException, BadRequestException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, SelectQueryBuilder } from 'typeorm';
import { Servicio } from './entities/servicio.entity';
import { CreateServicioDto } from './dto/create-servicio.dto';
import { UpdateServicioDto } from './dto/update-servicio.dto';
import { AssignTecnicoDto } from './dto/assign-tecnico.dto';
import { ChangeStatusDto } from './dto/change-status.dto';
import { Usuario, UserRole } from '../users/entities/user.entity';
import { HistorialService } from '../historial/historial.service';
import { Estado } from '../catalogos/entities/estado.entity';

@Injectable()
export class ServiciosService {
  constructor(
    @InjectRepository(Servicio)
    private readonly servicioRepository: Repository<Servicio>,
    @InjectRepository(Usuario)
    private readonly usuarioRepository: Repository<Usuario>,
    @InjectRepository(Estado)
    private readonly estadoRepository: Repository<Estado>,
    private readonly historialService: HistorialService,
  ) {}

  async create(createServicioDto: CreateServicioDto, solicitante: Usuario): Promise<Servicio> {
    const { id_categoria, id_tipo_servicio, id_prioridad } = createServicioDto;

    // Asumimos que los IDs de catálogos son válidos, DTOs deben validarlos
    const folio = await this.generateFolio();

    const estadoAbierto = await this.estadoRepository.findOneBy({ nombre: 'Abierto' });
    if (!estadoAbierto) {
      throw new Error('El estado inicial "Abierto" no se encuentra en la base de datos. Por favor, ejecute el seeder.');
    }

    const newServicio = this.servicioRepository.create({
      ...createServicioDto,
      folio,
      id_usuario_solicita: solicitante.id_usuario,
      id_estado: estadoAbierto.id_estado,
    });

    const savedServicio = await this.servicioRepository.save(newServicio);

    await this.historialService.create(
        savedServicio.id_servicio,
        solicitante.id_usuario,
        'N/A',
        estadoAbierto.nombre,
        'Servicio creado exitosamente.'
    );

    return this.findOne(savedServicio.id_servicio);
  }

  async findAll(query: any, user: Usuario) {
    const { page = 1, pageSize = 10, estado, prioridad, categoria, tipo, tecnico, solicitante, fechaDesde, fechaHasta, q, sortBy = 'fecha_creacion', order = 'DESC' } = query;

    const qb = this.servicioRepository.createQueryBuilder('servicio')
      .leftJoinAndSelect('servicio.usuario_solicita', 'solicitante')
      .leftJoinAndSelect('servicio.tecnico_asignado', 'tecnico')
      .leftJoinAndSelect('servicio.categoria', 'categoria')
      .leftJoinAndSelect('servicio.tipo_servicio', 'tipo_servicio')
      .leftJoinAndSelect('servicio.estado', 'estado')
      .leftJoinAndSelect('servicio.prioridad', 'prioridad')
      .skip((page - 1) * pageSize)
      .take(pageSize)
      .orderBy(`servicio.${sortBy}`, order.toUpperCase());

    if(user.rol === UserRole.EMPLEADO) {
        qb.where('servicio.id_usuario_solicita = :userId', { userId: user.id_usuario });
    } else if (user.rol === UserRole.TECNICO) {
        qb.where('servicio.id_tecnico_asignado = :userId OR servicio.id_tecnico_asignado IS NULL', { userId: user.id_usuario });
    }

    if (q) {
      qb.andWhere('(servicio.folio LIKE :q OR servicio.titulo LIKE :q OR servicio.descripcion LIKE :q)', { q: `%${q}%` });
    }
    if (estado) qb.andWhere('estado.id_estado = :estado', { estado });
    if (prioridad) qb.andWhere('prioridad.id_prioridad = :prioridad', { prioridad });
    if (categoria) qb.andWhere('categoria.id_categoria = :categoria', { categoria });
    if (tipo) qb.andWhere('tipo_servicio.id_tipo_servicio = :tipo', { tipo });
    if (tecnico) qb.andWhere('tecnico.id_usuario = :tecnico', { tecnico });
    if (solicitante) qb.andWhere('solicitante.id_usuario = :solicitante', { solicitante });
    if (fechaDesde) qb.andWhere('servicio.fecha_creacion >= :fechaDesde', { fechaDesde });
    if (fechaHasta) qb.andWhere('servicio.fecha_creacion <= :fechaHasta', { fechaHasta });

    const [data, total] = await qb.getManyAndCount();

    return { data, meta: { total, page, pageSize } };
  }

  async findOne(id: string): Promise<Servicio> {
    const servicio = await this.servicioRepository.findOne({
      where: { id_servicio: id },
      relations: ['usuario_solicita', 'tecnico_asignado', 'categoria', 'tipo_servicio', 'estado', 'prioridad', 'historial', 'archivos_adjuntos'],
    });
    if (!servicio) {
      throw new NotFoundException(`Servicio con ID "${id}" no encontrado.`);
    }
    return servicio;
  }

  async assign(id: string, assignTecnicoDto: AssignTecnicoDto, user: Usuario): Promise<Servicio> {
    const servicio = await this.findOne(id);
    const tecnico = await this.usuarioRepository.findOneBy({ id_usuario: assignTecnicoDto.id_tecnico_asignado });

    if (!tecnico || tecnico.rol !== UserRole.TECNICO) {
        throw new BadRequestException('El usuario asignado no es un técnico válido.');
    }

    const estadoAnterior = servicio.estado.nombre;

    servicio.id_tecnico_asignado = tecnico.id_usuario;
    servicio.fecha_asignacion = new Date();

    const updatedServicio = await this.servicioRepository.save(servicio);

    await this.historialService.create(
        id,
        user.id_usuario,
        estadoAnterior,
        estadoAnterior,
        `Técnico ${tecnico.nombre} ${tecnico.apellido_paterno} asignado.`
    );

    return updatedServicio;
  }

  async changeStatus(id: string, changeStatusDto: ChangeStatusDto, user: Usuario): Promise<Servicio> {
    const { id_estado, observaciones_cierre } = changeStatusDto;
    const servicio = await this.findOne(id);
    const nuevoEstado = await this.estadoRepository.findOneBy({ id_estado });

    if (!nuevoEstado) {
      throw new NotFoundException(`Estado con ID "${id_estado}" no encontrado.`);
    }

    const estadoAnterior = servicio.estado.nombre;

    servicio.id_estado = nuevoEstado.id_estado;
    servicio.estado = nuevoEstado;

    if (nuevoEstado.nombre === 'Cerrado') {
        servicio.fecha_cierre = new Date();
        servicio.observaciones_cierre = observaciones_cierre;
    }

    const updatedServicio = await this.servicioRepository.save(servicio);

    await this.historialService.create(
        id,
        user.id_usuario,
        estadoAnterior,
        nuevoEstado.nombre,
        observaciones_cierre || `Estado cambiado a ${nuevoEstado.nombre}`
    );

    return updatedServicio;
  }

  async remove(id: string, user: Usuario): Promise<void> {
    const servicio = await this.findOne(id);

    if (user.rol !== UserRole.ADMIN && servicio.id_usuario_solicita !== user.id_usuario) {
        throw new ForbiddenException('No tienes permiso para eliminar este servicio.');
    }

    if (servicio.estado.nombre !== 'Abierto') {
        throw new BadRequestException('Solo se pueden eliminar servicios en estado "Abierto".');
    }

    await this.servicioRepository.remove(servicio);
  }

  private async generateFolio(): Promise<string> {
    const lastServicio = await this.servicioRepository.find({
      order: { fecha_creacion: 'DESC' },
      take: 1,
    });

    let nextId = 1;
    if (lastServicio.length > 0) {
      const lastFolio = lastServicio[0].folio;
      const lastId = parseInt(lastFolio.split('-')[1], 10);
      nextId = lastId + 1;
    }

    return `CS-${nextId.toString().padStart(4, '0')}`;
  }
}
