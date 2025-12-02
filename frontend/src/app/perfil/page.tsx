
'use client';
import React from 'react';
import Layout from '@/components/layout/Layout';
import withAuth from '@/components/auth/withAuth';
import Card from '@/components/ui/Card';
import { useCurrentUser } from '@/hooks/useCurrentUser';

const PerfilPage = () => {
  const { data: user } = useCurrentUser();

  return (
    <Layout>
      <h1 className="text-2xl font-semibold mb-6">Mi Perfil</h1>
      <Card>
        <div className="space-y-4">
          <div>
            <h3 className="font-medium text-text-muted">Nombre Completo</h3>
            <p>{`${user?.nombre} ${user?.apellido_paterno} ${user?.apellido_materno}`}</p>
          </div>
          <div>
            <h3 className="font-medium text-text-muted">Correo Electrónico</h3>
            <p>{user?.correo}</p>
          </div>
          <div>
            <h3 className="font-medium text-text-muted">Teléfono</h3>
            <p>{user?.telefono || 'No especificado'}</p>
          </div>
          <div>
            <h3 className="font-medium text-text-muted">Departamento</h3>
            <p>{user?.departamento?.nombre}</p>
          </div>
          <div>
            <h3 className="font-medium text-text-muted">Rol</h3>
            <p>{user?.rol}</p>
          </div>
        </div>
      </Card>
    </Layout>
  );
};

export default withAuth(PerfilPage);
