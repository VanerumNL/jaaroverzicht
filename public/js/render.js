/* Jaaroverzicht-maker: gedeelde tekencode (invulpagina en ouderpagina) */
'use strict';
const LOGO_DS = '/img/schouw-logo.png';
const DECO_TOP_DS = '/img/rand-boven.png';
const DECO_BOT_DS = '/img/rand-onder.png';
const FONTS_URL = 'https://fonts.googleapis.com/css2?family=Fredoka:wght@400;500;600;700&family=Baloo+2:wght@500;700;800&family=Nunito:wght@400;600;800&family=Patrick+Hand&display=swap';
const LET = ['Z','M','D','W','D','V','Z'];
const DAGK = ['zo','ma','di','wo','do','vr','za'];
const MND = ['Januari','Februari','Maart','April','Mei','Juni','Juli','Augustus','September','Oktober','November','December'];
const MNDK = ['jan','feb','mrt','apr','mei','jun','jul','aug','sep','okt','nov','dec'];
const ICONS = {koffie:['☕','Koffie'],boek:['📖','Boek'],camera:['📷','Fotograaf'],kroon:['👑','Kroon'],ei:['🐣','Pasen'],masker:['🎭','Carnaval'],sint:['🎅','Sinterklaas'],kerst:['🎄','Kerst'],feest:['🎉','Feest'],bal:['⚽','Sport'],bus:['🚌','Schoolreis'],tent:['⛺','Kamp'],muziek:['🎵','Muziek'],ster:['⭐','Ster'],hart:['❤️','Hart'],vlag:['🚩','Vlag']};
const FONTS = {'Fredoka':'Fredoka','Baloo 2':'Baloo 2','Nunito':'Nunito','Patrick Hand':'Patrick Hand'};
const $ = id => document.getElementById(id);
const p2 = n => String(n).padStart(2,'0');
const esc = s => String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const toD = ds => { const a = ds.split('-').map(Number); return new Date(Date.UTC(a[0],a[1]-1,a[2])); };
const toS = d => d.toISOString().slice(0,10);
const addD = (d,n) => new Date(d.getTime()+n*864e5);
const uid = () => 'e'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);

/* ====== Jaar, maanden en dagen ====== */
function months(S){
  const out = [];
  for(let i=0;i<12;i++){ const t = S.school.startMonth-1+i; out.push({y:S.school.startYear+Math.floor(t/12), m:t%12}); }
  return out;
}
function yearLabel(S){ return S.school.startMonth===1 ? String(S.school.startYear) : S.school.startYear+'-'+(S.school.startYear+1); }
function windowRange(S){
  const ms = months(S), a = ms[0], b = ms[11];
  return [a.y+'-'+p2(a.m+1)+'-01', toS(new Date(Date.UTC(b.y,b.m+1,0)))];
}
function buildIndex(S){
  const idx = new Map(), w = windowRange(S);
  for(const e of S.events){
    if(!e.start) continue;
    const end = (e.end && e.end>=e.start) ? e.end : e.start;
    const a = e.start<w[0] ? w[0] : e.start, b = end>w[1] ? w[1] : end;
    if(a>b) continue;
    const ranged = end!==e.start;
    for(let d=toD(a); toS(d)<=b; d=addD(d,1)){
      const wd = d.getUTCDay();
      if(ranged && (wd===0||wd===6) && !e.weekend) continue;
      const k = toS(d);
      if(!idx.has(k)) idx.set(k,[]);
      idx.get(k).push(e);
    }
  }
  return idx;
}
function markFor(S,ds,we){
  if(we) return '';
  const g = S.marks.goud, z = S.marks.zilver;
  if(g && g[0] && g[1] && ds>=g[0] && ds<=g[1]) return 'g';
  if(z && z[0] && z[1] && ds>=z[0] && ds<=z[1]) return 's';
  return '';
}
function iconChar(k){ return ICONS[k] ? ICONS[k][0] : ''; }

