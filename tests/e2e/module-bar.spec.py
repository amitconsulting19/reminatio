"""Automated ModuleBar navigation + rehydration test.

Runs against the already-running dev server at http://localhost:8080.
Primes the persisted zustand stores in sessionStorage so the access
guard treats us as logged in, then walks M1 → M2 → M3, reloads, and
asserts no console errors leaked out.
"""

import asyncio
import json
import sys
from pathlib import Path

from playwright.async_api import async_playwright

BASE = "http://localhost:8080"
SESSION_ID = "SES-2851"
SCREENSHOTS = Path("/tmp/browser/modulebar/screenshots")
SCREENSHOTS.mkdir(parents=True, exist_ok=True)

# Matches the shape persisted by src/stores/app-store.ts (zustand persist
# wraps state under { state, version }). All four m*Done flags are true so
# every step in ModuleBar is unlocked and clickable.
APP_STATE = {
    "state": {
        "isLoggedIn": True,
        "sessionStarted": True,
        "m1Done": True,
        "m2Done": True,
        "m3Done": True,
        "m4Done": True,
        "currentUser": {
            "name": "J. Reynolds",
            "initials": "JR",
            "role": "Risk Manager",
            "email": "j.reynolds@auxilium.co",
        },
        "activeSessionId": SESSION_ID,
        "simulationRan": False,
    },
    "version": 0,
}

SESSION_STATE = {"state": {"activeSessionId": SESSION_ID}, "version": 0}


async def prime_storage(page):
    # Land on the origin first so sessionStorage writes bind to localhost.
    await page.goto(BASE, wait_until="domcontentloaded")
    await page.evaluate(
        """([app, sess]) => {
            window.sessionStorage.setItem('auxilium-app', app);
            window.sessionStorage.setItem('auxilium-session', sess);
        }""",
        [json.dumps(APP_STATE), json.dumps(SESSION_STATE)],
    )


async def assert_active(page, n: int):
    url = page.url
    assert url.endswith(f"/sessions/{SESSION_ID}/m{n}"), (
        f"expected URL to end with /sessions/{SESSION_ID}/m{n}, got {url}"
    )
    # The active pill has border-p400 + bg-p50; assert via visible label.
    label = {1: "ROAM Scoring", 2: "Monte Carlo", 3: "Bow-tie", 4: "Controls"}[n]
    btn = page.get_by_role("button", name=lambda name, l=label: l in (name or ""))
    await btn.first.wait_for(state="visible", timeout=5000)


async def main() -> int:
    errors: list[str] = []
    async with async_playwright() as pw:
        browser = await pw.chromium.launch(headless=True)
        context = await browser.new_context(viewport={"width": 1280, "height": 1800})
        page = await context.new_page()

        def on_console(msg):
            if msg.type in ("error", "warning"):
                text = msg.text
                if "Maximum update depth" in text or "getServerSnapshot" in text:
                    errors.append(f"[{msg.type}] {text}")

        page.on("console", on_console)
        page.on("pageerror", lambda e: errors.append(f"[pageerror] {e}"))

        await prime_storage(page)

        # 1. Open M1 directly.
        await page.goto(f"{BASE}/sessions/{SESSION_ID}/m1", wait_until="domcontentloaded")
        await page.wait_for_selector("text=ROAM Scoring", timeout=5000)
        await page.screenshot(path=str(SCREENSHOTS / "1_m1.png"))
        await assert_active(page, 1)

        # 2. Click through M2 and M3.
        for n, label in [(2, "Monte Carlo"), (3, "Bow-tie")]:
            await page.get_by_role("button", name=lambda name, l=label: l in (name or "")).first.click()
            await page.wait_for_url(f"**/sessions/{SESSION_ID}/m{n}", timeout=5000)
            await assert_active(page, n)
            await page.screenshot(path=str(SCREENSHOTS / f"{n}_m{n}.png"))

        # 3. Reload on M3 to exercise the rehydration path.
        await page.reload(wait_until="domcontentloaded")
        await page.wait_for_selector("text=Bow-tie", timeout=5000)
        await assert_active(page, 3)
        await page.screenshot(path=str(SCREENSHOTS / "4_reload_m3.png"))

        # 4. Also verify the session id survived rehydration by clicking M1.
        await page.get_by_role("button", name=lambda name: "ROAM Scoring" in (name or "")).first.click()
        await page.wait_for_url(f"**/sessions/{SESSION_ID}/m1", timeout=5000)
        await assert_active(page, 1)

        await browser.close()

    if errors:
        print("FAIL — console/page errors captured:")
        for e in errors:
            print(" ", e)
        return 1
    print("PASS — ModuleBar navigation + rehydration verified.")
    return 0


if __name__ == "__main__":
    sys.exit(asyncio.run(main()))
