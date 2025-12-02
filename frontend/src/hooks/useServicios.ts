
'use client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '@/lib/api';
import { useToast } from '@/components/ui/Toaster';

const fetchServicios = async (filters) => {
  const { data } from await api.get('/servicios', { params: filters });
  return data;
};

const fetchServicio = async (id) => {
  if (!id) return null;
  const { data } = await api.get(`/servicios/${id}`);
  return data;
};

const createServicio = (newServicio) => {
  return api.post('/servicios', newServicio);
};

export const useServicios = (filters, options = {}) => {
  return useQuery({
    queryKey: ['servicios', filters],
    queryFn: () => fetchServicios(filters),
    ...options,
  });
};

export const useServicio = (id, options = {}) => {
  return useQuery({
    queryKey: ['servicio', id],
    queryFn: () => fetchServicio(id),
    enabled: !!id,
    ...options,
  });
};

export const useCreateServicio = () => {
  const queryClient = useQueryClient();
  const toast = useToast();

  return useMutation({
    mutationFn: createServicio,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['servicios'] });
      toast.success('Servicio creado exitosamente.');
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Error al crear el servicio.');
    },
  });
};
