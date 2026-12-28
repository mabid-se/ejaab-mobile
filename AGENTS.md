# ejaab-mobile

The Ejaab app for Android and iOS (Expo, TypeScript). It is the main product at launch, for residents of Pakistan. App ID: `app.ejaab`; it can never change after release.

## Hard rules

- **Never read, print, search or edit a real `.env` file.** Use only `.env.example`, and tell the owner what to add. The owner runs commands that load secrets.
- **Commit and push only slice branches of an approved milestone run** (see Workflow), or when the owner asks. Never push to `main`, force-push, merge or open a pull request.
- Use Conventional Commits. **No Claude signature, `Co-Authored-By` line or session link** in commits, branches or pull request text.
- **Change files only in `ejaab-mobile`.** Other sessions may be working in the other repositories at the same time.
- Ask before adding a dependency.
- No personal data, tokens or message content in logs. Use fake data only.

## Mandatory skills

Load the matching skill **before** starting that work, every time. Skipping one is not allowed. If a skill disagrees with this file or the owner, they win over the skill.

| Skill | Load it before |
|---|---|
| `write-spec` | Starting a slice, or changing agreed behaviour |
| `tdd` | Writing or changing any behaviour |
| `call-api` | Getting or sending data |
| `build-screen` | Building or changing any page or screen, form or component |
| `diagnosing-bugs` | Fixing anything broken, failing, flaky or slow |
| `finish-slice` | Saying anything is done |

## Workflow

The owner approves a whole milestone at once. One session drafts all its specs, then **each slice is built in its own new session**. A new session knows only what is in the repository, so write every decision into the specs.

1. **Specs:** take the current milestone from `docs/PROGRESS.md`; its file in `docs/milestones/` has the full text, build order and main rules. On a branch such as `M1-Specs`, draft the specs of all its remaining slices (`write-spec`). Ask all questions together, each with a recommendation. Then stop until the owner approves. Write the answers into the specs, set them to `Status: approved`, put the build order in `docs/PROGRESS.md`, and commit and push that branch. This ends the specs session.
2. **Build, one slice per session:** take the first unfinished slice in `docs/PROGRESS.md`. Check that its spec is approved, that its API slice is done (see below), that there are no uncommitted changes, and that the current branch is the previous slice's (or the specs branch, for the first). If not, stop and tell the owner. Start a branch from it, named like `M1-18-SettingsScreen`. Build it test-first (`tdd`) and check it (`finish-slice`). Put ✅ after its ID in the milestone file (`- M1-04 ✅ Translation files`) and update `docs/PROGRESS.md`.
3. **Push** the branch only when every check passes. Then stop: the next slice starts in a new session.
4. **If blocked** or the spec is wrong, don't guess: push nothing, write the reason under "Waiting" in `docs/PROGRESS.md`, and tell the owner.
5. **After the last slice,** give the owner one pull request title and description for the last branch, which holds the whole milestone, and a short list of what they must do.

- **Mockup slices are never part of a run.** They need the owner's feedback to decide the design, so do them separately, one at a time with the owner. The specs session lists the screens that need a mockup first. A slice that needs an undecided design waits until the owner has agreed to it.
- When the owner must set something up (keys, accounts), write a guide in `docs/` as short, simple steps, not paragraphs.

## The API contract

- The contract is `../ejaab-api/openapi.yaml`. Read it, but never edit it from here.
- A slice marked "needs `ejaab-api`" can start once the same slice has ✅ in `../ejaab-api/docs/milestones/`. If the API has no slice with that ID, its endpoints must be in `../ejaab-api/openapi.yaml`. Otherwise stop and tell the owner which API slice is missing.
- Test against mocked responses that match the contract, then check against the real API before marking the slice done.
- If an endpoint is missing, stop and tell the owner exactly what is needed (method, path, request, response, errors). Don't invent one.
- `bun run generate:api` turns the contract into TypeScript types. Never write API types by hand.

## Code rules

- Absolute `@/` imports only; no `./` or `../`.
- Call the Go API only through tRPC, as in `ejaab-admin`: screen → hook in `src/hooks` → `src/server/api/routers/<feature>.ts` → Go API. The routers run on a server as an Expo Router API route (`src/app/api/trpc/[trpc]+api.ts`), not on the phone. Components never fetch. This replaces the "mobile calls the Go API directly" rule in `docs/STANDARDS.md` §3 and the `call-api` skill.
- App code imports only the `AppRouter` type from `src/server`, never its code.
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
| `docs/milestones/` | The plan: phases and milestones in `README.md`, slices in one file per milestone. Read only the current one |
| `docs/prompts/README.md` | The owner's prompts: A writes a milestone's specs, B builds the next slice, C fixes errors and findings, D drafts a mockup |
| `docs/STANDARDS.md` | Full engineering rules |
| `docs/requirements/` | What the product must do. Read only the files a slice needs |
| `docs/requirements/OPEN_QUESTIONS_AND_DECISIONS.md` | The meaning of every DEC-xxx. Search it for the number; don't read it all |
| `docs/SETUP.md` | One-time project setup |
| `docs/EXPO_SETUP.md`, `docs/PUSH_SETUP.md`, `docs/STORE_ACCOUNTS_SETUP.md` | What the owner sets up: Expo account and app key, notifications, store accounts |

`docs/STANDARDS.md`, `docs/requirements/`, `docs/prompts/`, the spec template and `.claude/skills/` are **generated copies: do not edit them**. The masters are in the owner's `ejaab-requirements` folder; propose changes to the owner. Some documents mention files that exist only there.
