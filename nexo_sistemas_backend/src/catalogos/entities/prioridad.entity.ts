
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  BeforeInsert,
} from 'typeorm';
import { v4 as uuidv4 } from 'uuid';
import { Servicio } from '../../servicios/entities/servicio.entity';

@Entity('prioridades')
export class Prioridad {
  @PrimaryGeneratedColumn('uuid')
  id_prioridad: string;

  @Column({ length: 100, unique: true })
  nombre: string;

  @Column({ type: 'text', nullable: true })
  descripcion: string;

  @Column({ type: 'int' })
  nivel: number;

  @OneToMany(() => Servicio, (servicio) => servicio.prioridad)
  servicios: Servicio[];

  @BeforeInsert()
  generateId() {
    if (!this.id_prioridad) {
      this.id_prioridad = uuidv4();
    }
  }
}
