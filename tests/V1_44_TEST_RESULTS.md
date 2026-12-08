# V1.44 WEB QA Results — November 19, 2026

**Canonical source:** extracted `EWP_Management_Portal_V1_43_WEB_FULL.zip`, integrity verified before modification.

## Original-document issue

- Javelin `TC25280 - 3780 W 4 - L4D2.pdf` p.1 `2nd half - rim and blockings` and `stair #3`; p.2 continues units 311, 310 and 309.
- Spruce `2611-C13192.pdf` p.1 wraps `L4D2 - 2ND HALF OF RIM AND` / `BLOCKINGS`; p.2 `L4D2 - STAIR #3`; other numbered units continue through page 4.
- PyMuPDF positioned-text replay of actual JavaScript parser **before** change: 18 MATCH / 6 MISMATCH / 0 REVIEW; **after**: **21 MATCH / 0 MISMATCH / 1 REVIEW**. Javelin 49 base rows and Spruce 24 material lines, no spurious reader warnings.
- The remaining review: Javelin 411 LF finished 1¼″ × 11⅞″ LSL rim, Spruce 26 × 16′ stock = 416 LF. Matching 1¾″ × 11⅞″ rim is 310/310 LF; matching 3½″ × 11⅞″ is 180/180 LF. No cross-half or stair-unit merging.

## Automated Node tests

| Suite | Assertions | Status |
| --- | ---: | --- |
| V1.44 rim/blocking and stair regression | 24 | PASS |
| V1.43 LVL grade regression | 26 | PASS |
| V1.43 page-break continuation | 24 | PASS |
| V1.40 no-unit floor and 4-digit quantities | 24 | PASS |
| V1.40 Framing 209 sections | 24 | PASS |
| V1.44 carried-forward Checker regression | 54 | PASS |
| V1.44 Steel Beam regression | 29 | PASS |
| V1.44 Snow Load regression | 40 | PASS |
| V1.41 MFA client regression | 23 | PASS |
| V1.29 Material Consolidator smoke | 32 | PASS |
| **Total** | **300** | **PASS** |

## Browser tests

- **4 synthetic Chromium tests:** desktop 1320 light/dark, tablet 768 light, mobile 390 dark. Both qualified rim and explicit stair group match, no side scrolling or script errors.
- **4 private original-PDF text-position replay tests:** same viewports/themes, with original PDFs converted to positional tokens via PyMuPDF and supplied to the actual V1.44 parser using a fake PDF.js API. Each result: **21 MATCH / 0 MISMATCH / 1 REVIEW**, with separate Stair #3 and rim groups.
- Original customer PDF source and extracted fixture were **not** included in release. Only the synthetic screenshot is packaged as test evidence.

## Source/package checks

- All 11 HTML files updated with `V1.44 WEB · Developed by Samuel Chung` and `?v=1.44` cache URLs; one Checker `logic.mjs?v=1.44` import.
- Every JavaScript file syntax checked; every local HTML reference and local ES import verified; protected SQL, Supabase, Edge Functions, RLS/Auth, Resend, Forecast and MFA files unchanged from V1.43. ZIP CRC validated after release packaging.

**Important:** These tests do **not** verify original PDFs through native hosted PDF.js. A live deployment check is required. The independent stock review is not permission to substitute cuts.
