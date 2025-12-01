
import { Injectable, NotFoundException, ConflictException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Categoria } from './entities/categoria.entity';
import { TipoServicio } from './entities/tipo-servicio.entity';
import { Estado } from './entities/estado.entity';
import { Prioridad } from './entities/prioridad.entity';
import { CreateCatalogoDto } from './dto/create-catalogo.dto';
import { UpdateCatalogoDto } from './dto/update-catalogo.dto';

type CatalogoEntity = Categoria | TipoServicio | Estado | Prioridad;

@Injectable()
export class CatalogosService {
  constructor(
    @InjectRepository(Categoria)
    private readonly categoriaRepository: Repository<Categoria>,
    @InjectRepository(TipoServicio)
    private readonly tipoServicioRepository: Repository<TipoServicio>,
    @InjectRepository(Estado)
    private readonly estadoRepository: Repository<Estado>,
    @InjectRepository(Prioridad)
    private readonly prioridadRepository: Repository<Prioridad>,
  ) {}

  private getRepository(
    tipo: string,
  ): Repository<CatalogoEntity> {
    switch (tipo) {
      case 'categorias': return this.categoriaRepository;
      case 'tipos-servicio': return this.tipoServicioRepository;
      case 'estados': return this.estadoRepository;
      case 'prioridades': return this.prioridadRepository;
      default: throw new BadRequestException(`Tipo de catálogo inválido: ${tipo}`);
    }
  }

  async create(tipo: string, createDto: CreateCatalogoDto): Promise<CatalogoEntity> {
    const repository = this.getRepository(tipo);
    const existing = await repository.findOneBy({ nombre: createDto.nombre });
    if (existing) {
      throw new ConflictException(`Un elemento con el nombre "${createDto.nombre}" ya existe en ${tipo}.`);
    }
    const newItem = repository.create(createDto);
    return repository.save(newItem);
  }

  findAll(tipo: string): Promise<CatalogoEntity[]> {
    const repository = this.getRepository(tipo);
    return repository.find();
  }

  async findOne(tipo: string, id: string): Promise<CatalogoEntity> {
    const repository = this.getRepository(tipo);
    const item = await repository.findOneBy({ [`id_${tipo.slice(0, -1)}`]: id } as any);
    if (!item) {
      throw new NotFoundException(`Elemento con ID "${id}" no encontrado en ${tipo}.`);
    }
    return item;
  }

  async update(tipo: string, id: string, updateDto: UpdateCatalogoDto): Promise<CatalogoEntity> {
    const repository = this.getRepository(tipo);
    const item = await this.findOne(tipo, id);

    if (updateDto.nombre && updateDto.nombre !== item.nombre) {
      const existing = await repository.findOneBy({ nombre: updateDto.nombre });
      if (existing) {
        throw new ConflictException(`Un elemento con el nombre "${updateDto.nombre}" ya existe en ${tipo}.`);
      }
    }

    Object.assign(item, updateDto);
    return repository.save(item);
  }

  async remove(tipo: string, id: string): Promise<void> {
    const item = await this.findOne(tipo, id);
    await this.getRepository(tipo).remove(item);
  }
}
