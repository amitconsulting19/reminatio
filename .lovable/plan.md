
# Auxilium One Brain — build plan

This is a substantial multi-screen app (13 routes, 4 decision modules, wizard, audit log, notification system). I'll ship it in **4 stages**, each individually reviewable in your preview. Every stage matches the HTML prototype's design tokens exactly.

Note: the spec mentions React Router + Zustand + Tailwind config extensions. This project runs on **TanStack Start + TanStack Router + Tailwind v4** (tokens defined in `src/styles.css`, not a `tailwind.config.js`). I'll preserve every token, class semantic, font, and behavior — only the routing and CSS-authoring mechanics adapt to this stack. Zustand fits fine.

## Stage 1 — Foundation + Auth (this turn)
- Fonts (Cormorant Garamond, Barlow, Space Mono) loaded via `<link>` in `__root.tsx`
- Full design token system in `src/styles.css` (all dark bg, forest green, gold, red, cream, greys, borders) as CSS vars + Tailwind theme mappings
- Base body, input styling (email + password identical selector), focus ring, scrollbars
- Zustand: `useAppStore`, `useSessionStore`, `useNotifStore` with seed data
- `useAccessGuard`, `useToast` hooks; `<Toast>`, `<AccessGateToast>` primitives
- Reusable primitives: `<PillButton>`, `<Card>`, `<Eyebrow>`
- Routes + `GuardedRoute` wrapper enforcing the exact `canAccess` matrix
- **Screens shipped**: `/` landing, `/login`, `/forgot-password`, `/account-locked`, `/request-access` with all validation, demo login rules, countdown timer, success states

## Stage 2 — Shell + Dashboard + Wizard
- `<TopNav>`, `<Sidebar>`, `<ModuleBar>`, `<NotificationPanel>`, `<Drawer>`, `<Modal>`
- `/dashboard` (metric grid, active sessions, AT_RISK table, AI estimates, CPS reviews)
- `/sessions/new` 4-step wizard with live preview panel + launch overlay

## Stage 3 — Decision modules M1–M4
- `/sessions/:id/m1` ROAM: suggestion strip, weight banner + gates, score matrix, fatal-flaw drawer, scenario drawer, anomaly modal, `m1ProceedValidate`
- `/sessions/:id/m2` Monte Carlo: variable rows, AI approvals, `runMC` with 1.4s delay, distribution cards + SVG sparklines, tornado chart
- `/sessions/:id/m3` Bow-tie: option tabs, horizontal canvas (threats → preventive → event → recovery → consequences), element editor drawer, historical incidents drawer
- `/sessions/:id/m4` CPS: table with pinned AT_RISK rows, drawer with resolve/override flow, `updateBreachGateUI`, `m4Commit`

## Stage 4 — Decision Record + Audit + polish
- `/sessions/:id/record`: immutable banner + SHA-256 fingerprint, meta panel, outcome card, all module summaries
- `/audit`: filter panel with working filters, log table with row variants, checksum footer
- Accessibility sweep: Escape/Enter handling, aria roles, skip link, live region

## Technical notes
- File-based routing under `src/routes/` (`sessions.$id.m1.tsx`, etc.)
- All colors in `src/styles.css` `@theme`; no hardcoded hex in components — `bg-p800`, `text-cream`, `border-bd` etc.
- Zustand persists to `sessionStorage` so refresh keeps flags
- Sequential gate enforced in a single `GuardedRoute` reading store flags
- No `href="#"` anywhere; only `<Link>` or `<button type="button">`
- Input password field shares exact selector with email input

I'll proceed with Stage 1 immediately after approval.
