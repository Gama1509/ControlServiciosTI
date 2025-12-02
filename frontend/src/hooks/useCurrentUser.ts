
'use client';
import { useQuery, useQueryClient } from '@tanstack/react-query';

export const useCurrentUser = () => {
  const queryClient = useQueryClient();
  return useQuery({
    queryKey: ['user'],
    queryFn: () => queryClient.getQueryData(['user']) || null,
    staleTime: Infinity,
  });
};
