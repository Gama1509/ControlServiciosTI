
'use client';
import { useQuery } from '@tanstack/react-query';
import api from '@/lib/api';

const fetchDepartamentos = async () => {
  const { data } = await api.get('/departamentos');
  return data;
};

export const useDepartamentos = () => {
  return useQuery({
    queryKey: ['departamentos'],
    queryFn: fetchDepartamentos,
  });
};
