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

## 3. Reaching the API from a phone

On a real phone, `localhost` means the phone itself. Use the laptop's Wi-Fi address instead, e.g. `EXPO_PUBLIC_API_URL=http://192.168.1.20:8080`, with both on the same Wi-Fi. Values starting with `EXPO_PUBLIC_` are visible inside the app, so never put a secret in one.

## Done when

- [ ] The app opens on the owner's phone.
- [ ] Lint, typecheck and test pass.
- [ ] A relative import makes lint fail.
- [ ] A small screen shows `ok` from the API, and a clear error when it is stopped.
