from pathlib import Path
from playwright.sync_api import sync_playwright
import json,sys
code=Path(__file__).with_name('test_browser.py').read_text().split('results=[]')[0]
exec(code)
folder=Path(__file__).resolve().parents[1]/'docs/v35'
folder.mkdir(exist_ok=True,parents=True)
reports=[]
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
 for width,height in [(1440,900),(390,844),(320,740),(768,1024),(1920,1080)]:
  page=browser.new_page(viewport={'width':width,'height':height},reduced_motion='no-preference')
  errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  try:
   page.set_content(inline(),wait_until='domcontentloaded',timeout=15000)
   page.wait_for_timeout(1700)
   if width in (1440,390):page.screenshot(path=str(folder/f'hero-{width}.png'))
   page.evaluate('window.scrollTo(0,Math.floor(innerHeight*.26))');page.wait_for_timeout(300)
   stage=page.locator('.hero').bounding_box()
   page.locator('#menuToggle').click(force=True,timeout=3000)
   menu_open=page.locator('#menuToggle').get_attribute('aria-expanded')
   menu_visible=page.locator('#mainMenu').evaluate('e=>getComputedStyle(e).visibility')
   page.locator('#menuToggle').click(force=True,timeout=3000)
   menu_closed=page.locator('#menuToggle').get_attribute('aria-expanded')
   page.locator('#heroSeam').click(force=True,timeout=3000)
   page.wait_for_timeout(800)
   if width in (1440,390):page.screenshot(path=str(folder/f'reveal-{width}.png'))
   page.locator('#menuToggle').click(force=True,timeout=3000)
   menu_over_reveal=page.locator('#mainMenu').evaluate('e=>getComputedStyle(e).visibility')
   page.locator('#menuToggle').click(force=True,timeout=3000)
   page.locator('#work-gallery').scroll_into_view_if_needed(timeout=3000)
   page.wait_for_timeout(1100)
   if width in (1440,390):page.screenshot(path=str(folder/f'work-{width}.png'))
   pinned=page.locator('.work-threshold').evaluate('e=>getComputedStyle(e).position')
   page.locator('#skills').scroll_into_view_if_needed(timeout=3000)
   page.wait_for_timeout(900)
   knob=page.locator('.skill-knob').first
   knob.click(force=True,timeout=3000)
   bubble=page.locator('.skill-play').first.get_attribute('class')
   if width in (1440,390):page.screenshot(path=str(folder/f'skills-{width}.png'))
   overflow=page.evaluate('document.documentElement.scrollWidth > innerWidth')
   result={'width':width,'heroTopAfter26vh':stage['y'] if stage else None,'menuOpened':menu_open,'menuClosed':menu_closed,'menuVisibility':menu_visible,'menuOverReveal':menu_over_reveal,'workSticky':pinned,'skillTriggered':bubble,'overflow':overflow,'errors':errors}
   print(json.dumps(result),flush=True);reports.append(result)
  except Exception as e:
   reports.append({'width':width,'error':str(e),'errors':errors});print('FAIL',width,str(e)[:240],flush=True)
  page.close()
 for slug in ['knowledgepulse','api-monitoring-system']:
  page=browser.new_page(viewport={'width':390,'height':844})
  errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  try:
   page.set_content(inline(f'work/{slug}/index.html'),wait_until='domcontentloaded',timeout=15000)
   page.wait_for_timeout(500)
   page.locator('.case-pull').scroll_into_view_if_needed(timeout=3000)
   page.wait_for_timeout(600)
   page.locator('.case-reveal-toggle').click(force=True,timeout=3000)
   page.wait_for_timeout(550)
   reports.append({'case':slug,'toggle':page.locator('.case-under').get_attribute('aria-hidden'),'overflow':page.evaluate('document.documentElement.scrollWidth>innerWidth'),'errors':errors})
  except Exception as e:reports.append({'case':slug,'error':str(e),'errors':errors})
  page.close()
 browser.close()
(folder/'qa.json').write_text(json.dumps(reports,indent=2))
