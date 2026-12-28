from pathlib import Path
from playwright.sync_api import sync_playwright
import json
code=Path(__file__).with_name('test_browser.py').read_text().split('results=[]')[0]
exec(code)
out=Path(__file__).resolve().parents[1]/'docs/v35';out.mkdir(parents=True,exist_ok=True)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
 page=b.new_page(viewport={'width':390,'height':844})
 errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.set_content(inline('work/knowledgepulse/index.html'),wait_until='domcontentloaded',timeout=16000)
 page.wait_for_timeout(1600)
 data={'initialMarks':page.locator('mark.is-marked').count(),'initialEngineeringHidden':page.locator('.case-under').get_attribute('aria-hidden')}
 # Avoid Playwright actionability auto-scroll loop in long sticky layout.
 page.evaluate('document.querySelector(".case-problem").scrollIntoView({block:"center"})')
 page.wait_for_timeout(700)
 data['marksAfterReading']=page.locator('mark.is-marked').count()
 page.locator('.case-reveal-toggle').evaluate('(el)=>el.click()')
 page.wait_for_timeout(300)
 data['engineeringHiddenAfterClick']=page.locator('.case-under').get_attribute('aria-hidden')
 data['overflow']=page.evaluate('document.documentElement.scrollWidth>innerWidth')
 data['errors']=errors
 page.screenshot(path=str(out/'case-390.png'))
 print(json.dumps(data),flush=True)
 b.close()
 (out/'qa-case.json').write_text(json.dumps(data,indent=2))
