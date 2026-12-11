## V1.46 WEB — One-, two-, and three-digit Javelin/Spruce units

Recognizes centered Javelin `unit 1` / bare `1` headings, Spruce `2ND FLOOR - UNIT 1`, keeps project-range labels `UNIT 1-4` from becoming individual units, and still supports reports with no unit headings (compare by floor), Framing 209, rim and blockings, stair sections and page-break continuations. Original Burke Street files were replayed with local positional text, resulting in 18 matches, 0 mismatches, 1 rim-stock review; **real PDF.js is still unverified**.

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

# Javelin vs Spruce Checker — V1.42 WEB: page-break continuity

- **Spruce page breaks:** Carry unfinished item records across page transitions, including a grade and cuts on the following page; accept a repeated code header only when it clearly belongs to the incomplete prior item. Do not double-count identical completed repeated rows, or merge genuinely separate rows with different cuts. Guard against buyer/footer metadata contaminating material descriptions. Keep cut-total vs Ordered validation and source links to both pages.
- **Unnumbered floor:** Recognize Main Floor in both Javelin and Spruce. Earlier numerical unit and Framing 209 grouping unchanged.
- **Triplex example:** Javelin PSL 2.2E 3½×9½ `4 × 7′` 28 LF; Spruce `PSL3912` p1 quantity and grade/cuts p2 now MATCH. 7 matches, 0 mismatches, 1 rim-stock manual review (1056 LF stock vs 1042 LF required).
- **QA boundaries:** Original PDF bytes examined using PyMuPDF; JavaScript parser and browser UI exercised with positional replay and mock PDF.js. **Native live PDF.js CDN not verified**; run the original two PDFs after deployment. No production Supabase or SQL changes.

---

# V1.40 — No Unit Number / Whole-Floor reports

Javelin `Level: Second Floor` with `Products`/`Blocking` now compares under `Second Floor`, as does Spruce `COMMENT ... - SECOND FLOOR`. Ordinal/numeric floor names normalize, while existing explicitly numbered and Framing sections remain separate. Spruce `Ordered` quantities (e.g., 1,676 and 1,551 LF) are detected even when their left edge is below x=320; the numeric order quantity is never appended to the material description. Original attached floor-wide PDF pair: 12 match / 2 mismatch, both missing 5¼″ PSL cuts. Tested using actual PDF text geometry and offline/mock PDF.js only; live browser must be checked. No other workspaces/backend changed.

# V1.39 — Framing-group headings / Microllam LVL

Fix wrong section assignment on L2 East PDFs: Javelin `framing 209 (110-114)` no longer inherits preceding Unit 109. Spruce `FRAMING 209 (UNIT 110-114)` resolves to 209, not parenthetical 110; also applies to 210/211. `LVL512` is now parsed and `2.0E Microllam LVL` normalized by type, grade, width, depth. Plies is not multiplied into Net Qty; exact matching cuts are MATCH, while multi-ply context remains informative. Original 209 LVL 1¾ × 5½: Javelin 212 LF = Spruce 212 LF, same 1×12', 11×7', 2×6', 11×5', 14×4' cuts. User-uploaded original PDFs were inspected by PyMuPDF geometry, but not by the live browser PDF.js CDN. Existing markups behavior, correction UI and cut discrepancy highlighting stay unchanged. Named corridor/stair headings and EA-priced 20-foot stocks are still limitations and may lead to other false mismatches in this pair. Full scope/QA: `../../EWP_MANAGEMENT_PORTAL_V1_39_NEW_CHAT_HANDOFF.md`, `../../tests/V1_39_TEST_RESULTS.md`.

---

# V1.35 — Base Javelin rows retained; manual strikeout exclusion only

**Current behavior (supersedes V1.34 and V1.33):** The PDF Checker compares **every recognized original Javelin material row**. It ignores StrikeOuts, highlights, underlines, drawing decorations and other visual markup. Strikeout annotations can never remove an LSL (or PSL) row. Only explicit structured FreeText grade instructions (`All joists 230, TYP. this level`) may alter TJI grade for that level. No markup creates its own discrepancy or manual-review badge.

**User corrections:** Crossed-out material must be manually excluded through **Inspect or correct Javelin material lines (session only) → Exclude → Apply**, after verifying the original PDF. All corrections stay in the current browser session; the original uploaded PDFs, Supabase and source file data are not modified. Manual quantity and TJI grade changes are still supported. Only *actual* mismatches receive red missing/amber extra length/quantity indicators; stock replacement can remain MANUAL REVIEW when cut feasibility cannot be proved.

