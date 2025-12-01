
import {
  IsString,
  IsEmail,
  IsNotEmpty,
  MinLength,
  IsEnum,
  IsOptional,
  IsUUID,
} from 'class-validator';
import { UserRole } from '../entities/user.entity';

export class CreateUserDto {
  @IsString()
  @IsNotEmpty({ message: 'El nombre no puede estar vacío.' })
  nombre: string;

  @IsString()
  @IsNotEmpty({ message: 'El apellido paterno no puede estar vacío.' })
  apellido_paterno: string;

  @IsString()
  @IsNotEmpty({ message: 'El apellido materno no puede estar vacío.' })
  apellido_materno: string;

  @IsEmail({}, { message: 'El correo electrónico debe ser válido.' })
  @IsNotEmpty({ message: 'El correo electrónico no puede estar vacío.' })
  correo: string;

  @IsString()
  @IsOptional()
  telefono?: string;

  @IsString()
  @IsNotEmpty({ message: 'La contraseña no puede estar vacía.' })
  @MinLength(8, { message: 'La contraseña debe tener al menos 8 caracteres.' })
  contrasena: string;

  @IsEnum(UserRole, { message: 'El rol no es válido.' })
  @IsNotEmpty({ message: 'El rol no puede estar vacío.' })
  rol: UserRole;

  @IsUUID('4', { message: 'El ID del departamento debe ser un UUID válido.' })
  @IsNotEmpty({ message: 'El ID del departamento no puede estar vacío.' })
  id_departamento: string;
}
