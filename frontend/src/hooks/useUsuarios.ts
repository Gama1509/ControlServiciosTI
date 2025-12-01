
'use client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '@/lib/api';
import { useToast } from '@/components/ui/Toaster';

const fetchUsuarios = async () => {
  const { data } = await api.get('/usuarios');
  return data;
};

const createUsuario = (newUsuario) => {
  return api.post('/usuarios', newUsuario);
};

export const useUsuarios = () => {
  return useQuery({
    queryKey: ['usuarios'],
    queryFn: fetchUsuarios,
  });
};

export const useCreateUsuario = () => {
  const queryClient = useQueryClient();
  const toast = useToast();

  return useMutation({
    mutationFn: createUsuario,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['usuarios'] });
      toast.success('Usuario creado exitosamente.');
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Error al crear el usuario.');
    },
  });
};