**Supplied L3 pair:** Javelin Unit 201 valid TS3 LSL 1¾×9½ 1.55E `1 × 11′` = Spruce `1 × 11′` → MATCH. Crossed-out Unit 201 PSL P5 `2 × 7′` appears as a missing 14 LF MISMATCH until manually excluded. Same applies to Unit 200 2×7′ P5. Rim 1¼×9½ stock shortage of 233 LF is a genuine MISMATCH. Fixture total 27 matches / 7 mismatches / 1 stock review, due to six struck P5 rows deliberately included.

**Testing limits:** `tests/v1_35_smoke.mjs` (54 assertions), 4 offline fake-PDF.js Chromium viewport scenarios, independent original-PDF text geometry via PyMuPDF. **Real browser PDF.js 6.3.289 and deployed hosting were not tested.** Verify actual original PDFs in production/browser after deployment before relying on quantities. Original PDFs are not shipped with source ZIP. No SQL or backend changes.

---

# V1.34 — PDF.js annotation coordinate calibration and quieter discrepancies

V1.33's hosted-browser screenshot demonstrated that a full-row strikeout may be associated with the wrong source row if a PDF.js annotation `/Rect` is interpreted in the incorrect vertical coordinate orientation: Unit 201 TS3 (valid 1×11′ LSL) can be inadvertently removed while PSL P5 (2×7′) remains. V1.34 retains both raw and viewport-transformed annotation rectangles and chooses the orientation that yields more unique 2D row matches **across the full Javelin PDF**, rather than per row. If the two orientations tie and identify different source rows, **do not automatically exclude either**. Material rows are still matched by normalized product, unit, cut length and quantity. FreeText grade notes and uniquely aligned full-row StrikeOut deletion remain; ordinary highlights stay ignored.

The results panel no longer shows its technical `Javelin lines · Spruce lines` statistics or yellow per-page extraction warnings. HTML exports also omit parser diagnostics. Users see real red/amber differences and only necessary stock/cut review results. Parsed warnings remain internal QA metadata (not counted as material mismatches). Invalid or unreadable uploads still show an error in the upload status.

Expected L3: six PSL P5 excluded; Unit 200 PSL MATCH (21 LF each); Unit 201 LSL TS3 MATCH (11 LF each); real rim 233 LF shortage MISMATCH, separate stock feasibility REVIEW. Current QA uses original-PDF geometry through PyMuPDF/pypdf and **simulated** PDF.js Chromium; **hosted live PDF.js has not been independently checked**. `tests/V1_34_TEST_RESULTS.md` documents limitations and post-deploy test steps. No DB/SQL/Edge/iOS changes.

---

# Javelin vs. Spruce PDF Checker — V1.33 WEB (current)

**Material source:** Original Javelin rows, adjusted only by safely interpretable structured markup: explicit `All joists 230, TYP. this level` FreeText notes (level-wide TJI grade) and uniquely geometry-associated full-row StrikeOuts (exclusion). Partial strikes/unknown notes cannot silently remove material. **Highlights are ignored completely**, including heavily highlighted pages; no `MARKED PDF AREA` labels/review items.

**Strikeout safety:** Compare PDF.js text-row bounding rectangles against annotation rectangles using substantial horizontal and vertical overlap. Respect PDF.js text-item height/baseline coordinates (versus top-anchored test fixtures). Require exactly one confident target; otherwise retain all rows and warn only on the ambiguous meaningful annotation. A PSL P5 strike immediately above LSL TS3 never removes TS3.

**Cut discrepancies:** Nonstock cuts are compared by each length and quantity; missing pieces shown in red, extras in amber, with quantity and LF summaries retained on page and downloadable HTML. Stock pieces replacing shorter cuts remain a manual feasibility review; confirmed minimum LF shortages remain mismatches. Web stiffeners and backer blocks always excluded. Session-only correction panel can restore/exclude rows, edit TJI grade or quantities, never alters PDF/database.

**Original L3 East PDFs:** Unit 200 crossed-out PSL `P5` 2×7′ is excluded → Javelin 21 LF and Spruce 21 LF, MATCH. Unit 201 LSL `TS3` 1×11′ remains included and matches Spruce, independent of adjacent P5 strikeout/highlights. Remaining genuine rim shortage 809 vs 576 LF flags MISMATCH. Existing Level 4 test applies TJI 230 note and excludes six P6 rows.

