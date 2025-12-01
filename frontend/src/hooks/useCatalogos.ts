
'use client';
import { useQuery } from '@tanstack/react-query';
import api from '@/lib/api';

const fetchCatalogo = async (tipo) => {
  const { data } = await api.get(`/catalogos/${tipo}`);
  return data;
};

export const useCatalogos = (tipo) => {
  return useQuery({
    queryKey: ['catalogos', tipo],
    queryFn: () => fetchCatalogo(tipo),
  });
};
