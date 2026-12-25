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
- Prettier, and scripts for `lint`, `format`, `typecheck` and `test`. The test tool is chosen in the S1.1.1 spec.
- `generate:api`: `openapi-typescript ../ejaab-api/openapi.yaml -o src/types/api.ts`. Commit the generated file, because GitHub can't see the other repository.
- `.gitignore`: `.env*` except `.env.example`.
- GitHub Actions: install with Bun, then lint, typecheck and test on every push.

## 3. tRPC to Go API

Screens call tRPC, and the tRPC server calls the Go API. The server is an Expo Router API route (`web.output` is `server` in `app.json`), with the same folders as `ejaab-admin`.

- **Development:** `bun run start` runs the app and the tRPC server together. The phone finds the server by itself when both are on the same Wi-Fi. Copy `.env.example` to `.env`: `API_URL=http://localhost:8080` works on a real phone too, because the laptop makes that call.
- **Release:** the tRPC server must be hosted, and its address set as `origin` in the `expo-router` plugin in `app.json`. Without it, a release build can't reach any API. The host is not chosen yet.
- `API_URL` is read only on the server. Never give it the `EXPO_PUBLIC_` prefix, which puts a value inside the app.

## Done when

- [ ] The app opens on the owner's phone.
- [ ] Lint, typecheck and test pass.
- [ ] A relative import makes lint fail.
- [ ] A small screen shows `ok` from the API, and a clear error when it is stopped.
