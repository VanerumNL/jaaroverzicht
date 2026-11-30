'use strict';
/* Jaaroverzicht-maker: invulpagina */
/* ====== Voorbeeld: BS De Schouw 2026-2027 ====== */
function defaultState(metActiviteiten){
  let n = 0;
  const E = (s,e,t,ty,ic,wk) => ({id:'d'+(++n),start:s,end:e||'',title:t,type:ty,icon:ic||'',weekend:!!wk});
  const koffie = ['2026-09-17','2026-09-24','2026-10-01','2026-10-08','2026-10-15','2026-10-29','2026-11-05','2026-11-12','2026-11-19','2026-11-26','2026-12-10','2027-01-07','2027-01-14','2027-01-21','2027-01-28','2027-02-04','2027-02-11','2027-03-04','2027-03-11','2027-03-18','2027-04-01','2027-04-08','2027-04-15','2027-04-22','2027-05-13','2027-05-20','2027-05-27','2027-06-03','2027-06-10','2027-06-17','2027-06-24','2027-07-01','2027-07-08'];
  const ev = [
    E('2026-07-18','2026-08-30','Zomervakantie','vakantie','',1),
    E('2026-08-31','2026-09-11','Inloopweek','inloop'),
    E('2026-08-31','','Start schooljaar','gesprek'),
    E('2026-09-04','','Schouwdag 3-4-5-8','activiteit'),
    E('2026-09-11','','Schouwdag 1-2-6-7','activiteit'),
    E('2026-09-14','2026-09-17','Startgesprekken 3 t/m 8','gesprek'),
    E('2026-09-18','','Zomerfeest','activiteit','feest'),
    E('2026-09-18','','Schouwdag reserve','activiteit'),
    E('2026-09-30','','Opening Kinderboekenweek Schouwpodium','activiteit','boek'),
    E('2026-10-01','2026-10-15','','gesprek','boek',1),
    E('2026-10-05','','Studiedag Trinamiek (kinderen vrij)','studiedag'),
    E('2026-10-14','','Schoolfotograaf','activiteit','camera'),
    E('2026-10-14','','Informatie-avond start schooljaar','info'),
    E('2026-10-15','','Schoolfotograaf','activiteit','camera'),
    E('2026-10-15','','Afsluiting Kinderboekenweek','activiteit'),
    E('2026-10-17','2026-10-25','Herfstvakantie','vakantie','',1),
    E('2026-10-26','2026-10-30','Inloopweek','inloop'),
    E('2026-11-11','','Studiedag (kinderen vrij)','studiedag'),
    E('2026-11-12','','Informatie-avond groep 3: Lezen','info'),
    E('2026-11-16','2026-11-19','Sociaal emotionele gesprekken','gesprek'),
    E('2026-11-18','','Algemene ledenvergadering OV','activiteit'),
    E('2026-11-25','','Informatie-avond VO groep 7','info'),
    E('2026-12-04','','Sinterklaasviering','activiteit','sint'),
    E('2026-12-17','','Kerstviering','activiteit','kerst'),
    E('2026-12-18','','Santa Run: Sponsorloop','gesprek'),
    E('2026-12-18','','Kinderen 12.00 uur vrij','gesprek'),
    E('2026-12-19','2027-01-03','Kerstvakantie','vakantie','',1),
    E('2027-01-04','2027-01-08','Inloopweek','inloop'),
    E('2027-02-17','','Rapport 1 mee','bijzonder'),
    E('2027-02-18','','Carnaval','activiteit','masker'),
    E('2027-02-19','','Studiedag (kinderen vrij)','studiedag'),
    E('2027-02-20','2027-02-28','Voorjaarsvakantie','vakantie','',1),
    E('2027-03-01','2027-03-05','Inloopweek','inloop'),
    E('2027-03-08','2027-03-11','Rapportgesprekken','gesprek'),
    E('2027-03-10','','Suikerfeest','bijzonder'),
    E('2027-03-23','','Verkeer theorie-examen gr.7','gesprek'),
    E('2027-03-24','','Paasviering','activiteit','ei'),
    E('2027-03-25','','Studiedag (kinderen vrij)','studiedag'),
    E('2027-03-26','','Goede vrijdag (kinderen vrij)','gesprek'),
    E('2027-03-28','','1e Paasdag','gesprek'),
    E('2027-03-29','','2e Paasdag (kinderen vrij)','gesprek'),
    E('2027-04-06','','Schoolreis groepen 3 t/m 8','activiteit'),
    E('2027-04-06','','Kleuterfeest groepen 1&2','activiteit'),
    E('2027-04-23','','Koningsspelen','activiteit','kroon'),
    E('2027-04-24','2027-05-09','Meivakantie','vakantie','',1),
    E('2027-05-10','2027-05-14','Inloopweek','inloop'),
    E('2027-05-16','','1e Pinksterdag','gesprek'),
    E('2027-05-17','','2e Pinksterdag (kinderen vrij)','gesprek'),
    E('2027-05-28','','Studiedag (kinderen vrij)','studiedag'),
    E('2027-05-31','','Studiedag (kinderen vrij)','studiedag'),
    E('2027-06-14','2027-06-16','Kamp groep 8','activiteit'),
    E('2027-06-28','','Studiedag (kinderen vrij)','studiedag'),
    E('2027-07-01','','Rapport 2 : gr. 1/2','bijzonder'),
    E('2027-07-05','2027-07-08','Rapportgesprekken : gr. 2','gesprek'),
    E('2027-07-08','','Rapport 2 : gr. 3 t/m 8','bijzonder'),
    E('2027-07-13','2027-07-14','Afscheid groep 8','activiteit'),
    E('2027-07-15','','Doorschuifochtend','activiteit'),
    E('2027-07-16','','Kinderen vanaf 12.00 uur vrij','gesprek'),
    E('2027-07-17','2027-08-29','Zomervakantie','vakantie','',1)
  ];
  koffie.forEach(d => ev.push(E(d,'','','gesprek','koffie')));
  return {
    v:1,
    school:{naam:'BS De Schouw',titel:'Jaaroverzicht',startYear:2026,startMonth:8,slogan:'Samen groeien',logo:LOGO_DS,regio:'midden',logoFix:1},
    theme:{font:'Fredoka',accent:'#4a63b8',sat:'#75e4ea',sun:'#5bbcfc',decoMode:'beeld',decoTile:false,handsFix:1,decoTop:DECO_TOP_DS,decoBot:DECO_BOT_DS,seed:3,palette:['#ee2c24','#f58220','#fde05c','#3aa347','#c47fb8','#8dc63f']},
    types:{
      vakantie:{label:'Vakantie',color:'#3d55a8',bg:'#ffe066',keep:true},
      studiedag:{label:'Studiedag / kinderen vrij',color:'#3d55a8',bg:'#f5a04a',keep:false},
      inloop:{label:'Inloopweek',color:'#f47b20',bg:'',keep:false},
      gesprek:{label:'Gesprekken & vrije dagen',color:'#3d55a8',bg:'',keep:false},
      activiteit:{label:'Activiteit / feest',color:'#ee4c1f',bg:'',keep:false},
      info:{label:'Informatie-avond',color:'#2e9a3e',bg:'',keep:false},
      bijzonder:{label:'Rapporten & bijzondere dagen',color:'#5b22c7',bg:'',keep:false}
    },
    marks:metActiviteiten ? {goud:['2026-08-31','2026-09-30'],zilver:['2027-01-04','2027-01-15']} : {goud:['',''],zilver:['','']},
    iconTekst:{koffie:'Koffie-uurtje: 08.30 – 09.30 uur',boek:'Kinderboekenweek'},
    leeg2627:1,
    events:metActiviteiten ? ev : []
  };
}

