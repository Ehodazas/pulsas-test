// PULSAS. The logo's four bars are the system: hero columns, doors to the pages, class progress, visits a week, page changes.
// One script for every page: each part starts only where its markup exists. Copy: content.ts, markup: pages.ts.
import './fonts.css';
import './style.css';
import { coaches, coachById } from '../src/data/coaches';
import { formatById } from '../src/data/formats';
import { levelLabel } from '../src/data/sessions';
import { spotsText, tx } from '../src/lib/i18n';
import { inSentence, onTimePasses, partOf, statusOf, suitsNewcomer, upcoming, whenText, type Occurrence } from '../src/lib/schedule';
import { $, $$, esc, prefersReducedMotion as calm } from '../src/lib/util';
import { initRegistration, openRegistration } from '../src/sections/registration';
import { initPlan, refreshPlan } from './plan';
import { INOUT, ORDER, phone } from './shared';
import { initTimetable, refresh } from './timetable';

const has = (sel: string) => !!document.querySelector(sel);
const mouse = matchMedia('(hover: hover) and (pointer: fine)');
const closest = (e: Event, s: string) => (e.target as HTMLElement).closest<HTMLElement>(s);

/* ---------- Home: nearest class; the two narrow hero columns follow the mouse like level meters ---------- */
let nearId = '';
const near = () => {
  const o = upcoming(suitsNewcomer, 1)[0];
  if (o?.id === nearId) return; // nothing new: keep the button (and its focus) as it is
  nearId = o?.id ?? '';
  const box = $('[data-near]');
  if (!o) { box.textContent = ''; return; }
  const f = formatById(o.session.format);
  const book = tx('Registruotis', 'Book');
  box.innerHTML = `<p>${tx('Artimiausia laisva vieta', 'Next free spot')}<strong>${whenText(o.date).split(',')[0]}, ${o.session.start}, ${esc(f.short)}</strong></p><button class="btn btn-s btn-l" type="button" aria-label="${book}: ${esc(f.full)}, ${whenText(o.date)}, ${o.session.start}">${book}</button>`;
  $('button', box).addEventListener('click', (e) => openRegistration({ kind: 'session', occ: o }, e.currentTarget as HTMLElement));
};
function initMeters() {
  if (calm() || !mouse.matches) return;
  const [a, b] = [$('.c1'), $('.c2')];
  $('.hero').addEventListener('pointermove', (e) => {
    const x = e.clientX / innerWidth - 0.5;
    const y = e.clientY / innerHeight - 0.5;
    a.style.translate = `0 ${(y * 90 + x * 40).toFixed(1)}px`;
    b.style.translate = `0 ${(y * -70 + x * 50).toFixed(1)}px`;
  });
  $('.hero').addEventListener('pointerleave', () => { a.style.translate = b.style.translate = ''; });
}

/* ---------- Columns: one is open, the others are narrow (coaches, doors). Only transform and clip-path move. ---------- */
function columns(root: HTMLElement, share: () => number, gap: number) {
  const all = $$(':scope > *', root);
  let open = 0;
  const place = () => {
    const pad = getComputedStyle(root);
    const W = root.clientWidth - parseFloat(pad.paddingLeft) - parseFloat(pad.paddingRight) - gap * (all.length - 1);
    const wide = W * share();
    const thin = (W - wide) / (all.length - 1);
    let x = 0;
    root.style.setProperty('--thin', `${thin}px`);
    all.forEach((el, i) => {
      const w = i === open ? wide : thin;
      el.style.width = `${wide}px`;
      el.style.transform = `translateX(${x}px)`;
      el.style.clipPath = `inset(0 ${wide - w}px 0 0)`;
      $('img', el).style.transform = `translateX(${-(wide - w) / 2}px)`;
      el.classList.toggle('open', i === open);
      x += w + gap;
    });
  };
  return { all, place, set: (i: number) => { open = i; place(); } };
}
function initDoors() {
  const root = $('[data-doors]');
  const c = columns(root, () => 0.46, 8);
  const layout = () => {
    root.classList.toggle('live', !phone.matches);
    if (!phone.matches) return c.place();
    c.all.forEach((el) => { el.removeAttribute('style'); $('img', el).removeAttribute('style'); });
  };
  c.all.forEach((el, i) => {
    el.addEventListener('pointerenter', () => { if (mouse.matches && !phone.matches) c.set(i); });
    el.addEventListener('focus', () => { if (!phone.matches) c.set(i); });
    // The open photo leans gently towards the mouse
    el.addEventListener('pointermove', (e) => { if (!calm() && mouse.matches) { const r = root.getBoundingClientRect(); $('.pic', el).style.translate = `${(((e.clientX - r.left) / r.width - 0.5) * -36).toFixed(1)}px ${(((e.clientY - r.top) / r.height - 0.5) * -20).toFixed(1)}px`; } });
    el.addEventListener('pointerleave', () => { $('.pic', el).style.translate = ''; });
  });
  new ResizeObserver(() => requestAnimationFrame(layout)).observe(root);
}

