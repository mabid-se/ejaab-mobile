import { useQuery } from '@tanstack/react-query';

import { callApi } from '@/lib/api';
import type { operations } from '@/types/api';

type Health = operations['getHealth']['responses'][200]['content']['text/plain'];

export const checkHealth = async (): Promise<Health> => {
  const response = await callApi('/health');
  return response.text();
};

export const useHealth = () => {
  const { data, error, isFetching, refetch } = useQuery({
    queryKey: ['health'],
    queryFn: checkHealth,
    retry: false,
  });

  return { status: data, error, isFetching, retry: () => void refetch() };
};
