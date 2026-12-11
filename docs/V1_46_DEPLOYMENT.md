# V1.46 WEB deployment — single-digit unit recognition

1. Back up the current GitHub Pages repository and retain the `.nojekyll` file. This ZIP contains the **entire WEB source**, not a patch.
2. Replace the full website source with `EWP_Management_Portal_V1_46_WEB_FULL.zip` contents; commit and push to the usual Pages branch.
3. Verify GitHub Pages completed its deployment; hard-refresh or open a private window; confirm `V1.46 WEB · Developed by Samuel Chung` on all pages.
4. Sign in with existing authorized email/password account. V1.45's removal of interactive 2FA is retained. This release does **not** fix an unrelated `Failed to fetch` login/network issue.
5. In EWP Tools → PDF Checker upload **Javelin `TC26286 - 4458 Burke St Burnaby - Unit 1-4 - Upper Floor Material List.pdf`** and **Spruce `2612-C17674.pdf`**. Confirm five separate sections (`Rim and blockings`, Units 1–4) and expected local-replay result of **18 MATCH / 0 MISMATCH / 1 MANUAL REVIEW**. Rim stock review: 480 LF vs 480 LF with no guaranteed kerf allowance.
6. Regression smoke-check a Javelin/Spruce pair **without unit headings** (must still compare by floor), an older 3-digit-unit pair, Framing 209 and a cross-page Spruce continuation.
7. Check Project Tracking, Forecast, Sales Tracking, New EWP Requests, EWP Order, EWP Tools, settings, navigation and light/dark themes. Verify no unexpected errors in the browser console.
8. Roll back by restoring the V1.45 GitHub Pages source if needed. **No SQL migration, MFA/backend changes, Edge Function deployment or production-data writes required.**

**Testing limitation:** The release's browser checks use mocked PDF.js and PyMuPDF text positions—not a live PDF.js CDN extraction. Do not rely on the PDF Checker for ordering without confirming real hosted behavior.
