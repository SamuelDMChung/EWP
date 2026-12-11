# EWP Management Portal V1.45 WEB — New Chat Handoff

Canonical complete WEB baseline V1.45 (December 9, 2026); next V1.46. Developed by Samuel Chung. Source rebuilt from the user-supplied intact V1.44 WEB ZIP (305 files, CRC passed). Keep every workspace, Supabase Auth/database/RLS/Edge/Resend, navigation, and light/dark themes. EWP Connect iOS is separate.

## Changes
- Removed staged two-factor authentication client from UI and network path; deleted `mfa-client.mjs`, Portal verification card/banner/buttons, Settings admin 2FA management panel, associated CSS and MFA-only tests. Email/password, persistent session, session refresh, logout, Settings and workspaces remain.
- Removed orphaned unused `acceptMfaSession` auth helper. Historical SQL migrations retained unchanged; **no** Supabase changes made.
- All 11 HTML pages updated to V1.45 WEB developer credits and static asset cache versions.

## Security and deployment
MFA is **not enforced** by the WEB V1.45 interface. The prior `ewp_private.mfa_control.enforcement_enabled` setting was off but **cannot be verified live in this session** because the Supabase connector returned permission errors. Obtain authorized access and verify it is false before a demo. This frontend-only change does not override any backend `aal2` RLS policies if present. Supabase's underlying TOTP factor(s) may still be present in Auth; they are not deleted. The earlier `Failed to fetch` login connectivity problem is separate and remains unconfirmed.

Read `PORTAL_HANDOFF.md` first, then README and other relevant module handoffs. For further releases: complete ZIP, updated handoff, credits every page, testing and deployment instructions, incremental SQL only if required. Do not change production data without explicit authorization. Do not recode again until user requests changes.

## Verification
See `tests/V1_45_TEST_RESULTS.md`; local password login browser test mocks Supabase responses (not actual live login). Source ZIP CRC and static paths verified. Run hosted real login acceptance test before demo.