/* Activiteiten uit het Canva-jaaroverzicht van De Tandem (2024-2025) */
const TANDEM_VOORBEELD = [{"title": "Zomervakantie", "type": "vakantie", "icon": "", "weekend": true}, {"title": "Herfstvakantie", "type": "vakantie", "icon": "", "weekend": true}, {"title": "Kerstvakantie", "type": "vakantie", "icon": "", "weekend": true}, {"title": "Voorjaarsvakantie", "type": "vakantie", "icon": "", "weekend": true}, {"title": "Meivakantie", "type": "vakantie", "icon": "", "weekend": true}, {"title": "Studiedag (kinderen vrij)", "type": "studiedag", "icon": "", "weekend": false}, {"title": "Goede vrijdag (kinderen vrij)", "type": "studiedag", "icon": "", "weekend": false}, {"title": "2e Paasdag (kinderen vrij)", "type": "studiedag", "icon": "", "weekend": false}, {"title": "Bevrijdingsdag (kinderen vrij)", "type": "studiedag", "icon": "", "weekend": false}, {"title": "2e Pinksterdag (kinderen vrij)", "type": "studiedag", "icon": "", "weekend": false}, {"title": "Start schooljaar", "type": "activiteit", "icon": "", "weekend": false}, {"title": "Kamp groep 8", "type": "activiteit", "icon": "tent", "weekend": false}, {"title": "Week tegen het pesten", "type": "activiteit", "icon": "", "weekend": false}, {"title": "Sponsorloop", "type": "activiteit", "icon": "bal", "weekend": false}, {"title": "Robijndag", "type": "activiteit", "icon": "", "weekend": false}, {"title": "Start Kinderboekenweek", "type": "activiteit", "icon": "boek", "weekend": false}, {"title": "Afsluiting Kinderboekenweek", "type": "activiteit", "icon": "boek", "weekend": false}, {"title": "Week van de mediawijsheid", "type": "activiteit", "icon": "", "weekend": false}, {"title": "Sint in IJsselstein", "type": "activiteit", "icon": "", "weekend": false}, {"title": "Schoenzetavond", "type": "activiteit", "icon": "", "weekend": false}, {"title": "Sinterklaasviering", "type": "activiteit", "icon": "sint", "weekend": false}, {"title": "Kerstviering", "type": "activiteit", "icon": "kerst", "weekend": false}, {"title": "Daltonmiddag", "type": "activiteit", "icon": "", "weekend": false}, {"title": "Tandemfestival", "type": "activiteit", "icon": "feest", "weekend": false}, {"title": "Projectweek", "type": "activiteit", "icon": "", "weekend": false}, {"title": "Lentekriebels", "type": "activiteit", "icon": "", "weekend": false}, {"title": "Koningsspelen", "type": "activiteit", "icon": "kroon", "weekend": false}, {"title": "Moederdag", "type": "activiteit", "icon": "", "weekend": false}, {"title": "Vaderdag", "type": "activiteit", "icon": "", "weekend": false}, {"title": "Schoolreis", "type": "activiteit", "icon": "bus", "weekend": false}, {"title": "Musical groep 8", "type": "activiteit", "icon": "muziek", "weekend": false}, {"title": "Afscheid groep 8 (14.00 uur)", "type": "activiteit", "icon": "", "weekend": false}, {"title": "Afscheid groep 1 t/m 7 (14.00 uur)", "type": "activiteit", "icon": "", "weekend": false}, {"title": "Wisseldag", "type": "activiteit", "icon": "", "weekend": false}, {"title": "Startgesprekken", "type": "gesprek", "icon": "", "weekend": false}, {"title": "Rapportgesprekken", "type": "gesprek", "icon": "", "weekend": false}, {"title": "Gesprekscyclus", "type": "gesprek", "icon": "", "weekend": false}, {"title": "Informatie-avond", "type": "info", "icon": "", "weekend": false}, {"title": "Inloopochtend", "type": "info", "icon": "", "weekend": false}, {"title": "Rapport mee", "type": "bijzonder", "icon": "", "weekend": false}, {"title": "Schoolfotograaf", "type": "bijzonder", "icon": "camera", "weekend": false}, {"title": "Ontruimingsoefening", "type": "bijzonder", "icon": "", "weekend": false}, {"title": "Dalton", "type": "bijzonder", "icon": "", "weekend": false}, {"title": "Daltonvisitatie", "type": "bijzonder", "icon": "", "weekend": false}, {"title": "Overdracht", "type": "bijzonder", "icon": "", "weekend": false}, {"title": "1e observatiecyclus", "type": "bijzonder", "icon": "", "weekend": false}, {"title": "2e observatiecyclus", "type": "bijzonder", "icon": "", "weekend": false}, {"title": "Groepsbesprekingen", "type": "bijzonder", "icon": "", "weekend": false}, {"title": "Schoolbespreking", "type": "bijzonder", "icon": "", "weekend": false}, {"title": "Zingen", "type": "bijzonder", "icon": "", "weekend": false}, {"title": "MR", "type": "bijzonder", "icon": "", "weekend": false}, {"title": "GMR", "type": "bijzonder", "icon": "", "weekend": false}, {"title": "LTK", "type": "bijzonder", "icon": "", "weekend": false}, {"title": "LTL", "type": "bijzonder", "icon": "", "weekend": false}, {"title": "IBDO", "type": "bijzonder", "icon": "", "weekend": false}, {"title": "DO", "type": "bijzonder", "icon": "", "weekend": false}, {"title": "Snelbinder", "type": "bijzonder", "icon": "", "weekend": false}, {"title": "Intervisie", "type": "bijzonder", "icon": "", "weekend": false}, {"title": "LIB M", "type": "bijzonder", "icon": "", "weekend": false}, {"title": "LIB E", "type": "bijzonder", "icon": "", "weekend": false}];
let _voorbeeld = null;
function suggesties(){
  if(!_voorbeeld) _voorbeeld = defaultState(true).events;
  const seen = {}, out = [];
  const eigen = /schouw/i.test(S.school.naam);
  const basis = /tandem/i.test(S.school.naam) ? TANDEM_VOORBEELD : _voorbeeld.filter(e=>eigen || !/schouw|trinamiek/i.test(e.title||''));
  S.events.concat(TITELS, basis).forEach(e=>{
    if(!e.title && !e.icon) return;
    const k = (e.title||'').toLowerCase()+'|'+e.icon;
    if(seen[k]) return; seen[k] = 1;
    out.push({title:e.title||'', type:S.types[e.type] ? e.type : Object.keys(S.types)[0], icon:e.icon||'', weekend:!!e.weekend});
  });
  return out;
}
function sugLabel(x){ return (x.icon?iconChar(x.icon)+' ':'')+(x.title || (S.iconTekst||{})[x.icon] || (ICONS[x.icon]?ICONS[x.icon][1]:'')); }
function sugSelect(id){
  const list = suggesties();
  let h = '<label>Kies uit de kalender <small>(vult titel, soort en icoon in)</small><select id="'+id+'"><option value="">— zelf invullen —</option>';
  Object.keys(S.types).forEach(t=>{
    const its = list.map((x,i)=>[x,i]).filter(p=>p[0].type===t).sort((a,b)=>sugLabel(a[0]).localeCompare(sugLabel(b[0]),'nl'));
    if(its.length) h += '<optgroup label="'+esc(S.types[t].label)+'">'+its.map(p=>'<option value="'+p[1]+'">'+esc(sugLabel(p[0]))+'</option>').join('')+'</optgroup>';
  });
  return {html:h+'</select></label>', list:list};
}
function bindSug(id, list, pre){
  const el = $(id); if(!el) return;
  el.onchange = ()=>{
    const x = list[+el.value]; if(el.value==='' || !x) return;
    $(pre+'-title').value = x.title; $(pre+'-type').value = x.type; $(pre+'-icon').value = x.icon;
    $(pre+'-wk').checked = x.type==='vakantie' || x.weekend;
  };
}

