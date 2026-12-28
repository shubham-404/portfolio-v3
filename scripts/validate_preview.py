from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote,urlparse
root=Path(__file__).resolve().parents[1]/'preview'
class L(HTMLParser):
 def __init__(self):super().__init__();self.links=[]
 def handle_starttag(self,tag,attrs):
  d=dict(attrs)
  if tag=='a' and 'href' in d:self.links.append(('href',d['href']))
  if tag in ('img','script') and 'src' in d:self.links.append(('src',d['src']))
  if tag=='link' and 'href' in d:self.links.append(('href',d['href']))
files=list(root.rglob('*.html'))
missing=[];total=0
for file in files:
 p=L();p.feed(file.read_text());
 for k,ref in p.links:
  if ref.startswith(('http:','https:','mailto:','#','data:','tel:')):continue
  u=urlparse(ref)
  target=(file.parent/unquote(u.path)).resolve()
  total+=1
  if not target.is_file():missing.append((str(file.relative_to(root)),ref))
print(f'{len(files)} HTML routes, {total} local references; missing: {len(missing)}')
if missing:
 print('\n'.join(str(x) for x in missing[:20]));raise SystemExit(1)
