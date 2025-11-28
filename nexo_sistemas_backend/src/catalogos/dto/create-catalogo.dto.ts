
import { IsString, IsNotEmpty, IsOptional, MaxLength, IsInt, Min, Max } from 'class-validator';

export class CreateCatalogoDto {
  @IsString()
  @IsNotEmpty({ message: 'El nombre no puede estar vacío.' })
  @MaxLength(100)
  nombre: string;

  @IsString()
  @IsOptional()
  descripcion?: string;

  // Campo opcional para Prioridad
  @IsInt()
  @Min(1)
  @Max(5)
  @IsOptional()
  nivel?: number;
}
