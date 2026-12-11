# V1.45 WEB Deployment — Demo Without 2FA

1. **Preflight:** Using an authorized Supabase database connection, confirm `SELECT enforcement_enabled FROM ewp_private.mfa_control WHERE id=1;` returns `false` (not possible from this session). Do not change it without additional authorization.
2. Back up the live GitHub Pages repository, including the `.nojekyll` file. No SQL migration or Edge Function update is necessary.
3. Replace site contents with **the entire V1.45 source ZIP**, commit and push; wait for Pages build to complete.
4. Open the live website in a private window; ensure footer says **V1.45 WEB · Developed by Samuel Chung**. Hard-refresh (Ctrl/Cmd+Shift+R).
5. Confirm normal Supabase email/password login and that **no 2FA prompts/approval settings** appear. Test session persistence, sign-out, login error behavior, navigation, shared Settings, light/dark themes and the 6 workspaces; check other checker/tools page titles.
6. Independently verify Project Tracking, Forecast, Sales Project Tracking, New EWP Requests, EWP Order and EWP Tools; upload no real files during the demo smoke test unless authorized.
7. If `Failed to fetch` occurs, check `https://dmlodguzwgsbbirptajw.supabase.co/auth/v1/health` and browser DevTools Network for the `auth/v1/token` request; MFA removal does not fix connection errors.
8. Rollback: restore V1.44 website source if needed. SQL and production data were not changed.

**Security:** No service-role API key should be put in the GitHub Pages source. MFA is temporarily not enforced by the website; revisit security design after the demo.
