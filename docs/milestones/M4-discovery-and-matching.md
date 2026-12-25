# M4: Discovery and Matching

| | |
|---|---|
| Phase | P1: Mobile MVP, marketing site and admin |
| Previous milestone here | M3 |
| Read | In `docs/requirements/`: `MATCHMAKING_REQUIREMENTS`, `AI_REQUIREMENTS`, `PRIVACY_AND_VISIBILITY`; `USER_FLOWS` UF-04 |

**Goal:** verified users get explained daily recommendations and can search without seeing anyone they shouldn't.

## Slices in build order

**1. Search**
- S4.1.1 Search with the searcher's filters; opposite gender only. _(needs `ejaab-api`)_ [F4.1: DEC-053, DEC-067]
- S4.1.2 Exclusion rules: blocks, hides, rejections, ended connections, Not interested, Found my match, hidden profiles. _(needs `ejaab-api`)_ [F4.1: DEC-053, DEC-067]
- S4.1.3 Blurred cards for unverified users (DEC-054). _(needs `ejaab-api`)_ [F4.1: DEC-053, DEC-067]
- S4.1.4 Field visibility enforcement on profile view. _(needs `ejaab-api`)_ [F4.1: DEC-053, DEC-067]

**2. Preferences**
- S4.2.4 Rough effect shown when setting a preference to Mandatory (DEC-185). _(needs `ejaab-api`)_ [F4.2: DEC-008, DEC-039, DEC-121]

**3. Recommendations**
- S4.4.2 Recommendations screen with explanations; "Not interested", which can be undone in settings (DEC-059). _(needs `ejaab-api`)_ [F4.4: DEC-100]
- S4.4.3 Close matches section (DEC-185). _(needs `ejaab-api`)_ [F4.4: DEC-100]

**4. Shortlist**
- S4.5.1 Candidates, Full managers and Assistants can shortlist profiles. _(needs `ejaab-api`)_ [F4.5: DEC-046]

## Main rules

- The app shows only what the API sends. It never receives a hidden field and then hides it.
- Unverified users, and unverified representatives, see blurred cards with age, city and profession only.
- Never show a score, percentage or exact match count.
- Close matches are a separate section, never mixed into the daily set.

## Acceptance criteria

AC-PRF-006, 007; AC-MAT-003, 009; AC-AI-001 to 003; AC-ROL-011; AC-PRV-003.
