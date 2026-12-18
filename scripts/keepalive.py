"""Keep the CollegeBot demo on Streamlit Community Cloud awake.

Community Cloud puts an app to sleep after 12 hours without a visit. A plain HTTP request does not count:
it only gets the static page, and the app starts when a browser runs that page's JavaScript and connects.
So this opens the app in headless Chromium, presses the wake button if the app is asleep, and checks that
the app itself loads. Run by .github/workflows/keepalive.yml every 6 hours. Exit code 1 if it never loads.
"""
import sys
from playwright.sync_api import sync_playwright

URLS = ["https://collegebot-thapar.streamlit.app/"]
WAKE = "Yes, get this app back up!"


def visit(page, url):
    page.goto(url, wait_until="domcontentloaded", timeout=120_000)
    page.wait_for_timeout(10_000)
    btn = page.get_by_role("button", name=WAKE)
    if btn.count() > 0:
        print(f"asleep, waking: {url}")
        btn.click()
    # The app runs inside an iframe; it is up once Streamlit's own root element shows there.
    for _ in range(36):  # up to 6 minutes
        for frame in page.frames:
            try:
                if frame.locator('[data-testid="stApp"]').count() > 0:
                    print(f"up: {url}")
                    page.wait_for_timeout(15_000)  # stay connected for a moment so the visit counts
                    return True
            except Exception:
                pass
        page.wait_for_timeout(10_000)
    print(f"did not load: {url}")
    return False


def main():
    ok = True
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page()
        for url in URLS:
            ok = visit(page, url) and ok
        browser.close()
    sys.exit(0 if ok else 1)


if __name__ == "__main__":
    main()
