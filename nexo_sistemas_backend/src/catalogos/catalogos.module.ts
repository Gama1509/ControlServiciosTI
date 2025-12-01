
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CatalogosService } from './catalogos.service';
import { CatalogosController } from './catalogos.controller';
import { Categoria } from './entities/categoria.entity';
import { TipoServicio } from './entities/tipo-servicio.entity';
import { Estado } from './entities/estado.entity';
import { Prioridad } from './entities/prioridad.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Categoria, TipoServicio, Estado, Prioridad]),
  ],
  controllers: [CatalogosController],
  providers: [CatalogosService],
  exports: [CatalogosService],
})
export class CatalogosModule {}
