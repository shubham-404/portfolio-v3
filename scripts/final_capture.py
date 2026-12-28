from pathlib import Path
from playwright.sync_api import sync_playwright
code=Path(__file__).with_name('test_browser.py').read_text().split('results=[]')[0];exec(code)
with sync_playwright() as p:
 b=p.chromium.launch(headless=True,executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for width,height in [(1440,900),(390,844)]:
  page=b.new_page(viewport={'width':width,'height':height})
  page.set_content(inline(),wait_until='load');page.wait_for_timeout(1500)
  page.screenshot(path=f'/mnt/data/shubh-v35/docs/screens/v34-hero-{width}.png')
  page.locator('#heroSeam').click(force=True);page.wait_for_timeout(550)
  page.screenshot(path=f'/mnt/data/shubh-v35/docs/screens/v34-hero-open-{width}.png')
  page.locator('#menuToggle').click(force=True);page.wait_for_timeout(600)
  page.screenshot(path=f'/mnt/data/shubh-v35/docs/screens/v34-menu-{width}.png')
  page.locator('#menuToggle').click(force=True);page.wait_for_timeout(700)
  page.evaluate("document.querySelector('#work').scrollIntoView({behavior:'instant'})");page.wait_for_timeout(800)
  page.screenshot(path=f'/mnt/data/shubh-v35/docs/screens/v34-work-{width}.png')
  page.evaluate("document.querySelector('#contact').scrollIntoView({behavior:'instant'})");page.wait_for_timeout(800)
  page.screenshot(path=f'/mnt/data/shubh-v35/docs/screens/v34-contact-{width}.png')
  page.close()
 b.close()
print('Captured final home states')
