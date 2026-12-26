# M5: Invitations and Connections

| | |
|---|---|
| Phase | P1: Mobile MVP, marketing site and admin |
| Previous milestone here | M4 |
| Read | In `docs/requirements/`: `INVITATION_AND_CONNECTIONS`; `PRIVACY_AND_VISIBILITY` §2, §4; `USER_FLOWS` UF-05, UF-07, UF-09 |

**Goal:** the Ali / Hafsa / Laiba / Shanza scenario passes (AC-INV-001 to 003).

## Slices in build order

**1. Send**
- M5-01 Send invitation: Send invitation with eligibility check against "Who can send me invitations" (DEC-053). _(needs `ejaab-api`)_ [F5.1]
- M5-02 Daily invitation limits: Daily limits shared across representatives (DEC-055); everyone gets the Premium limit, about 30, in the free year (DEC-117). _(needs `ejaab-api`)_ [F5.1]
- M5-03 Invitation note: Optional note with moderation and contact-detail blocking (DEC-058). _(needs `ejaab-api`)_ [F5.1]

**2. Respond**
- M5-11 Invitation history: Invitation and relationship event history, including acting representative. _(needs `ejaab-api`)_ [F5.6: DEC-017]
- M5-04 Accept, reject, withdraw: Accept (candidate only), reject, withdraw (DEC-046, DEC-057). _(needs `ejaab-api`)_ [F5.2]
- M5-05 Rejection effects: Rejection effects and generic "no longer available" message (DEC-015). _(needs `ejaab-api`)_ [F5.2]

**3. Afterwards**
- M5-08 End, block, hide: End connection; block; hide from a specific user. _(needs `ejaab-api`)_ [F5.4: DEC-016, DEC-057]
- M5-09 Hide my profile: Hide my profile from everyone, and show it again (DEC-061). _(needs `ejaab-api`)_ [F5.4: DEC-016, DEC-057]
- M5-10 Found my match: Closing status; close pending invitations; optional success consent. _(needs `ejaab-api`)_ [F5.5: DEC-059]
- M5-12 Phone number visibility: Private: accepted connections only. Open: verified users who pass the invitation filter (DEC-175). _(needs `ejaab-api`)_ [F5.7: DEC-175, DEC-085]

## Main rules

- Only the candidate sees Accept. A representative is told the candidate must confirm.
- Rejection, hiding, ending, blocking and deletion show the same message: "This profile is no longer available to you."
- When an invitation is not allowed, the message never names the preference.
- Tell the person about a wali before they accept.
- In the free year everyone gets the Premium limit, about 30 invitations a day, not 10 (DEC-117).

## Acceptance criteria

AC-INV-001 to 005, 007, 008; AC-MAT-001, 002, 004, 006, 007; AC-PRV-001, 004, 006, 007; AC-ROL-001, 008.
