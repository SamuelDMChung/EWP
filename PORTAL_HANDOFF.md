# V1.46 WEB — One-digit unit headings without changing floor-wide matching (December 9, 2026)

**Canonical source:** user-supplied complete V1.45 ZIP. **Developer:** Samuel Chung. **Next:** V1.47 WEB.

Javelin centered `unit 1`, `unit 2`, `unit 3`, `unit 4` and Spruce `2ND FLOOR - UNIT 1` etc. were not recognized by the earlier three-digit-only section parser. Unit materials wrongly remained under `Rim and blockings` (Javelin) or `Second Floor` (Spruce), causing many false mismatches. V1.46 recognizes standalone 1–3 digit unit sections, keeps title ranges `UNIT 1-4` distinct from a unit, retains 3-digit units, `FRAMING 209 (UNIT 110-114)` precedence, stair/rim headings, and whole-floor no-unit reports; recognizes Upper/Lower Floor labels. Exact cut, product, stock and TJI grade logic unchanged.

Original uploaded Burke Street PDFs: 33 Javelin material lines, 20 Spruce order material lines; local PyMuPDF positional-text replay gives **18 MATCH / 0 MISMATCH / 1 MANUAL REVIEW**, under `Rim and blockings` and Units 1–4. Rim 1¼×11⅞ LSL: 480 LF Javelin finished cuts vs 30×16′ = 480 LF Spruce stock; kerf/cutting-feasibility review remains. This replay did NOT use real browser PDF.js; hosted acceptance test still required. Reference customer PDFs not included in the ZIP.

Scope: only checker section parser, V1.46 cache/version credits on 11 HTML pages, tests and handoffs. **No Supabase/auth/SQL/RLS/Edge/Resend changes; 16 historical SQL files unchanged.** V1.45's no-2FA frontend retained, as are all workspaces and EWP Connect iOS separation. No production data changed.

Read `EWP_MANAGEMENT_PORTAL_V1_46_NEW_CHAT_HANDOFF.md`, `tests/V1_46_TEST_RESULTS.md`, `docs/V1_46_DEPLOYMENT.md` then historical V1.45 handoff. Do not recode until requested.

---

# V1.45 WEB — Demo release: Remove interactive 2FA (December 9, 2026)

**Canonical source:** complete V1.44 WEB ZIP supplied by the user. **Next version:** V1.46 WEB. **Developer:** Samuel Chung.

The interactive staged MFA feature is **removed from the website**. The Portal no longer requests MFA status, uses the TOTP client, displays QR/verification or approval gates, or exposes the Settings administrator 2FA interface. The standard Supabase email/password login, session persistence, shared settings, workspaces, and account sign-out remain. The unused MFA client and historical MFA browser tests are excluded; pre-existing MFA SQL migration files are preserved unchanged for audit/history and are NOT executed by this release. A dormant database-side MFA schema is distinct from active enforcement.

**Important:** Before deploying, confirm the database setting `ewp_private.mfa_control.enforcement_enabled` is `false`; the previous release left it false but the connected Supabase account is not currently accessible from this chat, so production state could NOT be rechecked. Removing the frontend MFA does not override database authorization. Do not enable MFA enforcement for this demo. No production SQL, user Auth factors, or RLS changes were attempted.

**Scope:** Only Portal `index.html` login UX / `portal-auth.mjs`, shared Settings UI, unused `forecast/auth.mjs` MFA helper, MFA CSS, 11 HTML version/developer credits, release documents/tests. All existing 16 SQL files, backend, Edge Functions, Resend integration, PDF Checker (including rim/blocking and page-break fixes), EWP Connect iOS, workspace modules and navigation are preserved unchanged.

**Limit:** The previous `Failed to fetch` browser login error relates to network access to Supabase Auth, not to MFA. This release removes 2FA prompts but cannot by itself repair a DNS/proxy/CORS/network failure. Verify the hosted login before the demo.

**Deployment:** Back up current Pages contents. Upload entire V1.45 ZIP source to GitHub Pages, retaining `.nojekyll`. Commit/push and verify deployment, hard-refresh or incognito, confirm V1.45 on all 11 pages, test correct/incorrect email-password credentials, session restoration, logout and all workspaces. Ensure only publishable Supabase key is present in public assets; never deploy service-role secrets. See `docs/V1_45_DEPLOYMENT.md` and `tests/V1_45_TEST_RESULTS.md`.

---

# V1.44 WEB — Rim & Blocking Section Grouping and Stair #3 (November 19, 2026)

**Canonical source:** `EWP_Management_Portal_V1_44_WEB_FULL.zip`, built from the exact V1.43 WEB complete ZIP. **Next:** V1.45 WEB. Developed by Samuel Chung.

**User-reported defect:** Javelin L4 Framing labels a section `2nd half - rim and blockings`, while the corresponding Spruce Order 2611-C13192 labels it `L4D2 - 2ND HALF OF RIM AND` followed by `BLOCKINGS` on the next line. The V1.43 Javelin parser failed to recognize the qualified rim heading and assigned those 10 source lines to `Unspecified section`. Spruce kept its first five order materials in `Level 4` rather than joining the two-line comment. The same version also carried `stair #3` materials into Unit 304. Six apparent rim discrepancies were parser-generated false mismatches.

**Correction limited to the PDF Checker parser:**
- Recognize and match `Rim and blockings`, `1st half - rim and blockings`, and `2nd half - rim and blockings` across Javelin and Spruce. A half qualifier is retained in the comparison group; first/second/unspecified halves must never silently combine.
- Join the multiline Spruce `COMMENT` when a rim/blocking phrase ends in `RIM AND` and an immediately adjacent description-only line contains `BLOCKINGS`. Do not treat that continuation as a new material or section, and do not inherit a previous numbered unit if the heading is unresolved.
- Normalize standalone `stair #3` and `L4D2 - STAIR #3` to `Stair #3`, distinct from Unit 304. Retain legacy `303 + stairs` combined-group behavior, numbered units, Framing 209, floor-wide sections, and earlier page-break fixes.
- Preserve original stock accounting, Net Qty, exact cuts, 2FA, Resend, all existing workspaces and themes. No new database or SQL requirement.

**Original uploaded L4D2 reference pair (read-only local verification):** Javelin `TC25280 - 3780 W 4 - L4D2.pdf` (2 pages) vs Spruce `2611-C13192.pdf` (4 pages). Rim 1¼ × 11⅞ LSL 1.3E: 411 LF in Javelin vs 26 × 16′ = 416 LF Spruce stock, **MANUAL REVIEW** for cutting feasibility. Rim 1¾ × 11⅞ LSL 1.55E: 310 LF on both, **MATCH**. Rim 3½ × 11⅞ LSL 1.55E: 180 LF on both, **MATCH**. Other matched sections: 303, 304, 309, 310, 311 and Stair #3. The actual PDF geometry replay yielded **21 MATCH, 0 MISMATCH, 1 MANUAL REVIEW**, replacing the erroneous V1.43 18 MATCH / 6 MISMATCH results. The additional matching group beyond the earlier estimate is due to separating Stair #3 from Unit 304.

**Tests:** New synthetic section regression 24 assertions; carried-forward LVL 26, page-break 24, no-unit 24, Framing 209 24, earlier checker 54, Steel Beam 29, Snow 40, MFA client 23, Material Consolidator 32 = **300 Node assertions**. Four synthetic Chromium viewports and four private original-PDF positional-replay viewports = **8 offline browser scenarios**. Automated source preflight checks all 11 HTML version/developer credits, JavaScript syntax, local references/imports, 16 unchanged SQL files and backend/Auth/RLS/Edge/Resend source integrity.

**Verification limitation:** Real PDFs were inspected via selectable text and PyMuPDF word geometry and replayed through the unmodified browser app's parser with a simulated PDF.js text API. **The actual hosted PDF.js CDN + original customer PDFs have not been verified.** Run a real browser acceptance check after deployment before relying on material orders. No source customer PDF, private text-position fixture or login secret is included in the ZIP.

**Deployment:** Replace the complete existing GitHub Pages source with V1.44 including `.nojekyll`; commit/push; hard-refresh; confirm V1.44 credits; upload the exact L4D2 PDFs and verify the two rim MATCH groups, one stock REVIEW, and the distinct Stair #3 group. Run previous Unit 201, Framing 209, whole-floor, grade and page-break checks. No SQL, Edge Function, Resend, MFA or EWP Connect iOS deployment change required.

**Do not recode again until explicitly requested.**

---

# V1.43 WEB — Microllam LVL grade abbreviation (November 17, 2026)

**Canonical complete source:** `EWP_Management_Portal_V1_43_WEB_FULL.zip` (built from the complete V1.42 ZIP). **Next:** V1.44 WEB. Developed by Samuel Chung.

**Correction:** Spruce often abbreviates the 2.0E LVL grade as `MICROLLAM LVL 2`. Javelin prints `2.0E Microllam LVL`; V1.42 required an explicit `E` suffix, so Spruce material normalized to `LVL ?` and falsely showed an extra 11×9′ / missing 11×9′. V1.43 recognizes numeric LVL grade suffixes and canonicalizes `LVL 2`, `LVL 2.0`, `LVL 2.0E` to the **same 2.0E key**. It preserves 1¾″ × 7¼″ dimensions (fraction/decimal) and does NOT generally ignore different explicit grades or silently treat completely missing grades as 2.0E. Only one PDF Checker normalizer changes; no quantity, source-page, stock or other tool logic is rewritten.

**Original uploaded Goat Ridge Main Floor PDF pair:** Javelin p.1 plot M2 `11 × 9′` 1¾″ × 7¼″ 2.0E Microllam LVL = **99 LF**; Spruce p.3 code LVL714 `11 × 9′`, `MICROLLAM LVL 2` = **99 LF**. Local PyMuPDF-coordinate parser replay and Chromium UI both return `LVL 2.0E · 1.75″ × 7.25″ — MATCH`. Overall local replay: 11 MATCH, 1 MISMATCH (other 1¼″ × 9½″ LSL blocking), 1 MANUAL REVIEW (1¼″ × 11⅞″ LSL stock allowance). These other findings were not changed or verified as ordering decisions.

**Scope / safety:** Source baseline V1.42, update 11 HTML version/developer credits and cache URLs, `logic.mjs` productSpec grade normalization, checker app import token, tests/docs. Keep all 16 SQL files and protected Supabase/Auth/RLS/Edge/Resend code unchanged. No production database access; staged Google Authenticator MFA behavior unaffected. EWP Connect iOS untouched.

**Verification limit:** The original PDFs were read via PyMuPDF text geometry and used in an offline Chromium test with a simulated PDF.js reader, **not** the live hosted PDF.js CDN. Test the original two files on GitHub Pages after deploying. See `tests/V1_43_TEST_RESULTS.md`, `docs/V1_43_DEPLOYMENT.md` and `EWP_MANAGEMENT_PORTAL_V1_43_NEW_CHAT_HANDOFF.md`.

**Do not recode again without an explicit user request.**

---

# EWP Management Portal — V1.42 WEB: Cross-page Spruce material continuation

**Release date:** November 17, 2026. **Canonical source:** complete V1.41 WEB ZIP. **Next version:** V1.43 WEB. Developed by Samuel Chung.

The V1.41 PDF Checker split a Spruce material near a page break in a two-page Triplex order: page 1 `PSL3912 — 3½″ × 9½″ PARALLAM PSL`, **28 LF**, and page 2 grade `2.2E` / **4 × 7′**. Depending on PDF.js text tokenization, this produced false “extra 28 LF” and “missing 28 LF” discrepancies. V1.42 carries unfinished material records across page breaks, skips footers, safely reattaches grade/cuts (including repeated item-code headings), prevents exact duplicate order quantities, preserves page 1 & 2 links and still flags truly incomplete records. Clear `Main Floor` labels are now normalized for no-unit reports.

**Original PDF local verification:** Triplex Javelin (one page) vs Spruce (two pages) produces **7 MATCH, 0 MISMATCH, 1 MANUAL REVIEW**; the PSL 4×7′ **28 LF** matches, and LSL rim stock remains **1,056 LF ordered vs 1,042 LF listed**, requiring manual cutting-feasibility review. Independent PyMuPDF geometry extraction and offline Chromium replay passed; **native live PDF.js CDN with the original PDFs was not verified**. Run the hosted live acceptance test before relying on results.

**Scope:** Only Javelin/Spruce checker parser, module version import, 11 HTML version credits/cache links, regression tests and docs. All 16 SQL files and existing protected backend/Auth/RLS/Resend/Edge files unchanged; no production Supabase actions in V1.42. The first Google Authenticator administrator was approved after the historical V1.41 handoff; mandatory 2FA enforcement remains OFF and must not be enabled until separate complete security audit. EWP Connect iOS untouched. Details in `EWP_MANAGEMENT_PORTAL_V1_42_NEW_CHAT_HANDOFF.md`, `tests/V1_42_TEST_RESULTS.md`, `docs/V1_42_DEPLOYMENT.md`.

**Do not recode without an explicit user request.**

---

# EWP Management Portal — V1.41 WEB: Google Authenticator / MFA HTTP 405 repair

**Release date:** November 13, 2026. **Canonical source:** complete V1.40 WEB ZIP. **Next version:** V1.42 WEB. Developed by Samuel Chung.

## Fix

V1.40 called an invalid `GET /auth/v1/factors` to list a user's TOTP devices. Supabase Auth replied 405, blocking setup. V1.41 calls **authenticated `GET /auth/v1/user`**, derives the list of verified TOTP devices from `user.factors`, and preserves `POST /auth/v1/factors` enrollment and challenge/verify APIs. The UI now recommends **Google Authenticator** (standard TOTP; no Google OAuth integration). Adds an error describing invalid Auth HTTP methods and a guard against enrolling another device when the server reports a verified factor but does not list it.

## MFA staging and administrator bootstrap

- **MFA stays optional for existing access.** Live `ewp_private.mfa_control.enforcement_enabled` remains `false` and no administrator is assigned. We deliberately did **not** modify production SQL, user accounts, factors, authorizations or records.
- Before assigning the first administrator, independently confirm exact EWP Portal login account UUID/email and perform an actual authenticated Google Authenticator scan + six-digit challenge/verify. The login identity in previous context is **not yet independently confirmed**; do not assign admin rights from a guessed identity.
- The first administrator cannot approve themselves in the ordinary UI. An **unfilled, guarded initial-bootstrap SQL template** is included as `docs/V1_41_ADMIN_BOOTSTRAP_TEMPLATE.sql.template`. It must be completed and executed only by an authorized Supabase project owner *after* out-of-band identity confirmation and a single verified TOTP device. The template aborts if placeholders are not replaced, if an administrator already exists, if account identifiers do not match, or if the expected verified factor count is not exactly one. **Do not deploy/bootstrap automatically.**
- After approval, the user should sign in and verify `aal2` and access to Settings → 2FA Management before approving other employees. Recovery requires an administrator-mediated factor reset. Do not enable mandatory MFA until all RLS/Storage/Edge Function routes and legacy workspaces enforce the intended policy; the current staging frontend alone does NOT provide an enterprise-wide security boundary.

## Deployment and verification

1. Back up the GitHub Pages repository. Replace with the COMPLETE V1.41 WEB ZIP, including `.nojekyll`. Commit/push, hard-refresh, confirm `V1.41 WEB · Developed by Samuel Chung` on all eleven HTML pages.
2. Log in with an existing authorized user, open `Set up / Verify 2FA` and `Start authenticator setup`. Expect a QR code, not HTTP 405. Scan with Google Authenticator on your phone and enter the six-digit code. **Never share a QR image or TOTP code in chat.**
3. Confirm the resulting message is `Waiting for administrator identity approval`, the new factor is verified in Supabase Authentication, and the user can still use the portal during the staging period.
4. Confirm identity and bootstrap the first administrator using the secured procedure above, then approve a second test user; do not enable enforcement. Revalidate other workspaces, light/dark themes and the PDF Checker.
5. If the live challenge fails, collect the browser Network *path/method/status* (redact Authorization headers, passwords, QR codes, tokens) and Supabase Auth logs. This release's offline browser mock is NOT proof of end-to-end live Supabase authentication.

## Scope / preservation

Only `mfa-client.mjs`, `portal-auth.mjs`, MFA import cache in `shared-settings.mjs`, Google Authenticator label in Portal UI, and V1.41 version/cache credits on 11 HTML pages changed. Historical SQL and protected backend/Edge/Resend/Auth source remain unchanged. EWP Connect iOS untouched. No new Supabase migration required for this API fix. Source ZIP includes updated handoffs, tests and unfilled bootstrap template.

**Do not recode again without explicit authorization.**

---

# EWP Management Portal — V1.40 WEB: Whole-floor, unnumbered PDF Checker

# V1.40 WEB — Whole-Floor (No Unit Number) PDF Checker

**Release:** November 5, 2026. **Baseline:** verified complete V1.39 ZIP. **Next:** V1.41 WEB. Developed by Samuel Chung.

## Requested correction

- The Javelin `Layout Material List Report` may have only `Level: Second Floor`, `Products`, and `Blocking` headings, with **no unit numbers**. In V1.39 all rows inherited `Unspecified section`; the new version uses the recognized floor as the comparison group. `Products`/`Blocking` remain combined at floor scope when Spruce has one floor-wide order.
- Spruce may state only an address and floor in `COMMENT`, e.g. `... - SECOND FLOOR` instead of `UNIT XXX`. Recognize a single floor heading and normalize ordinal variants (`SECOND FLOOR`, `2nd Floor`) and `Level 2` / `L2 EAST` for matching.
- Fix the `Ordered` LF column reader for comma-formatted four-digit quantities. A value such as `1,676` begins left of the previous x=320 threshold. Capture numeric tokens in the true right-aligned Ordered column, including adjacent split tokens; exclude Ordered tokens from the description. This change also supports other four-digit order quantities.
- Where one report has exactly one floor and the other has a single unlabeled section, match to that floor for comparison only. Never infer numeric unit labels or merge multiple distinct sections.
- Preserve the existing numeric unit, Framing 209/210/211, rim/blocking, material code/grade, Net Qty, cut-length, MFA staging, other tools and backend logic.

## Independent original-document verification (read-only, local)

Two source PDFs were supplied for a **Second Floor** project with no numbered units. Actual parser logic was replayed on PyMuPDF positional text (not live browser PDF.js).

| Material group | Javelin LF | Spruce LF | Local result |
|---|---:|---:|---|
| TJI 230, 11⅞″ | 1,676 | 1,676 | MATCH |
| TJI 560, 11⅞″ | 1,551 | 1,551 | MATCH |
| LSL 1.55E, 1¾″ × 11⅞″ (products + blocking) | 677 | 677 | MATCH |
| PSL 2.2E, 5¼″ × 9½″ | 18 (2 × 9′) | 0 | MISMATCH, missing in Spruce |
| PSL 1.8E, 5¼″ × 7″ | 20 (2 × 10′) | 0 | MISMATCH, missing in Spruce |

**Overall local results:** 39 Javelin material rows, 13 Spruce material lines, 14 product groups: **12 MATCH / 2 MISMATCH / 0 REVIEW**, with all groups under `Second Floor`. The two missing PSL products must be independently checked against actual order requirements before purchasing decisions; the tool does not change the PDF originals.

**Limit:** Source PDFs' text was extracted with PyMuPDF and their geometry replayed in an offline Chromium mock PDF.js reader. Actual hosted PDF.js CDN with original PDFs, Supabase, authentication, Resend, and device browser were not tested.

## Scope/safety

All 11 HTML pages include `V1.40 WEB · Developed by Samuel Chung` and updated cache references. Only PDF Checker logic/application import, HTML version tokens, documentation, and regression tests changed. Existing SQL (16 files) and protected Supabase/Auth/RLS/Edge Functions/MFA staging are byte-for-byte preserved; **no SQL migration or production project access for V1.40**. EWP Connect iOS untouched. MFA enforcement remains OFF; initial admin account confirmation/approval is pending.

## Deploy and test

1. Extract the **full** V1.40 ZIP to your GitHub Pages repo root, preserve `.nojekyll`, then commit/push. Hard-refresh the site.
2. Confirm `V1.40 WEB · Developed by Samuel Chung` appears in the footer on all pages.
3. In EWP Tools → Javelin vs Spruce PDF Checker, drop both supplied original PDFs. Confirm one **Second Floor** comparison, **12 matches**, **2 mismatches**, **0 reviews**, and the exact TJI 230/TJI 560 quantities above.
4. Confirm the two 5¼″ PSL products remain highlighted as missing. Separately regression-check the previous `109` versus `Framing 209` original PDF pair.
5. Do not commit original customer PDFs into the public repository. No SQL/Edge Function/Resend redeployment needed.

## Tests

New self-contained `tests/v1_40_checker_no_unit_regression.mjs`; copy-forward regressions `tests/v1_40_checker_section_regression.mjs` and `tests/v1_40_prior_checker_regression.mjs`; `tests/browser_checker_v1_40.py` supports a synthetic offline browser case and optional externally provided positioned-text replay. Existing beams/snow/consolidator/parser/MFA UI regressions preserved. Release verifier `tests/v1_40_release_verify.py`. See `tests/V1_40_TEST_RESULTS.md`.

**Do not recode again without an explicit user request.**

---

# EWP Management Portal — V1.39 WEB: Framing 209 section and Microllam LVL matching

**Release:** November 5, 2026. **Baseline:** complete V1.38 WEB ZIP. **Next:** V1.40 WEB. The PDF Checker now recognizes Javelin `framing 209 (110-114)` as section **209**, not inherited **109**; Spruce `FRAMING 209 (UNIT 110-114)` uses the leading 209 instead of parenthetical 110. Applies identically to framing 210/211, while existing bare numeric headings remain separate. `LVL512` sales lines and `Microllam LVL 2.0E` now normalize across PDFs. Multi-ply rows with exact matched Net Qty/cuts no longer become reviews solely for having 2 plies.

**Actual source check:** Javelin/Spruce Framing 209 LVL 1¾ × 5½ 2.0E is `1×12', 11×7', 2×6', 11×5', 14×4'` = **212 LF each, MATCH**. Unit 109 remains separate; framing 210/211 stay separate. This was verified using PyMuPDF text positions from the two supplied real PDFs, **not live PDF.js**; other apparent mismatch results may involve unsupported Spruce EA stock or named corridor headings. Original customer PDFs are not bundled.

**Release preserved:** All other modules, login, settings, SQL, Auth/RLS, Edge Functions, Resend, EWP Tools, themes/navigation and EWP Connect iOS. The earlier V1.38 staged MFA backend remains with mandatory enforcement off and no administrator assigned; **no new SQL** or production access for V1.39. Deploy full ZIP to GitHub Pages, push/hard refresh, then test uploaded originals in live browser PDF.js. Details: `EWP_MANAGEMENT_PORTAL_V1_39_NEW_CHAT_HANDOFF.md`, `tests/V1_39_TEST_RESULTS.md` and checker README.

---

# EWP Management Portal — V1.38 WEB: Staged TOTP 2FA and admin approval (NOT ENFORCED)

**Release:** November 4, 2026; **baseline:** complete V1.37 ZIP; **next:** V1.39 WEB. New Portal authenticator QR setup/6-digit verification; administrator-only Settings → 2FA Management with approve/reject/revoke UI, security-checked Supabase RPCs. One additive `v1_38_mfa_staging.sql` migration was executed on the connected Supabase project. **No admin has been assigned and MFA enforcement remains false**. Existing users retain their current access during enrollment, to prevent lockout. A matching account the likely existing login was found but must be explicitly confirmed as the owner before a private bootstrap grants privileges. Do not enable mandatory MFA until all protected data tables, storage policies, legacy SECURITY DEFINER functions and Edge Functions have been audited/guarded, the owner is enrolled/approved and recovery tested. No change to EWP Connect iOS or existing database records. See `EWP_MANAGEMENT_PORTAL_V1_38_NEW_CHAT_HANDOFF.md` and `tests/V1_38_TEST_RESULTS.md` for exact deployment and QA limits.

---

# EWP Management Portal — V1.37 WEB: New EWP Requests simplification

**Release date:** November 4, 2026. **Canonical input:** V1.36 complete WEB ZIP (225 files). **Next:** V1.38 WEB. **Approved changes:** New EWP Requests interface only plus 11 HTML version/cache credits, documentation, and tests. All other app modules, Supabase Auth, existing database tables/RLS, Edge Functions, Resend, themes, navigation, iOS project, and private small-file storage are retained unchanged.

## Changes

1. **Remove Full Takeoff from New EWP Requests Tasks.** The Sales request UI gets its choices from the shared Tracker settings but filters case-insensitive `Full Takeoff` out of this one form. This does **not** delete the global Tracker task, rewrite shared settings, alter project tracking, or modify old submissions; historical Full Takeoff values remain in Submission History. Sales still must select at least one of the other configured tasks, and submission validation checks against the filtered list.
2. **Remove the entire SharePoint File Request option.** The button, project-label copy, confirmation checkbox, messages, yellow panel, client link-fetch query and special Instructions augmentation are removed. The portal no longer reads `public.ewp_sales_file_request`. Old SharePoint confirmation notes already in historical requests remain untouched.
3. **Preserve ordinary Supabase file attachments.** PDF/JPG/PNG optional, 10 MB per file, 30 MB total; private upload and signed-history-download paths unchanged. File label/description simplified without referring to SharePoint. Storage quotas still apply.

## Supabase / deployment instructions

- **No SQL or Edge Function migration required for V1.37.** The earlier V1.36 table `public.ewp_sales_file_request` and its private link were previously created in production; they can remain unused. We made **no production SQL modification** for this release and deliberately did not delete that table/row, revoke access, or change any existing Sales record. The previous `v1_36_sharepoint_file_request.sql` is retained solely as historical migration source: **do not run it for V1.37**.
- Unzip the complete `EWP_Management_Portal_V1_37_WEB_FULL.zip` into the existing GitHub Pages site root. Preserve `.nojekyll`, all workspaces and existing assets. Commit and push; hard refresh cached pages; confirm the `V1.37 WEB · Developed by Samuel Chung` footer/header on all 11 HTML pages.
- Log in and open Sales → New EWP Requests. Verify Tasks offers ATS, Dimensional Takeoff, EWP Layout and EWP Takeoff (when configured), **not** Full Takeoff. The SharePoint panel should be absent. Submit a harmless request to confirm the regular workflow, optional small attachment upload, email notifications and Submission History. Confirm Project Tracking still shows its configured Tasks if appropriate. Do not submit a live test request to production without an operational reason.
- Validate other pages and login in the hosted environment; offline tests cannot establish live GitHub Pages, Supabase Auth, RLS, Storage or Resend operation. No EWP Connect iOS change.

## Tests and limits

