/* The 12 Days of Us — app
   Everything you'd want to change lives in js/content.js. */
(() => {
'use strict';

const C = window.CONTENT;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const WORDS = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
const pick = a => a[Math.floor(Math.random() * a.length)];

/* ---------------- icons (hand-drawn line set) ---------------- */
const P = {
  heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5C10 3 12 8 12 8s2-5 4.5-5a2.5 2.5 0 0 1 0 5"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  left: '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
  right: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
  camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>',
  gem: '<path d="M6 3h12l4 6-10 13L2 9Z"/><path d="M11 3 8 9l4 13 4-13-3-6"/><path d="M2 9h20"/>',
  disc: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="2.5"/><path d="M6.5 12a5.5 5.5 0 0 1 5.5-5.5"/>',
  film: '<path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3Z"/><path d="m6.2 5.3 3.1 3.9"/><path d="m12.4 3.4 3.1 4"/><path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>',
  notes: '<path d="M16 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8Z"/><path d="M15 3v4a2 2 0 0 0 2 2h4"/><path d="M8 13h6M8 17h4"/>',
  flower: '<path d="M12 14v8"/><path d="M12 14c-3.3 0-5-2.5-5-6V4l2.5 2L12 3l2.5 3L17 4v4c0 3.5-1.7 6-5 6z"/><path d="M12 20c-1.6-2-4-2.6-6-2 1 2.2 3.6 3.2 6 2zM12 20c1.6-2 4-2.6 6-2-1 2.2-3.6 3.2-6 2z"/>',
  quiz: '<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
  droplet: '<path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/>',
  compass: '<circle cx="12" cy="12" r="10"/><path d="m16.2 7.8-2.1 6.3-6.3 2.1 2.1-6.3z"/>',
  candy: '<path d="M8 21V8a4 4 0 0 1 8 0v1.5"/><path d="m8 12 3-1.6M8 16.5l3-1.6M8.6 5.4l2.4 1.9M13.6 4.3 13 7.2"/>',
  star: '<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>',
  snow: '<path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7"/><path d="m9 3.5 3 2 3-2M9 20.5l3-2 3 2M3.6 10.6l3-.3-1.2-2.8M18.6 16.5l-1.2-2.8 3-.3M3.6 13.4l3 .3-1.2 2.8M18.6 7.5l-1.2 2.8 3 .3"/>',
  music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
  play: '<path d="M7 4.5v15l12-7.5z"/>',
  pause: '<rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/>',
  prev: '<path d="M19 20 9 12l10-8z"/><path d="M5 19V5"/>',
  next: '<path d="m5 4 10 8-10 8z"/><path d="M19 5v14"/>',
  ext: '<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
  plus: '<path d="M5 12h14M12 5v14"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  scissors: '<circle cx="6" cy="6" r="3"/><path d="M8.1 8.1 12 12"/><path d="M20 4 8.1 15.9"/><circle cx="6" cy="18" r="3"/><path d="M14.8 14.8 20 20"/>',
  hand: '<path d="M9 11V5a2 2 0 0 1 4 0v5"/><path d="M13 9.5a2 2 0 0 1 4 0v1.5"/><path d="M17 10.5a2 2 0 0 1 4 0V15a7 7 0 0 1-7 7h-1.2a7 7 0 0 1-5.6-2.8L4.4 15.6a2 2 0 0 1 3.2-2.4L9 15"/>',
  again: '<path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/><path d="M3 21v-5h5"/>'
};
const icon = (n, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true">${P[n] || ''}</svg>`;

/* ---------------- saved progress ---------------- */
const KEY = 'twelve-days-of-us:v1';
let S = {};
try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { S = {}; }
S.opened ||= {}; S.env ||= {}; S.reasons ||= []; S.movie ||= {}; S.movie.snacks ||= {};
S.coupons ||= {}; S.bucket ||= {}; S.bucket.done ||= {}; S.bucket.custom ||= []; S.quiz ||= {};
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

/* ---------------- dates (her phone's local date) ---------------- */
const PKEY = 'twelve-days-of-us:preview';
function readPreview() {
  try {
    const q = new URLSearchParams(location.search).get('preview');
    if (q) {
      if (q === 'off') { sessionStorage.removeItem(PKEY); return 0; }
      const m = q.match(/(\d{1,2})$/); if (m) { sessionStorage.setItem(PKEY, m[1]); return +m[1]; }
    }
  } catch (e) {}
  try { return +(sessionStorage.getItem(PKEY) || 0); } catch (e) { return 0; }
}
let PREVIEW = readPreview();
function now() {
  const d = new Date();
  return PREVIEW ? new Date(C.year, 11, PREVIEW, d.getHours(), d.getMinutes(), d.getSeconds()) : d;
}
const pd = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const sod = d => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const isOpen = s => sod(now()) >= pd(s);
const isToday = s => sod(now()).getTime() === pd(s).getTime();
const daysUntil = s => Math.round((pd(s) - sod(now())) / 864e5);
const shortDate = s => pd(s).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
const longDate = s => pd(s).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
const fullDate = s => pd(s).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

/* ---------------- toast ---------------- */
let tT;
function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(tT); tT = setTimeout(() => t.classList.remove('show'), 3400);
}
function lockedMsg(s) {
  const L = C.lockedLines; S.lockI = ((S.lockI ?? -1) + 1) % L.length; save();
  const n = daysUntil(s);
  return L[S.lockI]
    .replace('{n} more sleeps', n === 1 ? 'One more sleep' : n + ' more sleeps')
    .replace('{date}', n === 1 ? 'tomorrow' : shortDate(s))
    .replace('on tomorrow', 'tomorrow');
}

/* =====================================================================
   SNOW — layered depth, real crystal shapes, reacts to touch and wind
   ===================================================================== */
const Snow = (() => {
  const cv = $('#snow'), ctx = cv.getContext('2d');
  let W = 0, H = 0, dpr = 1, flakes = [], mode = 1, t = 0, last = 0, gust = 0, raf = 0;
  const ptr = { x: -999, y: -999, vx: 0, vy: 0, at: 0 };
  let soft = [], cryst = [], bokeh = [];

  const mk = s => { const c = document.createElement('canvas'); c.width = c.height = Math.ceil(s * dpr); const g = c.getContext('2d'); g.scale(dpr, dpr); return [c, g]; };
  function softSprite(r, core) {
    const s = r * 2 + 2, [c, g] = mk(s);
    const gr = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, r);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(core, 'rgba(250,247,255,.8)'); gr.addColorStop(1, 'rgba(250,247,255,0)');
    g.fillStyle = gr; g.beginPath(); g.arc(s / 2, s / 2, r, 0, 7); g.fill();
    return { c, s };
  }
  function crystalSprite(r) {
    const s = r * 2 + 6, [c, g] = mk(s);
    g.translate(s / 2, s / 2); g.strokeStyle = 'rgba(255,255,255,.95)'; g.lineCap = 'round';
    g.lineWidth = Math.max(.75, r / 9); g.shadowColor = 'rgba(255,255,255,.9)'; g.shadowBlur = 1.5;
    for (let i = 0; i < 6; i++) {
      g.save(); g.rotate(i * Math.PI / 3); g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -r);
      [[.38, .34], [.66, .24], [.86, .12]].forEach(([k, l]) => { const y = -r * k; g.moveTo(0, y); g.lineTo(-r * l, y - r * l); g.moveTo(0, y); g.lineTo(r * l, y - r * l); });
      g.stroke(); g.restore();
    }
    g.beginPath(); g.arc(0, 0, r * .14, 0, 7); g.fillStyle = '#fff'; g.fill();
    return { c, s };
  }
  function sprites() {
    soft = [1.1, 1.5, 2, 2.6, 3.3, 4.2].map(r => softSprite(r, .4));
    cryst = [4.5, 5.5, 7, 8.5].map(crystalSprite);
    bokeh = [9, 13, 17].map(r => softSprite(r, .7));
  }
  function spawn(f, top) {
    const z = Math.random();
    const kind = z > .95 ? 'bokeh' : (z > .84 && Math.random() < .3) ? 'crystal' : 'soft';
    f.kind = kind;
    if (kind === 'bokeh') { f.z = 1.5 + Math.random() * .5; f.spr = pick(bokeh); f.a = .13; }
    else if (kind === 'crystal') { f.z = .75 + z * .35; f.spr = pick(cryst); f.a = .55 + Math.random() * .3; }
    else { f.z = .22 + z * .85; f.spr = soft[Math.min(soft.length - 1, Math.floor(z * z * soft.length * 1.15))]; f.a = .3 + z * .65; }
    f.x = Math.random() * W; f.y = top ? -20 - Math.random() * 80 : Math.random() * H;
    f.fall = (.3 + f.z * .85) * (kind === 'crystal' ? .75 : 1);
    f.vx = 0; f.vy = f.fall;
    f.ph = Math.random() * 6.28; f.sw = .5 + Math.random() * 1.1; f.amp = .2 + Math.random() * .55;
    f.rot = Math.random() * 6.28; f.spin = (Math.random() - .5) * 1.4; f.tb = Math.random() * 6.28; f.tbs = .6 + Math.random() * 1.6;
    return f;
  }
  const target = () => mode ? Math.round(Math.min(260, W * H / 3800) * (mode === 2 ? 1.9 : 1) * (RM ? .4 : 1)) : 0;
  function fit() {
    const want = target();
    while (flakes.filter(f => !f.temp).length < want) flakes.push(spawn({}, false));
    let extra = flakes.filter(f => !f.temp).length - want;
    for (let i = flakes.length - 1; i >= 0 && extra > 0; i--) if (!flakes[i].temp) { flakes.splice(i, 1); extra--; }
  }
  function resize() {
    const nd = Math.min(2, window.devicePixelRatio || 1);
    W = innerWidth; H = innerHeight;
    cv.width = Math.round(W * nd); cv.height = Math.round(H * nd);
    if (nd !== dpr || !soft.length) { dpr = nd; sprites(); }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    fit();
  }
  function frame(ts) {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(.05, (ts - (last || ts)) / 1000); last = ts; t += dt;
    const k = dt * 60, storm = mode === 2;
    gust *= Math.pow(.965, k);
    const wind = Math.sin(t * .13) * .35 + Math.sin(t * .051 + 1.3) * .45 + (storm ? 1.3 : 0) + gust;
    const pAct = performance.now() - ptr.at < 260;
    ctx.clearRect(0, 0, W, H);
    for (let i = flakes.length - 1; i >= 0; i--) {
      const f = flakes[i];
      const tx = wind * f.z * 1.3 + Math.sin(t * f.sw + f.ph) * f.amp * f.z;
      f.vx += (tx - f.vx) * .035 * k;
      f.vy += (f.fall * (storm ? 1.6 : 1) - f.vy) * .04 * k;
      if (pAct) {
        const dx = f.x - ptr.x, dy = f.y - ptr.y, d2 = dx * dx + dy * dy, R = 120;
        if (d2 < R * R) {
          const d = Math.sqrt(d2) || 1, fo = (1 - d / R) * Math.min(1, f.z);
          f.vx += (ptr.vx * .05 + dx / d * .9) * fo * k;
          f.vy += (ptr.vy * .04 + dy / d * .45) * fo * k;
        }
      }
      f.x += f.vx * k; f.y += f.vy * k; f.rot += f.spin * dt; f.tb += f.tbs * dt;
      if (f.y > H + 30 || f.y < -160) { if (f.temp) { flakes.splice(i, 1); continue; } spawn(f, true); }
      if (f.x > W + 30) f.x = -24; else if (f.x < -30) f.x = W + 24;
      const sp = f.spr, s = sp.s;
      ctx.globalAlpha = f.a;
      if (f.kind === 'crystal') {
        ctx.save(); ctx.translate(f.x, f.y); ctx.rotate(f.rot); ctx.scale(1, .5 + .5 * Math.abs(Math.cos(f.tb)));
        ctx.drawImage(sp.c, -s / 2, -s / 2, s, s); ctx.restore();
      } else ctx.drawImage(sp.c, f.x - s / 2, f.y - s / 2, s, s);
    }
    ctx.globalAlpha = 1;
    if (!flakes.length) { cancelAnimationFrame(raf); raf = 0; }
  }
  const start = () => { if (!raf && !document.hidden && flakes.length) { last = 0; raf = requestAnimationFrame(frame); } };
  const stop = () => { cancelAnimationFrame(raf); raf = 0; };
  function move(x, y) {
    const n = performance.now(), dtp = Math.max(8, n - ptr.at);
    if (n - ptr.at < 120) { ptr.vx = (x - ptr.x) / dtp * 16; ptr.vy = (y - ptr.y) / dtp * 16; } else { ptr.vx = ptr.vy = 0; }
    ptr.x = x; ptr.y = y; ptr.at = n;
    if (Math.abs(ptr.vx) > 16) gust = Math.max(-4.5, Math.min(4.5, gust + ptr.vx * .014));
  }
  function nudge(dy) { for (const f of flakes) f.y -= dy * f.z * .16; }
  addEventListener('pointermove', e => move(e.clientX, e.clientY), { passive: true });
  addEventListener('touchmove', e => { const p = e.touches[0]; if (p) move(p.clientX, p.clientY); }, { passive: true });
  let lastY = scrollY;
  addEventListener('scroll', () => { nudge(scrollY - lastY); lastY = scrollY; }, { passive: true });
  addEventListener('resize', resize);
  document.addEventListener('visibilitychange', () => document.hidden ? stop() : start());

  return {
    init(m) { mode = m; resize(); start(); },
    setMode(m) { mode = m; fit(); if (!m) { flakes = flakes.filter(f => f.temp); } start(); },
    burst(n = 60, dir) {
      if (RM) return;
      gust += dir ?? (Math.random() - .5) * 3;
      for (let i = 0; i < n; i++) { const f = spawn({}, true); f.temp = true; f.y = -10 - Math.random() * H * .5; f.fall *= 1.25; flakes.push(f); }
      start();
    },
    nudge
  };
})();

