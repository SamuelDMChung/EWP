"""V1.46 browser regression for single-digit units plus retained unnumbered floors.
Optionally replay privately extracted PDF text positions with --fixture JSON.
The PDF.js API is mocked; this is NOT actual hosted PDF.js verification.
"""
from pathlib import Path
from playwright.sync_api import sync_playwright
import argparse,re,json
root=Path(__file__).resolve().parents[1]
p=argparse.ArgumentParser();p.add_argument('--fixture');args=p.parse_args()
html=(root/'ewp-tools/javelin-spruce-checker/index.html').read_text()
html=re.sub(r'<link\b[^>]*>','',html)
html=re.sub(r'<script\b[^>]*src="[^"]*"[^>]*>\s*</script>','',html)
css='\n'.join((root/f).read_text() for f in ['portal-nav.css','theme.css','ewp-tools/tools.css','ewp-tools/javelin-spruce-checker/checker.css'])
html=html.replace('</head>','<style>'+css+'</style></head>')
logic=(root/'ewp-tools/javelin-spruce-checker/logic.mjs').read_text()
app=(root/'ewp-tools/javelin-spruce-checker/app.mjs').read_text()
logic=re.sub(r'\bexport\s+(?=(?:const|function|class|async)\b)','',logic)
app=re.sub(r'^import\s+.*?;\s*$','',app,flags=re.M)
app=re.sub(r'async function getPdfJs\(\)\{.*?\n\}\nasync function readPdfPages','async function getPdfJs(){return globalThis.__pdfjsFake;}\nasync function readPdfPages',app,flags=re.S)
assert 'return globalThis.__pdfjsFake' in app

def item(x,y,txt,h=792):
 return {'str':txt,'transform':[1,0,0,1,x,h-y],'width':max(8,len(txt)*3),'height':10}
def synthetic():
 j=[item(150,45,'Layout Material List Report'),item(37,95,'Level: L4 Framing'),item(261,124,'2nd half - rim and blockings'),item(37,175,'TSCa1'),item(99,175,'16\'0"0'),item(156,175,'1 3/4" x 11 7/8" 1.55E TimberStrand LSL'),item(509,175,'1'),item(540,175,'1'),item(290,219,'stair #3'),item(37,245,'TS15'),item(99,245,'10\'0"0'),item(156,245,'3 1/2" x 11 7/8" 1.55E TimberStrand LSL'),item(509,245,'1'),item(540,245,'1')]
 s=[item(20,45,'Griff Building Supplies Ltd'),item(470,80,'CUSTOMER COPY'),item(20,270,'ORDERED REMAIN'),item(24,310,'COMMENT'),item(129,310,'L4D2 - 2ND HALF OF RIM AND'),item(410,310,'1'),item(129,320,'BLOCKINGS'),item(24,341,'LSL11178'),item(129,341,'1-3/4" X 11-7/8" TIMBERSTRAND LSL 1.55E'),item(325,341,'16'),item(420,341,'LF'),item(129,353,'1 - 16\''),item(24,373,'COMMENT'),item(129,373,'L4D2 - STAIR #3'),item(410,373,'1'),item(24,394,'LSL31178'),item(129,394,'3-1/2" X 11-7/8" TIMBERSTRAND LSL 1.55E'),item(325,394,'10'),item(420,394,'LF'),item(129,405,'1 - 10\'')]
 return {'j':[{'page':1,'height':792,'items':j,'annotations':[]}],'s':[{'page':1,'height':792,'items':s,'annotations':[]}]}
fixture=json.loads(Path(args.fixture).read_text()) if args.fixture else synthetic()
fake='''const GlobalWorkerOptions={workerSrc:''};
function getDocument({data}){const key=String.fromCharCode(data[0]);const pages=globalThis.__fixture[key];return {promise:Promise.resolve({numPages:pages.length,getPage:async n=>({getViewport:()=>({height:pages[n-1].height}),getTextContent:async()=>({items:pages[n-1].items}),getAnnotations:async()=>pages[n-1].annotations,cleanup:()=>{}})}),destroy:async()=>{}};}
globalThis.__pdfjsFake={GlobalWorkerOptions,getDocument};'''
with sync_playwright() as pw:
 browser=pw.chromium.launch(headless=True,executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for theme,width in [('light',1320),('dark',1320),('light',768),('dark',390)]:
  pg=browser.new_page(viewport={'width':width,'height':900},accept_downloads=True)
  errors=[];pg.on('pageerror',lambda error:errors.append(str(error)))
  pg.set_content(html,wait_until='load');pg.evaluate('(theme)=>document.documentElement.setAttribute("data-ewp-theme",theme)',theme)
  pg.evaluate('(d)=>globalThis.__fixture={A:d.j,B:d.s}',fixture)
  pg.add_script_tag(content=fake+'\n'+logic+'\n'+app)
  def infile(label,tag):return {'name':label+'.pdf','mimeType':'application/pdf','buffer':tag.encode()}
  pg.locator('#checkerFiles').set_input_files([infile('JavelinL4','A'),infile('SpruceL4','B')]);pg.wait_for_function('()=>document.querySelector("#checkerResults").hidden===false',timeout=12000)
  match=int(pg.locator('#checkerMatches').inner_text());mismatch=int(pg.locator('#checkerMismatches').inner_text());review=int(pg.locator('#checkerReviews').inner_text())
  want=(18,0,1) if args.fixture else (2,0,0)
  assert (match,mismatch,review)==want,(match,mismatch,review,pg.locator('#checkerDetails').inner_text()[:1000])
  pg.locator('#checkerFilter').select_option('all')
  labels=pg.locator('.checker-section-title').all_inner_texts()
  assert ('Rim and blockings' if args.fixture else '2nd half - Rim and blockings') in labels,labels
  if not args.fixture: assert 'Stair #3' in labels,labels
  if args.fixture:
   for label in ['1','2','3','4']:
    assert label in labels,labels
   rim=pg.locator('.checker-item').filter(has_text='LSL 1.3 · 1.25" × 11.875" · Rim and blockings')
   assert rim.count()==1,rim.count()
   assert rim.locator('summary .checker-tag').get_attribute('data-state')=='REVIEW'
   rim_text=rim.inner_text();assert '480.00 LF' in rim_text,rim_text
  else:
   rim=pg.locator('.checker-item').filter(has_text='LSL 1.55 · 1.75" × 11.875" · 2nd half - Rim and blockings')
   assert rim.count()==1
  assert pg.evaluate('document.documentElement.scrollWidth <= window.innerWidth+4')
  assert not errors,errors
  if width==1320 and theme=='light':
   path=(Path('/mnt/data/v146_synthetic_browser.png')) if not args.fixture else Path('/mnt/data/v146_private_original_browser.png')
   pg.screenshot(path=str(path),full_page=True)
  print('PASS V1.46 checker browser',width,theme,'original private replay' if args.fixture else 'synthetic',want)
  pg.close()
 browser.close()
