
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  OneToMany,
  JoinColumn,
  BeforeInsert,
} from 'typeorm';
import { v4 as uuidv4 } from 'uuid';
import { Usuario } from '../../users/entities/user.entity';
import { Categoria } from '../../catalogos/entities/categoria.entity';
import { TipoServicio } from '../../catalogos/entities/tipo-servicio.entity';
import { Estado } from '../../catalogos/entities/estado.entity';
import { Prioridad } from '../../catalogos/entities/prioridad.entity';
import { HistorialServicio } from '../../historial/entities/historial-servicio.entity';
import { ArchivoAdjunto } from '../../archivos/entities/archivo-adjunto.entity';

@Entity('servicios')
export class Servicio {
  @PrimaryGeneratedColumn('uuid')
  id_servicio: string;

  @Column({ length: 20, unique: true })
  folio: string;

  @Column({ length: 255 })
  titulo: string;

  @Column({ type: 'text' })
  descripcion: string;

  @CreateDateColumn()
  fecha_creacion: Date;

  @Column({ type: 'timestamp', nullable: true })
  fecha_asignacion: Date | null;

  @Column({ type: 'timestamp', nullable: true })
  fecha_cierre: Date | null;

  @ManyToOne(() => Usuario, (usuario) => usuario.servicios_solicitados, {
    nullable: false,
  })
  @JoinColumn({ name: 'id_usuario_solicita' })
  usuario_solicita: Usuario;

  @Column()
  id_usuario_solicita: string;

  @ManyToOne(() => Usuario, (usuario) => usuario.servicios_asignados, {
    nullable: true,
  })
  @JoinColumn({ name: 'id_tecnico_asignado' })
  tecnico_asignado: Usuario | null;

  @Column({ type: 'uuid', nullable: true })
  id_tecnico_asignado: string | null;

  @ManyToOne(() => Categoria, (categoria) => categoria.servicios, {
    nullable: false,
  })
  @JoinColumn({ name: 'id_categoria' })
  categoria: Categoria;

  @Column()
  id_categoria: string;

  @ManyToOne(() => TipoServicio, (ts) => ts.servicios, { nullable: false })
  @JoinColumn({ name: 'id_tipo_servicio' })
  tipo_servicio: TipoServicio;

  @Column()
  id_tipo_servicio: string;

  @ManyToOne(() => Estado, (estado) => estado.servicios, { nullable: false })
  @JoinColumn({ name: 'id_estado' })
  estado: Estado;

  @Column()
  id_estado: string;

  @ManyToOne(() => Prioridad, (prioridad) => prioridad.servicios, {
    nullable: false,
  })
  @JoinColumn({ name: 'id_prioridad' })
  prioridad: Prioridad;

  @Column()
  id_prioridad: string;

  @Column({ type: 'text', nullable: true })
  observaciones_cierre: string | null;

  @OneToMany(() => HistorialServicio, (historial) => historial.servicio)
  historial: HistorialServicio[];

  @OneToMany(() => ArchivoAdjunto, (archivo) => archivo.servicio)
  archivos_adjuntos: ArchivoAdjunto[];

  @BeforeInsert()
  generateId() {
    if (!this.id_servicio) {
      this.id_servicio = uuidv4();
    }
  }
}
