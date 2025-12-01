
import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateDepartamentoDto } from './dto/create-departamento.dto';
import { UpdateDepartamentoDto } from './dto/update-departamento.dto';
import { Departamento } from './entities/departamento.entity';

@Injectable()
export class DepartamentosService {
  constructor(
    @InjectRepository(Departamento)
    private readonly departamentoRepository: Repository<Departamento>,
  ) {}

  async create(createDepartamentoDto: CreateDepartamentoDto): Promise<Departamento> {
    const { nombre } = createDepartamentoDto;
    const existing = await this.departamentoRepository.findOneBy({ nombre });
    if (existing) {
      throw new ConflictException(`Un departamento con el nombre "${nombre}" ya existe.`);
    }
    const newDepartamento = this.departamentoRepository.create(createDepartamentoDto);
    return this.departamentoRepository.save(newDepartamento);
  }

  findAll(): Promise<Departamento[]> {
    return this.departamentoRepository.find();
  }

  async findOne(id: string): Promise<Departamento> {
    const departamento = await this.departamentoRepository.findOneBy({ id_departamento: id });
    if (!departamento) {
      throw new NotFoundException(`Departamento con ID "${id}" no encontrado.`);
    }
    return departamento;
  }

  async update(id: string, updateDepartamentoDto: UpdateDepartamentoDto): Promise<Departamento> {
    const departamento = await this.findOne(id);

    if (updateDepartamentoDto.nombre && updateDepartamentoDto.nombre !== departamento.nombre) {
        const existing = await this.departamentoRepository.findOneBy({ nombre: updateDepartamentoDto.nombre });
        if (existing) {
            throw new ConflictException(`Un departamento con el nombre "${updateDepartamentoDto.nombre}" ya existe.`);
        }
    }

    Object.assign(departamento, updateDepartamentoDto);
    return this.departamentoRepository.save(departamento);
  }

  async remove(id: string): Promise<void> {
    const departamento = await this.findOne(id);
    await this.departamentoRepository.remove(departamento);
  }
}
