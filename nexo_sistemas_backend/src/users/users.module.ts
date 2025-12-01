
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { Usuario } from './entities/user.entity';
import { Departamento } from '../departamentos/entities/departamento.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Usuario, Departamento])],
  controllers: [UsersController],
  providers: [UsersService],
  exports: [UsersService], // Exportamos para que AuthModule pueda usarlo
})
export class UsersModule {}
