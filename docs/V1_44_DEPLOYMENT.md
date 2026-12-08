# V1.44 WEB Deployment & Live Acceptance (November 19, 2026)

## Deploy complete source

1. Back up the current GitHub Pages V1.43 release or its Git history.
2. Extract **all** contents of `EWP_Management_Portal_V1_44_WEB_FULL.zip` to the Pages repository root, including `.nojekyll`, CSS, JS, HTML, assets, docs, historical SQL and all subdirectories. Avoid partial-file copying.
3. Commit and push. Do not add the customer original PDFs, live PDF text fixtures, API keys or authentication details to this repository.
4. Hard-refresh the hosted portal. Confirm `V1.44 WEB · Developed by Samuel Chung` appears on every workspace.

## Production acceptance using the original PDFs

In the logged-in EWP Tools → Javelin vs. Spruce Checker, upload:

- Javelin: `TC25280 - 3780 W 4 - L4D2.pdf`, 2 pages.
- Spruce: `2611-C13192.pdf`, 4 pages.

Expected **21 matching groups, 0 mismatches, 1 manual stock review**. Under **2nd half - Rim and blockings**, 1¾×11⅞ LSL 1.55E 310 LF and 3½×11⅞ LSL 1.55E 180 LF should be MATCH; 1¼×11⅞ LSL 1.3E 411 LF finished versus 26×16′ (416 LF) stock should be MANUAL REVIEW because cuts/kerf need confirmation. Confirm `Stair #3` groups are distinct from `304`, along with separate 303, 309, 310, 311. Check filters Show Matches / Mismatches / Reviews, both original PDF page links, Download HTML report, and Print/Save PDF.

Also smoke-test Unit 201 LSL 11′, Framing 209 group, Second Floor no-unit report, Triplex PSL page-break, and LVL 7¼ 2.0E example if available. The parser still ignores ordinary highlights and automatic strikeout exclusions, while allowing existing session-only manual corrections and explicit level-wide TJI FreeText grade notes.

## Backend and security

No SQL migration, Supabase schema or data update, Auth/MFA changes, Resend change, or Edge Function redeploy is required. Do not enable mandatory MFA as part of this release; the staging enforcement audit remains separate. EWP Connect iOS is untouched.

## Evidence limits

Regression used synthetic fixtures and private text geometry extracted from the original PDFs via PyMuPDF. Offline Chromium uses a **mocked PDF.js reader**. The real hosted PDF.js CDN and browser extraction of original PDFs are not verified until you complete the acceptance above. Do not treat local test output as ordering approval.
