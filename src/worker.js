/* Jaaroverzicht-maker — Cloudflare Worker
 * Routes:
 *   /                       startpagina
 *   /beheer                 beheerpagina (wachtwoord = geheim ADMIN_PASSWORD)
 *   /invullen/<school>      invulpagina (geheime code in #k=... van de link)
 *   /<school>               ouderpagina (openbaar)
 *   /<school>/agenda.ics    agenda-abonnement (openbaar)
 *   /api/...                gegevens
 *   /img/s/<school>/<naam>  geüploade logo's en randen
 */

const RESERVED = new Set(['api', 'img', 'js', 'css', 'beheer', 'invullen', 'favicon.ico', 'robots.txt', 'index.html']);
const ICON_KEYS = ['koffie', 'boek', 'camera', 'kroon', 'ei', 'masker', 'sint', 'kerst', 'feest', 'bal', 'bus', 'tent', 'muziek', 'ster', 'hart', 'vlag'];
const ICON_CHARS = { koffie: '☕', boek: '📖', camera: '📷', kroon: '👑', ei: '🐣', masker: '🎭', sint: '🎅', kerst: '🎄', feest: '🎉', bal: '⚽', bus: '🚌', tent: '⛺', muziek: '🎵', ster: '⭐', hart: '❤️', vlag: '🚩' };
const FONTS = ['Fredoka', 'Baloo 2', 'Nunito', 'Patrick Hand'];
const IMG_KEYS = ['logo', 'decoTop', 'decoBot', 'bgImg', 'fgImg'];

/* ---------- standaardinstellingen (De Schouw als basis) ---------- */
function templateSettings(naam) {
  return {
    school: { naam: naam, titel: 'Jaaroverzicht', startMonth: 8, slogan: '', logo: '', regio: 'midden' },
    theme: {
      font: 'Fredoka', accent: '#4a63b8', sat: '#75e4ea', sun: '#5bbcfc', decoMode: 'beeld', decoTile: false,
      decoTop: '/img/rand-boven.png', decoBot: '/img/rand-onder.png', seed: 3,
      palette: ['#ee2c24', '#f58220', '#fde05c', '#3aa347', '#c47fb8', '#8dc63f']
    },
    types: {
      vakantie: { label: 'Vakantie', color: '#3d55a8', bg: '#ffe066', keep: true },
      studiedag: { label: 'Studiedag / kinderen vrij', color: '#3d55a8', bg: '#f5a04a', keep: false },
      inloop: { label: 'Inloopweek', color: '#f47b20', bg: '', keep: false },
      gesprek: { label: 'Gesprekken & vrije dagen', color: '#3d55a8', bg: '', keep: false },
      activiteit: { label: 'Activiteit / feest', color: '#ee4c1f', bg: '', keep: false },
      info: { label: 'Informatie-avond', color: '#2e9a3e', bg: '', keep: false },
      bijzonder: { label: 'Rapporten & bijzondere dagen', color: '#5b22c7', bg: '', keep: false }
    },
    iconTekst: { koffie: 'Koffie-uurtje: 08.30 – 09.30 uur', boek: 'Kinderboekenweek' }
  };
}

