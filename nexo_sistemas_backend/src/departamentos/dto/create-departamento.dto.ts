
import { IsString, IsNotEmpty, IsOptional, MaxLength } from 'class-validator';

export class CreateDepartamentoDto {
  @IsString()
  @IsNotEmpty({ message: 'El nombre del departamento no puede estar vacío.' })
  @MaxLength(100)
  nombre: string;

  @IsString()
  @IsOptional()
  descripcion?: string;
}
