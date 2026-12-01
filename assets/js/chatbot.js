/* Rule-based property chatbot with lead capture. No paid API needed.
   Edit data/site.config.js -> chatbot.intents to change what it says. */
(() => {
'use strict';
const S = window.SITE || {}, B = S.chatbot || {}, P = window.PROJECTS || [];
const $ = s => document.querySelector(s);
const fab = $('#chatFab'), box = $('#chat'), log = $('#chatLog'), chipsEl = $('#chatChips'), form = $('#chatForm'), input = $('#chatInput');
if (!fab || !box) return;
$('#chatName').textContent = B.name || 'Assistant'; $('#chatSub').textContent = B.subtitle || ''; $('#chatAv').textContent = (B.name || 'A')[0];
let opened = false, flow = null, lead = {}, last = '';
const wait = ms => new Promise(r => setTimeout(r, ms));
const scroll = () => { log.scrollTop = log.scrollHeight; };
function add(text, who = 'bot', html = false) {
  const d = document.createElement('div'); d.className = 'msg ' + who;
  if (html) d.innerHTML = text; else d.textContent = text; log.appendChild(d); scroll(); return d;
}
async function say(text, opts = {}) {
  const t = document.createElement('div'); t.className = 'msg bot typing'; t.innerHTML = '<i></i><i></i><i></i>'; log.appendChild(t); scroll();
  await wait(Math.min(900, 350 + text.length * 8)); t.remove(); add(text, 'bot', opts.html);
}
function chips(list = []) {
  chipsEl.innerHTML = ''; list.forEach(c => { const b = document.createElement('button'); b.type = 'button'; b.textContent = c; b.onclick = () => send(c); chipsEl.appendChild(b); });
}
function open(msg) {
  box.classList.add('open'); box.setAttribute('aria-hidden', 'false'); fab.style.transform = 'scale(0)';
  if (!opened) { opened = true; say(B.welcome || 'Hello!').then(() => chips(B.chips)); }
  setTimeout(() => input.focus({ preventScroll: true }), 400); if (msg) send(msg);
}
function close() { box.classList.remove('open'); box.setAttribute('aria-hidden', 'true'); fab.style.transform = ''; }
fab.onclick = () => open(); $('#chatClose').onclick = close;
window.CHAT = { open, close };
setTimeout(() => { if (!opened && !sessionStorage.getItem('chatNudge')) { sessionStorage.setItem('chatNudge', '1'); fab.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.15)' }, { transform: 'scale(1)' }], { duration: 900, iterations: 3 }); } }, 9000);

const norm = s => ' ' + s.toLowerCase().replace(/[^a-z0-9\u0600-\u06ff ]/g, ' ').replace(/\s+/g, ' ').trim() + ' ';
function matchIntent(t) {
  let best = null, score = 0; (B.intents || []).forEach(it => { let s = 0; it.keys.forEach(k => { if (t.includes(k.length < 4 && !k.endsWith(' ') ? ' ' + k + ' ' : k.toLowerCase())) s += k.length > 5 ? 2 : 1; }); if (s > score) { score = s; best = it; } });
  return best;
}
function matchProject(t) { return P.find(p => t.includes(p.title.toLowerCase())) || P.find(p => p.title.toLowerCase().split(' ').filter(w => w.length > 4).some(w => t.includes(' ' + w + ' ') || t.includes(w))); }
function miniCard(p) {
  const d = document.createElement('div'); d.className = 'mini'; d.innerHTML = `<img alt=""><div><b></b><small></small></div>`; d.querySelector('img').src = p.images[0]; d.querySelector('b').textContent = p.title; d.querySelector('small').textContent = `${p.location} · ${p.status}`;
  d.onclick = () => { close(); window.APP.openProject(p.id); }; log.appendChild(d); scroll();
}
async function showProjects(list) { await say(list.length > 1 ? 'Here are some of our projects — tap one for details:' : 'Here are the details:'); list.slice(0, 4).forEach(miniCard); await wait(200); chips(['Prices & payment plans', 'Book a site visit']); }
function waLink(msg) { const n = String(S.contact?.whatsapp || '').replace(/\D/g, ''); return `https://wa.me/${n}?text=${encodeURIComponent(msg)}`; }
const cats = [...new Set(P.map(p => p.category))];

async function startLead(reason) { flow = 'name'; lead = { source: 'chatbot', topic: reason || last }; await say('May I have your full name?'); chips([]); }
async function leadStep(text) {
  if (flow === 'name') { if (text.trim().length < 2) return say('Please type your name.'); lead.name = text.trim(); flow = 'phone'; return say(`Nice to meet you, ${lead.name.split(' ')[0]}! What is the best phone / WhatsApp number to reach you?`); }
  if (flow === 'phone') { if (text.replace(/\D/g, '').length < 7) return say('That number looks incomplete — please include your country code.'); lead.phone = text.trim(); flow = 'interest'; await say('What are you most interested in?'); return chips([...cats, 'Not sure yet']); }
  if (flow === 'interest') { lead.interest = text.trim(); flow = null; window.APP.saveLead(lead); chips([]);
    await say(`Thank you, ${lead.name.split(' ')[0]}! Your request is recorded and a senior advisor will contact you shortly.`);
    add(`<a href="${waLink(`Hello, I'm ${lead.name}. I'm interested in ${lead.interest}.`)}" target="_blank" rel="noopener">Continue on WhatsApp →</a>`, 'bot', true); return chips(['View projects', 'Contact the team']); }
}
async function reply(text) {
  const t = norm(text);
  if (flow) return leadStep(text);
  const pr = matchProject(t); if (pr && !/book|visit/.test(t)) { last = pr.title; return showProjects([pr]); }
  if (/view projects|our projects|projects|portfolio|show.*(project|propert)|listings/.test(t)) return showProjects(P.filter(p => p.status !== 'Completed').concat(P).slice(0, 4));
  if (/home to live|invest|commercial space/.test(t) && t.length < 28) { const c = /commercial/.test(t) ? 'Commercial' : 'Residential'; await say(`Great choice. Here are some ${c.toLowerCase()} options:`); P.filter(p => p.category === c).slice(0, 3).forEach(miniCard); return chips(['Prices & payment plans', 'Book a site visit']); }
  const it = matchIntent(t);
  if (!it) { await say(B.fallback || 'Sorry, I did not understand.'); return chips(['View projects', 'Book a site visit', 'Contact the team']); }
  await say(it.reply);
  if (it.contact) { const c = S.contact || {}; add(`📞 ${c.phone}\n✉️ ${c.email}\n🕘 ${c.hours}\n<a href="${waLink('Hello! I would like some information.')}" target="_blank" rel="noopener">Chat on WhatsApp →</a>`.replace(/\n/g, '<br>'), 'bot', true); }
  if (it.jump) { const el = document.querySelector(it.jump); el && setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 400); }
  if (it.lead) return startLead(it.keys[0]);
  chips(it.chips || B.chips);
}
async function send(text) { text = String(text).trim(); if (!text) return; input.value = ''; add(text, 'me'); chips([]); await reply(text); }
form.addEventListener('submit', e => { e.preventDefault(); send(input.value); });
addEventListener('keydown', e => { if (e.key === 'Escape' && box.classList.contains('open')) close(); });
})();
