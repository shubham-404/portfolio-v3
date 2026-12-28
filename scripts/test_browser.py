from playwright.sync_api import sync_playwright
from pathlib import Path
import re,base64,sys,json
base=Path(__file__).resolve().parents[1]/'preview'
def inline(page='index.html'):
 path=base/page;html=path.read_text()
 css=(base/'site.css').read_text()
 js=(base/'interaction.js').read_text()
 html=re.sub(r'<link rel="stylesheet" href="[^"]+">',lambda m:'<style>'+css+'</style>',html)
 html=re.sub(r'<script src="[^"]+" defer></script>',lambda m:'<script>'+js+'</script>',html)
 def src(m):
  path=m.group(1)
  if path.startswith('http') or 'images/' not in path:return m.group(0)
  image_path=base/'images'/path.split('images/')[-1]
  if not image_path.exists():return m.group(0)
  data=base64.b64encode(image_path.read_bytes()).decode()
  return 'src="data:image/webp;base64,'+data+'"'
 html=re.sub(r'src="([^"]+)"',src,html)
 return html
results=[]
with sync_playwright() as p:
 browser=p.chromium.launch(headless=True,executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for width,height in [(1440,900),(390,844),(320,740),(768,1024)]:
  page=browser.new_page(viewport={'width':width,'height':height})
  errors=[];page.on('pageerror',lambda e: errors.append(str(e)))
  try:
   page.set_content(inline(),wait_until='load',timeout=16000)
   page.wait_for_timeout(1800)
   print('width',width,'title',page.title(), 'hero',page.locator('.hero-name').inner_text())
   if width in (1440,390):page.screenshot(path=f'/mnt/data/shubh-v35/docs/screens/hero-{width}.png')
   page.locator('#heroSeam').click(force=True);page.wait_for_timeout(850)
   if width in (1440,390):page.screenshot(path=f'/mnt/data/shubh-v35/docs/screens/hero-reveal-{width}.png')
   page.locator('#menuToggle').click(force=True);page.wait_for_timeout(900)
   if width in (1440,390):page.screenshot(path=f'/mnt/data/shubh-v35/docs/screens/menu-{width}.png')
   page.locator('#menuToggle').click(force=True);page.wait_for_timeout(900)
   page.locator('#work').scroll_into_view_if_needed();page.wait_for_timeout(1200)
   if width in (1440,390):page.screenshot(path=f'/mnt/data/shubh-v35/docs/screens/work-{width}.png')
   page.locator('#contact').scroll_into_view_if_needed();page.wait_for_timeout(1200)
   if width in (1440,390):page.screenshot(path=f'/mnt/data/shubh-v35/docs/screens/footer-{width}.png')
   overflow=page.evaluate('document.documentElement.scrollWidth > window.innerWidth')
   result={'width':width,'overflow':overflow,'errors':errors[:5], 'menuClose':page.locator('#menuToggle').get_attribute('aria-expanded')}
   print(json.dumps(result));results.append(result)
  except Exception as e:print('BROWSER ERROR',repr(e));results.append({'width':width,'error':str(e)})
  page.close()
 for slug in ['knowledgepulse','utsav','neuroshield','vault-book','inbuilt-js','portfolio-archive']:
  page=browser.new_page(viewport={'width':390,'height':844})
  errs=[];page.on('pageerror',lambda e:errs.append(str(e)))
  try:
   page.set_content(inline('work/'+slug+'/index.html'),wait_until='load',timeout=16000)
   page.wait_for_timeout(1700)
   if slug=='knowledgepulse':
    page.screenshot(path='/mnt/data/shubh-v35/docs/screens/case-390.png')
    page.locator('.case-pull').scroll_into_view_if_needed();page.wait_for_timeout(950)
    page.locator('.case-reveal-toggle').click(force=True);page.wait_for_timeout(900)
    page.screenshot(path='/mnt/data/shubh-v35/docs/screens/case-under-390.png')
   results.append({'case':slug,'overflow':page.evaluate('document.documentElement.scrollWidth > window.innerWidth'),'errors':errs[:3]})
  except Exception as e: results.append({'case':slug,'error':str(e)})
  page.close()
 browser.close()
Path('/mnt/data/shubh-v35/docs/browser-results.json').write_text(json.dumps(results,indent=2))
print('FINAL',json.dumps(results))