/* ====== Online opslaan (database) ====== */
const SLUG = decodeURIComponent(location.pathname.split('/')[2] || '').toLowerCase();
let CODE = '';
(function(){
  const key = 'jo-code-'+SLUG, m = location.hash.match(/k=([A-Za-z0-9]+)/);
  if(m){ CODE = m[1]; try{ localStorage.setItem(key, CODE); }catch(e){} }
  else { try{ CODE = localStorage.getItem(key) || ''; }catch(e){} if(CODE) history.replaceState(null, '', location.pathname+'#k='+CODE); }
})();
let TITELS = [], BEVEILIGD = false, S = null, YEARS = [], snap = null, saveT = null, busy = false, again = false, failT = null;
function setHands(t){ t.decoMode = 'beeld'; t.decoTop = DECO_TOP_DS; t.decoBot = DECO_BOT_DS; t.decoTile = false; }
async function apiCall(path, method, body){
  const r = await fetch('/api/s/'+encodeURIComponent(SLUG)+path, {
    method: method || 'GET', credentials: 'same-origin',
    headers: Object.assign({'x-code': CODE}, body ? {'content-type':'application/json'} : {}),
    body: body ? JSON.stringify(body) : undefined
  });
  let data = null; try{ data = await r.json(); }catch(e){}
  if(!r.ok){ const err = new Error((data && data.error) || 'Fout '+r.status); err.status = r.status; err.data = data; throw err; }
  return data;
}
const normE = e => ({id:e.id, start:e.start, end:e.end||'', title:e.title||'', type:e.type, icon:e.icon||'', weekend:!!e.weekend});
const settingsOf = S => ({school:{naam:S.school.naam, titel:S.school.titel, startMonth:S.school.startMonth, slogan:S.school.slogan||'', logo:S.school.logo||'', regio:S.school.regio||'midden'}, theme:S.theme, types:S.types, iconTekst:S.iconTekst||{}});
function setFromServer(st){
  const set = st.settings; BEVEILIGD = !!st.beveiligd; if(st.titels) TITELS = st.titels;
  S = {v:1, school:Object.assign({}, set.school, {startYear: st.jaar}), theme:set.theme, types:set.types, iconTekst:set.iconTekst||{}, marks:st.marks, events:st.events.map(normE)};
  YEARS = st.years.slice(); if(YEARS.indexOf(st.jaar)<0) YEARS.push(st.jaar);
  snap = {y: st.jaar, ev: new Map(S.events.map(e=>[e.id, JSON.stringify(e)])), marks: JSON.stringify(S.marks), set: JSON.stringify(settingsOf(S))};
}
function dirty(){
  if(!S || !snap) return false;
  if(S.school.startYear !== snap.y) return true;
  if(JSON.stringify(S.marks) !== snap.marks || JSON.stringify(settingsOf(S)) !== snap.set) return true;
  if(S.events.length !== snap.ev.size) return true;
  return S.events.some(e=>snap.ev.get(e.id) !== JSON.stringify(normE(e)));
}
function status(t, cls){ const el = $('syncst'); if(el){ el.textContent = t; el.className = 'st '+(cls||''); } }
function save(){ status('Opslaan…'); clearTimeout(saveT); saveT = setTimeout(flush, 500); }
async function flush(){
  if(busy){ again = true; return; }
  if(!dirty()){ status('Opgeslagen', 'ok'); return; }
  busy = true; again = false; clearTimeout(failT);
  try{
    const y = S.school.startYear;
    if(y !== snap.y){ snap = {y:y, ev:new Map(), marks:null, set:snap.set}; if(YEARS.indexOf(y)<0) YEARS.push(y); }
    const setNow = JSON.stringify(settingsOf(S));
    if(setNow !== snap.set){
      const res = await apiCall('/settings', 'PUT', JSON.parse(setNow));
      // logo/rand komen terug als webadres in plaats van als afbeelding-in-tekst
      S.school.logo = res.settings.school.logo; S.theme.decoTop = res.settings.theme.decoTop; S.theme.decoBot = res.settings.theme.decoBot; S.theme.bgImg = res.settings.theme.bgImg; S.theme.fgImg = res.settings.theme.fgImg;
      snap.set = setNow === JSON.stringify(settingsOf(S)) ? setNow : JSON.stringify(settingsOf(S));
    }
    const ups = [], cur = new Set();
    S.events.forEach(e=>{ const n = normE(e), j = JSON.stringify(n); cur.add(e.id); if(snap.ev.get(e.id) !== j) ups.push(n); });
    const dels = []; snap.ev.forEach((v,id)=>{ if(!cur.has(id)) dels.push(id); });
    const mk = JSON.stringify(S.marks);
    if(ups.length || dels.length || mk !== snap.marks){
      await apiCall('/jaar/'+y+'/sync', 'POST', {upsert:ups, delete:dels, marks:S.marks});
      ups.forEach(e=>snap.ev.set(e.id, JSON.stringify(e))); dels.forEach(id=>snap.ev.delete(id)); snap.marks = mk;
    }
    status('Opgeslagen', 'ok');
  }catch(e){
    if(e.status===403){ noAccess(e.message); return; }
    if(e.status===401 && e.data && e.data.login){ status('Niet opgeslagen — opnieuw inloggen', 'err'); showLogin(e.data.naam, true); return; }
    status('Niet opgeslagen — opnieuw proberen…', 'err');
    if(e.status===413) toast(e.message);
    failT = setTimeout(flush, 5000);
  }finally{
    busy = false;
    if(again) flush();
  }
}
/* Nieuwe gegevens van collega's ophalen (alleen als hier niets onopgeslagen is) */
async function pull(force){
  if(busy || dirty()) return false;
  try{
    const st = await apiCall('?jaar='+S.school.startYear);
    if(!force && (busy || dirty())) return false;
    const before = JSON.stringify([snap.set, snap.marks, Array.from(snap.ev.entries()).sort()]);
    setFromServer(st);
    const after = JSON.stringify([snap.set, snap.marks, Array.from(snap.ev.entries()).sort()]);
    return before !== after;
  }catch(e){ if(e.status===403) noAccess(e.message); if(e.status===401 && e.data && e.data.login) showLogin(e.data.naam, true); return false; }
}
setInterval(async ()=>{
  if(document.visibilityState!=='visible' || tab!=='overzicht' || dayOpen || !S) return;
  if(await pull()){ drawTabs(); tOverzicht($('main')); }
}, 20000);
window.addEventListener('beforeunload', ev=>{ if(dirty()){ ev.preventDefault(); ev.returnValue = ''; } });
async function switchYear(y){
  clearTimeout(saveT); await flush();
  if(dirty()){ toast('Even wachten, nog niet alles is opgeslagen'); return; }
  try{ setFromServer(await apiCall('?jaar='+y)); editId = null; tab = 'overzicht'; show(); }
  catch(e){ toast(e.message); }
}
function drawYears(){
  const sel = $('jaarsel'); if(!sel) return;
  const ys = YEARS.slice().sort((a,b)=>a-b);
  const lab = y => S.school.startMonth===1 ? String(y) : y+'-'+(y+1);
  sel.innerHTML = ys.map(y=>'<option value="'+y+'"'+(y===S.school.startYear?' selected':'')+'>'+lab(y)+'</option>').join('');
  sel.onchange = ()=>switchYear(parseInt(sel.value,10));
  const ol = $('ouderlink'); if(ol) ol.href = '/'+SLUG+'?jaar='+S.school.startYear;
}
function showLogin(naam, opnieuw){
  if($('loginov')) return;
  const ov = document.createElement('div'); ov.className = 'ov'; ov.id = 'loginov'; ov.style.alignItems = 'center';
  ov.innerHTML = '<form class="dlg" id="lgf" style="border-radius:16px;max-width:400px">'+
    '<h2 style="margin:0 0 4px;font-size:19px">'+esc(naam || 'Jaaroverzicht')+'</h2>'+
    '<p class="hint">'+(opnieuw ? 'Je bent uitgelogd. Log opnieuw in; je laatste wijziging wordt daarna alsnog opgeslagen.' : 'Log in met het wachtwoord van de school om het jaaroverzicht in te vullen.')+'</p>'+
    '<label>Wachtwoord<input type="password" id="lgpw" autocomplete="current-password" style="display:block;width:100%;margin-top:4px;padding:9px 10px;border:1px solid #cfd5e3;border-radius:9px;font:inherit;min-height:40px"></label>'+
    '<div id="lgerr" style="color:#b3261e;font-weight:600;font-size:14px;min-height:20px;margin-bottom:6px"></div>'+
    '<button class="b p" type="submit" style="width:100%">Inloggen</button>'+
    '<p class="hint" style="margin-top:12px">Wachtwoord vergeten? Vraag het aan de beheerder van het jaaroverzicht.</p></form>';
  document.body.appendChild(ov);
  setTimeout(()=>$('lgpw').focus(), 50);
  $('lgf').onsubmit = async ev=>{
    ev.preventDefault(); $('lgerr').textContent = '';
    const btn = ev.target.querySelector('button'); btn.disabled = true;
    try{
      await apiCall('/login', 'POST', {password: $('lgpw').value});
      ov.remove();
      if(S){ flush(); } else { start(); }
    }catch(e){ $('lgerr').textContent = e.message; btn.disabled = false; $('lgpw').select(); }
  };
}
function noAccess(msg){
  document.body.innerHTML = '<div style="max-width:520px;margin:60px auto;padding:24px;background:#fff;border-radius:14px;border:1px solid #e3e6ee;font:16px/1.5 system-ui,sans-serif;color:#1f2a44"><h2 style="margin-top:0">Geen toegang</h2><p>'+esc(msg||'Deze invul-link klopt niet.')+'</p><p style="color:#6b7488">Vraag de beheerder om de invul-link van je school.</p></div>';
}

/* ====== App ====== */
let tab = 'overzicht', view = innerWidth>=900 ? 'poster' : 'lijst', editId = null, tmr = null;
$('jocss').textContent = JO_CSS;
const TABS = [['overzicht','Overzicht'],['invullen','Invullen'],['school','School & thema'],['export','Delen & afdrukken']];
function toast(t){ let el = document.querySelector('.toast'); if(el) el.remove(); el = document.createElement('div'); el.className = 'toast'; el.textContent = t; document.body.appendChild(el); clearTimeout(tmr); tmr = setTimeout(()=>el.remove(), 2200); }
function drawTabs(){
  $('tabs').innerHTML = TABS.map(t=>'<button data-t="'+t[0]+'" class="'+(t[0]===tab?'on':'')+'">'+t[1]+'</button>').join('');
  $('tabs').querySelectorAll('button').forEach(b=>b.onclick=()=>{ tab = b.dataset.t; show(); });
  $('sub').textContent = S.school.naam; drawYears();
  document.documentElement.style.setProperty('--ac', S.theme.accent);
}
function show(){
  drawTabs();
  const m = $('main');
  if(tab!=='overzicht') closeDay();
  ({overzicht:tOverzicht,invullen:tInvullen,school:tSchool,export:tExport})[tab](m);
  window.scrollTo(0,0);
}
function fit(){
  const w = document.querySelector('.pwrap'); if(!w) return;
  const st = w.firstElementChild, sc = w.clientWidth/(420*96/25.4);
  st.style.transform = 'scale('+sc+')'; w.style.height = (st.offsetHeight*sc)+'px';
}
window.addEventListener('resize', fit);

/* --- Overzicht --- */
function tOverzicht(m){
  m.innerHTML = '<div class="seg" id="seg">'+[['lijst','Lijst'],['kalender','Kalender'],['poster','Poster (A3)']].map(v=>'<button data-v="'+v[0]+'" class="'+(v[0]===view?'on':'')+'">'+v[1]+'</button>').join('')+'</div><div id="pv"></div>';
  m.querySelectorAll('#seg button').forEach(b=>b.onclick=()=>{ view = b.dataset.v; tOverzicht(m); });
  const pv = $('pv');
  const tip = view==='lijst' ? 'Klik op een activiteit om hem te wijzigen.' : 'Klik op een dag om iets in te vullen of te wijzigen.';
  if(view==='poster'){ pv.innerHTML = '<p class="hint">'+tip+'</p><div class="pwrap"><div class="pstage">'+posterHTML(S)+'</div></div><p class="hint">Zo komt het op papier: twee pagina’s A3 liggend. Via Exporteren maak je er een PDF van.</p>'; fit(); }
  else if(view==='kalender') pv.innerHTML = '<p class="hint">'+tip+'</p><div class="card">'+webGridHTML(S)+'</div>';
  else pv.innerHTML = '<p class="hint">'+tip+'</p><div class="card">'+listHTML(S)+'</div>';
  pv.querySelectorAll('.r[data-d]').forEach(r=>r.onclick=()=>openDay(r.dataset.d));
  pv.querySelectorAll('.it[data-id]').forEach(r=>r.onclick=()=>{ const e = S.events.find(x=>x.id===r.dataset.id); if(e) openDay(e.start<windowRange(S)[0]?windowRange(S)[0]:e.start, e.id); });
  if(dayOpen) markSel(dayOpen);
}

