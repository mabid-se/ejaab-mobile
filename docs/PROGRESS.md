# Progress: ejaab-mobile

Update this file at the end of every slice.

## Done

- **Setup:** Expo SDK 58 project with tRPC routes to the Go API.

## Next

These need nothing from the API beyond `/health`, so they can start now:

1. **S1.1.1** App shell, navigation and design system basics
2. **S1.1.4** Translation files and right-to-left-ready layout

## Waiting

- **S1.2.1** Email code login: its endpoints are now in `openapi.yaml`, so it can start after S1.1.1 and S1.1.4
- **S1.2.4** Session handling and logout: `POST /api/v1/auth/refresh` and `POST /api/v1/auth/logout` are now in `openapi.yaml`, so it can start after S1.2.1
- **S1.2.2 and S1.2.3** Google and Apple sign-in: also need developer credentials (owner)
- **Any release build:** waits for a host for the tRPC server (owner). See `docs/SETUP.md` §3