`tests/browser_smoke_v1_37.py` covers 4 responsive desktop/tablet/mobile light/dark mocked form flows, task filtering, submission and optional storage upload. `tests/v1_37_{beam,snow}_regression.mjs`, `tests/v1_37_checker_regression.mjs`, `tests/v1_29_smoke.mjs`, `tests/v1_22_smoke.mjs` verify unchanged modules; `tests/v1_37_release_verify.py` validates syntax/imports/credits/backend hashes and diff against V1.36. See `tests/V1_37_TEST_RESULTS.md` for actual outcomes. Existing PDF Checker live browser PDF.js limitation and snow-table audit remain unchanged.

---

# EWP Management Portal — V1.36 WEB: SharePoint File Request Handoff

**Release:** November 3, 2026. **Canonical input:** V1.35 complete WEB source. **Next:** V1.37 WEB. **Approved scope:** New EWP Requests UI, an authenticated-only storage URL configuration table, documentation/tests and 11 HTML version/cache credits. All existing Supabase requests, private attachment handling, Supabase Auth/RLS, Edge Functions, Resend, Tracker/Forecast/Orders/Purchasing/EWP Tools, navigation, themes and EWP Connect iOS source remain unchanged. **Production Supabase was NOT accessed and no live SharePoint upload was performed.**

## Purpose

Company OneDrive/SharePoint File Request is a **separate, no-Graph upload handoff** for large architectural/structural plan files (~200 MB each). It does not upload into Supabase Storage. The existing Sales form still submits `sales_requests` through Supabase and notifies the team through the existing `sales-request-email` Edge Function. Existing small PDF/JPG/PNG Supabase attachments (10 MB each / 30 MB combined) remain optional and unchanged; teams should use SharePoint for large plans.

The user supplied a link of the type `https://griffbuilding-my.sharepoint.com/:f:/g/...`. **Its capability as an upload-only File Request, its sharing settings, and recipient upload permissions were not verified;** test using a non-sensitive sample from a browser where the uploader is not signed into the owner account. Only its URL format was inspected. A SharePoint file-request link is a capability token: putting it into a public GitHub repository, JavaScript bundle, or HTML would expose the upload link to the world. This release therefore **does not embed the URL** anywhere in the public ZIP.

## Deployment order — administrator only, no Microsoft 365 or IT integration needed

1. Back up the Supabase schema/settings, then in the existing Supabase project's **SQL Editor** run included idempotent migration `v1_36_sharepoint_file_request.sql`. It creates only `public.ewp_sales_file_request` with RLS; authenticated employees get **SELECT only** for `id='new_ewp_requests'`. Anonymous access and browser writes are denied. No existing database tables are altered.
2. Run the **separate private file** `EWP_V1_36_PRIVATE_SHAREPOINT_LINK_SETUP.sql` in the same Supabase SQL Editor. It stores the supplied URL as the single configuration row. **This file is purposefully NOT in the ZIP. Never commit it, paste it into public source, or publish the actual link.** If the private file is unavailable, manually insert the link using an administrator-only SQL statement that substitutes the private URL for `<YOUR_PRIVATE_SHAREPOINT_LINK>`:

   ```sql
   INSERT INTO public.ewp_sales_file_request (id, upload_url, updated_at)
   VALUES ('new_ewp_requests', '<YOUR_PRIVATE_SHAREPOINT_LINK>', now())
   ON CONFLICT (id) DO UPDATE SET upload_url=EXCLUDED.upload_url, updated_at=now();
   ```

3. Publish the **entire** `EWP_Management_Portal_V1_36_WEB_FULL.zip` to the GitHub Pages root, keeping `.nojekyll`. Commit/push and hard-refresh. Verify `V1.36 WEB · Developed by Samuel Chung` on all 11 pages. No Edge Function/Resend redeployment required. Do not publish the separate private SQL file.
4. Log in as Sales → New EWP Requests. With an authenticated Supabase session, the form fetches the URL over the existing REST endpoint `ewp_sales_file_request` and reveals **Open SharePoint File Request** in a new tab. Use **Copy project label** and prefix plan filenames with `Customer - Project Name/Address`. Upload at SharePoint first, return, optionally tick **I have uploaded plans** (an uploader attestation, not a verified Microsoft receipt), then submit the request. The confirmation is appended to the existing Instructions text, so History and email show it, but the SharePoint file does **not** become an attachment in Supabase.
5. Verify that the upload is visible in the owner's SharePoint folder and file names can be matched manually to `Customer/Project`. Check Supabase storage usage does not increase from SharePoint-only submissions. Existing 10MB/30MB small attachment workflow remains functional.

## Behavior and limitations

- No automatic upload API, Microsoft Graph/Entra integration, webhook, project-file association, SharePoint download link in Submission History, or proof of upload. The built-in file-request page may require users to complete a separate Microsoft flow, governed by Microsoft organization sharing policies. If the link does not permit file requests or requires IT policy changes, the portal cannot override it.
- The external link is **not embedded in JavaScript or checked into public source**. It is retrieved only after Supabase sign-in via `public.ewp_sales_file_request`, whose RLS permits SELECT to authenticated users. Anybody who is authenticated to the EWP portal can access and share the upload token, as intended for Sales. The underlying link is still a bearer token: consider regeneration if it is exposed.
- URL must have HTTPS and a `.sharepoint.com` host with `/:f:/` path. Unsafe URLs are not activated. Missing/broken configuration does **not** block the existing request submission or small attachments. The new table carries its own SELECT-only RLS and does not modify any existing policies.
- Checking the SharePoint confirmation adds the exact text `Plans uploaded to company SharePoint (confirmed by requester; separate from portal attachments).` to existing Instructions. Its total remains within 5,000 characters; if too long the form blocks submission with a clear message. No schema changes to `sales_requests` or email function changes are needed.
- The public WEB archive carries no exact private SharePoint link, no customer PDFs, and no company credentials. The private setup SQL is a *separate download* and must remain private.

## Test boundaries

`tests/browser_smoke_v1_36.py`: offline Chromium with mocked Supabase/Auth/SharePoint configuration, five desktop/tablet/mobile and light/dark cases including valid, missing, failed and malicious link, project label copy, confirmation recorded, and unchanged request submission. This is **not** a live Microsoft upload or production RLS test. Static file/source preflight and established V1.35 PDF/other-workspace regressions run separately; full details: `tests/V1_36_TEST_RESULTS.md`.

---

# EWP Management Portal — V1.35 WEB: Manual Strikeout Exclusions Only

**Release:** November 3, 2026. **Canonical input:** complete V1.34 WEB ZIP. **Next:** V1.36 WEB. **Approved scope:** Javelin/Spruce PDF Checker logic, related UI text and documentation, and V1.35 version/cache credits on all 11 HTML pages. Other workspaces, Supabase authentication/database/RLS, Edge Functions, Resend integration, themes, purchasing, forecast, tracker and EWP Connect iOS are unchanged. No production project accessed; no SQL migration or backend redeployment.

## Why this change

The user deployed V1.34 and still saw a false Unit 201 LSL 1¾ × 9½ mismatch: Javelin TS3 1×11′ was missing from the adjusted results, even though present in the original PDF. Earlier attempts to infer automatic PSL strikeout exclusions using annotation rectangle coordinates did not reliably work with the actual hosted reader. **V1.35 removes the entire automatic strikeout-exclusion path**; annotation rectangles can no longer delete Javelin rows. The comparison starts with every recognized original material row. This is a deliberate change from the V1.33–V1.34 behavior, not a failure to interpret intended strikeouts.

## Current behavior — supersedes historical versions

- Preserve **all recognized original Javelin material rows**, including rows visually struck through. Native PDF StrikeOuts, highlights, underlines and similar decorations are ignored outright: they do **not** alter grades, quantities, row inclusion, warnings or mismatch counts. `pdfAnnotations` keeps only `FreeText` metadata.
- Retain **explicit level-wide FreeText TJI grade instructions**, e.g. `All joists 230, TYP. this level`; those still override the TJI grade for the relevant level only. Unrecognized/conflicting FreeText notes do not silently alter materials.
- Retain **session-only manual Exclude/Restore**, quantity and TJI-grade correction for any Javelin material row in the existing detail panel. Users must consult the original PDF before excluding a crossed-out item; no DB/file edits occur. Manually excluded rows are removed from the next comparison and can be restored.
- Retain precise discrepancy chips: missing cuts red, excess cuts amber, with piece counts and LF. Real stock-replacement/cutting feasibility remains `MANUAL REVIEW` when necessary; ordinary highlights are not reviews. Diagnostic extraction statistics and yellow parser warning panel removed in V1.34 stay hidden from UI and HTML reports.
- Keep PDF upload/order type detection, file replacement, page continuation, dimensional fraction/decimal normalization, no web stiffeners/backer blocks, light/dark themes, navigation and export unchanged.

## Verified supplied L3 East original PDFs (offline cross-engine + controlled browser)

- Unit **201 LSL 1.55E, 1¾ × 9½**: Javelin TS3 `1 × 11′` retained; Spruce `1 × 11′`, **MATCH**. This row is now immune to any neighboring PSL P5 strikeout coordinate confusion.
- Unit **201 PSL 2.2E, 3½ × 9½**: Javelin P5 `2 × 7′`, Spruce none → **MISMATCH**, missing 14 LF, until manually excluded by the user. Excluding this row resolves the PSL mismatch while Unit 201 LSL stays MATCH.
- Unit **200 PSL 2.2E, 3½ × 9½**: Javelin 35 LF (including crossed-out P5 `2 × 7′`), Spruce 21 LF → **MISMATCH** missing 14 LF until manual exclusion.
- Genuine Rim/Blockings LSL 1¼ × 9½: 809 LF expected vs 576 LF ordered, **233 LF short**, MISMATCH. Rim stock-substitution manual feasibility review persists.
- The six originally crossed-out PSL P5 rows are **all included** until the user excludes them individually. The controlled fixture L3 comparison changes from prior automatic-strikeout count `30 MATCH, 1 MISMATCH, 1 REVIEW` to **27 MATCH, 7 MISMATCH, 1 REVIEW**. The annotated L4 fixture keeps FreeText TJI 230 but exposes six PSL P6 differences: **21 MATCH, 6 MISMATCH, 1 REVIEW**.

## Verification and limitations

- `node tests/v1_35_smoke.mjs`: **54 assertions PASSED** across original row inclusion, no automatic annotation exclusions, grade notes, exact LSL/PSL results, session corrections, and unchanged stock logic.
- `python tests/browser_smoke_v1_35.py`: **four responsive Chromium scenarios PASSED** (1320 light/dark, 768 light, 390 dark), using application/logic JS and **mock PDF.js**. Includes Unit 201 matched LSL and manual exclusion of adjacent PSL without affecting LSL.
- Independent verification using original uploaded PDF pair's selectable-text geometry through **PyMuPDF** (not PDF.js): 81 Javelin rows, Unit 201 TS3 1×11′ present, 0 excluded, same expected mismatch count. Also replayed original text geometry through the real app UI in four Chromium viewports using a controlled reader; all passed. Neither real customer PDF nor the private replay source is included in the release archive.
- Steel Beam 29 assertions, Snow Load 40, Multi-PDF Consolidation 32, historical connector parser 23, source preflight, ZIP CRC, 11 page credits, 14 retained SQL and protected backend hash preservation. Full report `tests/V1_35_TEST_RESULTS.md`.
- **Not validated:** actual live `pdfjs-dist@6.3.289` CDN processing in hosted GitHub Pages, production Supabase authentication/RLS/Resend/Edge Functions, or native printing. The runtime here cannot load the external PDF.js CDN. Offline Python extraction and fake-PDF.js browser tests are not substitutes. No OCR; scans and flattened notes may not be recognized. Verify the original PDFs on the deployed site before using the output for purchasing.

## Deployment

1. Back up the current repository; replace the web repository root with the **complete** `EWP_Management_Portal_V1_35_WEB_FULL.zip` (include hidden `.nojekyll`, keep the existing GitHub Pages configuration). Commit and push.
2. Hard-refresh the deployed site to use new `?v=1.35` HTML, CSS and JS asset stamps; verify `V1.35 WEB · Developed by Samuel Chung` on all pages.
3. Authenticate, open EWP Tools → Javelin vs. Spruce PDF Checker, upload original Javelin and Spruce PDFs **in the browser** (never commit customer PDFs). Confirm Unit 201 LSL `1×11′` MATCH, 201/200 PSL P5 missing-cut mismatches, rim shortage, highlights ignored, no technical yellow panel, manual Exclude/Restore, HTML report and print.
4. Spot-check other workspaces, filters, themes and navigation. No SQL migration, new Supabase permission, Edge Function or Resend deployment is necessary. EWP Connect iOS stays separate.

---

# EWP Management Portal — V1.34 WEB: Correct Annotation Coordinates; Hide Parser Diagnostics

**Release:** November 3, 2026. **Canonical input:** complete V1.33 WEB ZIP. **Next:** V1.35 WEB. **Scope:** Javelin/Spruce PDF Checker only, plus V1.34 version and cache credits on all 11 pages. All other workspaces, Supabase auth/database/RLS, Edge Functions, Resend integration, settings, navigation, themes and EWP Connect iOS untouched. Production Supabase not accessed; no database writes, SQL migration or Edge Function redeployment.

## Fix: Unit 201 LSL falsely missing in hosted V1.33

The user-hosted V1.33 screenshot showed **3 whole-row strikeouts excluded**, Unit 201 1¾ × 9½ 1.55E LSL TS3 `1×11′` missing, and nearby PSL P5 `2×7′` incorrectly retained. Earlier offline fixtures had passed because they presented PDF annotations already in the intended top-left text coordinate frame and **did not test both raw-PDF and converted rectangle orientations**. Comparing the actual PDF's six raw `/Rect` values with original material-row positions reproduced the pattern: using the incorrect vertical orientation can exclude TS3 instead of P5 and leave annotation diagnostics on pages 1 and 3.

**V1.34 change:** `pdfAnnotations` preserves both the viewport-converted rectangle and the raw rectangle as alternate coordinate candidates. `orientStrikeouts` scores unique, substantial 2D row intersections for both coordinate frames across the **whole Javelin document**. Only the better-supported global orientation is used for automatic full-row strikeouts. If the orientations tie, an annotation can exclude a row only when BOTH coordinate frames uniquely identify the **same** row; otherwise no row is excluded. Existing baseline/font-height handling, FreeText level-wide grade instructions, conservative partial-strikeout handling, and session corrections are retained. Ordinary highlights still have no effect whatsoever. This reduces the risk of deleting a neighboring LSL row if PDF.js coordinates are delivered in an unexpected frame.

## Simplified results display

Removed the Javelin/Spruce extracted-line statistics paragraph and the yellow parser/strikeout warnings panel below the results summary, and omitted those parser diagnostics from downloadable HTML reports. Internal parser warnings remain available for QA/debugging but are no longer counted as user-facing `MANUAL REVIEW` statuses. Material comparison cards still show actual mismatches (red missing, amber extra cuts); true stock/cutting feasibility cases retain `MANUAL REVIEW`. Fatal upload/reader errors still appear in the upload status. Users can still open source PDFs and inspect/restore individual rows.

## Expected original L3 PDF pair outcomes

- Six crossed-out PSL **P5** rows excluded, no adjacent LSL row excluded.
- Unit 201 LSL 1.55E 1¾ × 9½ `TS3` Javelin `1 × 11′` vs Spruce `1 × 11′` → **MATCH**.
- Unit 201 PSL crossed-out `P5` `2 × 7′` correctly excluded. Unit 200 PSL crossed-out `P5` `2 × 7′` excluded, adjusted Javelin 21 LF equals Spruce 21 LF → **MATCH**.
- Genuine Rim/Blockings LSL 1¼ × 9½: **809 LF expected vs 576 LF ordered**, definite **233 LF shortage** → MISMATCH; excess stock/cut substitution remains manual review.
- Source pair offline total: **30 MATCH, 1 MISMATCH, 1 REVIEW**. Earlier L4 annotated fixture: **24 MATCH, 0 MISMATCH, 1 REVIEW** with explicit TJI 230 note and six PSL P6 strikeouts.

## Verification scope and limits

- `node tests/v1_34_smoke.mjs`: **70 assertions**, including both coordinate frames for the L3 six-strikeout fixture, protecting TS3, exact Unit 201 match, L4 grade note, cut differences, no warning UI, and conservative ambiguous ties.
- `python tests/browser_smoke_v1_34.py`: four responsive Chromium cases (1320px light/dark, 768px light, 390px dark), real application/logic JS with **fake PDF.js**, where the L3 Javelin annotation coordinates are deliberately inverted by the fixture adapter; parser recognizes the correct global orientation, shows proper match/shortage, and exports HTML without the diagnostics panel.
- Independent raw geometry orientation check using the **original uploaded** 3-page Javelin and 5-page Spruce PDFs through PyMuPDF/pypdf: six intended PSL P5 exclusions with either candidate orientation; no neighboring TS3 exclusion. Original customer PDFs are **not shipped**.
- Steel Beam 29 assertions, Snow Load 40, Consolidator 32, historical Material Parser 23; complete ZIP CRC, 11 page credits, all JS syntax and references and protected backend/SQL hashes verified. See `tests/V1_34_TEST_RESULTS.md`.

**Important:** This verifies the coordinate-orientation **failure and fix** with actual PDF raw rectangles and controlled fixtures. It does **NOT** establish that the deployed browser's live PDF.js currently returns either specific orientation. Real PDF.js CDN/in-browser file parsing, hosted GitHub Pages, production Auth/RLS, live edge email and print-dialog flows remain untested. Confirm hosted Unit 201 TS3, all six P5 exclusions, summary outputs and warnings removal with the actual PDFs after deploying. Flattened annotations and scanned pages remain unsupported; human review required before ordering.

## Deploy

Back up the deployed GitHub Pages repository. Replace repository contents using the **complete V1.34 WEB ZIP**, preserving repository configuration, `.nojekyll`, SQL history and Supabase source. Commit/push; hard-refresh to load `?v=1.34`. Authenticate and open EWP Tools → Javelin vs. Spruce PDF Checker. Upload actual original Javelin/Spruce files in the hosted browser (do **not** commit PDFs to the public site), verify 6 PSL P5 exclusions, Unit 201 `TS3` LSL match, Unit 200 PSL match, one rim shortage + one stock review, no parser statistics/yellow diagnostic section, highlight ignored, row restoration and HTML/print export. Spot-check other workspaces and themes read-only. **No SQL or Edge Function deployment required.**

---

# EWP Management Portal — V1.33 WEB: Geometry-Safe Strikeouts, Grade Notes Restored, Highlights Ignored

**Canonical input:** `EWP_Management_Portal_V1_32_WEB_FULL.zip` (188 files). **Release:** V1.33 WEB, November 3, 2026. **Next:** V1.34 WEB. **Scope:** PDF Checker only, with all 11 pages updated for V1.33 version/cache credits. No production Supabase access, no DB/SQL/RLS/Auth/Edge Function/Resend changes, and no EWP Connect iOS changes.

## Approved V1.33 behavior — supersedes V1.32 ONLY for annotation handling

- **Restore meaningful Javelin annotations:** A structured, explicit FreeText instruction matching `All joists 230, TYP. this level` changes TJI grade for that Javelin level (only); conflicting/unknown notes require manual review. A clearly aligned full-row `StrikeOut` removes the target material row from the expected count; the user can restore/exclude/adjust rows in the existing session-only correction panel. Partial strikeouts cannot remove whole material rows; grade-only strikes are retained when supported by an explicit level note.
- **Safe strikeout association:** Use actual two-dimensional geometry of Javelin material text rows and annotation rectangles, with distinct coordinates for PDF.js text-height/baseline versus older top-anchored fixtures. Require substantial vertical/horizontal overlap of exactly ONE material row. If no row is confidently identified or multiple rows overlap, **exclude none** and flag the uncertain *strikeout*, never an adjacent material. This protects Unit 201 LSL `TS3` when PSL `P5` directly above it is crossed out.
- **Ignore ordinary highlights completely:** They are not interpreted as instructions, do not mark material rows, do not change grades/quantities, and do **not** create `MARKED PDF AREA` tags, manual reviews or warnings. The previous V1.32 marked-area UI and annotation-only review workflow have been removed. Review items remain for real stock/cut feasibility uncertainties, unreadable rows and ambiguous meaningful notes/strikeouts—not ordinary highlights.
- **Keep exact cut discrepancy highlighting:** Each missing cut appears in red, extra in amber, with quantity × length/LF summary. Matching cuts stay neutral. HTML report and browser print support the same real mismatch evidence.
- **Keep all other V1.32 capabilities:** unified two-PDF auto-classification and deduplication, page continuations, decimal/fraction dimension recognition, rim/stock conservative LF rules, web stiffener/backer block exclusion, local corrections, source PDF links, exports, filters, auth/navigation/light/dark themes.

## Expected results for the uploaded original L3 East Javelin + Spruce pair

- **Unit 200 PSL 2.2E 3½ × 9½:** Javelin `P5` **2 × 7′ (14 LF)** is **crossed out** and excluded. Adjusted Javelin = `1 × 10′ + 1 × 6′ + 1 × 5′` (**21 LF**), Spruce = **21 LF**, **MATCH**. If user restores that row, the resulting shortfall is correctly shown as `Missing 2 × 7′ (14 LF)`.
- **Unit 201 LSL 1.55E 1¾ × 9½:** Valid Javelin `TS3` **1 × 11′** is **not** struck out by its neighboring `P5`. Spruce = **1 × 11′**, **MATCH**. Its ordinary highlight is ignored.
- **Real discrepancies remain:** Rim/Blockings 1¼ × 9½ LSL **809 LF expected vs 576 LF stock** = definite **233 LF** shortfall (MISMATCH); Rim 1¾ × 9½ LSL 66 LF of Javelin finished cuts vs 306 LF ordered remains manual stock/cut feasibility review, not an automatic approved match. Offline geometrical fixture output: **30 MATCH, 1 MISMATCH, 1 REVIEW**, with 6 PSL P5 rows confidently excluded.
- **Older L4 East annotated fixture:** Explicit TJI 230 note applied; six confidently crossed-out PSL P6 rows excluded; **24 MATCH, 0 MISMATCH, 1 REVIEW**.

## Validation limits and QA

`node tests/v1_33_smoke.mjs` **46 assertions passed**; `python tests/browser_smoke_v1_33.py` **four controlled Chromium scenarios passed**; Steel **29**, Snow **40**, multi-PDF Consolidator **32**, prior connector parser **23**. Also verify ZIP integrity, all 11 page credits, source imports/paths, and protected SQL/backend hashes. Independent inspection of the original 3-page Javelin and 5-page Spruce PDFs used PyMuPDF text spans/height + annotation rectangles and reproduced both unit matches and the six precise PSL exclusions. **This is NOT an actual browser PDF.js extraction test.** Offline Chromium uses simulated PDF.js fixture data. Production PDF.js CDN loading, actual PDF.js token/annotation geometry, live GitHub Pages/Supabase, print dialog and customer workflows must be checked after deployment. See `tests/V1_33_TEST_RESULTS.md`.

## Deployment

Back up GitHub Pages repository. Extract the **entire V1.33 WEB ZIP** into the repository root (preserve `.nojekyll`, existing SQL history and `supabase/`), commit/push, hard-refresh versioned `?v=1.33` assets and sign in. In a **real browser with real PDF.js**, upload both original L3 documents and verify Unit 200 and Unit 201 MATCH after intentional strikeout processing; inspect 6 excluded P5 rows, rim shortage, stock review, search/filters, manual restore, HTML export and print output. Separately try an unstruck shortage and the annotated L4 pair to confirm TJI 230 and 6 P6 exclusions, with all highlights ignored. Spot-check other pages/themes/auth in read-only mode. **No migration/Edge Function redeploy required.** Do not upload original customer PDFs to the public repository.

---

# EWP Management Portal — V1.32 WEB: Base PDF Only + Markup Review + Cut Differences

**Canonical input:** `EWP_Management_Portal_V1_31_WEB_FULL(1).zip` (178 files). **Release:** V1.32 WEB, November 3, 2026. **Next:** V1.33 WEB. **WEB ONLY.** No production Supabase access or data changes. EWP Connect iOS untouched.

## Approved V1.32 changes — PDF Checker only

- **Original/base PDF is the only material authority.** PDF.js `getTextContent` supplies material text. Annotation text/FreeText, strikeouts, highlighters, overlays, notes, ink and other PDF markups are **not** material commands: they never replace TJI grades, change dimensions, alter quantities, or automatically include/exclude rows. V1.30/V1.31 behavior that applied level-wide TJI FreeText instructions or deleted full-row strikeouts is expressly retired. Original marked rows are kept. User may use existing **session-only** correction panel after visually checking the source PDF.
- **Markups become review-only location metadata.** The reader requests annotations only to extract type + bounding rectangle + page. No annotation contents/FreeText message is read or used as material data. Overlapping base rows display an amber **MARKED PDF AREA** tag, their mark type, page and plot ID, and a link to open that page. Base-content matches that overlap markups are **MANUAL REVIEW**, not a silently approved MATCH; mismatches retain MISMATCH with a separate markup warning. Unassignable marks cause page-level review warnings. Annotation metadata read failures do not prevent base-text extraction but explicitly warn the user. Both Javelin and Spruce are supported. PDF.js numeric annotation types are normalized as well as named types.
- **Exact difference highlighting across all non-stock cut lists.** For each product/section, per-length expected and ordered quantities are shown, with missing cuts in red and extra cuts in amber; a concise `Missing 2 × 7′ (14 LF)` summary appears above the comparison. Stock substitutions still use conservative LF logic and are not falsely checked as exact pieces. HTML export includes difference summaries and markup review notes; browser Print/Save PDF retains the highlighted on-screen output.
- **Supplied pair checked locally:** For Unit 200 3½ × 9½ PSL 2.2E, Javelin 35 LF vs Spruce 21 LF, specifically **2 × 7′ (14 LF) missing**. For Unit 201 1¾ × 9½ LSL 1.55E, original Javelin plot TS3 **1 × 11′** is retained and compares with Spruce **1 × 11′**; the Javelin-highlighted row is **MANUAL REVIEW**, not false extra order/mismatch. A neighboring P5 strikeout does not remove TS3.
- **Existing functionality retained:** two-PDF unified upload, classifier, queues, Remove/replacement, deduplication, all material types, exact cut comparisons, rim/stock logic, excluding all web stiffeners and backer blocks, session-only overrides, filters, exports, PDF links, light/dark, nav/auth/Supabase and all other EWP Tools.

## Important semantic change

Historical V1.31 comparison totals **will differ on marked PDFs**, because crossed-out base rows are now included and original TJI grades remain unchanged. The owner specifically chose this behavior rather than trusting annotations to revise material lists. Marked areas must be visually checked and any necessary adjustment made using the existing local corrections. Large highlight annotations can mark many rows for manual review; these are intentionally not certified matches.

