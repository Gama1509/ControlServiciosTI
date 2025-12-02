
'use client';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import api, { setAccessToken } from '@/lib/api';
import { useToast } from '@/components/ui/Toaster';
import { useRouter } from 'next/navigation';

export const useAuth = () => {
  const queryClient = useQueryClient();
  const toast = useToast();
  const router = useRouter();

  const { mutate: login, isPending: isLoggingIn } = useMutation({
    mutationFn: (credentials) => api.post('/auth/login', credentials),
    onSuccess: (data) => {
      const { accessToken, user } = data.data; // Asumimos que el user se devuelve en el login
      setAccessToken(accessToken);
      queryClient.setQueryData(['user'], user);
      toast.success('Inicio de sesión exitoso.');
      router.push('/');
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Error al iniciar sesión.');
    },
  });

  const { mutate: logout } = useMutation({
    mutationFn: () => api.post('/auth/logout'),
    onSuccess: () => {
      setAccessToken('');
      queryClient.clear();
      toast.success('Sesión cerrada exitosamente.');
      router.push('/login');
    },
  });

  return {
    login,
    isLoggingIn,
    logout,
  };
};
