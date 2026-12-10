const test=require('node:test'), assert=require('node:assert/strict');
const {getPage,svgPoints,parsePage,formatSpecs}=require('../web/js/aircraft.js');
const original=require('../web/js/original-data.js');
const fs=require('node:fs'),path=require('node:path');
test('twenty historical pages and fourteen recovered drawings',()=>{assert.equal(original.originals.length,20);assert.equal(original.originals.filter(p=>p.paths.length).length,14);});
test('title and 747 profile preserve identical paths',()=>assert.deepEqual(original.title,getPage(4).paths));
test('707 RESTORE continues existing pen path',()=>{const a=getPage(1);assert.equal(a.paths.length,1);assert.deepEqual(a.paths[0][0],[540,400]);assert.deepEqual(a.paths[0].at(-1),[600,360]);assert.ok(a.paths[0].some(([x,y])=>x===600&&y===340));});
test('727 direct MOVE and DRAW preserved',()=>assert.deepEqual(getPage(2).paths.at(-1),[[1080,610],[1170,610]]));
test('Concorde continuous second segment is preserved',()=>{assert.equal(getPage(14).paths.length,1);assert.deepEqual(getPage(14).paths[0].at(-1),[1000,400]);});
test('original placeholders and blank fields are preserved',()=>{assert.deepEqual(getPage(5).originalSpecs,Array(7).fill('757'));assert.equal(getPage(1).originalSpecs[2],'');assert.equal(getPage(20).originalSpecs.every(s=>s===''),true);});
test('six unfinished drawings and two additions are marked new',()=>{for(let n=15;n<=22;n++){assert.ok(getPage(n).paths.length);assert.equal(getPage(n).originalDrawing,false);}assert.equal(getPage(21).originalSpecs,null);});
test('all 22 pages contain complete reference fields and valid paths',()=>{for(let n=1;n<=22;n++){const a=getPage(n);assert.equal(formatSpecs(a).length,7);assert.ok(formatSpecs(a).every(([k,v])=>k&&v));assert.match(a.source,/^https:\/\//);assert.ok(a.paths.every(p=>p.length>=2&&p.every(([x,y])=>Number.isFinite(x)&&Number.isFinite(y)&&x>=0&&x<=1280&&y>=0&&y<=1024)));}});
test('historical raw DATA statements match generated spec strings',()=>{const text=fs.readFileSync(path.join(__dirname,'../BASIC/identifier.bas'),'utf8');for(let n=1;n<=20;n++){const line=text.split(/\r?\n/).find(s=>s.trim().startsWith(String(2320+n*10)+' '));assert.deepEqual(getPage(n).originalSpecs,line.trim().replace(/^\d+\s+DATA/,'').split(',').map(s=>s.trim()));}});
test('coordinate conversion flips y without altering x',()=>assert.equal(svgPoints([[0,0],[1280,1024],[560,380]]),'0,1024 1280,0 560,644'));
test('page validation rejects invalid values and accepts boundary values',()=>{for(const x of ['','0','23','1.5','2e0','-1','abc','1x'])assert.equal(parsePage(x),null);assert.equal(parsePage(' 01 ').page,1);assert.equal(parsePage('22').page,22);assert.equal(getPage('1'),null);});
test('published service ceiling is not mislabelled as cruise altitude',()=>assert.match(formatSpecs(getPage(5))[4][0],/Service ceiling/));

test('v1.0.0 reference data corrections remain in place',()=>{
  const a=getPage(5);assert.equal(a.speed,530);assert.equal(a.speedType,'Approx. cruise');
  assert.match(getPage(6).engines,/PW4000/);assert.equal(getPage(8).height,8.61);
  assert.equal(getPage(15).seats,'76 typical');assert.match(getPage(18).recognition,/cruciform tail/);
  assert.equal(getPage(21).altitude,42000);assert.equal(getPage(21).altitudeType,'Approx. service ceiling');
});
