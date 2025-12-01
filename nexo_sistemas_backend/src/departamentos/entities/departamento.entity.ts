
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  BeforeInsert,
} from 'typeorm';
import { v4 as uuidv4 } from 'uuid';
import { Usuario } from '../../users/entities/user.entity';

@Entity('departamentos')
export class Departamento {
  @PrimaryGeneratedColumn('uuid')
  id_departamento: string;

  @Column({ length: 100 })
  nombre: string;

  @Column({ type: 'text', nullable: true })
  descripcion: string;

  @OneToMany(() => Usuario, (usuario) => usuario.departamento)
  usuarios: Usuario[];

  @BeforeInsert()
  generateId() {
    if (!this.id_departamento) {
      this.id_departamento = uuidv4();
    }
  }
}
