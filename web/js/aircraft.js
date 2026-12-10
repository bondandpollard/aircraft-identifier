/* BBC BASIC coordinate conversion and page navigation. */
(function(root){
  'use strict';
  const data=typeof module!=='undefined'?require('./aircraft-data.js'):{AIRCRAFT,NEW_PATHS};
  const original=typeof module!=='undefined'?require('./original-data.js'):ORIGINAL;
  const fields=['Length (m)','Wingspan (m)','Height (m)','Cruising speed (mph)','Cruising altitude (ft)','Power plant','Passenger capacity'];
  function getPage(page){
    if(!Number.isInteger(page)||page<1||page>data.AIRCRAFT.length)return null;
    const record=data.AIRCRAFT[page-1], historic=original.originals[page-1];
    return {...record,paths:historic?.paths.length?historic.paths:data.NEW_PATHS[page],originalDrawing:!!historic?.paths.length,originalSpecs:historic?.specs??null};
  }
  function svgPoints(path){return path.map(([x,y])=>`${x},${1024-y}`).join(' ');}
  function parsePage(value){return /^\d+$/.test(String(value).trim())?getPage(Number(value)):null;}
  function formatSpecs(a){return [
    [fields[0],a.length.toFixed(2)], [fields[1],a.span.toFixed(2)], [fields[2],a.height.toFixed(2)],
    [a.speedType+' (mph)',a.speed.toLocaleString('en-GB')], [a.altitudeType+' (ft)',a.altitude.toLocaleString('en-GB')],
    [fields[5],a.engines], [fields[6],a.seats]
  ];}
  const api={getPage,svgPoints,parsePage,formatSpecs,fields};
  if(typeof module!=='undefined'){module.exports=api;return;}
  root.AircraftIdentifier=api;
  const $=id=>document.getElementById(id);
  let screen='intro',current=1;
  function draw(svg,paths){
    svg.replaceChildren();
    for(const path of paths){const line=document.createElementNS('http://www.w3.org/2000/svg','polyline');line.setAttribute('points',svgPoints(path));svg.append(line);}
  }
  function show(name){screen=name;for(const id of ['intro','menu','profile'])$(id).hidden=id!==name;}
  function showMenu(){show('menu');$('page-input').value='';$('error').textContent='';$('page-input').focus();}
  function renderRows(el,rows){el.replaceChildren();for(const [key,value] of rows){const row=document.createElement('div');const dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=key;dd.textContent=value||'—';row.append(dt,dd);el.append(row);}}
  function openPage(n){const a=getPage(n);if(!a)return;current=n;show('profile');$('page-number').textContent=`PAGE ${String(n).padStart(2,'0')} / ${data.AIRCRAFT.length}`;$('aircraft-name').textContent=a.name.toUpperCase();$('variant').textContent=a.variant;$('drawing-credit').textContent=a.originalDrawing?'Original 1985 vector drawing':'New schematic drawing · 2026';draw($('drawing'),a.paths);$('drawing').setAttribute('aria-label',`Side-view schematic of ${a.name}`);renderRows($('specs'),formatSpecs(a));$('recognition').textContent=a.recognition;$('source').href=a.source;$('a310').hidden=n!==9;$('a310').open=false;if(n===9)renderRows($('a310-specs'),formatSpecs({length:46.66,span:43.89,height:15.80,speed:535,altitude:41000,engines:'2 × GE CF6-80C2 / P&W PW4156',seats:'220–265',speedType:'Published speed (unspecified regime)',altitudeType:'Service ceiling'}));$('historical').hidden=!a.originalSpecs;$('historical').open=false;if(a.originalSpecs)renderRows($('original-specs'),fields.map((f,i)=>[f,a.originalSpecs[i]]));$('prev').disabled=n===1;$('next').disabled=n===data.AIRCRAFT.length;$('back').focus();}
  draw($('title-drawing'),original.title);
  for(const record of data.AIRCRAFT){const b=document.createElement('button');b.type='button';b.className='menu-item';const num=document.createElement('span');num.textContent=`PAGE ${String(record.page).padStart(2,'0')}`;const name=document.createElement('span');name.textContent=record.name.toUpperCase();b.append(num,name);b.addEventListener('click',()=>openPage(record.page));$('aircraft-menu').append(b);}
  $('continue').addEventListener('click',showMenu);$('back').addEventListener('click',showMenu);$('prev').addEventListener('click',()=>openPage(current-1));$('next').addEventListener('click',()=>openPage(current+1));
  $('page-form').addEventListener('submit',e=>{e.preventDefault();const a=parsePage($('page-input').value);if(a)openPage(a.page);else $('error').textContent=`Enter a page from 1 to ${data.AIRCRAFT.length}.`;});
  $('title-button').addEventListener('click',()=>{show('intro');$('continue').focus();});
  document.addEventListener('keydown',e=>{if(e.altKey||e.ctrlKey||e.metaKey||e.target.matches('input,textarea,select'))return;if(e.code==='Space'&&e.target.tagName!=='BUTTON'&&e.target.tagName!=='A'&&e.target.tagName!=='SUMMARY'){if(screen==='intro'||screen==='profile'){e.preventDefault();showMenu();}}else if(e.key==='Escape'&&screen==='profile'){e.preventDefault();showMenu();}else if(screen==='profile'&&e.key==='ArrowRight'){e.preventDefault();openPage(current+1);}else if(screen==='profile'&&e.key==='ArrowLeft'){e.preventDefault();openPage(current-1);}});
})(typeof window!=='undefined'?window:globalThis);
