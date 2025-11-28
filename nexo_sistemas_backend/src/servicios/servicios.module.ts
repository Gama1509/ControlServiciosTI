
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ServiciosService } from './servicios.service';
import { ServiciosController } from './servicios.controller';
import { Servicio } from './entities/servicio.entity';
import { Usuario } from '../users/entities/user.entity';
import { Categoria } from '../catalogos/entities/categoria.entity';
import { TipoServicio } from '../catalogos/entities/tipo-servicio.entity';
import { Estado } from '../catalogos/entities/estado.entity';
import { Prioridad } from '../catalogos/entities/prioridad.entity';
import { HistorialModule } from '../historial/historial.module';
import { ArchivosModule } from '../archivos/archivos.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Servicio,
      Usuario,
      Categoria,
      TipoServicio,
      Estado,
      Prioridad,
    ]),
    HistorialModule,
    ArchivosModule,
  ],
  controllers: [ServiciosController],
  providers: [ServiciosService],
})
export class ServiciosModule {}
