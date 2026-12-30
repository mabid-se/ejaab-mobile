import { afterEach, beforeEach, expect, it, spyOn } from 'bun:test';

import { checkHealth } from '@/hooks/use-health';

const fetchMock = spyOn(globalThis, 'fetch');
const originalApiUrl = process.env.EXPO_PUBLIC_API_URL;

beforeEach(() => {
  process.env.EXPO_PUBLIC_API_URL = 'http://api.test';
});

afterEach(() => {
  fetchMock.mockReset();
  if (originalApiUrl === undefined) delete process.env.EXPO_PUBLIC_API_URL;
  else process.env.EXPO_PUBLIC_API_URL = originalApiUrl;
});

it('returns ok when the API is running', async () => {
  fetchMock.mockResolvedValue(new Response('ok'));

  expect(await checkHealth()).toBe('ok');
  expect(fetchMock.mock.calls[0]?.[0]).toBe('http://api.test/health');
});

it('gives a clear error when the API is stopped', async () => {
  fetchMock.mockRejectedValue(new TypeError('fetch failed'));

  await expect(checkHealth()).rejects.toThrow('The API is not available. Please try again.');
});

it('gives a clear error when the API answers with a failure', async () => {
  fetchMock.mockResolvedValue(new Response('Bad gateway', { status: 502 }));

  await expect(checkHealth()).rejects.toThrow('The API is not available. Please try again.');
});