**Testing/limits:** `tests/v1_33_smoke.mjs` (46 assertions), `tests/browser_smoke_v1_33.py` (4 offline Chromium scenarios), independent geometry inspection of the source PDFs via PyMuPDF, not actual live PDF.js. Annotations flattened into page artwork, scans or handwritten revisions are not automatically supported. Test real source PDF.js browser extraction after GitHub Pages deployment. No database or AI services. Full details: `tests/V1_33_TEST_RESULTS.md`.

---

# Javelin vs. Spruce PDF Checker — V1.32 WEB (historical, superseded)

**Materials:** Interpret *only the original PDF page text*. All PDF annotations/markups are treated as review-location metadata only, not instructions. **Do not automatically exclude crossed-out PSL P6, alter TJI grade from FreeText notes, change quantity or material based on highlights or comments.** Any such changes must be made by the user in the existing session-only correction panel after opening the PDF.

**Review flags:** The source PDF annotation **type, rectangle and page number** are used to flag overlapping original material rows. The markup **contents are never read as material data**. Review badge with page/plot and original-PDF page link appears even when base cuts match. Unattached markings or failed annotation metadata create page review warnings. Markups on both source types are monitored. This may produce many reviews if the PDF was heavily highlighted, by design.

**Cut differences:** For non-stock rows, differences are computed separately for each nominal cut length and quantity. Example: Unit 200 PSL 2.2 3½×9½ shows `Missing 2 × 7′ (14 LF)` while other matching lengths stay neutral. Missing cuts red, surplus cuts amber. Print/Save PDF and exported HTML retain discrepancy and markup notes. Standard stock-versus-cut review and conservative LF shortage logic are unchanged.

**Unit 201 regression:** Base Javelin `TS3` LSL 1.55E 1¾×9½ is 1×11′ and Spruce `LSL1912` is 1×11′. The Javelin highlighted TS3 row is **MANUAL REVIEW** (not automatically matched), and the adjacent marked P5 row must not make it disappear. A crossed-out P5 remains part of the *base* expected material until session correction.

**Limits:** Selectable-text Javelin/Spruce layouts only. Native annotations may be missed if flattened into page contents or scanned/handwritten; no OCR. The offline Chromium test uses a controlled fake PDF.js reader, while the separate real-PDF local verification used PyMuPDF token geometry, not live browser PDF.js. Verify live PDF.js, page links, annotation placement and PDF exports on deployment. Do not upload original customer PDFs to public Pages repository. Other workspaces and Supabase unaffected.

---

# Javelin vs. Spruce PDF Checker — V1.31 WEB

**Upload:** Drop the two documents into the **same box**, select both from Browse PDFs, or add one and then the other later. The app detects Javelin versus Spruce by the PDF's actual headings and column structure, not the filenames. Each accepted file appears under Javelin or Spruce with Remove. A new PDF of an already-occupied type asks before replacing the previous file; unchanged duplicates are skipped by actual byte comparison. An ambiguous type is shown for manual Javelin/Spruce assignment rather than silently guessed. PDFs are read locally, with a serial queue and per-page cancellation checks.

**Dimensional fix:** Mixed fractions, hyphenated fractions, decimal inches and Unicode vulgar fractions match properly across TJI/LSL/PSL. For instance, `1-3/4 × 9-1/2`, `1 3/4 × 9 1/2`, `1¾ × 9½` and `1.75 × 9.5` identify identical LSL dimensions. Check grade, width and depth, not just approximate LF.

**Stock handling:** In Rim and Blockings, a longer stock allowance than Javelin's finished cuts is **MANUAL REVIEW REQUIRED** rather than an automatic cut mismatch. Stock shorter than the conservatively calculated minimum required LF is a definite **MISMATCH**, even when a row contains a multi-ply warning. LF sufficiency alone never certifies the cutting pattern, waste or kerf. Exact unit cut schedules still compare by piece length and quantity.

**Latest three sample pairs:** Standard L3D1: 16 match, 1 mismatch (rim shortage 353 vs 352 LF). Annotated L4 East: 24 match, 0 mismatch, 1 stock review with explicit level-wide joist-grade overrides and full-row struck PSL P6 exclusions. New L3 East: 30 match, 1 mismatch (1¼ × 9½ LSL 809 vs 576 LF), 1 review (1¾ × 9½ LSL 66 vs 306 LF); corresponding individual units match. Both web stiffeners and backer blocks are ignored.