/* --- Dag aanklikken: venster om in te vullen --- */
const DAGNAAM = ['zondag','maandag','dinsdag','woensdag','donderdag','vrijdag','zaterdag'];
let dayOpen = null;
function markSel(ds){
  document.querySelectorAll('#pv .r.sel').forEach(r=>r.classList.remove('sel'));
  if(ds) document.querySelectorAll('#pv .r[data-d="'+ds+'"]').forEach(r=>r.classList.add('sel'));
}
function closeDay(){
  const o = $('dayov'); if(o) o.remove();
  dayOpen = null; markSel(null);
  document.removeEventListener('keydown', dayKey);
}
function dayKey(ev){ if(ev.key==='Escape') closeDay(); }
function openDay(ds, eid){
  closeDay();
  dayOpen = ds; markSel(ds);
  const ov = document.createElement('div'); ov.className = 'ov'; ov.id = 'dayov';
  ov.innerHTML = '<div class="dlg" role="dialog" aria-modal="true"></div>';
  document.body.appendChild(ov);
  ov.onclick = ev=>{ if(ev.target===ov) closeDay(); };
  document.addEventListener('keydown', dayKey);
  const box = ov.firstChild;
  let edit = eid ? S.events.find(x=>x.id===eid) : null;
  const refresh = ()=>{ if(tab==='overzicht') tOverzicht($('main')); };
  const draw = ()=>{
    const d = toD(ds), evs = (buildIndex(S).get(ds) || []);
    const head = DAGNAAM[d.getUTCDay()]+' '+d.getUTCDate()+' '+MND[d.getUTCMonth()].toLowerCase()+' '+d.getUTCFullYear();
    const typeOpts = Object.keys(S.types).map(k=>'<option value="'+k+'">'+esc(S.types[k].label)+'</option>').join('');
    const iconOpts = '<option value="">Geen icoon</option>'+Object.keys(ICONS).map(k=>'<option value="'+k+'">'+ICONS[k][0]+' '+ICONS[k][1]+'</option>').join('');
    const list = evs.length
      ? evs.map(x=>'<button class="erow'+(edit&&edit.id===x.id?' on':'')+'" data-id="'+x.id+'"><span class="dt">'+esc(dateLabel(x))+'</span><span class="tt">'+esc(x.title||(S.iconTekst||{})[x.icon]||(ICONS[x.icon]?ICONS[x.icon][1]:''))+'</span><span class="sp">'+iconChar(x.icon)+' '+typeChip(x.type)+'</span></button>').join('')
      : '<p class="hint">Nog niets op deze dag.</p>';
    const sg = edit ? null : sugSelect('d-sug');
    box.innerHTML =
      '<div class="dh"><h2>'+head+'</h2><button id="d-x" aria-label="Sluiten">✕</button></div>'+
      '<h3>Op deze dag</h3><div>'+list+'</div>'+
      '<h3>'+(edit?'Wijzigen':'Iets toevoegen')+'</h3>'+(sg?sg.html:'')+
      '<label>Titel<input type="text" id="d-title" placeholder="bijv. Schoolfotograaf" autocomplete="off"></label>'+
      '<div class="row2"><label>Soort<select id="d-type">'+typeOpts+'</select></label><label>Icoon<select id="d-icon">'+iconOpts+'</select></label></div>'+
      '<div class="row2"><label>Van<input type="date" id="d-start"></label><label>Tot en met <small>(leeg = 1 dag)</small><input type="date" id="d-end"></label></div>'+
      '<label class="chk"><input type="checkbox" id="d-wk"> Ook in het weekend tonen <small>(voor vakanties)</small></label>'+
      '<div class="btns"><button class="b p" id="d-ok">'+(edit?'Opslaan':'Toevoegen')+'</button>'+(edit?'<button class="b" id="d-new">Nieuw</button><button class="b d" id="d-del">Verwijderen</button>':'')+'</div>';
    $('d-x').onclick = closeDay;
    box.querySelectorAll('.erow').forEach(b=>b.onclick=()=>{ edit = S.events.find(x=>x.id===b.dataset.id) || null; draw(); });
    const defType = window._lastType && S.types[window._lastType] ? window._lastType : (S.types.activiteit ? 'activiteit' : Object.keys(S.types)[0]);
    $('d-title').value = edit ? edit.title : '';
    $('d-type').value = edit ? edit.type : defType;
    $('d-icon').value = edit ? edit.icon : '';
    $('d-start').value = edit ? edit.start : ds;
    $('d-end').value = edit ? edit.end : '';
    $('d-wk').checked = edit ? !!edit.weekend : $('d-type').value==='vakantie';
    if(!edit) $('d-type').onchange = ()=>{ $('d-wk').checked = $('d-type').value==='vakantie'; };
    if(sg) bindSug('d-sug', sg.list, 'd');
    $('d-ok').onclick = ()=>{
      const title = $('d-title').value.trim(), icon = $('d-icon').value, start = $('d-start').value, end = $('d-end').value;
      if(!start){ toast('Kies een datum'); return; }
      if(!title && !icon){ toast('Vul een titel of icoon in'); return; }
      if(end && end<start){ toast('De einddatum ligt vóór de begindatum'); return; }
      const rec = {title:title,type:$('d-type').value,icon:icon,start:start,end:(end===start?'':end),weekend:$('d-wk').checked};
      if(edit){ Object.assign(edit,rec); toast('Opgeslagen'); }
      else { S.events.push(Object.assign({id:uid()},rec)); window._lastType = rec.type; toast('Toegevoegd'); }
      edit = null; save(); refresh(); dayOpen = ds; markSel(ds); draw();
    };
    if(edit){
      $('d-new').onclick = ()=>{ edit = null; draw(); };
      const b = $('d-del');
      b.onclick = ()=>{
        if(b.dataset.s){ const id = edit.id; S.events = S.events.filter(x=>x.id!==id); edit = null; save(); refresh(); dayOpen = ds; markSel(ds); toast('Verwijderd'); draw(); }
        else { b.dataset.s = 1; b.textContent = 'Zeker weten?'; setTimeout(()=>{ if(b.isConnected){ b.dataset.s = ''; b.textContent = 'Verwijderen'; } }, 3000); }
      };
    }
    if(!edit && innerWidth>=600) $('d-title').focus();
  };
  draw();
}

