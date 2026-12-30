---
name: call-api
description: Get or send data from the Expo app to the Go API. Use whenever a screen needs data, or the API contract changed.
---

# Call the API

`screen → hook in src/hooks → callApi in src/lib/api.ts → Go API`

## Steps

1. Find the endpoint in `../ejaab-api/openapi.yaml`. Missing? Stop and tell the owner the method, path, request, response and errors needed.
2. Run `bun run generate:api` if the contract changed.
3. Write a hook in `src/hooks` that calls the endpoint with `useQuery` or `useMutation` and returns the data, loading, error and retry.
4. After a change, refresh the data it affects, and block a second tap while it runs.

## Rules

- Screens and components never fetch. The API address, login token and errors are handled in one place, `src/lib/api.ts`.
- Everything in the app can be read by its users, also a value whose name starts with `EXPO_PUBLIC_`. Never put a secret there.
- No hand-written API types, and no rules or calculations: the API decides, the app displays.
- Tokens go in `expo-secure-store` only, never in logs or ordinary storage.
- Expect slow and dropped connections: show an error with a retry, and never lose what the user typed.
- Show the API's message as it is: it is worded to protect privacy.
- Mocked responses in tests match the contract.
