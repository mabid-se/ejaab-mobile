# Milestones: ejaab-mobile

One file per milestone. Read only the one you are working on, plus the files it lists.
Every slice starts with a spec in `docs/specs/` that the owner approves.

| Phase | Milestone | File | Slices | Outcome |
|---|---|---|---|---|
| A. Foundation | M1 | `M1-foundation-and-access.md` | 10 | Users can sign up and log in |
| B. Trusted profiles | M2 | `M2-profiles-and-representatives.md` | 21 | Full profile, preferences, photos and representatives |
| B. Trusted profiles | M3 | `M3-verification-and-approval.md` | 6 | Users submit for verification and see the result |
| C. Meeting and talking | M4 | `M4-discovery-and-matching.md` | 7 | Search and daily recommendations |
| C. Meeting and talking | M5 | `M5-invitations-and-connections.md` | 9 | Invite, accept, reject, end, block |
| C. Meeting and talking | M6 | `M6-chat.md` | 10 | Live chat with images and push |
| D. Safe and live | M7 | `M7-safety-and-data-lifecycle.md` | 8 | Reporting, account control and screenshot protection |
| D. Safe and live | M8 | `M8-launch-readiness.md` | 5 | The app is in both stores |

Setup (`docs/SETUP.md`) comes before M1.
Milestone numbers and slice IDs are the same in all four projects.

## How these files fit with the others

- These files are this project's plan: which slices exist, their build order, the main rules and the acceptance criteria. They are written by hand.
- The owner's `DELIVERY_PLAN.md` in `ejaab-requirements` stays the master list for all four projects. When a slice changes there, update it here too. `sync-docs.mjs` warns when a slice is missing on either side, but not when only the wording changed.
- The text in square brackets after a slice is its feature number and that feature's decisions.
- `docs/PROGRESS.md` records what is done and what is next.
- "Open points" are gaps for the owner to decide. They are not approved work.

## Which repository goes first

`ejaab-api` leads, one slice at a time. A slice marked "needs `ejaab-api`" can start once its endpoints are in `../ejaab-api/openapi.yaml`.