/* ====== Dag, maand ====== */
function dayRow(S,idx,ds){
  const d = toD(ds), wd = d.getUTCDay(), we = wd===0||wd===6;
  const evs = idx.get(ds) || [];
  let bg = '', keep = false;
  for(const e of evs){ const t = S.types[e.type]; if(t && t.bg){ bg = t.bg; keep = !!t.keep; } }
  const wkBg = wd===6 ? S.theme.sat : (wd===0 ? S.theme.sun : '');
  if(wkBg && (!bg || keep)) bg = wkBg;
  const texts = evs.filter(e=>e.title);
  const icons = evs.filter(e=>e.icon).map(e=>iconChar(e.icon)).join('');
  const mk = markFor(S,ds,we);
  const tx = texts.map(e=>{ const t = S.types[e.type]||{color:'#3d55a8'}; return '<b style="color:'+t.color+'">'+esc(e.title)+'</b>'; }).join('');
  return '<div class="r" data-d="'+ds+'" style="'+(bg?'background:'+bg:'')+'"><i class="n '+mk+'">'+p2(d.getUTCDate())+'</i><i class="w">'+LET[wd]+'</i><span class="t'+(texts.length>1?' m':'')+'">'+tx+'</span><span class="ic">'+icons+'</span></div>';
}
function monthCol(S,idx,i){
  const mm = months(S)[i], n = new Date(Date.UTC(mm.y,mm.m+1,0)).getUTCDate();
  let rows = '';
  for(let d=1; d<=n; d++) rows += dayRow(S,idx,mm.y+'-'+p2(mm.m+1)+'-'+p2(d));
  return '<div class="mcol"><h3>'+MND[mm.m]+'</h3>'+rows+'</div>';
}
function legendHTML(S){
  let h = '';
  if(S.marks.goud && S.marks.goud[0]) h += '<span><i class="dot g"></i>Gouden weken</span>';
  if(S.marks.zilver && S.marks.zilver[0]) h += '<span><i class="dot s"></i>Zilveren weken</span>';
  const used = {};
  S.events.forEach(e=>{ if(e.icon && !e.title) used[e.icon] = 1; });
  Object.keys(used).forEach(k=>{ const t = (S.iconTekst||{})[k]; if(t) h += '<span>'+iconChar(k)+' '+esc(t)+'</span>'; });
  return h;
}
function rootStyle(S){
  const t = S.theme;
  return '--accent:'+t.accent+';--font:\''+t.font+'\',system-ui,sans-serif;';
}
function logoHTML(S){
  if(S.school.logo) return '<img class="lg" alt="'+esc(S.school.naam)+'" src="'+S.school.logo+'">';
  return '<div class="nm">'+esc(S.school.naam)+(S.school.slogan?'<small>'+esc(S.school.slogan)+'</small>':'')+'</div>';
}
function titleText(S){ return esc(S.school.titel)+' '+yearLabel(S); }

/* ====== Versiering (eigen bloemblaadjes, per school anders) ====== */
function rng(a){ return function(){ a|=0; a=a+0x6D2B79F5|0; let t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return((t^t>>>14)>>>0)/4294967296; }; }
function deco(S,pos){
  const t = S.theme, top = pos==='top', mode = t.decoMode || 'beeld';
  if(mode==='geen') return '';
  const src = (top ? t.decoTop : t.decoBot) || (top ? DECO_TOP_DS : DECO_BOT_DS);
  if(mode==='beeld' && src){ const im = '<img alt="" src="'+src+'">'; return '<div class="deco img '+(top?'top':'bot')+(t.decoTile?'':' full')+'">'+(t.decoTile?im+im+im:im)+'</div>'; }
  if(!t.palette.length) return '';
  const H = top?15:26, n = top?64:56;
  const r = rng((t.seed|0)*7+(top?11:23));
  let p = '';
  for(let k=0;k<n*2;k++){
    const layer = k<n?0:1;
    const x = ((k%n)/n)*440-10+(r()-.5)*6;
    const len = (top?5:8)+r()*(top?9:15)*(layer?.7:1);
    const w = len*(.28+r()*.22), rot = (r()-.5)*80;
    const col = t.palette[Math.floor(r()*t.palette.length)];
    const d = 'M0 0C'+w+' '+len*.25+' '+w+' '+len*.75+' 0 '+len+'C'+(-w)+' '+len*.75+' '+(-w)+' '+len*.25+' 0 0Z';
    const tr = top ? 'translate('+x.toFixed(1)+' -1) rotate('+rot.toFixed(0)+')' : 'translate('+x.toFixed(1)+' '+(H+1)+') rotate('+(180+rot).toFixed(0)+')';
    p += '<path d="'+d+'" transform="'+tr+'" fill="'+col+'"/>';
  }
  return '<svg class="deco '+(top?'top':'bot')+'" viewBox="0 0 420 '+H+'" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">'+p+'</svg>';
}

