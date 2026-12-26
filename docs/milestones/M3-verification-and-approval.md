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
- M3-09 Re-verification warning: Warning before saving name, DOB or main-photo changes. _(needs `ejaab-api`)_ [F3.4: DEC-098, DEC-123]
- M3-10 Pending profile changes: Pending-change handling; old verified data stays live. _(needs `ejaab-api`; also in `ejaab-admin`)_ [F3.4: DEC-098, DEC-123]

## Main rules

- Warn and ask for confirmation before saving a name, date-of-birth or main-photo change.
- The old verified details stay live while a change is pending.
- A driving licence is offered only for countries without a national ID card.
- Always show the reason for a rejection and how to resubmit.

## Acceptance criteria

AC-IDV-001 to 005; AC-ROL-006.

## Open points

- **M3-12** covers invitations and messages that arrive in M5 and M6. Suggestion: build one reusable "verify first" prompt here.