/* --- Invullen --- */
const VAK_JAAR = {
  2026:{
    noord:[['Zomervakantie','2026-07-04','2026-08-16'],['Herfstvakantie','2026-10-10','2026-10-18'],['Kerstvakantie','2026-12-19','2027-01-03'],['Voorjaarsvakantie','2027-02-20','2027-02-28'],['Meivakantie','2027-04-24','2027-05-02'],['Zomervakantie','2027-07-10','2027-08-22']],
    midden:[['Zomervakantie','2026-07-18','2026-08-30'],['Herfstvakantie','2026-10-17','2026-10-25'],['Kerstvakantie','2026-12-19','2027-01-03'],['Voorjaarsvakantie','2027-02-20','2027-02-28'],['Meivakantie','2027-04-24','2027-05-02'],['Zomervakantie','2027-07-17','2027-08-29']],
    zuid:[['Zomervakantie','2026-07-11','2026-08-23'],['Herfstvakantie','2026-10-17','2026-10-25'],['Kerstvakantie','2026-12-19','2027-01-03'],['Voorjaarsvakantie','2027-02-13','2027-02-21'],['Meivakantie','2027-04-24','2027-05-02'],['Zomervakantie','2027-07-24','2027-09-05']]},
  2027:{
    noord:[['Zomervakantie','2027-07-10','2027-08-22'],['Herfstvakantie','2027-10-16','2027-10-24'],['Kerstvakantie','2027-12-25','2028-01-09'],['Voorjaarsvakantie','2028-02-19','2028-02-27'],['Meivakantie','2028-04-29','2028-05-07'],['Zomervakantie','2028-07-15','2028-08-27']],
    midden:[['Zomervakantie','2027-07-17','2027-08-29'],['Herfstvakantie','2027-10-16','2027-10-24'],['Kerstvakantie','2027-12-25','2028-01-09'],['Voorjaarsvakantie','2028-02-26','2028-03-05'],['Meivakantie','2028-04-29','2028-05-07'],['Zomervakantie','2028-07-08','2028-08-20']],
    zuid:[['Zomervakantie','2027-07-24','2027-09-05'],['Herfstvakantie','2027-10-23','2027-10-31'],['Kerstvakantie','2027-12-25','2028-01-09'],['Voorjaarsvakantie','2028-02-26','2028-03-05'],['Meivakantie','2028-04-29','2028-05-07'],['Zomervakantie','2028-07-22','2028-09-03']]},
  2028:{
    noord:[['Zomervakantie','2028-07-15','2028-08-27'],['Herfstvakantie','2028-10-14','2028-10-22'],['Kerstvakantie','2028-12-23','2029-01-07'],['Voorjaarsvakantie','2029-02-17','2029-02-25'],['Meivakantie','2029-04-28','2029-05-06'],['Zomervakantie','2029-07-21','2029-09-02']],
    midden:[['Zomervakantie','2028-07-08','2028-08-20'],['Herfstvakantie','2028-10-21','2028-10-29'],['Kerstvakantie','2028-12-23','2029-01-07'],['Voorjaarsvakantie','2029-02-17','2029-02-25'],['Meivakantie','2029-04-28','2029-05-06'],['Zomervakantie','2029-07-07','2029-08-19']],
    zuid:[['Zomervakantie','2028-07-22','2028-09-03'],['Herfstvakantie','2028-10-21','2028-10-29'],['Kerstvakantie','2028-12-23','2029-01-07'],['Voorjaarsvakantie','2029-02-10','2029-02-18'],['Meivakantie','2029-04-28','2029-05-06'],['Zomervakantie','2029-07-14','2029-08-26']]}
};
/* Adviesweek meivakantie: periode als de school de meivakantie met een week verlengt */
const MEI2 = {2026:['2027-04-24','2027-05-09'],2027:['2028-04-22','2028-05-07']};
function ensureType(st,key,def){ if(!st.types[key]) st.types[key] = def; }
function addVakanties(st,reg,mei2){
  const yr = st.school.startYear, vd = VAK_JAAR[yr]; if(!vd) return 0;
  ensureType(st,'vakantie',{label:'Vakantie',color:'#3d55a8',bg:'#ffe066',keep:true});
  let n = 0;
  vd[reg].forEach(v=>{
    let a = v[1], b = v[2];
    if(v[0]==='Meivakantie' && mei2 && MEI2[yr]){ a = MEI2[yr][0]; b = MEI2[yr][1]; }
    const ex = st.events.find(x=>x.title===v[0] && (x.start===v[1] || x.start===a));
    if(ex){ ex.start = a; ex.end = b; ex.weekend = true; return; }
    st.events.push({id:uid(),title:v[0],type:'vakantie',icon:'',start:a,end:b,weekend:true}); n++;
  });
  st.school.regio = reg;
  return n;
}
function easter(y){
  const a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),mo=Math.floor((h+l-7*m+114)/31),da=((h+l-7*m+114)%31)+1;
  return new Date(Date.UTC(y,mo-1,da));
}
function addFeestdagen(st){
  const ms = months(st), w = windowRange(st), idx = buildIndex(st);
  const ty = st.types.gesprek ? 'gesprek' : Object.keys(st.types)[0];
  let n = 0;
  for(let y=ms[0].y; y<=ms[11].y; y++){
    const E = easter(y);
    const add = (d,t)=>{
      const ds = toS(d);
      if(ds<w[0] || ds>w[1]) return;
      if(st.events.some(x=>x.start===ds && x.title===t)) return;
      if((idx.get(ds)||[]).some(x=>x.type==='vakantie')) return;
      st.events.push({id:uid(),title:t,type:ty,icon:'',start:ds,end:'',weekend:false}); n++;
    };
    add(addD(E,-2),'Goede vrijdag (kinderen vrij)'); add(E,'1e Paasdag'); add(addD(E,1),'2e Paasdag (kinderen vrij)');
    add(addD(E,39),'Hemelvaartsdag (kinderen vrij)'); add(addD(E,49),'1e Pinksterdag'); add(addD(E,50),'2e Pinksterdag (kinderen vrij)');
    const kd = new Date(Date.UTC(y,3,27)); add(kd.getUTCDay()===0 ? new Date(Date.UTC(y,3,26)) : kd, 'Koningsdag');
  }
  return n;
}
function newYear(opts){
  const old = S, y = old.school.startYear+1;
  const ns = JSON.parse(JSON.stringify(old));
  ns.school.startYear = y; ns.events = [];
  const sh = ds => toS(addD(toD(ds),364));
  if(opts.copy) old.events.forEach(e=>{
    if(e.type==='vakantie') return;
    if(/paas|pinkster|hemelvaart|goede vrijdag|koningsdag|suikerfeest|offerfeest/i.test(e.title)) return;
    ns.events.push(Object.assign({},e,{id:uid(),start:sh(e.start),end:e.end?sh(e.end):''}));
  });
  ['goud','zilver'].forEach(k=>{ const m = ns.marks[k]; if(m && m[0] && m[1]) ns.marks[k] = [sh(m[0]),sh(m[1])]; });
  let nv = 0, nf = 0;
  if(opts.vak) nv = addVakanties(ns,opts.reg,false);
  if(opts.fd) nf = addFeestdagen(ns);
  S = ns; editId = null; if(YEARS.indexOf(y)<0) YEARS.push(y); save();
  return {nv:nv,nf:nf,n:ns.events.length};
}
function typeChip(k){ const t = S.types[k]; if(!t) return ''; return '<span class="chip" style="color:'+t.color+';background:'+(t.bg||'#f1f3f8')+'">'+esc(t.label)+'</span>'; }
function tInvullen(m){
  const e = editId ? S.events.find(x=>x.id===editId) : null;
  const typeOpts = Object.keys(S.types).map(k=>'<option value="'+k+'">'+esc(S.types[k].label)+'</option>').join('');
  const iconOpts = '<option value="">Geen icoon</option>'+Object.keys(ICONS).map(k=>'<option value="'+k+'">'+ICONS[k][0]+' '+ICONS[k][1]+'</option>').join('');
  const monthOpts = '<option value="">Alle maanden</option>'+months(S).map((mm,i)=>'<option value="'+i+'">'+MND[mm.m]+' '+mm.y+'</option>').join('');
  const yr = S.school.startYear, vd = VAK_JAAR[yr];
  const regOpts = '<option value="noord">Noord</option><option value="midden">Midden</option><option value="zuid">Zuid</option>';
  const vak = vd
    ? '<p class="hint">Vult de schoolvakanties van '+yearLabel(S)+' in volgens de adviesdata van de Rijksoverheid. Scholen mogen van de data voor voorjaars- en herfstvakantie afwijken; controleer dus je eigen planning.</p><div class="row2"><label>Regio<select id="v-reg">'+regOpts+'</select></label>'+(MEI2[yr]?'<label class="chk" style="align-self:end;padding-bottom:12px"><input type="checkbox" id="v-mei"> Meivakantie 2 weken</label>':'<div></div>')+'</div><button class="b" id="v-go">Vakanties invullen</button>'
    : '<p class="hint">Voor schooljaar '+yearLabel(S)+' zijn de vakanties niet ingebouwd (wel voor 2026-2027 t/m 2028-2029). Voeg ze zelf toe met de soort “Vakantie”.</p>';
  const sgf = e ? null : sugSelect('f-sug');
  m.innerHTML =
  '<div class="card"><h2>'+(e?'Activiteit wijzigen':'Nieuwe activiteit')+'</h2>'+(sgf?sgf.html:'')+
  '<label>Titel<input type="text" id="f-title" placeholder="bijv. Schoolfotograaf" autocomplete="off"></label>'+
  '<div class="row2"><label>Soort<select id="f-type">'+typeOpts+'</select></label><label>Icoon<select id="f-icon">'+iconOpts+'</select></label></div>'+
  '<div class="row2"><label>Van<input type="date" id="f-start"></label><label>Tot en met <small>(leeg = 1 dag)</small><input type="date" id="f-end"></label></div>'+
  '<label class="chk"><input type="checkbox" id="f-wk"> Ook in het weekend tonen <small>(voor vakanties)</small></label>'+
  (e?'':'<label>Herhaal elke week tot en met <small>(bijv. koffie-uurtje; slaat vakantie- en studiedagen over)</small><input type="date" id="f-rep"></label>')+
  '<div class="btns"><button class="b p" id="f-ok">'+(e?'Opslaan':'Toevoegen')+'</button>'+(e?'<button class="b" id="f-cancel">Annuleren</button><button class="b d" id="f-del">Verwijderen</button>':'')+'</div></div>'+
  '<div class="card"><h2>Schoolvakanties</h2>'+vak+'</div>'+
  '<div class="card"><h2>Feestdagen</h2><p class="hint">Voegt Goede vrijdag, Pasen, Hemelvaart, Pinksteren en Koningsdag toe op de juiste datum van dit jaar. Dagen in een vakantie worden overgeslagen.</p><button class="b" id="fd-go">Feestdagen invullen</button></div>'+
  '<div class="card"><h2>Alle activiteiten <small id="cnt" style="color:var(--mut);font-weight:400"></small></h2><div class="filters"><label>Maand<select id="l-m">'+monthOpts+'</select></label><label>Zoeken<input type="text" id="l-q" placeholder="bijv. studiedag"></label></div><div id="elist"></div></div>';
  // formulier vullen
  $('f-title').value = e ? e.title : '';
  $('f-type').value = e ? e.type : Object.keys(S.types)[0];
  $('f-icon').value = e ? e.icon : '';
  $('f-start').value = e ? e.start : (window._lastDate || windowRange(S)[0]);
  $('f-end').value = e ? e.end : '';
  $('f-wk').checked = e ? !!e.weekend : false;
  if(!e) $('f-type').onchange = ()=>{ $('f-wk').checked = $('f-type').value==='vakantie'; };
  if(!e && $('f-type').value==='vakantie') $('f-wk').checked = true;
  if(sgf) bindSug('f-sug', sgf.list, 'f');
  $('f-ok').onclick = ()=>{
    const title = $('f-title').value.trim(), icon = $('f-icon').value, start = $('f-start').value, end = $('f-end').value;
    if(!start){ toast('Kies een datum'); return; }
    if(!title && !icon){ toast('Vul een titel of icoon in'); return; }
    if(end && end<start){ toast('De einddatum ligt vóór de begindatum'); return; }
    const rec = {title:title,type:$('f-type').value,icon:icon,start:start,end:end,weekend:$('f-wk').checked};
    if(e){ Object.assign(e,rec); editId = null; toast('Opgeslagen'); }
    else {
      const rep = $('f-rep') ? $('f-rep').value : '';
      let n = 0;
      if(rep && rep>start && !end){
        const idx = buildIndex(S);
        for(let d=toD(start); toS(d)<=rep; d=addD(d,7)){
          const ds = toS(d);
          if((idx.get(ds)||[]).some(x=>S.types[x.type] && S.types[x.type].bg)) continue;
          S.events.push(Object.assign({id:uid()},rec,{start:ds})); n++;
        }
      } else { S.events.push(Object.assign({id:uid()},rec)); n = 1; }
      window._lastDate = start;
      toast(n+(n===1?' activiteit toegevoegd':' activiteiten toegevoegd'));
    }
    save(); tInvullen(m);
  };
  if(e){
    $('f-cancel').onclick = ()=>{ editId = null; tInvullen(m); };
    $('f-del').onclick = ()=>{
      const b = $('f-del');
      if(b.dataset.s){ S.events = S.events.filter(x=>x.id!==e.id); editId = null; save(); toast('Verwijderd'); tInvullen(m); }
      else { b.dataset.s = 1; b.textContent = 'Zeker weten?'; setTimeout(()=>{ if(b.isConnected){ b.dataset.s = ''; b.textContent = 'Verwijderen'; } }, 3000); }
    };
  }
  if($('v-go')){
    $('v-reg').value = S.school.regio || 'midden';
    $('v-go').onclick = ()=>{
      const n = addVakanties(S,$('v-reg').value,$('v-mei') && $('v-mei').checked);
      save(); toast(n?n+' vakanties toegevoegd':'Vakanties bijgewerkt'); tInvullen(m);
    };
  }
  $('fd-go').onclick = ()=>{ const n = addFeestdagen(S); save(); toast(n?n+' feestdagen toegevoegd':'Alles stond er al in'); tInvullen(m); };
  // lijst
  const draw = ()=>{
    const mi = $('l-m').value, q = $('l-q').value.toLowerCase(), ms = months(S);
    let list = S.events.slice().sort((a,b)=> a.start<b.start?-1:a.start>b.start?1:0);
    if(mi!==''){ const mm = ms[+mi], a = mm.y+'-'+p2(mm.m+1)+'-01', b = mm.y+'-'+p2(mm.m+1)+'-31'; list = list.filter(x=>(x.end||x.start)>=a && x.start<=b); }
    if(q) list = list.filter(x=>(x.title+' '+(S.types[x.type]?S.types[x.type].label:'')+' '+(ICONS[x.icon]?ICONS[x.icon][1]:'')).toLowerCase().indexOf(q)>=0);
    $('cnt').textContent = '('+list.length+')';
    $('elist').innerHTML = list.length ? list.map(x=>'<button class="erow" data-id="'+x.id+'"><span class="dt">'+esc(dateLabel(x))+'</span><span class="tt">'+esc(x.title||(ICONS[x.icon]?ICONS[x.icon][1]:''))+'</span><span class="sp">'+iconChar(x.icon)+' '+typeChip(x.type)+'</span></button>').join('') : '<p class="hint">Niets gevonden.</p>';
    $('elist').querySelectorAll('.erow').forEach(b=>b.onclick=()=>{ editId = b.dataset.id; tInvullen(m); window.scrollTo(0,0); });
  };
  $('l-m').onchange = draw; $('l-q').oninput = draw; draw();
}

