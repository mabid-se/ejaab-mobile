import messages from '@/messages/en.json';

/**
 * Calls the Go API. Every hook uses this, so the address and the error message are in one place.
 * Expo puts EXPO_PUBLIC_API_URL inside the app, so it must be written out in full here.
 */
export const callApi = async (path: string) => {
  const response = await fetch(`${process.env.EXPO_PUBLIC_API_URL}${path}`).catch(() => null);

  if (!response?.ok) {
    throw new Error(messages.errors.apiUnavailable);
  }

  return response;
};
