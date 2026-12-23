// PULSAS. The logo's four bars are the system: hero columns, class progress, visits a week, section seams.
// Dates, spots, booking rules, prices and the booking form come from the shared site modules in /src.
import './fonts/fonts.css';
import './style.css';
import { coaches, coachById, type CoachId } from '../src/data/coaches';
import { formatById, type FormatId } from '../src/data/formats';
import { arrival, faq, studio } from '../src/data/studio';
import { levelLabel } from '../src/data/sessions';
import { spotsText } from '../src/lib/i18n';
import { inSentence, onTimePasses, partOf, statusOf, suitsNewcomer, upcoming, whenText, type Occurrence } from '../src/lib/schedule';
import { $, $$, esc, prefersReducedMotion as calm } from '../src/lib/util';
import { initRegistration, openRegistration } from '../src/sections/registration';
import { initPlan, refreshPlan } from './plan';
import { INOUT, ORDER } from './shared';
import { initTimetable, refresh, toTimetable } from './timetable';

/* ---------- Hero ---------- */
const near = () => {
  const o = upcoming(suitsNewcomer, 1)[0];
  $('[data-near]').textContent = o ? `Artimiausia laisva treniruotė: ${inSentence(whenText(o.date))}, ${o.session.start}.` : '';
};

/* ---------- Four classes: pinned on desktop, swiped on phones; the four bars show where you are ---------- */
const FLOW: Record<FormatId, string> = {
  mobility: '10 min apšilimas, 25 min sąnarių mobilumas, 15 min tempimas ir kvėpavimas.',
  functional: '10 min apšilimas, 35 min darbas stotelėmis, 10 min tempimas.',
  strength: '15 min apšilimas ir technika, 40 min pagrindinio pratimo serijos, 5 min tempimas.',
  hiit: '10 min apšilimas, 28 min intervalai, 7 min atsistatymas.',
};
const ALT: Record<FormatId, string> = {
  mobility: 'Klientė tempiasi ant kilimėlio, treneris stebi šalia', functional: 'Klientė ir treneris ridena didelę padangą', strength: 'Klientė laiko štangą ant pečių', hiit: 'Klientė šokinėja per šokdynę, treneris ją ragina',
};
const pic = (id: FormatId, extra = '') => `<img src="./img/${id}-1200.webp" srcset="./img/${id}-640.webp 640w, ./img/${id}-1200.webp 1200w" width="1200" height="1125" loading="lazy" ${extra}>`;
const four = $('.four');
const list = $('[data-kindlist]');
list.innerHTML = `<div class="prog" aria-hidden="true">${ORDER.map(() => '<i></i>').join('')}</div><div class="kl">${ORDER.map((id, i) => { const f = formatById(id); return `<article data-k="${id}"><figure>${pic(id, `sizes="78vw" alt="${ALT[id]}"`)}</figure><h3><button type="button" data-go="${i}">${esc(f.full)}</button></h3><div class="k-body"><div><p>${esc(f.lead)}. ${f.duration} min, intensyvumas ${esc(f.intensityLabel.toLowerCase())}.</p><p>${FLOW[id]}</p><button class="lnk" type="button" data-find="${id}">Rasti laiką</button></div></div></article>`; }).join('')}</div>`;
const items = $$('[data-k]', list);
const bars = $$('.prog i', list);
const pinned = matchMedia('(min-width: 961px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)');
let active = -1;
let shots: HTMLElement[] = [];
let curtain: HTMLElement[] = [];
let shown = 0;
let busy = false;

