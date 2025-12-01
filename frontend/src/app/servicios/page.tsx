
'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import Layout from '@/components/layout/Layout';
import withAuth from '@/components/auth/withAuth';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import { useServicios } from '@/hooks/useServicios';
import { useCatalogos } from '@/hooks/useCatalogos';
import { PlusCircle } from 'lucide-react';
import Badge from '@/components/ui/Badge';

const ServiciosPage = () => {
  const [filters, setFilters] = useState({});
  const { data, isLoading, isError } = useServicios(filters);
  const { data: categorias } = useCatalogos('categorias');
  const { data: prioridades } = useCatalogos('prioridades');
  const { data: estados } = useCatalogos('estados');

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  return (
    <Layout>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold">Gestión de Servicios</h1>
        <Link href="/servicios/crear">
          <Button>
            <PlusCircle className="w-5 h-5 mr-2" />
            Nuevo Servicio
          </Button>
        </Link>
      </div>
      <Card>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
          <Input name="q" placeholder="Buscar por folio o título..." onChange={handleFilterChange} />
          <Select name="categoria" onChange={handleFilterChange}>
            <option value="">Todas las Categorías</option>
            {categorias?.map((c) => <option key={c.id_categoria} value={c.id_categoria}>{c.nombre}</option>)}
          </Select>
          <Select name="prioridad" onChange={handleFilterChange}>
            <option value="">Todas las Prioridades</option>
            {prioridades?.map((p) => <option key={p.id_prioridad} value={p.id_prioridad}>{p.nombre}</option>)}
          </Select>
          <Select name="estado" onChange={handleFilterChange}>
            <option value="">Todos los Estados</option>
            {estados?.map((e) => <option key={e.id_estado} value={e.id_estado}>{e.nombre}</option>)}
          </Select>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b">
                <th className="p-4">Folio</th>
                <th className="p-4">Título</th>
                <th className="p-4">Solicitante</th>
                <th className="p-4">Técnico</th>
                <th className="p-4">Prioridad</th>
                <th className="p-4">Estado</th>
                <th className="p-4">Fecha Creación</th>
                <th className="p-4">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr><td colSpan="8" className="text-center p-4">Cargando...</td></tr>
              ) : isError ? (
                <tr><td colSpan="8" className="text-center p-4 text-danger">Error al cargar los servicios.</td></tr>
              ) : (
                data?.data.map((servicio) => (
                  <tr key={servicio.id_servicio} className="border-b hover:bg-gray-50">
                    <td className="p-4">{servicio.folio}</td>
                    <td className="p-4">{servicio.titulo}</td>
                    <td className="p-4">{servicio.usuario_solicita.nombre}</td>
                    <td className="p-4">{servicio.tecnico_asignado?.nombre || 'N/A'}</td>
                    <td className="p-4">
                      <Badge variant={
                        servicio.prioridad.nombre === 'Alta' ? 'alta' :
                        servicio.prioridad.nombre === 'Media' ? 'media' :
                        servicio.prioridad.nombre === 'Baja' ? 'baja' : 'default'
                      }>
                        {servicio.prioridad.nombre}
                      </Badge>
                    </td>
                    <td className="p-4">{servicio.estado.nombre}</td>
                    <td className="p-4">{new Date(servicio.fecha_creacion).toLocaleDateString()}</td>
                    <td className="p-4">
                      <Link href={`/servicios/${servicio.id_servicio}`}>
                        <Button variant="ghost">Ver</Button>
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        {/* TODO: Paginación */}
      </Card>
    </Layout>
  );
};

export default withAuth(ServiciosPage);