/* ---------------- press-and-hold helper ---------------- */
function hold(el, ms, done, onShort) {
  let st = 0, p = 0, raf = 0, active = false, fin = false;
  const set = v => { p = v; el.style.setProperty('--p', v.toFixed(3)); };
  function tick(ts) {
    const dt = st ? ts - st : 0; st = ts;
    if (active) {
      set(Math.min(1, p + dt / ms));
      if (p >= 1) { fin = true; active = false; raf = 0; el.classList.remove('holding'); done(); return; }
    } else {
      set(Math.max(0, p - dt / (ms * .45)));
      if (p <= 0) { raf = 0; return; }
    }
    raf = requestAnimationFrame(tick);
  }
  const down = e => {
    if (fin || active) return;
    if (e.type === 'pointerdown' && e.button > 0) return;
    active = true; el.classList.add('holding'); st = 0;
    if (!raf) raf = requestAnimationFrame(tick);
    try { if (e.pointerId != null) el.setPointerCapture(e.pointerId); } catch (_) {}
    try { navigator.vibrate && navigator.vibrate(8); } catch (_) {}
  };
  const up = () => {
    if (!active || fin) return;
    active = false; el.classList.remove('holding');
    if (p < .8 && onShort) onShort();
    st = 0; if (!raf) raf = requestAnimationFrame(tick);
  };
  el.addEventListener('pointerdown', down);
  el.addEventListener('pointerup', up);
  el.addEventListener('pointercancel', up);
  el.addEventListener('lostpointercapture', up);
  el.addEventListener('keydown', e => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); down(e); } });
  el.addEventListener('keyup', e => { if (e.key === ' ' || e.key === 'Enter') up(); });
  el.addEventListener('contextmenu', e => e.preventDefault());
  el.addEventListener('click', e => e.preventDefault());
}

/* ---------------- celebration ---------------- */
function celebrate(el) {
  Snow.burst(110);
  if (RM) return;
  const r = (el || document.body).getBoundingClientRect();
  const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
  for (let i = 0; i < 18; i++) {
    const s = document.createElement('span'); s.className = 'spark';
    const a = Math.random() * 6.28, d = 90 + Math.random() * 160;
    s.style.cssText = `left:${cx - 7}px;top:${cy - 7}px;--x:${Math.cos(a) * d}px;--y:${Math.sin(a) * d - 40}px;animation-delay:${Math.random() * .2}s;color:${pick(['#F3CF94', '#E9D5FF', '#FAF7FF', '#A78BFA'])}`;
    s.innerHTML = `<svg viewBox="-8 -8 16 16"><path d="${SPARK}"/></svg>`;
    document.body.appendChild(s); setTimeout(() => s.remove(), 1900);
  }
}

/* =====================================================================
   ILLUSTRATIONS
   ===================================================================== */
const SPARK = 'M0 -8C1 -2 2 -1 8 0C2 1 1 2 0 8C-1 2 -2 1 -8 0C-2 -1 -1 -2 0 -8Z';
const BOW = `<svg viewBox="0 0 40 34" aria-hidden="true"><path d="M20 16C12 3 2 5 5 13c2 5 9 4 15 3Z" fill="currentColor"/><path d="M20 16C28 3 38 5 35 13c-2 5-9 4-15 3Z" fill="currentColor"/><path d="M19 17 12 31l4-1 4-11ZM21 17l7 14-4-1-4-11Z" fill="currentColor" opacity=".85"/><circle cx="20" cy="16" r="4" fill="currentColor"/><circle cx="20" cy="16" r="4" fill="#000" opacity=".12"/></svg>`;

function giftSVG(tag = '') {
  const tw = (x, y, s, d) => `<path class="tw" style="animation-delay:${d}s" transform="translate(${x} ${y}) scale(${s})" d="${SPARK}" fill="#E9D5FF"/>`;
  return `<svg class="giftsvg" viewBox="0 0 300 300" aria-hidden="true">
    <ellipse cx="150" cy="284" rx="112" ry="9" fill="#0B0714" opacity=".7"/>
    <rect x="62" y="142" width="176" height="140" rx="6" fill="#A78BFA"/>
    <rect x="62" y="142" width="176" height="13" fill="#8B6CE8"/>
    <rect x="138" y="142" width="24" height="140" fill="#E9D5FF"/>
    <rect x="138" y="142" width="24" height="13" fill="#CDB8F5"/>
    ${tag ? `<path d="M232 150C248 158 252 170 254 184" stroke="#E9D5FF" stroke-width="1.5" fill="none"/><g transform="rotate(10 262 200)"><path d="M246 182H294V218H246L236 200Z" fill="#F6EFE4"/><circle cx="246" cy="200" r="3" fill="#2B1E42"/><text x="271" y="207" text-anchor="middle" font-family="Caveat, cursive" font-size="20" font-weight="600" fill="#2F2650">${esc(tag)}</text></g>` : ''}
    <g class="lid">
      <rect x="50" y="106" width="200" height="42" rx="6" fill="#B9A2FB"/>
      <rect x="136" y="106" width="28" height="42" fill="#F3E8FF"/>
      <path d="M150 106C128 70 92 72 102 94C108 106 132 106 150 106Z" fill="#E9D5FF"/>
      <path d="M150 106C172 70 208 72 198 94C192 106 168 106 150 106Z" fill="#E9D5FF"/>
      <path d="M150 105C136 86 116 84 116 95C118 102 136 104 150 105Z" fill="#CDB8F5"/>
      <path d="M150 105C164 86 184 84 184 95C182 102 164 104 150 105Z" fill="#CDB8F5"/>
      <rect x="140" y="95" width="20" height="18" rx="6" fill="#F3E8FF"/>
    </g>
    ${tw(36, 70, 1, 0)}${tw(266, 86, .7, .9)}${tw(26, 206, .6, 1.7)}${tw(280, 262, .5, 2.3)}
  </svg>`;
}