/** Four petrol bars close over the photo, the photo changes behind them, the bars leave. Nobody is ever shown in slices. */
async function change() {
  if (busy) return;
  busy = true;
  while (shown !== active) {
    const run = (from: string, to: string, origin: string) => Promise.all(curtain.map((b, i) => { b.style.transformOrigin = origin; return b.animate([{ transform: from }, { transform: to }], { duration: 240, delay: i * 38, easing: INOUT, fill: 'both' }).finished; }));
    await run('scaleY(0)', 'scaleY(1.01)', 'bottom').catch(() => {});
    shots[shown].hidden = true;
    shown = active;
    shots[shown].hidden = false;
    await run('scaleY(1.01)', 'scaleY(0)', 'top').catch(() => {});
  }
  busy = false;
}
function setActive(i: number) {
  if (i === active) return;
  active = i;
  items.forEach((el, k) => { el.classList.toggle('on', k === i); $('[data-go]', el).setAttribute('aria-current', String(k === i)); $('.k-body', el).toggleAttribute('inert', four.classList.contains('pinned') && k !== i); });
  bars.forEach((b, k) => b.classList.toggle('on', k <= i));
  if (four.classList.contains('pinned') && shots.length) void change();
}
const track = () => four.offsetHeight - innerHeight;
function step() {
  if (!four.classList.contains('pinned')) return;
  const p = -four.getBoundingClientRect().top / Math.max(1, track());
  setActive(Math.min(3, Math.max(0, Math.floor(p * 4))));
}
function setPinned() {
  four.classList.toggle('pinned', pinned.matches);
  if (pinned.matches && !shots.length) {
    $('[data-frame]').innerHTML = ORDER.map((id, i) => `<div ${i ? 'hidden' : ''}>${pic(id, 'sizes="56vw" alt=""')}</div>`).join('') + '<span class="curtain"><i></i><i></i><i></i><i></i></span>';
    shots = $$('[data-frame] > div');
    curtain = $$('.curtain i');
  }
  // Without the pinned photo the names have nothing to switch, so they are plain headings
  items.forEach((el) => { $('.k-body', el).removeAttribute('inert'); $<HTMLButtonElement>('[data-go]', el).disabled = !pinned.matches; });
  active = -1;
  if (pinned.matches) step();
  else setActive(0);
}
list.addEventListener('click', (e) => {
  const q = (s: string) => (e.target as HTMLElement).closest<HTMLElement>(s);
  const find = q('[data-find]');
  const go = q('[data-go]');
  if (find) return toTimetable({ fmt: find.dataset.find as FormatId });
  if (!go) return;
  const i = Number(go.dataset.go);
  if (four.classList.contains('pinned')) scrollTo({ top: four.offsetTop + (track() * (i + 0.5)) / 4, behavior: 'smooth' });
  else items[i].scrollIntoView({ inline: 'start', block: 'nearest', behavior: calm() ? 'auto' : 'smooth' });
});
$('.kl', list).addEventListener('scroll', (e) => { const el = e.target as HTMLElement; if (!four.classList.contains('pinned')) setActive(Math.min(3, Math.round((el.scrollLeft / Math.max(1, el.scrollWidth - el.clientWidth)) * 3))); }, { passive: true });
pinned.addEventListener('change', setPinned);

/* ---------- Coaches: three columns, the chosen one opens ---------- */
let who = 1;
const trio = $('[data-trio]');
trio.innerHTML = coaches.map((c, i) => `<button type="button" data-c="${i}" class="${c.id}"><img src="./img/coach-${c.id}-640.webp" width="640" height="853" loading="lazy" alt=""><span class="vh">${esc(c.name)}, ${esc(c.role.toLowerCase())}</span></button>`).join('');
function crew() {
  const gap = 6;
  const W = trio.clientWidth - gap * 2;
  const open = W * 0.56;
  const thin = (W - open) / 2;
  let x = 0;
  $$('button', trio).forEach((b, i) => {
    const w = i === who ? open : thin;
    b.style.width = `${open}px`;
    b.style.transform = `translateX(${x}px)`;
    b.style.clipPath = `inset(0 ${open - w}px 0 0)`;
    $('img', b).style.transform = `translateX(${-(open - w) / 2}px)`;
    b.setAttribute('aria-pressed', String(i === who));
    x += w + gap;
  });
  const c = coaches[who];
  $('[data-who]').innerHTML = `<h3>${esc(c.name)}</h3><p class="role">${esc(c.role)}</p><p>${esc(c.bio)}</p><button class="lnk" type="button" data-coach-go="${c.id}">Šio trenerio treniruotės</button>`;
}
trio.addEventListener('click', (e) => { const b = (e.target as HTMLElement).closest<HTMLElement>('[data-c]'); if (b) { who = Number(b.dataset.c); crew(); } });
$('[data-who]').addEventListener('click', (e) => { const b = (e.target as HTMLElement).closest<HTMLElement>('[data-coach-go]'); if (b) toTimetable({ coach: b.dataset.coachGo as CoachId }); });

/* ---------- Free first class ---------- */
$('[data-t-goal]').innerHTML = `<option value="all">dar nežinau</option>${ORDER.map((id) => `<option value="${id}">${esc(formatById(id).goal.toLowerCase())}</option>`).join('')}`;
let offers: Occurrence[] = [];
function slots() {
  const g = $<HTMLSelectElement>('[data-t-goal]').value;
  const pt = $<HTMLSelectElement>('[data-t-part]').value;
  offers = upcoming((s) => (g === 'all' ? suitsNewcomer(s) : s.format === g && s.level !== 'pazengusiems') && (pt === 'all' || partOf(s.start) === pt), 3);
  $('[data-slots]').innerHTML = offers.length
    ? offers.map((o) => `<li><p><strong>${whenText(o.date)}, ${o.session.start}</strong><br>${esc(formatById(o.session.format).full)}<br>${esc(coachById(o.session.coach).name)}, ${esc(levelLabel(o.session.level).toLowerCase())}, ${spotsText(o.left).toLowerCase()}</p><button class="btn btn-s" type="button" data-offer="${o.id}" aria-label="Registruotis nemokamai: ${esc(formatById(o.session.format).full)}, ${whenText(o.date)}, ${o.session.start}">Registruotis</button></li>`).join('')
    : '<li><p><strong>Tokiu metu laisvų treniruočių nėra.</strong><br>Pasirink kitą laiką arba tikslą.</p></li>';
}
$('.first .ask').addEventListener('change', slots);
$('[data-slots]').addEventListener('click', (e) => { const b = (e.target as HTMLElement).closest<HTMLElement>('[data-offer]'); const o = b && offers.find((x) => x.id === b.dataset.offer); if (o) openRegistration({ kind: 'session', occ: o, firstFree: true }, b); });