/* ====== Drie weergaven ====== */
function posterHTML(S){
  const idx = buildIndex(S);
  let out = '<div class="jo" style="'+rootStyle(S)+'">';
  for(let p=0;p<2;p++){
    let cols = '';
    for(let i=0;i<6;i++) cols += monthCol(S,idx,p*6+i);
    const t = S.theme, h1c = (p===1 && t.accent2) ? ' style="color:'+t.accent2+'"' : '';
    const bg = t.bgImg ? '<img class="lay bgl" alt="" src="'+t.bgImg+'" style="opacity:'+(t.bgOpacity==null?1:t.bgOpacity)+'">' : '';
    const fg = t.fgImg ? '<img class="lay fgl" alt="" src="'+t.fgImg+'">' : '';
    out += '<section class="poster">'+bg+deco(S,'top')+'<div class="hd">'+logoHTML(S)+'<h1'+h1c+'>'+titleText(S)+'</h1></div><div class="cols">'+cols+'</div><div class="legend">'+legendHTML(S)+'</div>'+deco(S,'bot')+fg+'</section>';
  }
  return out+'</div>';
}
function webGridHTML(S){
  const idx = buildIndex(S);
  let cols = '';
  for(let i=0;i<12;i++) cols += monthCol(S,idx,i);
  return '<div class="jo web" style="'+rootStyle(S)+'"><div class="whd">'+logoHTML(S)+'<h1>'+titleText(S)+'</h1></div><div class="wgrid">'+cols+'</div><div class="legend">'+legendHTML(S)+'</div></div>';
}
function dateLabel(e){
  const a = toD(e.start);
  if(!e.end || e.end<=e.start) return DAGK[a.getUTCDay()]+' '+a.getUTCDate()+' '+MNDK[a.getUTCMonth()];
  const b = toD(e.end);
  if(a.getUTCMonth()===b.getUTCMonth() && a.getUTCFullYear()===b.getUTCFullYear()) return a.getUTCDate()+'–'+b.getUTCDate()+' '+MNDK[b.getUTCMonth()];
  return a.getUTCDate()+' '+MNDK[a.getUTCMonth()]+' – '+b.getUTCDate()+' '+MNDK[b.getUTCMonth()];
}
function joinEn(a){ return a.length<2 ? a.join('') : a.slice(0,-1).join(', ')+' en '+a[a.length-1]; }
function listHTML(S){
  const w = windowRange(S), ms = months(S);
  const items = [];
  const groups = {};
  S.events.forEach(e=>{
    if(!e.start) return;
    const end = (e.end && e.end>=e.start) ? e.end : e.start;
    if(end<w[0] || e.start>w[1]) return;
    const ds = e.start<w[0] ? w[0] : e.start;
    const key = ds.slice(0,7);
    if(!e.title && e.icon && end===e.start){
      const gk = key+'|'+e.icon;
      (groups[gk] = groups[gk] || {key:key,ds:ds,e:e,days:[]}).days.push(toD(e.start).getUTCDate());
    } else items.push({key:key,ds:ds,e:e,label:dateLabel(e),id:e.id});
  });
  Object.keys(groups).forEach(k=>{
    const g = groups[k], m = toD(g.ds).getUTCMonth();
    const tt = (S.iconTekst||{})[g.e.icon] || (ICONS[g.e.icon]?ICONS[g.e.icon][1]:'');
    const days = g.days.sort((a,b)=>a-b);
    items.push({key:g.key,ds:g.ds,e:Object.assign({},g.e,{title:tt}),label:joinEn(days.map(String))+' '+MNDK[m]});
  });
  items.sort((a,b)=> a.ds<b.ds?-1:a.ds>b.ds?1:0);
  let h = '<div class="jo wl" style="'+rootStyle(S)+'"><div class="whd">'+logoHTML(S)+'<h1>'+titleText(S)+'</h1></div>';
  ms.forEach(mm=>{
    const key = mm.y+'-'+p2(mm.m+1);
    const its = items.filter(i=>i.key===key);
    if(!its.length) return;
    h += '<h3 class="mh">'+MND[mm.m]+' '+mm.y+'</h3>';
    its.forEach(i=>{
      const t = S.types[i.e.type] || {color:'#3d55a8',bg:''};
      h += '<div class="it"'+(i.id?' data-id="'+esc(i.id)+'"':'')+' style="border-left-color:'+(t.bg||t.color)+'"><span class="d">'+esc(i.label)+'</span><span class="x" style="color:'+t.color+'">'+esc(i.e.title||'')+'</span><span class="ic">'+iconChar(i.e.icon)+'</span></div>';
    });
  });
  if(!items.length) h += '<p style="color:#888">Nog geen activiteiten ingevuld.</p>';
  const lg = legendHTML(S);
  if(lg) h += '<div class="legend">'+lg+'</div>';
  return h+'</div>';
}

