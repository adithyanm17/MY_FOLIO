import { createRoom } from './room.js';

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const stops = $$('.stop'), nav = $('#nav'), menu = $('.menu'), motion = matchMedia('(prefers-reduced-motion: reduce)');
let room = null;

// ---------- choices: the page and the room always show the same thing
const press = (buttons, on) => buttons.forEach(b => b.setAttribute('aria-pressed', String(b === on)));
const show = (items, on) => items.forEach(i => i.classList.toggle('on', i === on));
function skill(i) { const b = $$('[data-skill]'); press(b, b[i]); room?.skill(i); }
function busStop(i) { press($$('[data-stop]'), $(`[data-stop="${i}"]`)); show($$('[data-stop-text]'), $(`[data-stop-text="${i}"]`)); room?.busStop(i); }
function project(id) {
  const b = $(`[data-project="${id}"]`); if (!b) return; const s = b.closest('.stop');
  press($$('[data-project]', s), b); show($$('[data-detail]', s), $(`[data-detail="${id}"]`)); room?.pick(id);
  const strip = b.parentElement; if (strip.scrollWidth > strip.clientWidth) strip.scrollTo({ left: b.offsetLeft - strip.offsetLeft - 20, behavior: 'smooth' });
}
function flipCard() { room?.flipCard(); const f = $('#flip'); f.textContent = f.textContent === 'Turn the card over' ? 'Turn it back' : 'Turn the card over'; }
function mail(view) { press($$('[data-mail]'), $(`[data-mail="${view}"]`)); show($$('[data-view]'), $(`[data-view="${view}"]`)); }
$$('[data-skill]').forEach((b, i) => { b.onclick = () => skill(i); b.onpointerenter = e => { if (e.pointerType === 'mouse') skill(i); }; });
$$('[data-stop]').forEach((b, i) => { b.onclick = () => busStop(i); });
$$('[data-project]').forEach(b => { b.onclick = () => project(b.dataset.project); });
$$('[data-mail]').forEach(b => { b.onclick = () => mail(b.dataset.mail); });
$('#flip').onclick = flipCard;
busStop(0); project('manufacturing'); project('bhudha'); mail('new');

// ---------- scrolling moves the camera: it rests while a stop is held, and travels between stops
function progress() {
  const y = scrollY, vh = innerHeight; let p = 0;
  stops.forEach((s, i) => { const from = s.offsetTop, to = from + s.offsetHeight - vh; if (y >= from) { p = i; const next = stops[i + 1]; if (next && y > to) p = i + Math.min(1, (y - to) / Math.max(1, next.offsetTop - to)); } });
  return p;
}
const links = $$('a[href^="#"]', nav);
function scrolled() {
  const p = progress(), at = Math.round(p); room?.go(motion.matches ? at : p);
  const id = stops[at].id, group = { travels: 'projects', workshop: 'projects' }[id] || id;
  links.forEach(a => a.hash === '#' + group ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
}
addEventListener('scroll', scrolled, { passive: true }); addEventListener('resize', scrolled);

const closeMenu = () => { nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); };
menu.onclick = () => menu.setAttribute('aria-expanded', String(nav.classList.toggle('open')));
nav.addEventListener('click', e => { if (e.target.closest('a')) closeMenu(); });
addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { closeMenu(); menu.focus(); } });

// ---------- message
const address = 'adithyanm45@gmail.com', status = $('#status');
$('#form').addEventListener('submit', e => {
  e.preventDefault(); const f = e.target.elements;
  location.href = `mailto:${address}?subject=${encodeURIComponent(f.subject.value.trim())}&body=${encodeURIComponent(f.body.value.trim() + '\n\n' + f.name.value.trim())}`;
  status.textContent = `Your draft is ready to send in your email app. If nothing opened, write to ${address}.`;
});
$('#copy').onclick = async () => { try { await navigator.clipboard.writeText(address); status.textContent = 'Address copied.'; } catch { status.textContent = `My address is ${address}.`; } };

// ---------- the room
function picked(id) {
  if (id.startsWith('skill:')) skill(+id.slice(6)); else if (id.startsWith('stop:')) busStop(+id.slice(5));
  else if (id === 'travels') busStop(($$('[data-stop]').findIndex(b => b.getAttribute('aria-pressed') === 'true') + 1) % 5);
  else if (id === 'card') flipCard(); else project(id);
}
const free = e => !e.target.closest?.('.panel,.mail,.bar,.go');
(async () => {
  try {
    await Promise.all([document.fonts.load('700 40px "Anek Latin"'), document.fonts.load('500 40px "Anek Latin"'), document.fonts.load('40px Kalam')]).catch(() => {});
    const skills = $$('[data-skill]').map(b => ({ name: $('b', b).textContent, items: $('span', b).textContent.split(', ') }));
    room = await createRoom($('#room'), { skills, onPick: picked, still: motion.matches });
  } catch (error) { console.warn('3D view unavailable:', error); document.documentElement.classList.add('flat'); return; }
  room.jump(motion.matches ? Math.round(progress()) : progress()); scrolled();
  addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const id = free(e) ? room.pointer(e.clientX, e.clientY) : (room.leave(), null); document.documentElement.classList.toggle('can-pick', !!id && id !== 'person'); });
  addEventListener('click', e => { if (free(e)) room.click(e.clientX, e.clientY); });
  motion.addEventListener('change', () => { room.setStill(motion.matches); scrolled(); });
  if (location.hostname === 'localhost') window.__room = room;
})();
