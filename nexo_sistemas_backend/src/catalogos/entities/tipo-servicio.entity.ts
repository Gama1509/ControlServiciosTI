
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  BeforeInsert,
} from 'typeorm';
import { v4 as uuidv4 } from 'uuid';
import { Servicio } from '../../servicios/entities/servicio.entity';

@Entity('tipos_servicio')
export class TipoServicio {
  @PrimaryGeneratedColumn('uuid')
  id_tipo_servicio: string;

  @Column({ length: 100, unique: true })
  nombre: string;

  @Column({ type: 'text', nullable: true })
  descripcion: string;

  @OneToMany(() => Servicio, (servicio) => servicio.tipo_servicio)
  servicios: Servicio[];

  @BeforeInsert()
  generateId() {
    if (!this.id_tipo_servicio) {
      this.id_tipo_servicio = uuidv4();
    }
  }
}
