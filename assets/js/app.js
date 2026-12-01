/* Aurelia Developments — real-estate website template. Vanilla JS, no build step. */
(() => {
'use strict';
const S = window.SITE || {}, P = (window.PROJECTS || []).slice();
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const get = (o, p) => p.split('.').reduce((a, k) => a && a[k], o);
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
const ic = (n, extra = '') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" ${extra}>${ICONS[n] || ICONS.building}</svg>`;
const ICONS = {
  building: '<path d="M4 21V5l8-3 8 3v16M9 21v-4h6v4M8 8h2M14 8h2M8 12h2M14 12h2"/>',
  briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',
  palm: '<path d="M12 22V10M12 10C9 4 4 5 3 7c3-1 6 0 9 3zM12 10c3-6 8-5 9-3-3-1-6 0-9 3zM12 10c-1-4 1-7 3-8-1 3-1 5-3 8zM12 10c1-4-1-7-3-8 1 3 1 5 3 8z"/>',
  ruler: '<path d="M3 17 17 3l4 4L7 21zM7 13l2 2M10 10l2 2M13 7l2 2"/>',
  key: '<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M16 7l3 3M14 9l2 2"/>',
  shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
  pool: '<path d="M3 17c2 0 2 1.5 4.5 1.5S10 17 12 17s2 1.5 4.5 1.5S19 17 21 17M3 13c2 0 2 1.5 4.5 1.5S10 13 12 13s2 1.5 4.5 1.5S19 13 21 13M8 11V5a2 2 0 0 1 4 0M16 11V5a2 2 0 0 0-4 0"/>',
  gym: '<path d="M6 7v10M3 9v6M18 7v10M21 9v6M6 12h12"/>',
  park: '<path d="M12 22v-6M12 16c-4 0-6-3-6-6 0-4 3-7 6-7s6 3 6 7c0 3-2 6-6 6z"/>',
  car: '<path d="M5 16h14M4 16V12l2-5h12l2 5v4M7 16v2M17 16v2"/><circle cx="8" cy="13" r=".8"/><circle cx="16" cy="13" r=".8"/>',
  wifi: '<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19" r="1"/>',
  kids: '<circle cx="12" cy="7" r="3"/><path d="M6 21v-4a6 6 0 0 1 12 0v4M9 14l-3-2M15 14l3-2"/>',
  spa: '<path d="M12 21c-5 0-8-3-8-8 4 0 7 2 8 5 1-3 4-5 8-5 0 5-3 8-8 8zM12 18c-2-3-2-8 0-13 2 5 2 10 0 13z"/>',
  pin: '<path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  wa: '<path d="M21 12a9 9 0 0 1-13.4 7.8L3 21l1.3-4.4A9 9 0 1 1 21 12z"/><path d="M9 9c0 3 3 6 6 6l1-2-2-1-1 .8c-1-.4-1.8-1.2-2.2-2.2L11.7 10l-1-2z"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"/>'
};

/* ---------- theme + static bindings ---------- */
const root = document.documentElement.style;
if (S.theme) { root.setProperty('--accent', S.theme.accent); root.setProperty('--accent2', S.theme.accent2); root.setProperty('--bg', S.theme.bg); }
if (S.brand) { document.title = S.brand.title || document.title; const md = $('meta[name=description]'); if (md) md.content = S.brand.description || ''; }
$$('[data-t]').forEach(n => { const v = get(S, n.dataset.t); if (v != null) n.textContent = Array.isArray(v) ? v.join(' ') : v; });
if (S.brand?.logoImage) $$('.logo').forEach(l => l.innerHTML = `<img src="${esc(S.brand.logoImage)}" alt="${esc(S.brand.name)}">`);

/* ---------- navigation ---------- */
const nav = $('#nav'), burger = $('#burger');
nav.innerHTML = (S.nav || []).map(n => `<a href="${esc(n.href)}">${esc(n.label)}</a>`).join('');
$('#footNav').innerHTML = (S.nav || []).map(n => `<li><a href="${esc(n.href)}">${esc(n.label)}</a></li>`).join('');
$('#footSocial').innerHTML = (S.social || []).map(n => `<li><a href="${esc(n.href)}" target="_blank" rel="noopener">${esc(n.label)}</a></li>`).join('');
$('#copy').textContent = `© ${new Date().getFullYear()} ${S.brand?.name || ''} ${S.brand?.tagline || ''}. All rights reserved.`;
const mnav = document.createElement('div'); mnav.className = 'mnav'; mnav.innerHTML = nav.innerHTML + `<a href="#contact">Enquire</a>`; document.body.appendChild(mnav);
const closeNav = () => { mnav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); document.documentElement.style.overflow = ''; };
burger.onclick = () => { const o = mnav.classList.toggle('open'); burger.setAttribute('aria-expanded', o); document.documentElement.style.overflow = o ? 'hidden' : ''; };
mnav.addEventListener('click', e => { if (e.target.closest('a')) closeNav(); });
addEventListener('keydown', e => { if (e.key === 'Escape') closeNav(); });

/* ---------- hero ---------- */
const H = S.hero || {};
$('#heroTitle').innerHTML = (H.title || []).map((l, li) => `<span class="ln">${l.split(' ').map((w, wi) => `<span class="wd" style="--i:${li * 3 + wi}">${esc(w)}&nbsp;</span>`).join('')}</span>`).join('');
const hp = $('#heroPrimary'), hs = $('#heroSecondary');
if (H.primary) { hp.textContent = H.primary.label; hp.href = H.primary.href; } if (H.secondary) { hs.textContent = H.secondary.label; hs.href = H.secondary.href; }
const hv = $('#heroVideo'); let vi = 0; const vids = H.videos || [];
if (vids.length) {
  hv.poster = H.poster || ''; hv.src = vids[0]; hv.loop = vids.length === 1;
  hv.addEventListener('ended', () => { vi = (vi + 1) % vids.length; hv.src = vids[vi]; hv.play().catch(() => {}); });
  hv.play().catch(() => {});
} else if (H.poster) hv.poster = H.poster;
const vc = $('#vidCtl'); vc.onclick = () => { if (hv.paused) { hv.play(); vc.textContent = '❚❚'; vc.setAttribute('aria-label', 'Pause video'); } else { hv.pause(); vc.textContent = '▶'; vc.setAttribute('aria-label', 'Play video'); } };
if (!vids.length) vc.style.display = 'none';
const statHTML = (s, tag = 'div') => `<${tag} class="stat"><b data-count="${s.value}" data-suffix="${esc(s.suffix || '')}">0</b><span>${esc(s.label)}</span></${tag}>`;
$('#heroStats').innerHTML = (S.stats || []).map(s => statHTML(s)).join('');
$('#marquee').innerHTML = [0, 1].map(() => (S.partners || []).map(p => `<span>${esc(p)}</span>`).join('')).join('');

/* ---------- about ---------- */
const A = S.about || {};
$('#aboutImg1').src = A.image || ''; $('#aboutImg2').src = A.image2 || '';
$('#aboutText').innerHTML = (A.text || []).map(t => `<p>${esc(t)}</p>`).join('');
$('#aboutPoints').innerHTML = (A.points || []).map(t => `<li>${esc(t)}</li>`).join('');
if (S.stats?.[0]) { const b = $('.badge-circle b'); b.dataset.count = S.stats[0].value; $('.badge-circle span').innerHTML = esc(S.stats[0].label).replace(' ', '<br>'); }

/* ---------- services / process / amenities ---------- */
$('#serviceCards').innerHTML = (S.services || []).map((s, i) => `<div class="svc rv" style="--d:${i % 3 * .1}s">${ic(s.icon)}<h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></div>`).join('');
$('#timeline').insertAdjacentHTML('beforeend', (S.process || []).map((s, i) => `<div class="step rv" data-n="${i + 1}"><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></div>`).join(''));
$('#amenGrid').innerHTML = (S.amenities || []).map((a, i) => `<div class="amen rv" style="--d:${i % 4 * .08}s">${ic(a.icon)}<b>${esc(a.title)}</b></div>`).join('');

/* ---------- overlays (shared) ---------- */
let openStack = [];
function openOv(el) { el.classList.add('open'); el.setAttribute('aria-hidden', 'false'); openStack.push(el); document.documentElement.style.overflow = 'hidden'; const x = $('[data-close]', el); x && x.focus({ preventScroll: true }); }
function closeOv(el) { el = el || openStack[openStack.length - 1]; if (!el) return; el.classList.remove('open'); el.setAttribute('aria-hidden', 'true'); openStack = openStack.filter(o => o !== el); if (!openStack.length) document.documentElement.style.overflow = ''; if (el.id === 'videoModal') $('#modalVideo').pause(); }
$$('.overlay').forEach(o => o.addEventListener('click', e => { if (e.target.closest('[data-close]') || e.target === o) closeOv(o); }));
addEventListener('keydown', e => { if (e.key === 'Escape') closeOv(); if ($('#lightbox').classList.contains('open')) { if (e.key === 'ArrowRight') lb.go(1); if (e.key === 'ArrowLeft') lb.go(-1); } });

/* ---------- portfolio ---------- */
const cats = ['All', ...new Set(P.map(p => p.category).filter(Boolean))];
let pfCat = 'All'; const rail = $('#rail');
const sKey = p => String(p.status || '').split(' ')[0];
const cardHTML = (p, i = 0) => `<article class="card" data-id="${esc(p.id)}" tabindex="0" data-cursor="View" style="--i:${i}" aria-label="${esc(p.title)}"><img src="${esc(p.images?.[0] || '')}" alt="${esc(p.title)}" loading="lazy" draggable="false"><div class="tag"><i class="s-${esc(sKey(p))}">${esc(p.status)}</i><i>${esc(p.category)}</i></div><span class="go">↗</span><div class="meta"><h3>${esc(p.title)}</h3><p><span>${esc(p.location)}</span><span>${esc(p.year)}</span></p></div></article>`;
const chipsHTML = (cur) => cats.map(c => `<button class="${c === cur ? 'on' : ''}" data-cat="${esc(c)}">${esc(c)}</button>`).join('');
function renderRail() {
  const list = pfCat === 'All' ? P : P.filter(p => p.category === pfCat);
  rail.innerHTML = list.map((p, i) => cardHTML(p, i)).join(''); rail.scrollLeft = 0;
  $('#pfTotal').textContent = String(list.length).padStart(2, '0'); $('#pfAll').textContent = `(${P.length})`; railScroll();
}
function railScroll() {
  const max = rail.scrollWidth - rail.clientWidth, r = max > 0 ? rail.scrollLeft / max : 0, n = $$('.card', rail).length;
  $('#railBar').style.width = (10 + 90 * r) + '%'; $('#pfNow').textContent = String(Math.min(n, Math.round(r * (n - 1)) + 1)).padStart(2, '0');
}
$('#pfChips').innerHTML = chipsHTML(pfCat);
$('#pfChips').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; pfCat = b.dataset.cat; $$('#pfChips button').forEach(x => x.classList.toggle('on', x === b)); renderRail(); });
rail.addEventListener('scroll', () => requestAnimationFrame(railScroll), { passive: true });
$('#railPrev').onclick = () => rail.scrollBy({ left: -($('.card', rail)?.offsetWidth + 22 || 320), behavior: 'smooth' });
$('#railNext').onclick = () => rail.scrollBy({ left: ($('.card', rail)?.offsetWidth + 22 || 320), behavior: 'smooth' });
let drag = null, dragged = false;
rail.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; drag = { x: e.clientX, l: rail.scrollLeft }; dragged = false; });
addEventListener('pointermove', e => { if (!drag) return; const dx = e.clientX - drag.x; if (Math.abs(dx) > 6) { dragged = true; rail.classList.add('drag'); } rail.scrollLeft = drag.l - dx; });
addEventListener('pointerup', () => { if (drag) { drag = null; rail.classList.remove('drag'); } });
const cardOpen = e => { const c = e.target.closest('.card'); if (!c || dragged) { dragged = false; return; } lb.open(c.dataset.id); };
rail.addEventListener('click', cardOpen);
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.classList?.contains('card')) lb.open(e.target.dataset.id); });
renderRail();

