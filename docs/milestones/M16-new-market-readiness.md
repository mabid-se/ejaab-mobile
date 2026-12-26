# M16: New Market Readiness

| | |
|---|---|
| Phase | P3: Before the free year ends |
| Previous milestone here | M15 |
| Read | In `docs/requirements/`: `IDENTITY_VERIFICATION` §3; `SECURITY_AND_COMPLIANCE` §1 |

**Goal (all projects together):** a resident of the new country can register and be verified.

## Slices in build order

**1. Legal**
- M16-02 Market policy wording: Update the privacy policy, terms and consent wording for the market. _(also in `ejaab-web`)_ [F16.1]

**2. Open the market**
- M16-03 Accepted ID documents: Accepted ID documents for the country (DEC-097). _(needs `ejaab-api`; also in `ejaab-admin`)_ [F16.2: DEC-174]
- M16-04 Country store listing: Store listing for the country. [F16.2: DEC-174]

## Main rules

- No resident of a country can register before its legal check is done.
- Opening a country is a setting, not a new release.
- A driving licence is accepted only where there is no national ID card.

## Acceptance criteria

AC-PRF-016 with the new country, AC-IDV-002, AC-IDV-003.

## Owner needs to provide

- Legal check of the market (M16-01)
