# M7: Safety, Moderation and Data Lifecycle

| | |
|---|---|
| Phase | P1: Mobile MVP, marketing site and admin |
| Previous milestone here | M6 |
| Read | In `docs/requirements/`: `SECURITY_AND_COMPLIANCE`; `CHAT_AND_MODERATION` §7; `USER_FLOWS` UF-07, UF-10 |

**Goal:** users can report, appeal, deactivate, delete and restore, and photos and chats are protected.

## Slices in build order

**1. Reports**
- M7-01 Report users and messages: Report user and report message, with categories and evidence. _(needs `ejaab-api`)_ [F7.1]
- M7-03 Enforcement ladder: warning, restriction, suspension, ban. _(needs `ejaab-api`; also in `ejaab-admin`)_ [F7.2: DEC-079]
- M7-04 Appeals review: Appeals reviewed by a different moderator. _(needs `ejaab-api`; also in `ejaab-admin`)_ [F7.2: DEC-079]

**2. Account**
- M7-07 Deactivate and reactivate. _(needs `ejaab-api`)_ [F7.3: DEC-061, DEC-080, DEC-082]
- M7-08 Delete and restore account: Delete with subscription warning; restore within 3 months. _(needs `ejaab-api`)_ [F7.3: DEC-061, DEC-080, DEC-082]
- M7-15 Device alerts and sessions: New-device alerts; active sessions with remote logout. _(needs `ejaab-api`)_ [F7.6: DEC-107]

**3. Screenshots**
- M7-13 Android screenshot block: Android block for photos and chats. [F7.5: DEC-083, DEC-131]
- M7-14 iOS screenshot detection: iOS recording block, screenshot detection, warning, logging and owner notification. _(needs `ejaab-api`)_ [F7.5: DEC-083, DEC-131]

## Main rules

- A reported user is never told about a sect accusation.
- Before deletion, warn that a store subscription keeps billing, with a link to the store.
- Only the candidate can delete the profile.
- Android blocks screenshots. iOS hides content while recording, detects screenshots, warns the user and tells the photo owner.
- Tell users that revoking access cannot remove copies already taken.

## Acceptance criteria

AC-SEC-001, 003, 005; AC-CHT-005; AC-ROL-005.