function treeSVG() {
  const pos = [[130, 80], [112, 110], [150, 113], [96, 152], [132, 146], [166, 160], [114, 184], [84, 224], [122, 214], [160, 228], [104, 254], [178, 252]];
  const cols = ['#E9D5FF', '#A78BFA', '#FAF7FF', '#F3CF94'];
  const lights = [[118, 70], [142, 92], [100, 128], [160, 126], [86, 180], [124, 170], [176, 186], [70, 240], [110, 238], [150, 246], [194, 242], [132, 262], [146, 196], [62, 258]];
  const tufts = (x1, x2, y) => { let d = `M${x1} ${y}`; for (let x = x1; x < x2 - 1; x += 16) d += ` q8 -6 ${Math.min(16, x2 - x)} 0`; return `<path d="${d}Z" fill="#E7DFF4"/>`; };
  const star = Array.from({ length: 10 }, (_, i) => { const a = (-90 + i * 36) * Math.PI / 180, r = i % 2 ? 6 : 14; return `${(130 + Math.cos(a) * r).toFixed(1)},${(30 + Math.sin(a) * r).toFixed(1)}`; }).join(' ');
  const lit = isOpen(C.days[11].date);
  const orns = pos.map(([x, y], i) => {
    const on = isOpen(C.days[i].date), op = S.opened['day-' + (i + 1)];
    return `<g class="orn ${on ? 'on' : ''} ${on && !op ? 'new' : ''}" data-orn="${i + 1}" style="transition-delay:${i * 60}ms" ${on ? `role="button" tabindex="0" aria-label="Ornament ${i + 1}: open day ${i + 1}"` : 'aria-hidden="true"'}>
      <line x1="${x}" y1="${y - 13}" x2="${x}" y2="${y - 9}" stroke="#B8A9CC"/>
      <circle cx="${x}" cy="${y}" r="7.5" fill="${cols[i % 4]}"/>
      <rect x="${x - 2.5}" y="${y - 10}" width="5" height="3" rx="1" fill="#B8A9CC"/>
      <circle cx="${x - 2.4}" cy="${y - 2.4}" r="1.8" fill="#fff" opacity=".6"/></g>`;
  }).join('');
  const n = C.days.filter(d => isOpen(d.date)).length;
  return `<svg class="tree" viewBox="0 0 260 320" role="img" aria-label="A Christmas tree with ${n} of 12 ornaments">
    <ellipse cx="130" cy="298" rx="104" ry="10" fill="#0B0714" opacity=".7"/>
    <rect x="119" y="264" width="22" height="32" rx="3" fill="#4A3352"/>
    <polygon points="130,138 218,272 42,272" fill="#2E1F4A"/>${tufts(42, 218, 272)}
    <polygon points="130,80 194,194 66,194" fill="#3A2860"/>${tufts(66, 194, 194)}
    <polygon points="130,36 172,120 88,120" fill="#463172"/>${tufts(88, 172, 120)}
    ${lights.map(([x, y], i) => `<circle class="light" cx="${x}" cy="${y}" r="2.2" fill="#F3CF94" style="animation-delay:-${(i * .37) % 2.8}s"/>`).join('')}
    ${orns}
    <polygon class="star ${lit ? 'lit' : ''}" points="${star}" fill="none" stroke="#D8C7FF" stroke-width="1.5" stroke-linejoin="round"/>
    <rect x="52" y="276" width="40" height="22" rx="2" fill="#A78BFA"/><rect x="69" y="276" width="6" height="22" fill="#E9D5FF"/>
    <rect x="168" y="270" width="44" height="28" rx="2" fill="#6B46C1"/><rect x="187" y="270" width="6" height="28" fill="#D8C7FF"/><rect x="168" y="281" width="44" height="5" fill="#D8C7FF"/>
  </svg>`;
}

const VINYL = `<svg class="vinyl" viewBox="0 0 200 200" aria-hidden="true">
  <circle cx="100" cy="100" r="98" fill="#0E0A14"/>
  ${[90, 83, 76, 69, 62, 55, 48, 41].map(r => `<circle cx="100" cy="100" r="${r}" fill="none" stroke="#fff" stroke-opacity=".055"/>`).join('')}
  <path d="M100 100 172 32A99 99 0 0 1 193 66Z" fill="#fff" opacity=".05"/>
  <path d="M100 100 28 168A99 99 0 0 1 7 134Z" fill="#fff" opacity=".04"/>
  <circle cx="100" cy="100" r="31" fill="#A78BFA"/>
  <circle cx="100" cy="100" r="25" fill="none" stroke="#1B1230" stroke-opacity=".25"/>
  <text x="100" y="95" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-style="italic" font-size="11" fill="#1B1230">Side A</text>
  <text x="100" y="113" text-anchor="middle" font-family="Caveat, cursive" font-size="12" fill="#1B1230">for you</text>
  <circle cx="100" cy="100" r="3" fill="#0E0A14"/></svg>`;
const ARM = `<svg viewBox="0 0 40 200" aria-hidden="true"><circle cx="20" cy="16" r="13" fill="#3B2B55"/><circle cx="20" cy="16" r="5" fill="#D8C7FF"/><path d="M20 16V160l-6 14" stroke="#CDBCEB" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="6" y="168" width="16" height="24" rx="3" fill="#D8C7FF" transform="rotate(24 14 180)"/></svg>`;
const PENDANT = `<svg viewBox="0 0 200 170" aria-hidden="true">
  <path d="M18 6C36 92 78 118 100 120C122 118 164 92 182 6" stroke="#9C86C9" stroke-width="2.2" stroke-dasharray="0.1 4.2" stroke-linecap="round" fill="none"/>
  <circle cx="100" cy="123" r="4.5" fill="none" stroke="#9C86C9" stroke-width="2"/>
  <g transform="translate(100 146)">
    <path d="M0 -18 15 -4 0 22-15 -4Z" fill="#7C5BD0"/>
    <path d="M-15 -4H15M0 -18-6 -4 0 22 6 -4Z" stroke="#E9D5FF" stroke-opacity=".7" stroke-width=".9" fill="none"/>
    <path d="M0 -18 15 -4H6Z" fill="#E9D5FF" opacity=".35"/>
    <path class="gem-glint" transform="translate(7 -8) scale(.7)" d="${SPARK}" fill="#fff"/>
  </g></svg>`;

function jarSVG(remaining) {
  const sr = i => { const x = Math.sin(i * 12.9898 + 4.1) * 43758.5453; return x - Math.floor(x); };
  const count = Math.ceil(remaining / 3.4);
  const cols = ['#F6EFE4', '#E9D5FF', '#F1E4F2', '#D8C7FF', '#CDB8F5'];
  let notes = '';
  for (let k = 0; k < count; k++) {
    const x = 46 + sr(k) * 108, y = 234 - (k / 30) * 104 - sr(k + 50) * 12, r = (sr(k + 99) - .5) * 80;
    notes += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r.toFixed(1)})"><rect x="-13" y="-8" width="26" height="16" rx="2" fill="${cols[k % cols.length]}"/><path d="M-13 -1H13" stroke="#2F2650" stroke-opacity=".15"/></g>`;
  }
  return `<svg viewBox="0 0 200 262" aria-hidden="true">
    <ellipse cx="100" cy="254" rx="80" ry="7" fill="#0B0714" opacity=".7"/>
    <path d="M58 48C30 62 26 82 26 112V220c0 24 18 32 40 32h68c22 0 40-8 40-32V112c0-30-4-50-32-64Z" fill="#D8C7FF" fill-opacity=".07"/>
    ${notes}
    <path d="M58 48C30 62 26 82 26 112V220c0 24 18 32 40 32h68c22 0 40-8 40-32V112c0-30-4-50-32-64Z" fill="none" stroke="#D8C7FF" stroke-width="2.5"/>
    <path d="M42 104V214" stroke="#fff" stroke-opacity=".22" stroke-width="6" stroke-linecap="round"/>
    <path d="M52 96v6" stroke="#fff" stroke-opacity=".22" stroke-width="6" stroke-linecap="round"/>
    <rect x="58" y="36" width="84" height="14" rx="3" fill="none" stroke="#D8C7FF" stroke-width="2.5"/>
    <rect x="50" y="12" width="100" height="27" rx="5" fill="#A78BFA"/>
    ${[62, 74, 86, 98, 110, 122, 134].map(x => `<path d="M${x} 16v19" stroke="#1B1230" stroke-opacity=".18" stroke-width="2"/>`).join('')}
    <path d="M56 46c20 7 68 7 88 0" stroke="#F3CF94" stroke-width="2" fill="none"/>
    <g transform="rotate(-4 100 112)"><rect x="60" y="94" width="80" height="38" rx="2" fill="#F6EFE4"/><text x="100" y="120" text-anchor="middle" font-family="Caveat, cursive" font-size="22" font-weight="600" fill="#2F2650">Reasons</text></g>
  </svg>`;
}

