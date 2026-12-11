/* V1.44: Preserve qualified rim/blocking headings (1st / 2nd half) and
 * multiline Spruce COMMENT continuations; keep numbered stair groups distinct.
 * V1.43: Normalize LVL grades such as Spruce `MICROLLAM LVL 2` to Javelin 2.0E;
 * preserve grade distinctions and fractional / decimal dimensions.
 * V1.42: Match Spruce items spanning PDF page breaks without splitting or double counting;
 * retain whole-floor Javelin/Spruce reports without unit headings;
 * preserve numbered/framing-group logic and parse thousands-separated Spruce
 * Ordered LF values whose left edge shifts outside the narrow quantity column.
 * All base Javelin rows retained; strikeouts/highlights ignored.
 */
const VULGAR_FRACTIONS={'¼':'1/4','½':'1/2','¾':'3/4','⅛':'1/8','⅜':'3/8','⅝':'5/8','⅞':'7/8','⅓':'1/3','⅔':'2/3'};
export const clean=s=>String(s??'').replace(/([0-9])(?=[¼½¾⅛⅜⅝⅞⅓⅔])/g,'$1 ').replace(/[¼½¾⅛⅜⅝⅞⅓⅔]/g,c=>VULGAR_FRACTIONS[c]).replace(/[“”″]/g,'\"').replace(/[’′]/g,"'").replace(/\s+/g,' ').trim();
// Dimensions can arrive as decimals, simple fractions or mixed fractions in either PDF.
// A fraction must not be mistaken for a decimal or truncated at its first digit.
const DIMENSION_PART=String.raw`(?:\d+(?:\.\d+)?(?:\s*[- ]\s*\d+\s*\/\s*\d+)?|\d+\s*\/\s*\d+)`;
const DIMENSION_PAIR=new RegExp(`(${DIMENSION_PART})\\s*\"?\\s*[X×]\\s*(${DIMENSION_PART})\\s*\"?`,'i');
const BEFORE_TJI=new RegExp(`(${DIMENSION_PART})\\s*\"?\\s*TJI`,'i');
export function dimension(text){
 const s=clean(text).replace(/(\d)\s*[-–]\s*(\d+\s*\/\s*\d+)/g,'$1 $2');
 const mixed=s.match(/^(\d+)\s+(\d+)\s*\/\s*(\d+)$/);
 if(mixed&&Number(mixed[3])>0)return Number(mixed[1])+Number(mixed[2])/Number(mixed[3]);
 const fraction=s.match(/^(\d+)\s*\/\s*(\d+)$/);
 if(fraction&&Number(fraction[2])>0)return Number(fraction[1])/Number(fraction[2]);
 return /^\d+(?:\.\d+)?$/.test(s)?Number(s):null;
}
export function feet(text){
 const s=clean(text);
 const m=s.match(/^(\d+(?:\.\d+)?)\s*'\s*(\d+(?:\.\d+)?)?\s*(?:"\s*\d+)?/);
 return m?Number(m[1])+Number(m[2]||0)/12:null;
}
const normNum=n=>Number.isFinite(n)?String(Math.round(n*10000)/10000):'?';
export function productSpec(input){
 // Normalize hyphenated mixed fractions, but never erase decimal points.
 const s=clean(input).toUpperCase().replace(/(\d)\s*[-–]\s*(\d+\s*\/\s*\d+)/g,'$1 $2');
 if(/(?:WEB\s+STIFFENER|BACKER\s+BLOCK)/.test(s))return null;
 const type=/\bTJI\b/.test(s)?'TJI':/\b(?:PARALLAM|PSL)\b/.test(s)?'PSL':/\b(?:TIMBERSTRAND|LSL)\b/.test(s)?'LSL':/\b(?:MICROLLAM|LVL)\b/.test(s)?'LVL':null;
 if(!type)return {key:null,label:clean(input),type:'UNKNOWN',ambiguous:true};
 // Microllam LVL is sometimes printed as "LVL 2" in Spruce, while Javelin
 // writes "2.0E Microllam LVL". These are the same explicit grade (2.0E).
 // Do not drop grade distinctions: LVL 1.9E and 2.0E remain different products.
 const explicitGrade=s.match(/\b(\d+(?:\.\d+)?)\s*E\b/)?.[1]||'';
 const tjiGrade=s.match(/\bTJI\s*(\d{2,4})\b/)?.[1]||'';
 const lvlTrailingGrades=type==='LVL'?[...s.matchAll(/\bLVL\s+(\d+(?:\.\d+)?)(?:\s*E)?\b/g)].map(m=>m[1]):[];
 const lvlTrailingGrade=lvlTrailingGrades[0]||'';
 const gradeConflict=type==='LVL'&&new Set([explicitGrade,...lvlTrailingGrades].filter(Boolean).map(Number)).size>1;
 const rawGrade=type==='TJI'?tjiGrade:(explicitGrade||lvlTrailingGrade);
 // Keep the historic `2.0` grade in product keys, so prior saved/grouped
 // LVL keys and older Framing/whole-floor regressions remain compatible.
 const lvlNumber=Number(rawGrade);
 const grade=(type==='LVL'&&rawGrade)?(Number.isInteger(lvlNumber)?lvlNumber.toFixed(1):normNum(lvlNumber)):rawGrade;
 let width=null,depth=null;
 const pair=s.match(DIMENSION_PAIR);
 if(pair){width=dimension(pair[1]);depth=dimension(pair[2]);}
 if(type==='TJI'){
  if(depth==null){const candidate=s.match(BEFORE_TJI);depth=candidate?dimension(candidate[1]):null;}
  // Javelin gives nominal depth, but omits the physical flange width.
  if(width==null&&{'230':1,'360':1,'560':1}[grade])width=grade==='560'?3.5:2+5/16;
 }
 const key=!gradeConflict&&grade&&width!=null&&depth!=null?`${type}|${grade}|${normNum(width)}|${normNum(depth)}`:null;
 const gradeLabel=type==='LVL'&&grade?`${grade}E`:grade||'?';
 return {key,type,grade,width,depth,label:`${type} ${gradeLabel} · ${width??'?'}" × ${depth??'?'}"`,ambiguous:!key};
}
// Determine format from actual PDF page contents, never from the filename.
// Low-confidence or conflicting evidence must be assigned by the user.
export function classifyPdfPages(pages){
 const lines=pages.slice(0,Math.min(pages.length,3)).flatMap(p=>(p.lines||[]).map(l=>clean(l.text).toUpperCase()));
 const blob=lines.join('\n');
 const j=(/LAYOUT MATERIAL LIST REPORT/.test(blob)?4:0)+(/PLOT\s*ID|PLOTID/.test(blob)?1:0)+(/NET\s*QTY/.test(blob)?1:0)+(/\bPLIES\b/.test(blob)?1:0);
 const s=(/GRIFF BUILDING SUPPLIES/.test(blob)?2:0)+(/CUSTOMER COPY/.test(blob)?2:0)+(/\bORDERED\b/.test(blob)?1:0)+(/\bREMAIN\b/.test(blob)?1:0)+(/\bCOMMENT\b/.test(blob)?1:0);
 if(j>=4&&j>=s+2)return {kind:'j',confidence:j,reason:'Javelin material-list headings'};
 if(s>=4&&s>=j+2)return {kind:'s',confidence:s,reason:'Spruce sales-order headings'};
 return {kind:null,confidence:Math.max(s,j),reason:'Unrecognized or ambiguous document; choose Javelin or Spruce manually'};
}
export function cutsFromDescription(desc){
 const text=clean(desc); const out=[];
 for(const m of text.matchAll(/(?:^|[,;\s])([0-9]+)\s*[-–]\s*([0-9]+(?:\.[0-9]+)?)\s*'\s*(?:([0-9]+(?:\.\d+)?)\s*\")?/g)){
  const qty=Number(m[1]), length=Number(m[2])+(Number(m[3]||0)/12);
  if(qty>0&&qty<=10000&&length>0&&length<200)out.push({qty,length});
 }
 return out;
}
export function pdfLinesFromItems(items,pageHeight){
 const tokens=items.filter(x=>typeof x.str==='string'&&x.str.trim()).map(x=>({text:clean(x.str), x:Number(x.transform?.[4]??x.x??0),y:Math.round((pageHeight-Number(x.transform?.[5]??(pageHeight-x.y??0)))*10)/10, width:Number(x.width)||0,height:Number(x.height)||10,hasHeight:Number(x.height)>0}));
 tokens.sort((a,b)=>a.y-b.y||a.x-b.x);
 const lines=[];
 for(const t of tokens){
  let line=lines.length?lines[lines.length-1]:null;
  if(!line||Math.abs(line.y-t.y)>2.4){line={y:t.y,tokens:[]};lines.push(line);}
  line.tokens.push(t);
 }
 for(const line of lines){line.tokens.sort((a,b)=>a.x-b.x);line.text=line.tokens.map(t=>t.text).join(' ');}
 return lines;
}
// Only explicit FreeText instructions are relevant to comparison. All visual
// annotations (especially StrikeOut and Highlight) are ignored entirely: PDF
// annotation rectangles never choose or delete a material row.
export function pdfAnnotations(annots,pageNumber){
 return (annots||[]).filter(a=>
  (typeof a.subtype==='string'?a.subtype:typeof a.type==='string'?a.type:a.annotationType===3?'FreeText':'').toLowerCase()==='freetext'
 ).map(a=>({type:'FreeText',contents:clean(a.contentsObj?.str||a.contents||''),page:pageNumber}));
}
function cols(line,breaks){return breaks.map(([min,max])=>clean(line.tokens.filter(t=>t.x>=min&&t.x<max).map(t=>t.text).join(' ')));}
// Floor-wide reports often have no numeric unit headings. Normalize their
// human-readable floor labels so both sources share a comparison group.
function floorSection(text){
 const src=clean(text).toUpperCase();
 const words=['FIRST','SECOND','THIRD','FOURTH','FIFTH','SIXTH','SEVENTH','EIGHTH','NINTH','TENTH'];
 const floor=src.match(/\b(FIRST|SECOND|THIRD|FOURTH|FIFTH|SIXTH|SEVENTH|EIGHTH|NINTH|TENTH|\d{1,2}(?:ST|ND|RD|TH))\s+FLOOR\b/);
 if(floor){let n=words.indexOf(floor[1]);if(n<0)n=Number.parseInt(floor[1],10)-1;const name=words[n]||floor[1];return `${name.slice(0,1)}${name.slice(1).toLowerCase()} Floor`;}
 const namedFloor=src.match(/\b(MAIN|GROUND|BASEMENT|UPPER|LOWER)\s+FLOOR\b/);
 if(namedFloor)return `${namedFloor[1][0]}${namedFloor[1].slice(1).toLowerCase()} Floor`;
 const level=src.match(/\bLEVEL\s*(\d{1,2})\b/);
 if(level)return `Level ${Number(level[1])}`;
 // Short Spruce floor-only comments such as "L2 EAST" are the same as Javelin's "Level: Level 2".
 const short=src.match(/^L(\d{1,2})(?:D\d+)?(?:\s+(?:EAST|WEST))?$/);
 if(short)return `Level ${Number(short[1])}`;
 return null;
}
// Javelin and Spruce use different spellings, wrappers and line breaks for
// rim/blocking headings. Keep a half qualifier in the GROUP KEY so that 1st
// half, 2nd half and unsuffixed rim materials are never merged.
function rimBlockSection(text){
 const t=clean(text).toUpperCase().replace(/[–—]/g,'-');
 if(!/\bRIM\s*(?:AND|&)\s*BLOCKINGS?\b/.test(t))return null;
 const half=t.match(/\b(1ST|FIRST|2ND|SECOND)\s+HALF\b/);
 const prefix=half?(/^(?:1ST|FIRST)$/.test(half[1])?'1st half - ':'2nd half - '):'';
 return `${prefix}Rim and blockings`;
}
function stairOnlySection(text){
 const m=clean(text).match(/^STAIRS?\s*#?\s*(\d{1,2})$/i);
 return m?`Stair #${Number(m[1])}`:null;
}
function javelinHeading(text){
 const t=clean(text);
 const framing=t.match(/^FRAMING\s+(\d{1,3})(?:\s*\(\s*(?:UNIT\s+)?\d{1,3}(?:\s*[-–]\s*\d{1,3})?\s*\))?$/i);
 if(framing)return framing[1];
 const rim=rimBlockSection(t);if(rim)return rim;
 const stair=stairOnlySection(t);if(stair)return stair;
 // Material-table unit headings may be 1, 2, 3, 4, 101, or 303. Only
 // accept standalone, centered headings: project titles such as UNIT 1-4
 // must never become an individual unit.
 const unit=t.match(/^(?:UNIT\s+)?(\d{1,3})(\s*\+\s*STAIRS?)?$/i);
 if(unit)return String(Number(unit[1]))+(unit[2]?' + stairs':'');
 return null;
}
export function parseJavelin(pages){
 const records=[],annotations=[],warnings=[],pageLevels=new Map(),ambiguousLevelPages=new Set();
 let currentLevel='Unspecified level',unit='Unspecified section';
 for(const page of pages){
  const pageNo=page.page,lines=page.lines||[];
  const anns=(page.annotations||[]).map(a=>({...a,type:a.type||a.subtype,page:a.page||pageNo})).filter(a=>/^FreeText$/i.test(a.type));
  annotations.push(...anns);
  if(!lines.length)warnings.push(`Javelin p.${pageNo}: no selectable text; page may be scanned or flattened.`);
  if(page.annotationReadError)warnings.push(`Javelin p.${pageNo}: annotation information could not be inspected (${page.annotationReadError}).`);
  for(const line of lines){
   const t=clean(line.text),y=line.y;
   if(/\bLevel\s*:\s*(.+)/i.test(t)){
    currentLevel=t.match(/\bLevel\s*:\s*(.+)/i)[1].trim();
    if(pageLevels.has(pageNo)&&pageLevels.get(pageNo)!==currentLevel)ambiguousLevelPages.add(pageNo);
    pageLevels.set(pageNo,currentLevel);unit=floorSection(currentLevel)||'Unspecified section';continue;
   }
   // Section titles in Javelin are centered above their material table.
   // Preserve qualified rim/blocking and standalone numbered stair sections.
   const heading=javelinHeading(t);
   if(heading&&line.tokens.some(x=>x.x>230&&x.x<400)){
    unit=heading;continue;
   }
   if(!line.tokens.some(x=>x.x>=535)||y<60||y>745)continue;
   const [plot,length,description,pliesText,qtyText]=cols(line,[[32,95],[95,153],[153,500],[500,532],[532,568]]);
   if(!/^\d+(?:\.\d+)?\s*'/.test(length)||!/^\d+$/.test(qtyText))continue;
   const qty=Number(qtyText),plies=Number(pliesText);
   if(!(qty>0&&qty<100000)||!(plies>0&&plies<100)){warnings.push(`Javelin p.${pageNo}: invalid quantity/plies near ${plot}.`);continue;}
   const actualLength=feet(length);if(actualLength===null){warnings.push(`Javelin p.${pageNo}: unrecognized length near ${plot}.`);continue;}
   const spec=productSpec(description);if(spec===null)continue;
   const record={source:'Javelin',page:pageNo,y,plot,unit,level:currentLevel,description,length:actualLength,qty,plies,spec,originalSpec:spec,notes:[],excluded:false};
   if(plies!==1)record.notes.push(`Multi-ply Javelin row (${plies} plies; Net Qty ${qty}); verify order quantity.`);
   if(!spec.key)record.notes.push('Product specifications could not be normalized unambiguously.');
   records.push(record);
  }
 }
 // A grade note on a continuation page inherits the same level as the prior page.
 let inherited='Unspecified level';for(const p of pages){if(pageLevels.has(p.page))inherited=pageLevels.get(p.page);else pageLevels.set(p.page,inherited);}
 const overrideAnns=annotations.filter(a=>/freetext/i.test(a.type)&&/all\s+joists\s+(\d+)\s*,?\s*typ\.?\s*this\s+level/i.test(a.contents||''));
 const gradeByLevel=new Map();
 for(const ann of overrideAnns){
  if(ambiguousLevelPages.has(ann.page)){warnings.push(`Javelin p.${ann.page}: multiple levels on page; grade-note scope unresolved.`);continue;}
  const level=pageLevels.get(ann.page)||'Unspecified level';
  if(!gradeByLevel.has(level))gradeByLevel.set(level,new Set());
  gradeByLevel.get(level).add(ann.contents.match(/all\s+joists\s+(\d+)/i)[1]);
 }
 const appliedLevels=new Map();
 for(const [level,grades] of gradeByLevel){
  if(grades.size!==1){warnings.push(`Conflicting TJI grade notes for ${level}: ${[...grades].join(', ')}.`);continue;}
  const grade=[...grades][0];appliedLevels.set(level,grade);
  for(const r of records){if(r.level!==level||r.spec?.type!=='TJI')continue;
   const width=grade==='560'?3.5:2+5/16;
   r.spec={...r.spec,grade,width,key:r.spec.depth==null?null:`TJI|${grade}|${normNum(width)}|${normNum(r.spec.depth)}`,label:`TJI ${grade} · ${width}" × ${r.spec.depth}"`,ambiguous:r.spec.depth==null};
   r.notes.push(`Original ${r.originalSpec.label}; applied explicit level-wide TJI ${grade} note.`);
  }
 }
 const singleGrade=appliedLevels.size===1?[...appliedLevels.values()][0]:null;
 // Crucial: do not interpret strikeouts. They may have inconsistent geometry
 // in PDF.js and previously caused Unit 201's valid adjacent LSL to disappear.
 // Every parsed base row stays included unless a user manually excludes it.
 for(const a of annotations.filter(x=>/freetext/i.test(x.type)&&!overrideAnns.includes(x)))warnings.push(`Javelin p.${a.page}: unrecognized FreeText note (${a.contents||'no text'}); review the source.`);
 return {records,excluded:[],annotations,warnings,gradeOverride:singleGrade,stats:{pages:pages.length,rows:records.length,excluded:0}};
}
function sectionName(text){
 const original=clean(text).replace(/^COMMENT\s*/i,'');
 const t=original.replace(/^L\d+(?:D\d+)?\s*(?:EAST|WEST)?\s*[-–]?\s*/i,'');
 const rim=rimBlockSection(t);if(rim)return rim;
 // Main FRAMING number takes precedence over parenthetical UNIT range.
 // Example: FRAMING 209 (UNIT 110-114) is the 209 group, not Unit 110.
 const framing=t.match(/\bFRAMING\s+(\d{1,3})\b/i);if(framing)return String(Number(framing[1]));
 // A range (UNIT 1-4 / UNIT 110-114) identifies the whole project, not
 // an individual unit. Preserve the preceding floor-level comment instead.
 const m=t.match(/\bUNIT\s+(\d{1,3})\b(?!\s*[-–]\s*\d{1,3}\b)(\s*\+\s*STAIRS?)?/i);
 if(m)return String(Number(m[1]))+(m[2]?' + stairs':'');
 const n=t.match(/\b(\d{3})\s*\+\s*STAIR/i);if(n)return n[1]+' + stairs';
 const stair=stairOnlySection(t);if(stair)return stair;
 // No unit comment: match the floor label, not an incidental street address.
 return floorSection(original);
}
function descOf(line,maxX=322){return clean(line.tokens.filter(t=>t.x>=126&&t.x<maxX).map(t=>t.text).join(' '));}
function orderedToken(line){
 // Spruce right-aligns Ordered quantities. 4+ digits start LEFT of x=320,
 // so select the numeric token by its quantity-column location, not x>=320.
 const tokens=line.tokens.filter(t=>t.x>=295&&t.x<370&&/^\d[\d,]*$/.test(t.text)).sort((a,b)=>a.x-b.x);
 if(!tokens.length)return null;
 const parts=[tokens[0]];
 for(const token of tokens.slice(1)){
  const prior=parts[parts.length-1];
  if(token.x>(prior.x+(Number(prior.width)||0)+5))break;
  parts.push(token);
 }
 return {x:parts[0].x,text:parts.map(t=>t.text).join('')};
}
export function parseSpruce(pages){
 const records=[],warnings=[];let section='Unspecified section',active=null,level='',pendingRimComment=null;
 const isProductCode=c=>/^(?:TJI\d+|PSL\d+|LSL\w+|LVL\w+)$/i.test(c);
 const isGradeText=d=>/^(?:(?:LSL|LVL|PSL|TJI|RIM)\s+)?\d+(?:\.\d+)?\s*E$/i.test(d);
 const cutsLF=text=>cutsFromDescription(text).reduce((sum,c)=>sum+c.qty*c.length,0);
 const incomplete=r=>r?.um==='LF'&&(!cutsFromDescription(r.description).length||Math.abs(cutsLF(r.description)-r.ordered)>0.05);
 const pagesOf=r=>r.pages||(r.pages=[r.page]);
 const addContinuation=(r,text,pageNo)=>{
  if(text){r.description+=' '+text;}
  if(!pagesOf(r).includes(pageNo))r.pages.push(pageNo);
 };
 const flush=()=>{
  if(!active)return;
  active.description=clean(active.description);
  active.cuts=cutsFromDescription(active.description);
  active.spec=productSpec(active.description);
  if(!active.spec){active=null;return;}
  if(!active.spec.key)active.notes.push('Unrecognized product specification.');
  if(active.um==='LF'){
   const total=active.cuts.reduce((sum,c)=>sum+c.qty*c.length,0);
   if(!active.cuts.length)active.notes.push('Missing or unreadable cut-length description.');
   else if(Math.abs(total-active.ordered)>0.05)active.notes.push(`Cut breakdown totals ${total} LF, but Ordered is ${active.ordered} LF.`);
  }
  if(active.um==='PC'){
   const match=active.description.match(/\b(\d+(?:\.\d+)?)\s*'\s*(?:TIMBERSTRAND|LSL|PARALLAM|PSL)/i);
   active.stockLength=match?Number(match[1]):(/16$/.test(active.code)?16:null);
   if(active.stockLength===null)active.notes.push('Stock length not identified.');
  }
  // The same completed row can be printed at both sides of a page boundary.
  // Suppress it ONLY when the product, quantity and complete cuts are identical.
  const last=records[records.length-1];
  const same=last&&active.isFirstOnPage&&active.page===last.page+1&&
   last.code===active.code&&last.section===active.section&&
   last.ordered===active.ordered&&last.um===active.um&&
   last.spec?.key&&last.spec.key===active.spec?.key&&
   clean(last.description)===active.description;
  if(same){
   pagesOf(last);for(const p of pagesOf(active))if(!last.pages.includes(p))last.pages.push(p);
   warnings.push(`Spruce page ${active.page}: exact repeated material ${active.code} not counted twice.`);
  }else records.push(active);
  active=null;
 };
 for(const page of pages){
  let firstMaterial=true,footer=false;
  const lines=page.lines||[];
  if(!lines.length)warnings.push(`Spruce p.${page.page}: no selectable text; page may be scanned.`);
  for(const line of lines){
   const y=line.y;if(y<295||y>630)continue;
   const text=clean(line.text);
   // Do not treat buyer names, totals or payment details as continuation text.
   // Header/footer order can vary between PDF.js exports.
   if(/\b(?:Sub\s*Total|Payment\s+Method\s*\(?s\)?|Eligible\s+for\s+discount)\b/i.test(text)){
    footer=true;continue;
   }
   if(footer)continue;
   const c=clean(line.tokens.filter(t=>t.x>=18&&t.x<117).map(t=>t.text).join(' '));
   const d=descOf(line);
   // Some Spruce comments wrap across two description lines, e.g.
   // L4D2 - 2ND HALF OF RIM AND / BLOCKINGS. Reconstruct the heading before
   // assigning a section; a free-standing BLOCKINGS continuation is not a
   // new section. Never use a previous unit as the default for a partial rim.
   if(pendingRimComment){
    if(!c&&y>pendingRimComment.y&&y-pendingRimComment.y<=24&&/^BLOCKINGS?\b/i.test(d)){
     const merged=rimBlockSection(pendingRimComment.text+' '+d);
     if(merged)section=merged;
     else warnings.push(`Spruce p.${page.page}: incomplete rim/blocking heading could not be reconstructed.`);
     pendingRimComment=null;
     continue;
    }
    warnings.push(`Spruce p.${pendingRimComment.page}: incomplete rim/blocking heading; kept separate for review.`);
    section='Unspecified rim/blocking section';
    pendingRimComment=null;
   }
   if(/^COMMENT\b/i.test(c)){
    flush();
    if(/\bRIM\s*(?:AND|&)\s*$/i.test(d)){
     pendingRimComment={text:d,y,page:page.page};
     // This is deliberately not an ordinary Level 4 or previous unit group.
     section='Unspecified rim/blocking section';
    }else{
     const n=sectionName(d);
     if(n)section=n;
     else if(/^L\d/i.test(d))level=d;
    }
    continue;
   }
   if(/^AB$/.test(c)||/^(?:ZONE|FUEL)/.test(c)){flush();continue;}
   if(isProductCode(c)){
    const qty=orderedToken(line);
    const ordered=qty?Number(qty.text.replace(/,/g,'')):NaN;
    const um=clean(line.tokens.filter(t=>t.x>=418&&t.x<445).map(t=>t.text).join(' ')).split(' ')[0].toUpperCase();
    const headingText=qty?descOf(line,qty.x):d;
    // A repeated product code at the start of the next page is often the
    // *same* unfinished material, not a new order. Require matching code,
    // Ordered quantity, UM and section and an incomplete previous cut list.
    const prior=active||records[records.length-1];
    const canRejoin=firstMaterial&&prior&&pagesOf(prior).at(-1)===page.page-1&&
      incomplete(prior)&&prior.code===c&&prior.section===section&&
      (Number.isFinite(ordered)?prior.ordered===ordered&&prior.um===um:true)&&
      (!headingText||prior.description.includes(headingText)||isGradeText(headingText));
    if(canRejoin){
     if(!active){active=records.pop();}
     addContinuation(active,headingText&&!active.description.includes(headingText)?headingText:'',page.page);
     firstMaterial=false;continue;
    }
    // A heading without an ordered quantity is not enough to invent a row.
    if(!Number.isFinite(ordered)||ordered<=0||!['LF','PC'].includes(um)){
     flush(); // Never attach an unreadable new product's cut list to the prior material.
     warnings.push(`Spruce p.${page.page}: cannot safely read Ordered/UM for ${c}.`);
     continue;
    }
    flush();
    active={source:'Spruce',page:page.page,pages:[page.page],y,code:c,section,level,description:headingText,ordered,um,notes:[],isFirstOnPage:firstMaterial};
    firstMaterial=false;
   }else if(c&&/^[A-Z][A-Z0-9/.-]{2,20}$/i.test(c)&&!['ITEM','DESCRIPTION','REMAIN','SOLD','ORDERED','ELIGIBLE','SUBTOTAL','PAYMENT'].includes(c.toUpperCase())){
    // Unknown non-material labels can occur in a footer or across columns.
    // Only a row with a genuine order quantity and UM closes the material.
    const qty=orderedToken(line);
    const um=clean(line.tokens.filter(t=>t.x>=418&&t.x<445).map(t=>t.text).join(' ')).split(' ')[0].toUpperCase();
    if(qty&&['LF','PC','EA','EACH','SH'].includes(um)){
     flush();warnings.push(`Spruce p.${page.page}: unrecognized order item code ${c}. Review this row.`);
    }
   }else if(d&&!(text.match(/(?:subtotal|sales tax|price|amount|eligible|signature|charge|payment)/i))){
    if(!active&&firstMaterial){
     // A missing/reflowed repeated code must not orphan the next-page grade
     // and cut list. Reopen only an incomplete material from the prior page.
     const last=records[records.length-1];
     if(last&&pagesOf(last).at(-1)===page.page-1&&incomplete(last)&&
        (isGradeText(d)||cutsFromDescription(d).length))active=records.pop();
    }
    if(active&&(!c||c.length===0)&&(pagesOf(active).at(-1)===page.page||incomplete(active)))
     addContinuation(active,d,page.page);
    else if(!active&&firstMaterial&&(isGradeText(d)||cutsFromDescription(d).length))
     warnings.push(`Spruce p.${page.page}: continuation text could not be safely linked to a preceding material row.`);
   }
  }
  if(pendingRimComment){
   warnings.push(`Spruce p.${pendingRimComment.page}: incomplete rim/blocking heading at page end.`);
   pendingRimComment=null;
  }
  // Keep the last unfinished material open through the page boundary.
  // A later material heading will flush it after parsing its continuation.
 }
 flush();
 return {records,warnings,stats:{pages:pages.length,rows:records.length}};
}

const aggregate=records=>{
 const groups=new Map();
 for(const r of records){if(r.spec===null)continue;
  const key=`${r.unit||r.section}|${r.spec?.key||r.spec?.label}`;
  if(!groups.has(key))groups.set(key,{key,section:r.unit||r.section,spec:r.spec,cut:new Map(),stock:[],total:0,items:[],notes:[]});
  const g=groups.get(key);g.items.push(r);g.notes.push(...r.notes);
  if(r.source==='Javelin'){
   g.cut.set(r.length,(g.cut.get(r.length)||0)+r.qty);g.total+=r.length*r.qty;
  }else if(r.um==='PC'){
   g.stock.push({length:r.stockLength,qty:r.ordered,page:r.page});g.total+=r.ordered*(r.stockLength||0);
  }else{for(const c of r.cuts)g.cut.set(c.length,(g.cut.get(c.length)||0)+c.qty);g.total+=r.ordered;}
 }
 return groups;
};
function lengthList(g){return [...(g?.cut||[])].sort((a,b)=>b[0]-a[0]).map(([len,qty])=>`${qty} × ${len}'`).join(', ')||'—';}
const near=(a,b)=>Math.abs(a-b)<.05;
function cutListsEqual(e,a){
 if(e.cut.size!==a.cut.size)return false;
 for(const [len,qty] of e.cut)if((a.cut.get(len)||0)!==qty)return false;
 return true;
}
function isStockSection(e,a){return /rim and blockings/i.test(e?.section||a?.section||'');}
function overlapStatus(e,a){
 if(!e||!a)return 'MISMATCH';
 const stockLF=a.stock.reduce((sum,x)=>sum+(x.length||0)*x.qty,0);
 // Even when Javelin includes a multi-ply entry, the unmultiplied Net Qty
 // provides a conservative minimum: fewer LF cannot satisfy that requirement.
 if(a.stock.length&&a.stock.every(x=>x.length)&&stockLF+.0001<e.total)return 'MISMATCH';
 if(isStockSection(e,a)&&!a.stock.length&&a.total+.0001<e.total)return 'MISMATCH';
 // Net Qty is already the number of material pieces; 'Plies' is not a
 // quantity multiplier. Matching verified cuts must not be downgraded merely
 // because a Javelin row says 2 plies. Retain its informational note.
 const uncertain=e.notes.some(n=>/ambiguous|could not/i.test(n))||a.notes.some(n=>/unreadable|missing|could not|unrecognized|totals/i.test(n));
 if(uncertain)return 'REVIEW';
 if(a.stock.length){
  if(a.stock.some(x=>!x.length))return 'REVIEW';
  return 'REVIEW'; // A gross stock allowance isn't proof of a viable cutting layout.
 }
 if(cutListsEqual(e,a)&&near(e.total,a.total))return 'MATCH';
 // In Rim/Blockings, 16-ft material can be ordered as cutting stock. Extra LF
 // is not an exact cut match, but could be deliberate purchasing allowance.
 if(isStockSection(e,a)&&a.cut.has(16)&&a.total+0.0001>=e.total)return 'REVIEW';
 return 'MISMATCH';
}
// Report exact piece-length differences without confusing stock substitutions with cuts.
export function compareCutLengths(expected,ordered){
 const lengths=new Set([...(expected?.cut?.keys()||[]),...(ordered?.cut?.keys()||[])]);
 return [...lengths].sort((a,b)=>b-a).map(length=>{
  const expectedQty=expected?.cut.get(length)||0,actualQty=ordered?.cut.get(length)||0;
  return {length,expectedQty,actualQty,difference:actualQty-expectedQty,state:actualQty<expectedQty?'short':actualQty>expectedQty?'extra':'match'};
 });
}
function differenceSummary(rows){
 return rows.filter(x=>x.difference!==0).map(x=>`${x.difference<0?'Missing':'Extra'} ${Math.abs(x.difference)} × ${x.length}′ (${Math.round(Math.abs(x.difference)*x.length*100)/100} LF)`).join('; ');
}
export function compareMaterials(javelin,spruce,manualChanges=[]){
 // User-approved manual changes are session-only, never persisted or written to Supabase.
 const changes=new Map(manualChanges.map(x=>[x.recordId,x]));
 const candidates=[...javelin.records,...javelin.excluded.filter(r=>changes.get(`${r.page}|${r.y}|${r.plot}`)?.action==='include')];
 const eRows=candidates.map(r=>{
  const id=`${r.page}|${r.y}|${r.plot}`;const c=changes.get(id);
  if(!c)return r;
  if(c.action==='exclude')return null;
  const copy={...r,notes:[...r.notes,`Manual override: ${c.reason||'user-reviewed'}`]};
  if(c.grade&&copy.spec?.type==='TJI'){
   copy.spec={...copy.spec,grade:c.grade,key:`TJI|${c.grade}|${normNum(c.grade==='560'?3.5:2+5/16)}|${normNum(copy.spec.depth)}`,label:`TJI ${c.grade} · ${c.grade==='560'?3.5:2+5/16}" × ${copy.spec.depth}"`};
  }
  if(c.quantity!=null&&Number.isSafeInteger(Number(c.quantity))&&Number(c.quantity)>=0)copy.qty=Number(c.quantity);
  return copy;
 }).filter(Boolean);
 // If one report has one floor-wide, unnumbered section while the other
 // report provides no comparable heading, safely use that sole floor label.
 // Never remap a numbered unit, framing group, or multiple distinct sections.
 let expectedRows=eRows,orderedRows=spruce.records;
 const eSections=new Set(eRows.map(r=>r.unit)),sSections=new Set(spruce.records.map(r=>r.section));
 if(eSections.size===1&&sSections.size===1){
  const [ej]=eSections,[sa]=sSections;
  if(ej==='Unspecified section'&&sa!=='Unspecified section'&&floorSection(sa)===sa)
   expectedRows=eRows.map(r=>({...r,unit:sa}));
  else if(sa==='Unspecified section'&&ej!=='Unspecified section'&&floorSection(ej)===ej)
   orderedRows=spruce.records.map(r=>({...r,section:ej}));
 }
 const expected=aggregate(expectedRows),actual=aggregate(orderedRows);
 const allKeys=new Set([...expected.keys(),...actual.keys()]);const details=[];
 for(const key of allKeys){
  const e=expected.get(key),a=actual.get(key);
  const baseStatus=overlapStatus(e,a);
  const status=baseStatus; // Only real differences and unsupported stock configurations require attention.
  const cuts=a?.stock?.length?[]:compareCutLengths(e,a);
  const diffSummary=differenceSummary(cuts);
  let reason='Exact product and cut lengths agree.';
  if(!e)reason='Extra material in Spruce (not found in adjusted Javelin).';
  else if(!a)reason='Material missing from Spruce (present in adjusted Javelin).';
  else if(a.stock.length){const stockLF=a.stock.reduce((s,x)=>s+(x.length||0)*x.qty,0);reason=stockLF<e.total?`Definite minimum-stock shortage: requires at least ${e.total} LF, ordered ${stockLF} LF (before kerf).`:`Stock substitution: ${stockLF} LF ordered vs ${e.total} LF required. Cutting feasibility and waste need confirmation.`;}
  else if(isStockSection(e,a)&&baseStatus==='REVIEW'&&!cutListsEqual(e,a))reason=`Rim/blocking stock allowance differs: ${a.total} LF ordered vs ${e.total} LF of finished cuts. Confirm the extra stock/cutting plan.`;
  else if(isStockSection(e,a)&&baseStatus==='MISMATCH'&&a.total<e.total)reason=`Definite shortage: ${e.total} LF of finished cuts required, ${a.total} LF ordered (before kerf).`;
  else if(baseStatus==='MISMATCH')reason=diffSummary||'Different length/quantity breakdown or total LF.';
  else if(baseStatus==='REVIEW')reason='Uncertain specifications, quantity interpretation, or PDF extraction.';
  details.push({key,section:e?.section||a?.section,product:e?.spec?.label||a?.spec?.label,status,baseStatus,reason,cutDeltas:cuts,diffSummary,stockComparison:Boolean(a?.stock?.length),expected:e?lengthList(e):'—',actual:a?(a.stock.length?a.stock.map(s=>`${s.qty} × ${s.length||'?'}' stock`).join(', '):lengthList(a)):'—',expectedLF:e?.total??0,actualLF:a?.total??0,javelinPages:e?.items.map(x=>x.page)||[],sprucePages:a?[...new Set(a.items.flatMap(x=>x.pages||[x.page]))].sort((x,y)=>x-y):[],notes:[...(e?.notes||[]),...(a?.notes||[])]});
 }
 const globalWarnings=[...javelin.warnings,...spruce.warnings];
 // Parser diagnostics remain available to QA, but do not create user-facing
 // review counts. Show only MATERIAL discrepancies/stock reviews in the UI.
 const stats={match:details.filter(x=>x.status==='MATCH').length,mismatch:details.filter(x=>x.status==='MISMATCH').length,review:details.filter(x=>x.status==='REVIEW').length};
 const overall=stats.mismatch?'MISMATCH':stats.review?'MANUAL REVIEW REQUIRED':'MATCH';
 return {details:details.sort((a,b)=>a.section.localeCompare(b.section,{numeric:true})||a.product.localeCompare(b.product)),warnings:globalWarnings,stats,overall,excluded:javelin.excluded,gradeOverride:javelin.gradeOverride};
}
