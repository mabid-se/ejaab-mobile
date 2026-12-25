import { afterEach, beforeEach, expect, it, spyOn } from 'bun:test';

import { appRouter } from '@/server/api/root';

const caller = appRouter.createCaller({});
const fetchMock = spyOn(globalThis, 'fetch');
const originalApiUrl = process.env.API_URL;

beforeEach(() => {
  process.env.API_URL = 'http://api.test';
});

afterEach(() => {
  fetchMock.mockReset();
  if (originalApiUrl === undefined) delete process.env.API_URL;
  else process.env.API_URL = originalApiUrl;
});

it('returns ok when the API is running', async () => {
  fetchMock.mockResolvedValue(new Response('ok'));

  expect(await caller.health.check()).toBe('ok');
  expect(fetchMock.mock.calls[0]?.[0]).toBe('http://api.test/health');
});

it('gives a clear error when the API is stopped', async () => {
  fetchMock.mockRejectedValue(new TypeError('fetch failed'));

  await expect(caller.health.check()).rejects.toMatchObject({
    code: 'SERVICE_UNAVAILABLE',
    message: 'The API is not available. Please try again.',
  });
});

it('gives a clear error when the API answers with a failure', async () => {
  fetchMock.mockResolvedValue(new Response('Bad gateway', { status: 502 }));

  await expect(caller.health.check()).rejects.toMatchObject({
    code: 'SERVICE_UNAVAILABLE',
    message: 'The API is not available. Please try again.',
  });
});
