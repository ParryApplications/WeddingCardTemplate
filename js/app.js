import config from './config.js';
import guests from './guests.js';
import { normalizeQuery, normalizeId, normalizePhone } from './lookup.js';

const $ = (sel, root = document) => root.querySelector(sel);
const STORE_KEY = 'wedding.guestKey';

const state = { guest: null, events: [], musicWanted: false, cdTimer: null, failures: 0, lockedUntil: 0 };

// ---------- helpers ----------
const get = (obj, path) => path.split('.').reduce((o, k) => (o == null ? o : o[k]), obj);
const el = (tag, cls, text) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text != null) n.textContent = text;
  return n;
};
const fmt = (opts) => new Intl.DateTimeFormat('en-IN', { timeZone: config.timeZone, ...opts });
const fmtDate = fmt({ weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
const fmtDay = fmt({ day: 'numeric' });
const fmtMonth = fmt({ month: 'short' });
const fmtTime = fmt({ hour: 'numeric', minute: '2-digit', hour12: true });
const prefersReducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

function dateRangeLabel(events) {
  const starts = events.map((e) => new Date(e.start)).sort((a, b) => a - b);
  const first = starts[0], last = starts[starts.length - 1];
  const day = (d) => fmt({ day: 'numeric' }).format(d);
  const month = (d) => fmt({ month: 'long' }).format(d);
  const year = (d) => fmt({ year: 'numeric' }).format(d);
  if (month(first) === month(last) && day(first) === day(last)) return `${day(first)} ${month(first)} ${year(first)}`;
  if (month(first) === month(last)) return `${day(first)} – ${day(last)} ${month(first)} ${year(first)}`;
  return `${day(first)} ${month(first)} – ${day(last)} ${month(last)} ${year(last)}`;
}

// Renders "Mr. A\n& Mrs. B" as one line per parent, with a styled ampersand.
function renderParents(node, text) {
  node.replaceChildren(...String(text).split('\n').map((raw) => {
    const line = el('span', 'pn');
    const t = raw.trim();
    if (t.startsWith('&')) {
      line.append(el('i', 'pn__amp', '&'), document.createTextNode(' ' + t.slice(1).trim()));
      line.classList.add('pn--and');
    } else line.textContent = t;
    return line;
  }));
}

// ---------- static content from config ----------
function bindStatic() {
  document.querySelectorAll('[data-bind]').forEach((n) => {
    const v = get(config, n.dataset.bind);
    if (v != null) n.textContent = v;
  });
  document.querySelectorAll('[data-parents]').forEach((n) => renderParents(n, get(config, n.dataset.parents) ?? ''));
  document.title = `Wedding Invitation · ${config.bride.name} & ${config.groom.name}`;
  $('#entryTitle').replaceChildren(`${config.bride.name} `, el('span', null, '&'), ` ${config.groom.name}`);
  $('#storyText').textContent = config.story;
  $('#bridePerson').replaceChildren(...personNodes(config.bride));
  $('#groomPerson').replaceChildren(...personNodes(config.groom));
  document.querySelectorAll('#viewWelcome strong').forEach((s) => (s.textContent = `${config.bride.name} & ${config.groom.name}`));
  $('#bgMusic').src = config.music;
}

function personNodes(p) {
  let frame;
  if (p.photo) {
    frame = el('div', 'avatar avatar--photo');
    const img = el('img');
    img.src = p.photo; img.alt = p.name; img.loading = 'lazy'; img.decoding = 'async';
    frame.append(img);
  } else {
    frame = el('div', 'avatar avatar--mono', p.name.trim()[0].toUpperCase());
    frame.setAttribute('aria-hidden', 'true');
  }
  const cap = el('figcaption');
  const parents = el('p', 'person__parents');
  renderParents(parents, p.parents);
  cap.append(el('h3', 'person__name', p.name), el('p', 'person__rel', p.relation), parents);
  return [frame, cap];
}

// ---------- guest lookup ----------
const guestIndex = new Map();
for (const g of guests) {
  for (const k of [normalizeId(g.id), ...[].concat(g.phone || []).map(normalizePhone)]) {
    if (!k) continue;
    if (guestIndex.has(k)) console.warn('Duplicate guest key (run scripts/check.mjs):', k);
    else guestIndex.set(k, g);
  }
}

function lookup(raw) {
  const key = normalizeQuery(raw);
  if (!key) return { status: 'invalid' };
  const data = guestIndex.get(key);
  return data ? { status: 'ok', data, id: data.id } : { status: 'missing' };
}

function setError(msg) { $('#lookupError').textContent = msg || ''; }

async function onSubmit(e) {
  e.preventDefault();
  const now = Date.now();
  if (now < state.lockedUntil) {
    setError(`Too many attempts. Please wait ${Math.ceil((state.lockedUntil - now) / 1000)}s.`);
    return;
  }
  // Start audio synchronously inside the submit gesture (required by iOS/Safari);
  // the lookup below is async and would otherwise lose the user-activation.
  const music = primeMusic();
  const btn = $('#lookupBtn');
  btn.disabled = true; btn.textContent = 'Searching…'; setError('');
  const r = lookup($('#lookupInput').value);
  btn.disabled = false; btn.textContent = 'Find my invitation';

  if (r.status === 'ok') {
    state.failures = 0;
    try { localStorage.setItem(STORE_KEY, r.id); } catch { /* private mode */ }
    showWelcome(r.data);
    music.then((ok) => { if (ok) fadeTo(0.7, 1500); });
    return;
  }
  music.then((ok) => { if (ok) stopMusic(); });
  const msgs = {
    invalid: 'Please enter a valid 10-digit phone number or your invitation ID.',
    missing: "We couldn't find an invitation for those details. Please check and try again."
  };
  setError(msgs[r.status]);
  if (r.status === 'missing' && ++state.failures >= 5) {
    state.lockedUntil = Date.now() + 15000; state.failures = 0;
  }
  $('#lookupInput').focus();
}

// ---------- entry flow ----------
function showWelcome(guest) {
  state.guest = guest;
  $('#welcomeName').textContent = guest.name;
  $('#viewLookup').hidden = true;
  $('#viewWelcome').hidden = false;
  $('#openBtn').focus({ preventScroll: true });
}

function resetGuest() {
  try { localStorage.removeItem(STORE_KEY); } catch { /* ignore */ }
  history.replaceState(null, '', location.pathname);
  stopMusic();
  clearInterval(state.cdTimer);
  state.guest = null;
  $('#invitation').hidden = true;
  $('#musicBtn').hidden = true;
  $('#entry').hidden = false;
  document.body.classList.add('is-locked');
  $('#viewWelcome').hidden = true;
  $('#viewLookup').hidden = false;
  $('#lookupInput').value = '';
  $('#lookupInput').focus();
}

function openInvitation() {
  renderGuest(state.guest);
  $('#entry').hidden = true;
  $('#invitation').hidden = false;
  $('#musicBtn').hidden = false;
  document.body.classList.remove('is-locked');
  window.scrollTo(0, 0);
  if (audio.paused) startMusic(); // already playing if it was started by the lookup
  observeReveals();
}

// ---------- render personalised content ----------
function renderGuest(g) {
  const invited = (g.events || []);
  state.events = (invited.length ? config.events.filter((e) => invited.includes(e.id)) : [...config.events])
    .sort((a, b) => new Date(a.start) - new Date(b.start));

  $('[data-guest="name"]').textContent = g.name;
  $('#guestMessage').textContent = g.message || config.defaultMessage;
  $('#vipBadge').hidden = !g.vip;
  const count = $('#guestCount');
  count.hidden = !g.guests;
  // if (g.guests) count.textContent = `This invitation admits ${g.guests} ${g.guests === 1 ? 'guest' : 'guests'}.`;

  $('#heroDates').textContent = dateRangeLabel(state.events);
  const cities = [...new Set(state.events.map((e) => (e.address || '').split(',').pop().trim()).filter(Boolean))];
  $('#heroPlace').textContent = cities.join(' · ');
  $('#eventsSub').textContent = state.events.length === 1
    ? 'We would be honoured by your presence'
    : 'You are invited to the following celebrations';

  renderEvents();
  startCountdown();
  setupRSVP();
}

function renderEvents() {
  const list = $('#eventList');
  list.replaceChildren(...state.events.map((ev) => {
    const s = new Date(ev.start), e = new Date(ev.end);
    const li = el('li', 'event');
    const date = el('div', 'event__date');
    date.append(el('b', null, fmtDay.format(s)), el('span', null, fmtMonth.format(s)));
    const body = el('div', 'event__body');
    body.append(
      el('h3', 'event__name', ev.name),
      el('p', 'event__time', `${fmtDate.format(s)} · ${fmtTime.format(s)}${ev.endLabel ? ' – ' + ev.endLabel : ev.end ? ' – ' + fmtTime.format(e) : ''}`),
      el('p', 'event__venue', ev.venue),
    );
    if (ev.address) body.append(el('p', 'event__addr', ev.address));
    if (ev.dress) body.append(el('p', 'event__dress', `Dress: ${ev.dress}`));
    const actions = el('div', 'event__actions');
    const map = el('a', 'chip', 'Directions');
    map.href = ev.mapUrl; map.target = '_blank'; map.rel = 'noopener noreferrer';
    const cal = el('button', 'chip', 'Add to calendar');
    cal.type = 'button';
    cal.addEventListener('click', () => downloadICS(ev));
    actions.append(map, cal);
    body.append(actions);
    if (config.foodLabel && ev.food !== false) body.append(foodSticker(config.foodLabel));
    li.append(date, body);
    return li;
  }));
}

function foodSticker(label) {
  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24'); svg.setAttribute('width', '16'); svg.setAttribute('height', '16');
  svg.setAttribute('aria-hidden', 'true');
  const path = document.createElementNS(NS, 'path');
  path.setAttribute('fill', 'currentColor');
  path.setAttribute('d', 'M7 2v9a2 2 0 0 0 1.5 1.94V22h2v-9.06A2 2 0 0 0 12 11V2h-1.5v6h-1V2H8v6H7.5V2H7zm9.5 0C14.6 3.4 14 6 14 8.5c0 2 .9 3.2 2.5 3.5V22h2V2h-2z');
  svg.append(path);
  const tag = el('p', 'sticker');
  tag.append(svg, document.createTextNode(label));
  return tag;
}

// ---------- calendar (.ics) ----------
function downloadICS(ev) {
  const utc = (d) => new Date(d).toISOString().replace(/[-:]|\.\d{3}/g, '');
  const esc = (t) => String(t).replace(/([,;\\])/g, '\\$1').replace(/\n/g, '\\n');
  const title = `${ev.name} – ${config.bride.name} & ${config.groom.name}`;
  const lines = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Wedding Invitation//EN', 'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${ev.id}-${utc(ev.start)}@wedding-invitation`,
    `DTSTAMP:${utc(new Date())}`,
    `DTSTART:${utc(ev.start)}`,
    `DTEND:${utc(ev.end || new Date(new Date(ev.start).getTime() + 3 * 3600e3))}`,
    `SUMMARY:${esc(title)}`,
    `LOCATION:${esc([ev.venue, ev.address].filter(Boolean).join(', '))}`,
    `URL:${ev.mapUrl}`,
    'BEGIN:VALARM', 'TRIGGER:-P1D', 'ACTION:DISPLAY', `DESCRIPTION:${esc(title)} is tomorrow`, 'END:VALARM',
    'END:VEVENT', 'END:VCALENDAR'
  ];
  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
  const a = el('a');
  a.href = URL.createObjectURL(blob);
  a.download = `${ev.id}.ics`;
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

// ---------- countdown ----------
function startCountdown() {
  clearInterval(state.cdTimer);
  const section = $('#countdownSection');
  const target = new Date(state.events[0].start).getTime();
  const tick = () => {
    let diff = target - Date.now();
    if (diff <= 0) { section.hidden = true; clearInterval(state.cdTimer); return; }
    section.hidden = false;
    const d = Math.floor(diff / 864e5); diff -= d * 864e5;
    const h = Math.floor(diff / 36e5); diff -= h * 36e5;
    const m = Math.floor(diff / 6e4); diff -= m * 6e4;
    $('#cdDays').textContent = d; $('#cdHours').textContent = String(h).padStart(2, '0');
    $('#cdMins').textContent = String(m).padStart(2, '0'); $('#cdSecs').textContent = String(Math.floor(diff / 1000)).padStart(2, '0');
  };
  tick();
  state.cdTimer = setInterval(tick, 1000);
}

// ---------- RSVP ----------
function setupRSVP() {
  const { whatsapp, email, deadline } = config.rsvp;
  const g = state.guest;
  const who = g.guests ? `${g.name} (${g.guests} ${g.guests === 1 ? 'guest' : 'guests'})` : g.name;
  const couple = `${config.bride.name} & ${config.groom.name}`;
  const text = (yes) => yes
    ? `Namaste! ${who} will joyfully attend the wedding celebrations of ${couple}. We look forward to being with you!`
    : `Namaste! ${who} regret that we are unable to attend the wedding of ${couple}. We send our love and best wishes.`;

  if (deadline) $('#rsvpLead').textContent = `Kindly reply by ${deadline}.`;
  const yes = $('#rsvpYes'), no = $('#rsvpNo');
  yes.hidden = no.hidden = !whatsapp;
  if (whatsapp) {
    yes.href = `https://wa.me/${whatsapp}?text=${encodeURIComponent(text(true))}`;
    no.href = `https://wa.me/${whatsapp}?text=${encodeURIComponent(text(false))}`;
  }
  $('#rsvpEmailWrap').hidden = !email;
  if (email) {
    $('#rsvpEmail').href = `mailto:${email}?subject=${encodeURIComponent('Wedding RSVP – ' + g.name)}&body=${encodeURIComponent(text(true))}`;
  }
  $('#rsvp').hidden = !whatsapp && !email;
}

// ---------- music ----------
const audio = $('#bgMusic');
audio.loop = true; // seamless repeat for the whole visit
let fadeTimer;
function fadeTo(target, ms, done) {
  clearInterval(fadeTimer);
  const steps = 20, start = audio.volume;
  let i = 0;
  fadeTimer = setInterval(() => {
    i++;
    audio.volume = Math.min(1, Math.max(0, start + ((target - start) * i) / steps));
    if (i >= steps) { clearInterval(fadeTimer); done?.(); }
  }, ms / steps);
}
function syncMusicBtn() {
  const playing = !audio.paused;
  const b = $('#musicBtn');
  b.classList.toggle('is-playing', playing);
  b.setAttribute('aria-pressed', String(playing));
  b.setAttribute('aria-label', playing ? 'Pause music' : 'Play music');
}
async function startMusic() {
  state.musicWanted = true;
  try {
    audio.volume = 0;
    await audio.play();
    fadeTo(0.7, 1500);
  } catch { /* blocked or missing file — button stays in "play" state */ }
  syncMusicBtn();
}
/** Begin silent playback inside a user gesture; resolves true if audio is running. */
function primeMusic() {
  audio.loop = true;
  audio.volume = 0;
  state.musicWanted = true;
  return audio.play().then(() => { syncMusicBtn(); return true; })
    .catch(() => { state.musicWanted = false; return false; });
}
function stopMusic() {
  state.musicWanted = false;
  fadeTo(0, 400, () => { audio.pause(); syncMusicBtn(); });
}
document.addEventListener('visibilitychange', () => {
  if (document.hidden) audio.pause();
  else if (state.musicWanted) audio.play().then(syncMusicBtn).catch(() => {});
  syncMusicBtn();
});

// ---------- reveal on scroll ----------
function observeReveals() {
  const items = document.querySelectorAll('.reveal');
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    items.forEach((n) => n.classList.add('in'));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
  }, { threshold: 0.12 });
  items.forEach((n) => io.observe(n));
}