function bouquetSVG() {
  const F = [[150, 92, '#A78BFA'], [102, 122, '#E9D5FF'], [198, 120, '#7C5BD0'], [72, 172, '#7C5BD0'], [228, 168, '#E9D5FF'], [124, 164, '#D8C7FF'], [178, 160, '#A78BFA']];
  const stems = F.map(([x, y]) => `<path d="M150 320Q${(150 + x) / 2} ${(y + 320) / 2 + 20} ${x} ${y}" stroke="#6E8C74" stroke-width="3" fill="none"/>`).join('');
  const leaves = [[96, 214, -40], [206, 210, 40], [132, 236, -20], [172, 232, 24], [60, 200, -60], [240, 196, 60]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="9" ry="22" fill="#5E7D66" transform="rotate(${r} ${x} ${y})"/>`).join('');
  const fl = F.map(([x, y, c], i) => `<g class="fl" data-f="${i}" transform="translate(${x} ${y})">
      <g class="bud"><ellipse rx="9" ry="14" fill="${c}"/><path d="M-9 4Q0 18 9 4L4 14H-4Z" fill="#5E7D66"/></g>
      <g class="petals">${[0, 60, 120, 180, 240, 300].map(a => `<ellipse cy="-15" rx="11" ry="17" fill="${c}" transform="rotate(${a})"/>`).join('')}
        ${[30, 90, 150, 210, 270, 330].map(a => `<ellipse cy="-10" rx="7" ry="11" fill="${c}" opacity=".7" transform="rotate(${a})" style="mix-blend-mode:multiply"/>`).join('')}
        <circle r="7" fill="#F3CF94"/><circle r="3" fill="#E0B470"/></g></g>`).join('');
  return `<svg class="bouquet" viewBox="0 0 300 380" aria-label="A bouquet of purple flowers" role="img">
    <path d="M58 196 242 196 204 366 96 366Z" fill="#CDBCEB"/>
    ${stems}${leaves}${fl}
    <path d="M80 236 220 236 178 374 122 374Z" fill="#EFE6F8"/>
    <path d="M80 236 150 262 220 236" stroke="#CDBCEB" stroke-width="2" fill="none"/>
    <rect x="118" y="300" width="64" height="12" fill="#A78BFA"/>
    <g transform="translate(130 288) scale(1)" color="#A78BFA">${BOW.replace('<svg', '<svg width="40" height="34"')}</g>
  </svg>`;
}

/* ---------------- shared bits ---------------- */
function img(src, alt) {
  if (!src) return phInner('');
  return `<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" decoding="async" data-src="${esc(src)}">`;
}
const phInner = src => `${icon('heart')}${PREVIEW && src ? `<span class="ph-file">${esc(src)}</span>` : ''}`;
function wireImages(root) {
  $$('.ph', root).forEach(ph => { if (!ph.querySelector('img')) ph.classList.add('empty'); });
  $$('.ph img', root).forEach(im => {
    const fail = () => { const ph = im.parentElement; if (!ph) return; ph.classList.add('empty'); ph.innerHTML = phInner(im.dataset.src); };
    if (im.complete && !im.naturalWidth && im.getAttribute('src')) fail(); else im.addEventListener('error', fail, { once: true });
  });
}
const polaroid = (p, cls = '') => `<figure class="polaroid ${cls}"><span class="tape"></span><div class="ph">${img(p.src, p.caption)}</div><figcaption>${esc(p.caption)}</figcaption></figure>`;
const emph = s => { const i = s.lastIndexOf('. '); return i < 0 ? esc(s) : `${esc(s.slice(0, i + 1))} <em>${esc(s.slice(i + 2))}</em>`; };

function letterHTML({ dateLine, greeting, paras = [], list, closing, signoff }, ruled = true) {
  let w = 0; const W = () => `style="--w:${w++}"`;
  return `<div class="paper letter ${ruled ? 'ruled' : ''}">${ruled ? '<span class="margin"></span>' : ''}<div class="write">
    ${dateLine ? `<p class="l-date" ${W()}>${esc(dateLine)}</p>` : ''}
    <p class="l-greet" ${W()}>${esc(greeting)}</p>
    ${paras.map(p => `<p ${W()}>${esc(p)}</p>`).join('')}
    ${list ? `<ol>${list.map(x => `<li ${W()}>${esc(x)}</li>`).join('')}</ol>` : ''}
    ${closing ? `<p ${W()}>${esc(closing)}</p>` : ''}
    <p class="l-sign" ${W()}>${esc(signoff)}<span>${esc(C.signature)}</span></p>
  </div></div>`;
}
function envelopeHTML(letter, key) {
  const done = S.env[key];
  return `<div class="env-stage" ${done ? 'hidden' : ''}>
      <button class="envelope" aria-label="Open the envelope"><span class="env-back"></span><span class="env-letter"></span><span class="env-front"></span><span class="env-flap"></span><span class="env-seal">${icon('heart')}</span></button>
      <p class="hint pulse">${icon('hand')} Tap the seal to open</p>
    </div><div class="letter-wrap" ${done ? '' : 'hidden'}>${letter}</div>`;
}
function mountEnvelope(root, key) {
  const env = $('.envelope', root); if (!env) return;
  env.addEventListener('click', () => {
    if (env.classList.contains('open')) return;
    env.classList.add('open'); S.env[key] = 1; save();
    setTimeout(() => env.classList.add('flap-back'), 330);
    setTimeout(() => env.classList.add('gone'), 1550);
    setTimeout(() => {
      const st = env.closest('.env-stage'); st.hidden = true;
      const lw = st.nextElementSibling; lw.hidden = false; lw.classList.add('pop');
      lw.scrollIntoView({ block: 'start', behavior: RM ? 'auto' : 'smooth' });
    }, 2050);
  });
}
const handHint = (txt, attr = '') => `<p class="hint pulse" ${attr}>${icon('hand')} ${esc(txt)}</p>`;

/* =====================================================================
   REVEALS — one design treatment per gift
   ===================================================================== */
const R = {};

/* ---- Anniversary ---- */
R.anniversary = {
  head: a => [`Chapter one`, a.revealTitle, a.revealIntro],
  html: a => `
    <div class="stage rise" style="--d:.3s">${envelopeHTML(letterHTML({ dateLine: a.letter.dateLine, greeting: a.letter.greeting, paras: a.letter.paragraphs, signoff: a.letter.signoff }), 'anniversary')}</div>
    <section class="rv-sec"><h2>Us, in one picture</h2>${polaroid(a.photo, 'big-polaroid')}</section>
    <section class="rv-sec"><h2>${esc(a.messageTitle)}</h2><div class="notecard"><span class="pin"></span><p>${esc(a.message)}</p></div></section>
    <section class="rv-sec"><h2>And one more thing</h2>
      <button class="giftbox-btn ${S.annGift ? 'open' : ''}" aria-label="Open your anniversary gift">${giftSVG('13.12')}</button>
      ${S.annGift ? '' : handHint('Tap the gift to open it', 'data-ghint')}
      <div class="gift-card" ${S.annGift ? '' : 'hidden'}><p class="gc-label">Your anniversary gift</p><h3>${esc(a.gift.title)}</h3><p>${esc(a.gift.description)}</p><p class="gc-hint">${esc(a.gift.hint)}</p></div>
    </section>`,
  mount(root) {
    mountEnvelope(root, 'anniversary');
    const b = $('.giftbox-btn', root);
    b.addEventListener('click', () => {
      if (b.classList.contains('open')) return;
      b.classList.add('open'); S.annGift = 1; save();
      $('[data-ghint]', root)?.remove();
      setTimeout(() => { const g = $('.gift-card', root); g.hidden = false; g.classList.add('pop'); celebrate(b); }, 550);
    });
  }
};

/* ---- 1: letter ---- */
R.letter = {
  html: (d, n) => `<div class="stage rise" style="--d:.3s">${envelopeHTML(letterHTML({ dateLine: fullDate(d.date), greeting: d.letter.greeting, paras: [d.letter.opening], list: d.letter.items, closing: d.letter.closing, signoff: d.letter.signoff }), 'day-' + n)}</div>`,
  mount: (root, d, n) => mountEnvelope(root, 'day-' + n)
};

/* ---- 2: scrapbook ---- */
R.gallery = {
  html: d => {
    const rot = [-3, 2.5, -1.5, 3, -2.5, 1.8];
    return `<div class="scrapbook">${d.photos.map((p, i) => `
      <button class="flip fade" style="--r:${rot[i % 6]}deg;--d:${.3 + i * .1}s" aria-label="Turn over: ${esc(p.caption)}">
        <div class="flip-inner">${polaroid(p)}<div class="flip-back"><p>${esc(p.note)}</p><small>Tap to turn back</small></div></div>
      </button>`).join('')}</div>${handHint('Tap a photo to turn it over')}`;
  },
  mount(root) { $$('.flip', root).forEach(f => f.addEventListener('click', () => f.classList.toggle('flipped'))); }
};

/* ---- 3: jewellery box ---- */
R.jewellery = {
  html: d => `<div class="stage rise" style="--d:.3s">
      <button class="jbox ${S.jbox ? 'open' : ''}" aria-label="Open the box"><span class="jb-base"><span class="jb-satin">${PENDANT}</span></span><span class="jb-lid"><span class="jb-mono">${icon('heart')}</span></span></button>
      ${S.jbox ? '' : handHint('Tap the box to open it', 'data-jhint')}
      <div class="gift-card" ${S.jbox ? '' : 'hidden'}><p class="gc-label">Something to wear</p><h3>${esc(d.gift.name)}</h3><p>${esc(d.gift.description)}</p>${d.gift.photo ? `<div class="ph" style="aspect-ratio:auto;background:none">${img(d.gift.photo, d.gift.name)}</div>` : ''}<p class="gc-hint">${esc(d.gift.hint)}</p></div>
    </div>`,
  mount(root) {
    const b = $('.jbox', root);
    b.addEventListener('click', () => {
      if (b.classList.contains('open')) return;
      b.classList.add('open'); S.jbox = 1; save(); $('[data-jhint]', root)?.remove();
      setTimeout(() => { const g = $('.gift-card', root); g.hidden = false; g.classList.add('pop'); celebrate(b); }, 900);
    });
  }
};

/* ---- 4: record player ---- */
R.playlist = {
  html: d => `
    <div class="player rise" style="--d:.3s">
      <div class="deck">${VINYL}<div class="arm">${ARM}</div></div>
      <div class="np">
        <p class="np-lab">Now playing</p><h3 class="np-title"></h3><p class="np-artist"></p>
        <div class="bar"><span></span></div>
        <div class="ctrls">
          <button class="ctrl" data-prev aria-label="Previous song">${icon('prev')}</button>
          <button class="ctrl play" data-play aria-label="Play">${icon('play')}</button>
          <button class="ctrl" data-next aria-label="Next song">${icon('next')}</button>
        </div>
        <p class="np-note"></p>
        <a class="spot" target="_blank" rel="noopener" data-spot>${icon('ext')} Listen to this one on Spotify</a>
      </div>
    </div>
    <ol class="tracks">${d.tracks.map((t, i) => `<li><button class="trk" data-i="${i}"><span class="n">${i + 1}</span><span><span class="t">${esc(t.title)}</span><span class="a">${esc(t.artist)}</span></span><span class="eq"><i></i><i></i><i></i></span></button></li>`).join('')}</ol>
    ${d.playlistUrl ? `<div class="rv-foot" style="margin-top:28px"><a class="btn primary" href="${esc(d.playlistUrl)}" target="_blank" rel="noopener">${icon('music')} Play the whole playlist</a></div>` : ''}`,
  mount(root, d) {
    const pl = $('.player', root); let i = 0, playing = false;
    const set = (j, play) => {
      i = (j + d.tracks.length) % d.tracks.length; const t = d.tracks[i];
      $('.np-title', root).textContent = t.title; $('.np-artist', root).textContent = t.artist;
      $('.np-note', root).textContent = t.note || '';
      $('[data-spot]', root).href = t.url || 'https://open.spotify.com/search/' + encodeURIComponent(t.title + ' ' + t.artist);
      $$('.trk', root).forEach(b => b.classList.toggle('on', +b.dataset.i === i));
      if (play != null) playing = play;
      pl.classList.remove('playing'); void pl.offsetWidth; pl.classList.toggle('playing', playing);
      const pb = $('[data-play]', root); pb.innerHTML = icon(playing ? 'pause' : 'play'); pb.setAttribute('aria-label', playing ? 'Pause' : 'Play');
    };
    set(0);
    $('[data-play]', root).addEventListener('click', () => set(i, !playing));
    $('[data-prev]', root).addEventListener('click', () => set(i - 1));
    $('[data-next]', root).addEventListener('click', () => set(i + 1));
    $('.tracks', root).addEventListener('click', e => { const b = e.target.closest('.trk'); if (b) { set(+b.dataset.i, true); pl.scrollIntoView({ block: 'center', behavior: RM ? 'auto' : 'smooth' }); } });
  }
};

/* ---- 5: cinema ticket ---- */
R.movie = {
  html: d => {
    const t = d.ticket, torn = S.movie.torn, pk = S.movie.pick;
    return `<div class="stage rise" style="--d:.3s">
      <div class="ticket" ${torn ? 'style="grid-template-columns:1fr"' : ''}>
        <div class="t-main" ${torn ? 'style="border-radius:14px;-webkit-mask:none;mask:none"' : ''}><span class="t-admit">Admit one</span><h3>${esc(d.title)}</h3>
          <dl class="t-dl">${t.details.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl><p class="t-fine">${esc(t.fine)}</p></div>
        ${torn ? '' : `<div class="t-stub" tabindex="0" role="button" aria-label="Tear off the stub">${icon('scissors')}<span class="v">Tear here</span><small>${esc(t.number)}</small></div>`}
      </div>
      ${torn ? '' : handHint('Drag the stub to tear your ticket', 'data-thint')}
    </div>
    <section class="rv-sec lineup" ${torn ? '' : 'hidden'}><h2>Tonight's feature. You pick.</h2>
      <div class="posters">${d.movies.map((m, i) => `<button class="poster ${pk === i ? 'picked' : pk != null ? 'dim' : ''}" data-m="${i}"><span class="py">${esc(m.year)}</span><div><h4>${esc(m.title)}</h4><p>${esc(m.line)}</p></div><span class="stamp">Tonight</span></button>`).join('')}</div>
      <p class="pick-msg" aria-live="polite"></p></section>
    <section class="rv-sec lineup" ${torn ? '' : 'hidden'}><h2>The snack bar</h2>
      <div class="chips">${d.snacks.map((s, i) => `<button class="chip ${S.movie.snacks[i] ? 'on' : ''}" data-s="${i}" aria-pressed="${!!S.movie.snacks[i]}">${icon('check')}${esc(s)}</button>`).join('')}</div>
      <p class="hint">Tap everything you want. I'll take care of it.</p></section>`;
  },
  mount(root) {
    const stub = $('.t-stub', root);
    if (stub) {
      let sx = 0, sy = 0, drag = false, moved = false, done = false;
      const tear = () => {
        if (done) return; done = true; drag = false;
        stub.classList.remove('dragging'); stub.classList.add('torn');
        S.movie.torn = 1; save(); $('[data-thint]', root)?.remove();
        setTimeout(() => {
          stub.remove(); const tk = $('.ticket', root); tk.style.gridTemplateColumns = '1fr';
          const m = $('.t-main', root); m.style.borderRadius = '14px'; m.style.webkitMask = 'none'; m.style.mask = 'none';
          $$('.lineup', root).forEach((s, i) => { s.hidden = false; s.classList.add('pop'); s.style.animationDelay = i * .15 + 's'; });
          Snow.burst(30, 2);
        }, 700);
      };
      stub.addEventListener('pointerdown', e => { drag = true; moved = false; sx = e.clientX; sy = e.clientY; try { stub.setPointerCapture(e.pointerId); } catch (_) {} stub.classList.add('dragging'); });
      stub.addEventListener('pointermove', e => {
        if (!drag) return;
        const dx = e.clientX - sx, dy = e.clientY - sy, m = Math.hypot(dx, dy);
        if (m > 5) moved = true;
        stub.style.transform = `translate(${dx * .25}px,${dy * .25}px) rotate(${Math.min(m / 4, 28)}deg)`;
        if (m > 90) tear();
      });
      const end = () => { if (!drag) return; drag = false; stub.classList.remove('dragging'); if (!moved) tear(); else if (!done) stub.style.transform = ''; };
      stub.addEventListener('pointerup', end); stub.addEventListener('pointercancel', end);
      stub.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tear(); } });
    }
    const lines = ['Excellent choice. I was going to agree anyway.', 'Bold. I respect it.', 'Perfect. I\'ll get the blanket.'];
    root.addEventListener('click', e => {
      const p = e.target.closest('.poster');
      if (p) {
        S.movie.pick = +p.dataset.m; save();
        $$('.poster', root).forEach(x => { x.classList.toggle('picked', x === p); x.classList.toggle('dim', x !== p); });
        $('.pick-msg', root).textContent = lines[S.movie.pick % lines.length];
      }
      const c = e.target.closest('.chip');
      if (c) { const i = c.dataset.s; S.movie.snacks[i] = !S.movie.snacks[i]; save(); c.classList.toggle('on', S.movie.snacks[i]); c.setAttribute('aria-pressed', S.movie.snacks[i]); }
    });
  }
};