## Validation and limitations

- See `tests/V1_32_TEST_RESULTS.md` and `tests/v1_32_smoke.mjs`, `tests/browser_smoke_v1_32.py` for controlled fixture-based regression and UI evidence.
- Original supplied 3-page Javelin + 5-page Spruce PDFs were additionally evaluated locally using **PyMuPDF geometric extraction** to check Unit 200/201 source rows and annotation positions. That is **not** a real PDF.js verification; the browser harness still uses a fake PDF.js reader. Post-deployment live PDF.js testing with original files remains required. **Do not claim live PDF.js verified.**
- PDF annotations flattened into native page content or drawn in scanned/image-based PDFs cannot reliably be distinguished from the base PDF. No OCR/AI. User must inspect visibly marked/ambiguous areas and paper/PDF revisions. Gross LF sufficiency is not cutting feasibility. BCBC Snow Load Calculator 2024 table row audit remains incomplete.
- V1.31 fixture suites that specifically assert **automatic strikeout exclusion and automatic grade overrides** are historical tests and intentionally superseded by V1.32's new base-only regression. Other utilities have matching V1.32 adaptation of their regression expectations (version stamps only).

## Deploy

Back up deployed GitHub Pages site; extract the **complete V1.32 ZIP** at repository root (preserve `.nojekyll`, `supabase/`, SQL history and all assets), commit/push, hard-refresh all pages. Open EWP Tools → Javelin vs. Spruce PDF Checker. Upload **both real PDFs in a real browser**; confirm Unit 200 discrepancy highlighting, Unit 201 11′ LSL on both sides flagged for marked-area review, and note that P5 remains a base row even if struck out. Check exports, mobile/light/dark, filtering and other workspaces and existing Supabase read-only session.

**No SQL migration, Supabase change, Resend/Edge Function redeployment, or iOS update is required.** No production resources were accessed or modified during this release.

---

# EWP Management Portal — V1.31 WEB: Unified PDF Checker Upload + Dimension/Stock Fixes

**Canonical input:** `EWP_Management_Portal_V1_30_WEB_FULL.zip` (167 files). **Release candidate:** V1.31 WEB, November 3, 2026. **Next:** V1.32 WEB. **WEB only.** No production Supabase, SQL/RLS, Auth, Resend, Edge Function, Purchasing/Inventory, Sales, Tracking, Forecast, or EWP Connect iOS modifications.

## Approved V1.31 changes (Javelin vs. Spruce PDF Checker only)

