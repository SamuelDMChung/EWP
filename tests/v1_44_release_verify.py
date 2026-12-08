"""V1.44 complete source preflight versus the exact V1.43 canonical ZIP."""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit,unquote
from hashlib import sha256
import re,subprocess,zipfile
root=Path(__file__).resolve().parents[1]
base=Path('/mnt/data/EWP_Management_Portal_V1_43_WEB_FULL.zip')
assert base.is_file(),base
with zipfile.ZipFile(base) as z:
 assert z.testzip() is None,'V1.43 baseline CRC failed'
 original={n:sha256(z.read(n)).hexdigest() for n in z.namelist() if not n.endswith('/')}
files=[p for p in root.rglob('*') if p.is_file() and '__pycache__' not in p.parts]
assert not any(p.suffix.lower()=='.pdf' for p in files),'Customer PDF accidentally bundled'
assert not any('private' in p.name.lower() or 'TC25280' in p.name or 'C13192' in p.name for p in files),'Private fixtures bundled'
js=[p for p in files if p.suffix in ('.js','.mjs')]
for p in js:
 res=subprocess.run(['node','--check',str(p)],capture_output=True,text=True)
 assert res.returncode==0,(p,res.stderr)
html=[p for p in files if p.suffix=='.html' and 'tests' not in p.parts]
assert len(html)==11,len(html)
for p in html:
 text=p.read_text()
 assert 'V1.44 WEB · Developed by Samuel Chung' in text,('Missing credit',p)
 assert '?v=1.44' in text,('Missing cache refresh',p)
class Refs(HTMLParser):
 def __init__(self):super().__init__();self.refs=[]
 def handle_starttag(self,tag,attrs):
  d=dict(attrs);self.refs.extend(d.get(k,'') for k in ('src','href'))
nrefs=0
for p in html:
 parser=Refs();parser.feed(p.read_text())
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
  assert target.is_file(),(p,m.group(2))
  imports+=1
allow={'README.md','PORTAL_HANDOFF.md','ewp-tools/javelin-spruce-checker/README.md','ewp-tools/javelin-spruce-checker/logic.mjs','ewp-tools/javelin-spruce-checker/app.mjs'}
changed=[]
for name,digest in original.items():
 p=root/name
 assert p.is_file(),('Missing canonical source',name)
 if sha256(p.read_bytes()).hexdigest()!=digest:
  changed.append(name)
  assert name in allow or p.suffix=='.html',('Unexpected modification',name)
 if name.startswith('supabase/') or (name.startswith('forecast/') and not name.endswith('.html')) or name.endswith('.sql') or name in ['mfa-client.mjs','portal-auth.mjs','shared-settings.mjs','workspace-auth.mjs','v1_38_mfa_staging.sql']:
  assert sha256(p.read_bytes()).hexdigest()==digest,('Protected file changed',name)
assert len(list(root.rglob('*.sql')))==len([n for n in original if n.endswith('.sql')]),'SQL count changed'
for target in ['tests/v1_44_checker_rim_sections_regression.mjs','tests/browser_checker_v1_44.py','tests/v1_44_beam_regression.mjs','tests/v1_44_snow_regression.mjs','tests/V1_44_TEST_RESULTS.md','docs/V1_44_DEPLOYMENT.md','EWP_MANAGEMENT_PORTAL_V1_44_NEW_CHAT_HANDOFF.md']:
 assert (root/target).is_file(),('Missing release file',target)
app=(root/'ewp-tools/javelin-spruce-checker/app.mjs').read_text()
assert 'logic.mjs?v=1.44' in app
logic=(root/'ewp-tools/javelin-spruce-checker/logic.mjs').read_text()
for needle in ['function rimBlockSection','function stairOnlySection','pendingRimComment','Unspecified rim/blocking section','prior.code===c','lvlTrailingGrades']:
 assert needle in logic,needle
mfa=(root/'mfa-client.mjs').read_text()
assert "request('/auth/v1/user',undefined,'GET')" in mfa
assert "request('/auth/v1/factors',undefined,'GET')" not in mfa
print(f'PASS V1.44 source preflight: {len(files)} files, {len(js)} JavaScript syntax, {len(html)} HTML credits, {nrefs} local refs, {imports} JS imports, {len(changed)} modified baseline files; 16 SQL and protected backend unchanged.')
print('Baseline changes:',', '.join(changed))