/* --- School & thema --- */
function readFile(f, cb){ const r = new FileReader(); r.onload = ()=>cb(r.result); r.readAsDataURL(f); }
function tSchool(m){
  const s = S.school, t = S.theme;
  const usedIcons = {}; S.events.forEach(e=>{ if(e.icon && !e.title) usedIcons[e.icon] = 1; });
  const ny = s.startYear+1, nyl = s.startMonth===1 ? String(ny) : ny+'-'+(ny+1), hasV = !!VAK_JAAR[ny], nyBestaat = YEARS.indexOf(ny)>=0;
  m.innerHTML =
  (nyBestaat ? '<div class="card"><h2>Schooljaar '+nyl+'</h2><p class="hint">Dit schooljaar bestaat al.</p><div class="btns"><button class="b p" id="ny-goto">Ga naar '+nyl+'</button></div></div>' : '')+
  (nyBestaat ? '' : '<div class="card"><h2>Nieuw schooljaar starten</h2><p class="hint">Maak van '+yearLabel(S)+' een nieuw jaaroverzicht voor '+nyl+'. Je school, logo, rand, kleuren en soorten blijven staan.</p>'+
  '<label class="chk"><input type="checkbox" id="ny-copy" checked> Activiteiten als beginpunt meenemen <small>(52 weken later, zelfde weekdag)</small></label>'+
  '<label class="chk"><input type="checkbox" id="ny-vak" '+(hasV?'checked':'disabled')+'> Schoolvakanties invullen'+(hasV?'':' <small>(nog niet beschikbaar voor '+nyl+')</small>')+'</label>'+
  (hasV?'<label>Regio<select id="ny-reg"><option value="noord">Noord</option><option value="midden">Midden</option><option value="zuid">Zuid</option></select></label>':'')+
  '<label class="chk"><input type="checkbox" id="ny-fd" checked> Feestdagen invullen <small>(Pasen, Hemelvaart, Pinksteren, Koningsdag)</small></label>'+
  '<p class="hint">Vakanties, Pasen en Pinksteren worden nooit gekopieerd, want die vallen elk jaar anders. Controleer de meegenomen activiteiten daarna even.</p>'+
  '<div class="btns"><button class="b" id="ny-bk">1. Back-up van dit jaar</button><button class="b p" id="ny-go">2. Start '+nyl+'</button></div></div>')+
  '<div class="card"><h2>School en schooljaar</h2>'+
  '<label>Naam van de school<input type="text" id="s-naam"></label>'+
  '<div class="row3"><label>Titel<input type="text" id="s-titel"></label><label>Eerste maand<select id="s-mnd">'+MND.map((x,i)=>'<option value="'+(i+1)+'">'+x+'</option>').join('')+'</select></label></div>'+
  '<label>Slogan <small>(alleen zichtbaar als er geen logo is)</small><input type="text" id="s-slogan"></label>'+
  '<label>Logo<input type="file" id="s-logo" accept="image/*" style="margin-top:4px"></label>'+
  (s.logo?'<img class="logoprev" src="'+s.logo+'" alt="Logo">':'')+'<div class="btns">'+(s.logo!==LOGO_DS && /schouw/i.test(s.naam)?'<button class="b" id="s-dslogo">Logo van De Schouw gebruiken</button>':'')+(s.logo?'<button class="b" id="s-nologo">Logo verwijderen</button>':'')+'</div></div>'+
  '<div class="card"><h2>Uiterlijk</h2>'+
  '<div class="row2"><label>Lettertype<select id="t-font">'+Object.keys(FONTS).map(f=>'<option>'+f+'</option>').join('')+'</select></label><label>Kleur titel<input type="color" id="t-acc"></label></div>'+
  '<label class="chk"><input type="checkbox" id="t-ac2on"> Andere titelkleur op pagina 2 (feb–jul)</label><div id="t-ac2w" style="max-width:50%"><label>Kleur titel pagina 2<input type="color" id="t-ac2"></label></div>'+
  '<div class="row2"><label>Kleur zaterdag<input type="color" id="t-sat"></label><label>Kleur zondag<input type="color" id="t-sun"></label></div>'+
  '<label>Versiering van de poster<select id="t-dm"><option value="beeld">Handjesrand (of eigen afbeelding)</option><option value="blad">Bloemblaadjes in eigen kleuren</option><option value="geen">Geen versiering</option></select></label><div id="t-dx"></div></div>'+
  '<div class="card"><h2>Achtergrond en voorgrond (zoals in Canva)</h2><p class="hint">Voor een eigen ontwerp, zoals de fiets op de achtergrond en “samen op weg” in de hoek. Gebruik een afbeelding van een <b>hele A3-pagina</b>: dan komt alles op precies dezelfde plek als in Canva. In Canva: dupliceer de pagina, haal alles weg behalve wat je wilt houden, en download als PNG met <b>transparante achtergrond</b>.</p>'+
  '<div id="t-lay"></div></div>'+
  '<div class="card"><h2>Soorten activiteiten</h2><p class="hint">Elke soort heeft een eigen tekstkleur. Met een achtergrondkleur wordt de hele dag gekleurd (zoals vakanties).</p><div id="ty"></div><div class="btns"><button class="b" id="ty-add">+ Nieuwe soort</button></div></div>'+
  '<div class="card"><h2>Gouden en zilveren weken</h2><p class="hint">Optioneel. De dagen krijgen een gouden of zilveren cirkel om het cijfer. Leeg laten om uit te zetten.</p>'+
  '<div class="row2"><label>Gouden weken van<input type="date" id="m-g1"></label><label>tot en met<input type="date" id="m-g2"></label></div>'+
  '<div class="row2"><label>Zilveren weken van<input type="date" id="m-z1"></label><label>tot en met<input type="date" id="m-z2"></label></div></div>'+
  '<div class="card"><h2>Uitleg bij iconen</h2><p class="hint">Iconen zonder titel (zoals ☕ voor het koffie-uurtje) krijgen hier hun uitleg in de legenda.</p><div id="it"></div></div>';
  const bind = (id, get, set, redraw)=>{ const el = $(id); el.oninput = el.onchange = ()=>{ set(el); save(); drawTabs(); if(redraw) redraw(); }; get(el); };
  bind('s-naam', el=>el.value = s.naam, el=>s.naam = el.value);
  bind('s-titel', el=>el.value = s.titel, el=>s.titel = el.value);
  bind('s-mnd', el=>el.value = s.startMonth, el=>s.startMonth = parseInt(el.value,10));
  bind('s-slogan', el=>el.value = s.slogan, el=>s.slogan = el.value);
  $('s-logo').onchange = ev=>{
    const f = ev.target.files[0]; if(!f) return;
    readFile(f, url=>{
      const im = new Image();
      im.onload = ()=>{ const k = Math.min(1, 900/im.width), c = document.createElement('canvas'); c.width = Math.round(im.width*k); c.height = Math.round(im.height*k); c.getContext('2d').drawImage(im,0,0,c.width,c.height); s.logo = c.toDataURL('image/png'); save(); tSchool(m); toast('Logo geplaatst'); };
      im.onerror = ()=>toast('Dit bestand lukt niet als logo');
      im.src = url;
    });
  };
  if($('s-nologo')) $('s-nologo').onclick = ()=>{ s.logo = ''; save(); tSchool(m); };
  if($('s-dslogo')) $('s-dslogo').onclick = ()=>{ s.logo = LOGO_DS; save(); tSchool(m); toast('Logo van De Schouw geplaatst'); };
  if($('ny-reg')) $('ny-reg').value = s.regio || 'midden';
  if($('ny-goto')) $('ny-goto').onclick = ()=>switchYear(ny);
  if($('ny-bk')) $('ny-bk').onclick = ()=>saveFile(fname('json'), JSON.stringify(S));
  if($('ny-go')) (()=>{ const b = $('ny-go'), t0 = b.textContent; b.onclick = ()=>{
    if(!b.dataset.s){ b.dataset.s = 1; b.textContent = 'Zeker weten?'; setTimeout(()=>{ if(b.isConnected){ b.dataset.s = ''; b.textContent = t0; } }, 3000); return; }
    const r = newYear({copy:$('ny-copy').checked, vak:!!$('ny-vak') && $('ny-vak').checked && !$('ny-vak').disabled, reg:$('ny-reg')?$('ny-reg').value:'midden', fd:$('ny-fd').checked});
    toast('Schooljaar '+nyl+' gestart: '+r.n+' activiteiten'); tab = 'overzicht'; show();
  }; })();
  bind('t-font', el=>el.value = t.font, el=>t.font = el.value);
  bind('t-acc', el=>el.value = t.accent, el=>t.accent = el.value);
  bind('t-sat', el=>el.value = t.sat, el=>t.sat = el.value);
  bind('t-sun', el=>el.value = t.sun, el=>t.sun = el.value);
  function drawDx(){
    const dx = $('t-dx'), mode = t.decoMode || 'beeld';
    if(mode==='beeld'){
      dx.innerHTML = '<p class="hint">Kies een brede, lage strook met de rand (ongeveer 10 keer zo breed als hoog). Een strook die al zo breed is als de pagina wordt uitgerekt; een kortere strook herhaal je gespiegeld. Zonder eigen afbeelding krijg je de handjesrand.</p>'+
        '<label class="chk"><input type="checkbox" id="t-tile"> Rand herhalen (gespiegeld) in plaats van over de hele breedte</label>'+
        '<label>Rand bovenaan<input type="file" id="t-ft" accept="image/*" style="margin-top:4px"></label>'+(t.decoTop?'<img class="logoprev" src="'+t.decoTop+'" alt="">':'')+
        '<label>Rand onderaan<input type="file" id="t-fb" accept="image/*" style="margin-top:4px"></label>'+(t.decoBot?'<img class="logoprev" src="'+t.decoBot+'" alt="">':'');
      const up = (id,key)=>{ $(id).onchange = ev=>{ const f = ev.target.files[0]; if(!f) return; readFile(f, url=>{ const im = new Image(); im.onload = ()=>{ const k = Math.min(1,2400/im.width), c = document.createElement('canvas'); c.width = Math.round(im.width*k); c.height = Math.round(im.height*k); c.getContext('2d').drawImage(im,0,0,c.width,c.height); t[key] = c.toDataURL('image/png'); t.decoTile = (im.width/im.height) < 14; save(); drawDx(); toast('Rand geplaatst'); }; im.onerror = ()=>toast('Dit bestand lukt niet'); im.src = url; }); }; };
      up('t-ft','decoTop'); up('t-fb','decoBot'); $('t-tile').checked = !!t.decoTile; $('t-tile').onchange = ()=>{ t.decoTile = $('t-tile').checked; save(); };
    } else if(mode==='blad'){
      dx.innerHTML = '<div class="row5" id="t-pal"></div><div class="btns" style="margin-top:10px"><button class="b" id="t-seed">Andere versiering</button></div>';
      $('t-pal').innerHTML = t.palette.map((c,i)=>'<input type="color" data-i="'+i+'" value="'+c+'">').join('');
      $('t-pal').querySelectorAll('input').forEach(el=>el.oninput = ()=>{ t.palette[+el.dataset.i] = el.value; save(); });
      $('t-seed').onclick = ()=>{ t.seed = (t.seed|0)+1; save(); toast('Nieuwe versiering — bekijk bij Overzicht'); };
    } else dx.innerHTML = '';
    dx.insertAdjacentHTML('beforeend', '<div class="btns" style="margin-top:10px"><button class="b" id="t-hands">Handjesrand terugzetten</button></div>');
    $('t-hands').onclick = ()=>{ setHands(t); save(); $('t-dm').value = 'beeld'; drawDx(); toast('Handjesrand teruggezet'); };
  }
  bind('t-dm', el=>el.value = t.decoMode || 'beeld', el=>t.decoMode = el.value, drawDx);
  /* tweede titelkleur */
  const ac2 = ()=>{ $('t-ac2w').hidden = !t.accent2; };
  $('t-ac2on').checked = !!t.accent2; $('t-ac2').value = t.accent2 || '#3d55a8'; ac2();
  $('t-ac2on').onchange = ()=>{ t.accent2 = $('t-ac2on').checked ? $('t-ac2').value : ''; save(); ac2(); };
  $('t-ac2').oninput = ()=>{ if($('t-ac2on').checked){ t.accent2 = $('t-ac2').value; save(); } };
  /* achtergrond- en voorgrondpagina */
  function drawLay(){
    const one = (k, lbl, hint)=>'<div style="margin-bottom:12px"><label>'+lbl+' <small>'+hint+'</small><input type="file" accept="image/png,image/jpeg,image/webp" data-lay="'+k+'" style="margin-top:4px"></label>'+
      (t[k] ? '<img class="logoprev" src="'+esc(t[k])+'" alt="" style="max-height:110px;background:repeating-conic-gradient(#eee 0 25%,#fff 0 50%) 0 0/16px 16px"><div class="btns"><button class="b" data-layoff="'+k+'">Weghalen</button></div>' : '')+'</div>';
    $('t-lay').innerHTML = one('bgImg', 'Achtergrond', '(achter de kalender, bijv. de fiets)') +
      (t.bgImg ? '<label>Zichtbaarheid achtergrond <small>('+Math.round((t.bgOpacity==null?1:t.bgOpacity)*100)+'%)</small><input type="range" id="t-bgo" min="10" max="100" step="5" value="'+Math.round((t.bgOpacity==null?1:t.bgOpacity)*100)+'" style="width:100%"></label>' : '') +
      one('fgImg', 'Voorgrond', '(bovenop, bijv. “samen op weg” in de hoek; transparante PNG)');
    $('t-lay').querySelectorAll('[data-lay]').forEach(inp=>inp.onchange = ev=>{
      const f = ev.target.files[0], k = inp.dataset.lay; if(!f) return;
      readFile(f, url=>{
        const im = new Image();
        im.onload = ()=>{
          const r = im.width/im.height;
          if(r<1.3 || r>1.55) toast('Let op: dit is geen hele A3-pagina, hij wordt uitgerekt');
          const w = Math.min(2400, im.width), c = document.createElement('canvas'); c.width = w; c.height = Math.round(w/r);
          c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
          t[k] = c.toDataURL('image/png'); if(k==='bgImg' && t.bgOpacity==null) t.bgOpacity = 1;
          save(); drawLay(); toast('Opgeslagen');
        };
        im.onerror = ()=>toast('Dit bestand lukt niet');
        im.src = url;
      });
    });
    $('t-lay').querySelectorAll('[data-layoff]').forEach(b=>b.onclick = ()=>{ t[b.dataset.layoff] = ''; save(); drawLay(); });
    if($('t-bgo')) $('t-bgo').oninput = ev=>{ t.bgOpacity = ev.target.value/100; ev.target.previousSibling && 0; save(); };
  }
  drawLay();
  drawDx();
  // soorten
  const drawTy = ()=>{
    $('ty').innerHTML = Object.keys(S.types).map(k=>{ const ty = S.types[k], used = S.events.some(e=>e.type===k);
      return '<div class="tl" data-k="'+k+'"><label>Naam<input type="text" class="ty-l" value="'+esc(ty.label)+'"></label><label>Tekst<input type="color" class="ty-c" value="'+ty.color+'"></label><label>Dag<input type="color" class="ty-b" value="'+(ty.bg||'#ffffff')+'" style="'+(ty.bg?'':'opacity:.35')+'"></label><label>Weg<button class="b d ty-x" '+(used||Object.keys(S.types).length<2?'disabled title="In gebruik"':'')+' style="width:100%;padding:0">✕</button></label></div>'; }).join('');
    $('ty').querySelectorAll('.tl').forEach(row=>{
      const k = row.dataset.k, ty = S.types[k];
      row.querySelector('.ty-l').oninput = ev=>{ ty.label = ev.target.value; save(); };
      row.querySelector('.ty-c').oninput = ev=>{ ty.color = ev.target.value; save(); };
      const b = row.querySelector('.ty-b');
      b.oninput = ev=>{ ty.bg = ev.target.value; b.style.opacity = 1; save(); };
      b.ondblclick = ()=>{ ty.bg = ''; b.style.opacity = .35; save(); toast('Achtergrond uit voor deze soort'); };
      row.querySelector('.ty-x').onclick = ()=>{ delete S.types[k]; save(); drawTy(); };
    });
  };
  drawTy();
  $('ty-add').onclick = ()=>{ S.types['soort'+Date.now().toString(36)] = {label:'Nieuwe soort',color:'#3d55a8',bg:'',keep:false}; save(); drawTy(); };
  // weken
  const mk = (id, a, i)=>{ $(id).value = S.marks[a][i] || ''; $(id).onchange = ()=>{ S.marks[a][i] = $(id).value; save(); }; };
  mk('m-g1','goud',0); mk('m-g2','goud',1); mk('m-z1','zilver',0); mk('m-z2','zilver',1);
  const ks = Object.keys(usedIcons);
  $('it').innerHTML = ks.length ? ks.map(k=>'<label>'+iconChar(k)+' '+ICONS[k][1]+'<input type="text" data-k="'+k+'" value="'+esc((S.iconTekst||{})[k]||'')+'"></label>').join('') : '<p class="hint">Er zijn nog geen activiteiten met alleen een icoon.</p>';
  $('it').querySelectorAll('input').forEach(el=>el.oninput = ()=>{ S.iconTekst = S.iconTekst||{}; S.iconTekst[el.dataset.k] = el.value; save(); });
}



