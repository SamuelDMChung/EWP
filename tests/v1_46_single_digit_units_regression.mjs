/** V1.46 regression: one-digit unit heading + floor-wide reports. Local synthetic geometry, not live PDF.js. */
import assert from 'node:assert/strict';
import {parseJavelin,parseSpruce,compareMaterials} from '../ewp-tools/javelin-spruce-checker/logic.mjs';
let n=0;const eq=(a,b,m)=>{assert.deepEqual(a,b,m);n++};
const line=(y,entries)=>({y,tokens:entries.map(([x,text])=>({x,text,y,width:Math.max(8,String(text).length*3)})),text:entries.map(x=>x[1]).join(' ')});
const h=(t,y)=>line(y,[[286,t]]);
const jr=(plot,len,desc,qty,y)=>line(y,[[37,plot],[98,`${len}'0"0`],[156,desc],[509,'1'],[539,String(qty)]]);
const com=(text,y)=>line(y,[[24,'COMMENT'],[129,text],[411,'1']]);
const sr=(code,desc,qty,y,um='LF')=>line(y,[[24,code],[129,desc],[325,String(qty)],[420,um]]);
const cont=(t,y)=>line(y,[[129,t]]);
const j=[{page:1,lines:[
 line(96,[[37,'Level: Upper Floor']]),h('rim and blockings',122),
 jr('TSCa1',16,'1 1/4" x 11 7/8" 1.3E TimberStrand LSL',24,148),
 jr('TSBk1',2,'1 1/4" x 11 7/8" 1.3E TimberStrand LSL',26,164),
 jr('TSBk1',1,'1 1/4" x 11 7/8" 1.3E TimberStrand LSL',44,180),
 h('unit 1',211),jr("K13'",13,'11 7/8" TJI 230 joist',6,248),
 h('unit 2',279),jr("K13'",13,'11 7/8" TJI 230 joist',6,305),
 h('unit 3',335),jr("K13'",13,'11 7/8" TJI 230 joist',20,362),
 h('unit 4',398),jr("K13'",13,'11 7/8" TJI 230 joist',20,425)
 ]}];
const s=[{page:1,lines:[
 com('4458 BURKE ST - UNIT 1-4 - UPPER FLOOR',307),com('2ND FLOOR - RIM AND BLOCKINGS',330),
 sr('LSLRIM1117816','1-1/4" X 11-7/8" 16\' TIMBERSTRAND LSL RIM 1.3E',30,352,'PC'),
 com('2ND FLOOR - UNIT 1',384),sr('TJI2301178','TJI 230 2-5/16" X 11-7/8"',78,408),cont("6 - 13'",421),
 com('2ND FLOOR - UNIT 2',454),sr('TJI2301178','TJI 230 2-5/16" X 11-7/8"',78,478),cont("6 - 13'",491),
 com('2ND FLOOR - UNIT 3',524),sr('TJI2301178','TJI 230 2-5/16" X 11-7/8"',260,548),cont("20 - 13'",561),
 com('2ND FLOOR - UNIT 4',591),sr('TJI2301178','TJI 230 2-5/16" X 11-7/8"',260,613),cont("20 - 13'",620)
 ]}];
const pj=parseJavelin(j),ps=parseSpruce(s),r=compareMaterials(pj,ps);
eq([...new Set(pj.records.map(x=>x.unit))],['Rim and blockings','1','2','3','4'],'Javelin one-digit unit boundaries are found');
eq([...new Set(ps.records.map(x=>x.section))],['Rim and blockings','1','2','3','4'],'Spruce one-digit units and title ranges handled');
eq(r.stats,{match:4,mismatch:0,review:1},'four units match and stock gets manual review');
eq(ps.records[0].section,'Rim and blockings','project range must not change material section');
// Old three-digit headings and framing + unit range stay intact.
eq(parseJavelin([{page:1,lines:[h('303',120),jr("K13'",13,'11 7/8" TJI 230 joist',6,150)]}]).records[0].unit,'303','three digit Javelin headings preserved');
eq(parseSpruce([{page:1,lines:[com('FRAMING 209 (UNIT 110-114)',310),sr('TJI2301178','TJI 230 2-5/16" X 11-7/8"',78,340),cont("6 - 13'",353)]}]).records[0].section,'209','framing groups take precedence over range');
// No-unit floor-wide reports must not acquire fabricated units.
const jFloor=parseJavelin([{page:1,lines:[line(100,[[37,'Level: Second Floor']]),jr("K13'",13,'11 7/8" TJI 230 joist',6,150)]}]);
const sFloor=parseSpruce([{page:1,lines:[com('SECOND FLOOR',310),sr('TJI2301178','TJI 230 2-5/16" X 11-7/8"',78,340),cont("6 - 13'",353)]}]);
eq(jFloor.records[0].unit,'Second Floor','Javelin floor-wide label persists');
eq(sFloor.records[0].section,'Second Floor','Spruce floor-wide label persists');
eq(compareMaterials(jFloor,sFloor).stats,{match:1,mismatch:0,review:0},'floor-wide report matches as before');
// An unnumbered upper-floor report must remain floor-wide.
eq(parseJavelin([{page:1,lines:[line(100,[[37,'Level: Upper Floor']]),jr("K13'",13,'11 7/8" TJI 230 joist',6,150)]}]).records[0].unit,'Upper Floor','Upper Floor supported without artificial unit');
console.log(`V1.46 single-digit + floor-wide section regression PASS (${n} assertions)`);
