# M7: Safety, Moderation and Data Lifecycle

| | |
|---|---|
| Phase | P1: Mobile MVP, marketing site and admin |
| Previous milestone here | M6 |
| Read | In `docs/requirements/`: `SECURITY_AND_COMPLIANCE`; `CHAT_AND_MODERATION` §7; `USER_FLOWS` UF-07, UF-10 |

**Goal:** users can report, appeal, deactivate, delete and restore, and photos and chats are protected.

## Slices in build order

**1. Reports**
- S7.1.1 Report user and report message, with categories and evidence. _(needs `ejaab-api`)_ [F7.1]
- S7.2.2 Enforcement ladder: warning, restriction, suspension, ban. _(needs `ejaab-api`; also in `ejaab-admin`)_ [F7.2: DEC-079]
- S7.2.3 Appeals reviewed by a different moderator. _(needs `ejaab-api`; also in `ejaab-admin`)_ [F7.2: DEC-079]

**2. Account**
- S7.3.1 Deactivate and reactivate. _(needs `ejaab-api`)_ [F7.3: DEC-061, DEC-080, DEC-082]
- S7.3.2 Delete with subscription warning; restore within 3 months. _(needs `ejaab-api`)_ [F7.3: DEC-061, DEC-080, DEC-082]
- S7.6.1 New-device alerts; active sessions with remote logout. _(needs `ejaab-api`)_ [F7.6: DEC-107]

**3. Screenshots**
- S7.5.1 Android block for photos and chats. [F7.5: DEC-083, DEC-131]
- S7.5.2 iOS recording block, screenshot detection, warning, logging and owner notification. _(needs `ejaab-api`)_ [F7.5: DEC-083, DEC-131]

## Main rules

- A reported user is never told about a sect accusation.
- Before deletion, warn that a store subscription keeps billing, with a link to the store.
- Only the candidate can delete the profile.
- Android blocks screenshots. iOS hides content while recording, detects screenshots, warns the user and tells the photo owner.
- Tell users that revoking access cannot remove copies already taken.

## Acceptance criteria

AC-SEC-001, 003, 005; AC-CHT-005; AC-ROL-005.
