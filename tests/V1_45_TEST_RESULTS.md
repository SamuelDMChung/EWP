# EWP Management Portal — V1.45 WEB Test Results

Date: December 9, 2026. Source: complete, user-uploaded V1.44 WEB ZIP. Developer credit: Samuel Chung.

## Changes verified

- MFA login gate, QR setup, six-digit verification, pending-approval banner and Settings administrator 2FA Management removed.
- `mfa-client.mjs` and MFA-only browser regression tests removed. Historical SQL and MFA test *reports/images* retained for audit.
- Standard Supabase email/password sign-in, session restore/refresh, logout and workspace navigation retained.
- All eleven WEB pages stamped `V1.45 WEB · Developed by Samuel Chung`, with static asset cache query versions updated.
- Full V1.44 EWP Tools, PDF Checker parser, project workspaces, Supabase/Edge/Resend source, and all sixteen historical SQL files preserved unchanged.

## Tests

| Test | Result | Remarks |
|---|---|---|
| V1.45 login module (mocked DOM + simulated Supabase) | PASS — 10 assertions | Password accept/reject, show/hide workspace, logout, no MFA calls |
| V1.44 rim/section parser regression | PASS — 24 assertions | Retained V1.44 logic |
| Prior PDF Checker regression | PASS — 54 assertions | Original cut, grade, unit, annotations retained |
| V1.43 LVL grade normalization | PASS — 26 assertions | Grades/dimensions unchanged |
| V1.42 cross-page Spruce parser | PASS — 24 assertions | Page-break issue preserved |
| V1.45 beam lookup regression | PASS — 29 assertions | Version expectations updated only in test copy |
| V1.45 snow-load regression | PASS — 40 assertions | Version expectations updated only in test copy |
| Static release verification | PASS | JS syntax, HTML paths, module imports, 16 SQL preserved |
| Original V1.44 ZIP CRC | PASS | No corruption |
| V1.45 ZIP CRC | PASS | No corruption |
| Actual browser Chromium navigation | BLOCKED | Environment returned `net::ERR_BLOCKED_BY_ADMINISTRATOR` for 127.0.0.1. This is **not** a passed browser test. |
| Live Supabase email/password login | NOT TESTED | Live connector denied access; no production credentials used |
| Live database MFA enforcement state | NOT VERIFIED | Earlier value was false; must be checked before deployment |

**Total automated Node assertions passed: 207.** Existing MFA-only test scripts requiring the removed `mfa-client.mjs` were intentionally omitted from the active suite; older MFA test reports retained as historical artifacts.

## Demo go/no-go

Before demonstrating, test the deployed website with your credentials, check `ewp_private.mfa_control.enforcement_enabled = false` through an authorized SQL connection, confirm all workspace navigation, and resolve any unrelated `Failed to fetch` network error. No automatic live authorization checks were attempted in this release.