/* ---------- database ---------- */
let schemaReady = false;
async function ensureSchema(env) {
  if (schemaReady) return;
  await env.DB.batch([
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS schools (slug TEXT PRIMARY KEY, naam TEXT NOT NULL, code TEXT NOT NULL, settings TEXT NOT NULL, created INTEGER NOT NULL, updated INTEGER NOT NULL)`),
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS years (slug TEXT NOT NULL, y INTEGER NOT NULL, marks TEXT NOT NULL DEFAULT '{}', updated INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (slug, y))`),
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS events (slug TEXT NOT NULL, id TEXT NOT NULL, y INTEGER NOT NULL, data TEXT NOT NULL, updated INTEGER NOT NULL, PRIMARY KEY (slug, id))`),
    env.DB.prepare(`CREATE INDEX IF NOT EXISTS events_slug_y ON events (slug, y)`),
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS images (slug TEXT NOT NULL, k TEXT NOT NULL, mime TEXT NOT NULL, data BLOB NOT NULL, v INTEGER NOT NULL, PRIMARY KEY (slug, k))`)
  ]);
  const n = await env.DB.prepare('SELECT COUNT(*) AS n FROM schools').first('n');
  if (!n) {
    // Eerste keer: De Schouw aanmaken (leeg schooljaar, eigen logo)
    const st = templateSettings('BS De Schouw');
    st.school.logo = '/img/schouw-logo.png';
    st.school.slogan = 'Samen groeien';
    const now = Date.now();
    await env.DB.prepare('INSERT OR IGNORE INTO schools (slug, naam, code, settings, created, updated) VALUES (?,?,?,?,?,?)')
      .bind('deschouw', 'BS De Schouw', newCode(), JSON.stringify(st), now, now).run();
  }
  try { await env.DB.prepare('ALTER TABLE schools ADD COLUMN pw TEXT').run(); } catch (e) { /* bestaat al */ }
  // Eenmalig: De Tandem aanmaken (eigen stijl, geen handjesrand). Daarna niet opnieuw, ook niet als hij wordt verwijderd.
  await env.DB.prepare('CREATE TABLE IF NOT EXISTS meta (k TEXT PRIMARY KEY, v TEXT)').run();
  const seeded = await env.DB.prepare("SELECT v FROM meta WHERE k = 'seed_tandem'").first('v');
  if (!seeded) {
    const st = templateSettings('De Tandem');
    st.school.slogan = 'samen op weg';
    st.theme.decoMode = 'geen';
    st.theme.accent = '#f29a1f';
    const now = Date.now();
    await env.DB.batch([
      env.DB.prepare('INSERT OR IGNORE INTO schools (slug, naam, code, settings, created, updated) VALUES (?,?,?,?,?,?)')
        .bind('detandem', 'De Tandem', newCode(), JSON.stringify(st), now, now),
      env.DB.prepare("INSERT OR REPLACE INTO meta (k, v) VALUES ('seed_tandem', ?)").bind(String(now))
    ]);
  }
  // Eenmalig: De Tandem blauwe titel op pagina 2 (zoals in Canva), alleen als die nog niet is ingesteld
  if (!(await env.DB.prepare("SELECT v FROM meta WHERE k = 'tandem_ac2'").first('v'))) {
    const t = await env.DB.prepare("SELECT settings FROM schools WHERE slug = 'detandem'").first('settings');
    if (t) { const st = JSON.parse(t); if (!st.theme.accent2) { st.theme.accent2 = '#4a63b8'; await env.DB.prepare("UPDATE schools SET settings = ? WHERE slug = 'detandem'").bind(JSON.stringify(st)).run(); } }
    await env.DB.prepare("INSERT OR REPLACE INTO meta (k, v) VALUES ('tandem_ac2', '1')").run();
  }
  schemaReady = true;
}

/* ---------- hulpjes ---------- */
const json = (data, status = 200, extra = {}) => new Response(JSON.stringify(data), {
  status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...extra }
});
const fail = (msg, status = 400) => json({ error: msg }, status);
function newCode() {
  const a = new Uint8Array(15); crypto.getRandomValues(a);
  return Array.from(a, b => 'abcdefghjkmnpqrstuvwyzABCDEFGHJK'[b % 32]).join('');
}
const isDate = s => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s);
const isColor = s => typeof s === 'string' && /^#[0-9a-fA-F]{3,8}$/.test(s);
const str = (s, max) => (typeof s === 'string' ? s : '').slice(0, max);
function safeEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
  let r = 0; for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}