/* gallery overlay: filter + search + load more (page never grows) */
const G = { cat: 'All', q: '', st: '', n: 12 }; const gGrid = $('#gGrid');
$('#gChips').innerHTML = chipsHTML('All');
function gList() { const q = G.q.trim().toLowerCase(); return P.filter(p => (G.cat === 'All' || p.category === G.cat) && (!G.st || p.status === G.st) && (!q || [p.title, p.location, p.category, p.description].join(' ').toLowerCase().includes(q))); }
function renderG(reset = true) {
  if (reset) G.n = 12; const l = gList(); gGrid.innerHTML = l.slice(0, G.n).map((p, i) => cardHTML(p, i % 12)).join('') || '<p class="empty">No projects match your search.</p>';
  $('#gCount').textContent = `${l.length} of ${P.length}`; $('#gMore').style.display = l.length > G.n ? '' : 'none';
}
$('#openGallery').onclick = () => { renderG(); openOv($('#gallery')); };
$('#gChips').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; G.cat = b.dataset.cat; $$('#gChips button').forEach(x => x.classList.toggle('on', x === b)); renderG(); });
$('#gSearch').addEventListener('input', e => { G.q = e.target.value; renderG(); }); $('#gStatus').addEventListener('change', e => { G.st = e.target.value; renderG(); });
$('#gMore').onclick = () => { G.n += 12; renderG(false); };
gGrid.addEventListener('click', e => { const c = e.target.closest('.card'); if (c) lb.open(c.dataset.id); });

