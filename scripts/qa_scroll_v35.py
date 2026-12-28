from pathlib import Path
from playwright.sync_api import sync_playwright
import json
code=Path(__file__).with_name('test_browser.py').read_text().split('results=[]')[0]
exec(code)
out=Path(__file__).resolve().parents[1]/'docs/v35';results=[]
with sync_playwright() as p:
 b=p.chromium.launch(headless=True,executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for w,h in [(390,844),(1440,900),(2560,1440)]:
  pg=b.new_page(viewport={'width':w,'height':h})
  pg.set_content(inline(),wait_until='domcontentloaded');pg.wait_for_timeout(1500)
  pg.evaluate('scrollTo(0,innerHeight*.35)');pg.wait_for_timeout(250)
  hero_top=pg.locator('.hero').bounding_box()['y']
  pg.locator('#skills').evaluate('(e)=>e.scrollIntoView({block:"start"})');pg.wait_for_timeout(600)
  pg.locator('.skill-knob').first.evaluate('(e)=>e.click()');pg.wait_for_timeout(250)
  skills=pg.locator('.skill-bubble').first.evaluate('(e)=>({visible:getComputedStyle(e).visibility,opacity:getComputedStyle(e).opacity,background:getComputedStyle(e).backgroundColor,text:e.textContent})')
  if w==390:pg.screenshot(path=str(out/'skills-message-390.png'))
  pg.evaluate('const r=document.getElementById("routeCover");r.classList.add("is-closing")');pg.wait_for_timeout(800)
  cover=pg.locator('#routeCover').evaluate('(e)=>({visibility:getComputedStyle(e).visibility,panes:e.querySelectorAll(".route-left,.route-top,.route-right").length,transforms:[...e.querySelectorAll(".route-left,.route-top,.route-right")].map(x=>getComputedStyle(x).transform)})')
  if w==1440:pg.screenshot(path=str(out/'route-cover-1440.png'))
  pg.evaluate('const r=document.getElementById("routeCover");r.classList.remove("is-closing");r.classList.add("is-opening")')
  pg.wait_for_timeout(950)
  open_state=pg.locator('#routeCover').evaluate('(e)=>[...e.querySelectorAll(".route-left,.route-top,.route-right")].map(x=>getComputedStyle(x).transform)')
  results.append({'width':w,'heroTopAfter35vh':hero_top,'skillMessage':skills,'routeClosing':cover,'routeOpening':open_state,'overflow':pg.evaluate('document.documentElement.scrollWidth>innerWidth')})
  pg.close()
 b.close()
(out/'qa-scroll.json').write_text(json.dumps(results,indent=2))
print(json.dumps(results,indent=2))
