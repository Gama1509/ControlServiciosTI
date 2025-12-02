
'use client';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useCurrentUser } from '@/hooks/useCurrentUser';

export default function withAuth(Component, allowedRoles = []) {
  return function AuthenticatedComponent(props) {
    const router = useRouter();
    const { data: user, isLoading, isError } = useCurrentUser();

    useEffect(() => {
      if (!isLoading && (isError || !user)) {
        router.push('/login');
      } else if (user && allowedRoles.length > 0 && !allowedRoles.includes(user.rol)) {
        router.push('/'); // Redirigir a dashboard si no tiene permisos
      }
    }, [user, isLoading, isError, router]);

    if (isLoading || !user) {
      // Puedes mostrar un spinner o un componente de carga aquí
      return <div className="flex h-screen items-center justify-center">Cargando...</div>;
    }

    if (allowedRoles.length > 0 && !allowedRoles.includes(user.rol)) {
      // Opcional: mostrar un mensaje de no autorizado mientras redirige
      return <div className="flex h-screen items-center justify-center">No tienes permiso para ver esta página.</div>;
    }

    return <Component {...props} />;
  };
}