/* lightbox */
const lb = (() => {
  let slides = [], i = 0, cur = null; const stage = $('#lbStage'), th = $('#lbThumbs');
  const show = n => { i = (n + slides.length) % slides.length; $$('#lbStage>*').forEach((el, k) => { el.classList.toggle('on', k === i); if (el.tagName === 'VIDEO') { k === i ? el.play().catch(() => {}) : el.pause(); } }); $$('#lbThumbs button').forEach((b, k) => b.classList.toggle('on', k === i)); };
  const api = {
    go: d => show(i + d),
    open(id) {
      const p = P.find(x => x.id === id); if (!p) return; cur = p;
      slides = [...(p.video ? [{ v: p.video, t: p.images?.[0] }] : []), ...(p.images || []).map(s => ({ i: s, t: s }))];
      stage.innerHTML = slides.map(s => s.v ? `<video src="${esc(s.v)}" muted loop playsinline poster="${esc(s.t || '')}"></video>` : `<img src="${esc(s.i)}" alt="${esc(p.title)}">`).join('');
      th.innerHTML = slides.map((s, k) => `<button aria-label="Slide ${k + 1}"><img src="${esc(s.t || s.i)}" alt=""></button>`).join('');
      $('#lbPrev').style.display = $('#lbNext').style.display = slides.length > 1 ? '' : 'none';
      const f = (a, b) => b ? `<div><span>${a}</span><b>${esc(b)}</b></div>` : '';
      $('#lbInfo').innerHTML = `<p class="loc">${esc(p.location)} · ${esc(p.category)}</p><h3>${esc(p.title)}</h3><p>${esc(p.description)}</p><div class="facts">${f('Status', p.status)}${f('Handover', p.year)}${f('Scale', p.size)}${f('Units', p.units)}${f('Price', p.price)}${f('Category', p.category)}</div><div class="feat">${(p.features || []).map(x => `<i>${esc(x)}</i>`).join('')}</div><div class="row"><button class="btn magnetic" id="lbEnq">Enquire about this project</button><button class="btn btn-ghost" id="lbAsk">Ask ${esc(S.chatbot?.name || 'Aria')}</button></div>`;
      $('#lbEnq').onclick = () => { closeOv($('#lightbox')); closeOv($('#gallery')); enquire(p); };
      $('#lbAsk').onclick = () => { closeOv($('#lightbox')); closeOv($('#gallery')); window.CHAT && window.CHAT.open(`Tell me about ${p.title}`); };
      openOv($('#lightbox')); show(0); $('#lightbox').scrollTop = 0;
    }
  };
  th.addEventListener('click', e => { const b = e.target.closest('button'); if (b) show([...th.children].indexOf(b)); });
  $('#lbPrev').onclick = () => show(i - 1); $('#lbNext').onclick = () => show(i + 1);
  let tx = 0; stage.addEventListener('touchstart', e => tx = e.touches[0].clientX, { passive: true }); stage.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 40) show(i + (dx < 0 ? 1 : -1)); });
  return api;
})();
function enquire(p) { const sel = $('#interestSel'); if (sel) { const o = [...sel.options].find(x => x.value === p.category); if (o) sel.value = o.value; } const m = $('#leadForm [name=message]'); if (m) m.value = `I'd like more information about ${p.title} (${p.location}).`; $('#contact').scrollIntoView({ behavior: 'smooth' }); }