/* ---------- Classes page: pinned on desktop, swiped on phones; the four bars show where you are ---------- */
let step = () => {};
function initFour() {
  const four = $('.four');
  const items = $$('[data-k]', four);
  const bars = $$('.prog i', four);
  const kl = $('.kl', four);
  const wide = matchMedia('(min-width: 961px) and (min-height: 700px)');
  const isPinned = () => four.classList.contains('pinned');
  let active = -1;
  let shown = 0;
  let busy = false;
  let shots: HTMLElement[] = [];
  let curtain: HTMLElement[] = [];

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
    items.forEach((el, k) => { el.classList.toggle('on', k === i); $('[data-go]', el).setAttribute('aria-current', String(k === i)); $('.k-body', el).toggleAttribute('inert', isPinned() && k !== i); });
    bars.forEach((b, k) => b.classList.toggle('on', k <= i));
    if (isPinned() && shots.length) void change();
  }
  const track = () => four.offsetHeight - innerHeight;
  const go = (i: number, behavior: ScrollBehavior) => scrollTo({ top: four.offsetTop + (track() * (i + 0.5)) / 4, behavior });
  step = () => { if (isPinned()) setActive(Math.min(3, Math.max(0, Math.floor((-four.getBoundingClientRect().top / Math.max(1, track())) * 4)))); };
  function setPinned() {
    const pin = wide.matches && !calm();
    four.classList.toggle('pinned', pin);
    if (pin && !shots.length) {
      $('[data-frame]').innerHTML = ORDER.map((id, i) => `<div ${i ? 'hidden' : ''}>${$(`#${id} img`).outerHTML.replace(/alt="[^"]*"/, 'alt=""')}</div>`).join('') + '<span class="curtain"><i></i><i></i><i></i><i></i></span>';
      shots = $$('[data-frame] > div');
      curtain = $$('.curtain i');
    }
    // Without the pinned photo the names have nothing to switch, so they are plain headings
    items.forEach((el) => { $('.k-body', el).removeAttribute('inert'); $<HTMLButtonElement>('[data-go]', el).disabled = !pin; });
    active = -1;
    if (pin) step();
    else setActive(0);
  }
  four.addEventListener('click', (e) => { const b = closest(e, '[data-go]'); if (b && isPinned()) go(Number(b.dataset.go), 'smooth'); });
  kl.addEventListener('scroll', () => { if (!isPinned()) setActive(Math.min(3, Math.round((kl.scrollLeft / Math.max(1, kl.scrollWidth - kl.clientWidth)) * 3))); }, { passive: true });
  wide.addEventListener('change', setPinned);
  setPinned();
  const linked = ORDER.findIndex((id) => `#${id}` === location.hash);
  if (linked >= 0 && isPinned()) go(linked, 'instant' as ScrollBehavior);
}

/* ---------- Coaches page ---------- */
function initCrew() {
  const c = columns($('[data-trio]'), () => (phone.matches ? 0.44 : 0.56), 6);
  const set = (i: number) => {
    c.set(i);
    c.all.forEach((b, k) => b.setAttribute('aria-pressed', String(k === i)));
    $$('[data-coach-card]').forEach((card, k) => { card.hidden = k !== i; });
    const o = upcoming((s) => s.coach === coaches[i].id, 1)[0];
    $(`[data-next="${coaches[i].id}"]`).innerHTML = o ? `<b>${tx('Artimiausia', 'Next class')}:</b> ${esc(inSentence(whenText(o.date)))}, ${o.session.start}, ${esc(formatById(o.session.format).full)}. ${spotsText(o.left)}.` : '';
  };
  $('[data-trio]').addEventListener('click', (e) => { const b = closest(e, '[data-c]'); if (b) set(Number(b.dataset.c)); });
  new ResizeObserver(() => requestAnimationFrame(c.place)).observe($('[data-trio]'));
  set(0);
}

