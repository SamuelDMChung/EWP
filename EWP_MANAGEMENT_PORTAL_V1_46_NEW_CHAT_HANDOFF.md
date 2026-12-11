# EWP Management Portal — V1.46 WEB New Chat Handoff

**Release:** December 9, 2026. **Canonical complete source:** `EWP_Management_Portal_V1_46_WEB_FULL.zip`, built directly from user-supplied V1.45 complete ZIP. **Next version:** V1.47 WEB. **Developer:** Samuel Chung.

## Scope and fix

The Javelin/Spruce PDF Checker V1.45 rejected centered Javelin single-digit headings `unit 1`, `unit 2`, `unit 3`, `unit 4`; only 3-digit unit headings were recognized. It also ignored the corresponding Spruce `2ND FLOOR - UNIT 1` through `UNIT 4` because Spruce's unit expression required three digits. As a consequence, Javelin unit materials were assigned to the preceding `Rim and blockings` group, while Spruce unit materials remained under `Second Floor`. This produced duplicate false `MISMATCH` reports (all missing on one side, all extra on the other).

V1.46 updates only `ewp-tools/javelin-spruce-checker/logic.mjs` section recognition to support **1–3 digit** unit headings, while requiring centered/standalone Javelin headings and explicit singular Spruce `UNIT <number>` comments. Project-range headings (`UNIT 1-4` or `UNIT 110-114`) are not individual units. `FRAMING 209 (UNIT 110-114)` still takes precedence and remains section 209. `Upper Floor`/`Lower Floor` are recognized as floor-wide labels when no individual units are present. Existing ordinary floor-wide reports, three-digit units, 1st/2nd half rim/blocking groups, stairs, page-break material handling, grade normalization, exact TJI series and cut comparisons all remain intact. In contrast, **unnumbered whole-floor reports remain whole-floor comparisons**, never fabricate units.

## Original December 9 Burke Street PDF pair (reference files not included in source ZIP)

- Javelin: `TC26286 - 4458 Burke St Burnaby - Unit 1-4 - Upper Floor Material List.pdf` (2 pages).
- Spruce: `2612-C17674.pdf` (3 pages).
- Extracted 33 Javelin material rows and 20 Spruce material order rows. Both assign sections `Rim and blockings`, `1`, `2`, `3`, `4`.
- Local PyMuPDF text-position replay through the actual checker logic: **18 MATCH, 0 MISMATCH, 1 MANUAL REVIEW**.
- Rim 1¼″ × 11⅞″ 1.3E TimberStrand LSL: 24×16′, 26×2′, 44×1′ Javelin = 480 LF; Spruce 24+6 = 30×16′ stock = 480 LF. This is **MANUAL REVIEW**: stock total matches, but cutting feasibility and saw kerf are not established. No stock substitution auto-approval.
- The four units' joist/LSL/PSL material types, TJI series and individual cut quantities match in this replay. Page-break continuation on Unit 4 preserved.

## Tests and caveats

New `tests/v1_46_single_digit_units_regression.mjs` synthetic tests cover one-digit units, 3-digit units, project ranges, Framing 209, and an unnumbered Second/Upper Floor. Historical checker, grade, page-break, section, beam and snow regressions executed. 4 synthetic Chromium viewport runs and 4 Chromium runs replaying PyMuPDF text positions from original PDFs passed. **These are OFFLINE tests with mocked PDF.js; the real hosted PDF.js CDN reading the original customer PDFs is NOT independently verified.** Manual test after deployment is mandatory before relying on comparison for ordering.

The source ZIP is complete and includes all workspaces, 11 HTML pages, 16 historical SQL files, prior history, EWP tools, Forecast/Tracker/Sales/Orders, navigation, themes, Supabase Auth/Resend and other protected backends. No production data accessed, no SQL/Edge/Resend modifications, no iOS modification. V1.45 demo-style standard email/password login is retained and 2FA front-end remains removed. Verify production login connectivity separately; this release does not fix `Failed to fetch`.

## Deployment

See `docs/V1_46_DEPLOYMENT.md` and `tests/V1_46_TEST_RESULTS.md`. Back up GitHub Pages source; deploy **all** complete V1.46 ZIP contents including `.nojekyll`, commit/push and hard-refresh; verify all eleven V1.46 credits. Upload both Burke Street PDFs and confirm 18 matches, zero mismatches, one rim-stock review; test previous floor-wide no-unit and three-digit-unit PDFs. No SQL migration required. Do not recode further until explicit request.
