
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
  BeforeInsert,
} from 'typeorm';
import { v4 as uuidv4 } from 'uuid';
import { Servicio } from '../../servicios/entities/servicio.entity';

@Entity('archivos_adjuntos')
export class ArchivoAdjunto {
  @PrimaryGeneratedColumn('uuid')
  id_archivo: string;

  @ManyToOne(() => Servicio, (servicio) => servicio.archivos_adjuntos, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'id_servicio' })
  servicio: Servicio;

  @Column()
  id_servicio: string;

  @Column({ length: 255 })
  nombre_archivo: string;

  @Column({ length: 255 })
  ruta_archivo: string;

  @Column({ length: 100 })
  tipo_archivo: string;

  @Column({ type: 'int' })
  tamano: number; // en bytes

  @CreateDateColumn()
  fecha_subida: Date;

  @BeforeInsert()
  generateId() {
    if (!this.id_archivo) {
      this.id_archivo = uuidv4();
    }
  }
}
