# M15: Deferred Features

| | |
|---|---|
| Phase | P3: Before the free year ends |
| Previous milestone here | M14 |
| Read | In `docs/requirements/`: `USER_ROLES_AND_PERMISSIONS` §5; `PRIVACY_AND_VISIBILITY` §7, §8 |

**Goal (all projects together):** a representative can manage two candidates without mixing their data, and admins can see the success metrics.

## Slices in build order

**1. Representative with several candidates**
- M15-02 Profile switcher. _(also in `ejaab-web`)_ [F15.1: DEC-051]

**2. iOS photo protection**
- M15-04 iOS photo protection: iOS secure layer for profile photos and chat images, with fallback to detection. [F15.3: DEC-083]

## Main rules

- Data of different candidates never mixes, even for the same representative.
- Dashboards show totals only, never one person.
- If the iOS secure layer stops working, fall back to screenshot detection.

## Acceptance criteria

AC-ROL-010.
