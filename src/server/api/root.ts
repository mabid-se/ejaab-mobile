import { healthRouter } from '@/server/api/routers/health';
import { createTRPCRouter } from '@/server/api/trpc';

/** Every router in src/server/api/routers is listed here. */
export const appRouter = createTRPCRouter({
  health: healthRouter,
});

export type AppRouter = typeof appRouter;
