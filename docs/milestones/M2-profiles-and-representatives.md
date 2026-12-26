# M2: Profiles and Representatives

| | |
|---|---|
| Phase | P1: Mobile MVP, marketing site and admin |
| Previous milestone here | M1 |
| Read | In `docs/requirements/`: `PROFILE_REQUIREMENTS`, `PRIVACY_AND_VISIBILITY`, `USER_ROLES_AND_PERMISSIONS`; `USER_FLOWS` UF-01 to UF-03 |

**Goal:** a candidate, or a representative with the candidate's consent, can complete a full profile with preferences, photos and privacy settings.

## Slices in build order

**1. Profile fields**
- M2-01 Basic profile fields: Basic fields: name, nationality (multiple), origin, residence country/city. _(needs `ejaab-api`)_ [F2.1: DEC-091 to DEC-095]
- M2-02 Education and profession: Education and profession two-level lists (DEC-092). _(needs `ejaab-api`)_ [F2.1: DEC-091 to DEC-095]
- M2-03 Languages and height: Languages with level; height (cm, ft/in display). _(needs `ejaab-api`)_ [F2.1: DEC-091 to DEC-095]
- M2-04 Free-text sections: Three free-text sections with contact-detail blocking (DEC-095). _(needs `ejaab-api`)_ [F2.1: DEC-091 to DEC-095]

**2. Lifestyle, religion and expectations**
- M2-05 Religious practice fields: Religious practice fields (DEC-033), sect, movement, madhhab (DEC-034, DEC-037). _(needs `ejaab-api`)_ [F2.2]
- M2-06 Marital status, children: Marital status and children fields (DEC-043, DEC-025). _(needs `ejaab-api`)_ [F2.2]
- M2-07 Family and relocation: Family involvement, living arrangement, relocation (DEC-031, DEC-021, DEC-022). _(needs `ejaab-api`)_ [F2.2]
- M2-08 Career and lifestyle: Career fields, marriage timeline, revert, smoking (DEC-026, DEC-069, DEC-027, DEC-041). _(needs `ejaab-api`)_ [F2.2]

**3. Partner preferences**
- M2-09 Partner preferences: Mandatory / Preferred / No Preference per field, with field-level restrictions (FR-MAT-003). _(needs `ejaab-api`)_ [F2.3: DEC-006]
- M2-12 Mandatory preference limit: Preferred by default, and a limit on Mandatory preferences (DEC-185). _(needs `ejaab-api`)_ [F2.3: DEC-006]
- M2-10 Prefer-not-to-say warning: "Prefer not to say" warning (DEC-070). _(needs `ejaab-api`)_ [F2.3: DEC-006]
- M2-11 Who can invite: "Who can send me invitations" setting (DEC-053). _(needs `ejaab-api`)_ [F2.3: DEC-006]

**4. Photos, privacy and phone**
- M2-13 Photo upload: Photo upload; at least one required (DEC-091). _(needs `ejaab-api`)_ [F2.4]
- M2-14 Photo privacy: Album and photo privacy; photo never more open than album (DEC-013); "Blur until I accept" (DEC-086). _(needs `ejaab-api`)_ [F2.4]
- M2-15 Field visibility: Field visibility levels (DEC-088), first-name-only option (DEC-089), phone number Private or Open (DEC-175). _(needs `ejaab-api`)_ [F2.4]
- M2-25 WhatsApp phone verification: "Verify with WhatsApp" flow; "Not verified" label otherwise. _(needs `ejaab-api`)_ [F2.7: DEC-108]

**5. Representatives**
- M2-17 Representative draft profile: Representative creates a draft profile for a candidate. _(needs `ejaab-api`)_ [F2.6: DEC-046 to DEC-050]
- M2-18 ID and selfie capture: ID document upload and live selfie capture in the app (used here and in M3; DEC-096, DEC-097). _(needs `ejaab-api`)_ [F2.6: DEC-046 to DEC-050]
- M2-19 Candidate consent link: Candidate consent link by email or share sheet, opening the app or a store-download page; consent screen with live selfie (DEC-048, DEC-108, DEC-176). An officer matches the selfie to the ID in M3. _(needs `ejaab-api`; also in `ejaab-web`)_ [F2.6: DEC-046 to DEC-050]
- M2-20 Representative roles: Roles: Full manager, Assistant, Wali; candidate customises permissions. _(needs `ejaab-api`)_ [F2.6: DEC-046 to DEC-050]
- M2-23 Basic push notifications: register the device and send generic text (DEC-152). _(needs `ejaab-api`)_ [F2.6: DEC-046 to DEC-050]
- M2-21 Manage representatives: Max 3 representatives; add/remove; candidate one-tap re-confirm; notifications of changes; activity history (DEC-047, DEC-050). _(needs `ejaab-api`)_ [F2.6: DEC-046 to DEC-050]

## Main rules

- A preference starts as Preferred. Marriage timeline, family involvement, movement and madhhab never offer Mandatory.
- Never ask for complexion, caste, alcohol, immigration status, or children's names, ages or photos.
- A photo is never more visible than its album.
- The candidate must choose Private or Open for a phone number; nothing is preselected.
- Only the candidate can grant the Wali role, remove a representative or delete the profile.
- The consent link opens the app, or a store-download page if it is not installed.

## Acceptance criteria

AC-PRF-002 to 005, 009, 011, 012; AC-MAT-008; AC-PRV-002; AC-ROL-003 to 006, 009.

## Owner needs to provide

- WhatsApp Business number: M2-25

## Open points

- **Consent for religious data** (OQ-012) awaits legal review and may add a consent step to M2-05.
