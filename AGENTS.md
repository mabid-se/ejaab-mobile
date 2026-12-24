# ejaab-mobile

The Ejaab app for Android and iOS (Expo, TypeScript). It is the main product at launch, for residents of Pakistan. App ID: `app.ejaab`; it can never change after release.

## Hard rules

- **Never read, print, search or edit a real `.env` file.** Use only `.env.example`, and tell the owner what to add. The owner runs commands that load secrets.
- **Never commit or push** unless the owner explicitly asks. When a slice is done, give a ready-to-use Conventional Commits message.
- **Change files only in `ejaab-mobile`.** Other sessions may be working in the other repositories at the same time.
- Ask before adding a dependency.
- No personal data, tokens or message content in logs. Use fake data only.

## Workflow

1. Take the next slice from `docs/PROGRESS.md`; the full list is in `docs/PLAN.md`.
2. Write `docs/specs/<slice-id>-<slug>.spec.md` from `docs/specs/_TEMPLATE.spec.md`, then stop until the owner approves it. Ask open questions one at a time.
3. Write a failing test, see it fail, write the minimum code, then tidy up.
4. Run every check, update `docs/PROGRESS.md`, summarise in about 5 lines, and give the commit message.

## The API contract

- The contract is `../ejaab-api/openapi.yaml`. Read it, but never edit it from here.
- Slices marked "needs `ejaab-api`" can start once their endpoints are in that file, even if the Go code isn't finished: build and test against mocked responses that match the contract, then check against the real API before marking the slice done.
- If an endpoint is missing, stop and tell the owner exactly what is needed (method, path, request, response, errors). Don't invent one.
- `bun run generate:api` turns the contract into TypeScript types. Never write API types by hand.

## Code rules

- Absolute `@/` imports only; no `./` or `../`.
- Hooks in `src/hooks` call the Go API with the generated types. Components never fetch. There is no tRPC here, because there is no Next.js server.
- No business rules in the app: the Go API decides, and the app displays.
- Login tokens go in `expo-secure-store` only.
- Components: 200 lines at most, display only. No inline styles, no nested ternaries.
- All visible text comes from translation files; layouts work right-to-left.
- Bun only, never npm. Install Expo packages with `bunx expo install`. Read the current Expo docs before using an API you are unsure of.
- Test on Android and iOS sizes; support Android 10 and later.

## Where things are

| File | Use |
|---|---|
| `docs/PROGRESS.md` | What is done and what is next. Read this first |
| `docs/PLAN.md` | This project's slices |
| `docs/STANDARDS.md` | Full engineering rules |
| `docs/requirements/` | What the product must do. Read only the files a slice needs |
| `docs/requirements/OPEN_QUESTIONS_AND_DECISIONS.md` | The meaning of every DEC-xxx. Search it for the number; don't read it all |
| `docs/SETUP.md` | One-time project setup |

`docs/PLAN.md`, `docs/STANDARDS.md`, `docs/requirements/` and the spec template are **generated copies: do not edit them**. The masters are in the owner's `ejaab-requirements` folder; propose changes to the owner. Some documents mention files that exist only there.
