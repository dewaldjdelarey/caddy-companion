# CADDY APP — Phase 1

## Build
- Replace the template with a mobile-first golf companion using the requested brand system, responsive five-item navigation, installable PWA metadata, and accessible touch-first controls.
- Add Lovable Cloud account access for email/password, Google, and Lovable; include registration, login, logout, confirmation-aware signup, password recovery, and a dedicated password-reset screen.
- Create private profile and settings data with row-level ownership policies, signup-time profile defaults, and typed app/future-golf data contracts.
- Add onboarding for display name, experience, units (metres by default), known/unknown handicap, optional picture, and optional golf-bag setup.
- Build Home, Play, Caddie, Stats, and Profile views. Show only real account data; clearly mark scoring, multiplayer, recommendations, and handicap calculations as future-phase features.

## Technical approach
- Use TanStack Start routes, reusable React/TypeScript modules, existing shadcn controls, and semantic Tailwind v4 tokens.
- Keep signed-in views behind a client-side authenticated layout; use the generated Cloud client and row-level security for account-owned reads/writes.
- Apply database schema through the Lovable Cloud migration tool; do not add repository migration files because this project directs schema changes through Cloud.
- Add manifest and app icons only; offline caching, realtime multiplayer, and native packaging remain future work.
- Validate mobile and desktop screens in the preview, run the focused test suite, check database policies, and report any provider-dependent flows that cannot be completed without an inbox or an existing user account.

## Not in Phase 1
- Functional scorecards, course data, round creation/joining/resuming, live synchronization, club recommendations, or calculated handicaps.
- Tables for the future golf entities; include typed contracts and a short schema roadmap only.