async function hmac(key, msg) {
  const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(key + ':jaaroverzicht'), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign('HMAC', k, new TextEncoder().encode(msg));
  return btoa(String.fromCharCode(...new Uint8Array(sig))).replace(/[+/=]/g, c => ({ '+': '-', '/': '_', '=': '' }[c]));
}
function getCookie(req, name) {
  const c = req.headers.get('cookie') || '';
  const m = c.match(new RegExp('(?:^|;\\s*)' + name + '=([^;]+)'));
  return m ? m[1] : null;
}
async function isAdmin(req, env) {
  if (!env.ADMIN_PASSWORD) return false;
  const c = getCookie(req, 'jo_adm'); if (!c) return false;
  const [exp, sig] = c.split('.');
  if (!exp || !sig || Number(exp) < Date.now()) return false;
  return safeEqual(sig, await hmac(env.ADMIN_PASSWORD, 'adm.' + exp));
}
async function getSchool(env, slug) {
  const r = await env.DB.prepare('SELECT * FROM schools WHERE slug = ?').bind(slug).first();
  if (!r) return null;
  r.settings = JSON.parse(r.settings);
  return r;
}
async function canEdit(req, env, school) {
  if (school.pw) {
    if (await hasSchoolSession(req, env, school)) return true;
  } else {
    const code = req.headers.get('x-code') || '';
    if (code && safeEqual(code, school.code)) return true;
  }
  return isAdmin(req, env);
}
/* ---------- schoolwachtwoord ---------- */
const b64 = a => btoa(String.fromCharCode(...new Uint8Array(a)));
async function pbkdf2(pw, salt) {
  const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveBits']);
  return b64(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: Uint8Array.from(atob(salt), c => c.charCodeAt(0)), iterations: 100000 }, k, 256));
}
async function hashPw(pw) {
  const s = new Uint8Array(16); crypto.getRandomValues(s);
  const salt = b64(s);
  return 'pbkdf2$' + salt + '$' + (await pbkdf2(pw, salt));
}
async function checkPw(pw, stored) {
  const [, salt, h] = String(stored || '').split('$');
  if (!salt || !h) return false;
  return safeEqual(await pbkdf2(pw, salt), h);
}
const sessName = slug => 'jo_s_' + slug.replace(/-/g, '_');
async function hasSchoolSession(req, env, school) {
  if (!env.ADMIN_PASSWORD) return false;
  const c = getCookie(req, sessName(school.slug)); if (!c) return false;
  const [exp, sig] = c.split('.');
  if (!exp || !sig || Number(exp) < Date.now()) return false;
  // het wachtwoord-hash zit in de sleutel: nieuw wachtwoord = iedereen uitgelogd
  return safeEqual(sig, await hmac(env.ADMIN_PASSWORD + '|' + school.pw, 's.' + school.slug + '.' + exp));
}
function currentSchoolYear(startMonth) {
  const d = new Date(), m = d.getUTCMonth() + 1, y = d.getUTCFullYear();
  return (startMonth || 8) === 1 ? y : (m >= (startMonth || 8) ? y : y - 1);
}

