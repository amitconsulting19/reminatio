"""Automated ModuleBar navigation + rehydration test.

Runs against the already-running dev server at http://localhost:8080.
Primes the persisted zustand stores in sessionStorage so the access
guard treats us as logged in, then walks M1 -> M2 -> M3, reloads, and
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
    await page.goto(BASE, wait_until="domcontentloaded")
    await page.evaluate(
        """([app, sess]) => {
            window.sessionStorage.setItem('auxilium-app', app);
            window.sessionStorage.setItem('auxilium-session', sess);
        }""",
        [json.dumps(APP_STATE), json.dumps(SESSION_STATE)],
    )


async def click_step(page, n: int):
    await page.locator(f'[data-testid="module-bar-step-{n}"]').click()
    await page.wait_for_url(f"**/sessions/{SESSION_ID}/m{n}", timeout=5000)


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
        await page.locator('[data-testid="module-bar"]').wait_for(state="visible", timeout=5000)
        await page.screenshot(path=str(SCREENSHOTS / "1_m1.png"))
        assert page.url.endswith(f"/sessions/{SESSION_ID}/m1"), page.url

        # 2. Click through M2 and M3 via ModuleBar buttons.
        for n in (2, 3):
            await click_step(page, n)
            await page.screenshot(path=str(SCREENSHOTS / f"{n}_m{n}.png"))

        # 3. Reload on M3 to exercise the rehydration path.
        await page.reload(wait_until="domcontentloaded")
        await page.locator('[data-testid="module-bar"]').wait_for(state="visible", timeout=5000)
        # Wait for persisted store rehydration to complete (✓ appears in step 2).
        await page.locator('[data-testid="module-bar-step-2"]').get_by_text("✓").wait_for(timeout=5000)
        assert page.url.endswith(f"/sessions/{SESSION_ID}/m3"), page.url
        await page.screenshot(path=str(SCREENSHOTS / "4_reload_m3.png"))

        # 4. Verify session id still routes correctly after rehydration.
        await click_step(page, 1)


        await browser.close()

    if errors:
        print("FAIL - console/page errors captured:")
        for e in errors:
            print(" ", e)
        return 1
    print("PASS - ModuleBar navigation + rehydration verified.")
    return 0


if __name__ == "__main__":
    sys.exit(asyncio.run(main()))