- **One drop zone:** Choose or drag **two PDFs together** (maximum two per batch) or one at a time. Automatically classify documents using PDF content fingerprints (`Layout Material List Report` + `Plot ID` / `Net Qty` for Javelin; Spruce's customer-copy order headings, Ordered / UM etc.). No filename-dependent classification. Show each assigned role/file with **Remove**. Subsequent PDFs can fill an empty role or explicitly replace one with confirmation. Unknown classifications wait for a manual Javelin/Spruce choice; unsupported material layouts fail visibly instead of being silently compared. Identical-byte PDFs are skipped using bounded chunk-by-chunk comparison, not filenames/timestamps. Auto-compare once both accepted documents finish reading. Reset clears session, pending files and overrides. All PDF operations remain local to the browser.
- **Dimension normalization:** Correct fractional (`1 3/4`, `1-3/4`, `11 7/8`), decimal (`1.75`, `9.5`, `5.25`, `11.875`), Unicode fractions (`1¾`, `9½`), typographic quote marks and combinations for TJI, LSL and PSL. Before V1.31, `1.75 × 9.5` could incorrectly be parsed as `75 × 9`. Compare normalized numeric width/depth and grades, not unnormalized PDF product text. The supplied standard, Aria Level 4 annotated and Aria Level 3 pairs reconcile on these specifications.
- **Stock vs finished cuts:** Exact non-stock per-unit cutting lists must match length/qty, as before. For **Rim and Blockings**, excess 16′ supply compared with the Javelin finished-cut schedule produces **MANUAL REVIEW REQUIRED**, not an automatic false mismatch. Actual gross stock **shortages always remain MISMATCH**, even when a Javelin entry has Plies > 1; the unmultiplied `Net Qty × cut length` provides a conservative minimum. Stock length sufficiency alone is never certified as feasible: cutting patterns, kerf and waste remain review items.
- **Existing rules preserved:** Apply explicit level-wide joist-grade FreeText overrides and full-row P6 strikeouts, do not remove grade-only struck joists; highlighting alone does not alter records. Backer blocks and web stiffeners always excluded. Spruce Order `Ordered` field, wrapped descriptions and page continuations preserved. Export HTML, print-to-PDF, section/product evidence, source PDFs, correction panel, theme and Portal navigation preserved. Other EWP Tools untouched except global V1.31 version/cache credits.

## Sample pair results — positioned-text PDF fixtures, not live PDF.js

| Pair | Confirmed MATCH groups | MISMATCH | MANUAL REVIEW | Key observation |
| --- | ---: | ---: | ---: | --- |
| TC25280 L3D1 / 2610-C09329 | 16 | 1 | 0 | Rim: 353 LF minimum needed, 352 LF stock ordered (1 LF short) |
| TC26203 Aria L4 East / 2610-C08021 | 24 | 0 | 1 | 6 P6 strikeouts / 10 pieces excluded; level-wide TJI 230 override; rim substitution needs review |
| TC26203 Aria L3 East / 2610-C03464 | 30 | 1 | 1 | Rim 1¼ × 9½ LSL minimum 809 LF vs. 576 LF stock (**233 LF shortage**); rim 1¾ × 9½ LSL 66 LF cuts vs 306 LF ordered (**240 LF surplus/stock review**); unit LSL entries match |

The 233 LF shortfall uses the Javelin `Net Qty` conservatively and does not account for any additional material required by multi-ply interpretation or waste. Verify exact delivery scope when reviewing an order. The 1¾ LSL stock allowance is a *review*, not certified correct.

## Files changed

- `ewp-tools/javelin-spruce-checker/index.html`: single multi-PDF drop zone, two identified roles with Remove; results and corrections retained.
- `ewp-tools/javelin-spruce-checker/app.mjs`: content-based auto-detection, serial processing, add/remove/replace workflow, manual type assignment on uncertain PDFs, duplicate-byte check and cancellation protection.
- `ewp-tools/javelin-spruce-checker/logic.mjs`: reliable dimensions, content-type classification and conservative Rim/Blocking comparison.
- `ewp-tools/javelin-spruce-checker/checker.css`: responsive unified uploader and file-row styles.
- All 11 HTML pages: `V1.31 WEB · Developed by Samuel Chung` and `?v=1.31`. Checker internal `logic.mjs` import updated to `?v=1.31`.
- Tool and root docs; `tests/v1_31_*` regression/UI tests and `tests/V1_31_TEST_RESULTS.md`.
- `tests/v1_30_pdf_fixtures.json` and `tests/v1_31_new_pdf_fixtures.json` contain only reduced positioned-text engineering fixture data, with customer details / prices removed before distribution; **the original uploaded PDFs are not bundled**.

## Verification boundary

- Run `node tests/v1_31_smoke.mjs`, `node tests/v1_31_prior_checker_regression.mjs`, `node tests/v1_31_beam_regression.mjs`, `node tests/v1_31_snow_regression.mjs`, `node tests/v1_29_smoke.mjs`, `node tests/v1_22_smoke.mjs`, and `python tests/browser_smoke_v1_31.py`. See `tests/V1_31_TEST_RESULTS.md` for complete static/CRC/path tests.
- Offline Chromium uses the **actual V1.31 UI and comparison JS**, but replaces PDF.js with a controlled reader of positioned-text fixtures derived from the six sample documents. Not equivalent to testing the live PDF.js CDN, browser PDF rendering or every possible annotation. **Post-deployment:** manually upload each actual Javelin/Spruce pair into the new single box, test duplicate/removal/replacement, confirm annot and LF results against originals, and verify HTML/print export, Supabase session and unchanged workspace behavior.
- No new migration or Edge Function deployment. Deploy **entire ZIP** to GitHub Pages repository root (`/ewp/` after rename); preserve `.nojekyll` and existing Supabase configuration, commit/push and hard-refresh.
- **Pre-existing limitation:** BCBC Snow Load Calculator starter city table still lacks full BCBC 2024 row-by-row audit; do not present it as fully verified engineering data.

---

# EWP Management Portal — V1.30 WEB: Javelin vs. Spruce PDF Checker

**Canonical input:** `EWP_Management_Portal_V1_29_WEB_FULL.zip` (152 files); **release:** V1.30 WEB, November 2, 2026; next development version V1.31 WEB. **WEB only.** No modifications to production Supabase, RLS, auth, DB records, Edge Functions, Resend, Purchasing, or EWP Connect iOS.

## New V1.30 EWP Tools utility

- Fourth EWP Tools card, `ewp-tools/javelin-spruce-checker/`; browser-only, no new external AI dependencies. Upload Javelin PDF and corresponding Spruce sales-order PDF, then compare automatically.
- Deterministic comparison by level/unit, product grade, dimensions, cut lengths, quantity and LF, distinguishing stock-piece substitutions from exact cutting breakdowns. Reject confirmed stock shortages; sufficient LF with different stock lengths remains **manual review**, not an automatic match. Spruce `Ordered` column is used, commercial charges ignored.
- Structured PDF FreeText, StrikeOut, Highlight: clear level-wide joist grade note overrides Javelin TJI grades only at its level; full-row PSL P6 strikeouts remove rows, partial grade strikes do not delete joists. Highlight alone never alters materials. Ambiguous marks create review warnings. Original material records and page references retained.
- **Backer blocks and web stiffeners are both excluded entirely.** Do not compare or flag their omission.
- Read-only evidence dashboard: three classifications MATCH / MISMATCH / MANUAL REVIEW REQUIRED, unit/product evidence with page references, source PDF links, issue filtering/search, downloadable HTML report and browser Print/Save PDF. Session-only manual correction of Javelin quantities/grade/row inclusion (no source file edits or DB writes).
- Test fixtures from all four supplied PDFs: standard pair 16 matches + definite **353 vs 352 LF rim shortage**; annotated Aria pair 24 matches, 0 definite mismatches, 1 unresolved rim stock conversion review; six crossed PSL P6 rows (10 pieces) omitted; all TJI on Level 4 treated as TJI 230.

## Files added / modified

- New `ewp-tools/javelin-spruce-checker/{index.html,app.mjs,logic.mjs,checker.css,README.md}`.
- `ewp-tools/index.html` adds fourth card. Existing three tools unmodified except page version/cache credits.
- All 11 HTML pages updated to `V1.30 WEB · Developed by Samuel Chung` with `?v=1.30` cache stamps, including main Portal and subtools.
- New `tests/v1_30_pdf_fixtures.json`, `tests/generate_v130_fixture.py`, `tests/v1_30_smoke.mjs`, `tests/browser_smoke_v1_30.py`, `tests/V1_30_TEST_RESULTS.md`, V1.30 adapted regression tests; updated root/tool documentation.

## Deployment and limitations

- Deploy complete ZIP to the GitHub Pages repository root; hard-refresh; no SQL migrations, Edge Function deployments or native app build changes.
- Verify both source pairs with **real browser PDF.js** and annotations after deployment. The offline test substitutes PDF.js with a controlled fixture reader; it does **not** validate live CDN or all native PDF viewers. No OCR/AI: flattened and handwritten annotations cannot be guaranteed; reviews remain unresolved rather than silently approved.
- Maintain pre-existing caveat: Snow Load Calculator starter city data still require full BCBC 2024 row audit.

---

# EWP Management Portal — V1.29 WEB: Multi-PDF live material consolidation

**Canonical input:** complete `EWP_Management_Portal_V1_28_WEB_FULL.zip` (142 files). **Release:** `EWP_Management_Portal_V1_29_WEB_FULL.zip` (October 30, 2026). **Next:** V1.30 WEB. **Scope:** WEB only. EWP Connect iOS untouched.

## Approved V1.29 change

- **EWP Tools → Consolidate Material List** supports choosing **multiple PDFs at once** with the file picker (`multiple`) and dropping one or more PDFs; subsequent browsing/dropping **adds to** the existing list instead of replacing it. Each file retains the existing 200 MB individual size limit. No new limit is imposed on total file count; browser memory/processing time are practical limits.
- **Automatic, incremental processing** replaces the explicit Consolidate button. A serial queue processes each file separately using the same PDF.js source and column-aware `extractPdfPages` → `consolidatePages` pipeline. As each successfully parses, both combined tables, stats, optional per-level view, HTML email copy, Excel TSV and download-PDF content update immediately. Failed documents never overwrite successful results.
- A file list shows **Queued / Processing (page N/M) / Included / Review / Duplicate / Failed**. **Remove** works on each file, including an active file (cancelled at the next cancellable page boundary); **Clear All** cancels active work and resets totals. Successful files retain only their parsed material summaries in browser memory: removing one subtracts its totals **without re-reading** the other PDFs. Failed files may be retried. A **View this PDF's materials** disclosure shows individual connector and length totals and the optional per-level columns.
- **SHA-256 content duplicate check** (browser Web Crypto, available on GitHub Pages HTTPS) prevents adding *identical PDF bytes* twice, even if the filename differs. Duplicates remain visibly excluded until removed. If the reports expose a `PROJECT #:` in their text and a newly added PDF overlaps a framing level already included from that same project (or has the same filename and overlapping levels when project IDs are unavailable), it pauses as **Review before including**; the user may explicitly **Include anyway** or Remove. This is a caution, not a guaranteed detector of all revisions or separate areas. PDFs without parseable project identifiers cannot be matched this way. Overlapping level names among different projects can still be aggregated under the same level heading in combined per-level columns; the separate per-file details retain provenance.
- **All existing connector rules preserved:** PDF actual Qty/Product columns only (nailing / Filler / Web Stiff / `Not Required` excluded), general INVERTED hanger merging, distinct model identity, valid Total Lengths parsing across page breaks, and no manufacturer column. The real 12-page Sherman Road positioned-text fixture still consolidates to **HUC610 = 50 pcs** across L3/L4/L5 when combined. Output HTML/TSV and PDF generator remain browser-side and unchanged in data semantics; generated PDF header credit updated to V1.29.
- Existing EWP Tools navigation, Steel Beam Lookup, Snow Load Calculator, Project Tracking, Forecast/Purchasing/Inventory, Requests, Orders, Sales Project Tracking, settings, themes, auth, RLS, Edge Functions and Resend preserved. **No database queries/writes, migrations, RLS or Edge Function deployment required** for this change. Ten HTML pages use `V1.29 WEB · Developed by Samuel Chung` and `?v=1.29` cache busting. Both GitHub Pages `/ewp/` and older `/EWP-Forecast/` relative routes supported.

## Source changes

- `ewp-tools/consolidate-material-list/app.mjs` — file queue, controls, progress, failure/review/duplicate handling, integrated live aggregate and exports.
- `ewp-tools/consolidate-material-list/multi-file.mjs` — pure combination of successful per-file material data, project-reference detection, overlapping-level warning rules.
- `ewp-tools/consolidate-material-list/parser.mjs` — optional AbortSignal to stop reading a removed PDF; column extraction/calculation unchanged.
- `ewp-tools/consolidate-material-list/index.html` — multi-file picker, file list, automatic-processing UX; old Consolidate button removed.
- `ewp-tools/consolidate-material-list/export-pdf.mjs` — current credit/cache path.
- `ewp-tools/tools.css` — per-file status, responsive list and per-file breakdown.
- New `ewp-tools/consolidate-material-list/README.md`, V1.29 tests, updated root/Tools handoffs, all ten page version credits.

## Verification and deployment

- `tests/v1_29_smoke.mjs`: 32 focused unit/source assertions covering four-file 12-page aggregation, live subtraction, skipped/review entries, project/level collision detection, exact HUC610 and page-break lengths, no `Not Required`, report exports and cancel plumbing.
- `tests/browser_smoke_v1_29.py`: 4 offline Chromium viewports/themes, with the actual UI, parser and aggregator and **stubbed PDF.js** over the positioned-text fixture derived from the supplied Sherman Road PDF. Desktop verifies bulk picker, added drag/drop, exact-duplicate exclusion, overlapping-revision approval, removal, error isolation, per-file details, Clear All, HTML/TSV clipboard with mocked clipboard APIs, and PDF generation logic with a stub jsPDF renderer. Other viewports verify responsive layout and no page errors. **The test does not prove the live PDF.js CDN or browser's native PDF export/clipboard permissions.** Offline insecure-origin browser test uses deterministic digest replacement for `crypto.subtle` while GitHub Pages uses native SHA-256.
- Prior independent tests: `tests/v1_21_smoke.mjs` (31 checks), `tests/v1_22_smoke.mjs` (23 checks), `tests/v1_29_beam_regression.mjs` (29 checks, adapted page version expectations), `tests/v1_29_snow_regression.mjs` (40 checks, adapted version expectations). See `tests/V1_29_TEST_RESULTS.md` for release checks and known limitations.
- **Deployment:** Upload the **entire ZIP** to the existing GitHub Pages repository root (now `/ewp/` if renamed), commit/push and hard-refresh. Confirm 2+ real PDF reports, add third later, remove one, exact duplicates, different revisions, downloaded PDF and Outlook/Excel clipboard. Test all Portal workspaces and auth/purchasing after deployment. **No SQL migration or Supabase production action.**

## Existing limitations and precautions

- Browser has to retrieve PDF.js 6.3.289 from one of the existing CDNs before parsing; offline use requires bundling the library in a future release. Scanned/image-only PDFs lack selectable text and are unsupported. In practice many large PDFs together can exhaust browser memory even though each can be up to 200 MB.
- Suspected revisions are detected using available Project # and overlapping level names, not an authoritative revision/structural-area classifier; users must review cumulative totals before procurement. Identical PDF bytes can be reliably excluded via native SHA-256 on HTTPS; edited/split files need separate review.
- The existing **Snow Load Calculator's 113-city BC dataset** originated from BCBC 2018 and still has not been audited completely row by row against BCBC 2024. This release does not resolve that pre-existing accuracy limitation.
- Static and controlled offline browser tests were performed; **no production GitHub Pages, Supabase login, native Outlook, CDN, or real-browser PDF.js test has been performed**.

---

# EWP Management Portal — V1.28 WEB: Integrated kPa/psf snow-load inputs

**Canonical input:** complete `EWP_Management_Portal_V1_27_WEB_FULL.zip`. **Release:** `EWP_Management_Portal_V1_28_WEB_FULL.zip` (October 28, 2026). **Next:** V1.29 WEB. **WEB only:** EWP Connect iOS unchanged.

## Approved V1.28 change

- EWP Tools → **Snow Load Calculator** now has **four numeric text inputs**: `Ss (kPa)`, `Ss (psf)`, `Sr (kPa)`, `Sr (psf)`. Editing either unit updates its paired unit immediately. The edited quantity is authoritative; rounding the paired display **does not change** the underlying kPa value used by the existing snow formula (`S = Cb × Ss + Sr`, Part 9 minimum unchanged).
- **Custom** mode makes all four inputs editable; **BC Location** mode populates the two kPa fields and calculated psf counterparts from the selected code-listed location, displaying all four as read-only to prevent accidentally modifying published values. Switching back to Custom restores the user-entered load values. Clearing one field clears its counterpart and an incomplete/invalid entry does not produce a result.
- Removed the **Quick Unit Converter** panel, divider, old DOM IDs and standalone module script tag from the Snow Load page. `pressure-converter.mjs` remains as a *dormant historical helper*, not loaded by the HTML, for prior test references. A new pure `load-units.mjs` provides strict load pressure validation and source-precision conversion, with `1 kPa = 20.885434273 psf` imported from the original `calc.mjs`.
- Retained BC location list/search, NRCan API integration, three nearest-reference choices requiring user confirmation, Cb 0.80/0.55/custom, formula, warnings, authentication, settings, light/dark modes and all other workspaces. No database, RLS, Purchasing, Sales, PDF, Steel Beam Lookup or iOS code changed. All **ten HTML pages** display `V1.28 WEB · Developed by Samuel Chung` with `?v=1.28` cache-busting assets.

## Test and deployment

- See `tests/V1_28_TEST_RESULTS.md`: 40 V1.28 assertions, 6 offline Chromium viewport/theme scenarios, 31 V1.21 and 23 V1.22 regressions and 29 prior Steel Beam Lookup assertions; JS/import/asset checks and ZIP CRC. **No live GitHub Pages, NRCan, Supabase or Outlook validation was performed.**
- Deploy the **full source ZIP** to the GitHub Pages repo root (either `/ewp/` or legacy `/EWP-Forecast/`), commit/push, hard refresh. On Snow Load Custom test Ss=2.6 kPa → 54.3 psf, Sr=0.3 kPa → 6.27 psf, result 2.38 kPa at Cb=.8; test psf-to-kPa input, switching modes and real BC location selection. Other workspaces should be smoke-tested after deployment. **No SQL migration or Edge Function redeployment.**
- **Important pre-existing limitation:** The static 113-location Ss/Sr list originated from a BCBC 2018 table and has *not yet been fully checked row by row against BCBC 2024*. The existing on-screen warning remains. Do not treat the current list as a fully verified 2024 engineering dataset.

---

# EWP Management Portal — V1.27 WEB: Compact Steel Beam Lookup

**Canonical baseline:** complete `EWP_Management_Portal_V1_26_WEB_FULL.zip`. **Release:** `EWP_Management_Portal_V1_27_WEB_FULL.zip` (October 27, 2026). **Next:** V1.28 WEB. Scope: WEB only; EWP Connect iOS unchanged.

## Approved V1.27 changes

- Simplified EWP Tools → **Steel Beam Lookup** (`ewp-tools/steel-beam-width/`, URL intentionally unchanged). Removed the large **Actual Beam Dimensions** output panel, its oversized numeric outputs and its designation heading; beam dimensions now appear in the four-column table immediately below the existing four imperial/metric inputs.
- The table is titled **W-Beam Dimensions** and shows only **Imperial designation**, **Metric designation**, **Flange width bf (decimal in)** and **Actual depth d (decimal in)**, in that order. It retains **all 196 original rolled W rows**, complete source dataset, instant prefix filtering, exact bidirectional designation mapping, sortable header buttons, clickable/keyboard-accessible row selection, Clear and invalid/not-found notices. Source metadata, flange/web thickness and section modulus remain untouched in local `w-sections.json`, but are not displayed.
- Relocated the **I-beam cross-section SVG beside the table**, in the same layout row for desktop/tablet wider than 800px; on narrow screens it stacks *above* the horizontally scrollable table to stay readable. Removed the SVG marker arrows and used separate, precisely placed arrow triangles and extension lines for flange width (`bf`) and actual depth (`d`). Text labels update on beam selection and return to just `bf`/`d` on Clear. The illustration is explicitly not to scale.
- Removed visible page-number/source/references and long explanatory notes, including the previous “Matched Varsteel reference, PDF page...” status. Selection status simply identifies the chosen designation; internal source data attribution is retained here in documentation. The lookup is a reference utility, **not** a load/capacity design check.
- All ten HTML pages now display **`V1.27 WEB · Developed by Samuel Chung`**; entrypoint cache-bust queries updated to `?v=1.27`. No change to other workspaces, shared authentication/data, RLS, purchase/inventory records, PDF parsing/export, snow loads, Sales pages, Resend/Edge Functions or iOS. No SQL migration required.

## Testing and deployment

- `tests/v1_27_smoke.mjs` confirms 196 original entries, two-way lookups, W12×14 (3.97/11.91), W12×50 (8.08/12.19), four fields, four column table, removed notes/panel, diagram composition, live filtering, sortable headers, all page credits and local assets.
- `tests/browser_smoke_v1_27.py` uses in-memory HTML, actual CSS + JS + local 196-row JSON under headless Chromium at 1400, 900 and 390px, light/dark; verifies side-by-side/stacking, no text-arrow overlap, no page overflow, both designation directions, row click, sorting, Clear and empty state. Screenshots are bundled in `tests/steel_beam_lookup_v1_27_*.png`. This test **does not exercise live HTTP fetching, GitHub Pages deployment, Supabase authentication, or production data**.
- Existing V1.21/V1.22 material-list smoke/regression runs remain unchanged; pressure converter run with version-only assertion adapted to 1.27. See `tests/V1_27_TEST_RESULTS.md`.
- **Deploy:** replace files in the GitHub Pages repository root (`/ewp/` or legacy `/EWP-Forecast/`), including the full `ewp-tools/steel-beam-width/` directory; commit/push, hard refresh. Test live JSON fetch, W12×14 and W12×50, mobile scrolling, sign-in, Portal EWP toggle, Snow Load Calculator, Consolidate Material List, Sales Tracking and Purchasing. No SQL, Supabase or Edge Function deployment needed.

**Pre-existing limitation:** The Snow Load Calculator's BC city Ss/Sr table still needs an exhaustive 2024 BCBC audit; it was initially sourced from a 2018 table.

---

# EWP Management Portal — V1.26 WEB: Steel Beam Lookup full reference table

**Canonical input:** Full `EWP_Management_Portal_V1_25_WEB_FULL.zip`. **Release:** `EWP_Management_Portal_V1_26_WEB_FULL.zip` (October 27, 2026). **Next:** V1.27 WEB. **WEB only.** EWP Connect iOS unchanged.

## Approved change

- Renamed the third EWP Tools utility in the interface from **Steel Beam Width** to **Steel Beam Lookup**. Display name, HTML title, headings, hub card, descriptions, docs and V1.26 credits are updated. The existing relative route **`ewp-tools/steel-beam-width/` stays unchanged** so already distributed links/bookmarks remain valid.
- Added a full, in-page **196-section Varsteel rolled-W reference table** below the existing four synchronized designation fields and two primary outputs. Seven columns: imperial designation, metric designation, actual depth `d` (in), flange width `bf` (in), flange thickness `tf` (in), web thickness `tw` (in), and section modulus `Sx` (in³). Columns are sortable by their numeric values; the table scrolls vertically with a sticky header and horizontally on narrow devices. Each row's imperial designation is a keyboard-accessible select action that fills both designation pairs and the dimension outputs.
- **Filtering begins from the first digit typed** in either imperial or metric nominal-depth input. The current source system's weight/mass field further refines the visible rows. Clicking a row selects that exact published designation. Clearing restores the full table and resets both inputs/results. No approximations of nominal designation equivalences or physical flange/depth values.
- Added a small inline-SVG **W/I cross-section schematic** next to the existing two main dimensions. Only the measured **flange width (`bf`) and actual depth (`d`)** are shown on the schematic; their labels update for the selected beam. The schematic is explicitly not to scale. The two primary numerical outputs remain flange width and actual depth, each in decimal inches.
- Enriched the locally bundled `w-sections.json` with flange/web thickness and section modulus using the user's **Varsteel Reference Book**, PDF pages 10–14 (printed 4–8), retaining **all 196 original imperial/metric pairs, flange widths, depths and source-page references unchanged**. In that book, **W30×90's section modulus is blank**, so the table shows a dash instead of inventing a value. The book is not exhaustive of all historical/new North American W shapes; WWF, S and HP sections are excluded. Original PDF isn't shipped; `tests/extract_varsteel_w.py` can reproduce all fields from the user-provided PDF.
- The reference table is loaded with a local JSON fetch and is used entirely in the browser. **No SQL, schema, authentication, RLS, Supabase records, Edge Functions, Resend or EWP Connect iOS changes.** All 10 HTML pages display `V1.26 WEB · Developed by Samuel Chung` and the appropriate `?v=1.26` entrypoint cache-busting suffix. Existing relative paths support either the renamed `/ewp/` or legacy `/EWP-Forecast/` repository name.

## Tests and deployment

- `tests/v1_26_smoke.mjs`: **47 assertions**, including 196 bi-directional W pairs, all seven table fields, source-matched W12×14, filtering after one depth, two-way synchronized values, sorting, row-selection markup, and 10-page versions.
- `tests/browser_smoke_v1_26.py`: **4 offline Chromium in-memory scenarios** for desktop 1350px / mobile 390px, both light and dark; covers table 196 → filtered 30 → one row, two-way designation inputs, SVG updates, sorting, row click, Clear, no horizontal page overflow and no JS errors. Screenshots are bundled. This browser harness injects actual DOM/CSS/module code but **does not test HTTP JSON retrieval or live authentication**. A local HTTP / network-intercept browser test was blocked by the test environment's network policy; that was not counted as passed.
- Regression: unchanged V1.21 31 checks and V1.22 23 PDF parsing checks pass (Sherman Road HUC610 = 50 pcs); V1.24 30 pressure-converter checks and V1.25 33 lookup checks pass with cache-version/credits expectations updated to V1.26. Source data carries all V1.25 measured dimensions identically. See `tests/V1_26_TEST_RESULTS.md` for limitations and deployed QA.
- **Deploy**: replace repository root with the complete V1.26 ZIP; commit/push to GitHub Pages; hard-refresh. No migrations or Edge Function deployment. Verify EWP Tools → Steel Beam Lookup, W12×14 ↔ W310×21 and width **3.97 in**/depth **11.91 in**, first depth field filtering, table sorting and row clicks, dark/mobile and other workspaces. Test the live JSON fetch, sign-in and relevant production read flows after deployment; these were not tested in production.

## Pre-existing limitations retained

- Snow Load Calculator's BC listed-city Ss/Sr dataset has not been exhaustively audited against BCBC 2024.
- No live production Supabase, Outlook email, GitHub Pages or NRCan test during V1.26 work.

---

# EWP Management Portal — V1.25 WEB: Steel Beam Width

**Canonical input:** Full `EWP_Management_Portal_V1_24_WEB_FULL.zip`. **Release:** `EWP_Management_Portal_V1_25_WEB_FULL.zip` (October 27, 2026). **Next:** V1.26 WEB. **WEB ONLY**; EWP Connect iOS unchanged.

## What changed

- Added a third EWP Tools utility: **Steel Beam Width**, at `ewp-tools/steel-beam-width/`. The hub now has Consolidate Material List, Snow Load Calculator, and Steel Beam Width. The new utility stays in the **EWP** workspace; Portal/Griff links return to `?view=ewp` and breadcrumb returns to the EWP Tools hub.
- Four linked, user-editable designation fields: Imperial nominal depth (in), weight (lb/ft); Canadian metric nominal depth (mm), mass (kg/m). Completing a valid *pair* in either system automatically fills the opposite pair. The two **and only two measured outputs** are actual flange width (bf) and actual depth (d), each in decimal inches to two places. The source designation pair and Varsteel PDF page are shown for traceability. Invalid/unlisted combinations clear previous dimensions and display a warning, never a guessed conversion. Field suggestions are limited to catalogued depths and appropriate weights. Clear empties all four fields and results.
- Static `w-sections.json` contains **196** unique rolled W-beam designations, exact published imperial/metric designation pairings and two measured dimensions, extracted from the user's 68-page **Varsteel Reference Book**, PDF pages **10–14** (printed 4–8). Families W4, W5, W6, W8, W10, W12, W14, W16, W18, W21, W24, W27, W30, W33, W36. Automated column-position extraction and manual sample checks used; reproducible extractor: `tests/extract_varsteel_w.py` (requires the separately provided Varsteel PDF). **This is the full rolled-W table in that supplied book, not a claim to every historical/current North American W shape.** WWF welded wide flanges, S shapes, HP sections and unlisted sections are excluded. No rounding-based designation synthesis is permitted. Example W12×14 ↔ W310×21 → flange 3.97 in, depth 11.91 in.
- Preserved every existing workspace, sales tracking and All Sales selection, material PDF normalization, Snow Load Calculator and standalone kPa/psf converter, theme choices, Supabase Auth/RLS/shared tables, Edge Functions/Resend, purchasing and inventory. No SQL migration, database/production write, or iOS change is required.
- All **10** HTML pages now show `V1.25 WEB · Developed by Samuel Chung` and use `?v=1.25` on their entrypoint JS/CSS references. Paths are repository-relative, compatible with GitHub Pages `/ewp/` and the former `/EWP-Forecast/`.

## Testing and deployment

- `tests/v1_25_smoke.mjs`: 33 assertions, including all 196 bidirectional designation mappings, 12 manually checked pairs across all PDF pages, invalid inputs, third tool card, 4 fields and 2 outputs, and 10-page version credits.
- `tests/browser_smoke_v1_25.py`: **5 offline Chromium in-memory test scenarios** using the actual lookup module, HTML and styles; two-way inputs, invalid/clear, layout at 1350 and 390 px under light/dark. This **does not test HTTP JSON fetching, live Supabase authentication or deployed GitHub Pages**. Screenshots retained under `tests/`.
- Existing V1.21 and V1.22 parser regressions, V1.24 pressure converter tests, JS syntax, local relative references, unchanged SQL and ZIP integrity are checked in `tests/V1_25_TEST_RESULTS.md`.
- **Deploy:** Extract the full V1.25 ZIP into the GitHub Pages repository root, replacing existing WEB files; commit/push and hard-refresh. Check Portal → EWP → EWP Tools → Steel Beam Width, test W12×14 ↔ W310×21 and an invalid beam, then verify both earlier tools, dark mode and mobile. Use `/ewp/` if the repo was renamed, otherwise `/EWP-Forecast/`. No SQL, Supabase, Resend or Edge Function deployment necessary.

## Pre-existing caveats

- Snow Load Calculator's BC city Ss/Sr data have not been exhaustively audited against BCBC 2024.
- No live Outlook, production Supabase, GitHub Pages or live NRCan integration test performed in V1.25.

---

# EWP Management Portal — V1.24 WEB: Independent kPa ↔ psf Converter

**Canonical input:** Complete `EWP_Management_Portal_V1_23_WEB_FULL.zip`. **Release:** `EWP_Management_Portal_V1_24_WEB_FULL.zip` (October 27, 2026). **Next:** V1.25 WEB. **Scope:** WEB ONLY; EWP Connect iOS untouched.

## Approved V1.24 feature

- The Snow Load Calculator at `ewp-tools/snow-load/` now has a **separate, clearly divided Quick Unit Converter** card **below** the existing roof snow-load calculator.
- Two editable fields, **Pressure (kPa)** and **Pressure (psf)**, update the other side immediately as the user types. The edited/source input is never rewritten. **Clear** empties both fields and resets any validation notice. Blank or malformed input clears the opposite field rather than displaying a stale value; zero, negative values, decimals and scientific notation are accepted.
- The converter uses the **same fixed physical conversion** used by the existing snow result, `1 kPa = 20.885434273 psf`. UI output is up to 4 decimals for psf and 6 decimals for kPa, with extra precision for values too small to round safely. It needs **no external API or database**.
- The converter uses its own `pressure-converter.mjs` module and unique `pressure*` input IDs. It **does not read/write Ss, Sr, Cb, location selection, or snowResultKpa/snowResultPsf**; all snow math, Table C-2 records, NRCan, material PDF extraction, Sales filters, all other workspaces, settings, themes, auth/RLS and purchasing remain unchanged.
- All nine HTML pages display `V1.24 WEB · Developed by Samuel Chung`; app entrypoints and local JS/CSS cache query suffixes upgraded to `?v=1.24`. `assets/workspace-icons/` remains unchanged.

## QA and deployment

- `tests/v1_24_smoke.mjs`: **30 assertions** cover exact conversion ratios, round trips, positive/negative/zero/blank/invalid inputs, editing each field, Clear, independence from snow inputs/results and correct layout/script placement.
- `tests/browser_smoke_v1_24.py`: actual converter script with its one unchanged constant import replaced in an **offline Chromium in-memory harness**, tests two-way editing/invalid/Clear/S preservation and no horizontal overflow at **1350 px / 390 px** in **light and dark**; captures converter snapshots. This is a browser interaction/style test, **not** live GitHub Pages, NRCan, or Supabase integration. See `tests/V1_24_TEST_RESULTS.md`.
- Prior V1.21 **31** smoke assertions and V1.22 **23** PDF/geometric regression assertions passed unchanged, including Sherman Road L5 `HUC610` quantity and the all-level **50 pcs** total. All module syntax, local import paths, nine page credits, and ZIP integrity verified. No new SQL or migrations.
- **Deploy:** Extract full `EWP_Management_Portal_V1_24_WEB_FULL.zip` contents into GitHub Pages repo **root** (either older `EWP-Forecast` or renamed `ewp`), replacing existing WEB files, commit/push, wait for Pages and hard-refresh. Existing relative navigation works with both paths; do not add a hardcoded repository prefix. Open EWP Tools → Snow Load Calculator → scroll below the snow-load result to test both directions and Clear. Check light/dark/mobile, signed-in session, NRCan, Sales Tracking All Sales, Forecast ↔ Tracker, Purchasing, and the Sherman Road material PDF. **No Supabase / RLS / Edge Function / Resend changes or iOS changes required.**
- **Pre-existing limitation retained:** The Snow Load Calculator's city Ss/Sr list was originally transcribed from a BCBC 2018 PDF and has NOT been fully audited row-by-row against BCBC 2024. Do not treat its preliminary listed-city values as independently verified 2024 engineering design data.

---

# EWP Management Portal — V1.23 WEB: Sales Overview, Grouped Navigation, SVG Workspace Icons

**Canonical input:** Full `EWP_Management_Portal_V1_22_WEB_FULL.zip` source release, plus the owner's `EWP_Portal_18_SVG_Icons(1).zip` (the `01_Selected` artwork). **Release:** `EWP_Management_Portal_V1_23_WEB_FULL.zip` (October 23, 2026). **Next:** V1.24 WEB. **Scope:** WEB ONLY, no EWP Connect iOS changes.

## V1.23 approved changes

1. **Sales Project Tracking — All Sales.** Dropdown begins `Choose salesperson…`, then **All Sales**, then configured names. All Sales reads the existing `projects` table in offset/limit batches, retains only records with a nonblank assigned salesperson (including historical names no longer in Settings), and reads matching task records from `tracker_work_items` in existing 75-ID batches. It uses existing status/consolidation logic; the Sales column remains among the nine sortable columns. In All Sales mode, an additional **Salesperson** dropdown filters the downloaded rows alongside Search/Status/Phase/Type. Refresh preserves filters where possible; Clear filters resets every filter. Individual salesperson mode continues to use the server-side `sales=eq.<name>` query and hides the extra dropdown. Both modes are **read-only**, via GET requests and an existing JWT. There is no new schema, RLS or write operation. Unassigned projects are intentionally excluded from All Sales.
2. **Grouped header navigation (all nine HTML pages).** Single-line group styling on desktop: Portal | EWP (Project Tracking, EWP Forecast, EWP Tools) | Sales (New EWP Requests, EWP Order, Sales Project Tracking). Olive accent on EWP label, teal on Sales; smaller screens horizontally scroll the navigation instead of dropping links. EWP Tools is unequivocally an EWP tool. Portal logo and Portal nav item return to **`?view=ewp`** from all five EWP pages including both nested tools, and to **`?view=sales`** from all three Sales pages. Inside the Portal, Portal navigation retains the currently selected view. Portal `?view=` still controls visual card preference only, **not authorization or RLS**. Existing Sales-Portal hide of EWP Tools nav link is retained.
3. **Six owner-supplied vector icons.** Imported six `01_Selected` SVGs into `assets/workspace-icons/`; the background is embedded in each asset, so the old background tile is removed. Recolored **EWP Tools purple to olive** and **EWP Order olive to teal** to enforce the EWP vs Sales classification. All six are used on the Portal cards. Original Griff logo assets are unchanged.
4. **Branding/version:** All nine web pages use `V1.23 WEB · Developed by Samuel Chung`; entrypoint cache references upgraded to `?v=1.23`. No changes to core Forecast, Project Tracking, Purchasing/Inventory, Sales submission forms, email functions, settings, Snow Load Calculator math/data, PDF extraction, Outlook HTML/Excel TSV or material PDF exporter.

## QA / deployment boundary

- `tests/browser_smoke_v1_23.py`: actual V1.23 Sales Tracking browser JS logic with mocked in-memory GET-only database/session, navigation-URL audit on all eight subpages, and offline Chromium Portal light/dark/mobile rendering with all six SVG artwork images. Browser network navigation is disabled by the sandbox; pages are in-memory and external services are mocked — **not** a live production database / GitHub Pages / NRCan test. See `tests/V1_23_TEST_RESULTS.md`.
- The original V1.21 (31 assertions) and V1.22 (23 assertions including Sherman Road PDF L5 HUC610 50 pcs) regression suites still pass. Node syntax, all import/asset paths, credits, XML SVGs and ZIP CRC were checked.
- No SQL migration, database modification, data import, RLS/auth/Edge Function/Resend change, or native iOS modification.
- **Deploy:** Upload/replace the full ZIP contents at the root of the existing GitHub Pages WEB repo; include all `assets/workspace-icons/*.svg`, keep `.nojekyll`, commit/push, wait for Pages propagation and hard-refresh. No SQL migration or Edge Function deployment needed. Smoke-test All Sales with your real datasets, client filters/refresh/change selection, EWP/Sales portal-return links, light/dark/mobile, the six art icons, Supabase session, Forecast ↔ Tracker sync, Purchasing, material PDF/export (Sherman Road HUC610 = 50) and Snow Load Calculator/NRCan.
- **Existing snow reference limitation unchanged:** V1.21's city list came from BCBC 2018 and has not been audited row-by-row against 2024; verify code values before engineering use.

---

# EWP Management Portal — V1.22 WEB: Portal Workspaces + Strict Connector Columns

**Canonical input:** `EWP_Management_Portal_V1_21_WEB_FULL.zip`, complete source package. **Release:** `EWP_Management_Portal_V1_22_WEB_FULL.zip` (October 23, 2026). **Next:** V1.23 WEB. **Scope:** WEB ONLY; EWP Connect iOS unchanged.

## V1.22 approved changes

1. **Portal — All / EWP / Sales:** Three persistable URL choices: root for All, `?view=ewp`, `?view=sales`. In All view, three-card EWP group (Project Tracking, EWP Forecast, EWP Tools) appears above three-card Sales group (New EWP Requests, EWP Order, Sales Project Tracking). EWP and Sales choices display only their group's three cards. Desktop: three columns; tablet: two; mobile: one. Olive top borders mark EWP, teal mark Sales. Existing icons, card navigation, sign-in, light/dark themes and Sales-view EWP Tools nav hiding are retained. Visibility settings are **not** RLS/database permissions; links remain subject to the original authorization model. New `portal-views.mjs` isolates view toggles and back/forward/shareable URLs without impacting auth.
2. **Consolidate Material List — Qty/Product extraction fix:** `extractPdfPages()` now preserves PDF.js text positions and reads the repeated Framing Connector Summary header to identify `Qty`, `Product`, and the next-column boundary (`Face Nails`, etc.). The connector parser reads **only** Qty and Product coordinates. Manufacturer, Fasteners/Nails, Filler and Web Stiffener fields (including fragmented `No`, `Not R`, `Not Requ`, `Not Required`) are excluded *before* normalization rather than cleaned after concatenating whole rows. Column anchors persist onto a headerless continuation page; updated header positions can be relearned. If PDF header geometry is missing, the tool will **skip unsafe connector rows** rather than using potentially contaminated whole-row guesses. Standalone-string legacy tests preserve a text-only fallback for test/compatibility, never used for PDF row objects.
3. **All nine HTML pages** show `V1.22 WEB · Developed by Samuel Chung`; active `?v=` cache tags are 1.22. No changes to calculations, Consolidate PDF export, Excel/Outlook copy format, Sales Tracking filters, Snow Load Calculator, Purchasing or Forecast flows.

## Critical real-document regression (TC25161_R1 — Sherman Road Apartment)

Input: user-supplied 12-page selectable-text Weyerhaeuser Material List PDF. Testing extracts real positioned text spans using PyMuPDF as a stand-in for browser PDF.js `getTextContent()` (see `tests/pdf_fixture_from_upload.py` and `tests/sherman_12pages_fixture.json`). The production JavaScript `extractPdfPages()` and `consolidatePages()` were executed over those data through a mocked PDF.js reader interface. This is a realistic position-based parsing test, **not** a direct live-browser PDF.js/CDN test.

- `HUC610`: **50 pieces** total: L3 **17**, L4 **18**, L5 **15**, Roof **0**. The PDF's L5 `H16 | 1 | User | HUC610` row had two fragmented unrelated `Not Required` annotations in later columns; the parser now records exactly `HUC610` and `1`.
- `HU410`: 10 pcs. `HU610`: 9 pcs. `IUS2.37/9.5`: 280 pcs. Custom connector description `Custom Saddle By Steel Supplier`: 1 pc. `HUC610X SKR30`: 19 pcs, **not** combined with HUC610.
- Sum of `11 7/8" TJI 230 joist` Total Lengths across L3/L4/L5 is **20,244 LF** (7350 + 7564 + 5330), demonstrating cross-page section continuation. No `Not Required` contamination in connector names or HTML/TSV output; no unmatched rows in this particular fixture.
- 23 new targeted assertions; original V1.21 31-assertion smoke suite still passes. Offline Chromium tests verified 3/3 cards in All, 3/0 in EWP, 0/3 in Sales, visual screenshots of light/dark and mobile. Tests use local mock authentication or skip sign-in — not live Supabase/Outlook testing. See `tests/V1_22_TEST_RESULTS.md`.

## Protection and deployment

- **No database changes, migrations, production reads/writes or replays of historic SQL.** No Supabase Auth/RLS/Realtime/edge functions/Resend changes. Tracker/Forecast synchronization, purchasing inventory and receipt audit, sales submissions and EWP Connect iOS are untouched.
- Deploy complete V1.22 ZIP contents to the existing GitHub Pages repository root. Commit/push and hard-refresh to clear browser caches. No Supabase or Edge Function redeployment is necessary.
- Confirm login/Settings, both themes, All/EWP/Sales toggles and deep links; upload actual 12-page Sherman Road PDF in Consolidate Material List and compare totals above; verify both Copy for Email/Excel, Download PDF and optional breakdown; verify original TC26268 hanger normalization and LF results; smoke-check both Sales Project Tracking filters and Snow Load Calculator. Do not treat local/synthetic tests as proof of production integration, and keep the existing snow-code data verification caveat from V1.21.

---

# EWP Management Portal — V1.21 WEB: Snow Load Calculator, Both-Table PDF, Sales Filters

**Canonical input:** Complete V1.20 WEB source ZIP, uploaded October 23, 2026. **Release:** `EWP_Management_Portal_V1_21_WEB_FULL.zip`. **Next:** V1.22 WEB. **Scope:** WEB ONLY; EWP Connect iOS unchanged.

## V1.21 changes

1. **Consolidate Material List:** Moved **Both tables** commands above individual connector and length output. Added **Download PDF** alongside the existing HTML **Copy for Email** and TSV **Copy for Excel**. The new client-side vector PDF exporter paginates both Framing Connector Summary and Total Lengths; includes current per-level breakdown when checked and repeats Product/Total across multiple PDF horizontal level groups. Filename follows the uploaded PDF. Both existing copy outputs, input PDF extraction, page-break continuation and INVERTED hanger normalization remain unchanged. Runtime uses jsPDF 2.5.2 loaded on demand from CDN (with fallback). No PDF uploads.
2. **Snow Load Calculator:** Added second EWP Tools hub utility at `ewp-tools/snow-load/`. Default **BC Location** lookup and **Custom Ss/Sr** entry. User-selectable 0.80 Part 4, 0.55 Part 9 (1.0 kPa minimum), or custom Cb. Computes simplified uniform S in kPa and psf (normal importance, Cw=Cs=Ca=1). No narrow-roof 0.45 option by request. Local suggestions for 113 BC reference entries; unlisted BC communities use Natural Resources Canada's free current Geolocator API and display three approximate geographically closest BCBC reference choices without silently assigning a design load. NRCan search is directly in browser, subject to live service/CORS. No Google billing/API key.
3. **Sales Project Tracking:** After selecting a salesperson, the read-only results now show free-text Search plus Status, Phase and Project Type dropdown filters and Clear filters. Filters are applied client-side to the existing salesperson-scoped records, combine with existing nine-column sorting and remain active across Refresh. Counts show matching projects/rows vs totals. Switching salespeople resets filters. No database writes or extra tables.
4. **Nine web pages** including the new Snow Load Calculator now display `V1.21 WEB · Developed by Samuel Chung`, with cache-busting `?v=1.21` on current page resources. Existing shared auth/navigation/Settings/themes and all eight previous workspaces retained.

## Source provenance and design limitation — IMPORTANT

The downloadable static snow-load reference list contains 113 entries **transcribed from the owner's supplied BCBC 2018 Table C-2 PDF**. Selected entries were cross-checked with BCBC 2024 Table C-2 excerpts available on the official BC government website. **The complete list was NOT independently audited row-by-row against BCBC 2024.** Do not treat this starter lookup as a fully verified BCBC 2024 design dataset until the full comparison is completed; confirm values with the current official code/EOR before engineering use. See `ewp-tools/snow-load/README.md`. The code shows a roof geometry/wind/drift limitation note and geographical-representativeness warning. For unlisted sites consult ECCC/local building authorities.

## Database, preservation and release steps

- **NO SQL migration.** Do not apply or rerun old `.sql` files; no changes to Supabase Auth, RLS, `projects`, Work Items, colors, Purchasing/Inventory, Sales forms, Resend, either Edge Function, or EWP Connect iOS.
- Deploy **all** files from complete V1.21 ZIP to GitHub Pages root, preserving `.nojekyll` and existing paths. Ensure this is the WEB repo, not the iOS Capacitor project. Hard refresh after publication.
- From Portal → All → EWP Tools, test both tools. For material PDF use TC26268 and verify HGUS410 71 pcs, IUS2.37/11.88 424 pcs, 11 7/8 TJI 230 4385 LF, PDF download with/without breakdown, email/Excel clipboard. Open the generated PDF in a PDF viewer. Test many levels and long tables.
- Test BC code-list names and custom entry; compare values with official 2024 Table C-2 before engineering use; enter Port Coquitlam and inspect NRCan suggestions/3 nearby options; confirm no reference is auto-selected. Test internet-off fallback and BC-only filtering. Test 0.80, 0.55 and custom Cb and nonnegative value validation. Do not assume closest city is representative.
- On Sales Project Tracking, choose a name, combine Search/Status/Phase/Type filters, sort, Refresh, Clear filters and Change Salesperson. Confirm counts and no writes. Regression-check All/Sales portal views, all prior workspaces, Settings, light/dark theme, auth/RLS and Project Tracking ↔ Forecast synchronization; Purchasing ledger (no writes required).

**Testing boundary:** Automated local smoke tests and syntax/path checks are listed in `tests/V1_21_TEST_RESULTS.md`. They are not browser, live NRCan, native Outlook, production Supabase or fully audited 2024 engineering code-data tests. Do not call production validated until user tests it. The V1.20 website's deployment status is likewise not inferred.

---

# EWP Management Portal — V1.20 WEB: Hanger Normalization and Email-Ready Copy

**Canonical input:** Complete V1.19 WEB source ZIP. **Release:** `EWP_Management_Portal_V1_20_WEB_FULL.zip` (October 23, 2026). **Next:** V1.21 WEB. **Scope:** WEB only; EWP Connect iOS unchanged.

## Changes in V1.20

1. **All hanger models — ignore INVERTED mounting orientation:** `ewp-tools/consolidate-material-list/parser.mjs` normalizes the standalone word `INVERTED` (case insensitive, including parentheses/brackets) before grouping connectors. It removes the report's trailing `Not Required`, `No Not Required`, and `No No/Yes` filler when not part of the actual model. It deliberately retains meaningful model letters, numbers, sizes and other modifiers. Example: source HGUS410 69 pcs and HGUS410 INVERTED 2 pcs become one **HGUS410 71 pcs** entry. This generic rule applies across hanger models; the per-level quantities remain correct. Different models are never collapsed merely for sharing a prefix.
2. **Remove Manufacturer from displayed/copy output:** The Framing Connector Summary table now has only **Product / Total** (plus optional per-level columns). Manufacturer is still read to identify a well-formed source connector row, but is not retained as a summary dimension or shown in clipboard output. Total Lengths remains **Product / Total** with optional per-level columns.
3. **Email-ready copy:** Connector, Total Lengths and Both Tables each have **Copy for Email** and **Copy for Excel** buttons. Email copies HTML tables with compact padding, a narrow ~480px default width, light header shading, subtle cell borders and right-aligned numeric totals. The clipboard publishes `text/html` together with a `text/plain` fallback using `ClipboardItem`; older browsers attempt a selected rich HTML fragment via `execCommand`. If only plain-text copying is possible, the UI explicitly warns that the formatting was not preserved. The source PDF remains browser-local.
4. **Excel-ready copy:** Preserves TSV (tab-separated values) including the same normalized products and optional level breakdown, without Manufacturer. Both-tables mode separates the connector and length sections. Values are HTML-escaped when building the email table, so PDF product labels cannot inject HTML into pasted content.
5. **Compact on-screen results:** Reduced table padding and text size, preserved responsive horizontal scrolling when breakdown columns are shown, and kept drag/drop, Browse PDF, Clear, 200 MB cap, PDF.js guarded cleanup and section continuity across PDF page breaks.
6. **Version consistency:** All eight HTML page headers/footers now display `V1.20 WEB · Developed by Samuel Chung`. Script/style URLs updated with `?v=1.20` for cache-busting. No other web workspace behavior was intentionally changed.

## Sample PDF verification — TC26268, 7645 Berkley St

- L2 Framing, L3 Framing across **five** PDF pages; no lost rows at page breaks.
- HGUS410: **71 pcs** (L2 **40**, L3 **31**) instead of two separate HGUS410 vs HGUS410 INVERTED rows; distinct connector products decrease **9 → 8**.
- HUS1.81/10: **24 pcs** (7 + 17); IUS2.37/11.88: **424 pcs** (331 + 93).
- 11 7/8" TJI 230 joist: **4,385 LF** (2,297 + 2,088); Total Lengths untouched.
- Added simulated cross-page test with HUC410 and HUC410 INVERTED, HTML escaping, level breakdown and HTML/plain clipboard tests. Static syntax on all JS modules, all HTML navigation/asset paths, ZIP integrity checked.

## Deployment and live QA

1. Extract **all** files from V1.20 full ZIP to your GitHub Pages repository root (preserve hidden `.nojekyll`). Do not deploy just the changed tool files.
2. **No Supabase SQL migration, RLS, storage or Edge Function redeploy is needed**. Do not modify shared database or EWP Connect iOS. User must publish GitHub Pages to activate the changes; this ZIP alone does not update production.
3. After publishing, hard-refresh, sign in and navigate Portal → **All** → EWP Tools → Consolidate Material List. Upload `TC26268 - 7645 Berkley St - Material List for Quote.pdf` using drag/drop or Browse PDF. Verify HGUS410 **71** and the 40/31 level breakdown. Confirm all other totals.
4. Click **Copy for Email** on each section, paste into a real Outlook compose message and check thin borders, small rows, no Manufacturer, bold/right-aligned totals, and optional breakdown. Click **Copy for Excel**, paste into Excel, verify split columns and figures. Check **Copy both tables** for both formats. Note: Outlook and browser clipboard capabilities differ; isolated tests do **not** prove native Outlook rendering.
5. Regression check All/Sales Portal routing, New EWP Requests/EWP Order, Sales Project Tracking read-only list, Forecast/Purchasing inventory and PO transactions, Tracker shared statuses/colors, theme and auth navigation. No database writes were made by this tool.

**Verification boundary:** Real GitHub Pages auth/navigation, PDF.js CDN loading, browser clipboard permissions and paste into Outlook have NOT been verified in production. Static unit and DOM-mock clipboard tests passed locally; see release test notes. Source ZIP is a release candidate until deployed and checked by the user.

---

# EWP Management Portal — V1.19 WEB: Material PDF Cleanup Fix, Drag-and-Drop, Shared Credits

**Canonical source:** V1.18 WEB full ZIP (all previous features retained). **Release:** `EWP_Management_Portal_V1_19_WEB_FULL.zip` (October 23, 2026). **Next:** V1.20 WEB. **Scope:** WEB only; EWP Connect iOS unchanged.

## Changes made in V1.19

1. **Consolidate Material List PDF.js cleanup:** Replaced the failure-prone `doc.destroy()` call in `ewp-tools/consolidate-material-list/parser.mjs` with `task.destroy()` on the PDF.js document **loading task** returned by `getDocument`. The outer `try/finally` now covers document load failures too. Page cache cleanup and loading-task destruction are guarded so failures do not discard successfully extracted framing connector and total length results. PDF parser calculations, page-break continuation logic, level breakdown, and Excel clipboard output are unchanged.
2. **PDF drag-and-drop:** Replaced the compact Choose PDF row with a large dashed **drop zone**. Users can drag and drop **one PDF** onto the zone; drag-over highlights it; users can also use **Browse PDF** (keyboard Enter/Space supported on the zone). Selected filename displays below. Retained explicit **Consolidate** and **Clear** controls, PDF-only checks, and the existing 200 MB limit. Dropping outside the target is prevented from navigating away from the page. A new file replaces the previous selection and clears its previous result. All PDF processing remains browser-local (no Supabase upload).
3. **Page credits standardized:** The eight HTML pages (Portal, Tracker, Forecast/Purchasing, New EWP Requests, EWP Order, Sales Project Tracking, EWP Tools hub, and Consolidate Material List) now show the exact header line **`V1.19 WEB · Developed by Samuel Chung`**. Removed the descriptive subtitles in the three newer pages that lacked the version line. Existing footer credits were aligned. Updated HTML resource query parameters to `?v=1.19` to reduce cache staleness after deployment.
4. **Preserved:** Supabase Auth and RLS, Forecast/Purchasing transactions and inventory, linked-task statuses/colors and Coordination, both Sales forms and email Edge Functions, read-only Sales Project Tracking, Portal `?view=sales`, light/dark themes, PDF page-break safety, and all existing module paths/navigation.

## Deployment (WEB)

1. Extract the **entire** V1.19 full source ZIP into the existing GitHub Pages site root. Retain hidden `.nojekyll` and existing asset paths. Do not deploy as a nested folder.
2. **No SQL migration or Supabase changes**, no Edge Function redeploys, and no EWP Connect iOS rebuild are needed.
3. Hard-refresh the Portal after GitHub Pages publishes. Confirm the header `V1.19 WEB · Developed by Samuel Chung` on all eight pages.
4. Open Portal (All) → EWP Tools → Consolidate Material List. Use sample **TC26268 - 7645 Berkley St - Material List for Quote.pdf** either via Browse PDF or drag/drop. Click **Consolidate**. Expected **HGUS410 = 69 pcs**, **IUS2.37/11.88 = 424 pcs**, **11 7/8" TJI 230 joist = 4385 LF**, two levels **L2 Framing** and **L3 Framing**, and the correct breakdown totals. Repeat with one file dropped and verify Clear/reselect. Test Copy/paste to Excel. Verify bad/non-PDF rejection and mobile theme/layout.
5. Regression: Existing All/Sales Portal toggle with `?view=sales`, each shared workspace, Supabase login redirects, EWP Order/New EWP Requests, Purchasing receiving/PO history, Forecast, Tracker drag/drop and linked colors, shared Settings and light/dark theme.

## Verification limits

- Static/Node tests verify that the original missing `doc.destroy` no longer aborts results, and that task destruction happens on both successful parse and document-load failure. Forced page/task cleanup errors are safely ignored after logging. The original five-page sample was rechecked against extracted text, with correct sums and page-break state retention.
- All 20 JavaScript modules passed `node --check`; HTML references and ZIP integrity are checked before delivery.
- Chromium navigation in this sandbox was blocked by administrator policy (including local and mocked hostnames), so interactive browser QA **was not run**. Real GitHub Pages with PDF.js CDN/worker, drag/drop, clipboard, authentication and themes require user testing after deployment. Do not conflate source/mock verification with production validation.

---

# EWP Management Portal — V1.18 WEB: EWP Tools & Consolidate Material List

**Release:** `EWP_Management_Portal_V1_18_WEB_FULL.zip` (October 23, 2026).  
**Canonical input:** Complete V1.17 WEB release. **Next:** V1.19 WEB. iOS EWP Connect remains unchanged.

## V1.18 changes

- Added the **EWP Tools** Portal tile as a staff-only *visibility option* in the **All** view. It is absent from Sales view. EWP Tools has a separate hub page at `ewp-tools/` for future tools; first entry is `ewp-tools/consolidate-material-list/`.
- Consolidate Material List accepts a PDF in the browser, reads only its **Framing Connector Summary** and **Total Lengths** for every `Level:` across the file, and aggregates identical product names across levels. Connector quantities are in pieces, total lengths in LF. It supports optional per-level breakdown, separate copy actions for connectors and lengths, and Copy Both in tab-delimited format for Excel.
- **Page-break handling:** Keeps the active level/section across each PDF page. Ignores report title, job data, page footer, and repeated table headings rather than ending a section. Material lines spilling into the next page continue to be parsed until a real section heading or Level change. The included sample TC26268 spans 5 pages; expected HGUS410 **69 pcs**, IUS2.37/11.88 **424 pcs**, TJI 230 **4385 LF**.
- File stays in browser memory. **No file upload to Supabase**, no database write, no SQL migration, no Edge Function changes, no email. Uses PDF.js 6.3.289 via the same on-demand CDN + fallback approach as Forecast. Selectable-text PDFs only; no OCR. Non-matching lines are counted and warned on. See `ewp-tools/README.md` for full behavior and regression checklist.
- Updated navigation and shared Settings support for EWP Tools. Updated `workspace-auth.mjs` to generate portal login redirect from the module's root URL for nested subpages, and `portal-auth.mjs` login return allowlist to include Sales Tracking (existing V1.17 route) and EWP Tools routes. Existing authentication and Supabase configuration are retained. The Sales toggle is not a permission restriction: a direct URL remains reachable by any signed-in account unless a separate authorization scheme is introduced.

## Deployment and verification

- Deploy the **entire V1.18 ZIP** to the GitHub Pages repo root; include both `ewp-tools/` pages, parser, scripts, CSS, updated `index.html`, `portal-auth.mjs`, `workspace-auth.mjs`, `shared-settings.mjs` and styles. Hard refresh to pick up new versions.
- **No Supabase changes.** Do not re-run old migrations for this feature. Do not upload the example PDF or expose credentials. The PDF-processing feature is independent of Tracker, Forecast, Purchasing, Sales submissions, and EWP Order.
- Offline parser tests against the attached five-page sample and page-break simulations confirm numeric aggregates. All existing and new JavaScript files pass syntax checks. Production GitHub Pages, authenticated browser, Excel clipboard, and cross-user QA must be verified after deployment; source/static tests do not prove production operation.
- QA: Test Portal All vs Sales; EWP Tools hub and import; parse 5-page sample; toggle levels; copy/paste into Excel; light/dark; login redirect from both tool routes; test V1.17 Sales view deep links; regression smoke test existing five workspaces and Purchasing.

---

# EWP Management Portal — V1.17 WEB: Sales Project Tracking & Shareable Sales Portal

**Release:** `EWP_Management_Portal_V1_17_WEB_FULL.zip` (October 23, 2026).  
**Canonical input:** V1.16 full WEB ZIP. **Next:** V1.18 WEB. EWP Connect iOS remains unchanged.

## Changes

1. Added fifth Portal workspace **Sales Project Tracking** under `sales-tracking/`. This link is visible when the Portal toggle is set to **Sales**, as well as **All**; staff-only Project Tracking and EWP Forecast cards remain hidden in Sales mode. Existing New EWP Requests and EWP Order remain present and unchanged.
2. Sales Project Tracking loads configured salesperson names from Supabase `tracker_settings.sales` into **one dropdown**. Users can choose **exactly one**; choosing automatically hides the dropdown and displays the project list. **Change Salesperson** clears the choice and returns to the initial selection screen.
3. Read-only, nine-column list in order: Project #, Address, Task, Status, Customer, Sales, Phase, Type, Project Due. Active projects show one row per task with the corresponding task status. Coordination/Completed projects show one merged project row with all task names and the project's saved status. Task/project type and status semantics follow the primary Tracker; imported blank tasks/due dates display `—`. Headers sort the list (default Project # descending). No writes, edit controls, or project mutation endpoints on the new page.
4. The Portal Sales toggle now changes the URL to **`?view=sales`** using `history.pushState`. Direct visits and refreshes to `/?view=sales` start in Sales mode, with existing authentication intact. Switching back to All removes the `view` parameter and keeps the canonical root URL. Browser Back/Forward follows `popstate`. Other query parameters and URL fragments are preserved. This is a **presentation selection, not an RLS/authorization restriction**.
5. Updated the shared route authentication allowlist to support returning to `sales-tracking/` after Portal login; added navigation link and shared Settings/light-dark support. Supabase Realtime (optional), tab focus/visibility fallback and Refresh update the table from shared projects/work items/settings.

## Deployment / prerequisites

- **No V1.17 SQL migration or Edge Function changes.** Use the existing `projects`, `tracker_work_items`, `tracker_settings` tables with their current RLS policies and authenticated sessions. Verify existing required V1.15 and V1.16 migrations remain present from prior release; don't reapply them for V1.17. Production Oct 22 confirmed V1.15 color function, V1.16 import-audit table, and 265 Delivering imported projects.
- Back up the current website, then deploy the **entire** V1.17 ZIP directory to the GitHub Pages repo root. Include new `sales-tracking/` and changed `portal-auth.mjs`, `workspace-auth.mjs`, `shared-settings.mjs`, portal CSS/HTML and route navigation pages. Hard refresh to clear cached assets.
- Test Portal direct link `https://samueldmchung.github.io/EWP-Forecast/?view=sales` logged in and logged out, toggle All ↔ Sales, reload, Back/Forward. In Sales Project Tracking, choose salespeople with both active split tickets and Delivering (e.g. from the 265 records); verify one row per task while on-plate, one per project once merged, sorting, change-selection, blank due dates, settings, themes, refresh and project status changes from a second tab/account. Test existing Tracker, Forecast, Purchasing, New EWP Requests, EWP Order and email flows for regression.
- **Verification distinction:** JavaScript syntax/static source/data-logic tests were run locally. Browser automation was blocked in the execution environment; live Supabase authenticated browser QA and GitHub Pages publishing are **not yet confirmed**. No production data, SQL, storage, or Edge Functions were changed for V1.17.

---

# EWP Management Portal — V1.16 WEB: Project Type Expansion & Scheduling Log Import

**Release:** `EWP_Management_Portal_V1_16_WEB_FULL.zip` (October 22, 2026).  
**Canonical input:** V1.15 complete WEB ZIP. **Next:** V1.17 WEB. No EWP Connect iOS changes.

## Changes

- Project Tracking and Forecast now offer **SFD, Multi, Duplex, Multiplex, Townhome, Others** in Create/Edit dropdowns. Tracking Sales Follow-up filter also distinguishes all six types; existing `Multi / multiplex` option has been separated. Text and filters use exact categories. `Others` keeps its Specify Project Type field.
- Forecast retains legacy `projects.project_type` values `sfd`/`multi` for database compatibility and saves exact categories in `projects.tracker_project_type`; no restrictive CHECK has been added or weakened. Forecast project editing and shared Tracker-owned metadata preserve the exact category. Existing inventory, Forecast, Purchasing and Sales functionality is unchanged.
- The source CSV `EWP Scheduling Log - Master(2026).csv` was validated for TC26001–TC26273: 273 rows, 265 approved sales initials, 8 skipped (CJ, MID). The accompanying `V1_16_PROJECT_IMPORT_REVIEW.csv` records the source project description and normalized classification for all 273 rows. Normalize townhouses/town homes/townhome(s)/row homes as Townhome; Duplex as Duplex; Triplex/4-plex/multiplex as Multiplex; explicit Multi as Multi; SFD plus variants as SFD; other descriptions as Others, retaining the precise description in `tracker_project_type_other`.
- The new incremental SQL `v1_16_tracker_import_audit.sql` creates a read-only RLS-protected register `tracker_bulk_import_log` to mark only projects created by the imported batch (batch `scheduling-log-2026-v116`). This allows safe identification and careful potential rollback. It does not modify existing records. The bulk import should skip existing project numbers and must never overwrite existing data.

## Deployment, database state, QA

1. **Back up the production database and GitHub Pages source before changes.** Confirm earlier SQL, especially V1.13 before V1.14. Live inspection on Oct 22 found V1.13 and V1.14 routines present but V1.15 color RPC absent. Therefore apply `v1_15_tracker_linked_colors.sql` before V1.16 WEB if still missing.
2. Apply `v1_16_tracker_import_audit.sql` through Supabase migrations before importing. Insert records with existing shared `projects` and `tracker_work_items` schema, set status to Coordination → Delivering, mark autogenerated single work item Done, and advance TC26 sequence. **Do not create levels, deliveries, material orders, or notifications.** Verify the batch count and statuses on the live database before deploying.
3. Publish complete V1.16 WEB directory and hard refresh all routes. Test the six exact category options in Tracker create/edit/Follow-up and Forecast create/edit. Verify imported entries are Coordination/Delivering and that original Sales full names, Customer, Address and original type for Others are correct.
4. After deployment test two browsers/accounts and 265-project Coordination stress test (scroll, filters, counts, searches, sync, refresh) plus existing linked ticket borders and full-column drag. Purchasing receipts, Forecast PDF revisions, the two Sales forms and Resend email behavior must remain unchanged.
5. **Production verified Oct 22, 2026:** Applied V1.15 color RPC and V1.16 audit migration directly to Griff EWP Supabase project. Imported 265 eligible rows in one SQL transaction using job-number checks. Post-import query confirmed 265 unique imported projects, 265 Delivering statuses, 265 Done work items, 37 Others descriptions preserved, and TC26 sequence at 273. No emails/materials/orders were inserted. GitHub Pages deployment and live browser testing remain unconfirmed.

## Classification counts

| Category | Count |
|---|---:|
| SFD | 82 |
| Multi | 68 |
| Duplex | 35 |
| Multiplex | 28 |
| Townhome | 15 |
| Others | 37 |
| **Total approved** | **265** |

---

# EWP Management Portal — V1.15 WEB Linked Task Colors & Full-Column Dragging

**Release:** `EWP_Management_Portal_V1_15_WEB_FULL.zip` (October 21, 2026).  
**Canonical input:** uploaded V1.14 WEB complete ZIP (`EWP_Management_Portal_V1_14_WEB_FULL(1).zip`).  
**Next WEB version:** V1.16. **WEB only**; do not modify EWP Connect iOS for this release.

## Changes requested and implemented

1. **Whole-column drop areas:** Board drag-and-drop now attaches to the four entire `.column[data-status]` panels (Queue, In Progress, Coordination, Completed), including column headers and all empty panel space. CSS flex/grid stretch means the card list fills the same height as its container; removed the obsolete short `#progressList` dropzone override. The original task vs. project move rules, Coordination merging, status select, Completed restriction, and drag guards remain unchanged.
2. **Neutral border for single-task projects:** All task cards default to an even, thin four-sided neutral border. Removed the old green left edge for split cards and the green completed-task left edge. Coordination's existing pale background/status controls are unchanged.
3. **Linked-ticket borders:** Every individual card in a multi-task active project receives a 2px solid colored four-sided border; all siblings share the same color even when split across Queue, In Progress and partial Coordination. The merged project card after all tasks arrive in Coordination has a neutral border.
4. **Top-right task badge:** `Task 1/X`, `Task 2/X`, etc. appear at the rightmost end of the compact card header with a border and text matching the linked-project color. Detailed cards show a right-aligned badge above the heading. The former repeated `· Task 1/X` suffix was removed from the compact task description. Project type and Forecast link are retained. Single-task project cards have no badge.
5. **20-slot Supabase palette:** New incremental SQL `v1_15_tracker_linked_colors.sql` creates the authenticated, read-only-for-clients `tracker_active_colors` table and `tracker_sync_active_colors()` RPC. The function serializes assignments across users/tabs with a Postgres advisory transaction lock and a unique color-index constraint. Assignment is earliest-created active project to lowest free index. Existing active assignments remain stable after refresh/drag/multi-user load; an assignment is released when its project no longer has two or more tasks with at least one unfinished task on the EWP plate. This includes the normal final-task-arrives-in-Coordination merge. Reopening a project allocates the lowest then-available slot on its next refresh. 1-task projects have no color; a capacity overflow above 20 active linked projects displays a neutral border until a slot becomes available. No existing project or work-item rows are rewritten by the migration.
6. **Primary palette in order (1–10):** Royal Blue `#2563EB`, Orange `#EA580C`, Forest Green `#15803D`, Magenta `#A21CAF`, Red `#DC2626`, Cyan `#0891B2`, Golden Yellow `#B8860B`, Violet `#7C3AED`, Brown `#92400E`, Lime `#65A30D`. Reserve slots 11–20: Pink `#DB2777`, Deep Teal `#0F766E`, Terracotta `#C2410C`, Indigo `#4338CA`, Burgundy `#9F1239`, Olive `#4D7C0F`, Sky Blue `#0284C7`, Orchid `#7E22CE`, Ochre `#A16207`, Slate `#475569`.

## **MANDATORY deployment order**

1. Back up your live Supabase database and current GitHub Pages files.
2. Determine which existing SQL migrations have **actually** been applied. In particular, V1.13 `v1_13_purchasing_receipts.sql` must precede V1.14 `v1_14_purchase_order_reimport.sql`; these were **not confirmed deployed** as of the handoff. If needed, apply them sequentially first. Do **not** run historical/archived cumulative migrations again.
3. In your EXISTING Supabase project SQL Editor, run **`v1_15_tracker_linked_colors.sql`**. It requires the V1.5 `tracker_move_work_item` and V1.2 tracking-status schema to be present. Check `select to_regclass('public.tracker_active_colors');` and `select to_regprocedure('public.tracker_sync_active_colors()');` (both non-null). Confirm read policy exists and the RPC has execute access for `authenticated`. The RPC is normally invoked by an authenticated Tracker page load; invoking it directly in SQL Editor without an auth JWT will fail intentionally.
4. Only **after** the SQL succeeds, publish the **complete V1.15 WEB directory** to your existing GitHub Pages repository root. A V1.15 Tracker calling a DB without the V1.15 RPC will fail to load; do not reverse the migration/deployment order. Hard refresh and verify the site displays Version V1.15.
5. **Test with temporary projects in production using authenticated staff accounts:**
   - Make projects A and B, each with two different tasks, and a single-task project C. A's cards share border/badge color #1; B's share #2; C has a neutral border and no `Task 1/1` badge. Compare two browsers/users, refresh and switch themes; no assignment changes.
   - Drag Task 1/2 into In Progress from **the very bottom** of In Progress; then onto Coordination's header/bottom. It must move even when the column contains other cards. Confirm the color does not release while Task 2/2 remains unfinished. Moving onto Completed is still blocked for individual unfinished tasks.
   - Drag Task 2/2 to Coordination. After the existing automatic merge into In Review, the combined card has no colored border and A's color index is free. Make another 2-task project; it should get the lowest free index #1, without changing B's #2. Reopen A: it receives the next available slot; colors are not retroactively stolen.
   - Edit a project from one task to two tasks, delete a task reducing count to one, delete a project, and create / complete multiple projects concurrently. Confirm slots are recycled and no two active projects share a color.
   - Verify detailed and compact modes, light/dark themes, filters, Follow-up, status dropdowns, project edit/create/delete, and Forecast shortcuts.
6. Regression outside Tracking: Portal navigation/auth, Forecast PDF import/project synchronization/levels, Purchasing and Inventory PO reimport and receipt/reversal, New EWP Requests, EWP Order, shared Settings and Resend emails. No Edge Function redeployment or iOS update is needed for the V1.15 changes.

## Security, testing and limitations

- The unique `color_index` constraint prevents accidental concurrent duplicate assignments; `tracker_sync_active_colors()` is `SECURITY DEFINER`, validates `auth.uid()`, and is executable only by `authenticated`. The table has RLS `SELECT` policy for authenticated team members only. Clients do **not** get direct INSERT/UPDATE/DELETE permission for assignments.
- The RPC reconciles on each Tracker load/refresh and immediately after any Tracker mutation that reloads the board. If external tools modify task statuses while the page is closed, a future Tracker refresh reconciles the slots; this is not a server-side trigger on every external write.
- Existing 60-second foreground refreshing and Supabase Realtime continue to cause reload when appropriate. If a client is offline, colors update after reconnection/refresh, not before.
- Static JS/HTML/source integrity and isolated browser-mocked behavior are tested in this package. **No production Supabase SQL, RLS, concurrent-user, GitHub Pages deployment, or actual email-delivery test is claimed.** Final SQL/transaction semantics require a live authenticated Postgres verification.
- The V1.15 migration does not alter schemas/data of Forecast, inventory/PO receipts, Sales requests, Orders, mail integration, or EWP Connect iOS; preserves historical migration scripts.

---

# EWP Management Portal — V1.14 WEB Direct PO Re-import

**Release:** `EWP_Management_Portal_V1_14_WEB_FULL.zip` (October 21, 2026). **Canonical input:** V1.13 WEB full ZIP. **Next WEB version:** V1.15. WEB only; EWP Connect iOS is independent.

## Approved change implemented

- Purchasing → import PO Excel → PO Details continues to show a warning when the PO number already exists. **Update PO** replaces the redundant V1.13 *Restore PO first* restriction. A formerly **removed** or **cancelled** PO is reactivated in the SAME update after confirmation. Existing active/received PO revisions remain supported. A new PO still uses **Add Purchase Order**.
- The confirmation displays the existing PO status, new material count and LF, warns if it will reactivate the PO, and notes that receiving history and On Hand inventory are preserved. No duplicate PO header is created; existing ID and receipt batches/lines are retained.
- `v1_14_purchase_order_reimport.sql` adds authenticated Postgres RPC `purchase_import_revision` for both new and existing imports. It creates/reconciles header and material rows in **one transaction** with header→line locks, PO/line optimistic-version checks, mandatory fields and duplicate-material validation. The function does **not** update inventory On Hand and never re-receives previously received materials.
- Matching material lines retain received LF, with `cancelled_lf` reset to 0; the updated ordered LF cannot fall below existing received LF. A material omitted from a revision is **not hard-deleted**: its open LF is cancelled and its row retained for legacy and V1.13 receipt audit. Superseded lines continue appearing with their cancelled LF, so historical ordered totals may include superseded lines; Open LF excludes them. When receipt history exists for a line, its original stock-material name remains unchanged to protect receipt reversal.
- After update, previously removed/cancelled POs have status `active` with closure fields cleared, and can be received normally if updated outstanding LF remains. The original manual Restore PO action stays in Purchasing for users who want to restore a closed PO *without* importing new Excel.
- Entry History records an import/update and notes automatic reactivation and superseded line counts. All Tracking, Forecast material/delivery calculations, inventory/receipt RPCs, Sales workflows, email functions, Supabase login, Settings, light/dark themes, and Portal routes remain unchanged except version/cache references.

## Required deployment order

1. Back up current database and GitHub Pages files. **V1.13 schema and `v1_13_purchasing_receipts.sql` must already be deployed** before installing V1.14. If not, deploy the V1.13 migration first; do not rerun previous cumulative/archived scripts.
2. Run **`v1_14_purchase_order_reimport.sql`** in the SAME Supabase project's SQL Editor. It only creates/replaces one new RPC (no drop/rewrite of existing PO/receipt data). Verify with `select to_regprocedure('public.purchase_import_revision(text,date,date,text,text,jsonb,uuid,integer)');` — it should return a function signature. New website code calls this RPC, so SQL **must** be deployed first.
3. Publish complete V1.14 WEB files to the existing GitHub Pages root. Hard-refresh all browser tabs. No Edge Function redeployment or iOS rebuild is required.
4. In **test data**, import a PO → Remove PO → import same PO # again → observe prior-PO warning and **Update PO** → confirm automatic reactivation, same PO ID, restored/reconciled Open LF, and no On Hand change. Reimport a partial/fully received PO with unchanged or larger quantities; verify old receipts, batches, and On Hand are unchanged. Try reducing ordered LF below already-received LF and verify rejection and no changes. Omit a previously included material and verify it has 0 Open LF (cancelled) with its history intact. Confirm concurrent stale revisions fail rather than partially applying.
5. Regression: Receive All, Undo Receipt, Undo Legacy, Cancel Remaining, manual Restore PO, Manual/Transfer Incoming, Stock Position, Forecast PDF/material/delivery workflows, Tracker, New EWP Requests, EWP Order, sign-in, and light/dark theme.

## Testing and limitations

- Static checks: JavaScript syntax, V1.13 file-preservation comparisons and ZIP validation. Browser-isolated mocked tests: `removed`, `cancelled`, `active`, `new` import paths and guard for reduction below received LF. **Actual V1.14 SQL has not been executed against your Supabase production database; live Postgres/RLS/concurrency behavior is pending deployment testing.**
- Pre-existing direct authenticated inventory/PO table updates remain possible in the legacy application; the new RPC provides atomic imports when this WEB UI is used, not a universal block against external direct table edits.
- Material matching remains governed by existing Forecast normalization. A valid legacy receipt line's stock-material identity is not silently renamed. No automatic Spruce, Forecast project, or EWP Order linking was added.

---

# EWP Management Portal — V1.13 WEB Purchasing Upgrade

**Release:** `EWP_Management_Portal_V1_13_WEB_FULL.zip` (October 21, 2026).  
**Canonical input:** V1.12 WEB full source ZIP. **Next WEB version:** V1.14.  
**Scope:** WEB only; no changes to EWP Connect iOS, existing iOS prototype, shared sales workflows, Tracking, or Forecast material/delivery algorithms.

## V1.13 approved improvements implemented

1. **PO-grouped Purchasing view:** Imported purchase orders appear as expandable parent cards with all their material lines. Open, Partially Received, Received, Cancelled Remaining, and Removed are clearly distinguished. Filter between Open (default), All, Received, and Cancelled/Removed. Fully received POs remain accessible with their receipt history. Manual/Transfer incoming is kept in a separate group.
2. **Remove/Cancel PO:** When no quantities have been received, *Remove PO* soft-removes the full imported PO, cancelling all its remaining lines without deleting the historical header/material metadata. When a PO has receipts, *Cancel Remaining* closes only the outstanding incoming; already-received amounts and On Hand remain intact. A fully received PO cannot be removed without first undoing receipts. A *Restore PO* action returns cancelled incoming LF to Open without modifying On Hand. This is intentional audit-preserving 'remove', not irreversible database row deletion. The PO number remains reserved to prevent accidental duplicate imports. To re-import, restore the PO first.
3. **Receive All Remaining:** One confirmation previews each outstanding material and its LF; one Postgres RPC transaction receives every open line and atomically increases each inventory On Hand balance. Receiving one line also uses an atomic RPC, replacing the fragile V1.12 two-step browser writes.
4. **Receipt ledger and undo:** New `purchase_receipt_batches` and `purchase_receipt_lines` tables record each new receipt and its lines. Undo individual lines or all remaining lines in a batch; reversal deducts On Hand, reduces received LF, records a reason, and fails/rolls back entirely if there is insufficient On Hand or another invariant fails. Receipt history remains visible even for completed POs. Same flow supports Manual/Transfer receipts.
5. **Historical receipts:** Any received LF created BEFORE V1.13 has no per-batch ledger, so it is identified separately as *Undo Legacy*; a guarded adjustment accepts LF and reason, can never subtract new ledger-tracked receipts, and checks On Hand. It is recorded in existing activity history. The old receipt's original exact time/batch cannot be reconstructed.
6. **Forecast integration:** Open incoming LF excludes cancelled LF. Existing Stock Owed, Projected Balance, and incoming-by-lead-time calculations continue to recalculate using this corrected Open LF. No project-level delivery or Spruce figures are altered.
7. **Preserved:** Portal, Tracking/Coordination, Forecast project imports/levels, shared Supabase RLS and sign-in, Sales requests, EWP Order, Edge Functions/Resend, and light/dark appearance. Only `forecast/app.mjs`, `forecast/db.mjs`, `forecast/index.html`, `forecast/styles.css`, HTML version/cache markers and release docs are touched by this update. No email Edge Function redeployment or iOS rebuild required for the Purchasing feature.

## Mandatory deployment order

**Back up the existing Supabase database and GitHub Pages repository first.** Ensure your **V1.12** schema/workspaces are in place; V1.13 is an *incremental* migration, not a replacement for prior setup. Never run archived cumulative SQL against the active database.

1. Run **`v1_13_purchasing_receipts.sql`** in the **existing Supabase project** via SQL Editor **before publishing the V1.13 site**. It adds PO status and cancelled LF columns, receipt history tables, authenticated read policies, and 5 atomic RPCs (`purchase_receive`, `purchase_reverse_receipt`, `purchase_reverse_legacy`, `purchase_close_po`, `purchase_restore_po`). Does not erase existing POs, receipts or inventory. SQL transaction rolls back if a statement fails.
2. Confirm the SQL succeeds: `select to_regclass('public.purchase_receipt_batches'), to_regclass('public.purchase_receipt_lines');` Verify both populated with table names. Optionally confirm new columns in Table Editor and RPCs via Supabase Dashboard. Do not manually edit new receipt tables.
3. Publish **all V1.13 WEB source files** to the existing GitHub Pages root, including new `forecast/` assets and updated cache-busting references. Hard-refresh the site.
4. With TEST material/PO data: (a) import PO with two or more materials; receive one line then use Receive All for remaining; (b) verify On Hand and received/open LF match; (c) undo one receipt line, then undo the rest of its batch; (d) verify On Hand and open incoming return; (e) remove a never-received PO, confirm it disappears from Open but appears under Cancelled/Removed; restore it; (f) partially receive another PO then Cancel Remaining, verify received On Hand is preserved; (g) verify historic pre-V1.13 Undo Legacy and nonnegative-stock protection with safe test data; (h) verify Received filter and Entry History.
5. Regression: Inventory availability and Stock Owed; project Forecast PDF import/level dates/deliveries; Tracking task-card flow and shared Settings; two Sales forms plus Resend notifications; light/dark and mobile. If new receipt tables fail to load, ensure you ran SQL first and hard refreshed the frontend. Supabase Edge Functions do **not** change in V1.13.

## Concurrency and limits

- Receipt, reversal, close and restore are single-server Postgres transactions with authenticated RPC access, row locks and quantity checks. Any failure rolls back its entire transaction, including inventory updates and receipt lines.
- Existing unrestricted authenticated direct PATCH capability on inventory and purchase rows remains from the old app to preserve manual inventory editing and legacy compatibility; therefore the new ledger does not eliminate the need to coordinate manual stock adjustments with incoming receipt reversals. Receipt reversal is intentionally refused if available On Hand would go negative.
- Import/update of an *existing* PO still uses the preserved V1.12 browser-side revision path (non-transactional across multiple rows), and should not run concurrently with receiving the same PO. The new bulk receive and undo paths are atomic; revision imports are not changed in this release.
- Legacy receipts are not backfilled into guessed per-batch records. The guarded legacy adjustment can be used only after checking original stock history and available On Hand.
- PO removal means reversible soft-archive. No existing PO/source file or historical receipts are physically purged. Cancelled/removed PO numbers cannot be reused as a new PO until restored.
- SQL and new Supabase RPCs have **not** been executed on the user's production database in this release; browser tests were isolated with mocked data. Live multi-user concurrency / RLS / data migration must be tested during deployment. Treat V1.13 as complete WEB source **pending production validation**.

---

# EWP Management Portal — Canonical V1.12 WEB Handoff

**Release:** `EWP_Management_Portal_V1_12_WEB_FULL.zip` (October 19, 2026).  
**Canonical source:** V1.11 WEB full ZIP supplied by user. **Next:** V1.13 WEB.  
**Scope:** WEB only. V1.3 Capacitor iOS remains a separate prototype and was not changed.

## V1.12 changes

1. **New EWP Requests:** Remove mandatory Spruce Code field from its form, payload, Submission History and Resend notification. Preserve existing `sales_requests.spruce_code` values/column if V1.11 SQL had been deployed. No other request requirements, attachment storage, task selection or history/email retry behavior should change. Its server-side `sales_validate_request()` no longer requires Spruce Code.
2. **Fourth Portal workspace: EWP Order** (`orders/`) fills the reserved bottom-right Portal slot. **All** shows Tracking, Forecast, New EWP Requests and EWP Order (two columns); **Sales** shows the two Sales workspaces in equal half-width cards on desktop. Shared navigation added on all five routes. Shared Supabase sign-in, header, Settings and light/dark styling continue.
3. **EWP Order fields in required order:** Layout Status (Reviewed / Not Reviewed - Proceed with liability on Customer), Spruce Code, Jobsite Address, Level, Ship Date (calendar), Ship Time (every 30 minutes 6:00 AM through 5:00 PM inclusive), Truck Type (COS / LR HIAB / Regular HIAB / Customer Pick-up), PO# (optional), Authorized Buyer, Special Notes (optional). All others mandatory; **Layout Status has no preselected default**. Special Notes placeholder is exactly `Enter floor sheathing, glue, exclude dropped header/posts here. Please be explicit.`
4. **EWP Order submission:** Browser required-field checks plus database CHECK constraints, modal confirmation preview with Back to Edit and Confirm & Submit, then INSERT to new `ewp_orders` table and POST to new `ewp-order-email` Edge Function. Email to existing `SALES_NOTIFY_TO` (`schung@griff.ca` intended). Confirmation modal cannot send twice; if email fails after a saved row, do not resubmit — use Submission History → Retry Email. Order history shows team submissions, email states and retry. Plain-text and escaped-HTML Resend messages contain exactly those ten fields plus verified submitter email and a protected Portal deep link. No attached files for EWP Order.
5. **No project linking:** Do NOT create a Tracker project, Forecast level, delivery or Spruce order automatically. `ewp_orders` is independent by agreement. Future integration is deferred.
6. **Backend migration:** `v1_12_ewp_orders.sql` is incremental over V1.10 and is safe **whether V1.11 SQL ran or not**. It adds shared ATS if absent, fixes original V1.10 JSONB choice validation by replacing `sales_validate_request()` with version *without* mandatory Spruce Code; preserves the optional V1.11 spruce column and older request values if present. Creates an independent RLS-protected `ewp_orders` table, insert attribution, and atomic `ewp_order_claim_email` retry RPC. Do not rerun V1.10 initial schema or require V1.11 patch before V1.12.
7. **Email function deployment:** **Redeploy** `sales-request-email` to omit Spruce Code from new request emails; **deploy** new `ewp-order-email`. Both use the same four already configured Resend-related secrets (`RESEND_API_KEY`, `SALES_EMAIL_FROM`, `SALES_NOTIFY_TO`, `SALES_PORTAL_URL`) plus existing Supabase Auth credentials. `supabase/config.toml` now includes both functions with JWT verification enabled. Orders use distinct provider idempotency keys `ewp-order-<uuid>`.

## V1.12 deployment order (company account; not done in this source build)

1. Back up GitHub Pages source and Supabase database. Verify original V1.10 sales table and email function are installed. If V1.11 was not deployed, **skip V1.11 SQL** and use V1.12 SQL directly; V1.12 carries forward its needed ATS/validation fixes. If V1.11 was already applied, run V1.12 as normal.
2. **Run** `v1_12_ewp_orders.sql` in the existing Supabase SQL Editor once. Confirm `ewp_orders` exists, `ewp_order_claim_email` exists, and shared Tasks still include ATS. Legacy sales requests and legacy spruce values must remain available. The SQL is idempotent for normal repeat execution.
3. Using the configured Supabase CLI/project, deploy BOTH functions from this complete ZIP: `supabase functions deploy sales-request-email` and `supabase functions deploy ewp-order-email`. Maintain `verify_jwt=true`, verify Resend sender/test restrictions and `SALES_NOTIFY_TO=schung@griff.ca` (email is accepted by Resend, not guaranteed delivered). Verify `SALES_PORTAL_URL` is the GitHub Pages site root ending in `/`.
4. Publish all web files to the existing GitHub Pages root, including new `orders/` and changed navigation and cache-busters. Hard-refresh **all five routes**; verify shared authentication and no redirect loop from `orders/` after sign-in.
5. New EWP Request test: submit a request **without Spruce Code**, select ATS, verify database insert and email content (no Spruce Code), optional PDF, Submission History and retry. If V1.11 SQL ran, verify old spruce values still stored.
6. EWP Order test: all eight mandatory fields required, no auto-default Layout Status, optional PO#/notes blank accepted, dropdown values exact, calendar and 23 time options inclusive, preview back/edit/outside close, confirmation inserts *one* row and sends one email. Inspect `schung@griff.ca` inbox and email subject/body. Test failed notification + history Retry; check another signed-in team member can see order history. Test light/dark and mobile.
7. Regression-test Forecast (quantities/dates/delivery/purchasing), Tracking (task cards/Coordination/filters), shared Settings, authentication, All/Sales portal cards, and New EWP Request private attachments. Live production Supabase/Resend QA not claimed in this source build.

## Verification and known limits

- **Completed isolated checks:** Node parsed every JS/MJS module; TypeScript transpilation parsed both Edge Functions; all five HTML pages have unique element IDs and navigation links; Chromium mocked-DOM tests passed Portal All (4 cards) / Sales (2 cards), all 10 ordered form fields, exact 23 Ship Time choices, blank required-field block, modal review/Back to Edit, exactly one mocked order save/email, Submission History, and New EWP Requests submission with ATS **without Spruce Code**. Original Tracker and Forecast calculation files checked byte-for-byte identical against V1.11. ZIP CRC tested after packaging.
- The Chromium test uses isolated in-page module mocks rather than live HTTP navigation, because the container browser blocks localhost/public navigation. None of these checks proves production Supabase SQL migration, RLS behavior with multiple accounts, Resend receipt or GitHub Pages deployment.
- `ewp_orders` is not tied to existing project data and does not reserve actual shipping capacity. Layout Status text is captured verbatim; the option mentioning customer liability does not automatically create legal indemnification.
- Email functions protect credentials server-side, verify Supabase Auth users, atomically claim rows and retry up to 5 attempts; exactly-once email delivery cannot be guaranteed across all provider failures. Same team-wide read access design as current New EWP Requests; assess permissions before inviting external accounts.

---

# EWP Management Portal — Canonical V1.11 WEB Handoff

**Release:** `EWP_Management_Portal_V1_11_WEB_FULL.zip` (October 16, 2026).  
**Source:** V1.10 WEB full package, preserving V1.9 Forecast and V1.5 Coordination logic. **Next: V1.12 WEB.** iOS V1.3 Capacitor prototype unchanged.

## V1.11 changes

- **Sales Request form:** mandatory free-text **Spruce Code** (up to 80 characters) immediately after Customer and before Project Name/Address; saved as `sales_requests.spruce_code` and displayed in Submission History and notification emails. Existing pre-V1.11 requests continue to display with a legacy/blank Spruce Code, not deleted or overwritten.
- **Shared Tasks:** append ATS to `tracker_settings.tasks` JSONB via incremental SQL. Sales request multi-select uses existing Settings-driven checkbox rendering, so ATS appears in the Sales tool and as a work-item choice in Tracker. Existing names are preserved; at least one task still required.
- **Renaming:** user-visible Sales Requests → **New EWP Requests** across all four navigation bars, Sales page and Portal card. Existing `/sales/` URL, `sales_requests` table, storage bucket and deployed function identifier remain unchanged.
- **Portal:** All / Sales toggle inside the authenticated homepage. Default All displays two half-width cards on the first row (Tracking, Forecast) and a half-width New EWP Requests card in the first position of the second row, leaving the second slot free for a future fourth workspace. Sales hides just the two non-Sales cards; the remaining Sales card **never stretches** to full width on desktop. Filtering the Portal does not grant/revoke any app permissions or hide navigation links.
- **Database patch:** **run `v1_11_sales_spruce_ats.sql` after V1.10** and before uploading V1.11 website. Adds nullable `spruce_code` to preserve historical rows; before-insert validation requires it for all NEW submissions. Also repairs earlier JSONB vs ANY validator bug. Original `v1_10_sales_requests.sql` packaged here is corrected for **fresh installation only**; do not rerun on an upgraded production environment.
- **Function:** redeploy V1.11 `supabase/functions/sales-request-email/index.ts` (same `sales-request-email` function name) to include the Spruce Code in Resend notification body. Four existing secrets remain unchanged. Email has not been independently confirmed delivered in production.

## V1.11 verification (isolated, not live)

- Tested the Portal cards in headless Chromium using locally injected styles/DOM: All view showed 577 × 156 px cards in two columns, with New EWP Requests on the second row; Sales view displayed only New EWP Requests at the exact same width and height. Dark-mode styles were also rendered.
- Tested Sales form field ordering and mandatory Spruce Code validity in isolated Chromium. Mocked a submission with ATS checked: payload included `spruce_code`, the selected ATS task, Customer, Sales, Phase and due date. Submitting no tasks was correctly rejected. Email response was simulated; no real notification was sent.
- All `.js` and `.mjs` files passed Node syntax checks; all four HTML pages had unique DOM IDs and V1.11 labels. ZIP integrity tested after packaging. Supabase SQL migration and real Edge Function email were **not executed** in this environment.

## Protected behavior / validation

Preserve existing V1.10 Sales authentication, RLS, private attachments, Submission History, email retry and idempotency; V1.9 date editing, Forecast parsing/purchasing; V1.5 task Coordination; V1.8 shared Settings and light/dark theme. **Test on live Supabase/Resend before employee-wide rollout**. Static/sandbox tests are not proof of production email delivery or SQL correctness on the company's database.

See `SALES_EMAIL_SETUP.md` for the precise upgrade order. No full-schema migration, no changes to Forecast/Tracker calculations.

---

# EWP Management Portal — Canonical V1.10 WEB Handoff

**Release:** `EWP_Management_Portal_V1_10_WEB_FULL.zip` (October 14, 2026).
**Parent baseline:** V1.9 WEB; V1.3 Capacitor iOS demo remains unchanged. **Next:** V1.11 WEB.
**REQUIRES new incremental SQL and deployed email Edge Function**. See `SALES_EMAIL_SETUP.md` before deployment; never publish Resend/service-role secrets to GitHub Pages.

## V1.10 — fourth Sales Requests tool

- Adds fourth `sales/` workspace accessible from Portal and three existing navigation bars. Reuses existing portal Supabase authentication, dark/light theme and shared Settings. No TC project created by submission.
- Sales form: Customer, Project Name/Address, Sales dropdown, Phase dropdown, Task multi-select checkboxes (>=1), and Requested Due Date are mandatory. Instructions and Drawings/Attachments are optional. Sales, Tasks and Phases source the same `tracker_settings` record; V1.10 SQL adds `phases` column with Awarded/Bidding defaults. The Project Tracking Phase dropdown/filter/editor now uses that same shared Phase list; existing phases remain available on old projects. Shared Settings exposes Phases across all tools.
- Supabase `sales_requests` rows protected by RLS; authenticated team can read all submissions, insert their own, not erase or fake notification status. The request is saved before sending email. Submission History displays saved requests, email status and retry. Private Supabase Storage bucket stores optional PDF/JPG/PNG files, and email links to an authenticated request instead of attaching drawings. Limit 10 MB/file / 30 MB/request. Confirm storage permissions fit your employee access policy.
- Authenticated Edge Function `supabase/functions/sales-request-email/index.ts` sends via Resend API to the configured recipient `schung@griff.ca` (environment variable `SALES_NOTIFY_TO`). Sender must be a verified domain/address set in `SALES_EMAIL_FROM`; never assume the recipient may be used as a sender. Server verifies Supabase user, atomically claims each request via SQL RPC, idempotency key prevents common duplicates, logs success/failure. The server cannot start delivering email until credentials, verified sender and the Edge Function are configured by your company.
- No changes to Forecast quantities/PDF/Spruce/deliveries, existing Tracker task split/merge/Coordination or project-number logic; no new iOS build. Historical SQL remains under `sql/archive/` and current V1.6 migration remains at root.

## Deployment/testing status

1. Back up V1.9 web and Supabase. Apply `v1_10_sales_requests.sql` once; complete setup in `SALES_EMAIL_SETUP.md`, including Resend verification/secrets and Supabase Edge Function deploy; then replace web source on GitHub Pages.
2. In Settings verify Sales, Tasks and Phases. Submit with all required fields, first without attachment then with PDF; inspect email receipt, Submission History and linked private attachment. Verify pending/failed retry and dark mode. Test existing Tracker phase edit, task moving to Coordination, Forecast dates and purchasing unchanged.
3. Offline: JS syntax verified; static DOM IDs unique; isolated mocked Chromium form submission required-field, checkbox, email invocation and history passed. **No live Supabase/Resend email, Storage or production RLS testing**; these are required before company rollout. Database SQL was authored but not executed here.

---

# EWP Management Portal — Canonical V1.9 WEB Handoff

**Release:** `EWP_Management_Portal_V1_9_WEB_FULL.zip` (October 14, 2026).  
**Parent baseline:** V1.8 WEB FULL, with shared Supabase database, unified typography/settings/headers and dark theme.  
**Next release:** V1.10 WEB (continue sequential V1.8 → V1.9 → V1.10 unless the user requests otherwise).  
**Backend migration: NONE**. V1.9 is a date-editing and scrolling frontend-only release.

## V1.9 changes — Projects & Materials

1. **Replace matrix header Edit buttons with interactive delivery dates.** In collapsed projects, clicking the date following **Next** opens a dialog with **every undelivered level** in that project (including undated legacy levels). Each level has its own date input, and one **Save Dates** action saves changed dates. Fully delivered levels never appear in the dialog. In expanded projects, the date next to the individual level name opens the same dialog containing **only that level**. Fully delivered expanded level dates remain visible but cannot be edited through this interaction. A pencil icon and focus-visible styles make interactive dates clear in both Griff light and dark themes. Tracking/Manage/Expand/Collapse functionality is retained.
2. **No change to Forecast materials and delivered records.** Only `levels.estimated_delivery_date`, `levels.updated_at`, `levels.version` are PATCHed for changed, non-delivered levels. Project metadata, default date, revisions, quantities, exclusions, Spruce orders, physical delivery records, inventory and purchasing line items are not edited. Forecast's next date, weekly/monthly forecasts and lead-time purchasing recalculate on the normal `syncFromCloud()` path. Date modifications are logged to existing `activity_log` via the existing `update_forecast_date` action. The legacy `Edit Project` dialog code is retained internally to avoid risky deletion of functionality but its matrix header **Edit** entry buttons are removed per request. Forecast Manage Level still has its own existing delivery date control.
3. **Concurrent changes:** Before saving, re-read current Supabase rows and check that each target level remains active, undelivered and unchanged since the dialog opened; optimistic version conditions protect each PATCH. Save issues are reported and shared records refreshed. **Note:** As there is no new database RPC/transaction, a multi-level Save applies individual level PATCHes in sequence. A network failure partway through can leave earlier dates saved: the interface warns clearly and requests a refresh/review of remaining levels. Live concurrency under a delivery happening during the brief PATCH interval still requires real-user verification; no claim of fully atomic multi-row transaction.
4. **One regular page vertical scrollbar.** Remove Forecast material matrix's `68vh` fixed maximum height and internal vertical scrolling; retain left/right horizontal matrix scrolling, including the existing top horizontal scrollbar. Remove the artificial 430px internal scrolling on Tracker Follow-up's selected-project list. Other everyday Portal/Tracking/Forecast pages remain natural document scrolling. Native combo dropdowns, the Settings overlay, auth overlays, and modals may still scroll internally when necessary to fit shorter screens, since those are not additional page-scrolling regions. Root body scroll remains available.
5. **Consistent V1.9 headings:** Three HTML pages and resource cache tags advance to `V1.9` and `?v=1.9`. The existing V1.8 shared theme, Settings, identity, navigation typography and native iOS V1.3 prototype are not changed.

## Verification and known limitations

- JS syntax checks for all JavaScript modules passed; HTML uniqueness checks passed for all three routes; no new SQL files or database changes.
- Isolated headless Chromium tests (mocked Supabase APIs, **not** company data) covered collapsed two-level editor excluding a fully delivered third level, expanded one-level editor, persistence of changed dates, audit event calls, rejected stale versions, and restoration of normal page-height matrix scrolling with horizontal overflow intact. Dark-mode date-link style exists. All three pages keep the same V1.9 masthead.
- **Not verified against production:** Real Supabase authentication/RLS, live activity logging, concurrent deliveries or two-person edits, end-to-end PDF import/Inventory and actual GitHub Pages deployment. Test before team rollout. No SQL needed when upgrading from properly migrated V1.8.

## Deploy V1.9

1. Back up the existing V1.8 website and Supabase records. Keep your existing Supabase URL, keys, schema and existing applied migrations intact.
2. Replace all GitHub Pages repository root files with the contents of the full V1.9 ZIP; include updated Forecast `app.mjs`, `index.html`, `styles.css`, shared `theme.css`, and Tracker `styles.css`. Hard-refresh Portal, Tracking and Forecast.
3. In Forecast → Projects & Materials, test one collapsed project (including mixed delivered/not delivered levels), click **Next** date, change multiple outstanding dates and save; expand a project, change just one level date, and ensure delivered levels are not editable. Confirm the Next date, 6-week Forecast, Purchasing and Entry History all reflect edits. Test from a second staff account and in dark mode.
4. Scroll a long matrix and Tracking Follow-up: the browser should have one vertical page scrollbar; matrix horizontal scroll still works. Regression-test Tracking tasks/Coordination, Forecast PDF/manual entry, Spruce/delivery, Inventory, and the shared Settings/Supabase header.

---

# EWP Management Portal — Canonical V1.8 WEB Handoff

**Release:** `EWP_Management_Portal_V1_8_WEB_FULL.zip` (October 14, 2026).  
**Source baseline:** V1.7 WEB FULL (all three pages + Supabase backend, no iOS changes).  
**Next release:** V1.9 WEB.  
**No new SQL migration.** Do not modify Supabase schema or rerun historic migration scripts solely for V1.8.

## V1.8 confirmed requirements and implementation

1. **Identical typography across Portal, Project Tracking and EWP Forecast:** Shared `theme.css` typography tokens (`--ewp-font`, body, heading, form/control, label scales). Identical Inter/system font stack and matching page H1 `38px` at 1400px (responsive clamp), weight 850, line-height, tracking. Matching semantic styles for header kicker, version text, section headings, nav tabs, and controls. Compact work-item cards and dense material tables retain smaller intentional data-specific sizes while using the same family.
2. **Consistent header action layout:** Three pages have the same account/email/sign-out chip, a color-coded Supabase connection pill, Refresh, and Settings button order and sizing. Forecast's redundant **header** `+ Add Project` button is removed; **Add Project tab is unchanged**. Project Tracking retains its Board/List `+ Add Project` actions. Forecast header Refresh calls existing cloud synchronization; Tracker retains existing cloud Refresh. Portal's Refresh runs an authenticated light-weight `tracker_settings` query; only reports **connected after a successful response**. Portal does not claim *live realtime subscribed* without starting a realtime channel; Tracker and Forecast retain their subscribed-only `· live` indicators.
3. **One Settings implementation on all three routes:** New `shared-settings.mjs` renders the exact same dialog and handlers for Sales Names, Assignee Names, Tasks and Appearance on Portal, Tracking, and Forecast. Uses the existing authenticated Supabase `tracker_settings` REST read/write via `tracker/cloud.mjs`'s new `loadTrackerSettings` export and existing `saveTrackerSettings`. No duplicate settings list, new database table, or new permissions; uses same id `global` and list names `sales`, `assignees`, `tasks`. An add/remove reads the latest settings first, persists all three arrays, then refreshes. List values are rendered with DOM text nodes (not HTML injection). Tracker's original Settings `view-settings` markup is retained as an unreachable compatibility shell for legacy `app.js` DOM bindings; the visible Settings button instead opens the unified modal. Shared themes remain stored locally in the same V1.7 key. Changes in the same tab notify the relevant workspace to refresh from Supabase; other tabs get a browser storage signal and regular Realtime/foreground refresh.
4. **Full dark-mode readability update:** Extended `theme.css` to fix light-only stripes in the material matrix; overdue delivery schedule rows; negative purchasing/inventory columns; purchase dialogs, alternate table rows, status and metadata chips, editable/readonly inputs, native date picker calendar icons, Follow-up lists, and project task cards. Olive/charcoal branding and Pending amber, In Review blue, Delivering green retain semantic meaning. Kept a readable light theme and high-density tables.
5. **Protected existing behavior:** Supabase auth/API URLs/keys, RLS, Realtime setup, Tracker task drag/merge/Coordinator workflow, existing TC number generation, Forecast PDF/manual material import, purchase parsing, inventory/lead-time calculations, material-date rules and deliveries unchanged. Two minimal Forecast `app.mjs` handlers wire header Refresh and settings refresh. Tracker `app.js` only wires shared Settings and updates on cross-tab settings changes. Portal session setup additionally verifies database reachability for its status pill. No backend changes.

## Verification and limits

- Syntax checks passed for every 15 JS/MJS module (including new `shared-settings.mjs`) and all three HTML files have unique IDs.
- Isolated headless Chromium DOM/CSS interaction tests using **mocked Supabase settings** confirmed that all three Settings dialogs load/submit shared list values, Light/Dark theme changes, and **all three H1 computed fonts are identical** (`38px`, `850`, identical family/line-height at 1400px).
- Isolated computed-style tests confirm dark row/background pairs: matrix alternate row `rgb(44,50,41)` / text `rgb(240,238,231)`; overdue `rgb(73,56,37)` / text `rgb(255,211,138)`; purchase shortage `rgb(75,40,38)` / text `rgb(255,196,190)`. Static mock screenshots are not a production/live-site verification.
- All previous Forecast and Tracker domain logic retained except event hookups above; ZIP integrity and source diff verified.
- **Limit:** Browser policy here blocks local/file URL navigation (`ERR_BLOCKED_BY_ADMINISTRATOR`), so full production-like application page boot, live Supabase, RLS, real-time events, PDF import and SQL are **not** certified by this release's tests. Run live smoke tests after deployment.

## Deploy

1. Back up the current V1.7 GitHub Pages repository. Keep your Supabase database untouched.
2. Replace the website files in your existing GitHub Pages **root** with the contents of this V1.8 package, including `shared-settings.mjs`, updated `theme.css`/`theme.js`, and all three page HTML files; do not put the extracted folder one level down.
3. Hard-refresh Portal/Tracking/Forecast (cache query versions changed to `?v=1.8`). Sign in on Portal and confirm the status pill only claims Connected when network actually works.
4. Open Settings on EACH page, verify identical Sales Names/Assignee Names/Tasks/Appearance; add a temporary test entry and remove it, then ensure Tracking/Forecast dropdowns refresh. Confirm the dark Forecast material matrix, overdue row, projected shortage, dates, dialogs, Follow-up and board. Check all three pages in Light mode too.
5. Regression-test Tracker task Queue → In Progress → Coordination / combined In Review, Forecast manual entry, PDF import, Project # cross-link, and one-way Forecast → Tracking creation. No new SQL for V1.8; when upgrading from older versions, historical V1.4–V1.6 SQL prerequisites still apply.

---

# EWP Management Portal — Canonical V1.7 WEB Handoff

**Release:** `EWP_Management_Portal_V1_7_WEB_FULL.zip` (October 13, 2026).  
**Source baseline:** V1.6 WEB FULL, preserving V1.5 task workflow and V1.6 Forecast intake and calculations.  
**Next:** V1.8 WEB. **Scope:** UI consistency, dark theme and removal of redundant Tracker summary counters; **no SQL migration**.

## V1.7 changes

1. **Consistent Griff page headers.** Project Tracking uses the same account chip, sign-out and Supabase connection pill treatment as Forecast rather than a separate cloud strip. Tracker's `#trackerCloudMessage` is now placed within the page header and reports connected/error state; green connected text includes `live` only after the Realtime channel actually reaches `SUBSCRIBED`. An explicit Refresh button remains in the Tracker header, and Settings remains clearly visible beside it. Signed-in email derives from the **existing Supabase session**, not a new account system.
2. **Removed duplicate Tracker summary counters:** Deleted the row of Queue/In Progress/Coordination/Completed and Next Project Number cards entirely. Also removed the tiny numeric bubbles beside board-column names, per user's request. The filter-result count (e.g. '2 projects') remains useful; column headings, drag zones, card data, filters and task behavior remain the same. Internally the next TC number generator still runs when creating projects; only the dashboard number was removed.
3. **Settings in both workspaces.** Project Tracking Settings now includes an Appearance control before existing Sales, Assignees, Tasks settings. Forecast adds a prominent Settings button in its header, opening a modal with the same Appearance control. Both offer Light and Dark themes. This is a UI-only preference saved as `ewp_management_display_theme_v17` in localStorage on the browser origin, shared by homepage, Tracker and Forecast. Changing theme in one open tab also updates other tabs via `storage` events. Theme is *not* stored in Supabase and is therefore not automatically shared to a different device or browser.
4. **Unified, accessible dark styling.** New common `theme.js` and `theme.css` are included at the portal root and loaded by all three HTML entrypoints. Colors preserve the supplied Griff olive/charcoal palette and semantic Coordination Pending/In Review/Delivering status colors. Dark backgrounds, forms, search, cards, tables, modal dialogs and the landing portal are styled to avoid light flashes. Default remains Light. `theme.js` runs in the document head to set `data-ewp-theme` early.
5. **Scope protections:** No edits to V1.6 Forecast `app.mjs` algorithms, data parser files, Supabase API client, migrations, RLS, authentication implementation, project task SQL or work-item drag logic. Tracker JavaScript changes only wire the new header and remove display-only counter writes; no new database fields. Existing V1.6 SQL files remain packaged for new installations, but **do not run any SQL just for V1.7**.

## Verification / deployment

- 26 V1.5 Tracker mock-browser workflow assertions still pass: independent task movement, partial/full Coordination merge, selective reopen, date inheritance and zero JavaScript exceptions.
- V1.6 Forecast mock-browser tests still pass: Sales and types, Others, manual entries, SFD/undated demand, Forecast-created Delivering and preservation of pre-existing Tracker status; zero JavaScript exceptions.
- Separate UI mock-browser tests passed: removed counts, theme controls in both Settings locations, Light/Dark update, Forecast Settings modal and shared browser preference across Tracker, Forecast and Portal. Dark Tracker board and Forecast Settings dialog visually reviewed; light and dark use same Griff accents.
- JavaScript syntax checked and full ZIP contents validated. **No live production Supabase/Chrome-Safari deployment was tested here.**
- To deploy: back up the V1.6 website, then replace the complete GitHub Pages web root files with V1.7 files (especially `theme.js` and `theme.css`). There is no V1.7 SQL execution. A browser hard-refresh may be needed if GitHub Pages/clients cache old CSS/JS. Test signed-in status, Forecast dialog, theme retention across pages and board tasks on live data.
- If upgrading directly from a version earlier than V1.6, consult the V1.6 migration section below for required Supabase SQL *before* deploying this frontend. Do not rerun prior migrations that have already been applied.

---

# EWP Management Portal — Canonical V1.6 WEB Handoff

**Release:** `EWP_Management_Portal_V1_6_WEB_FULL.zip` (October 13, 2026).  
**Baseline:** canonical V1.5 WEB; all V1.5 independent-task/Coordination workflows and shared project IDs preserved.  
**Scope:** WEB only (Forecast functionality, Tracker-aware entry, legacy SQL organization). Capacitor iOS demo remains V1.3. **Next version: V1.7 WEB.**  
**Deployment prerequisite:** Back up the Supabase database and GitHub repo, make sure V1.4 and V1.5 SQL migrations were previously applied, then **run `v1_6_forecast_coordination_intake.sql` ONCE before uploading the V1.6 frontend.** Do not run historical setup SQL.

## V1.6 implementation and decisions

1. **Same Sales list as Tracker.** Forecast Add Project AND Edit Project now load `tracker_settings.sales` from the SAME Supabase shared team settings, plus salesperson names on existing project records, matching the Tracker's exact Sales-choice behavior. Changing settings in Tracker will flow into Forecast on the next shared sync/reload/focus. If Forecast encounters an existing saved name no longer in settings, it retains that name as a valid displayed selection so old records are not discarded. Tracker-owned project metadata remains read-only in Forecast. If the settings request fails, Forecast's existing normal cloud sync shows an error instead of pretending the new list is current.
2. **Same Project Type choices:** `SFD`, `Multi`, `Others`, with optional detail input for Others. `tracker_project_type` stores the precise type so it can round-trip with Tracking. Existing legacy database `projects.project_type` continues using only `sfd`/`multi` per the existing DB constraint; Others uses `multi` for that legacy internal column. In the UI and Tracker it remains `Others`, never displayed as Multi. This avoids changing existing schema/check constraints and keeps old Tracker code compatible.
3. **SFD/Multi/Others forecasting parity:** All 3 can use the 6-week package schedule, 6-week material demand, monthly material outlook, purchasing, Spruce, deliveries, inventory, manual entry and PDF imports. Removes the historical rule excluding SFD from dated forecasts and the SFD-only purchasing buffer. For **new or revised** Forecast entries, each level requires a delivery date. Existing undated levels are NOT deleted or forcibly dated: the Delivery Forecast shows an Unscheduled warning by project/level, and undated outstanding material is counted as immediate/lead-time purchasing exposure, not silently ignored. Inventory columns/CSV show **Dated Forecast** and **Undated Demand** rather than type-specific buffers. Forecast edit dialogs preserve legacy undated levels on unrelated edits; date editing asks for a date.
4. **PDF-free manual original Forecast creation.** New `+ Enter Materials Manually` button in Add Project reveals the existing Step 3 level/material editor without a PDF. User can add/remove multiple levels and enter material/positive total LF, schedule estimated dates, preview, then run the EXACT same confirmation and save/revision flow as imports. The old Spruce-order Manual Entry option remains separate and unchanged. Adding material forecast to an existing Tracker project uses the same shared Project # and preserves Tracker authority.
5. **One-way project creation.** A genuinely **new** Forecast project creates one shared `projects` row with `tracker_status='delivering'` and displays in Tracker's Coordination→Delivering, bypassing the legacy trigger's spurious `Assign task` placeholder. The supplied one-time SQL changes **only** `tracker_initialize_work_item()` so it skips a placeholder specifically for Forecast insertions marked Delivering and with no Tracker phase. Tracker-created projects still start in Queue with their own tasks and no Forecast materials. **Existing projects (including first Forecast imports from Tracker) preserve their existing Tracker statuses**, work items and metadata, regardless of whether Forecast import uses a PDF or manual entry. Existing imported Forecast revisions also preserve workflow. No new tables or user credentials are introduced.
6. **SQL cleanup:** Historical SQL scripts that were cluttering the active project root were relocated byte-for-byte to `sql/archive/` (Phase 2, optional realtime, V1.2, V1.4, V1.5, Forecast V0.26). No historical scripts are executed as part of cleanup; no live table/data deletion. The only *new* executable V1.6 script in root is `v1_6_forecast_coordination_intake.sql`. `sql/README.md` gives the exact path and migration order. When updating your GitHub Pages repository, remove superseded SQL files from their OLD root locations once safely archived as in this ZIP; this affects Git source files, NOT live Supabase records.
7. **V1.5 Tracker regression preserved:** Drag linked work items separately through Queue/In Progress/Coordination, automatic one-card In Review merge once the last task arrives, selective reopen, due-date inheritance, default Queue on new tasks, unchanged Follow-up and color filters. Tracker gets only a minor zero-task Forecast-card label/safeguard: it no longer pretends Forecast-created Delivering projects have a drawing task, and asks the user to add a task in Edit Project before dragging such a project back on-plate.

## Important operational precautions

- **This is not a tested live-Supabase deployment.** Browser tests use a mock of the shared Supabase tables; SQL was reviewed statically, not executed against a real database. Back up live data, run SQL in Supabase, check for success, and then deploy to GitHub Pages. Do not push this frontend first.
- V1.6 new Forecast project insertion + several related level/material REST writes are still the pre-existing multi-request implementation, not an all-or-nothing server transaction. The client attempts cleanup on failure; refresh and verify if connectivity drops midway. For complex future workflows a transactional Supabase RPC would be a separate project.
- Do not rerun historical `phase2_migration.sql` or `supabase_v0_26.sql`; these are archived for disaster recovery/documentation. If V1.5 migration wasn't applied, apply `sql/archive/v1_4_legacy_task_status_reconciliation.sql`, then `sql/archive/v1_5_atomic_task_coordination.sql`, then the V1.6 SQL, after assessing which have already been run.
- `tracker_settings` requires the authenticated team's existing RLS access; no credentials/API endpoints are changed.
- Keep Project # unchanged once levels exist; the shared project record remains one row for web and future iOS.

## Verification performed here

- `node --check` on all 13 JS modules (success).
- Mocked browser tests: settings Sales options; type dropdown SFD/Multi/Others; Others metadata classification; dated Other project in monthly schedule; undated SFD warning and purchasing demand; PDF-free manual Step 3, review and save; new manual Other project saved as Delivering with shared type details; adding original materials to a Tracker project without changing In Progress status; browser errors none. No native PDF parsing regression was triggered in this mock.
- Re-ran all 26 V1.5 mocked headless Chromium Tracker workflow assertions successfully (linked tasks, partial/full Coordination, reopen, inherited dates, no JS errors).
- ZIP file integrity, file references, and source/handoff preservation verified when packaging.

## Quick company-side rollout and acceptance checklist

1. Back up live Supabase and repo; ensure v1_5 RPC migration exists. In Supabase SQL Editor execute `v1_6_forecast_coordination_intake.sql` once; confirm success.
2. Replace web files at GitHub Pages repository root with V1.6. Historical SQL from old root folders can be deleted there because they now reside in `sql/archive/`.
3. Open Tracker Settings, confirm Sales list; open Forecast Add Project, compare Sales dropdown and SFD/Multi/Others choices. Change a Sales option in Tracker Settings and verify Forecast refresh picks it up.
4. Use a TEST TC# to create an Others project via Manual Entry with one dated level and positive material LF; verify it appears once in Tracker Coordination under Delivering and NOT as an Assign Task/Queue item.
5. Create a separate test project in Tracker with two tasks; open that TC# in Forecast, manually add a dated level; verify Tracker's Queue/In Progress remains exactly as it was. Test the PDF import path separately.
6. Confirm one existing SFD project with a dated level now appears in 6-week/monthly schedules. Verify older undated SFD projects remain visible in the Unscheduled warning and counted in purchasing.
7. Regression: Task 1 drag to Coordination while Task 2 remains In Progress; Task 2 drag merges cards In Review; reopen only one task. Verify Spruce partial orders, purchase PDF/Excel import, forecast revision reconciliation, Follow-up and permissions before broad rollout.

---

# EWP Management Portal — Canonical V1.5 WEB Handoff

**Release:** `EWP_Management_Portal_V1_5_WEB_FULL.zip` (October 13, 2026).  
**Baseline:** V1.4 WEB (preserved source/handoff below). **Next version: V1.6 WEB.**  
**Scope:** Project Tracking web UX and task-to-Coordination workflow, NOT Forecast calculations / parsers / Supabase shared records / iOS.  
**Required:** Back up Supabase, then run `v1_5_atomic_task_coordination.sql` exactly once BEFORE uploading the V1.5 web files. This replaces existing task-move RPC atomically and reconciles older all-Done active projects. It requires prior V1.2 project-status and V1.4 reconciliation migrations; do NOT rerun old setup SQL scripts.

## V1.5 decisions implemented

1. **Direct task drag into Coordination.** Task cards can move Queue ↔ In Progress and each independently into Coordination. The latter persists `tracker_work_items.status='done'` while other linked cards stay in their own column. Partial task cards in Coordination display task name / Task N of M / arrival progress, read-only `In Review`, and are draggable back to Queue or In Progress. The green Finished Tasks shelf, Move to Coordination action and Mark Done/Start/Reopen card buttons from V1.4 were removed.
2. **Automatic visual merge.** When the **final** work item moves to Coordination, a single Supabase RPC transaction records task Done **and** atomically changes parent `projects.tracker_status` to `in_review`. Board then renders ONE combined Coordination card (not duplicated rows), preserving ALL original task records / assignees / dates / TC# / Forecast data. Subsequent Pending, In Review, Delivering, and Completed operate on that same project-level card; Completed still means fully delivered, never just that drafting ended.
3. **Reopening.** Drag a partial Coordination task back out to resume that individual task. Drag a combined project card back to Queue/In Progress to choose which task to reopen; other completed work items remain Done and reappear separately in Coordination. No data merging or deletion.
4. **New-project task form:** remove Task Status (new tasks always saved as queue) and `↺ Use project due date`. Task date automatically shows/inherits the project due date, saves NULL for inheritance, and follows future project-date changes; typing a task-specific date overrides it, and **clearing the custom date restores inheritance automatically**. Edit-project form retains Task Status for maintenance; a last-task edit to Done also promotes the overall project to In Review.
5. **Filters/counts:** Coordination color/status quick filters include individually finished In Review work items, as well as combined project statuses. Each column badge counts unique project numbers in that column, not total tasks. Search/List/Follow-up retain one project-level record; customer-sales compact spacing retained.
6. **No Forecast domain edits.** `forecast/app.mjs`, parsers, `.mjs` dependencies, styles and auth/backend keys unchanged; only visible masthead version and cache-busting refs changed on Forecast and Portal. Griff branding remains. iOS Capacitor stays frozen at demo V1.3.

## V1.5 test and rollout

- Automated tests: JS syntax; static references; mocked headless Chromium for Queue→In Progress→partial Coordination→automatic combined Coordination, reopen/split, due-date inheritance and new task statuses; static SQL review. **Real Supabase deployment/test cannot be performed in this environment.**
- Back up the existing Supabase project and GitHub Pages files. If V1.4's `v1_4_legacy_task_status_reconciliation.sql` was not applied, run that first. Run `v1_5_atomic_task_coordination.sql` once in SQL Editor and check success.
- Upload *all* contents of V1.5 ZIP to GitHub Pages repo root (not a nested versioned directory). Refresh browser, log in, create a TEST project with 2 work items; both start Queue. Drag one to In Progress and to Coordination; it should show ONE task (1/2) while the other remains on-plate. Drag second to Coordination; both collapse to ONE In Review project card. Drag combined card back to In Progress and select Task 2; verify Task 1 remains coordinated. Then test Coordination pills and Forecast link.
- Do not use this build as proof of tested live Supabase. The SQL is needed for concurrency-safe last-task aggregation; deploying frontend without it can leave server project statuses stale.
- **Not included in V1.5 (separately discussed):** shared Forecast Sales/Project Type choices, SFD and Others forecasting parity with Multi, PDF-less manual Forecast creation, Forecast-created Coordination → Delivering rule, and Option A (preserve existing Tracking status on first Forecast import). These remain next-phase candidate tasks, not silently implemented.

---

# EWP Management Portal — Canonical V1.4 WEB Handoff

**Latest full WEB package:** `EWP_Management_Portal_V1_4_WEB_FULL.zip` (October 13, 2026).  
**Direct source baseline:** supplied `EWP_Management_Portal_V1_3_FULL(1).zip` (not the V1.3 Capacitor proof-of-concept).  
**Next sequential version:** V1.5.  
**Live verification:** pending; isolated mocked-browser scenarios passed, real company Supabase not accessible here.  
**Scope:** Tracker task workflow / card UI / task due-date defaults; Forecast computations, parsers, auth, portal navigation, Follow-up mail templates and inventory algorithms are unchanged. iOS source is not generated in this WEB-only build.

## V1.4 implemented: linked, independently movable task cards

1. A multi-task project appears as **one independently movable card for each task** in the active Board's Queue and In Progress columns. Tasks keep their project ID and TC project #, client, sales, Forecast link and project details; a visible `↳ Task Name · Task 1/N` indicator links related cards. Card click opens the same single Project editor and highlights the clicked task.
2. Task workflow statuses are persisted in the existing `tracker_work_items.status` (`queue`, `in_progress`, `done`) using **existing `tracker_move_work_item` RPC**; no new RPC is needed. Drag Queue ↔ In Progress or to **Finished Tasks**; quick buttons Start task / Mark done / Reopen task are provided so users need not drag. A task done while another is in progress/queue does **not** move the project into Coordination.
3. Finished Tasks is a separate, explicitly task-level drop area within the **In Progress** column. It is NOT the main Completed project column, which continues to mean the *entire project physically delivered*. Finished cards are visible and reopenable until the project moves to Coordination.
4. When every task is Done, a project-level action **Move to Coordination →** appears beneath the finished tasks. The user must click it (or explicitly drag the completed task to Coordination); the project never moves automatically. Once moved, one project-level Coordination card appears as **In Review**, including the preexisting Pending/In Review/Delivering quick status selector. After that, assignee and task due dates remain hidden on the compact/detailed off-plate card but are preserved in the editor and backend. Completed project cards also stay aggregated.
5. Moving an off-plate, all-done project back to Queue/In Progress reopens **only one chosen task**: if there are several, user chooses its numbered work item via a prompt; the rest remain Done. Dragging a single unfinished active task onto Coordination warns that all work items must be completed first. Dragging an individual task directly onto the Project Completed column warns instead of confusing task completion with full delivery. Editing each task's status is also supported through the project editor; the overall Project Status field remains available for coordination/delivery management.
6. Compact customer/sales separator now uses 7px padding each side. Both detailed and compact cards remain in the V1.3 density toggle, default Compact. Linked tasks have a small olive left border; finished cards have a green border. Board counts are **unique project IDs per column** (one linked project may count in Queue and In Progress simultaneously), while List and Follow-up remain one row/selected project per shared Project #. Board tasks and project-level aggregates use existing searchable filters and saved-filter controls.
7. **Task Due Date inheritance:** New work items and existing work items with NULL/blank `due_date` display the current Project Due Date inside the date picker, not a blank field. Dates remain inherited dynamically as the Project Due Date changes; they are stored NULL and display the current project due date on Board/List. Any task's manually selected date becomes a durable independent override. `↺ Use project due date` resets a task to inheritance; existing explicit due-date overrides are retained.
8. V1.3 canonical original handoff/history, full Forecast code/data/SQL, Griff assets, shared auth, Supabase config and Phase 2/V1.2 migrations remain included. There is **no new table, credential, backend project linkage or data duplication**.

## Database deployment — IMPORTANT one-time compatibility step

**Run `v1_4_legacy_task_status_reconciliation.sql` in the EXISTING Supabase SQL Editor once, BEFORE deploying V1.4 frontend.** Preview SQL in the file before running; take a database backup. This prevents legacy V1.3 In Progress projects whose per-task statuses were left entirely `queue` from appearing unexpectedly as all queued task cards. It updates those legacy task statuses to `in_progress` *only where all tasks are still queue and the project-level status is in_progress*. It does **not** modify Coordination/Completed projects, projects with already mixed task statuses, Forecast levels/materials, or any sales/customer/project metadata. The UPDATE is safe to rerun but intended once, and preserves existing task identities, assignments and dates. Prior V1.2 migration must already exist (as it did in V1.3). No other SQL required for this release.

**Known limitation:** The existing `tracker_move_work_item` increments project version but does NOT rewrite the legacy `projects.tracker_status` for active task movements. The V1.4 Board and List derive Queue/In Progress display from work-item status; Coordination/Completed remain authoritative from `projects.tracker_status`. An external client reading only raw project `tracker_status` may see the old active-project status until a project editor save updates it; do not use that column alone as a task-progress source. Do not auto-advance Forecast material/delivery state based on task completion.

## QA completed (not live integration)

- `node --check` on changed Tracker script and all `.js`/`.mjs` modules.
- Isolated Chromium DOM+CSS test with mocked Supabase modules: one project shown as one Queue and one In Progress card; linked project number and individual task titles; one off-plate Forecast-created Coordination aggregate; 7px separator; Edit dialog highlights task; inherited date visibly populated; project due date updates inherited task but not custom override; completion of one task leaves the other queued; drag-event completion of second task produces two Finished Tasks; only then shows manual Coordination action; action moves to In Review once and retains both work item records. No JavaScript page errors. Rendered screenshots for human visual inspection only. The real HTTP navigation to localhost was blocked by this environment, so DOM was exercised with directly injected module mocks, not through a public deployment.
- Forecast's domain `.mjs` and parsing algorithms are untouched; no Supabase integration or migration SQL was executed on live database.

## Deploy/test on company environment

1. Back up the GitHub Pages repository and shared Supabase project data. Run/review `v1_4_legacy_task_status_reconciliation.sql` in Supabase SQL Editor once.
2. Replace the repository root with the contents of the full V1.4 WEB ZIP; commit/push and hard-refresh. All three mastheads show V1.4, with no iOS rebuild required.
3. Open an existing two-task project and verify one card in Queue and one in Progress after assigning distinct statuses. Check individual Start/Done/Reopen actions and drag targets. Confirm other work items and Forecast data remain unchanged.
4. Verify completed tasks in the Finished Tasks shelf; with some tasks incomplete, moving to Coordination must be blocked. With all Done, click **Move to Coordination** and verify exactly one In Review card. Change to Pending and Delivering, move to Completed only when physically delivered, and test reopening just one task from Coordination.
5. Edit project due date and verify NULL task due dates follow; verify custom task dates do not change; use Reset to Project Date on a custom task. Check Board/List/Follow-up filters, task assignments, TC numbering, Griff icon, Forecast import/delivery/inventory and two-user live sync.
6. Do not mark company-side integration passed until the above are verified with the live shared database and a second user.

## Earlier agreed Forecast requests: NOT in this task-focused recode

The following previously discussed enhancements remain queued for a separate subsequent release; **do not assume V1.4 implements them**: Sales dropdown shared with Tracker settings, Project Type choices SFD/Multi/Others with equivalent scheduling/purchasing behavior, first-class Manual Entry of project levels/materials without PDF, Forecast-created new project automatically entering Coordination → Delivering, and existing Tracker project preserving its tracking status when Forecast material data is first imported (Option A). Existing V1.3 Forecast code remains unchanged for safety. User has not resolved whether dates should be mandatory for newly created Forecast levels.

---

# EWP Management Portal — Canonical V1.3 Handoff

**Latest complete source release:** `EWP_Management_Portal_V1_3_FULL.zip` (October 13, 2026)  
**Parent baseline:** V1.2 full, retaining V1.0 Phase 3 → V1.1 → V1.2 lineage.  
**Next version:** V1.4.  
**Database migrations for V1.3:** **NONE**. V1.3 is Tracker Board UI-only plus release masthead/cache version updates on all three routes. **The V1.2 one-time `v1_2_project_status_migration.sql` is still required if your deployment has not already run it**; do NOT rerun if already applied. The original V1.2 migration file is included unchanged for reference.  
**Live production verification:** still pending; V1.3 was exercised with synthetic sample data in an isolated headless browser, NOT with your company's actual Supabase records.

## V1.3 changes

1. **Visible Settings:** `tracker/index.html` replaces the tiny top-right gear with a labeled Griff-olive-bordered **⚙ Settings** button in the same header. It continues opening the existing Tracker Settings view; no settings/data changes.
2. **Compact/Detailed Board switch:** A two-button control beside `+ Add Project`, **Compact selected initially**, switches only Board card presentation (not filters, List or Follow-up). Stores a user's chosen display preference in browser `localStorage` key `ewp_tracker_board_density_v13` (never writes project data). If storage is blocked, defaults to Compact on every reload. This is the **only new local storage use**; shared projects remain entirely in Supabase.
3. **Compact cards:** Show one project #, type, one-line address/name, customer + sales name, and a single status pill. Queue/In Progress additionally show short assignee and due date. Dedicated compact ↗ EWP Forecast link remains available, and clicking the rest of the card still opens full project details. Drag and drop continues. Compact Coordination status is an actual color-coded native select that lets the user change Pending/In Review/Delivering directly with one interaction; no second status pill/dropdown duplication.
4. **Detailed cards:** Retain V1.2's existing task name, phase, badges, Forecast button and status controls; the V1.3 Compact/Detailed switch hides/shows layouts without affecting server records or task metadata.
5. **Off-plate card metadata:** Both Compact and Detailed **Coordination** (all three statuses) and **Completed** cards hide historical due date and drawing assignee; these values are **not erased** and remain available when editing or when moved back to Queue/In Progress. Sales, client, address, type and project status remain visible.
6. **Clickable Coordination header pills:** Pending (amber), In Review (blue), Delivering (green) become toggling filter buttons. They **reuse the existing main Board/List status filter state** (`activeFilters.status`) and its chips/counter/Save Filter/Clear; selecting one replaces the current status selection with that single value (other filter dimensions stay intact). Clicking the selected pill again removes the status restriction. Consequently, while a Coordination pill is selected, other Board columns may show no matches; this is intentional global Status-filter behavior, **not** a separate hidden Coordination-only filter. Existing saved filters are NOT modified by clicking a shortcut; the active filter is treated as custom. Follow-up continues to use its own independent filters.
7. **Unified version text:** Portal, Tracker, Forecast and Portal footer now say `Version V1.3 · Developed by Samuel Chung`; touched page resource query tags advance to `?v=1.3` to reduce stale cached UI. Forecast domain `.mjs` computation logic and shared auth code are **unchanged**.
8. **No Test Mode** or new status tables/functions. The one overall project status and four-column drag workflow from V1.2, the repaired TC numbering system, and the Follow-up subject/body + first-name greeting remain unchanged.

## V1.3 checks actually performed

- Node syntax check passed for changed `tracker/app.js` and the other JS/MJS modules. HTML structure has no repeated IDs and the three mastheads share V1.3.
- An isolated Chromium DOM+CSS test with mocked shared data and injected Tracker module dependencies passed: Compact initial mode; 7 cards with one per project; Compact ↔ Detailed view; off-plate cards hide due/assignee in both views; all three colored Coordination selects visible in Compact; clicking Pending pill filters the same project set/chips, clicking again clears; main status filter updates Coordination pill pressed state; Clear resets; clicking a card opens Edit Project; Settings opens; a compact Coordination status select updates mocked shared server state; Queue→Coordination drag defaults to In Review; Follow-up keeps its independent All-status default, first-name greeting, and separate subject/body; and 390px-wide header placement was checked. Preview screenshots were generated from **mock data only**. Direct navigation to `https://example.com` in the automated browser remained blocked by the execution environment; isolated DOM tests do not imply live integration success.
- Original V1.2 database SQL files, Forecast parsing/material calculations, auth, realtime, and integration logic retained byte-for-byte; status handling/dragging API unchanged. The mock tests do not substitute for production end-to-end verification.

## V1.3 deployment and regression checklist

1. Back up your GitHub Pages repo and relevant Supabase data. Confirm V1.2 `v1_2_project_status_migration.sql` has previously succeeded; otherwise follow the V1.2 migration instructions **before deploying V1.3**.
2. Extract the **entire V1.3 ZIP** into the existing GitHub Pages repository root, replacing the old files; commit and push, then hard refresh once.
3. Open Tracker Board. Check **⚙ Settings**, its navigation, initial Compact view, Compact/Detailed toggle, view choice remembering after reload, card-click edit modal, and the separate ↗ Forecast deep links. Check compact legibility with long addresses/customer names and small screens.
4. Inspect Queue/In Progress vs Coordination/Completed in **both** views: due/assignee appear only while on the EWP plate. Confirm they remain intact when editing or moving back.
5. Click Pending, In Review, Delivering pills; check existing Status filter chip/counts, selected-pill state, toggle off, Clear, saved filters, other filters, and list view synchronization. Follow-up remains independently filtered.
6. Drag projects Queue→In Progress→Coordination (defaults to In Review), manually select Pending or Delivering, drag back to Queue/In Progress, and optionally mark Completed; verify status persists in real Supabase after reload and is visible to a teammate. No task-level or per-level status introduced.
7. Regression-test project editing/creation, TC sequence, settings, Follow-up greeting and copy actions, cross-tool metadata priority, navigation/auth, Forecast PDF import, Spruce partial deliveries, inventory, purchasing, and team sync. Do not mark V1.3 live-verified until this passes on real data.

## Canonical architecture and historical notes

The following earlier handoff sections remain authoritative wherever not superseded by V1.3. In particular, the Forecast processing rules, the existing V1.2 project-status RPC and non-destructive migration, Phase 3 shared authentication, and Project Tracking's ownership of shared project metadata all remain protected.

---

# EWP Management Portal — Canonical V1.2 Handoff

**Latest complete source release:** `EWP_Management_Portal_V1_2_FULL.zip` (October 13, 2026).  
**Parent/source baseline:** `EWP_Management_Portal_V1_1_FULL.zip`, itself derived from canonical V1.0 Phase 3.  
**Next release:** V1.3 (then V1.4, etc.).  
**Live production verification:** NOT YET PERFORMED. No real Supabase SQL was run in this environment, no production GitHub Pages was changed, and the browser automation environment blocked local/remote test navigation. Do not assume live acceptance.

## CRITICAL: V1.2 requires one-time SQL before the frontend is deployed

Run **`v1_2_project_status_migration.sql`** in the existing Supabase SQL Editor **BEFORE uploading V1.2 static files**. This migration is non-destructive. It:

1. Adds `public.projects.tracker_status` (the **one unified status of an entire project**, including SFD and Multi; no per-level status).
2. Safely reconciles old Queue/In Progress/Done work item states. **Old all-Done drawing tasks become In Review, never Completed**, because full delivery cannot be inferred from drafting completion. Check migrated statuses manually and mark truly delivered jobs Completed as appropriate.
3. Adds status validation and a new version-checked, authenticated `public.tracker_set_project_status(uuid,text,integer)` RPC for drag/drop, the coordination selector and editing. Updates the existing project `version` and `updated_at` for team synchronization.
4. DOES NOT touch any existing Forecast data, `tracker_work_items` metadata (assignments, task descriptions, due dates), projects' sales/customer fields, past delivery history, Project # sequence counters, existing RPC definitions, triggers, or RLS policies. It does not reset TC numbering.
5. Is safe to rerun in the sense that it only backfills `tracker_status` where still NULL, preserves previously classified statuses, and guards the named CHECK constraint. Only run once in normal deployment.

Do NOT rerun `phase2_migration.sql`, `phase3_realtime_optional.sql`, or `forecast/supabase_v0_26.sql` as part of the V1.2 upgrade. Back up the database and repository first.

## V1.2 features and protected behavior

1. **Brand palette from exact supplied Griff logo:** olive `#949300`, charcoal `#3c3935`, warm ivory `#eae4db`. The top navigation on all three routes is charcoal, primary actions use readable dark olive `#747300` with white text, olive accents/active filters replace most former blue, and backgrounds remain lightly ivory/white for legible dense tables. Semantic error/success/warning colors are preserved. Coordination status colors remain **Pending amber**, **In Review blue**, **Delivering green**.
2. **Four Board columns:** Queue / In Progress / Coordination / Completed. The project moves as ONE card (even if multiple legacy tasks/assignees are stored); no task-level Board status and no per-level status for Multi.
3. **One project status:** `queue`, `in_progress`, `pending`, `in_review`, `delivering`, `completed`. `pending`, `in_review`, and `delivering` all group into Coordination. In Progress = on EWP plate; Coordination = off EWP plate; Completed = entire job delivered.
4. **Drag behavior:** From Queue or In Progress into Coordination defaults to **In Review**. From Coordination back to Queue/In Progress restores drafting workload. Moving a Coordination card within the same column does **not** overwrite a manually selected Pending/Delivering status. Any column can be moved to Completed; no delivery automation is assumed. The Coordination card's dropdown can explicitly set Pending, In Review or Delivering. The Edit Project form also has one **Project Status** select. Task assignment metadata remains editable but its legacy independent status selection is hidden and unchanged.
5. **Board/List filtering:** Reuses the fully functional existing saved filter system, no extra quick filter bar. Status options include all six; one result per project. Task and assignee filters/search still examine all stored work item metadata, but projects never get duplicated in Board/List. Saved filters continue to work.
6. **Follow-up:** Default status is **All statuses**, with Open (exclude Completed) and all six detailed status choices. Retains exact salesperson matching, type/phase/assignee/due/search filters and selected-project pruning. The subject `Request for Project Status Updates` is a separate editable field with **Copy Subject**; the body is separately editable with **Copy Email**. Greeting uses salesperson **first token only** (`James Harper` → `Hi James,`). App **never sends email**.
7. **Versioning:** Visible masthead on Portal, Tracker, Forecast, plus root footer = `Version V1.2 · Developed by Samuel Chung`. HTML asset cache tags updated to `?v=1.2` on touched assets. Source internals of Forecast remain V0.27 and all original module/SQL history is preserved. Griff logo assets remain identical from V1.1.

## V1.2 verification performed / limitations

- `node --check` passed for the changed Tracker JS and every existing `.js`/`.mjs` module.
- HTML parsing checks found no duplicate IDs in the three route documents. All three page mastheads have the shared V1.2 label.
- Node VM unit tests passed: all six project states, three statuses grouped into Coordination, legacy Done fallback mapped to In Review, first-name greeting, separate subject/body, correct TC#/client/address formatting, and SFD/Multi template branching.
- Exact V1.1 archive diff confirmed Forecast domain `.mjs` code, Forecast parsers, auth, Realtime modules, native SQL history, and untouched files were preserved byte-for-byte (excluding explicitly changed three HTML/CSS and Tracker interface modules).
- Headless Chromium browser test attempts were blocked by environment with `ERR_BLOCKED_BY_ADMINISTRATOR` even on intercepted URL navigations; therefore **browser interactions and real Supabase migrations have NOT been tested**. Do not describe them as passed.

## Deployment / manual acceptance checklist

1. Make a database backup and back up current GitHub Pages project.
2. **Run `v1_2_project_status_migration.sql` once in Supabase SQL Editor first.** Verify returned project statuses with the read-only verification queries in that file. Inspect historical old Done projects (now In Review), manually reclassify truly delivered projects as Completed later.
3. Copy full **V1.2 ZIP contents into the existing GitHub Pages repository root**; keep folders/root as shipped and push. Hard refresh after GitHub Pages deployment.
4. Sign in; verify Portal two buttons, navigation, version mastheads, logo and Griff colors on Portal, Tracker and Forecast.
5. Tracker Board: one card per project, four columns, drop Queue→Coordination = In Review, change to Pending/Delivering with card dropdown, drag to In Progress and back, drag to Completed. Check simultaneous users refresh and version conflicts.
6. Tracker List: one row per project even when multiple work items exist; test shared search, status saved filters and task/assignee filters.
7. Follow-up: All statuses default, exact salesperson filter, filter each six statuses, select projects, edit/copy subject and body separately, confirm `Hi James,` for a `James Harper` salesperson and correct chosen project list. No emails sent.
8. Regression-test project creation, editing, existing task metadata and due dates, Board/List saved filters, Project # allocator (including previous repaired TC26 counter), Forecast Javelin import/prefill, sales/customer authority, Spruce, partial deliveries, purchasing, inventory, Realtime and sign-out.
9. Only mark V1.2 live-verified after successful company-side tests.

## Core architecture and protected legacy handoffs

All V1.1/V1.0 Phase 3 invariants and forecast-specific handoff below continue to apply unless explicitly superseded above. In particular, Project # remains the common linking key and Project Tracking retains priority for shared metadata conflicts. Project statuses are internal Tracker metadata and must **NOT** automatically infer Forecast level delivery state. The existing `forecast/EWP_FORECAST_HANDOFF.md` remains authoritative for Forecast behavior. No additional test mode was added.

---

# EWP Management Portal — Canonical V1.1 Handoff

**Latest complete source ZIP:** `EWP_Management_Portal_V1_1_FULL.zip`  
**Latest canonical source release:** **V1.1** (October 13, 2026), derived directly from the uploaded **V1.0 Phase 3** release.  
**Live verification:** NOT YET VERIFIED against the real shared Supabase database or production GitHub Pages; do not equate offline UI tests with production sign-off.  
**Versioning:** Next V1.2, followed by V1.3 and so on. Use no phase-based or independent per-module version labels in the three page mastheads.

## V1.1 changes — implemented

1. **Simplified root portal:** The authenticated homepage has exactly two large workspace cards/buttons: `Project Tracking` and `EWP Forecast`. The previous descriptive cards and shared-registry informational notice were removed from the homepage; existing sign-in, sign-out, shared top navigation, deep links and security remain.
2. **Griff logo on every top-left navigation:** The supplied original logo is preserved at `assets/griff-logo-original.png`; a square navigation-optimized derivative using the same original artwork is `assets/griff-nav-icon.png`. Root portal, Tracker and Forecast all load this shared file via the top navigation instead of the old letter `E`.
3. **Unified mastheads:** Portal, Tracker and Forecast all show **`Version V1.1 · Developed by Samuel Chung`** immediately below their page titles. Tracker and Portal mastheads now follow Forecast's edge-aligned page-header layout; their page-specific kicker/title are retained. Previous Tracker `Phase 3` and Forecast `Version 0.27` strings were updated in the visible mastheads only; underlying protected Forecast computation remains V0.27 internally.
4. **Project Tracking / Follow-up:** A third `Follow-up` tab sits alongside Board and List. It provides a **single exact-match salesperson selector** from shared Tracker settings and live project data. Optional independent filters: Project Type (SFD/Multi/Others), Phase (Awarded/Bidding), project-level work-item Status (open by default / all / Queue / In Progress / Done), Assignee, due date (overdue / next 30 days / missing), and search by Project #/Customer/Address.
5. **Project selection / email:** One checkbox row per shared project regardless of number of work items. `Select All Filtered`, `Clear Selection`, `Email Preview`, and `Copy Email`. The plain-text copy includes a subject, salutation with the stored salesperson label, context tailored to selected project types, request for upcoming delivery dates/order levels/canceled work, and exactly one `TC# | Client | Address` row for each selected project. Email text is editable before copying. **No email is sent by the app**. Copying uses Clipboard API with `execCommand` fallback and manual-select guidance where browser permissions prevent copying.
6. **Selection safety:** Default status excludes completed projects; users may explicitly filter Done or All. Switching salesperson clears selections and the old draft; selecting/deselecting or changing filters removes any now-hidden projects from the selection, preventing accidental inclusion of other salespeople's projects. The Follow-up filters do NOT modify the existing Board/List filter system or its cloud-saved filters. Project and settings data are read-only from the existing `loadTrackerCloud()` return data; **no new database reads, tables, columns, RPCs, RLS rules, or migrations.** The tab is not persisted as an activity record.
7. **Cache refresh:** Changed HTML references use `?v=1.1` for relevant static assets and scripts so GitHub Pages/browser caches pick up V1.1. Untouched internal module import paths may still use V1.0 query tags and keep their original module semantics; all three pages import the same shared origin auth key and preserve existing logins.

## V1.1 verification performed

- `node --check` on Tracker and Portal scripts and other JS modules.
- Offline headless Chromium mock-data test: portal shows exactly two workspace links, all three Tracker tabs load, salesperson JH only sees JH projects, Done is excluded by default, exact sales match prevents SC project inclusion, multi-work-item projects show only once, type and keyword filters work, selection copies distinct TC#/Client/Address lines into the template, switching status to Done drops the stale selection, switching salesperson clears the old selections, Board remains accessible, and no browser JavaScript errors appeared in that test.
- No real Supabase account, server permissions, outbound email, or GitHub Pages deployment were exercised here. Forecast domain workflows and shared auth were NOT re-verified live. Final company-side integration test is required.

## Deployment for V1.1

1. Back up the current V1.0 GitHub Pages repository and (recommended) Supabase database.
2. **NO SQL REQUIRED.** Do **NOT** rerun `forecast/supabase_v0_26.sql`, `phase2_migration.sql`, or `phase3_realtime_optional.sql` to deploy V1.1. These are retained only as historical setup scripts.
3. Extract the **complete** V1.1 ZIP to your existing GitHub Pages repository **root** (not inside a new nested V1.1 folder); include `assets/`, both app folders, root HTML/CSS/JS, `.nojekyll`, and all docs. Commit and push.
4. Hard refresh once after deployment, sign in at the Portal, check navigation and logo on all three routes, confirm signed-in status, and open Project Tracking → Follow-up. Select a real salesperson, filter project types, choose projects, inspect the preview, click Copy Email, and paste into a draft in your normal email client. Verify no done projects appear by default; check All/Done filter explicitly.
5. Regression-test Board/List, settings, creating/editing a project, Forecast import/pre-fill, Spruce and delivery workflows, and cross-tool links. If the current V1.0 Phase 3 tests have not yet been run, do those too. Only then mark V1.1 live-verified.

## Protected architecture and important handoff

The complete V1.0 Phase 3 architecture, Tracker/Forecast authority, database constraints, auth, deep-links, real-time/fallback refresh, and regression rules below remain **binding and preserved**. Source and SQL scripts remain intact unless explicitly noted in the V1.1 list. **Do not change Forecast algorithms or schema as a side-effect of UI work.** `forecast/EWP_FORECAST_HANDOFF.md` is also authoritative for operational Forecast behavior.

---

# EWP Management Portal — Phase 2 Handoff

**Canonical release:** V1.0 Phase 3, integrated portal + Phase 2.1 shared Supabase implementation.
**Protected components:** EWP Forecast V0.27; Project Tracker V0.5 interface/workflow.

## Architecture

- Root `index.html` is the navigation portal.
- `forecast/` contains **Forecast V0.27 application code with only Phase 1 navigation and a Phase 2 intake metadata-prefill safeguard**; its existing `projects` table is the authoritative registry.
- `tracker/app.js` is a module: it calls `tracker/cloud.mjs` for all shared data and RPCs and imports `forecast/auth.mjs` for the same Supabase session. No Tracker project or settings writes use browser localStorage.
- SQL: `phase2_migration.sql` at the repository root; incremental migration on top of `forecast/supabase_v0_26.sql`. It is deliberately non-destructive.
- Tracker stores new fields directly in existing `projects` columns prefixed `tracker_`; tasks are in `tracker_work_items` with `project_id` foreign key; global lists in `tracker_settings`; filters in `tracker_saved_filters`; issued-number high water in `tracker_number_sequences`.
- New PDF projects are automatically given an `Assign task` tracker work item through a projects trigger. Existing Forecast projects are backfilled likewise. Tracker's transactional save replaces any placeholder work item with its submitted tasks.

## Key invariants

1. **Two routes to project creation**: in Tracker create TCYYXXX; in Forecast import Javelin PDF and preserve its original project number. Forecast revision/import logic matches number and adds/reconciles levels on existing shared `projects` row.
2. Server-side RPC `tracker_save_project` locks the year number sequence, honors manually selected suffixes with uniqueness protection, allocates default numbers on server, and validates optimistic project version on edits. All work items are updated in the same transaction.
3. Tracker cannot delete projects with linked Forecast levels, or rename a number that has levels. A project edit must not overwrite Forecast's `project_type` classification where it already has levels. Material and work item statuses are separate.
4. **Do not delete or change Forecast tables/functions/triggers** when developing Tracking. Read `forecast/EWP_FORECAST_HANDOFF.md` before any changes to the Forecast logic.
5. Shared login is through `forecast/auth.mjs` and the origin-scoped localStorage session key. Full portal auth navigation and security controls are Phase 3.
6. New tracking tables use the existing permissive RLS authenticated-team model. Production-hardening or individual row permissions require a separate design.

## Testing and deployment

- Run Phase 2 SQL in the existing Supabase project before pushing the frontend.
- Test Tracker sign in/restore, cloud read, create/edit/delete non-Forecast project, settings persisting on reload, drag Queue → In Progress → Done, cross-browser visibility, and duplicate number races.
- Test Forecast import new projects and import PDF to existing Tracker project, including revisions, Spruce and delivery data retention.
- Syntax checks of `tracker/app.js`, `tracker/cloud.mjs` and original Forecast modules passed. Local graphical browser testing was blocked by the environment (`ERR_BLOCKED_BY_ADMINISTRATOR`), so don't claim production end-to-end verification.
- Data formerly stored only in Tracker V0.5 browser localStorage are not auto-migrated. Existing sales names present in Forecast projects seed Tracker settings on first migration.
- Deploy root contents to GitHub Pages; leave `.nojekyll` in root.

## Phase 2.1 Project # authority and Prefill

- **Project # is the canonical common linking key**, normalized by trimming spaces and casefolding uppercase. `public.projects` is shared.
- Tracker ownership is inferred from non-null `tracker_phase` on a project saved in Tracking. For these records, Tracker controls Sales, Customer, Project Name/Address and Tracker Type; Forecast owns Revision, Level dates, material forecast, Spruce, deliveries and inventory.
- Forecast performs a fresh Supabase project-number lookup when typing and after Javelin PDF extraction. Before review and save, it checks again to protect against out-of-date values.
- Forecast project editing locks Tracker-owned project metadata and only updates revision/date. Reconciliation and legacy bulk import never overwrite Tracker-owned fields.
- No SQL changes in Phase 2.1; existing `phase2_migration.sql` remains the required base migration.

- Tracker saves notify Forecast tabs on the same browser origin through an origin-scoped storage event, and Forecast retains Realtime and visible-tab polling fallback (once per minute).
- Tracker `Other` project types remain in Tracker-specific metadata; Forecast operational forecasting remains limited to existing `SFD` / `Multi` modes. Do not reinterpret Tracker `Other` as a new Forecast computation mode without explicit design approval.

## Phase 3 — Authoritative changes

- Root `portal-auth.mjs` uses `forecast/auth.mjs?v=1.0-p3` and displays a single sign-in form. The existing Supabase session key `ewp_forecast_supabase_session_v08` is retained to avoid forcing another login after upgrading.
- Root `/` is the login and navigation portal. Deep links into `/tracker/` or `/forecast/` redirect unauthenticated users back to `/?next=tracker%2F` or `/?next=forecast%2F`. Validate destinations strictly; never accept arbitrary external URLs.
- Shared `workspace-auth.mjs` checks each tool's login state, displays the signed-in email in the nav, and reacts to cross-tab sign-out. Forecast and Tracker native sign-out buttons now lead back to the portal login.
- `forecast/auth.mjs` reads the latest same-origin persisted session and serializes refreshes with `navigator.locks` where available, limiting refresh races between tabs. Do not introduce duplicate or different `auth.mjs` import query strings within one page.
- Project # deep links: Tracker board cards/list cells → `/forecast/?project=...`; Forecast matrix project headings → `/tracker/?project=...`. Tracker searches by the incoming project number; Forecast goes to its material matrix for projects with levels, or the PDF intake form with prefilled Project # if a Tracker project has no levels.
- `tracker/realtime.mjs` subscribes to shared `projects` plus Tracker tables. Running `phase3_realtime_optional.sql` enables publication of Tracker tables; fallback refresh also works without it. Do not reload the Tracker board automatically while a modal dialog is open, to protect unsaved form edits.
- Root `phase2_migration.sql` and `forecast/supabase_v0_26.sql` are retained as documented setup/recovery scripts but are NOT to be rerun during Phase 3 deployment. Forecast's computation/schema code remains unchanged except navigation, auth import versioning and Project # links.
- No data deletion, no new tables, no RLS policy changes in Phase 3. User-approved Tracker-first conflicts from Phase 2.1 remain authoritative.
- Browser navigation to local HTTP servers can be blocked in the execution environment; mocked browser tests cover portal sign-in states and Tracker interactions, but real Supabase / GitHub Pages tests must still be performed after deployment.