/* ---------- residences / unit explorer ---------- */
const U = S.residences || []; let uCur = 0;
$('#unitTabs').innerHTML = U.map((u, i) => `<button class="${i ? '' : 'on'}" data-i="${i}">${esc(u.name)}</button>`).join('');
function renderUnit() {
  const u = U[uCur]; if (!u) return;
  const rooms = u.rooms.map((r, i) => `<g><rect x="${r[1]}" y="${r[2]}" width="${r[3]}" height="${r[4]}" rx="1" style="--i:${i}"/><text x="${r[1] + r[3] / 2}" y="${r[2] + r[4] / 2 + 1}" style="--i:${i}">${esc(r[0])}</text></g>`).join('');
  $('#unitCard').innerHTML = `<div class="plan"><svg viewBox="0 0 100 66" role="img" aria-label="${esc(u.name)} floor plan">${rooms}</svg></div><div class="unit-info"><h3>${esc(u.name)}</h3><div class="spec"><div><b>${esc(u.area)}</b><span>Area</span></div><div><b>${esc(u.beds)}</b><span>Bedrooms</span></div><div><b>${esc(u.baths)}</b><span>Baths</span></div></div><div class="price">${esc(u.price)}</div><div class="row"><a class="btn magnetic" href="#contact">Enquire now</a>${S.brochure ? `<a class="btn btn-ghost" href="${esc(S.brochure)}" download>Download brochure</a>` : ''}</div></div>`;
}
$('#unitTabs').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; uCur = +b.dataset.i; $$('#unitTabs button').forEach(x => x.classList.toggle('on', x === b)); renderUnit(); });
renderUnit();

