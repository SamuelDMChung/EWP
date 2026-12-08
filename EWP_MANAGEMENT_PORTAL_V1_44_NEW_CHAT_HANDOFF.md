# EWP MANAGEMENT PORTAL — V1.44 WEB NEW CHAT HANDOFF

**Release:** November 19, 2026. Canonical complete WEB source: `EWP_Management_Portal_V1_44_WEB_FULL.zip`. Next version **V1.45 WEB**. Developer: **Samuel Chung**. Use this source ZIP as the complete baseline; read `PORTAL_HANDOFF.md`, `README.md`, `forecast/EWP_FORECAST_HANDOFF.md`, the EWP Tools checker documentation, `tests/V1_44_TEST_RESULTS.md`, and `docs/V1_44_DEPLOYMENT.md` before editing.

## Scope of changes

The V1.43 checker failed on Javelin `2nd half - rim and blockings` (unrecognized, fell under Unspecified section) and Spruce's two-line `L4D2 - 2ND HALF OF RIM AND` / `BLOCKINGS` (materials grouped under Level 4). Also `stair #3` was wrongly inherited by Unit 304. V1.44 changes **only** `ewp-tools/javelin-spruce-checker/logic.mjs` comparison-section parsing, the checker app cache import, all 11 HTML version/cache credits, documentation and additive tests. It makes common qualified rim-blocking labels equivalent, reconstructs Spruce's split heading within a page, preserves first/second half qualifiers, recognizes standalone numbered stairs, and deliberately flags incompletely reconstructed rim headings rather than borrowing a preceding numeric unit.

## Verified input and expected results

User-supplied Javelin `TC25280 - 3780 W 4 - L4D2.pdf` (2 pp.) and Spruce `2611-C13192.pdf` (4 pp.). On locally extracted positional text, before patch: **18 MATCH, 6 MISMATCH, 0 REVIEW**; after: **21 MATCH, 0 MISMATCH, 1 REVIEW**. The rim groups are:

| Section | Product | Expected (Javelin) | Ordered (Spruce) | Correct status |
| --- | --- | --- | --- | --- |
| 2nd half - Rim and blockings | LSL 1.3E 1¼ × 11⅞ | 411 LF finished cuts | 26 × 16′ stock = 416 LF | REVIEW — cutting feasibility/kerf |
| 2nd half - Rim and blockings | LSL 1.55E 1¾ × 11⅞ | 310 LF | 310 LF | MATCH |
| 2nd half - Rim and blockings | LSL 1.55E 3½ × 11⅞ | 180 LF | 180 LF | MATCH |

Units 303, 304, 309, 310, 311 and Stair #3 remain distinct. Stair #3's independent matches produce an extra group compared with the earlier pre-code estimate. Neither overall comparison nor stock rules changed.

## Regression and QA

- `node tests/v1_44_checker_rim_sections_regression.mjs` — synthetic wrapped comments, halves not merged, stair versus unit, stock review and incomplete-heading cases.
- `node tests/v1_43_lvl_grade_regression.mjs`, `node tests/v1_43_checker_pagebreak_regression.mjs`, `node tests/v1_40_checker_no_unit_regression.mjs`, `node tests/v1_40_checker_section_regression.mjs`, `node tests/v1_44_prior_checker_regression.mjs` — earlier features.
- `node tests/v1_44_beam_regression.mjs`, `node tests/v1_44_snow_regression.mjs`, `node tests/v1_41_mfa_client_regression.mjs`, `node tests/v1_29_smoke.mjs` — other tools/MFA (300 Node assertions total).
- `python tests/browser_checker_v1_44.py` — four fake-PDF.js synthetic viewport/theme scenarios; with a **private external** JSON of source-PDF text positions, `python tests/browser_checker_v1_44.py --fixture /path/private.json` — four more viewports. Original PDFs and private text fixtures must not be committed in the release ZIP. **This is not real PDF.js CDN validation.**
- `python tests/v1_44_release_verify.py` — source syntax/credits/paths/imports, unchanged backend/SQL/auth/MFA, ZIP integrity separately.

## Preserve everything else

All 11 WEB workspaces/pages, version/developer credits, navigation, themes, Projects/Orders/Sales/Forecast/Tracker, Supabase authentication and RLS, 16 existing SQL migration files, Edge Functions, Resend integration, staged Google Authenticator MFA, and EWP Connect iOS (separate project). No production Supabase data was accessed or changed for V1.44; no new SQL or Edge Function deployment is required. The previously verified initial MFA administrator remains configured in production and **mandatory MFA is OFF**; changing MFA enforcement requires a separate full access-control audit and explicit authorization.

## Deployment and limitations

Deploy complete V1.44 source ZIP to GitHub Pages, commit/push and hard-refresh. Open the real hosted PDF Checker with the two original PDFs and verify 21/0/1, section names, page evidence, UI filters, downloadable report and print view. The independent local replay used PyMuPDF positional tokens and a simulated PDF.js reader, not real hosted PDF.js. Do not rely on fixture counts as proof of production browser PDF extraction. Snow BCBC city-table audit and other historical limitations remain in prior handoffs.

**Do not recode without new explicit user instructions.**
