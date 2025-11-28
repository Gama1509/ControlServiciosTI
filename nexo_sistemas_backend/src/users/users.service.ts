
import { Injectable, NotFoundException, BadRequestException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { Usuario } from './entities/user.entity';
import { Departamento } from '../departamentos/entities/departamento.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(Usuario)
    private readonly usersRepository: Repository<Usuario>,
    @InjectRepository(Departamento)
    private readonly departamentoRepository: Repository<Departamento>,
  ) {}

  async create(createUserDto: CreateUserDto): Promise<Usuario> {
    const { correo, id_departamento } = createUserDto;

    const existingUser = await this.usersRepository.findOneBy({ correo });
    if (existingUser) {
      throw new ConflictException('El correo electrónico ya está en uso.');
    }

    const departamento = await this.departamentoRepository.findOneBy({ id_departamento });
    if (!departamento) {
      throw new NotFoundException(`El departamento con ID "${id_departamento}" no fue encontrado.`);
    }

    const newUser = this.usersRepository.create({
      ...createUserDto,
      departamento,
    });

    return this.usersRepository.save(newUser);
  }

  async findAll(): Promise<Usuario[]> {
    return this.usersRepository.find({ relations: ['departamento'] });
  }

  async findOne(id: string): Promise<Usuario> {
    const user = await this.usersRepository.findOne({
      where: { id_usuario: id },
      relations: ['departamento']
    });
    if (!user) {
      throw new NotFoundException(`Usuario con ID "${id}" no encontrado.`);
    }
    return user;
  }

  async findOneByEmail(correo: string): Promise<Usuario | undefined> {
    return this.usersRepository.findOne({ where: { correo }, relations: ['departamento'] });
  }

  async update(id: string, updateUserDto: UpdateUserDto): Promise<Usuario> {
    const user = await this.findOne(id);

    if (updateUserDto.correo && updateUserDto.correo !== user.correo) {
      const existingUser = await this.usersRepository.findOneBy({ correo: updateUserDto.correo });
      if (existingUser) {
        throw new ConflictException('El correo electrónico ya está en uso.');
      }
    }

    if (updateUserDto.contrasena) {
        updateUserDto.contrasena = await bcrypt.hash(updateUserDto.contrasena, 10);
    }

    if (updateUserDto.id_departamento) {
      const departamento = await this.departamentoRepository.findOneBy({ id_departamento: updateUserDto.id_departamento });
      if (!departamento) {
        throw new NotFoundException(`Departamento con ID "${updateUserDto.id_departamento}" no encontrado.`);
      }
      user.departamento = departamento;
    }

    Object.assign(user, updateUserDto);

    return this.usersRepository.save(user);
  }

  async remove(id: string): Promise<void> {
    const user = await this.findOne(id);
    await this.usersRepository.remove(user);
  }
}
