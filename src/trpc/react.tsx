import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { httpBatchLink } from '@trpc/client';
import { createTRPCReact } from '@trpc/react-query';
import { type PropsWithChildren, useState } from 'react';

// Type only: server code must never end up in the app.
import type { AppRouter } from '@/server/api/root';

export const api = createTRPCReact<AppRouter>();

const TRPCReactProvider = ({ children }: PropsWithChildren) => {
  const [queryClient] = useState(() => new QueryClient());
  const [trpcClient] = useState(() =>
    // Expo adds the server's address: the dev server now, the router "origin" in a release.
    api.createClient({ links: [httpBatchLink({ url: '/api/trpc' })] }),
  );

  return (
    <api.Provider client={trpcClient} queryClient={queryClient}>
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    </api.Provider>
  );
};

export default TRPCReactProvider;
