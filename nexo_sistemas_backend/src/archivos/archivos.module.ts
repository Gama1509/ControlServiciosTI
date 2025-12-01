
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MulterModule } from '@nestjs/platform-express';
import { ArchivosService } from './archivos.service';
import { ArchivosController } from './archivos.controller';
import { ArchivoAdjunto } from './entities/archivo-adjunto.entity';
import { Servicio } from '../servicios/entities/servicio.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([ArchivoAdjunto, Servicio]),
    MulterModule.register({
      dest: './uploads',
    }),
  ],
  controllers: [ArchivosController],
  providers: [ArchivosService],
  exports: [ArchivosService],
})
export class ArchivosModule {}
