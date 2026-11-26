/* Jaaroverzicht-maker: openbare pagina voor ouders */
'use strict';
(async function(){
  $('jocss').textContent = JO_CSS;
  const slug = decodeURIComponent(location.pathname.split('/')[1] || '').toLowerCase();
  const q = new URLSearchParams(location.search);
  const msg = t => { $('laden').innerHTML = t; $('laden').hidden = false; };
  let st;
  try{
    const r = await fetch('/api/o/'+encodeURIComponent(slug)+(q.get('jaar') ? '?jaar='+encodeURIComponent(q.get('jaar')) : ''));
    if(r.status===404){ msg('<h2 style="margin-top:0">Niet gevonden</h2><p>Deze school staat (nog) niet in het jaaroverzicht. Controleer de link.</p>'); return; }
    if(!r.ok) throw new Error('Fout '+r.status);
    st = await r.json();
  }catch(e){ msg('Het jaaroverzicht kon niet geladen worden. Probeer het later opnieuw.'); return; }
  const set = st.settings;
  const S = {v:1, school:Object.assign({}, set.school, {startYear: st.jaar}), theme:set.theme, types:set.types, iconTekst:set.iconTekst||{}, marks:st.marks, events:st.events};
  document.title = S.school.naam+' – '+S.school.titel+' '+yearLabel(S);
  document.documentElement.style.setProperty('--ac', S.theme.accent);
  $('laden').hidden = true; $('bar').hidden = false;
  $('v-lijst').innerHTML = listHTML(S);
  $('v-kalender').innerHTML = webGridHTML(S);
  $('posters').innerHTML = posterHTML(S);
  // schooljaar kiezen
  if(st.years.length > 1){
    const sel = $('jaar'); sel.hidden = false;
    const lab = y => S.school.startMonth===1 ? String(y) : y+'-'+(y+1);
    sel.innerHTML = st.years.map(y=>'<option value="'+y+'"'+(y===st.jaar?' selected':'')+'>'+lab(y)+'</option>').join('');
    sel.onchange = ()=>{ location.search = '?jaar='+sel.value; };
  }
  // agenda
  const ics = location.origin+'/'+slug+'/agenda.ics';
  $('agenda').href = ics.replace(/^https?:/, 'webcal:');
  $('calinfo').hidden = false;
  $('calinfo').innerHTML = 'Zet alle activiteiten in je agenda: <a href="'+esc(ics.replace(/^https?:/, 'webcal:'))+'">abonneren</a> (of voeg deze link toe in je agenda-app: '+esc(ics)+')';
  // weergaven
  const v = document.querySelectorAll('.view'), b = document.querySelectorAll('[data-v]');
  const showV = n => { v.forEach(x=>x.classList.toggle('on', x.id==='v-'+n)); b.forEach(x=>x.classList.toggle('on', x.dataset.v===n)); };
  b.forEach(x=>x.onclick = ()=>showV(x.dataset.v));
  showV(innerWidth<760 ? 'lijst' : 'kalender');
  const doPrint = async ()=>{
    try{ await document.fonts.ready; }catch(e){}
    await Promise.all(Array.from(document.querySelectorAll('#posters img')).map(im=>im.complete ? 0 : new Promise(r=>{ im.onload = im.onerror = r; })));
    window.print();
  };
  $('pdf').onclick = doPrint;
  if(q.get('print')) setTimeout(doPrint, 300);
})();