/* ---------- tour video ---------- */
$('#tourPoster').src = H.poster || '';
const playTour = () => { const v = $('#modalVideo'); v.src = S.tourVideo || (vids[0] || ''); openOv($('#videoModal')); v.play().catch(() => {}); };
$('#tourFrame').onclick = playTour; $('#tourFrame').onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); playTour(); } };
if (!vids.length && !S.tourVideo) $('#tour').style.display = 'none';

/* ---------- location ---------- */
const L = S.location || {};
$('#distList').innerHTML = (L.points || []).map(p => `<li><span>${esc(p[0])}</span><span>${esc(p[1])}</span></li>`).join('');
if (L.lat != null) { const z = L.zoom || .05, b = [L.lon - z, L.lat - z * .6, L.lon + z, L.lat + z * .6].join(','); $('#mapFrame').src = `https://www.openstreetmap.org/export/embed.html?bbox=${b}&layer=mapnik&marker=${L.lat},${L.lon}`; }

/* ---------- testimonials ---------- */
const T = S.testimonials || [];
$('#testiStage').innerHTML = T.map((t, i) => `<div class="tq ${i ? '' : 'on'}"><blockquote>${esc(t.text)}</blockquote><b>${esc(t.name)}</b><span>${esc(t.role)}</span></div>`).join('');
$('#testiDots').innerHTML = T.map((t, i) => `<button class="${i ? '' : 'on'}" aria-label="Testimonial ${i + 1}"></button>`).join('');
let ti = 0, tt; const showT = n => { ti = (n + T.length) % T.length; $$('.tq').forEach((e, i) => e.classList.toggle('on', i === ti)); $$('#testiDots button').forEach((e, i) => e.classList.toggle('on', i === ti)); clearInterval(tt); if (!reduce && T.length > 1) tt = setInterval(() => showT(ti + 1), 7000); };
$('#testiDots').addEventListener('click', e => { const b = e.target.closest('button'); if (b) showT([...b.parentNode.children].indexOf(b)); }); showT(0);

