import { initTRPC, TRPCError } from '@trpc/server';

import messages from '@/messages/en.json';

const t = initTRPC.create();

export const createTRPCRouter = t.router;
export const publicProcedure = t.procedure;

/**
 * Calls the Go API. Every procedure uses this, so a failed call is turned into a message in one
 * place. API_URL is read only on the server and never reaches the app.
 */
export const callApi = async (path: string) => {
  const response = await fetch(`${process.env.API_URL}${path}`).catch(() => null);

  if (!response?.ok) {
    throw new TRPCError({
      code: 'SERVICE_UNAVAILABLE',
      message: messages.errors.apiUnavailable,
    });
  }

  return response;
};