/* ---------- opschonen van invoer ---------- */
function cleanEvent(e) {
  if (!e || typeof e !== 'object') return null;
  const id = str(e.id, 40);
  if (!/^[A-Za-z0-9_-]{1,40}$/.test(id) || !isDate(e.start)) return null;
  const out = {
    id, start: e.start, end: isDate(e.end) && e.end >= e.start ? e.end : '',
    title: str(e.title, 200), type: /^[A-Za-z0-9_]{1,40}$/.test(e.type || '') ? e.type : 'activiteit',
    icon: ICON_KEYS.includes(e.icon) ? e.icon : '', weekend: !!e.weekend
  };
  if (!out.title && !out.icon) return null;
  return out;
}
function cleanMarks(m) {
  const o = { goud: ['', ''], zilver: ['', ''] };
  for (const k of ['goud', 'zilver']) if (m && Array.isArray(m[k])) o[k] = [isDate(m[k][0]) ? m[k][0] : '', isDate(m[k][1]) ? m[k][1] : ''];
  return o;
}
function cleanImgRef(v, slug, fallback) {
  if (v === '') return '';
  if (typeof v !== 'string') return fallback;
  if (/^\/img\/(schouw-logo|rand-boven|rand-onder)\.png$/.test(v)) return v;
  if (v.startsWith('/img/s/' + slug + '/') && /^\/img\/s\/[a-z0-9-]+\/(logo|decoTop|decoBot|bgImg|fgImg)\?v=\d+$/.test(v)) return v;
  return fallback;
}
function cleanSettings(s, slug, prev) {
  const t = templateSettings('');
  const p = prev || t;
  const sc = s.school || {}, th = s.theme || {};
  const out = {
    school: {
      naam: str(sc.naam, 120) || p.school.naam, titel: str(sc.titel, 80) || 'Jaaroverzicht',
      startMonth: Math.min(12, Math.max(1, parseInt(sc.startMonth, 10) || 8)),
      slogan: str(sc.slogan, 120), logo: cleanImgRef(sc.logo, slug, p.school.logo || ''),
      regio: ['noord', 'midden', 'zuid'].includes(sc.regio) ? sc.regio : 'midden'
    },
    theme: {
      font: FONTS.includes(th.font) ? th.font : 'Fredoka',
      accent: isColor(th.accent) ? th.accent : t.theme.accent,
      sat: isColor(th.sat) ? th.sat : t.theme.sat, sun: isColor(th.sun) ? th.sun : t.theme.sun,
      decoMode: ['beeld', 'blad', 'geen'].includes(th.decoMode) ? th.decoMode : 'beeld',
      decoTile: !!th.decoTile,
      decoTop: cleanImgRef(th.decoTop, slug, p.theme.decoTop || t.theme.decoTop),
      decoBot: cleanImgRef(th.decoBot, slug, p.theme.decoBot || t.theme.decoBot),
      seed: Math.abs(parseInt(th.seed, 10) || 0) % 100000,
      accent2: isColor(th.accent2) ? th.accent2 : '',
      bgImg: cleanImgRef(th.bgImg, slug, p.theme.bgImg || ''), fgImg: cleanImgRef(th.fgImg, slug, p.theme.fgImg || ''),
      bgOpacity: Math.min(1, Math.max(0.1, Number(th.bgOpacity) || 1)),
      palette: (Array.isArray(th.palette) ? th.palette : t.theme.palette).filter(isColor).slice(0, 12)
    },
    types: {}, iconTekst: {}
  };
  const types = s.types && typeof s.types === 'object' ? s.types : t.types;
  for (const k of Object.keys(types).slice(0, 40)) {
    if (!/^[A-Za-z0-9_]{1,40}$/.test(k)) continue;
    const v = types[k] || {};
    out.types[k] = { label: str(v.label, 80) || k, color: isColor(v.color) ? v.color : '#3d55a8', bg: isColor(v.bg) ? v.bg : '', keep: !!v.keep };
  }
  if (!Object.keys(out.types).length) out.types = t.types;
  for (const k of Object.keys(s.iconTekst || {})) if (ICON_KEYS.includes(k)) out.iconTekst[k] = str(s.iconTekst[k], 120);
  return out;
}
/* Afbeeldingen die als data-URL binnenkomen opslaan in de tabel images */
async function storeImages(env, slug, s) {
  const refs = [[s.school, 'logo', 'logo'], [s.theme, 'decoTop', 'decoTop'], [s.theme, 'decoBot', 'decoBot'], [s.theme, 'bgImg', 'bgImg'], [s.theme, 'fgImg', 'fgImg']];
  for (const [obj, field, k] of refs) {
    const v = obj && obj[field];
    if (typeof v !== 'string' || !v.startsWith('data:')) continue;
    const m = v.match(/^data:(image\/(?:png|jpeg|webp|gif));base64,([A-Za-z0-9+/=]+)$/);
    if (!m) { obj[field] = ''; continue; }
    const bin = Uint8Array.from(atob(m[2]), c => c.charCodeAt(0));
    if (bin.length > 1800000) throw new Error('Afbeelding is te groot (max 1,8 MB)');
    const ver = Date.now();
    await env.DB.prepare('INSERT INTO images (slug, k, mime, data, v) VALUES (?,?,?,?,?) ON CONFLICT(slug, k) DO UPDATE SET mime=excluded.mime, data=excluded.data, v=excluded.v')
      .bind(slug, k, m[1], bin, ver).run();
    obj[field] = '/img/s/' + slug + '/' + k + '?v=' + ver;
  }
}

/* ---------- gegevens per school en schooljaar ---------- */
async function loadState(env, school, y) {
  const yrs = await env.DB.prepare('SELECT y FROM years WHERE slug = ? UNION SELECT DISTINCT y FROM events WHERE slug = ? ORDER BY 1').bind(school.slug, school.slug).all();
  const years = yrs.results.map(r => r.y);
  const cur = currentSchoolYear(school.settings.school.startMonth);
  if (!y) y = years.includes(cur) ? cur : (years.length ? years.filter(v => v <= cur).pop() || years[0] : cur);
  const yr = await env.DB.prepare('SELECT marks FROM years WHERE slug = ? AND y = ?').bind(school.slug, y).first();
  const ev = await env.DB.prepare('SELECT data FROM events WHERE slug = ? AND y = ? ORDER BY id').bind(school.slug, y).all();
  return {
    slug: school.slug, settings: school.settings, years, jaar: y,
    marks: cleanMarks(yr ? JSON.parse(yr.marks) : null), events: ev.results.map(r => JSON.parse(r.data))
  };
}

