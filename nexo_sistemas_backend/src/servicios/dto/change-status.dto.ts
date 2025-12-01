
import { IsUUID, IsNotEmpty, IsString, IsOptional } from 'class-validator';

export class ChangeStatusDto {
  @IsUUID('4', { message: 'El ID del estado debe ser un UUID válido.' })
  @IsNotEmpty({ message: 'El ID del estado no puede estar vacío.' })
  id_estado: string;

  @IsString()
  @IsOptional()
  observaciones_cierre?: string;
}
