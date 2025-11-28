
import { AppDataSource } from '../../../data-source';
import { Departamento } from '../../departamentos/entities/departamento.entity';
import { Usuario, UserRole } from '../../users/entities/user.entity';
import { Categoria } from '../../catalogos/entities/categoria.entity';
import { TipoServicio } from '../../catalogos/entities/tipo-servicio.entity';
import { Estado } from '../../catalogos/entities/estado.entity';
import { Prioridad } from '../../catalogos/entities/prioridad.entity';
import * as bcrypt from 'bcrypt';
import * as dotenv from 'dotenv';

dotenv.config();

async function seed() {
  await AppDataSource.initialize();
  console.log('Data source initialized.');

  // Seed Departamentos
  const departamentoRepository = AppDataSource.getRepository(Departamento);
  const defaultDept = await departamentoRepository.save({
    nombre: 'Sistemas',
    descripcion: 'Departamento de Tecnologías de la Información',
  });
  console.log('Departamento de Sistemas seeded.');

  // Seed Admin User
  const userRepository = AppDataSource.getRepository(Usuario);
  const adminPassword = 'adminpassword'; // Use a more secure password in a real environment
  const saltRounds = parseInt(process.env.BCRYPT_SALT_ROUNDS, 10) || 10;
  const hashedPassword = await bcrypt.hash(adminPassword, saltRounds);

  await userRepository.save({
    nombre: 'Admin',
    apellido_paterno: 'Principal',
    apellido_materno: 'DelSistema',
    correo: 'admin@example.com',
    contrasena: hashedPassword,
    rol: UserRole.ADMIN,
    id_departamento: defaultDept.id_departamento,
  });
  console.log('Admin user seeded.');

  // Seed Estados
  const estadoRepository = AppDataSource.getRepository(Estado);
  await estadoRepository.save([
    { nombre: 'Abierto', descripcion: 'El ticket ha sido creado y está pendiente de asignación.' },
    { nombre: 'En Proceso', descripcion: 'Un técnico está trabajando en el ticket.' },
    { nombre: 'Pendiente', descripcion: 'El ticket está en espera de información o recursos.' },
    { nombre: 'Cerrado', descripcion: 'El ticket ha sido resuelto.' },
  ]);
  console.log('Estados seeded.');

  // Seed Prioridades
  const prioridadRepository = AppDataSource.getRepository(Prioridad);
  await prioridadRepository.save([
    { nombre: 'Baja', nivel: 1 },
    { nombre: 'Media', nivel: 2 },
    { nombre: 'Alta', nivel: 3 },
    { nombre: 'Urgente', nivel: 4 },
  ]);
  console.log('Prioridades seeded.');

  // Seed Categorias
  const categoriaRepository = AppDataSource.getRepository(Categoria);
  await categoriaRepository.save([
    { nombre: 'Hardware', descripcion: 'Problemas relacionados con equipo físico.' },
    { nombre: 'Software', descripcion: 'Problemas relacionados con aplicaciones y sistemas operativos.' },
    { nombre: 'Redes', descripcion: 'Problemas de conectividad e infraestructura de red.' },
  ]);
  console.log('Categorias seeded.');

  // Seed Tipos de Servicio
  const tipoServicioRepository = AppDataSource.getRepository(TipoServicio);
  await tipoServicioRepository.save([
      { nombre: 'Incidente', descripcion: 'Interrupción no planificada de un servicio.' },
      { nombre: 'Requerimiento', descripcion: 'Solicitud de un nuevo servicio o cambio.' },
  ]);
  console.log('Tipos de Servicio seeded.');


  await AppDataSource.destroy();
  console.log('Data source destroyed.');
}

seed().catch((error) => console.error('Seeding failed:', error));
