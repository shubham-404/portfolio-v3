from pathlib import Path
from playwright.sync_api import sync_playwright
import json
code=Path(__file__).with_name('test_browser.py').read_text().split('results=[]')[0]
exec(code)
report=[]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox'])
 for width in [320,390,768,1440,1920]:
  page=b.new_page(viewport={'width':width,'height':900 if width>=768 else 844})
  errs=[];page.on('pageerror',lambda e:errs.append(str(e)))
  page.set_content(inline(),wait_until='load')
  page.wait_for_timeout(1350)
  page.locator('#menuToggle').click(force=True)
  page.wait_for_timeout(100)
  opened=page.locator('#menuToggle').get_attribute('aria-expanded')
  page.locator('#menuToggle').click(force=True)
  closed=page.locator('#menuToggle').get_attribute('aria-expanded')
  page.locator('#heroSeam').click(force=True)
  page.wait_for_timeout(100)
  open_seam=page.locator('#hero').get_attribute('data-revealed')
  r={'width':width,'overflow':page.evaluate('document.documentElement.scrollWidth > innerWidth'),'menuOpen':opened,'menuClosed':closed,'reveal':open_seam,'errors':errs}
  report.append(r)
  page.close()
 # Case detail: ensure mark starts plain and reveal expands.
 page=b.new_page(viewport={'width':390,'height':844})
 errs=[];page.on('pageerror',lambda e:errs.append(str(e)))
 page.set_content(inline('work/knowledgepulse/index.html'),wait_until='load')
 page.wait_for_timeout(700)
 before=page.locator('mark.is-marked').count()
 page.locator('.case-pull').scroll_into_view_if_needed()
 page.locator('.case-reveal-toggle').click(force=True)
 page.wait_for_timeout(340)
 after=page.locator('.case-under').get_attribute('aria-hidden')
 page.screenshot(path='/mnt/data/shubh-v35/docs/screens/case-mobile-v34.png')
 report.append({'case':'knowledgepulse','markedInitially':before,'engineeringOpen':after,'overflow':page.evaluate('document.documentElement.scrollWidth > innerWidth'),'errors':errs})
 page.close();b.close()
Path('/mnt/data/shubh-v35/docs/QA_RESULTS.json').write_text(json.dumps(report,indent=2))
print(json.dumps(report,indent=2))
