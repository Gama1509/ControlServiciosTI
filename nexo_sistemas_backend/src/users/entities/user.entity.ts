
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  OneToMany,
  JoinColumn,
  BeforeInsert,
} from 'typeorm';
import { v4 as uuidv4 } from 'uuid';
import * as bcrypt from 'bcrypt';
import { Departamento } from '../../departamentos/entities/departamento.entity';
import { Servicio } from '../../servicios/entities/servicio.entity';

export enum UserRole {
  ADMIN = 'ADMIN',
  TECNICO = 'TECNICO',
  EMPLEADO = 'EMPLEADO',
}

@Entity('usuarios')
export class Usuario {
  @PrimaryGeneratedColumn('uuid')
  id_usuario: string;

  @Column({ length: 100 })
  nombre: string;

  @Column({ length: 100 })
  apellido_paterno: string;

  @Column({ length: 100 })
  apellido_materno: string;

  @Column({ unique: true, length: 100 })
  correo: string;

  @Column({ length: 20, nullable: true })
  telefono: string;

  @Column()
  contrasena: string;

  @Column({
    type: 'enum',
    enum: UserRole,
    default: UserRole.EMPLEADO,
  })
  rol: UserRole;

  @CreateDateColumn()
  creado_en: Date;

  @UpdateDateColumn()
  actualizado_en: Date;

  @ManyToOne(() => Departamento, (departamento) => departamento.usuarios, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'id_departamento' })
  departamento: Departamento;

  @Column()
  id_departamento: string;

  @OneToMany(() => Servicio, (servicio) => servicio.usuario_solicita)
  servicios_solicitados: Servicio[];

  @OneToMany(() => Servicio, (servicio) => servicio.tecnico_asignado)
  servicios_asignados: Servicio[];

  @BeforeInsert()
  async hashPassword() {
    this.contrasena = await bcrypt.hash(this.contrasena, 10);
  }

  @BeforeInsert()
  generateId() {
    if (!this.id_usuario) {
      this.id_usuario = uuidv4();
    }
  }
}
