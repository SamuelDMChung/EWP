/** V1.44: qualified Javelin/Spruce rim and blocking headings, wrapped Spruce
 * COMMENT descriptions and independently numbered stair sections.
 * Synthetic geometry only; customer PDFs are not part of the release.
 */
import assert from 'node:assert/strict';
import {parseJavelin,parseSpruce,compareMaterials} from '../ewp-tools/javelin-spruce-checker/logic.mjs';
let count=0;
function eq(actual,expected,message){assert.deepEqual(actual,expected,message);count++;}
function ok(value,message){assert.ok(value,message);count++;}
const line=(y,entries)=>({y,tokens:entries.map(([x,text])=>({x,text,y,width:Math.max(8,String(text).length*3)})),text:entries.map(x=>x[1]).join(' ')});
const jhead=(t,y)=>line(y,[[260,t]]);
const jr=(plot,l,desc,qty,y)=>line(y,[[37,plot],[98,`${l}'0"0`],[156,desc],[507,'1'],[539,String(qty)]]);
const com=(t,y)=>line(y,[[24,'COMMENT'],[129,t],[412,'1']]);
const continuation=(t,y)=>line(y,[[129,t]]);
const sr=(code,desc,lf,y,um='LF')=>line(y,[[24,code],[129,desc],[326,String(lf)],[420,um]]);
const spruceFull=[{page:1,lines:[
 com('L4D2',307),com('L4D2 - 2ND HALF OF RIM AND',333),continuation('BLOCKINGS',343),
 sr('LSLRIM1117816','1-1/4" X 11-7/8" 16\' TIMBERSTRAND LSL RIM 1.3E',26,365,'PC'),
 sr('LSL11178','1-3/4" X 11-7/8" TIMBERSTRAND LSL 1.55E',310,388),continuation("10 - 16', 68 - 2', 14 - 1'",401),
 sr('LSL31178','3-1/2" X 11-7/8" TIMBERSTRAND LSL 1.55E',180,424),continuation("10 - 16', 1 - 3', 5 - 2', 7 - 1'",435),
 com('L4D2 - UNIT 304',465),sr('LSL31178','3-1/2" X 11-7/8" TIMBERSTRAND LSL 1.55E',37,486),continuation("1 - 19', 1 - 11', 1 - 7'",498),
 com('L4D2 - STAIR #3',515),sr('LSL31178','3-1/2" X 11-7/8" TIMBERSTRAND LSL 1.55E',20,530),continuation("1 - 10', 2 - 5'",540)
 ]}];