/* ---- 6: jar of reasons ---- */
R.reasons = {
  html: d => `<div class="jar-stage"><button class="jar" aria-label="Pull a reason out of the jar">${jarSVG(d.reasons.length - S.reasons.length)}</button></div>
    <p class="jar-count" aria-live="polite"><b data-found>${S.reasons.length}</b> of ${d.reasons.length} found</p>
    ${handHint('Tap the jar to pull out a reason', 'data-jarhint')}
    <div class="rv-foot" style="margin-top:20px"><button class="btn ghost small" data-all>${icon('list')} <span>See the ones you've found</span></button></div>
    <ol class="found" hidden></ol>`,
  mount(root, d) {
    const jar = $('.jar', root), stage = $('.jar-stage', root), total = d.reasons.length;
    const renderFound = () => { $('.found', root).innerHTML = [...S.reasons].sort((a, b) => a - b).map(i => `<li><span>No. ${i + 1}</span>${esc(d.reasons[i])}</li>`).join('') || '<li>Nothing yet. Go on, tap the jar.</li>'; };
    jar.addEventListener('click', () => {
      jar.classList.remove('wiggle'); void jar.offsetWidth; jar.classList.add('wiggle');
      const left = d.reasons.map((_, i) => i).filter(i => !S.reasons.includes(i));
      const i = left.length ? pick(left) : Math.floor(Math.random() * total);
      if (left.length) { S.reasons.push(i); save(); }
      $('.slip', stage)?.remove();
      stage.insertAdjacentHTML('afterbegin', `<div class="slip"><small>Reason no. ${i + 1}</small><p>${esc(d.reasons[i])}</p></div>`);
      jar.innerHTML = jarSVG(total - S.reasons.length);
      $('[data-found]', root).textContent = S.reasons.length;
      $('[data-jarhint]', root)?.remove();
      if (!$('.found', root).hidden) renderFound();
      if (left.length === 1) { toast('All one hundred. You found every single one.'); celebrate(jar); }
    });
    $('[data-all]', root).addEventListener('click', e => {
      const f = $('.found', root); f.hidden = !f.hidden; renderFound();
      e.currentTarget.querySelector('span').textContent = f.hidden ? "See the ones you've found" : 'Hide the list';
    });
  }
};

/* ---- 7: bouquet ---- */
R.flowers = {
  html: d => `<div class="flower-stage stage rise" style="--d:.3s">${bouquetSVG()}
      <div class="rv-foot" style="margin-top:20px"><button class="btn primary" data-water>${icon('droplet')} <span>Water the flowers</span></button></div>
      <p class="hint" data-left></p></div>
    <div class="tag-wrap" hidden><div class="tag"><p class="to">${esc(d.tag.to)}</p><p>${esc(d.tag.message)}</p><small>${esc(d.tag.note)}</small></div></div>`,
  mount(root) {
    const fls = $$('.fl', root), btn = $('[data-water]', root), lbl = $('span', btn), left = $('[data-left]', root), stage = $('.flower-stage', root);
    const N = fls.length, says = ['A little more…', 'They like you', 'Keep going', 'Nearly there', 'Almost', 'One last splash'];
    let b = Math.min(S.bloom || 0, N);
    const paint = () => {
      fls.forEach((f, i) => f.classList.toggle('open', i < b));
      if (b >= N) { btn.disabled = true; lbl.textContent = 'In full bloom. Like you.'; left.textContent = ''; const tw = $('.tag-wrap', root); if (tw.hidden) { tw.hidden = false; tw.classList.add('pop'); } }
      else { lbl.textContent = b ? says[Math.min(b - 1, says.length - 1)] : 'Water the flowers'; left.textContent = b ? `${N - b} still shy` : 'They\'re a little sleepy. Give them a drink.'; }
    };
    paint();
    btn.addEventListener('click', () => {
      if (b >= N) return;
      const sv = $('.bouquet', root), r = sv.getBoundingClientRect(), sr = stage.getBoundingClientRect();
      for (let k = 0; k < 6; k++) {
        const dr = document.createElement('span'); dr.className = 'drop';
        dr.style.left = (r.left - sr.left + r.width * (.2 + Math.random() * .6)) + 'px';
        dr.style.top = (r.top - sr.top + 10 + Math.random() * 30) + 'px';
        dr.style.animationDelay = k * 60 + 'ms';
        stage.appendChild(dr); setTimeout(() => dr.remove(), 1300);
      }
      setTimeout(() => { b++; S.bloom = b; save(); paint(); if (b >= N) celebrate(sv); }, 420);
    });
  }
};

