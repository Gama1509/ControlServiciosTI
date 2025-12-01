
'use client';
import React, { useState } from 'react';
import Layout from '@/components/layout/Layout';
import withAuth from '@/components/auth/withAuth';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { PlusCircle } from 'lucide-react';
import { useCatalogos } from '@/hooks/useCatalogos';

const catalogos = [
  { name: 'Categorías', type: 'categorias' },
  { name: 'Tipos de Servicio', type: 'tipos-servicio' },
  { name: 'Estados', type: 'estados' },
  { name: 'Prioridades', type: 'prioridades' },
];

const CatalogosPage = () => {
  const [activeTab, setActiveTab] = useState('categorias');
  const { data, isLoading, isError } = useCatalogos(activeTab);

  return (
    <Layout>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold">Gestión de Catálogos</h1>
        <Button>
          <PlusCircle className="w-5 h-5 mr-2" />
          Nuevo Elemento
        </Button>
      </div>
      <Card>
        <div className="border-b mb-4">
          <nav className="-mb-px flex space-x-8">
            {catalogos.map((cat) => (
              <button
                key={cat.type}
                onClick={() => setActiveTab(cat.type)}
                className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === cat.type
                    ? 'border-primary text-primary'
                    : 'border-transparent text-text-muted hover:text-text-primary hover:border-gray-300'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </nav>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b">
                <th className="p-4">Nombre</th>
                <th className="p-4">Descripción</th>
                {activeTab === 'prioridades' && <th className="p-4">Nivel</th>}
                <th className="p-4">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr><td colSpan="4" className="text-center p-4">Cargando...</td></tr>
              ) : isError ? (
                <tr><td colSpan="4" className="text-center p-4 text-danger">Error al cargar el catálogo.</td></tr>
              ) : (
                data?.map((item) => (
                  <tr key={item[`id_${activeTab.slice(0,-1)}`]} className="border-b hover:bg-gray-50">
                    <td className="p-4">{item.nombre}</td>
                    <td className="p-4">{item.descripcion}</td>
                    {activeTab === 'prioridades' && <td className="p-4">{item.nivel}</td>}
                    <td className="p-4">
                      <Button variant="ghost">Editar</Button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </Layout>
  );
};

export default withAuth(CatalogosPage, ['ADMIN']);
