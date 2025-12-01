
import {
  IsString,
  IsNotEmpty,
  IsUUID,
  MaxLength,
} from 'class-validator';

export class CreateServicioDto {
  @IsString()
  @IsNotEmpty({ message: 'El título no puede estar vacío.' })
  @MaxLength(255)
  titulo: string;

  @IsString()
  @IsNotEmpty({ message: 'La descripción no puede estar vacía.' })
  descripcion: string;

  @IsUUID('4', { message: 'El ID de la categoría debe ser un UUID válido.' })
  @IsNotEmpty({ message: 'El ID de la categoría no puede estar vacío.' })
  id_categoria: string;

  @IsUUID('4', { message: 'El ID del tipo de servicio debe ser un UUID válido.' })
  @IsNotEmpty({ message: 'El ID del tipo de servicio no puede estar vacío.' })
  id_tipo_servicio: string;

  @IsUUID('4', { message: 'El ID de la prioridad debe ser un UUID válido.' })
  @IsNotEmpty({ message: 'El ID de la prioridad no puede estar vacío.' })
  id_prioridad: string;
}
