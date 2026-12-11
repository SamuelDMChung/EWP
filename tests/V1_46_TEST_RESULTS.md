# EWP Management Portal V1.46 WEB — Test Results

**Date:** December 9, 2026. **Source baseline:** complete user-supplied V1.45 ZIP. **Developer:** Samuel Chung.

## Functional tests

| Test | Result |
|---|---|
| New V1.46 single-digit units, ranges, three-digit and no-unit floors | PASS — 10 assertions |
| V1.44 rim, half-rim, wrapped heading, stair grouping | PASS — 24 assertions |
| V1.43 Microllam LVL grade normalization | PASS — 26 assertions |
| V1.42 Spruce cross-page continuation | PASS — 24 assertions |
| V1.40 no-unit whole-floor/large Ordered quantities | PASS — 24 assertions |
| V1.39 numbered/framing 209 grouping | PASS — 24 assertions |
| V1.45 prior Javelin checker regression | PASS — 54 assertions |
| Steel Beam Lookup historical regression | PASS — 29 assertions |
| V1.45 password-only login module | PASS — 10 assertions (simulated) |
| Snow Load historical regression | PASS — 40 assertions |
| Chromium browser with synthetic PDF.js fixture | PASS — 4 viewport/theme cases |
| Chromium browser with privately extracted original Burke PDFs, mocked PDF.js | PASS — 4 viewport/theme cases |
| Original Burke source PDFs, PyMuPDF geometry → current logic | PASS — 18 MATCH, 0 MISMATCH, 1 REVIEW |

**Core Node assertions: 255 (plus 10 login-module assertions = 265 total).** Note the older Steel Beam and Snow regression scripts intentionally retain their historical version assertions and passed without modifying the underlying tools.

## Release preflight

- ZIP CRC/inventory, all 11 HTML V1.46 credits and local static links, 109 JavaScript syntax checks/148 local imports, unchanged 16 SQL and protected backend files: verified using `tests/v1_46_release_verify.py`.
- No production Supabase access and no SQL changes required.
- Original customer PDFs and private positional replay fixtures are not packaged with the source ZIP.
- **Unverified:** actual hosted PDF.js parsing, GitHub Pages deploy, production email/password sign-in, user-initiated transactions. Browser test uses mocked PDF.js API; it is not live PDF.js verification.
