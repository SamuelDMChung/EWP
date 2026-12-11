"""Read-only full release preflight, including exact V1.45 source preservation."""
from pathlib import Path
from hashlib import sha256
from html.parser import HTMLParser
from urllib.parse import urlsplit,unquote
import subprocess,zipfile,re
root=Path(__file__).resolve().parents[1]
base=Path('/mnt/data/EWP_Management_Portal_V1_45_WEB_FULL.zip')
assert base.is_file(), 'Missing canonical V1.45 source ZIP'
with zipfile.ZipFile(base) as z:
 assert z.testzip() is None
 old={n:sha256(z.read(n)).hexdigest() for n in z.namelist() if not n.endswith('/')}
files=[p for p in root.rglob('*') if p.is_file()]
js=[p for p in files if p.suffix in ('.mjs','.js')]
for p in js:
 r=subprocess.run(['node','--check',str(p)],capture_output=True,text=True)
 assert r.returncode==0,(str(p),r.stderr)
html=[p for p in files if p.suffix=='.html'];assert len(html)==11,len(html)
for p in html:
 s=p.read_text()
 assert 'V1.46 WEB · Developed by Samuel Chung' in s,p
 assert '?v=1.46' in s,p
class Parser(HTMLParser):
 def __init__(self):super().__init__();self.refs=[]
 def handle_starttag(self,tag,attrs):
  d=dict(attrs);self.refs.extend(d.get(k,'') for k in ('src','href'))
nrefs=0
for p in html:
 parser=Parser();parser.feed(p.read_text())
 for ref in parser.refs:
  if not ref or ref.startswith(('#','mailto:','tel:','data:','javascript:','//')) or '://' in ref:continue
  path=urlsplit(ref).path
  if not path or path=='/':continue
  target=(p.parent/unquote(path)).resolve()
  assert target.is_file() or (target.is_dir() and (target/'index.html').is_file()),(p,ref)
  nrefs+=1
imports=0
pat=re.compile(r'''(?:from\s*|import\s*\(|import\s*)(['"])(\.?\.?/[^'"]+)\1''')
for p in js:
 for m in pat.finditer(p.read_text()):
  path=m.group(2).split('?')[0]
  assert (p.parent/path).resolve().is_file(),(p,path)
  imports+=1
allowed={'PORTAL_HANDOFF.md','README.md','ewp-tools/javelin-spruce-checker/README.md','ewp-tools/javelin-spruce-checker/logic.mjs','ewp-tools/javelin-spruce-checker/app.mjs','portal-auth.mjs'}
changed=[]
for name,digest in old.items():
 p=root/name
 assert p.is_file(),f'Missing original file: {name}'
 if sha256(p.read_bytes()).hexdigest()!=digest:
  changed.append(name)
  assert name in allowed or name.endswith('/index.html') or name=='index.html',f'Unexpected source change {name}'
sql=[p for p in files if p.suffix=='.sql']
assert len(sql)==16,('SQL file inventory changed',len(sql))
for p in sql:
 assert sha256(p.read_bytes()).hexdigest()==old[str(p.relative_to(root))],f'SQL changed: {p}'
print('PASS V1.46 release preflight:',len(html),'HTML credits,',len(js),'JS syntax,',nrefs,'HTML refs,',imports,'imports,',len(sql),'unchanged SQL,',len(changed),'bounded baseline changes')
print('Source changes:',', '.join(changed))
