"""Static release integrity and V1.44 preservation checks (no live Supabase or browser access)."""
from pathlib import Path
from hashlib import sha256
from html.parser import HTMLParser
from urllib.parse import urlsplit,unquote
import zipfile,re,subprocess
root=Path(__file__).resolve().parents[1]
base=Path('/mnt/data/EWP_Management_Portal_V1_44_WEB_FULL.zip')
assert base.is_file()
with zipfile.ZipFile(base) as z:
 assert z.testzip() is None
 old={n:sha256(z.read(n)).hexdigest() for n in z.namelist() if not n.endswith('/')}
allfiles=[p for p in root.rglob('*') if p.is_file()]
js=[p for p in allfiles if p.suffix in ('.mjs','.js')]
for p in js:
 r=subprocess.run(['node','--check',str(p)],capture_output=True,text=True)
 assert r.returncode==0,(str(p),r.stderr)
html=[p for p in allfiles if p.suffix=='.html']
assert len(html)==11,len(html)
for p in html:
 s=p.read_text()
 assert 'V1.45 WEB · Developed by Samuel Chung' in s,p
 assert '?v=1.45' in s,p
class Parser(HTMLParser):
 def __init__(self): super().__init__();self.refs=[]
 def handle_starttag(self,tag,attrs):
  d=dict(attrs); self.refs.extend(d.get(k,'') for k in ('src','href'))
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
 for m in pat.finditer(p.read_text(errors='replace')):
  target=(p.parent/unquote(urlsplit(m.group(2)).path)).resolve()
  assert target.is_file(),(p,m.group(2));imports+=1
removed={'mfa-client.mjs','tests/v1_41_mfa_client_regression.mjs','tests/browser_mfa_v1_41.py','tests/browser_mfa_v1_38.py'}
allowed={'portal-auth.mjs','shared-settings.mjs','portal.css','forecast/auth.mjs','README.md','PORTAL_HANDOFF.md'}
changed=[]
for name,oldsha in old.items():
 p=root/name
 if not p.exists():
  assert name in removed,('unapproved missing source',name)
  continue
 if sha256(p.read_bytes()).hexdigest()!=oldsha:
  changed.append(name)
  assert name in allowed or p.suffix=='.html',('unexpected baseline alteration',name)
 if name.endswith('.sql') or name.startswith('supabase/') or name.startswith('functions/') or name.startswith('forecast/') and name not in {'forecast/auth.mjs','forecast/index.html'} or name=='workspace-auth.mjs':
  assert sha256(p.read_bytes()).hexdigest()==oldsha,('protected SQL or backend modified',name)
assert not (root/'mfa-client.mjs').exists()
assert not any('portalMfa' in (root/f).read_text() for f in ['index.html','portal-auth.mjs','shared-settings.mjs'])
assert not any('mfa-client' in (root/f).read_text() for f in ['index.html','portal-auth.mjs','shared-settings.mjs'])
assert not any('ewp_mfa_' in p.read_text() for p in js if '/tests/' not in str(p))
assert len(list(root.rglob('*.sql')))==len([n for n in old if n.endswith('.sql')])==16
assert (root/'.nojekyll').exists()
for name in ('EWP_MANAGEMENT_PORTAL_V1_45_NEW_CHAT_HANDOFF.md','docs/V1_45_DEPLOYMENT.md','tests/V1_45_TEST_RESULTS.md'):
 assert (root/name).exists()
print(f'PASS V1.45 static preflight: {len(allfiles)} files, {len(js)} JavaScript syntax, {len(html)} page version stamps, {nrefs} local HTML refs, {imports} JS imports, 16 unchanged SQL')
print('Changed original files:',', '.join(changed))
print('Removed MFA-only files:',', '.join(sorted(removed)))
