# Setup: ejaab-mobile

One-time setup, before the first slice. No spec is needed for this.

## 1. Create the project

The tool may refuse a folder that already has files, so create it in a temporary folder and move it in:

1. In `projects/`, run: `bunx create-expo-app@latest ejaab-mobile-new`
2. Move everything into `ejaab-mobile` **except** `.git`, `node_modules`, `AGENTS.md` and `CLAUDE.md`. Keep the ones already in `ejaab-mobile`.
3. Delete the temporary folder, then run `bun install` in `ejaab-mobile`.

## 2. Configure

- `app.json`: name `Ejaab`, slug `ejaab`, scheme `ejaab`, iOS `bundleIdentifier` and Android `package` both `app.ejaab`.
- `tsconfig.json`: strict mode, and `@/*` pointing to `./src/*`. Keep app code in `src/`.
- ESLint: the relative-import rule from `docs/STANDARDS.md` §2, plus `no-nested-ternary`. Change the starter files to match.
- Prettier, and scripts for `lint`, `format`, `typecheck` and `test`. The test tool is chosen in the M1-01 spec.
- `generate:api`: `openapi-typescript ../ejaab-api/openapi.yaml -o src/types/api.ts`. Commit the generated file, because GitHub can't see the other repository.
- `.gitignore`: `.env*` except `.env.example`.
- GitHub Actions: install with Bun, then lint, typecheck and test on every push.

## 3. App to Go API

The app calls the Go API directly, with no server in between (DEC-199). `EXPO_PUBLIC_API_URL` in `.env` is the address.

1. Copy `.env.example` to `.env`.
2. Run `ipconfig` on the laptop and find the "IPv4 Address" of the Wi-Fi, e.g. `192.168.1.20`.
3. In `.env`, write `EXPO_PUBLIC_API_URL=http://192.168.1.20:8080`. `localhost` doesn't work on a phone, because there it means the phone itself.
4. Connect the phone to the same Wi-Fi and start the Go API. If Windows asks, allow it on private networks.
5. Run `bun run start --clear`.

- The laptop's address can change. If the app can't reach the API any more, repeat steps 2, 3 and 5.
- **Web preview:** `bun run web` can't reach the API, because a browser blocks calls to another address. Use a phone or an emulator.
- **Release:** the address must be the live API, with `https`.

## Done when

- [x] The app opens on the owner's phone.
- [x] Lint, typecheck and test pass.
- [x] A relative import makes lint fail.
- [x] A small screen shows `ok` from the API, and a clear error when it is stopped.
