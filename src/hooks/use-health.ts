import { api } from '@/trpc/react';

export const useHealth = () => {
  const { data, error, isFetching, refetch } = api.health.check.useQuery(undefined, {
    retry: false,
  });

  return { status: data, error, isFetching, retry: () => void refetch() };
};
