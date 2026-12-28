# Progress: ejaab-mobile

Update this file at the end of every slice.

## Done

- **Setup:** Expo SDK 58 project with tRPC routes to the Go API.

## Next

These need nothing from the API beyond `/health`, so they can start now:

1. **M1-01** App shell, navigation and design system basics
2. **M1-04** Translation files and right-to-left-ready layout

## Waiting

- **M1-06** Email code login: its endpoints are now in `openapi.yaml`, so it can start after M1-01 and M1-04
- **M1-09** Session handling and logout: `POST /api/v1/auth/refresh` and `POST /api/v1/auth/logout` are now in `openapi.yaml`, so it can start after M1-06
- **M1-07 and M1-08** Google and Apple sign-in: also need developer credentials (owner). See `docs/EXPO_SETUP.md`, and for Apple `docs/STORE_ACCOUNTS_SETUP.md`
- **M2-23** Push notifications: the owner does `docs/PUSH_SETUP.md` first
- **Any release build:** waits for a host for the tRPC server (owner). See `docs/SETUP.md` §3
- **M3** Verification and approval: comes after M1 and M2 here. Its endpoints are in `openapi.yaml`. Each slice waits for the same slice in `ejaab-api`; the order in `docs/milestones/` already matches its order
