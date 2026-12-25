# M5: Invitations and Connections

| | |
|---|---|
| Phase | P1: Mobile MVP, marketing site and admin |
| Previous milestone here | M4 |
| Read | In `docs/requirements/`: `INVITATION_AND_CONNECTIONS`; `PRIVACY_AND_VISIBILITY` §2, §4; `USER_FLOWS` UF-05, UF-07, UF-09 |

**Goal:** the Ali / Hafsa / Laiba / Shanza scenario passes (AC-INV-001 to 003).

## Slices in build order

**1. Send**
- S5.1.1 Send invitation with eligibility check against "Who can send me invitations" (DEC-053). _(needs `ejaab-api`)_ [F5.1]
- S5.1.2 Daily limits shared across representatives (DEC-055); everyone gets the Premium limit, about 30, in the free year (DEC-117). _(needs `ejaab-api`)_ [F5.1]
- S5.1.3 Optional note with moderation and contact-detail blocking (DEC-058). _(needs `ejaab-api`)_ [F5.1]

**2. Respond**
- S5.6.1 Invitation and relationship event history, including acting representative. _(needs `ejaab-api`)_ [F5.6: DEC-017]
- S5.2.1 Accept (candidate only), reject, withdraw (DEC-046, DEC-057). _(needs `ejaab-api`)_ [F5.2]
- S5.2.2 Rejection effects and generic "no longer available" message (DEC-015). _(needs `ejaab-api`)_ [F5.2]

**3. Afterwards**
- S5.4.1 End connection; block; hide from a specific user. _(needs `ejaab-api`)_ [F5.4: DEC-016, DEC-057]
- S5.4.2 Hide my profile from everyone, and show it again (DEC-061). _(needs `ejaab-api`)_ [F5.4: DEC-016, DEC-057]
- S5.5.1 Closing status; close pending invitations; optional success consent. _(needs `ejaab-api`)_ [F5.5: DEC-059]
- S5.7.1 Private: accepted connections only. Open: verified users who pass the invitation filter (DEC-175). _(needs `ejaab-api`)_ [F5.7: DEC-175, DEC-085]

## Main rules

- Only the candidate sees Accept. A representative is told the candidate must confirm.
- Rejection, hiding, ending, blocking and deletion show the same message: "This profile is no longer available to you."
- When an invitation is not allowed, the message never names the preference.
- Tell the person about a wali before they accept.
- In the free year everyone gets the Premium limit, about 30 invitations a day, not 10 (DEC-117).

## Acceptance criteria

AC-INV-001 to 005, 007, 008; AC-MAT-001, 002, 004, 006, 007; AC-PRV-001, 004, 006, 007; AC-ROL-001, 008.
