# Progress: ejaab-mobile

Update this file at the end of every slice.

## Done

- **Setup:** Expo SDK 58 project that calls the Go API directly (DEC-199; until 2026-12-31 it used tRPC).

## Next

These need nothing from the API beyond `/health`, so they can start now:

1. **M1-01** App shell, navigation and design system basics
2. **M1-04** Translation files and right-to-left-ready layout

## Waiting

The API has finished all of M1, M2, M4 and M5, all of M3 except M3-06 and M3-07, and all of M6 except M6-06 (2027-01-01). So these no longer wait for it.

- **Owner:** put `EXPO_PUBLIC_API_URL` in `.env`. See `docs/SETUP.md` §3
- **M1-07 and M1-08** Google and Apple sign-in: need developer credentials (owner). See `docs/EXPO_SETUP.md`, and for Apple `docs/STORE_ACCOUNTS_SETUP.md`
- **M2-23** Push notifications: the owner does `docs/PUSH_SETUP.md` first
- **M3-07** Automatic edit checks: waits for the same slice in `ejaab-api`, which needs Docker (owner)
- **M6-06** Chat images: waits for the same slice in `ejaab-api`, which needs M3-06 first. Its endpoint is already in the contract, but doesn't work yet
- **Any release build:** waits for the live address of the Go API (M8)
