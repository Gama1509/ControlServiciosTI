
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  BeforeInsert,
} from 'typeorm';
import { v4 as uuidv4 } from 'uuid';
import { Servicio } from '../../servicios/entities/servicio.entity';

@Entity('estados')
export class Estado {
  @PrimaryGeneratedColumn('uuid')
  id_estado: string;

  @Column({ length: 100, unique: true })
  nombre: string;

  @Column({ type: 'text', nullable: true })
  descripcion: string;

  @OneToMany(() => Servicio, (servicio) => servicio.estado)
  servicios: Servicio[];

  @BeforeInsert()
  generateId() {
    if (!this.id_estado) {
      this.id_estado = uuidv4();
    }
  }
}
