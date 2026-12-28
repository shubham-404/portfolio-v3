from pathlib import Path
from playwright.sync_api import sync_playwright
code=Path(__file__).with_name('test_browser.py').read_text().split('results=[]')[0]
exec(code)
with sync_playwright() as p:
 b=p.chromium.launch(headless=True,executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for width,height in [(390,844),(1440,900)]:
  page=b.new_page(viewport={'width':width,'height':height})
  page.set_content(inline(),wait_until='domcontentloaded');page.wait_for_timeout(1250)
  page.locator('#skills').evaluate('(el)=>el.scrollIntoView({block:"start"})');page.wait_for_timeout(1200)
  page.screenshot(path=f'/mnt/data/shubh-v35/docs/v35/skills-clean-{width}.png')
  page.locator('.skill-knob').first.evaluate('(el)=>el.click()');page.wait_for_timeout(260)
  page.screenshot(path=f'/mnt/data/shubh-v35/docs/v35/skills-active-{width}.png')
  print(width,page.locator('.skill-bubble').first.evaluate('(el)=>({opacity:getComputedStyle(el).opacity,visible:getComputedStyle(el).visibility})'))
  page.close()
 b.close()