/* ---- 8: quiz ---- */
R.quiz = {
  html: () => `<div class="quiz rise" style="--d:.3s"></div>`,
  mount(root, d) {
    const box = $('.quiz', root), Q = d.questions, N = Q.length;
    let qi = 0, score = 0, marks = [];
    const dots = () => Q.map((_, i) => `<i class="${marks[i] || ''} ${i === qi ? 'c' : ''}"></i>`).join('');
    function show() {
      const q = Q[qi];
      box.innerHTML = `<div class="q-card pop"><div class="q-top"><span>Question ${qi + 1} of ${N}</span><span class="q-dots">${dots()}</span></div>
        <h3>${esc(q.q)}</h3><div class="opts">${q.options.map((o, i) => `<button class="opt" data-o="${i}"><span>${esc(o)}</span>${icon('check')}</button>`).join('')}</div>
        <p class="q-fb" aria-live="polite"></p><div class="q-next" hidden><button class="btn primary small">${qi === N - 1 ? 'See my score' : 'Next question'} ${icon('right')}</button></div></div>`;
      $('.opts', box).addEventListener('click', e => {
        const b = e.target.closest('.opt'); if (!b || b.disabled) return;
        const o = +b.dataset.o, ok = o === q.answer;
        $$('.opt', box).forEach((x, i) => { x.disabled = true; if (i === q.answer) x.classList.add('right'); else if (x !== b) x.classList.add('faded'); });
        if (!ok) { b.classList.add('wrong'); b.querySelector('.ic').outerHTML = icon('x'); }
        marks[qi] = ok ? 'r' : 'w'; if (ok) score++;
        $('.q-fb', box).textContent = ok ? (q.right || 'Correct!') : (q.wrong || 'Not quite.');
        $('.q-dots', box).innerHTML = dots();
        const nx = $('.q-next', box); nx.hidden = false; $('button', nx).focus({ preventScroll: true });
        if (ok) Snow.burst(12);
      });
      $('.q-next button', box).addEventListener('click', () => { qi++; qi < N ? show() : end(); });
    }
    function end() {
      const r = score / N, v = d.verdicts, vi = score === N ? 3 : r >= .6 ? 2 : r >= .3 ? 1 : 0;
      S.quiz.best = Math.max(S.quiz.best || 0, score); save();
      box.innerHTML = `<div class="q-card q-end pop"><p class="np-lab">Your score</p><p class="score">${score}<small> / ${N}</small></p><p class="verdict">${esc(v[vi])}</p>
        ${S.quiz.best > score ? `<p class="hint" style="margin:-10px 0 18px">Your best so far: ${S.quiz.best} / ${N}</p>` : ''}
        <button class="btn ghost" data-again>${icon('again')} Play again</button></div>`;
      $('[data-again]', box).addEventListener('click', () => { qi = 0; score = 0; marks = []; show(); });
      if (score === N) celebrate(box);
    }
    show();
  }
};

/* ---- 9: scratch card + coupons ---- */
R.selfcare = {
  html: d => `<div class="scratch rise" style="--d:.3s"><div class="sc-top"><b>${esc(d.title)}</b><span>Prize ticket, ${C.year}</span></div>
      <div class="sc-area"><div><h3>${esc(d.prize.title)}</h3><p>${esc(d.prize.description)}</p></div>${S.scratched ? '' : '<canvas class="sc-foil" aria-label="Scratch to reveal your gift"></canvas>'}</div></div>
    ${S.scratched ? '' : `<div data-shint>${handHint('Scratch the card with your finger')}<p class="hint" style="margin-top:2px"><button class="spot" style="text-decoration:underline;text-underline-offset:3px" data-reveal>Or just reveal it</button></p></div>`}
    <section class="rv-sec coupons-sec" ${S.scratched ? '' : 'hidden'}><h2>Plus a few coupons</h2>
      <div class="coupons">${d.coupons.map((c, i) => `<div class="coupon ${S.coupons[i] ? 'redeemed' : ''}"><small>Coupon ${i + 1} of ${d.coupons.length}</small><p>${esc(c)}</p><button class="btn ghost small" data-c="${i}">Redeem</button><span class="used">Redeemed</span></div>`).join('')}</div>
      <p class="hint">Valid forever. No expiry. I checked.</p></section>`,
  mount(root) {
    root.addEventListener('click', e => {
      const b = e.target.closest('[data-c]'); if (!b) return;
      S.coupons[b.dataset.c] = Date.now(); save();
      b.closest('.coupon').classList.add('redeemed'); toast('Redeemed. Consider it done.');
    });
    const cv = $('.sc-foil', root); if (!cv) return;
    const area = cv.parentElement, ctx = cv.getContext('2d'), dpr = Math.min(2, window.devicePixelRatio || 1);
    let w = 0, h = 0, down = false, lx = 0, ly = 0, moves = 0, fin = false;
    function paint() {
      const r = area.getBoundingClientRect(); w = r.width; h = r.height;
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = 'source-over'; ctx.fillStyle = '#B9A4E4'; ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < w * h / 26; i++) { ctx.fillStyle = Math.random() < .5 ? 'rgba(255,255,255,.28)' : 'rgba(60,30,110,.14)'; ctx.fillRect(Math.random() * w, Math.random() * h, 1.3, 1.3); }
      ctx.strokeStyle = 'rgba(255,255,255,.13)'; ctx.lineWidth = 1;
      for (let x = -h; x < w; x += 7) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + h, h); ctx.stroke(); }
      ctx.textAlign = 'center'; ctx.fillStyle = '#3F2678';
      ctx.font = 'italic 400 28px Fraunces, Georgia, serif'; ctx.fillText('Scratch gently', w / 2, h / 2);
      ctx.font = '500 14px Figtree, system-ui, sans-serif'; ctx.fillStyle = 'rgba(63,38,120,.8)'; ctx.fillText('something nice is underneath', w / 2, h / 2 + 26);
    }
    paint(); document.fonts && document.fonts.ready.then(() => { if (!moves) paint(); });
    const pos = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    const scratch = (x, y) => {
      ctx.globalCompositeOperation = 'destination-out'; ctx.lineWidth = 40; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(x, y); ctx.stroke();
      ctx.beginPath(); ctx.arc(x, y, 20, 0, 7); ctx.fill(); lx = x; ly = y;
      if (++moves % 8 === 0) check();
    };
    function check() {
      const dt = ctx.getImageData(0, 0, cv.width, cv.height).data; let c = 0, t = 0;
      for (let i = 3; i < dt.length; i += 4 * 37) { t++; if (dt[i] < 40) c++; }
      if (c / t > .5) finish();
    }
    function finish() {
      if (fin) return; fin = true; cv.classList.add('done'); S.scratched = 1; save();
      $('[data-shint]', root)?.remove();
      setTimeout(() => { cv.remove(); const s = $('.coupons-sec', root); s.hidden = false; s.classList.add('pop'); }, 700);
      celebrate(area);
    }
    cv.addEventListener('pointerdown', e => { down = true; [lx, ly] = pos(e); try { cv.setPointerCapture(e.pointerId); } catch (_) {} scratch(lx, ly); });
    cv.addEventListener('pointermove', e => { if (down) scratch(...pos(e)); });
    const up = () => { if (down) { down = false; check(); } };
    cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
    $('[data-reveal]', root)?.addEventListener('click', finish);
  }
};

/* ---- 10: adventure journal ---- */
R.bucket = {
  html: () => `<div class="paper journal rise" style="--d:.3s"><h3>Things to do with you</h3><ul class="bl"></ul>
      <form class="add"><input type="text" maxlength="80" placeholder="Add one of yours…" aria-label="Add an adventure"><button type="submit" aria-label="Add it">${icon('plus')}</button></form>
      <p class="bl-count"></p></div>`,
  mount(root, d) {
    const ul = $('.bl', root);
    const items = () => [...d.items.map((t, i) => ({ id: 'b' + i, text: t })), ...S.bucket.custom];
    function paint() {
      const all = items(), done = all.filter(x => S.bucket.done[x.id]).length;
      ul.innerHTML = all.map(x => { const dn = S.bucket.done[x.id]; return `<li class="${dn ? 'done' : ''}" data-id="${esc(x.id)}">
        <label><input type="checkbox" ${dn ? 'checked' : ''}><span class="box">${icon('check')}</span><span class="txt">${esc(x.text)}</span></label>
        <span class="stampd">Done${typeof dn === 'string' ? ' · ' + esc(dn) : ''}</span>
        ${x.id[0] === 'c' ? `<button class="rm" aria-label="Remove">${icon('x')}</button>` : ''}</li>`; }).join('');
      $('.bl-count', root).textContent = done === all.length ? 'All done. Time to write a new list.' : `${done} of ${all.length} done. Plenty of adventures left.`;
    }
    paint();
    ul.addEventListener('change', e => {
      const li = e.target.closest('li'); const id = li.dataset.id;
      if (e.target.checked) { S.bucket.done[id] = new Date().toLocaleDateString('en-GB', { month: 'short', year: 'numeric' }); Snow.burst(10); }
      else delete S.bucket.done[id];
      save(); li.classList.toggle('done', e.target.checked);
      const st = $('.stampd', li); st.textContent = e.target.checked ? 'Done · ' + S.bucket.done[id] : 'Done';
      const all = items(), done = all.filter(x => S.bucket.done[x.id]).length;
      $('.bl-count', root).textContent = done === all.length ? 'All done. Time to write a new list.' : `${done} of ${all.length} done. Plenty of adventures left.`;
    });
    ul.addEventListener('click', e => {
      const b = e.target.closest('.rm'); if (!b) return;
      const id = b.closest('li').dataset.id; S.bucket.custom = S.bucket.custom.filter(x => x.id !== id); delete S.bucket.done[id]; save(); paint();
    });
    $('.add', root).addEventListener('submit', e => {
      e.preventDefault(); const inp = $('input', e.currentTarget), v = inp.value.trim(); if (!v) return;
      S.bucket.custom.push({ id: 'c' + Date.now(), text: v }); save(); inp.value = ''; paint(); toast('Added. I\'m in.');
    });
  }
};

