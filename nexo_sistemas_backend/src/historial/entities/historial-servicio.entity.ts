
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
import { Usuario } from '../../users/entities/user.entity';

@Entity('historial_servicios')
export class HistorialServicio {
  @PrimaryGeneratedColumn('uuid')
  id_historial: string;

  @ManyToOne(() => Servicio, (servicio) => servicio.historial, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'id_servicio' })
  servicio: Servicio;

  @Column()
  id_servicio: string;

  @ManyToOne(() => Usuario, { nullable: false })
  @JoinColumn({ name: 'id_usuario' })
  usuario: Usuario; // Usuario que realizó el cambio

  @Column()
  id_usuario: string;

  @CreateDateColumn()
  fecha_movimiento: Date;

  @Column({ length: 100 })
  estado_anterior: string;

  @Column({ length: 100 })
  estado_nuevo: string;

  @Column({ type: 'text', nullable: true })
  comentario: string;

  @BeforeInsert()
  generateId() {
    if (!this.id_historial) {
      this.id_historial = uuidv4();
    }
  }
}
