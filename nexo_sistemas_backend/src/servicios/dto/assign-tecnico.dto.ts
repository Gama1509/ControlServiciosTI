
import { IsUUID, IsNotEmpty } from 'class-validator';

export class AssignTecnicoDto {
  @IsUUID('4', {
    message: 'El ID del técnico asignado debe ser un UUID válido.',
  })
  @IsNotEmpty({ message: 'El ID del técnico asignado no puede estar vacío.' })
  id_tecnico_asignado: string;
}
