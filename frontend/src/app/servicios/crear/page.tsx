
'use client';
import React from 'react';
import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import Layout from '@/components/layout/Layout';
import withAuth from '@/components/auth/withAuth';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Textarea from '@/components/ui/Textarea';
import { useCreateServicio } from '@/hooks/useServicios';
import { useCatalogos } from '@/hooks/useCatalogos';

const CrearServicioPage = () => {
  const router = useRouter();
  const { register, handleSubmit, formState: { errors } } = useForm();
  const { data: categorias } = useCatalogos('categorias');
  const { data: tiposServicio } = useCatalogos('tipos-servicio');
  const { data: prioridades } = useCatalogos('prioridades');
  const { mutate: createServicio, isPending } = useCreateServicio();

  const onSubmit = (data) => {
    createServicio(data, {
      onSuccess: () => {
        router.push('/servicios');
      },
    });
  };

  return (
    <Layout>
      <h1 className="text-2xl font-semibold mb-6">Crear Nuevo Servicio</h1>
      <Card>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <Input
            label="Título del Servicio"
            {...register('titulo', { required: 'El título es obligatorio' })}
            error={errors.titulo?.message}
          />
          <Textarea
            label="Descripción del Problema"
            {...register('descripcion', { required: 'La descripción es obligatoria' })}
            error={errors.descripcion?.message}
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Select
              label="Categoría"
              {...register('id_categoria', { required: 'La categoría es obligatoria' })}
              error={errors.id_categoria?.message}
            >
              <option value="">Seleccione una categoría</option>
              {categorias?.map((c) => <option key={c.id_categoria} value={c.id_categoria}>{c.nombre}</option>)}
            </Select>
            <Select
              label="Tipo de Servicio"
              {...register('id_tipo_servicio', { required: 'El tipo es obligatorio' })}
              error={errors.id_tipo_servicio?.message}
            >
              <option value="">Seleccione un tipo</option>
              {tiposServicio?.map((t) => <option key={t.id_tipo_servicio} value={t.id_tipo_servicio}>{t.nombre}</option>)}
            </Select>
            <Select
              label="Prioridad"
              {...register('id_prioridad', { required: 'La prioridad es obligatoria' })}
              error={errors.id_prioridad?.message}
            >
              <option value="">Seleccione una prioridad</option>
              {prioridades?.map((p) => <option key={p.id_prioridad} value={p.id_prioridad}>{p.nombre}</option>)}
            </Select>
          </div>
          {/* TODO: File upload */}
          <div className="flex justify-end space-x-4">
            <Button type="button" variant="ghost" onClick={() => router.back()}>Cancelar</Button>
            <Button type="submit" disabled={isPending}>
              {isPending ? 'Creando...' : 'Crear Servicio'}
            </Button>
          </div>
        </form>
      </Card>
    </Layout>
  );
};

export default withAuth(CrearServicioPage);