/* ---- 11: christmas eve present ---- */
R.eve = {
  html: d => `<div class="present-stage" ${S.eve ? 'hidden' : ''}><div class="present">
      <div class="p-box"><span class="rib-v"></span><span class="rib-h"></span></div>
      <div class="p-lid"><span class="rib-v"></span></div>
      <div class="p-bow">${BOW}</div>
      <button class="p-tag" aria-label="Pull the tag to untie the ribbon">To you,<br>from me.<br><b>Pull me.</b></button></div>
      ${handHint('Pull the tag to untie the ribbon')}</div>
    <div class="eve-reveal" ${S.eve ? '' : 'hidden'}>
      <div class="gift-card"><p class="gc-label">Christmas Eve</p><h3>${esc(d.gift.name)}</h3><p>${esc(d.gift.description)}</p></div>
      <section class="rv-sec">${letterHTML({ greeting: 'My love,', paras: d.message, signoff: 'One more sleep,' })}</section></div>`,
  mount(root) {
    const pr = $('.present', root), tag = $('.p-tag', root); if (!pr) return;
    let sx = 0, sy = 0, drag = false, moved = false, done = false;
    const untie = () => {
      if (done) return; done = true; drag = false; tag.classList.remove('dragging');
      pr.classList.add('untied'); S.eve = 1; save();
      setTimeout(() => pr.classList.add('opened'), 750);
      setTimeout(() => {
        $('.present-stage', root).hidden = true;
        const r = $('.eve-reveal', root); r.hidden = false; r.classList.add('pop'); celebrate(r.firstElementChild);
      }, 1650);
    };
    tag.addEventListener('pointerdown', e => { drag = true; moved = false; sx = e.clientX; sy = e.clientY; try { tag.setPointerCapture(e.pointerId); } catch (_) {} tag.classList.add('dragging'); });
    tag.addEventListener('pointermove', e => {
      if (!drag) return; const dx = e.clientX - sx, dy = e.clientY - sy, m = Math.hypot(dx, dy);
      if (m > 5) moved = true;
      tag.style.transform = `translate(${dx * .6}px,${dy * .6}px) rotate(${14 + dx * .1}deg)`;
      pr.style.transform = `rotate(${Math.max(-3, Math.min(3, dx * .02))}deg)`;
      if (m > 80) { pr.style.transform = ''; untie(); }
    });
    const end = () => { if (!drag) return; drag = false; tag.classList.remove('dragging'); pr.style.transform = ''; if (!moved) untie(); else if (!done) tag.style.transform = ''; };
    tag.addEventListener('pointerup', end); tag.addEventListener('pointercancel', end);
    tag.addEventListener('click', e => e.preventDefault());
    tag.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); untie(); } });
  }
};

/* ---- 12: finale ---- */
R.finale = {
  head: d => ['Day twelve · Christmas Day', d.heading, d.text],
  html: d => {
    return `<section class="rv-sec rise" style="margin-top:0;--d:.35s">${letterHTML({ greeting: d.letter.greeting, paras: d.letter.paragraphs, signoff: d.letter.signoff })}</section>
      <section class="rv-sec"><h2>${esc(d.title)}</h2><p class="rv-intro" style="text-align:center;margin:-8px 0 36px">One last gift. Press and hold it until it opens.</p>
        <button class="hold ${S.final ? 'open' : ''}" aria-label="Press and hold to open your last gift">${giftSVG('25.12')}<svg class="hold-ring" viewBox="0 0 64 64" aria-hidden="true"><circle class="t" cx="32" cy="32" r="28"/><circle class="p" cx="32" cy="32" r="28"/></svg></button>
        <div class="final" ${S.final ? '' : 'hidden'} style="margin-top:20px"><div class="gift-card"><p class="gc-label">Merry Christmas</p><h3>${esc(d.gift.name)}</h3><p>${esc(d.gift.description)}</p></div><p class="closing">${esc(d.gift.closing)}</p></div>
      </section>`;
  },
  mount(root) {
    const mont = $('.mont', root);
    if (mont) {
      const slides = $$('.slide', mont), bars = $$('.mont-bar i', root), btn = $('.mont-play', mont);
      let i = 0, tm = 0;
      const show = j => {
        slides.forEach((s, k) => s.classList.toggle('on', k === j));
        bars.forEach((b, k) => { b.className = k < j ? 'past' : k === j ? 'cur' : ''; });
      };
      const step = () => {
        if (i >= slides.length) { mont.classList.remove('playing'); btn.lastElementChild.textContent = 'Watch it again'; bars.forEach(b => b.className = 'past'); Snow.burst(40); i = 0; return; }
        show(i); i++; tm = setTimeout(step, 6000);
      };
      btn.addEventListener('click', () => { clearTimeout(tm); i = 0; bars.forEach(b => b.className = ''); mont.classList.add('playing'); step(); });
    }
    const h = $('.hold', root);
    if (h && !S.final) hold(h, 1700, () => {
      h.classList.add('open'); S.final = 1; save();
      setTimeout(() => { const f = $('.final', root); f.hidden = false; f.classList.add('pop'); f.scrollIntoView({ block: 'center', behavior: RM ? 'auto' : 'smooth' }); }, 600);
      celebrate(h);
    }, () => toast('Hold it a little longer. Good things, waiting, etc.'));
  }
};

/* =====================================================================
   HOME
   ===================================================================== */
const home = $('#home');
let cdTimer = 0;

function annivHTML(compact) {
  const a = C.anniversary, open = isOpen(a.date);
  return `<section class="anniv ${compact ? 'compact' : ''}" id="chapter-one"><div class="wrap anniv-grid">
    <div>
      <span class="chapter">${compact ? 'Where it began · ' : 'Chapter one · '}${pd(a.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long' })}</span>
      <h1>${emph(a.heading)}</h1>
      <p class="lede">${esc(a.text)}</p>
      ${open ? `<a class="btn primary" href="#anniversary">${esc(a.button)} ${icon('heart')}</a>` : `<p class="locked-note">${icon('lock')} Opens on ${esc(longDate(a.date))}</p>`}
    </div>
    <div class="anniv-art">${giftSVG(pd(a.date).toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit' }).replace('/', '.'))}</div>
  </div></section>`;
}

function xmasHTML(first) {
  const c = C.christmas, n = C.days.filter(d => isOpen(d.date)).length, o = C.days.filter((d, i) => S.opened['day-' + (i + 1)]).length;
  const cap = n === 0 ? 'Every gift you unlock hangs an ornament here.' : n === 12 ? 'All lit up. Merry Christmas.' : `${n} ornament${n > 1 ? 's' : ''} so far. ${12 - n} to go.`;
  const cards = C.days.map((d, i) => {
    const k = i + 1, open = isOpen(d.date), op = !!S.opened['day-' + k], today = isToday(d.date);
    const st = !open ? 'locked' : op ? 'opened' : 'ready';
    const status = !open ? `${icon('lock')} Opens ${esc(shortDate(d.date))}` : op ? `${icon('check')} Opened` : `${icon('gift')} Ready to unwrap`;
    return `<a class="card ${st} ${today ? 'today' : ''}" href="#day-${k}" data-day="${k}" style="--i:${i}" aria-label="Day ${k}, ${esc(d.title)}, ${st}">
      ${st === 'ready' ? `<span class="ribbon" aria-hidden="true"><span class="bow">${BOW}</span></span>` : ''}
      <div class="card-top"><span class="num">${k}</span><span class="date">${esc(shortDate(d.date))}</span></div>
      <div class="card-icon">${icon(open ? d.icon : 'lock')}</div>
      <h3>${esc(d.title)}</h3>
      <div class="status">${status}</div>
      ${today ? '<span class="today-tag">Today</span>' : ''}
    </a>`;
  }).join('');
  return `<section class="xmas ${first ? 'first' : ''}" id="countdown"><div class="wrap xmas-grid">
      <div>
        <span class="chapter">Chapter two · 14 to 25 December</span>
        <h2 class="hero-h">${emph(c.heading)}</h2>
        <p class="lede">${esc(c.text)}</p>
        <p class="cd-cap">Until Christmas morning</p>
        <div id="cd"></div>
        <div class="progress"><div class="progress-top"><span>Gifts unwrapped</span><b>${o} of 12</b></div>
          <div class="segs" aria-hidden="true">${C.days.map((d, i) => `<i class="${S.opened['day-' + (i + 1)] ? 'o' : isOpen(d.date) ? 'u' : ''}"></i>`).join('')}</div></div>
      </div>
      <div class="tree-wrap">${treeSVG()}<p class="tree-cap">${cap}</p></div>
    </div>
    <div class="cal" id="calendar"><div class="wrap">
      <div class="cal-head"><h2>${esc(c.calendarHeading)}</h2><p>A new one unlocks every morning.</p></div>
      <div class="grid">${cards}</div>
    </div></div>
  </section>`;
}

