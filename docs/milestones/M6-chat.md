# M6: Chat

| | |
|---|---|
| Phase | P1: Mobile MVP, marketing site and admin |
| Previous milestone here | M5 |
| Read | In `docs/requirements/`: `CHAT_AND_MODERATION`; `USER_FLOWS` UF-06 |

**Goal:** two connected users and a wali can chat in real time, with images safely moderated.

## Slices in build order

**1. Core**
- S6.1.1 Real-time one-to-one text chat for accepted connections. _(needs `ejaab-api`)_ [F6.1: DEC-064, DEC-077]
- S6.1.4 Sender labels for representatives (DEC-046). _(needs `ejaab-api`)_ [F6.1: DEC-064, DEC-077]
- S6.1.2 Delivered and read receipts with the reciprocal setting (DEC-063). _(needs `ejaab-api`)_ [F6.1: DEC-064, DEC-077]
- S6.1.3 Typing, online and last seen, visible only to connections and switchable (DEC-063, DEC-064). _(needs `ejaab-api`)_ [F6.1: DEC-064, DEC-077]
- S6.1.5 Automatic text checks and message rate limits (DEC-060, DEC-112, NFR-036). _(needs `ejaab-api`)_ [F6.1: DEC-064, DEC-077]

**2. More**
- S6.6.1 Notifications for messages, invitations, reminders, verification results. _(needs `ejaab-api`)_ [F6.6]
- S6.2.1 Image upload to temporary storage; automated moderation with the image model from S3.2.3; deliver, reject or send to review. _(needs `ejaab-api`; also in `ejaab-admin`)_ [F6.2: DEC-018]
- S6.3.1 Edit within 3 hours if unread, 15 minutes after opened; original kept. _(needs `ejaab-api`)_ [F6.3: DEC-074, DEC-075]
- S6.3.2 Archive conversation. _(needs `ejaab-api`)_ [F6.3: DEC-074, DEC-075]

**3. Access and states**
- S6.4.1 Read-only wali view; disclosure to the other party before accepting. _(needs `ejaab-api`)_ [F6.4: DEC-036]
- S6.5.1 Behaviour for hidden, deactivated and deleted profiles. _(needs `ejaab-api`)_ [F6.5: DEC-061]

**4. Store test build**
- S6.7.1 Submit a test build to both app stores. [F6.7: DEC-188]

## Main rules

- Every message shows its real sender. A representative's messages carry their name.
- There is no delete option. Edit works for 3 hours if unread, or 15 minutes after it was opened.
- Push text is generic: no names and no message content.
- A wali can read but not write.
- Load missed messages after reconnecting.

## Acceptance criteria

AC-CHT-001 to 010; AC-ROL-002; AC-INV-006. AC-CHT-005 is finished in M7, when deactivation exists.

## Owner needs to provide

- Apple and Google store accounts, for the test build this week

## Open points

- **S7.5.1** (Android screenshot block) needs no API. Suggestion: build it before the test build.
