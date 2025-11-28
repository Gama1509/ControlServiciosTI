
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { DepartamentosModule } from './departamentos/departamentos.module';
import { ServiciosModule } from './servicios/servicios.module';
import { CatalogosModule } from './catalogos/catalogos.module';
import { HistorialModule } from './historial/historial.module';
import { ArchivosModule } from './archivos/archivos.module';
import { Usuario } from './users/entities/user.entity';
import { Departamento } from './departamentos/entities/departamento.entity';
import { Servicio } from './servicios/entities/servicio.entity';
import { Categoria } from './catalogos/entities/categoria.entity';
import { TipoServicio } from './catalogos/entities/tipo-servicio.entity';
import { Estado } from './catalogos/entities/estado.entity';
import { Prioridad } from './catalogos/entities/prioridad.entity';
import { HistorialServicio } from './historial/entities/historial-servicio.entity';
import { ArchivoAdjunto } from './archivos/entities/archivo-adjunto.entity';
import { RefreshToken } from './auth/entities/refresh-token.entity';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'mysql',
        host: configService.get<string>('DB_HOST'),
        port: configService.get<number>('DB_PORT'),
        username: configService.get<string>('DB_USER'),
        password: configService.get<string>('DB_PASSWORD'),
        database: configService.get<string>('DB_NAME'),
        entities: [
          Usuario,
          Departamento,
          Servicio,
          Categoria,
          TipoServicio,
          Estado,
          Prioridad,
          HistorialServicio,
          ArchivoAdjunto,
          RefreshToken,
        ],
        synchronize: false, // No usar en producción, usar migraciones
        autoLoadEntities: true,
      }),
    }),
    AuthModule,
    UsersModule,
    DepartamentosModule,
    ServiciosModule,
    CatalogosModule,
    HistorialModule,
    ArchivosModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
