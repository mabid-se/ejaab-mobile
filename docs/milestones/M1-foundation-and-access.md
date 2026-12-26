# M1: Foundation and Access

| | |
|---|---|
| Phase | P1: Mobile MVP, marketing site and admin |
| Previous milestone here | Setup (`docs/SETUP.md`) |
| Read | In `docs/requirements/`: `SECURITY_AND_COMPLIANCE` §1a; `USER_FLOWS` UF-01; `PROFILE_REQUIREMENTS` §1 |

**Goal:** a user can sign up and log in by all three methods.

## Slices in build order

**1. Start now (no API needed)**
- M1-01 Mobile app shell: Mobile app shell with navigation and design system basics. [F1.1]
- M1-04 Translation files: Translation files for all text and right-to-left-ready layout (DEC-125). _(also in `ejaab-web`, `ejaab-admin`)_ [F1.1]

**2. Login**
- M1-06 Email code login: Email code sign-up and login, with rate limiting (NFR-036). _(needs `ejaab-api`)_ [F1.2: DEC-106]
- M1-09 Sessions and logout: Session handling and logout. _(needs `ejaab-api`)_ [F1.2: DEC-106]

**3. Account**
- M1-10 Account types: candidate account, representative account. _(needs `ejaab-api`)_ [F1.3: DEC-002]
- M1-11 Gender and age: Gender and date-of-birth capture with 18+ block (DEC-068). _(needs `ejaab-api`)_ [F1.3: DEC-002]
- M1-12 Country check: Country-of-residence check against the open-markets setting; Pakistan only at launch (DEC-174). Needs M1-17. _(needs `ejaab-api`)_ [F1.3: DEC-002]

**4. Remaining**
- M1-07 Google sign-in. _(needs `ejaab-api`)_ [F1.2: DEC-106]
- M1-08 Apple sign-in. _(needs `ejaab-api`)_ [F1.2: DEC-106]
- M1-20 Analytics consent: Analytics consent prompt for all users (DEC-181); safety/fraud events always on. _(needs `ejaab-api`)_ [F1.6: DEC-119, DEC-126]

## Main rules

- Tokens go in `expo-secure-store` only.
- Show Google and Apple first, to save email sends. Apple is required on iOS when Google is offered.
- Under 18 is blocked. A closed country shows "not available in your country yet".
- Every user is asked before analytics tracking (DEC-181).

## Acceptance criteria

AC-PRF-016, plus the 18+ rule (FR-PRF-005).

## Owner needs to provide

- Google and Apple developer setup: M1-07, M1-08