/* ---------- Free first class ---------- */
let offers: Occurrence[] = [];
function slots() {
  const g = $<HTMLSelectElement>('[data-t-goal]').value;
  const pt = $<HTMLSelectElement>('[data-t-part]').value;
  const book = tx('Registruotis', 'Book');
  offers = upcoming((s) => (g === 'all' ? suitsNewcomer(s) : s.format === g && s.level !== 'pazengusiems') && (pt === 'all' || partOf(s.start) === pt), 3);
  $('[data-slots]').innerHTML = offers.length
    ? offers.map((o) => `<li><p><strong>${whenText(o.date)}, ${o.session.start}</strong><br>${esc(formatById(o.session.format).full)}<br>${esc(coachById(o.session.coach).name)}, ${esc(levelLabel(o.session.level).toLowerCase())}, ${spotsText(o.left).toLowerCase()}</p><button class="btn btn-s" type="button" data-offer="${o.id}" aria-label="${book} ${tx('nemokamai', 'for free')}: ${esc(formatById(o.session.format).full)}, ${whenText(o.date)}, ${o.session.start}">${book}</button></li>`).join('')
    : `<li><p><strong>${tx('Tokiu metu laisvų treniruočių nėra.', 'There are no free classes at that time.')}</strong><br>${tx('Pasirink kitą laiką arba tikslą.', 'Choose another time or goal.')}</p></li>`;
}
function initFirst() {
  $('[data-t-goal]').innerHTML = `<option value="all">${tx('dar nežinau', 'not sure yet')}</option>${ORDER.map((id) => `<option value="${id}">${esc(formatById(id).goal.toLowerCase())}</option>`).join('')}`;
  $('.first .ask').addEventListener('change', slots);
  $('[data-slots]').addEventListener('click', (e) => { const b = closest(e, '[data-offer]'); const o = b && offers.find((x) => x.id === b.dataset.offer); if (o) openRegistration({ kind: 'session', occ: o, firstFree: true }, b); });
  slots();
}

/* ---------- Contacts page: the map code and pictures load when the map comes near ---------- */
function initMap() {
  const box = $('[data-map]');
  $('[data-ask]').addEventListener('click', (e) => openRegistration({ kind: 'question' }, e.currentTarget as HTMLElement));
  const seenMap = new IntersectionObserver((es) => {
    if (!es.some((e) => e.isIntersecting)) return;
    seenMap.disconnect();
    import('./map').then((m) => m.openMap(box)).catch(() => { box.textContent = tx('Žemėlapio įkelti nepavyko. Atidaryk jį nuoroda apačioje.', 'The map could not be loaded. Use the link below.'); });
  }, { rootMargin: '200px' });
  seenMap.observe(box);
}

/* ---------- Every page: header, menu, footer, scroll ---------- */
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
addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) { setMenu(false); burger.focus(); } });
$$('[data-seam]').forEach((el) => { el.innerHTML = [9, 4, 4, 9, 9, 4, 4, 9].map((w, i) => `<i style="flex:${w};--i:${[2, 0, 5, 1, 4, 7, 3, 6][i]}"></i>`).join(''); });
$('[data-question]').addEventListener('click', (e) => openRegistration({ kind: 'question' }, e.currentTarget as HTMLElement));

// Windows and phones often have animations switched off system-wide; the visitor can decide for this site
const toggle = $('[data-motion-toggle]');
toggle.textContent = calm() ? tx('Įjungti animacijas', 'Turn animations on') : tx('Išjungti animacijas', 'Turn animations off');
toggle.addEventListener('click', () => { try { localStorage.setItem('motion', calm() ? 'full' : 'less'); } catch { /* private mode: nothing to remember */ } location.reload(); });

const dock = $('[data-dock]');
let past = false;
const seen = new Set<Element>();
const setDock = () => dock.classList.toggle('on', past && !seen.size);
const io = new IntersectionObserver((es) => { es.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target))); setDock(); }, { threshold: 0.12 });
$$('.first, .foot').forEach((el) => io.observe(el));
const sticky = hero.classList.contains('hero');
// The home hero stays while the page slides over it; a hero taller than the screen first scrolls to its end.
const pinHero = () => { if (sticky) hero.style.top = `${Math.min(0, innerHeight - hero.offsetHeight)}px`; };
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
    if (y > hero.offsetHeight - 80 !== past) { past = !past; setDock(); }
    hero.classList.toggle('gone', y > hero.offsetHeight + 40);
    step();
  });
};
addEventListener('scroll', onScroll, { passive: true });
new ResizeObserver(pinHero).observe(hero);
addEventListener('resize', () => { pinHero(); step(); });

/* ---------- Start: the first screen needs no script; the rest is set up in small steps so taps are never blocked ---------- */
const steps = [
  initRegistration, onScroll,
  ...(has('.hero') ? [near, initMeters, initDoors] : []), ...(has('.tt') ? [initTimetable] : []), ...(has('.four') ? [initFour] : []),
  ...(has('.cost') ? [initPlan] : []), ...(has('.trio') ? [initCrew] : []), ...(has('.first') ? [initFirst] : []), ...(has('[data-map]') ? [initMap] : []),
];
const next = () => { steps.shift()?.(); if (steps.length) setTimeout(next); else document.documentElement.dataset.ready = ''; };
requestAnimationFrame(() => setTimeout(next));
onTimePasses(() => {
  if (has('.hero')) near();
  if (has('.first')) slots();
  if (has('.tt')) refresh();
  if (has('.cost')) refreshPlan((o) => statusOf(o) === 'open');
});