/* ====== Opmaak (voor in de tool én in het exportbestand) ====== */
const JO_CSS = `
.jo{--rh:34px;font-family:var(--font);color:#3d55a8;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.jo *{box-sizing:border-box}
.jo .mcol{font-size:calc(var(--rh)*.44);min-width:0}
.jo h3{margin:0;text-align:center;font-weight:700;letter-spacing:.08em;font-size:1em;color:#555;text-transform:uppercase;padding-bottom:.45em;border-bottom:.14em solid #c9c9c9}
.jo .r{display:grid;grid-template-columns:2.1em 1.1em 1fr auto;align-items:center;height:var(--rh);border-bottom:.08em solid #d3d3d3;padding-right:.25em;overflow:hidden}
.jo .r i{font-style:normal}
.jo .n{color:#8a8a8a;font-size:.85em;text-align:center}
.jo .n.g,.jo .n.s{color:#fff;border-radius:50%;width:1.55em;height:1.55em;line-height:1.55em;margin:0 auto;font-size:.8em;font-weight:600}
.jo .n.g{background:radial-gradient(circle at 35% 30%,#f7d96b,#cf9a14)}
.jo .n.s{background:radial-gradient(circle at 35% 30%,#e5e8ec,#8f969e)}
.jo .w{color:#a5a5a5;font-size:.68em}
.jo .t b{display:block;font-weight:600;line-height:1.12}
.jo .t.m b{font-size:.78em;line-height:1.05}
.jo .ic{font-size:1.05em;line-height:1}
.jo .legend{display:flex;flex-wrap:wrap;gap:.4em 1.4em;color:#666;font-size:.85em}
.jo .legend .dot{display:inline-block;width:1em;height:1em;border-radius:50%;margin-right:.4em;vertical-align:-.15em}
.jo .legend .dot.g{background:radial-gradient(circle at 35% 30%,#f7d96b,#cf9a14)}
.jo .legend .dot.s{background:radial-gradient(circle at 35% 30%,#e5e8ec,#8f969e)}
.jo .lg{display:block}
.jo .nm{font-weight:700;color:var(--accent);line-height:1.05}
.jo .nm small{display:block;font-weight:500;font-size:.4em;color:#8aa}
.jo h1{margin:0;color:var(--accent);font-weight:700;line-height:1}
/* poster (A3 liggend) */
.jo .poster{position:relative;width:420mm;height:297mm;background:#fff;overflow:hidden;margin:0 0 6mm;break-after:page;page-break-after:always}
.jo .poster .deco{position:absolute;left:0;width:420mm}
.jo .poster .lay{position:absolute;left:0;top:0;width:420mm;height:297mm;object-fit:fill;pointer-events:none}
.jo .poster .cols,.jo .poster .hd,.jo .poster .legend{z-index:1}
.jo .poster .fgl{z-index:2}
.jo .poster .deco.top{top:0;height:15mm}
.jo .poster .deco.bot{bottom:0;height:26mm}
.jo .poster .deco.img{display:flex;overflow:hidden;height:auto}
.jo .poster .deco.img img{flex:none;display:block;height:auto}
.jo .poster .deco.img.top img{width:220mm}
.jo .poster .deco.img.bot img{width:240mm}
.jo .poster .deco.img img:nth-child(even){transform:scaleX(-1)}
.jo .poster .deco.img.full img{width:420mm!important}
.jo .poster .hd{position:absolute;left:14mm;right:13mm;top:19mm;height:27mm;display:flex;justify-content:space-between;align-items:center}
.jo .poster .lg{height:25mm}
.jo .poster .nm{font-size:13mm}
.jo .poster h1{font-size:20mm}
.jo .poster .cols{position:absolute;left:11mm;right:11mm;top:46mm;display:grid;grid-template-columns:repeat(6,1fr);column-gap:11mm;--rh:6.93mm}
.jo .poster h3{height:5.5mm;line-height:3.6mm;font-size:3.5mm}
.jo .poster .legend{position:absolute;left:11mm;top:266.4mm;font-size:2.9mm}
/* web: kalender */
.jo.web,.jo.wl{max-width:1280px;margin:0 auto;padding:6px}
.jo .whd{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;margin:6px 0 20px}
.jo.web .lg,.jo.wl .lg{height:64px}
.jo.web .nm,.jo.wl .nm{font-size:28px}
.jo.web h1,.jo.wl h1{font-size:clamp(26px,5vw,46px)}
.jo .wgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(290px,1fr));gap:26px 22px;--rh:34px}
.jo.web .r{height:auto;min-height:var(--rh);padding-top:2px;padding-bottom:2px}
.jo.web .legend{margin-top:18px}
/* web: lijst */
.jo.wl{max-width:720px}
.jo .mh{margin:22px 0 8px;text-align:left;font-size:20px;letter-spacing:.02em;text-transform:none;color:#444;border-bottom:2px solid #e5e5e5;padding-bottom:6px}
.jo .it{display:grid;grid-template-columns:104px 1fr auto;gap:10px;align-items:baseline;padding:8px 10px;margin:5px 0;background:#fafafa;border-left:6px solid #ccc;border-radius:8px;font-size:16px}
.jo .it .d{color:#777;font-size:14px}
.jo .it .x{font-weight:600}
.jo.wl .legend{margin-top:22px;font-size:14px}
@media(max-width:480px){.jo .it{grid-template-columns:112px 1fr auto;font-size:15px}.jo .it .d{font-size:13px}}
@media print{@page{size:A3 landscape;margin:0}.jo .poster{margin:0}}
`;
