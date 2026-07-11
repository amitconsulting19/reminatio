# ModuleBar Verification Checklist

Manual + automated checks that ModuleBar navigation stays wired to the
active session and survives store rehydration.

## Manual checklist

Run through the preview after any change to `ModuleBar`, `session-store`,
`app-store`, or the `/sessions/$id/m*` routes.

- [ ] Login → land on `/dashboard` without console errors.
- [ ] Open `/sessions/SES-2851/m1` — ModuleBar renders 4 steps, M1 is
      the active pill (`border-p400 bg-p50`).
- [ ] Click M2 → URL becomes `/sessions/SES-2851/m2`, M2 is active,
      M1 pill shows the ✓ checkmark.
- [ ] Click M3, then M4 → URL updates each time to the same session id;
      no navigation to `/sessions/undefined/*`.
- [ ] Refresh the page on `/sessions/SES-2851/m3` → ModuleBar still
      shows the same active session id after rehydration (no flash to
      a different id, no infinite render loop).
- [ ] Locked steps (any `mNDone === false` beyond current) are disabled
      and do not navigate on click.
- [ ] If any CPS record has `breach: true`, M4 shows the `AT_RISK`
      badge with the correct count.
- [ ] No `Maximum update depth` warning in the console.
- [ ] No `getServerSnapshot` / hydration mismatch warning in the console.

## Automated test

`tests/e2e/module-bar.spec.py` drives Playwright against the local dev
server (`http://localhost:8080`), primes the persisted zustand stores in
`sessionStorage`, and asserts:

1. ModuleBar renders on `/sessions/SES-2851/m1`.
2. Clicking M2 / M3 navigates to the matching `/sessions/SES-2851/mN`
   URL and marks that pill active.
3. A full reload on `/sessions/SES-2851/m3` re-renders ModuleBar with
   the active session preserved (rehydration path).
4. The browser console produces no `Maximum update depth` or
   `getServerSnapshot` errors during the flow.

Run it from the repo root:

```bash
python3 tests/e2e/module-bar.spec.py
```

Exit code `0` = pass. Screenshots land in
`/tmp/browser/modulebar/screenshots/` for inspection.