/* --- Delen & afdrukken --- */
function fname(ext){ return (S.school.naam+' jaaroverzicht '+yearLabel(S)).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')+'.'+ext; }
function saveFile(name, data, type){
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([data], {type: type || 'application/json'}));
  a.download = name; document.body.appendChild(a); a.click();
  setTimeout(()=>{ URL.revokeObjectURL(a.href); a.remove(); }, 1500);
  toast('Bestand gedownload');
}
async function copyText(t, ok){
  try{ await navigator.clipboard.writeText(t); toast(ok || 'Gekopieerd'); }
  catch(e){ window.prompt('Kopieer deze tekst:', t); }
}
function tExport(m){
  const base = location.origin, y = S.school.startYear;
  const ouder = base+'/'+SLUG, ics = base+'/'+SLUG+'/agenda.ics', webcal = ics.replace(/^https?:/, 'webcal:');
  const invul = base+'/invullen/'+SLUG+(BEVEILIGD ? '' : '#k='+CODE);
  const iframe = '<iframe src="'+ouder+'" style="width:100%;height:900px;border:0" title="'+esc(S.school.naam)+' – jaaroverzicht"></iframe>';
  const row = (lbl, val, id, extra)=>'<label>'+lbl+'<div style="display:flex;gap:8px;margin-top:4px"><input type="text" readonly value="'+esc(val)+'" style="margin:0"><button class="b" data-copy="'+id+'">Kopieer</button>'+(extra||'')+'</div></label>';
  m.innerHTML =
  '<div class="card"><h2>Pagina voor ouders</h2><p class="hint">Altijd actueel: alles wat jullie hier invullen staat er direct op. Zet de link op de schoolwebsite of in de nieuwsbrief.</p>'+
    row('Link', ouder, 'ouder', '<a class="b" href="'+esc(ouder)+'" target="_blank" rel="noopener" style="text-decoration:none;display:inline-flex;align-items:center">Open</a>')+
    '<details><summary class="hint" style="cursor:pointer">Op de schoolwebsite insluiten</summary><textarea class="code" readonly id="x-iframe">'+esc(iframe)+'</textarea><button class="b" data-copy="iframe">Kopieer code</button></details></div>'+
  '<div class="card"><h2>PDF om te printen (A3 liggend)</h2><p class="hint">Opent de poster van '+yearLabel(S)+' en het afdrukvenster. Kies <b>Opslaan als PDF</b>, papier A3 liggend, “Geen marges” en “Achtergrondafbeeldingen”.</p><div class="btns"><a class="b p" style="text-decoration:none;display:inline-flex;align-items:center" target="_blank" rel="noopener" href="/'+esc(SLUG)+'?jaar='+y+'&print=1">PDF / afdrukken</a></div></div>'+
  '<div class="card"><h2>Agenda voor ouders</h2><p class="hint">Ouders kunnen zich abonneren; nieuwe activiteiten verschijnen dan vanzelf in hun agenda (iPhone, Android, Outlook, Google).</p>'+
    row('Agenda-link', ics, 'ics', '<a class="b" href="'+esc(webcal)+'" style="text-decoration:none;display:inline-flex;align-items:center">Abonneren</a>')+'</div>'+
  '<div class="card"><h2>Invul-link voor collega’s</h2><p class="hint">'+(BEVEILIGD ? 'Collega’s openen deze link en loggen in met het wachtwoord van de school (dat krijgen ze van de beheerder).' : 'Met deze link kan iedereen van de school meeschrijven. Deel hem alleen met collega’s.')+'</p>'+row('Link', invul, 'invul')+(BEVEILIGD ? '<div class="btns"><button class="b" id="x-uit">Uitloggen op dit apparaat</button></div>' : '')+'</div>'+
  '<div class="card"><h2>Back-up</h2><p class="hint">Een kopie van dit schooljaar als bestand. Terugzetten vervangt alle activiteiten van het schooljaar in het bestand (ook een back-up uit de oude jaaroverzicht-maker).</p><div class="btns"><button class="b" id="x-json">Back-up downloaden</button><label class="b" style="margin:0;display:inline-flex;align-items:center;cursor:pointer">Back-up terugzetten<input type="file" id="x-in" accept=".json,application/json" style="display:none"></label></div></div>'+
  '<div class="card"><h2>Schooljaar leegmaken</h2><p class="hint">Haalt alle activiteiten van '+yearLabel(S)+' weg. Maak eerst een back-up.</p><div class="btns"><button class="b d" id="x-wis">Alle activiteiten van '+yearLabel(S)+' wissen</button></div></div>';
  const vals = {ouder:ouder, ics:ics, invul:invul, iframe:iframe};
  m.querySelectorAll('[data-copy]').forEach(b=>b.onclick=()=>copyText(vals[b.dataset.copy]));
  $('x-json').onclick = ()=>saveFile(fname('json'), JSON.stringify(S));
  if($('x-uit')) $('x-uit').onclick = async ()=>{ clearTimeout(saveT); await flush(); try{ await apiCall('/logout','POST'); }catch(e){} location.reload(); };
  $('x-in').onchange = ev=>{
    const f = ev.target.files[0]; if(!f) return;
    const r = new FileReader();
    r.onload = async ()=>{
      let o; try{ o = JSON.parse(r.result); if(!o || o.v!==1 || !Array.isArray(o.events) || !o.school) throw 0; }catch(e){ toast('Dit is geen geldige back-up'); return; }
      const yy = parseInt(o.school.startYear,10) || S.school.startYear;
      if(yy !== S.school.startYear) await switchYear(yy);
      if(S.school.startYear !== yy) return;
      const keepYear = S.school.startYear;
      S.school = Object.assign({}, S.school, o.school, {startYear:keepYear});
      if(o.theme) S.theme = o.theme;
      if(o.types) S.types = o.types;
      S.iconTekst = o.iconTekst || {};
      S.marks = o.marks || {goud:['',''], zilver:['','']};
      S.events = o.events.filter(e=>e && e.start).map(e=>Object.assign(normE(e), {id: /^[A-Za-z0-9_-]{1,40}$/.test(e.id||'') ? e.id : uid()}));
      save(); toast('Back-up teruggezet: '+S.events.length+' activiteiten'); tab = 'overzicht'; show();
    };
    r.readAsText(f);
  };
  const b = $('x-wis'), t0 = b.textContent;
  b.onclick = ()=>{
    if(!b.dataset.s){ b.dataset.s = 1; b.textContent = 'Zeker weten? Klik nog een keer'; setTimeout(()=>{ if(b.isConnected){ b.dataset.s = ''; b.textContent = t0; } }, 3000); return; }
    S.events = []; S.marks = {goud:['',''], zilver:['','']}; save(); toast('Schooljaar leeggemaakt'); tab = 'overzicht'; show();
  };
}

/* ====== Start ====== */
async function start(){
  if(!SLUG){ noAccess('Er staat geen school in de link.'); return; }
  try{ setFromServer(await apiCall('')); }
  catch(e){ if(e.status===401 && e.data && e.data.login){ $('main').innerHTML = ''; showLogin(e.data.naam); } else if(e.status===403 || e.status===404){ noAccess(e.message); } else { document.getElementById('main').innerHTML = '<div class="card">Laden lukt niet: '+esc(e.message)+'. Probeer het later opnieuw.</div>'; } return; }
  document.title = S.school.naam+' – jaaroverzicht invullen';
  status('Opgeslagen', 'ok');
  show();
}
start();
