# M8: Launch Readiness

| | |
|---|---|
| Phase | P1: Mobile MVP, marketing site and admin |
| Previous milestone here | M7 |
| Read | In `docs/requirements/`: `NON_FUNCTIONAL_REQUIREMENTS`; `SECURITY_AND_COMPLIANCE` |

**Goal:** the app passes all acceptance criteria on real devices and is submitted to both stores.

## Slices in build order

**1. Test**
- M8-01 End-to-end tests: End-to-end test run against all acceptance criteria. _(needs `ejaab-api`; also in `ejaab-web`, `ejaab-admin`)_ [F8.1]
- M8-02 Real-device testing: Real-device testing on Android and iOS; fix critical bugs. [F8.1]

**2. Store release**
- M8-04 Store privacy labels: App store privacy labels. [F8.2]
- M8-05 Pakistan store listings: Store listings for Pakistan only (DEC-173). [F8.3]
- M8-06 Final store submission: Final submission to App Store and Play Store. [F8.3]

## Main rules

- Publish in Pakistan only (DEC-173).
- App ID is `app.ejaab` and can never change after release.
- Privacy labels must match what the app really collects.
- Support Android 10 and later.

## Acceptance criteria

Every AC that applies to the app, plus NFR-001 to 003, 050 to 052, 080 and 081.

## Owner needs to provide

- Company registration and store accounts in its name
- Published privacy policy (from `ejaab-web`)
- Legal answer on OQ-019 before submission
