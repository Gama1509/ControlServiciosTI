
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe, VersioningType } from '@nestjs/common';
import helmet from 'helmet';
import { join } from 'path';
import { NestExpressApplication } from '@nestjs/platform-express';
import { ConfigService } from '@nestjs/config';
import { mkdirSync } from 'fs';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  const configService = app.get(ConfigService);

  // Crear carpeta de uploads si no existe
  const uploadPath = join(process.cwd(), 'uploads');
  try {
    mkdirSync(uploadPath, { recursive: true });
  } catch (e) {
    console.error('Error al crear el directorio de uploads:', e);
  }


  // Seguridad
  app.use(helmet());
  app.enableCors({
    origin: configService.get<string>('CORS_ORIGIN') || 'http://localhost:3000',
    credentials: true,
  });

  // Prefijo Global y Versionado
  app.setGlobalPrefix('api');
  app.enableVersioning({
    type: VersioningType.URI,
    defaultVersion: '1',
  });

  // Pipes Globales
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // Remueve propiedades que no están en el DTO
      forbidNonWhitelisted: true, // Lanza error si hay propiedades no permitidas
      transform: true, // Transforma los payloads a instancias de DTO
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  // Servir archivos estáticos
  app.useStaticAssets(uploadPath, {
    prefix: '/uploads/',
  });


  const port = configService.get<number>('PORT') || 3001;
  await app.listen(port);
  console.log(`La aplicación está corriendo en: ${await app.getUrl()}`);
}
bootstrap();
