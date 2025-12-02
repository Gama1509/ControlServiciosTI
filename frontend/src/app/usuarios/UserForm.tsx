
'use client';
import React from 'react';
import { useForm } from 'react-hook-form';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Button from '@/components/ui/Button';
import { useCreateUsuario } from '@/hooks/useUsuarios';
import { useDepartamentos } from '@/hooks/useDepartamentos';

const UserForm = ({ onClose, defaultValues = {} }) => {
  const { register, handleSubmit, formState: { errors } } = useForm({ defaultValues });
  const { mutate: createUsuario, isPending } = useCreateUsuario();
  const { data: departamentos } = useDepartamentos();
  const isEditing = !!defaultValues.id_usuario;

  const onSubmit = (data) => {
    createUsuario(data, {
      onSuccess: () => {
        onClose();
      },
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Input label="Nombre" {...register('nombre', { required: 'El nombre es obligatorio' })} error={errors.nombre?.message} />
      <Input label="Apellido Paterno" {...register('apellido_paterno', { required: 'El apellido paterno es obligatorio' })} error={errors.apellido_paterno?.message} />
      <Input label="Apellido Materno" {...register('apellido_materno', { required: 'El apellido materno es obligatorio' })} error={errors.apellido_materno?.message} />
      <Input label="Correo" type="email" {...register('correo', { required: 'El correo es obligatorio' })} error={errors.correo?.message} />
      <Input label="Contraseña" type="password" {...register('contrasena', { required: !isEditing })} error={errors.contrasena?.message} />
      <Select label="Rol" {...register('rol', { required: true })}>
        <option value="EMPLEADO">Empleado</option>
        <option value="TECNICO">Técnico</option>
        <option value="ADMIN">Admin</option>
      </Select>
      <Select label="Departamento" {...register('id_departamento', { required: 'El departamento es obligatorio' })} error={errors.id_departamento?.message}>
        <option value="">Seleccione un departamento</option>
        {departamentos?.map(d => <option key={d.id_departamento} value={d.id_departamento}>{d.nombre}</option>)}
      </Select>
      <div className="flex justify-end space-x-2">
        <Button type="button" variant="ghost" onClick={onClose}>Cancelar</Button>
        <Button type="submit" disabled={isPending}>{isPending ? 'Guardando...' : 'Guardar Usuario'}</Button>
      </div>
    </form>
  );
};

export default UserForm;