/* ---------- Questions, footer ---------- */
$('[data-steps]').innerHTML = arrival.map((a) => `<li><h3>${esc(a.title)}</h3><p>${esc(a.text)}</p></li>`).join('');
// "Ką atsinešti" and "Kurią treniruotę rinktis" are answered elsewhere on this page
$('[data-faq]').innerHTML = faq.filter((f) => !/^Ką atsinešti|^Kurią treniruotę/.test(f.q)).map((f) => `<details name="faq" class="fold"><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('');
$('[data-hours]').innerHTML = studio.hours.map((h) => `<div><dt>${esc(h.days)}</dt><dd>${esc(h.time)}</dd></div>`).join('');
$('[data-question]').addEventListener('click', (e) => openRegistration({ kind: 'question' }, e.currentTarget as HTMLElement));

/* ---------- Header, menu, scroll ---------- */
const top = $('[data-top]');
const hero = $('[data-hero]');
const burger = $<HTMLButtonElement>('[data-burger]');
const menu = $('[data-menu]');
const setMenu = (on: boolean) => {
  burger.setAttribute('aria-expanded', String(on));
  top.classList.toggle('open', on);
  document.documentElement.classList.toggle('is-locked', on);
  menu.hidden = !on;
  $('main').toggleAttribute('inert', on);
  if (on) $('a', menu).focus();
};
burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
menu.addEventListener('click', (e) => (e.target as HTMLElement).closest('a') && setMenu(false));
addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) { setMenu(false); burger.focus(); } });
$$('[data-seam]').forEach((el) => { el.innerHTML = [9, 4, 4, 9, 9, 4, 4, 9].map((w, i) => `<i style="flex:${w};--i:${[2, 0, 5, 1, 4, 7, 3, 6][i]}"></i>`).join(''); });

const dock = $('[data-dock]');
let pastHero = false;
const seen = new Set<Element>();
const setDock = () => dock.classList.toggle('on', pastHero && !seen.size);
const io = new IntersectionObserver((es) => { es.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target))); setDock(); }, { threshold: 0.12 });
[$('#pirmas'), $('.foot')].forEach((el) => io.observe(el));
// The hero stays while the timetable slides over it; a hero taller than the screen first scrolls to its end.
const pinHero = () => { hero.style.top = `${Math.min(0, innerHeight - hero.offsetHeight)}px`; };
// Tabbing back into the covered hero brings it back into view
hero.addEventListener('focusin', () => { if (scrollY > 80) scrollTo({ top: 0, behavior: 'auto' }); });
let queued = false;
const onScroll = () => {
  if (queued) return;
  queued = true;
  requestAnimationFrame(() => {
    queued = false;
    const y = scrollY;
    top.classList.toggle('solid', y > 40);
    if (y > hero.offsetHeight - 80 !== pastHero) { pastHero = !pastHero; setDock(); }
    hero.classList.toggle('gone', y > hero.offsetHeight + 40);
    step();
  });
};
addEventListener('scroll', onScroll, { passive: true });
new ResizeObserver(pinHero).observe(hero);
addEventListener('resize', () => { pinHero(); step(); });

/* ---------- Start: the hero needs no script; the rest is set up in small steps so taps are never blocked ---------- */
const steps = [initRegistration, near, initTimetable, setPinned, onScroll, initPlan, slots, () => new ResizeObserver(crew).observe(trio)];
const next = () => { steps.shift()?.(); if (steps.length) setTimeout(next); };
requestAnimationFrame(() => setTimeout(next));
const used = () => document.documentElement.classList.add('used');
for (const e of ['pointerdown', 'keydown', 'scroll', 'wheel', 'touchstart']) addEventListener(e, used, { once: true, passive: true, capture: true });
if (location.hash) { used(); document.getElementById(location.hash.slice(1))?.scrollIntoView(); }
onTimePasses(() => { near(); slots(); refresh(); refreshPlan((o) => statusOf(o) === 'open'); });
