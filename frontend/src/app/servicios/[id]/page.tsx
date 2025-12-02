
'use client';
import React from 'react';
import { useParams } from 'next/navigation';
import Layout from '@/components/layout/Layout';
import withAuth from '@/components/auth/withAuth';
import Card from '@/components/ui/Card';
import { useServicio } from '@/hooks/useServicios';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';

const ServicioDetailPage = () => {
  const { id } = useParams();
  const { data: servicio, isLoading, isError } = useServicio(id);

  if (isLoading) {
    return <Layout><div>Cargando...</div></Layout>;
  }

  if (isError) {
    return <Layout><div>Error al cargar el servicio.</div></Layout>;
  }

  return (
    <Layout>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold">Detalle del Servicio: {servicio?.folio}</h1>
        {/* TODO: Add action buttons based on role */}
        <Button>Cambiar Estado</Button>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <h2 className="text-xl font-semibold mb-4">{servicio?.titulo}</h2>
            <p className="text-text-muted">{servicio?.descripcion}</p>
          </Card>
          <Card className="mt-6">
            <h3 className="font-semibold mb-4">Historial de Cambios</h3>
            {/* TODO: Historial */}
          </Card>
        </div>
        <div>
          <Card>
            <h3 className="font-semibold mb-4">Información del Ticket</h3>
            <div className="space-y-3">
              <div><strong>Estado:</strong> {servicio?.estado.nombre}</div>
              <div><strong>Prioridad:</strong> <Badge variant={servicio?.prioridad.nombre.toLowerCase()}>{servicio?.prioridad.nombre}</Badge></div>
              <div><strong>Categoría:</strong> {servicio?.categoria.nombre}</div>
              <div><strong>Tipo:</strong> {servicio?.tipo_servicio.nombre}</div>
              <hr className="my-3"/>
              <div><strong>Solicitante:</strong> {servicio?.usuario_solicita.nombre}</div>
              <div><strong>Técnico Asignado:</strong> {servicio?.tecnico_asignado?.nombre || 'No asignado'}</div>
              <hr className="my-3"/>
              <div><strong>Fecha Creación:</strong> {new Date(servicio?.fecha_creacion).toLocaleString()}</div>
            </div>
          </Card>
          <Card className="mt-6">
            <h3 className="font-semibold mb-4">Archivos Adjuntos</h3>
            {/* TODO: Listar archivos y permitir descarga */}
          </Card>
        </div>
      </div>
    </Layout>
  );
};

export default withAuth(ServicioDetailPage);