**Privacy and verification:** PDF processing is browser-local. Reduced, non-commercial regression fixtures ship in tests; no original source PDFs. The Chromium UI regression mocks the external PDF.js reader, so actual browser PDF.js behavior and non-structured/handwritten annotations must be checked on deployment. No new Supabase tables, migrations or AI services.

---

# Javelin vs. Spruce PDF Checker — V1.30 WEB

This tool is the fourth card in EWP Tools. It performs an **in-browser, deterministic** comparison of a selectable-text Weyerhaeuser Javelin Layout Material List Report and a Griff Spruce sales-order PDF. No materials, customer data or annotations are uploaded to Supabase, transmitted to AI services, or persisted. Supabase authentication is inherited from the existing EWP Tools workspace. Does **not** write to existing projects, orders, or purchasing.

## Supported initial formats

- Javelin unitized Layout Material List pages, including tables continuing across pages, Net Qty, Plies, Plot ID, level, section, piece length, material grade, and dimensions.
- Spruce order rows using `Ordered` and `UM` (LF/PC), multiline product descriptions and `quantity - cutting length` breakdowns, comment headings for unit/section, and continued cut lines across page boundaries. Does not treat Sold/Remain/Price/Taxes/Delivery as additional materials.
- The checker **always excludes web stiffeners and backer blocks**. Other unsupported codes generate a review warning rather than being silently counted as matched.
- Explicit FreeText *"All joists 230, TYP. this level"* changes TJI grade **only for that level**. Grade-only strikeouts are not deletions. Whole-row StrikeOut markup excludes the affected material row; highlight alone has no effect. Other FreeText and ambiguous/multi-level markups require manual review. The original Javelin source record remains available in memory.
- `MATCH`: same unit, normalized product (TJI/LSL/PSL grade, nominal width/depth), cut-length quantity breakdown, total LF; `MISMATCH`: definite missing/excess/wrong cuts/products, or stock shortage. Stock substitutions with sufficient LF remain `MANUAL REVIEW REQUIRED`, since cut feasibility/kerf cannot be proven by LF alone.
- Sample 1 (TC25280 vs 2610-C09329) yields **16 matching product-unit groups and one mismatch**: 353 LF expected for 1¼ × 11⅞ LSL rim, 352 LF ordered as 22 × 16′ stock.
- Sample 2 (TC26203 vs 2610-C08021) yields **24 matching product-unit groups, 0 definite mismatches, 1 stock review** after changing joist grades to TJI 230 and excluding **6 crossed-out P6 rows, 10 pieces / 70 LF**.

## UI

Select or drop the Javelin and Spruce PDFs independently; comparison starts as soon as both are present. Show issues/all/matches/mismatches/reviews, text search, expandable unit-by-product evidence with both PDFs' page numbers. Open original PDFs for human inspection. Session-only Javelin correction panel can exclude/restore rows or change quantity/TJI grade, but overrides are **not** written back to the source PDFs. Results update on correction. Download a standalone HTML report; Print/Save PDF uses browser print dialog.

## Important limitations

- PDFs must have selectable text. No OCR is included. **Scanned, flattened or handwritten annotations are not reliably interpretable** and must be checked manually. The tool does not certify all annotations are visible as structured PDF objects.
- Geometry of PDF.js text tokens and annotation rectangles varies between export versions. Unknown layouts, overlapping marks, conflicting grade notes or partial data should remain review items rather than auto-corrected.
- Only initial Weyerhaeuser TJI 230/360/560 thickness mappings are known from the sample sales orders. Other product families/grades need source-based validation before auto-matching.
- Piece-length comparisons use nominal cutting quantities; cutting feasibility from stock pieces is **never** automatically approved, even if LF seems sufficient. User must independently confirm saw kerf, waste, and delivery scope.
- Current version's browser run was exercised against positioned-text/annotation fixtures extracted from all four uploaded source PDFs, with a fake PDF.js reader; full production PDF.js CDN, browser PDF rendering, real-order trials and Outlook/export remain to be checked after deployment. Browser output is an aid to review, not approval of an order.

## Deploy / QA

Deploy the complete WEB ZIP unchanged to GitHub Pages (`/ewp/` or the still-valid relative-path repository), hard-refresh, authenticate, open EWP Tools and choose the fourth card. Run both supplied PDF pairs with the live PDF.js reader: verify counts, exact 353→352 LF mismatch, no false TJI grade mismatch in Aria, six struck P6 rows omitted, backer blocks/web stiffeners ignored, PDF links, live filters, user corrections, print/save and report HTML. No SQL migration or Edge Function update needed.