function tickCountdown() {
  const el = $('#cd'); if (!el) return;
  const ms = pd(C.christmas.christmasDay) - now();
  if (ms <= 0) { el.innerHTML = `<p class="cd-done">It's Christmas. Merry Christmas, ${esc(C.herName)}.</p>`; $('.cd-cap')?.remove(); return; }
  const s = Math.floor(ms / 1000), v = [Math.floor(s / 86400), Math.floor(s % 86400 / 3600), Math.floor(s % 3600 / 60), s % 60];
  const L = [['day', 'days'], ['hour', 'hours'], ['min', 'mins'], ['sec', 'secs']];
  el.innerHTML = `<div class="countdown" role="timer">${v.map((x, i) => `<div class="cd-cell"><span class="cd-num">${String(x).padStart(2, '0')}</span><span class="cd-lab">${L[i][x === 1 ? 0 : 1]}</span></div>`).join('')}</div>`;
}

function renderHome() {
  const started = isOpen(C.days[0].date);
  home.innerHTML = started ? xmasHTML(true) + annivHTML(true) : annivHTML(false) + xmasHTML(false);
  tickCountdown(); clearInterval(cdTimer); cdTimer = setInterval(tickCountdown, 1000);
  const o = C.days.filter((d, i) => S.opened['day-' + (i + 1)]).length;
  $('#progressPill').innerHTML = `${icon('gift')} ${o}/12`;
  $('#progressPill').setAttribute('aria-label', `${o} of 12 gifts unwrapped`);
  const pb = $('#previewBadge');
  pb.hidden = !PREVIEW; pb.textContent = PREVIEW ? `Preview: ${PREVIEW} Dec` : '';
}

let fromHome = false;
function go(h) { fromHome = true; location.hash = h; }

home.addEventListener('click', e => {
  const card = e.target.closest('.card');
  if (card) {
    e.preventDefault();
    const k = +card.dataset.day, d = C.days[k - 1];
    if (!isOpen(d.date)) { card.classList.remove('shake'); void card.offsetWidth; card.classList.add('shake'); toast(lockedMsg(d.date)); return; }
    if (card.classList.contains('ready') && !RM) { card.classList.add('unwrapping'); Snow.burst(16); setTimeout(() => go('day-' + k), 430); }
    else go('day-' + k);
    return;
  }
  const orn = e.target.closest('[data-orn]');
  if (orn && orn.classList.contains('on')) go('day-' + orn.dataset.orn);
  if (e.target.closest('a[href="#anniversary"]')) { e.preventDefault(); go('anniversary'); }
});
home.addEventListener('keydown', e => {
  const orn = e.target.closest?.('[data-orn].on');
  if (orn && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); go('day-' + orn.dataset.orn); }
});

/* =====================================================================
   REVEAL OVERLAY + ROUTING
   ===================================================================== */
const RV = $('#reveal');
let rvToken = 0, lastKey = null, rvLastY = 0;
RV.addEventListener('scroll', () => { Snow.nudge(RV.scrollTop - rvLastY); rvLastY = RV.scrollTop; }, { passive: true });

function openReveal(key) {
  const isA = key === 'anniversary', n = isA ? 0 : +key.split('-')[1], d = isA ? C.anniversary : C.days[n - 1];
  if (!d) { location.replace('#countdown'); return; }
  if (!isOpen(d.date)) { toast(lockedMsg(d.date)); location.replace('#countdown'); return; }
  const T = isA ? R.anniversary : R[d.type];
  const [kicker, title, intro] = T.head ? T.head(d) : [`Day ${WORDS[n]}`, d.title, d.intro];
  const tag = isA ? 'Chapter one · ' + longDate(d.date) : `Day ${n} of 12 · ${longDate(d.date)}`;
  rvToken++; lastKey = key;
  RV.innerHTML = `<div class="rv-bar"><button class="back" data-back>${icon('left')}<span>Countdown</span></button><span class="rv-tag">${esc(tag)}</span></div>
    <article class="rv rv-${isA ? 'anniversary' : d.type}"><div class="wrap">
      <header class="rv-head ${d.type === 'finale' ? 'finale-head' : ''}"><p class="rv-kicker rise">${esc(kicker)}</p><h1 class="rv-title rise" style="--d:.1s">${emph(title)}</h1><p class="rv-intro rise" style="--d:.2s">${esc(intro)}</p></header>
      ${T.html(d, n)}
      <div class="rv-foot"><button class="btn ghost" data-back>${icon('left')} Back to the countdown</button></div>
    </div></article>`;
  RV.hidden = false; RV.scrollTop = 0; rvLastY = 0;
  document.body.classList.add('no-scroll');
  requestAnimationFrame(() => RV.classList.add('in'));
  if (!S.opened[key]) { S.opened[key] = Date.now(); save(); }
  T.mount && T.mount(RV, d, n);
  wireImages(RV);
  $$('[data-back]', RV).forEach(b => b.addEventListener('click', back));
  $('.back', RV).focus({ preventScroll: true });
  document.title = `${title} · The 12 Days of Us`;
  Snow.burst(26);
}
function closeReveal() {
  if (RV.hidden) return false;
  const tok = ++rvToken;
  RV.classList.remove('in'); document.body.classList.remove('no-scroll');
  document.title = 'The 12 Days of Us';
  setTimeout(() => { if (tok === rvToken) { RV.hidden = true; RV.innerHTML = ''; } }, 460);
  renderHome();
  const k = lastKey?.startsWith('day-') ? lastKey.split('-')[1] : null;
  const el = k ? $(`.card[data-day="${k}"]`) : $('#chapter-one');
  el && el.scrollIntoView({ block: 'center', behavior: 'instant' });
  return true;
}
function back() {
  if (fromHome) { fromHome = false; history.back(); }
  else location.hash = 'countdown';
}
function route() {
  const h = decodeURIComponent(location.hash.slice(1));
  const m = h.match(/^preview-(\d{1,2}|off)$/);
  if (m) {
    try { m[1] === 'off' ? sessionStorage.removeItem(PKEY) : sessionStorage.setItem(PKEY, m[1]); } catch (e) {}
    PREVIEW = m[1] === 'off' ? 0 : +m[1];
    toast(PREVIEW ? `Preview mode: pretending it's ${PREVIEW} December.` : 'Preview off. Back to the real date.');
    renderHome(); location.replace('#countdown'); return;
  }
  if (h === 'anniversary' || /^day-\d+$/.test(h)) { openReveal(h); return; }
  const wasOpen = closeReveal();
  if (!wasOpen && (h === 'countdown' || h === 'calendar')) $('#' + h)?.scrollIntoView({ behavior: 'auto' });
}
addEventListener('hashchange', route);
addEventListener('keydown', e => { if (e.key === 'Escape' && !RV.hidden) back(); });

/* =====================================================================
   CHROME: intro, top bar, FAB, footer
   ===================================================================== */
function initChrome() {
  $('#brandMark').innerHTML = icon('heart');
  const fab = $('#fab');
  fab.href = C.music.url;
  $('#fabIcon').innerHTML = icon('music');
  $('#fabLabel').innerHTML = `${esc(C.music.label)}<small>Play it on Spotify</small>`;
  $('#footer').innerHTML = `<span class="hand">${esc(C.footer)}</span>Love, ${esc(C.signature)} ${icon('heart')} Christmas ${C.year}`;

  const modes = [1, 2, 0], sb = $('#snowBtn');
  S.snow ??= RM ? 0 : 1;
  const paint = () => {
    sb.innerHTML = icon('snow'); sb.classList.toggle('off', S.snow === 0); sb.classList.toggle('storm', S.snow === 2);
    sb.setAttribute('aria-label', ['Snow is off. Turn it on', 'Gentle snow. Make it a snowstorm', 'Snowstorm. Turn the snow off'][S.snow]);
  };
  paint();
  sb.addEventListener('click', () => {
    S.snow = modes[(modes.indexOf(S.snow) + 1) % 3]; save(); paint(); Snow.setMode(S.snow);
    toast(['Snow paused. The flakes are on a tea break.', 'Gentle snow. Swipe the sky to make the wind.', 'Snowstorm. Wrap up warm.'][S.snow]);
  });
  Snow.init(S.snow);
}

function initIntro() {
  const intro = $('#intro');
  $('#introFor').textContent = 'For ' + C.herName;
  $('#introTitle').textContent = C.intro.title;
  $('#introSub').textContent = C.intro.sub;
  $('#introHint').textContent = C.intro.hint;
  $('#waxMark').innerHTML = icon('heart');
  $('.intro-sky', intro).innerHTML = Array.from({ length: 46 }, () => {
    const s = Math.random() < .2 ? 3 : 2;
    return `<i style="left:${(Math.random() * 100).toFixed(1)}%;top:${(Math.random() * 72).toFixed(1)}%;width:${s}px;height:${s}px;animation-delay:-${(Math.random() * 4).toFixed(2)}s"></i>`;
  }).join('');
  document.body.classList.add('no-scroll');
  const btn = $('#sealBtn'), hint = $('#introHint'); let k = 0;
  hold(btn, 1300, () => {
    btn.classList.add('broken'); hint.textContent = '';
    Snow.burst(80, 2.5);
    setTimeout(() => {
      intro.classList.add('leaving');
      if (RV.hidden) document.body.classList.remove('no-scroll');
      const f = $('#fab'); f.classList.add('show-label'); setTimeout(() => f.classList.remove('show-label'), 4500);
    }, 600);
    setTimeout(() => intro.remove(), 1700);
  }, () => { hint.textContent = C.intro.nudges[k++ % C.intro.nudges.length]; });
  setTimeout(() => btn.focus({ preventScroll: true }), 1400);
}

/* ---------------- go ---------------- */
initChrome();
renderHome();
initIntro();
route();
})();