// ---------- init ----------
function init() {
  bindStatic();
  $('#lookupForm').addEventListener('submit', onSubmit);
  $('#openBtn').addEventListener('click', openInvitation);
  $('#notYouBtn').addEventListener('click', resetGuest);
  $('#musicBtn').addEventListener('click', () => (audio.paused ? startMusic() : stopMusic()));
  audio.addEventListener('error', () => { $('#musicBtn').hidden = true; });

  // Direct link (?id= / ?phone=) or remembered visitor
  const params = new URLSearchParams(location.search);
  const direct = params.get('id') || params.get('phone');
  if (direct) {
    const r = lookup(direct);
    if (r.status === 'ok') {
      try { localStorage.setItem(STORE_KEY, r.id); } catch { /* ignore */ }
      history.replaceState(null, '', location.pathname);
      showWelcome(r.data);
      return;
    }
    $('#lookupInput').value = direct;
    setError("We couldn't find that invitation. Please check your details.");
  } else {
    let saved = null;
    try { saved = localStorage.getItem(STORE_KEY); } catch { /* ignore */ }
    const r = saved ? lookup(saved) : null;
    if (r?.status === 'ok') { showWelcome(r.data); return; }
    if (saved) try { localStorage.removeItem(STORE_KEY); } catch { /* ignore */ }
  }
  $('#lookupInput').focus({ preventScroll: true });
}

init();