/* ---------- team / faq / contact ---------- */
$('#teamGrid').innerHTML = (S.team || []).map((m, i) => `<div class="tm rv" style="--d:${i * .08}s"><div class="ph">${m.photo ? `<img src="${esc(m.photo)}" alt="${esc(m.name)}" loading="lazy">` : ic('user')}</div><b>${esc(m.name)}</b><span>${esc(m.role)}</span></div>`).join('');
$('#faqList').innerHTML = (S.faqs || []).map((f, i) => `<details class="rv" style="--d:${i * .06}s"><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('');
const C = S.contact || {}, waN = String(C.whatsapp || '').replace(/\D/g, '');
$('#contactList').innerHTML = [['pin', 'Office', esc(C.address)], ['phone', 'Phone', `<a href="tel:${esc(String(C.phone).replace(/[^+\d]/g, ''))}">${esc(C.phone)}</a>`], ['wa', 'WhatsApp', `<a href="https://wa.me/${waN}" target="_blank" rel="noopener">Chat on WhatsApp</a>`], ['mail', 'Email', `<a href="mailto:${esc(C.email)}">${esc(C.email)}</a>`], ['clock', 'Hours', esc(C.hours)]].map(r => `<li>${ic(r[0])}<div><small>${r[1]}</small>${r[2]}</div></li>`).join('');
$('#interestSel').innerHTML = ['General enquiry', ...cats.filter(c => c !== 'All')].map(c => `<option>${esc(c)}</option>`).join('');
function saveLead(l) {
  l.date = new Date().toISOString(); l.page = location.href;
  try { const a = JSON.parse(localStorage.getItem('leads') || '[]'); a.push(l); localStorage.setItem('leads', JSON.stringify(a.slice(-200))); } catch (e) { }
  if (S.leadEndpoint) fetch(S.leadEndpoint, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(l) }).catch(() => { });
}
$('#leadForm').addEventListener('submit', e => {
  e.preventDefault(); const f = e.target, d = Object.fromEntries(new FormData(f)), note = $('#formNote');
  if (d.website) return; if (!d.name.trim() || d.phone.replace(/\D/g, '').length < 7) { note.style.color = '#ff9b9b'; note.textContent = 'Please enter your name and a valid phone number.'; return; }
  delete d.website; d.source = 'contact-form'; saveLead(d); note.style.color = ''; note.innerHTML = `Thank you, ${esc(d.name.split(' ')[0])}! An advisor will contact you shortly. ` + (waN ? `<a href="https://wa.me/${waN}?text=${encodeURIComponent('Hello, I just sent an enquiry on your website. My name is ' + d.name)}" target="_blank" rel="noopener" style="text-decoration:underline">Message us on WhatsApp</a>` : ''); f.reset();
});

/* ---------- motion: reveal, counters, parallax, header, cursor, magnetic ---------- */
const io = new IntersectionObserver(es => es.forEach(en => { if (!en.isIntersecting) return; en.target.classList.add('in'); io.unobserve(en.target); }), { threshold: .12, rootMargin: '0px 0px -6% 0px' });
$$('.rv,.rv-img').forEach(n => io.observe(n));
const count = el => { const to = +el.dataset.count, suf = el.dataset.suffix || '', t0 = performance.now(), d = 1900; const f = t => { const p = clamp((t - t0) / d), v = Math.round(to * (p >= 1 ? 1 : 1 - Math.pow(2, -10 * p))); el.innerHTML = v.toLocaleString() + (suf ? `<em>${esc(suf)}</em>` : ''); if (p < 1) requestAnimationFrame(f); }; reduce ? (el.innerHTML = to.toLocaleString() + (suf ? `<em>${esc(suf)}</em>` : '')) : requestAnimationFrame(f); };
const cio = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { count(en.target); cio.unobserve(en.target); } }), { threshold: .6 });
$$('[data-count]').forEach(n => cio.observe(n));
const header = $('#header'), prog = $('#progress'), par = $$('[data-parallax]'), tl = $('#timeline'), tlFill = $('#tlFill'), secs = $$('main section[id]'), navA = $$('#nav a');
let lastY = scrollY, tick = false;
function onScroll() {
  tick = false; const y = scrollY, vh = innerHeight, h = document.documentElement.scrollHeight - vh;
  prog.style.width = (h > 0 ? y / h * 100 : 0) + '%'; header.classList.toggle('solid', y > 40); header.classList.toggle('hide', y > lastY && y > 320 && !mnav.classList.contains('open')); lastY = y;
  if (!reduce) par.forEach(n => { const r = n.getBoundingClientRect(); if (r.bottom < -100 || r.top > vh + 100) return; n.style.translate = `0 ${(r.top + r.height / 2 - vh / 2) * -parseFloat(n.dataset.parallax)}px`; });
  const r = tl.getBoundingClientRect(); tlFill.style.height = clamp((vh * .62 - r.top) / r.height) * 100 + '%';
  let cur = ''; secs.forEach(s => { if (s.getBoundingClientRect().top < vh * .4) cur = '#' + s.id; }); navA.forEach(a => a.classList.toggle('on', a.getAttribute('href') === cur));
  hv.style.transform = `scale(1.06) translateY(${Math.min(y, vh) * .08}px)`;
}
addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(onScroll); } }, { passive: true }); addEventListener('resize', onScroll); onScroll();
if (fine && !reduce) {
  const cu = $('#cursor'), sp = $('span', cu); let cx = innerWidth / 2, cy = innerHeight / 2, tx = cx, ty = cy;
  addEventListener('pointermove', e => { tx = e.clientX; ty = e.clientY; const t = e.target.closest?.('[data-cursor]'); cu.classList.toggle('big', !!t); if (t) sp.textContent = t.dataset.cursor; else sp.textContent = ''; });
  (function loop() { cx += (tx - cx) * .2; cy += (ty - cy) * .2; cu.style.transform = `translate(${cx}px,${cy}px)`; requestAnimationFrame(loop); })();
  $$('.magnetic').forEach(b => { b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .22}px,${(e.clientY - r.top - r.height / 2) * .3}px)`; }); b.addEventListener('pointerleave', () => b.style.transform = ''); });
}

/* ---------- loader + 3D hero ---------- */
const boot = () => { $('#loader').classList.add('done'); $('#heroTitle').classList.add('go'); $$('.hero .rv').forEach(n => n.classList.add('in')); };
Promise.race([new Promise(r => addEventListener('load', r, { once: true })), new Promise(r => setTimeout(r, 2500))]).then(() => setTimeout(boot, 650));
if (H.enable3D !== false) import('./hero3d.js').then(m => m.init($('#hero3d'), { accent: S.theme?.accent, accent2: S.theme?.accent2 })).catch(() => { });

window.APP = { openProject: id => lb.open(id), saveLead, projects: P, enquire };
})();
