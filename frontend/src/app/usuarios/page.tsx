
'use client';
import React, { useState } from 'react';
import Layout from '@/components/layout/Layout';
import withAuth from '@/components/auth/withAuth';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { useUsuarios } from '@/hooks/useUsuarios';
import { PlusCircle } from 'lucide-react';
import Modal from '@/components/ui/Modal';
import UserForm from './UserForm'; // Will create this component next

const UsuariosPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { data: usuarios, isLoading, isError } = useUsuarios();

  return (
    <Layout>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold">Gestión de Usuarios</h1>
        <Button onClick={() => setIsModalOpen(true)}>
          <PlusCircle className="w-5 h-5 mr-2" />
          Nuevo Usuario
        </Button>
      </div>
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b">
                <th className="p-4">Nombre</th>
                <th className="p-4">Correo</th>
                <th className="p-4">Departamento</th>
                <th className="p-4">Rol</th>
                <th className="p-4">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr><td colSpan="5" className="text-center p-4">Cargando...</td></tr>
              ) : isError ? (
                <tr><td colSpan="5" className="text-center p-4 text-danger">Error al cargar los usuarios.</td></tr>
              ) : (
                usuarios?.map((usuario) => (
                  <tr key={usuario.id_usuario} className="border-b hover:bg-gray-50">
                    <td className="p-4">{`${usuario.nombre} ${usuario.apellido_paterno}`}</td>
                    <td className="p-4">{usuario.correo}</td>
                    <td className="p-4">{usuario.departamento?.nombre}</td>
                    <td className="p-4">{usuario.rol}</td>
                    <td className="p-4">
                      {/* TODO: Edit/Delete buttons */}
                      <Button variant="ghost">Editar</Button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Crear Nuevo Usuario"
      >
        <UserForm onClose={() => setIsModalOpen(false)} />
      </Modal>
    </Layout>
  );
};

export default withAuth(UsuariosPage, ['ADMIN']);