/* ---------- agenda (.ics) ---------- */
function icsEscape(s) { return String(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n'); }
function icsFold(line) {
  const out = []; let cur = '';
  for (const ch of line) { if (new TextEncoder().encode(cur + ch).length > 74) { out.push(cur); cur = ' ' + ch; } else cur += ch; }
  out.push(cur); return out.join('\r\n');
}
function ymd(ds) { return ds.replace(/-/g, ''); }
function nextDay(ds) { const d = new Date(ds + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + 1); return d.toISOString().slice(0, 10); }
async function icsFor(env, school, host) {
  const rows = await env.DB.prepare('SELECT data, updated FROM events WHERE slug = ? ORDER BY y, id').bind(school.slug).all();
  const st = school.settings, now = new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z';
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Jaaroverzicht-maker//NL', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
    'X-WR-CALNAME:' + icsEscape(st.school.naam + ' – ' + st.school.titel), 'X-WR-TIMEZONE:Europe/Amsterdam', 'REFRESH-INTERVAL;VALUE=DURATION:PT12H', 'X-PUBLISHED-TTL:PT12H'];
  for (const r of rows.results) {
    const e = JSON.parse(r.data);
    let title = e.title || st.iconTekst[e.icon] || '';
    if (!title) continue;
    if (e.icon && ICON_CHARS[e.icon]) title = ICON_CHARS[e.icon] + ' ' + title;
    const end = e.end && e.end > e.start ? e.end : e.start;
    lines.push('BEGIN:VEVENT', 'UID:' + school.slug + '-' + e.id + '@' + host, 'DTSTAMP:' + now,
      'DTSTART;VALUE=DATE:' + ymd(e.start), 'DTEND;VALUE=DATE:' + ymd(nextDay(end)),
      'SUMMARY:' + icsEscape(title), 'TRANSP:TRANSPARENT', 'END:VEVENT');
  }
  lines.push('END:VCALENDAR');
  return lines.map(icsFold).join('\r\n') + '\r\n';
}

/* ---------- HTML-bestanden uit /public ---------- */
async function asset(env, req, path, status = 200) {
  const url = new URL(req.url); url.pathname = path; url.search = '';
  const r = await env.ASSETS.fetch(new Request(url.toString(), { method: 'GET' }));
  if (status === 200) return r;
  return new Response(r.body, { status, headers: r.headers });
}
const SEC_HEADERS = {
  'x-content-type-options': 'nosniff',
  'referrer-policy': 'same-origin'
};
function withHeaders(resp, extra) {
  const h = new Headers(resp.headers);
  for (const [k, v] of Object.entries({ ...SEC_HEADERS, ...extra })) h.set(k, v);
  return new Response(resp.body, { status: resp.status, headers: h });
}

/* ---------- API ---------- */
async function api(req, env, parts, url) {
  const method = req.method;
  // --- beheer ---
  if (parts[1] === 'admin') {
    if (parts[2] === 'login' && method === 'POST') {
      const b = await req.json().catch(() => ({}));
      if (!env.ADMIN_PASSWORD) return fail('Er is nog geen beheerwachtwoord ingesteld (ADMIN_PASSWORD).', 500);
      if (!safeEqual(String(b.password || ''), env.ADMIN_PASSWORD)) {
        await new Promise(r => setTimeout(r, 800));
        return fail('Wachtwoord klopt niet', 401);
      }
      const exp = Date.now() + 30 * 864e5;
      const val = exp + '.' + (await hmac(env.ADMIN_PASSWORD, 'adm.' + exp));
      return json({ ok: true }, 200, { 'set-cookie': `jo_adm=${val}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${30 * 86400}` });
    }
    if (parts[2] === 'logout') return json({ ok: true }, 200, { 'set-cookie': 'jo_adm=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0' });
    if (!(await isAdmin(req, env))) return fail('Niet ingelogd', 401);
    if (parts[2] === 'me') return json({ ok: true });
    if (parts[2] === 'schools' && !parts[3]) {
      if (method === 'GET') {
        const r = await env.DB.prepare(`SELECT s.slug, s.naam, s.code, s.pw, s.updated, s.settings,
          (SELECT COUNT(*) FROM events e WHERE e.slug = s.slug) AS n,
          (SELECT MAX(updated) FROM events e WHERE e.slug = s.slug) AS last
          FROM schools s ORDER BY s.naam`).all();
        return json(r.results.map(x => ({ slug: x.slug, naam: x.naam, code: x.code, hasPw: !!x.pw, n: x.n, last: Math.max(x.last || 0, x.updated), logo: JSON.parse(x.settings).school.logo })));
      }
      if (method === 'POST') {
        const b = await req.json().catch(() => ({}));
        const naam = str(b.naam, 120).trim();
        const slug = str(b.slug, 40).trim().toLowerCase();
        if (!naam) return fail('Vul de naam van de school in');
        if (!/^[a-z0-9](?:[a-z0-9-]{0,38}[a-z0-9])?$/.test(slug) || slug.length < 2) return fail('Het webadres mag alleen kleine letters, cijfers en streepjes bevatten (minimaal 2 tekens)');
        if (RESERVED.has(slug)) return fail('Dit webadres is gereserveerd, kies een ander');
        if (await getSchool(env, slug)) return fail('Dit webadres bestaat al');
        let st = templateSettings(naam);
        const src = b.kopieVan ? await getSchool(env, str(b.kopieVan, 40)) : null;
        if (src) {
          st = JSON.parse(JSON.stringify(src.settings));
          st.school.naam = naam; st.school.slogan = '';
          // eigen kopie van geüploade afbeeldingen
          const imgs = await env.DB.prepare('SELECT k, mime, data, v FROM images WHERE slug = ?').bind(src.slug).all();
          for (const im of imgs.results) {
            await env.DB.prepare('INSERT OR REPLACE INTO images (slug, k, mime, data, v) VALUES (?,?,?,?,?)').bind(slug, im.k, im.mime, im.data, im.v).run();
          }
          const fix = v => typeof v === 'string' ? v.replace('/img/s/' + src.slug + '/', '/img/s/' + slug + '/') : v;
          st.school.logo = b.logoMee ? fix(st.school.logo) : '';
          st.theme.decoTop = fix(st.theme.decoTop); st.theme.decoBot = fix(st.theme.decoBot); st.theme.bgImg = fix(st.theme.bgImg || ''); st.theme.fgImg = fix(st.theme.fgImg || '');
        }
        const now = Date.now();
        await env.DB.prepare('INSERT INTO schools (slug, naam, code, settings, created, updated) VALUES (?,?,?,?,?,?)')
          .bind(slug, naam, newCode(), JSON.stringify(st), now, now).run();
        return json({ ok: true, slug });
      }
    }
    if (parts[2] === 'schools' && parts[3]) {
      const school = await getSchool(env, parts[3]);
      if (!school) return fail('School niet gevonden', 404);
      if (parts[4] === 'pw' && method === 'POST') {
        const b = await req.json().catch(() => ({}));
        const pw = typeof b.password === 'string' ? b.password.trim() : '';
        if (pw && pw.length < 6) return fail('Kies een wachtwoord van minimaal 6 tekens');
        if (pw.length > 100) return fail('Wachtwoord is te lang');
        await env.DB.prepare('UPDATE schools SET pw = ?, updated = ? WHERE slug = ?').bind(pw ? await hashPw(pw) : null, Date.now(), school.slug).run();
        return json({ ok: true, hasPw: !!pw });
      }
      if (parts[4] === 'code' && method === 'POST') {
        const code = newCode();
        await env.DB.prepare('UPDATE schools SET code = ?, updated = ? WHERE slug = ?').bind(code, Date.now(), school.slug).run();
        return json({ ok: true, code });
      }
      if (!parts[4] && method === 'DELETE') {
        await env.DB.batch([
          env.DB.prepare('DELETE FROM events WHERE slug = ?').bind(school.slug),
          env.DB.prepare('DELETE FROM years WHERE slug = ?').bind(school.slug),
          env.DB.prepare('DELETE FROM images WHERE slug = ?').bind(school.slug),
          env.DB.prepare('DELETE FROM schools WHERE slug = ?').bind(school.slug)
        ]);
        return json({ ok: true });
      }
    }
    return fail('Onbekende opdracht', 404);
  }

  // --- openbaar: ouderpagina ---
  if (parts[1] === 'o' && parts[2] && method === 'GET') {
    const school = await getSchool(env, parts[2]);
    if (!school) return fail('School niet gevonden', 404);
    const y = parseInt(url.searchParams.get('jaar'), 10) || 0;
    const st = await loadState(env, school, y);
    return json(st, 200, { 'cache-control': 'public, max-age=30' });
  }

  // --- invullen (code of beheer nodig) ---
  if (parts[1] === 's' && parts[2]) {
    const school = await getSchool(env, parts[2]);
    if (!school) return fail('School niet gevonden', 404);
    if (parts[3] === 'login' && method === 'POST') {
      if (!school.pw) return fail('Voor deze school is geen wachtwoord nodig');
      if (!env.ADMIN_PASSWORD) return fail('Inloggen is nog niet ingesteld (ADMIN_PASSWORD ontbreekt).', 500);
      const b = await req.json().catch(() => ({}));
      if (!(await checkPw(String(b.password || ''), school.pw))) {
        await new Promise(r => setTimeout(r, 900));
        return fail('Wachtwoord klopt niet', 401);
      }
      const exp = Date.now() + 30 * 864e5;
      const val = exp + '.' + (await hmac(env.ADMIN_PASSWORD + '|' + school.pw, 's.' + school.slug + '.' + exp));
      return json({ ok: true }, 200, { 'set-cookie': `${sessName(school.slug)}=${val}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${30 * 86400}` });
    }
    if (parts[3] === 'logout' && method === 'POST') {
      return json({ ok: true }, 200, { 'set-cookie': `${sessName(school.slug)}=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0` });
    }
    if (!(await canEdit(req, env, school))) {
      if (school.pw) return json({ error: 'Log in met het wachtwoord van de school', login: true, naam: school.naam }, 401);
      return fail('Deze invul-link klopt niet (meer). Vraag de beheerder om de nieuwe link.', 403);
    }
    if (!parts[3] && method === 'GET') {
      const y = parseInt(url.searchParams.get('jaar'), 10) || 0;
      // eerder gebruikte activiteiten (alle schooljaren) voor de keuzelijst
      const tr = await env.DB.prepare("SELECT DISTINCT json_extract(data,'$.title') AS t, json_extract(data,'$.type') AS ty, json_extract(data,'$.icon') AS ic FROM events WHERE slug = ? LIMIT 600").bind(school.slug).all();
      const titels = tr.results.filter(r => r.t || r.ic).map(r => ({ title: r.t || '', type: r.ty || 'activiteit', icon: r.ic || '' }));
      return json(Object.assign(await loadState(env, school, y), { beveiligd: !!school.pw, titels }));
    }
    if (parts[3] === 'settings' && method === 'PUT') {
      const b = await req.json().catch(() => null);
      if (!b) return fail('Ongeldige gegevens');
      try { await storeImages(env, school.slug, b); } catch (e) { return fail(e.message, 413); }
      const st = cleanSettings(b, school.slug, school.settings);
      // niet meer gebruikte eigen afbeeldingen opruimen
      const used = [st.school.logo, st.theme.decoTop, st.theme.decoBot, st.theme.bgImg, st.theme.fgImg].join(' ');
      for (const k of IMG_KEYS) if (!used.includes('/img/s/' + school.slug + '/' + k + '?')) await env.DB.prepare('DELETE FROM images WHERE slug = ? AND k = ?').bind(school.slug, k).run();
      await env.DB.prepare('UPDATE schools SET settings = ?, naam = ?, updated = ? WHERE slug = ?').bind(JSON.stringify(st), st.school.naam, Date.now(), school.slug).run();
      return json({ ok: true, settings: st });
    }
    if (parts[3] === 'jaar' && parts[4] && parts[5] === 'sync' && method === 'POST') {
      const y = parseInt(parts[4], 10);
      if (!(y >= 2000 && y <= 2100)) return fail('Ongeldig schooljaar');
      const b = await req.json().catch(() => null);
      if (!b) return fail('Ongeldige gegevens');
      const now = Date.now(), stmts = [];
      stmts.push(env.DB.prepare('INSERT INTO years (slug, y, marks, updated) VALUES (?,?,?,?) ON CONFLICT(slug, y) DO ' + (b.marks ? 'UPDATE SET marks = excluded.marks, updated = excluded.updated' : 'NOTHING'))
        .bind(school.slug, y, JSON.stringify(cleanMarks(b.marks)), now));
      const ups = Array.isArray(b.upsert) ? b.upsert.slice(0, 2000) : [];
      for (const raw of ups) {
        const e = cleanEvent(raw); if (!e) continue;
        stmts.push(env.DB.prepare('INSERT INTO events (slug, id, y, data, updated) VALUES (?,?,?,?,?) ON CONFLICT(slug, id) DO UPDATE SET y = excluded.y, data = excluded.data, updated = excluded.updated')
          .bind(school.slug, e.id, y, JSON.stringify(e), now));
      }
      const dels = Array.isArray(b.delete) ? b.delete.slice(0, 2000) : [];
      for (const id of dels) if (typeof id === 'string') stmts.push(env.DB.prepare('DELETE FROM events WHERE slug = ? AND id = ? AND y = ?').bind(school.slug, id, y));
      for (let i = 0; i < stmts.length; i += 90) await env.DB.batch(stmts.slice(i, i + 90));
      return json({ ok: true });
    }
    return fail('Onbekende opdracht', 404);
  }
  return fail('Onbekende opdracht', 404);
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    const path = decodeURIComponent(url.pathname);
    const parts = path.split('/'); // ['', 'api', ...]
    try {
      if (parts[1] === 'api') {
        await ensureSchema(env);
        // schrijfacties alleen vanaf de eigen site
        if (req.method !== 'GET') {
          const o = req.headers.get('origin');
          if (o && o !== url.origin) return fail('Niet toegestaan', 403);
        }
        return withHeaders(await api(req, env, parts.slice(1), url), {});
      }
      if (parts[1] === 'img' && parts[2] === 's' && parts[3] && parts[4]) {
        await ensureSchema(env);
        const r = await env.DB.prepare('SELECT mime, data FROM images WHERE slug = ? AND k = ?').bind(parts[3], parts[4]).first();
        if (!r) return new Response('Niet gevonden', { status: 404 });
        return new Response(new Uint8Array(r.data), { headers: { 'content-type': r.mime, 'cache-control': 'public, max-age=31536000, immutable', ...SEC_HEADERS } });
      }
      if (path === '/' || path === '/index.html') return withHeaders(await asset(env, req, '/index.html'), { 'cache-control': 'no-cache' });
      if (path === '/beheer' || path === '/beheer/') return withHeaders(await asset(env, req, '/beheer.html'), { 'cache-control': 'no-store', 'x-robots-tag': 'noindex' });
      if (parts[1] === 'invullen' && parts[2]) return withHeaders(await asset(env, req, '/invullen.html'), { 'cache-control': 'no-store', 'x-robots-tag': 'noindex' });
      if (parts.length === 3 && parts[1] && parts[2] === 'agenda.ics') {
        await ensureSchema(env);
        const school = await getSchool(env, parts[1]);
        if (!school) return new Response('Niet gevonden', { status: 404 });
        return new Response(await icsFor(env, school, url.hostname), {
          headers: { 'content-type': 'text/calendar; charset=utf-8', 'content-disposition': 'inline; filename="' + school.slug + '.ics"', 'cache-control': 'public, max-age=900' }
        });
      }
      // statische bestanden (js, img)
      if (parts[1] === 'js' || parts[1] === 'img' || path === '/favicon.ico' || path === '/robots.txt') {
        const r = await env.ASSETS.fetch(req);
        return withHeaders(r, { 'cache-control': parts[1] === 'img' ? 'public, max-age=86400' : 'no-cache' });
      }
      // /<school> = ouderpagina
      if (parts.length <= 3 && parts[1] && /^[a-z0-9-]+$/.test(parts[1]) && !parts[2]) {
        return withHeaders(await asset(env, req, '/ouders.html'), { 'cache-control': 'no-cache' });
      }
      return new Response('Niet gevonden', { status: 404 });
    } catch (e) {
      console.error(e);
      return fail('Er ging iets mis op de server', 500);
    }
  }
};