const jFull=[{page:1,lines:[
 line(95,[[40,'Level: L4 Framing']]),jhead('2nd half - rim and blockings',125),
 jr('TSBk1',3,'1 1/4" x 11 7/8" 1.3E TimberStrand LSL',4,160),
 jr('TSBk1',2,'1 1/4" x 11 7/8" 1.3E TimberStrand LSL',168,179),
 jr('TSBk1',1,'1 1/4" x 11 7/8" 1.3E TimberStrand LSL',63,198),
 jr('TSCa1',16,'1 3/4" x 11 7/8" 1.55E TimberStrand LSL',10,220),
 jr('TSBk2',2,'1 3/4" x 11 7/8" 1.55E TimberStrand LSL',68,239),
 jr('TSBk2',1,'1 3/4" x 11 7/8" 1.55E TimberStrand LSL',14,258),
 jr('TSCa2',16,'3 1/2" x 11 7/8" 1.55E TimberStrand LSL',10,278),
 jr('TSBk3',3,'3 1/2" x 11 7/8" 1.55E TimberStrand LSL',1,297),
 jr('TSBk3',2,'3 1/2" x 11 7/8" 1.55E TimberStrand LSL',5,316),
 jr('TSBk3',1,'3 1/2" x 11 7/8" 1.55E TimberStrand LSL',7,335),
 jhead('304',356),jr('TS14',11,'3 1/2" x 11 7/8" 1.55E TimberStrand LSL',1,383),
 jr('TS7',19,'3 1/2" x 11 7/8" 1.55E TimberStrand LSL',1,402),
 jr('TS17',7,'3 1/2" x 11 7/8" 1.55E TimberStrand LSL',1,422),
 jhead('stair #3',451),jr('TS15',10,'3 1/2" x 11 7/8" 1.55E TimberStrand LSL',1,472),
 jr('TS19',5,'3 1/2" x 11 7/8" 1.55E TimberStrand LSL',2,493)
 ]}];
{
 const j=parseJavelin(jFull),s=parseSpruce(spruceFull),result=compareMaterials(j,s);
 ok(j.records.length===15,'all original Javelin rows retained');
 ok(s.records.length===5,'five Spruce material lines read');
 eq(j.records.slice(0,10).map(x=>x.unit),Array(10).fill('2nd half - Rim and blockings'),'Javelin rim heading is qualified');
 eq(s.records.slice(0,3).map(x=>x.section),Array(3).fill('2nd half - Rim and blockings'),'wrapped Spruce comment joined');
 eq(j.records.slice(-2).map(x=>x.unit),['Stair #3','Stair #3'],'Javelin stair not inherited by unit 304');
 eq(s.records.at(-1).section,'Stair #3','Spruce stair comment gets its own group');
 eq(j.records.filter(x=>x.unit==='304').length,3,'Javelin Unit 304 unaffected');
 eq(s.records.filter(x=>x.section==='304').length,1,'Spruce Unit 304 unaffected');
 eq(result.stats,{match:4,mismatch:0,review:1},'no false discrepancies after joining headings');
 const rim=result.details.filter(x=>x.section==='2nd half - Rim and blockings');
 eq(rim.length,3,'three rim material groups retained');
 eq(rim.map(x=>x.status).sort(),['MATCH','MATCH','REVIEW'],'same LF/cuts match, stock substitution reviewed');
 eq(rim.find(x=>x.status==='REVIEW').expectedLF,411,'411 LF of finished rim material');
 eq(rim.find(x=>x.status==='REVIEW').actualLF,416,'26 x 16ft rim stock, 416 LF');
 eq(result.details.filter(x=>x.section==='Stair #3').length,1,'stair evidence reported independently');
 ok(result.warnings.length===0,'legitimate wrapped heading emits no parser warnings');
}
{
 // The first and second half are separate supplies even with identical stock.
 const j=parseJavelin([{page:1,lines:[line(100,[[40,'Level: L4 Framing']]),jhead('1st half - rim and blockings',128),jr('TSBk1',2,'1 3/4" x 11 7/8" 1.55E TimberStrand LSL',2,160)]}]);
 const s=parseSpruce([{page:1,lines:[com('L4D2 - 2ND HALF OF RIM AND BLOCKINGS',312),sr('LSL11178','1-3/4" X 11-7/8" TIMBERSTRAND LSL 1.55E',4,330),continuation("2 - 2'",343)]}]);
 eq(j.records[0].unit,'1st half - Rim and blockings','first-half Javelin label');
 eq(s.records[0].section,'2nd half - Rim and blockings','second-half Spruce label');
 eq(compareMaterials(j,s).stats,{match:0,mismatch:2,review:0},'different halves must not match across sections');
}
{
 const j=parseJavelin([{page:1,lines:[jhead('rim and blockings',130),jr('TSCa1',16,'1 1/4" x 11 7/8" 1.3E TimberStrand LSL',2,180)]}]);
 const s=parseSpruce([{page:1,lines:[com('L4D2 - RIM AND BLOCKINGS',311),sr('LSLRIM1117816','1-1/4" X 11-7/8" 16\' TIMBERSTRAND LSL RIM 1.3E',2,340,'PC')]}]);
 eq(j.records[0].unit,'Rim and blockings','ordinary Javelin rim label unchanged');
 eq(s.records[0].section,'Rim and blockings','ordinary Spruce rim label unchanged');
 eq(compareMaterials(j,s).stats.review,1,'identical gross stock correctly stays manual review');
}
{
 const s=parseSpruce([{page:1,lines:[com('L4D2 - UNIT 304',312),com('L4D2 - 2ND HALF OF RIM AND',332),sr('LSL11178','1-3/4" X 11-7/8" TIMBERSTRAND LSL 1.55E',28,360),continuation("14 - 2'",373)]}]);
 eq(s.records[0].section,'Unspecified rim/blocking section','incomplete heading does not inherit Unit 304');
 ok(s.warnings.some(x=>x.includes('incomplete rim/blocking heading')),'ambiguous heading is flagged');
}
{
 // A framing/parenthetical UNIT and a combined unit + stair grouping are
 // distinct from an explicit stair heading; keep existing matching behavior.
 const s=parseSpruce([{page:1,lines:[com('FRAMING 209 (UNIT 110-114)',310),sr('PSL3912','3-1/2" X 9-1/2" PARALLAM PSL 2.2E',10,328),continuation("1 - 10'",340),com('L4D2 - UNIT 303 + STAIRS',361),sr('PSL3912','3-1/2" X 9-1/2" PARALLAM PSL 2.2E',12,380),continuation("1 - 12'",390)]}]);
 eq(s.records.map(x=>x.section),['209','303 + stairs'],'framing and combined unit + stairs behavior retained');
}
console.log(`PASS V1.44 rim/blocking and stair group regression: ${count} assertions`);
