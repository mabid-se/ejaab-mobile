# M3: Verification and Approval

| | |
|---|---|
| Phase | P1: Mobile MVP, marketing site and admin |
| Previous milestone here | M2 |
| Read | In `docs/requirements/`: `IDENTITY_VERIFICATION`; `USER_FLOWS` UF-01, UF-08 |

**Goal:** a user can submit for verification, see the result and fix problems.

## Slices in build order

**1. Submit**

- M3-01 Submit for verification: Submit for verification, using the ID and selfie capture built in M2-18. _(needs `ejaab-api`)_ [F3.1: DEC-096, DEC-097]
- M3-03 Verification status: Verification status shown to the user; resubmission flow. _(needs `ejaab-api`)_ [F3.1: DEC-096, DEC-097]

**2. Limits**

- M3-08 Representative ID verification: Representative ID verification before invitations, chat or seeing full profiles (DEC-179). _(needs `ejaab-api`; also in `ejaab-admin`)_ [F3.3: DEC-049]
- M3-12 Unverified user limits: Block invitations, messages and images for unverified users. _(needs `ejaab-api`)_ [F3.5: DEC-012, DEC-054]

**3. Identity changes**

- M3-10 Pending profile changes: Pending-change handling; old verified data stays live. _(needs `ejaab-api`; also in `ejaab-admin`)_ [F3.4: DEC-098, DEC-123]
- M3-09 Re-verification warning: Warning before saving name, gender, DOB or main-photo changes (DEC-194). **Built together with M3-10.** _(needs `ejaab-api`)_ [F3.4: DEC-098, DEC-123]
- M3-11 Document expiry: Reminder before the ID document expires, and sending a new one (DEC-196). _(needs `ejaab-api`)_ [F3.4: DEC-098, DEC-123]

**4. Edits after approval**

- M3-07 Automatic edit checks: Show which new photos and texts wait for a moderator, and why one was rejected (DEC-177). _(needs `ejaab-api`; also in `ejaab-admin`)_ [F3.2: DEC-011, DEC-073, DEC-120]

## Main rules

- Warn and ask for confirmation before saving a name, gender, date-of-birth or main-photo change.
- The old verified details stay live while a change is pending.
- A driving licence is offered only for countries without a national ID card.
- Always show the reason for a rejection and how to resubmit. After a final rejection there is no way to resubmit (DEC-197).

## Acceptance criteria

AC-IDV-001 to 005; AC-PRF-014, 015; AC-ROL-006.

## Open points

- **M3-12** covers invitations and messages that arrive in M5 and M6. Suggestion: build one reusable "verify first" prompt here.
