
import { MigrationInterface, QueryRunner, Table, TableForeignKey } from 'typeorm';

export class InitialSchema1678886400000 implements MigrationInterface {
    public async up(queryRunner: QueryRunner): Promise<void> {
        // Create Departamentos Table
        await queryRunner.createTable(new Table({
            name: 'departamentos',
            columns: [
                { name: 'id_departamento', type: 'varchar', isPrimary: true, isGenerated: true, generationStrategy: 'uuid' },
                { name: 'nombre', type: 'varchar', length: '100' },
                { name: 'descripcion', type: 'text', isNullable: true },
            ],
        }), true);

        // Create Usuarios Table
        await queryRunner.createTable(new Table({
            name: 'usuarios',
            columns: [
                { name: 'id_usuario', type: 'varchar', isPrimary: true, isGenerated: true, generationStrategy: 'uuid' },
                { name: 'nombre', type: 'varchar', length: '100' },
                { name: 'apellido_paterno', type: 'varchar', length: '100' },
                { name: 'apellido_materno', type: 'varchar', length: '100' },
                { name: 'correo', type: 'varchar', length: '100', isUnique: true },
                { name: 'telefono', type: 'varchar', length: '20', isNullable: true },
                { name: 'contrasena', type: 'varchar' },
                { name: 'rol', type: 'enum', enum: ['ADMIN', 'TECNICO', 'EMPLEADO'], default: `'EMPLEADO'` },
                { name: 'creado_en', type: 'timestamp', default: 'CURRENT_TIMESTAMP' },
                { name: 'actualizado_en', type: 'timestamp', default: 'CURRENT_TIMESTAMP', onUpdate: 'CURRENT_TIMESTAMP' },
                { name: 'id_departamento', type: 'varchar' },
            ],
        }), true);
        await queryRunner.createForeignKey('usuarios', new TableForeignKey({
            columnNames: ['id_departamento'],
            referencedColumnNames: ['id_departamento'],
            referencedTableName: 'departamentos',
            onDelete: 'CASCADE',
        }));

        // Create Catalog Tables
        await queryRunner.createTable(new Table({ name: 'categorias', columns: [ { name: 'id_categoria', type: 'varchar', isPrimary: true, isGenerated: true, generationStrategy: 'uuid' }, { name: 'nombre', type: 'varchar', isUnique: true }, { name: 'descripcion', type: 'text', isNullable: true } ] }), true);
        await queryRunner.createTable(new Table({ name: 'tipos_servicio', columns: [ { name: 'id_tipo_servicio', type: 'varchar', isPrimary: true, isGenerated: true, generationStrategy: 'uuid' }, { name: 'nombre', type: 'varchar', isUnique: true }, { name: 'descripcion', type: 'text', isNullable: true } ] }), true);
        await queryRunner.createTable(new Table({ name: 'estados', columns: [ { name: 'id_estado', type: 'varchar', isPrimary: true, isGenerated: true, generationStrategy: 'uuid' }, { name: 'nombre', type: 'varchar', isUnique: true }, { name: 'descripcion', type: 'text', isNullable: true } ] }), true);
        await queryRunner.createTable(new Table({ name: 'prioridades', columns: [ { name: 'id_prioridad', type: 'varchar', isPrimary: true, isGenerated: true, generationStrategy: 'uuid' }, { name: 'nombre', type: 'varchar', isUnique: true }, { name: 'descripcion', type: 'text', isNullable: true }, { name: 'nivel', type: 'int' } ] }), true);

        // Create Servicios Table
        await queryRunner.createTable(new Table({
            name: 'servicios',
            columns: [
                { name: 'id_servicio', type: 'varchar', isPrimary: true, isGenerated: true, generationStrategy: 'uuid' },
                { name: 'folio', type: 'varchar', length: '20', isUnique: true },
                { name: 'titulo', type: 'varchar', length: '255' },
                { name: 'descripcion', type: 'text' },
                { name: 'fecha_creacion', type: 'timestamp', default: 'CURRENT_TIMESTAMP' },
                { name: 'fecha_asignacion', type: 'timestamp', isNullable: true },
                { name: 'fecha_cierre', type: 'timestamp', isNullable: true },
                { name: 'id_usuario_solicita', type: 'varchar' },
                { name: 'id_tecnico_asignado', type: 'varchar', isNullable: true },
                { name: 'id_categoria', type: 'varchar' },
                { name: 'id_tipo_servicio', type: 'varchar' },
                { name: 'id_estado', type: 'varchar' },
                { name: 'id_prioridad', type: 'varchar' },
                { name: 'observaciones_cierre', type: 'text', isNullable: true },
            ],
        }), true);
        await queryRunner.createForeignKeys('servicios', [
            new TableForeignKey({ columnNames: ['id_usuario_solicita'], referencedColumnNames: ['id_usuario'], referencedTableName: 'usuarios' }),
            new TableForeignKey({ columnNames: ['id_tecnico_asignado'], referencedColumnNames: ['id_usuario'], referencedTableName: 'usuarios' }),
            new TableForeignKey({ columnNames: ['id_categoria'], referencedColumnNames: ['id_categoria'], referencedTableName: 'categorias' }),
            new TableForeignKey({ columnNames: ['id_tipo_servicio'], referencedColumnNames: ['id_tipo_servicio'], referencedTableName: 'tipos_servicio' }),
            new TableForeignKey({ columnNames: ['id_estado'], referencedColumnNames: ['id_estado'], referencedTableName: 'estados' }),
            new TableForeignKey({ columnNames: ['id_prioridad'], referencedColumnNames: ['id_prioridad'], referencedTableName: 'prioridades' }),
        ]);

        // Create HistorialServicio Table
        await queryRunner.createTable(new Table({
            name: 'historial_servicios',
            columns: [
                { name: 'id_historial', type: 'varchar', isPrimary: true, isGenerated: true, generationStrategy: 'uuid' },
                { name: 'id_servicio', type: 'varchar' },
                { name: 'id_usuario', type: 'varchar' },
                { name: 'fecha_movimiento', type: 'timestamp', default: 'CURRENT_TIMESTAMP' },
                { name: 'estado_anterior', type: 'varchar' },
                { name: 'estado_nuevo', type: 'varchar' },
                { name: 'comentario', type: 'text', isNullable: true },
            ],
        }), true);
        await queryRunner.createForeignKeys('historial_servicios', [
            new TableForeignKey({ columnNames: ['id_servicio'], referencedColumnNames: ['id_servicio'], referencedTableName: 'servicios', onDelete: 'CASCADE' }),
            new TableForeignKey({ columnNames: ['id_usuario'], referencedColumnNames: ['id_usuario'], referencedTableName: 'usuarios' }),
        ]);

        // Create ArchivosAdjuntos Table
        await queryRunner.createTable(new Table({
            name: 'archivos_adjuntos',
            columns: [
                { name: 'id_archivo', type: 'varchar', isPrimary: true, isGenerated: true, generationStrategy: 'uuid' },
                { name: 'id_servicio', type: 'varchar' },
                { name: 'nombre_archivo', type: 'varchar' },
                { name: 'ruta_archivo', type: 'varchar' },
                { name: 'tipo_archivo', type: 'varchar' },
                { name: 'tamano', type: 'int' },
                { name: 'fecha_subida', type: 'timestamp', default: 'CURRENT_TIMESTAMP' },
            ],
        }), true);
        await queryRunner.createForeignKey('archivos_adjuntos', new TableForeignKey({ columnNames: ['id_servicio'], referencedColumnNames: ['id_servicio'], referencedTableName: 'servicios', onDelete: 'CASCADE' }));

        // Create RefreshTokens Table
        await queryRunner.createTable(new Table({
            name: 'refresh_tokens',
            columns: [
                { name: 'id', type: 'varchar', isPrimary: true, isGenerated: true, generationStrategy: 'uuid' },
                { name: 'id_usuario', type: 'varchar' },
                { name: 'token', type: 'varchar', isUnique: true },
                { name: 'expiresAt', type: 'timestamp' },
                { name: 'isRevoked', type: 'boolean', default: false },
            ],
        }), true);
        await queryRunner.createForeignKey('refresh_tokens', new TableForeignKey({ columnNames: ['id_usuario'], referencedColumnNames: ['id_usuario'], referencedTableName: 'usuarios', onDelete: 'CASCADE' }));
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.dropTable('refresh_tokens', true, true, true);
        await queryRunner.dropTable('archivos_adjuntos', true, true, true);
        await queryRunner.dropTable('historial_servicios', true, true, true);
        await queryRunner.dropTable('servicios', true, true, true);
        await queryRunner.dropTable('prioridades', true, true, true);
        await queryRunner.dropTable('estados', true, true, true);
        await queryRunner.dropTable('tipos_servicio', true, true, true);
        await queryRunner.dropTable('categorias', true, true, true);
        await queryRunner.dropTable('usuarios', true, true, true);
        await queryRunner.dropTable('departamentos', true, true, true);
    }
}
