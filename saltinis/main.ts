// PULSAS "Ritmo pjūviai" prototype. One rule: a bar always measures something (time, intensity, price).
// Dates, spots, booking rules, prices and the booking form are the real site modules from /src.
import './fonts/onest.css';
import './style.css';
import { coaches, coachById, type CoachId } from '../../src/data/coaches';
import { formatById, formats, type FormatId } from '../../src/data/formats';
import { firstVisit, firstVisitTerms, plans, terms } from '../../src/data/pricing';
import { levelLabel, levels, type Level } from '../../src/data/sessions';
import { arrival, faq, studio } from '../../src/data/studio';
import { spotsText } from '../../src/lib/i18n';
import {
  addDays, BOOKING_DAYS, classesOn, dateText, daysBetween, fullDateText, inSentence, isBookable, mondayOf, onTimePasses, partOf, statusOf, studioNow,
  suitsNewcomer, upcoming, weekdayOf, whenText, type DayPart, type Occurrence,
} from '../../src/lib/schedule';
import { $, $$, DAYS, DAYS_SHORT, endTime, esc, plural, prefersReducedMotion as calm, toMinutes } from '../../src/lib/util';
import { planWeek } from '../../src/sections/planner';
import { initRegistration, openRegistration } from '../../src/sections/registration';

const OUT = 'cubic-bezier(0.23, 1, 0.32, 1)';
const INOUT = 'cubic-bezier(0.77, 0, 0.175, 1)';
const ORDER: FormatId[] = ['mobility', 'functional', 'strength', 'hiit'];
/** Shrinking stagger: the group reads as one wave, not a queue. */
const wave = (i: number, step = 36) => step * i * (1 - Math.min(i, 8) * 0.05);

/* ---------- The mark of each class: how its work is spread over time (strip start, width; 0–24) ---------- */
const CUTS: Record<FormatId, [number, number][]> = {
  mobility: [[0, 9.5], [13.5, 9.5]],
  functional: [[0, 3.4], [6.7, 3.4], [13.4, 3.4], [20.1, 3.4]],
  strength: [[0, 2.3], [3.3, 2.3], [6.6, 2.3], [14.6, 2.3], [17.9, 2.3], [21.2, 2.3]],
  hiit: [[0, 1.5], [3.1, 1.5], [6.2, 1.5], [9.3, 1.5], [12.4, 1.5], [15.5, 1.5], [18.6, 1.5], [21.7, 1.5]],
};
const mark = (id: FormatId) => `<svg class="mark" viewBox="0 0 24 6" preserveAspectRatio="none" aria-hidden="true">${CUTS[id].map(([x, w]) => `<rect x="${x}" width="${w}" height="6"/>`).join('')}</svg>`;

/* ================= Hero: one still photo that opens out of the strips of the logo ================= */
const phone = matchMedia('(max-width: 960px)');
type Rect = [x: number, w: number, h: number];
const poly = (r: Rect[]) => `polygon(${r.map(([x, w, h]) => `${x.toFixed(2)}% 0%,${x.toFixed(2)}% ${h.toFixed(1)}%,${(x + w).toFixed(2)}% ${h.toFixed(1)}%,${(x + w).toFixed(2)}% 0%`).join(',')})`;
const photo = $<HTMLImageElement>('[data-ph]');
const cutHero = () => { photo.style.clipPath = phone.matches ? 'none' : poly([[0, 2.2, 100], [5, 3.4, 100], [11.2, 4.8, 100], [18.6, 81.4, 100]]); };
cutHero();
phone.addEventListener('change', cutHero);
function near() {
  const o = upcoming(suitsNewcomer, 1)[0];
  $('[data-near]').textContent = o ? `Artimiausia laisva: ${inSentence(whenText(o.date))}, ${o.session.start}, ${formatById(o.session.format).name}.` : '';
}
/* ================= Timetable: the day as a time axis ================= */
const A0 = 7 * 60;
const A1 = 21 * 60 + 15;
const at = (m: number) => ((m - A0) / (A1 - A0)) * 100;
let exp = false;
const st = { view: 'day' as 'day' | 'week', date: studioNow().date, fmt: 'all' as FormatId | 'all', level: 'all' as Level | 'all', coach: 'all' as CoachId | 'all', free: false, part: 'all' as DayPart | 'all', sel: '' };
const last = () => addDays(studioNow().date, BOOKING_DAYS);
const fits = (o: Occurrence) =>
  (st.fmt === 'all' || o.session.format === st.fmt) && (st.level === 'all' || o.session.level === st.level) && (st.coach === 'all' || o.session.coach === st.coach) &&
  (st.part === 'all' || partOf(o.session.start) === st.part) && (!st.free || statusOf(o) === 'open');
const good = (o: Occurrence) => fits(o) && isBookable(o);
const better = (o: Occurrence) => good(o) && o.left > 0 && (exp || st.fmt !== 'all' || st.level !== 'all' || suitsNewcomer(o.session));
const nearest = (from = studioNow().date) => {
  for (let d = from; d <= last(); d = addDays(d, 1)) if (classesOn(d).some(good)) return d;
  return null;
};
const closed = (o: Occurrence) => ({ ended: 'Įvyko', closed: 'Registracija baigta', later: `Registracija nuo ${dateText(addDays(o.date, -BOOKING_DAYS))}`, open: '', full: '' })[statusOf(o)];
const count = (n: number) => `${n} ${plural(n, ['treniruotė', 'treniruotės', 'treniruočių'], ['', ''])}`;

const barHtml = (o: Occurrence, i: number) => {
  const s = o.session;
  const f = formatById(s.format);
  const m = toMinutes(s.start);
  const c = closed(o);
  return `<button class="bar ${c ? 'gone' : o.left === 0 ? 'full' : ''} ${fits(o) ? '' : 'off'}" type="button" data-occ="${o.id}" data-date="${o.date}" aria-pressed="${o.id === st.sel}" style="left:${at(m).toFixed(2)}%;width:${((s.duration / (A1 - A0)) * 100).toFixed(2)}%;--h:${52 + f.intensity * 9.6}%;--i:${i}"
    aria-label="${esc(f.name)}, ${fullDateText(o.date)}, ${s.start}. ${c || spotsText(o.left)}"><i></i><b>${s.start}</b><span>${esc(f.name)}</span><em>${c ? (statusOf(o) === 'later' ? '' : c === 'Įvyko' ? c : 'Baigta') : o.left ? (o.left === 1 ? 'Liko 1' : `Liko ${o.left}`) : 'Pilna'}</em></button>`;
};
/** Phones: a day is a plain list with the action in each row; finished classes collapse into one line. */
const listHtml = () => {
  const all = classesOn(st.date).filter(fits);
  const live = all.filter((o) => !['ended', 'closed'].includes(statusOf(o)));
  const gone = all.length - live.length;
  return `<ul class="day-list">${live.map((o) => { const s = o.session; const c = closed(o); return `<li><b>${s.start}</b><p><strong>${esc(formatById(s.format).name)}</strong><br>${esc(coachById(s.coach).name)}, ${esc(levelLabel(s.level).toLowerCase())}<br><span class="${!c && o.left < 3 ? 'low' : ''}">${c || spotsText(o.left)}</span></p>${c ? '' : `<button class="btn btn-s ${o.left ? '' : 'btn-l'}" type="button" data-book="${o.id}" aria-label="${o.left ? 'Registruotis' : 'Į laukiančiųjų sąrašą'}: ${esc(formatById(s.format).name)}, ${s.start}">${o.left ? 'Registruotis' : 'Laukti vietos'}</button>`}</li>`; }).join('')}</ul>${gone ? `<p class="note">Jau įvyko: ${gone}</p>` : ''}`;
};
const chipHtml = (o: Occurrence) => `<button type="button" class="chip ${closed(o) ? 'gone' : o.left ? '' : 'full'} ${fits(o) ? '' : 'off'}" data-occ="${o.id}" aria-pressed="${o.id === st.sel}" aria-label="${esc(formatById(o.session.format).name)}, ${fullDateText(o.date)}, ${o.session.start}. ${closed(o) || spotsText(o.left)}"><b>${o.session.start}</b>${esc(formatById(o.session.format).name)}</button>`;
const hours = () => `<div class="hrs" aria-hidden="true">${[7, 9, 11, 13, 15, 17, 19, 21].map((h) => `<i style="left:${at(h * 60)}%">${h}</i>`).join('')}</div>`;
const ZONES: [DayPart, string, number, number][] = [['ryte', 'Ryte', A0, 660], ['diena', 'Dieną', 660, 1020], ['vakare', 'Vakare', 1020, A1]];

function draw(motion: 'none' | 'day' | 'week' | 'filter' = 'none') {
  const today = studioNow().date;
  const monday = mondayOf(st.date);
  const week = DAYS.map((_, i) => addDays(monday, i));
  $$('[data-view]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.view === st.view)));
  $$('[data-goals] button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.g === st.fmt)));
  $<HTMLButtonElement>('[data-week="-1"]').disabled = monday <= mondayOf(today);
  $<HTMLButtonElement>('[data-week="1"]').disabled = addDays(monday, 7) > last();
  $('[data-days]').innerHTML = week
    .map((d, i) => `<button type="button" data-d="${d}" aria-pressed="${d === st.date}" class="${classesOn(d).some(good) ? '' : 'none'}" aria-label="${fullDateText(d)}${d === today ? ', šiandien' : ''}"><span class="${d === today ? 'is-now' : ''}" data-s="${DAYS_SHORT[i]}">${d === today ? 'Šiandien' : DAYS_SHORT[i]}</span><b>${Number(d.slice(8))}</b></button>`).join('');

  const pool = st.view === 'day' ? classesOn(st.date) : week.flatMap((d) => classesOn(d));
  if (!pool.some((o) => o.id === st.sel && fits(o))) st.sel = (pool.find(better) ?? pool.find(good) ?? pool.find(fits))?.id ?? '';
  const n = pool.filter(fits).length;
  $('[data-stat]').textContent = `${st.view === 'day' ? fullDateText(st.date) : `Savaitė nuo ${dateText(monday)}`}: ${count(n)}`;
  const board = $('[data-board]');
  board.className = `board ${st.view}`;
  const small = phone.matches;
  $('.tt').classList.toggle('as-list', small && st.view === 'day' && n > 0);
  board.innerHTML =
    small
      ? st.view === 'day'
        ? listHtml()
        : week.filter((d) => d >= today).map((d) => `<div class="chips"><h3>${DAYS_SHORT[weekdayOf(d)]} ${Number(d.slice(8))}</h3><div>${classesOn(d).map(chipHtml).join('')}</div></div>`).join('')
      : st.view === 'day'
      ? `<div class="zones">${ZONES.map(([id, l, a, b]) => `<button type="button" data-part="${id}" aria-pressed="${st.part === id}" style="left:${at(a)}%;width:${at(b) - at(a)}%">${l}</button>`).join('')}</div><div class="axis">${classesOn(st.date).map(barHtml).join('')}<span class="cur" aria-hidden="true"></span></div>${hours()}`
      : week.map((d, r) => `<div class="row ${d === today ? 'now' : ''}"><h3>${DAYS[r]}<span>${dateText(d)}</span></h3><div class="axis">${classesOn(d).map(barHtml).join('')}</div></div>`).join('') + `<div class="row"><h3></h3>${hours()}</div>`;
  detail();
  center(motion === 'day' || motion === 'none');
  if (calm()) return;
  if (motion === 'day') $$('.day-list li', board).forEach((el, i) => el.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 220, delay: wave(i, 30), easing: OUT, fill: 'backwards' }));
  if (motion === 'day') $$('.bar i', board).forEach((el, i) => el.animate([{ transform: 'scaleY(0.08)' }, { transform: 'none' }], { duration: 280, delay: wave(i), easing: OUT, fill: 'backwards' }));
  if (motion === 'week') $$('.row, .chips', board).forEach((el, i) => el.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 260, delay: wave(i, 30), easing: OUT, fill: 'backwards' }));
}
let curX: string | null = null;
function detail() {
  const o = classesOn(st.sel.slice(0, 10) || st.date).find((x) => x.id === st.sel);
  $$('.bar, .chip').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.occ === st.sel)));
  const cur = document.querySelector<HTMLElement>('.cur');
  const bar = document.querySelector<HTMLElement>(`.board.day [data-occ="${st.sel}"]`);
  if (cur && bar) {
    const w = cur.parentElement!.clientWidth;
    const to = `translateX(${bar.offsetLeft}px) scaleX(${(bar.offsetWidth / w).toFixed(4)})`;
    if (curX && curX !== to && !calm()) cur.animate([{ transform: curX }, { transform: to }], { duration: 260, easing: INOUT });
    cur.style.transform = to;
    curX = to;
  }
  if (!o) {
    const d = nearest();
    $('[data-det]').innerHTML = `<div><strong>Tokių treniruočių čia nėra</strong><p>${d ? `Artimiausia tinkama: ${inSentence(fullDateText(d))}.` : 'Pabandyk pakeisti filtrus.'}</p></div>${d ? `<button class="btn" type="button" data-goto="${d}">Rodyti šią dieną</button>` : ''}<button class="lnk" type="button" data-clear>Išvalyti filtrus</button>`;
    return;
  }
  const s = o.session;
  const c = closed(o);
  const f = formatById(s.format);
  $('[data-det]').innerHTML = `<div><strong>${esc(f.name)}, ${s.start}–${endTime(s.start, s.duration)}</strong><p>${whenText(o.date)}${s.focus ? `<br>${esc(s.focus)}` : ''}</p></div>
    <p>${esc(coachById(s.coach).name)}<br>${esc(levelLabel(s.level))}</p>
    ${c ? `<p class="shutd">${c}</p>` : `<p class="${o.left < 3 ? 'low' : ''}">${spotsText(o.left)}</p><button class="btn ${o.left ? '' : 'btn-l'}" type="button" data-book="${o.id}">${o.left ? 'Registruotis' : 'Į laukiančiųjų sąrašą'}</button>`}`;
}
/** Phones: the axis is wider than the screen, so bring the chosen class into view. */
function center(jump: boolean) {
  const scr = $('[data-scr]');
  const bar = scr.querySelector<HTMLElement>(`[data-occ="${st.sel}"]`);
  if (!bar || scr.scrollWidth <= scr.clientWidth) return;
  const x = bar.getBoundingClientRect().left - scr.getBoundingClientRect().left + scr.scrollLeft - scr.clientWidth / 2 + bar.offsetWidth / 2;
  scr.scrollTo({ left: x, behavior: jump || calm() ? 'auto' : 'smooth' });
}
const toTimetable = (p: Partial<typeof st>) => {
  Object.assign(st, { fmt: 'all', level: 'all', coach: 'all', free: false, part: 'all', view: 'day', sel: '' }, p);
  st.date = nearest() ?? st.date;
  sync();
  draw('day');
  $('#tvarkarastis').scrollIntoView({ behavior: calm() ? 'auto' : 'smooth' });
};
$('[data-goals]').innerHTML = `<button type="button" data-g="all">Visos</button>${ORDER.map((id) => `<button type="button" data-g="${id}">${esc(formatById(id).goal)}</button>`).join('')}`;
$('[data-level]').innerHTML = `<option value="all">visi</option>${levels.map((l) => `<option value="${l.id}">${esc(l.label.toLowerCase())}</option>`).join('')}`;
$('[data-coach]').innerHTML = `<option value="all">visi</option>${coaches.map((c) => `<option value="${c.id}">${esc(c.name)}</option>`).join('')}`;
const sync = () => {
  $<HTMLSelectElement>('[data-level]').value = st.level;
  $<HTMLSelectElement>('[data-coach]').value = st.coach;
  $<HTMLInputElement>('[data-free]').checked = st.free;
};
$('.tt').addEventListener('click', (e) => {
  const t = e.target as HTMLElement;
  const q = (s: string) => t.closest<HTMLElement>(s);
  const view = q('[data-view]'), g = q('[data-g]'), d = q('[data-d]'), w = q('[data-week]'), part = q('[data-part]'), occ = q('[data-occ]'), book = q('[data-book]'), go = q('[data-goto]');
  if (view) {
    if (st.view === view.dataset.view) return;
    st.view = view.dataset.view as 'day' | 'week';
    if (st.view === 'day' && st.sel) st.date = st.sel.slice(0, 10);
    draw(st.view);
  } else if (g) {
    st.fmt = g.dataset.g as FormatId;
    if (st.view === 'day' && !classesOn(st.date).some(good)) { const n = nearest(); if (n) { st.date = n; draw('day'); return; } }
    draw('filter');
  } else if (d) { st.date = d.dataset.d!; st.sel = ''; const same = st.view === 'day'; st.view = 'day'; draw(same ? 'day' : 'day'); $(`[data-d="${st.date}"]`).focus({ preventScroll: true }); }
  else if (w) {
    const step = Number(w.dataset.week) * 7;
    const mon = addDays(mondayOf(st.date), step);
    const n = nearest(mon < studioNow().date ? studioNow().date : mon);
    st.date = n && daysBetween(mon, n) < 7 ? n : addDays(st.date, step);
    st.sel = '';
    draw(st.view);
  } else if (part) { st.part = st.part === part.dataset.part ? 'all' : (part.dataset.part as DayPart); st.sel = ''; const k = part.dataset.part; draw('filter'); $(`[data-part="${k}"]`).focus({ preventScroll: true }); }
  else if (occ) { st.sel = occ.dataset.occ!; detail(); center(false); if (phone.matches) $('[data-det]').scrollIntoView({ block: 'nearest', behavior: calm() ? 'auto' : 'smooth' }); }
  else if (book) { const o = classesOn(book.dataset.book!.slice(0, 10)).find((x) => x.id === book.dataset.book); if (o) openRegistration({ kind: 'session', occ: o }, book); }
  else if (go) { st.date = go.dataset.goto!; st.view = 'day'; st.sel = ''; draw('day'); }
  else if (q('[data-clear]')) { Object.assign(st, { fmt: 'all', level: 'all', coach: 'all', free: false, part: 'all', sel: '' }); sync(); draw('filter'); }
});
$('.more').addEventListener('change', () => {
  st.level = $<HTMLSelectElement>('[data-level]').value as Level;
  st.coach = $<HTMLSelectElement>('[data-coach]').value as CoachId;
  st.free = $<HTMLInputElement>('[data-free]').checked;
  const was = exp;
  exp = $<HTMLInputElement>('[data-exp]').checked;
  if (was !== exp) { st.sel = ''; }
  draw('filter');
});
st.date = nearest() ?? st.date;
phone.addEventListener('change', () => draw());

/* ================= Four classes: asymmetric photos, each with its own session profile ================= */
const FLOW: Record<FormatId, { img: string; w: number; h: number; parts: [string, number, number][] }> = {
  mobility: { img: 'g-mobility', w: 1200, h: 800, parts: [['apšilimas', 10, 1], ['sąnarių mobilumas', 25, 2], ['tempimas ir kvėpavimas', 15, 1]] },
  functional: { img: 'g-functional', w: 900, h: 1125, parts: [['apšilimas', 10, 1], ['darbas stotelėmis', 35, 3], ['tempimas', 10, 1]] },
  strength: { img: 'g-strength', w: 900, h: 900, parts: [['apšilimas ir technika', 15, 2], ['pagrindinio pratimo serijos', 40, 4], ['tempimas', 5, 1]] },
  hiit: { img: 'g-hiit', w: 900, h: 1200, parts: [['apšilimas', 10, 2], ['intervalai', 28, 5], ['atsistatymas', 7, 1]] },
};
$('[data-gal]').innerHTML = ORDER.map((id) => {
  const f = formatById(id);
  const x = FLOW[id];
  return `<article class="g ${id}"><figure class="shut"><img src="img/${x.img}.webp" width="${x.w}" height="${x.h}" loading="lazy" alt="${esc(id === 'mobility' ? 'Klientė tempiasi ant kilimėlio, treneris stebi šalia' : f.image.alt)}"></figure>
    <div class="flow" style="--w:${(f.duration / 60) * 100}%" data-flow aria-hidden="true">${x.parts.map(([, m], i) => `<i style="flex:${m}" class="${i === 1 ? 'main' : ''}"></i>`).join('')}</div>
    <h3>${esc(f.goal)}</h3><p class="nm">${esc(f.name)}, ${f.duration} min, intensyvumas ${esc(f.intensityLabel.toLowerCase())}</p>
    <p>${x.parts.map(([l, m]) => `${m} min ${l}`).join(', ')}.</p>
    <button class="lnk" type="button" data-find="${id}">Rasti laiką</button></article>`;
}).join('');
$('[data-gal]').addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest<HTMLElement>('[data-find]');
  if (b) toTimetable({ fmt: b.dataset.find as FormatId });
});

/* ================= Prices: three bars on one scale ================= */
const P = (id: string) => plans.find((p) => p.id === id)!;
let times = 2;
const costs = (n: number) => [
  { id: 'single', v: P('single').price * n * 4 },
  // One pack covers up to 8 classes in 6 weeks, so once a week still means buying a whole pack.
  { id: 'pack-8', v: Math.max(P('pack-8').price, (P('pack-8').price * n * 4) / 8) },
  { id: 'unlimited', v: P('unlimited').price },
];
const eur = (v: number) => `${v.toFixed(2).replace('.00', '').replace('.', ',')} €`;
/** What the visitor needs to tell the plans apart: for whom, on what terms, and what it costs at their pace. */
const WHO: Record<string, string> = { single: 'Kai ateini kartais', 'pack-8': 'Kai sportuoji 1–2 kartus per savaitę', unlimited: 'Kai sportuoji 3 ir daugiau kartų' };
const NOTE: Record<string, string> = { single: 'Be įsipareigojimų', 'pack-8': 'Galioja 6 savaites, neatsinaujina*', unlimited: 'Atsinaujina kas mėnesį, minimalaus termino nėra*' };
const UNIT: Record<string, string> = { single: 'už treniruotę', 'pack-8': 'už 8 treniruotes', unlimited: 'per mėnesį' };
$('[data-plans]').innerHTML = costs(times).map(({ id }) => {
  const p = P(id);
  return `<li data-p="${id}"><div class="pn"><h3>${esc(p.name)}</h3><p>${WHO[id]}</p></div><p class="pp"><b>${p.price} €</b> ${UNIT[id]}</p><p class="pt">${NOTE[id]}</p><p class="pc"><span>Per 4 savaites</span><b data-v></b><em></em></p>
    ${id === 'single' ? '<button class="btn btn-s btn-l" type="button" data-plan-time>Rinktis laiką</button>' : `<button class="btn btn-s btn-l" type="button" data-plan="${id}">Teirautis</button>`}</li>`;
}).join('');
const GOAL_OPTS = ORDER.map((id) => `<option value="${id}">${esc(formatById(id).goal.toLowerCase())}</option>`).join('');
$('[data-plan-goal]').innerHTML = GOAL_OPTS;
$<HTMLSelectElement>('[data-plan-goal]').value = 'functional';
let mine: Occurrence[] = [];
/** The suggested week as a calendar: each training day carries its own booking action. */
function plan() {
  const today = studioNow().date;
  mine = planWeek($<HTMLSelectElement>('[data-plan-goal]').value as FormatId, times, $<HTMLSelectElement>('[data-plan-part]').value as DayPart | 'any');
  $('[data-wk7]').innerHTML = Array.from({ length: 7 }, (_, i) => {
    const d = addDays(today, i);
    const o = mine.find((x) => x.date === d);
    const label = `<span>${i === 0 ? 'Šiandien' : i === 1 ? 'Rytoj' : DAYS[weekdayOf(d)]}, ${Number(d.slice(8))} d.</span>`;
    return o
      ? `<li class="on">${label}<b>${o.session.start}</b><p>${esc(formatById(o.session.format).name)}, ${esc(coachById(o.session.coach).name)}<br>${spotsText(o.left)}</p><button class="btn btn-s" type="button" data-mine-book="${o.id}" aria-label="Registruotis: ${esc(formatById(o.session.format).name)}, ${fullDateText(d)}, ${o.session.start}">Registruotis</button></li>`
      : `<li>${label}<em>Poilsis</em></li>`;
  }).join('');
  $('[data-miss]').textContent = mine.length < times ? `Tokiu laiku per 7 dienas radome ${mine.length} iš ${times}. Pasirink „bet kada“.` : '';
}
const growWeek = () => { if (!calm()) $$('.wk7 .on').forEach((el, i) => el.animate([{ clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0)' }], { duration: 300, delay: wave(i, 45), easing: OUT, fill: 'backwards' })); };
function price() {
  const c = costs(times);
  const min = c.reduce((a, b) => (b.v < a.v ? b : a));
  $$('[data-n]').forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.n) === times)));
  c.forEach(({ id, v }) => {
    const li = $(`[data-p="${id}"]`);
    li.classList.toggle('best', id === min.id);
    $('[data-v]', li).textContent = eur(v);
    $('em', li).textContent = id === min.id ? 'Pigiausia tau' : '';
  });
  $('[data-cost-say]').textContent = `Pigiausia: ${P(min.id).name.toLowerCase()}, ${eur(min.v)} per 4 savaites`;
  $('[data-week-h]').textContent = `Tavo savaitė: ${times} ${times === 1 ? 'treniruotė' : 'treniruotės'}`;
}
$('.cost').addEventListener('click', (e) => {
  const t = e.target as HTMLElement;
  const n = t.closest<HTMLElement>('[data-n]');
  const p = t.closest<HTMLElement>('[data-plan]');
  const mb = t.closest<HTMLElement>('[data-mine-book]');
  const mo = mb && mine.find((x) => x.id === mb.dataset.mineBook);
  if (mb && mo) openRegistration({ kind: 'session', occ: mo }, mb);
  else if (n) { times = Number(n.dataset.n); price(); plan(); growWeek(); }
  else if (p) openRegistration({ kind: 'plan', plan: P(p.dataset.plan!) }, p);
  else if (t.closest('[data-plan-time]')) toTimetable({});
});
$('.cost').addEventListener('change', () => { plan(); growWeek(); });
$('[data-terms]').innerHTML = terms.map((t) => `<div><h3>${esc(t.title)}</h3><ul>${t.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul></div>`).join('') + '<p class="note">Studija išgalvota: kainos demonstracinės, * sąlygos nepatvirtintos.</p>';

/* ================= Coaches: three strips, the chosen one opens ================= */
let who = -1; // three equal strips until the section is seen, then the first coach opens
const trio = $('[data-trio]');
trio.innerHTML = coaches.map((c, i) => `<button type="button" data-c="${i}" aria-label="${esc(c.name)}, ${esc(c.role.toLowerCase())}"><img src="${c.id === 'lukas' ? 'img/coach-lukas.webp' : `../img/${c.image.base}-800.webp`}" width="800" height="1067" loading="lazy" alt=""></button>`).join('');
function crew() {
  const W = trio.clientWidth;
  const gap = 6;
  const open = (W - gap * 2) * 0.56;
  const thin = who < 0 ? (W - gap * 2) / 3 : (W - gap * 2 - open) / 2;
  let x = 0;
  $$<HTMLElement>('button', trio).forEach((b, i) => {
    const w = i === who ? open : thin;
    b.style.width = `${open}px`;
    b.style.transform = `translateX(${x}px)`;
    b.style.clipPath = `inset(0 ${open - w}px 0 0)`;
    $('img', b).style.transform = `translateX(${-(open - w) / 2}px)`;
    b.setAttribute('aria-pressed', String(i === who));
    x += w + gap;
  });
  const c = coaches[who < 0 ? 1 : who];
  $('[data-who]').innerHTML = `<h3>${esc(c.name)}</h3><p class="nm">${esc(c.role)}</p><p>${esc(c.bio)}</p><button class="lnk" type="button" data-coach-go="${c.id}">Rodyti šio trenerio treniruotes</button>`;
}
trio.addEventListener('click', (e) => { const b = (e.target as HTMLElement).closest<HTMLElement>('[data-c]'); if (b) { who = Number(b.dataset.c); crew(); } });
$('[data-who]').addEventListener('click', (e) => { const b = (e.target as HTMLElement).closest<HTMLElement>('[data-coach-go]'); if (b) toTimetable({ coach: b.dataset.coachGo as CoachId }); });

/* ================= First visit, questions, footer ================= */
$('[data-first-terms]').textContent = firstVisitTerms;
$('[data-t-goal]').innerHTML = `<option value="all">dar nežinau</option>${GOAL_OPTS}`;
let offers: Occurrence[] = [];
function slots() {
  const g = $<HTMLSelectElement>('[data-t-goal]').value;
  const pt = $<HTMLSelectElement>('[data-t-part]').value;
  offers = upcoming((s) => (g === 'all' ? suitsNewcomer(s) : s.format === g && s.level !== 'pazengusiems') && (pt === 'all' || partOf(s.start) === pt), 3);
  $('[data-slots]').innerHTML = (offers.length ? '' : '<li><p>Tokiu metu laisvų treniruočių nėra. Pasirink kitą laiką.</p></li>') + offers.map((o) => `<li><p><strong>${whenText(o.date)}, ${o.session.start}</strong><br>${esc(formatById(o.session.format).name)}, ${esc(coachById(o.session.coach).name)}, ${spotsText(o.left).toLowerCase()}</p><button class="btn btn-s" type="button" data-free-book="${o.id}">Registruotis</button></li>`).join('');
}
$('[data-slots]').addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest<HTMLElement>('[data-free-book]');
  const o = b && offers.find((x) => x.id === b.dataset.freeBook);
  if (o) openRegistration({ kind: 'session', occ: o, firstFree: true }, b);
});
new IntersectionObserver(([e], io) => { if (e.isIntersecting && who < 0) { who = 1; crew(); io.disconnect(); } }, { threshold: 0.45 }).observe(trio);
$('.first .ask').addEventListener('change', slots);
$('[data-steps]').innerHTML = arrival.map((a) => `<li><h3>${esc(a.title)}</h3><p>${esc(a.text)}</p></li>`).join('');
// "Ką atsinešti" repeats the steps next to it, "Kurią treniruotę rinktis" repeats the goal choice.
$('[data-faq]').innerHTML = faq.filter((f) => !/^Ką atsinešti|^Kurią treniruotę/.test(f.q)).map((f) => `<details name="faq"><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('');
$('[data-hours]').innerHTML = studio.hours.map((h) => `<div><dt>${esc(h.days)}</dt><dd>${esc(h.time)}</dd></div>`).join('');
$('[data-question]').addEventListener('click', (e) => openRegistration({ kind: 'question' }, e.currentTarget as HTMLElement));

/* ================= Header, menu, scroll ================= */
const top = $('[data-top]');
const burger = $<HTMLButtonElement>('[data-burger]');
const menu = $('[data-menu]');
const setMenu = (on: boolean) => {
  burger.setAttribute('aria-expanded', String(on));
  top.classList.toggle('open', on);
  document.documentElement.classList.toggle('is-locked', on);
  menu.hidden = !on;
  if (on) menu.querySelector<HTMLElement>('a')?.focus();
};
burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
menu.addEventListener('click', (e) => (e.target as HTMLElement).closest('a') && setMenu(false));
addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) { setMenu(false); burger.focus(); } });
// Phones: the quick bar appears after the hero and steps aside where the page already offers the same action.
const dock = $('[data-dock]');
let pastHero = false;
const hero = $('[data-hero]');
let atOffer = false;
const setDock = () => dock.classList.toggle('on', pastHero && !atOffer);
const offerSeen = new Set<Element>();
const offerIo = new IntersectionObserver((es) => { es.forEach((e) => (e.isIntersecting ? offerSeen.add(e.target) : offerSeen.delete(e.target))); atOffer = offerSeen.size > 0; setDock(); }, { threshold: 0.12 });
[$('#pirmas'), $('.foot')].forEach((el) => offerIo.observe(el));
/* ================= Scroll: the page moves in the same strips as the photos ================= */
// 1) The hero stays put and the timetable slides over it. A hero taller than the screen first scrolls to its end.
const pinHero = () => { hero.style.top = `${Math.min(0, innerHeight - hero.offsetHeight)}px`; };
new ResizeObserver(pinHero).observe(hero);
addEventListener('resize', pinHero);
// 2) New colour fields rise as bars (CSS scroll timeline; without support the field simply starts).
$$('[data-seam]').forEach((el) => { el.innerHTML = [5, 11, 7, 16, 9, 13, 6, 19, 14].map((w, i) => `<i style="flex:${w};--i:${[3, 0, 5, 2, 7, 1, 6, 4, 8][i]}"></i>`).join(''); });
// 3) Four classes: the photo stands still while its successor comes in strip by strip, in the rhythm of that class.
const four = $('.four');
const frame = $('[data-frame]');
const STAGE: Record<FormatId, [src: string, pos: string]> = { mobility: ['floor', '34% 50%'], functional: ['w-functional', '58% 50%'], strength: ['w-strength', '38% 50%'], hiit: ['rope', '42% 50%'] };
const CUTN: Record<FormatId, number> = { mobility: 1, functional: 4, strength: 6, hiit: 9 };
const wide = matchMedia('(min-width: 961px) and (prefers-reduced-motion: no-preference)');
let shots: HTMLImageElement[] = [];
const steps = $$('.g', four);
function stage() {
  if (!shots.length) return;
  ORDER.forEach((id, i) => {
    if (!i) return;
    const p = Math.min(1, Math.max(0, (innerHeight * 0.92 - steps[i].getBoundingClientRect().top) / (innerHeight * 0.62)));
    const n = CUTN[id];
    const w = 100 / n;
    shots[i].style.visibility = p > 0 ? 'visible' : 'hidden';
    shots[i].style.clipPath = p >= 1 ? 'none' : poly(Array.from({ length: n }, (_, k): Rect => [w * k, Math.min(1, Math.max(0, (p * (1 + 0.5) - (k / n) * 0.5))) * (w + 0.06), 100]));
  });
}
function setStage() {
  four.classList.toggle('on', wide.matches);
  if (wide.matches && !shots.length) {
    frame.innerHTML = ORDER.map((id) => `<img src="img/${STAGE[id][0]}.webp" width="1800" height="1012" loading="lazy" alt="" style="object-position:${STAGE[id][1]}">`).join('');
    shots = $$<HTMLImageElement>('img', frame);
  }
  stage();
}
wide.addEventListener('change', setStage);
let ticking = false;
const onScroll = () => {
  top.classList.toggle('solid', scrollY > 40);
  const past = scrollY > hero.offsetHeight - 80;
  if (past !== pastHero) { pastHero = past; setDock(); }
  hero.classList.toggle('gone', scrollY > hero.offsetHeight + 40); // fully covered: nothing to paint or focus behind the page
  if (!ticking) { ticking = true; requestAnimationFrame(() => { ticking = false; if (four.classList.contains('on')) stage(); }); }
};
addEventListener('scroll', onScroll, { passive: true });

// Session and price bars grow once, when they are first seen.
const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.4 });
$$('[data-flow], [data-plans]').forEach((el) => (calm() ? el.classList.add('in') : io.observe(el)));

if (matchMedia('(max-width: 960px)').matches) $<HTMLDetailsElement>('[data-filt]').open = false;
initRegistration();
near(); sync(); draw(); price(); plan(); crew(); slots(); setStage(); pinHero(); onScroll();
new ResizeObserver(() => { crew(); curX = null; detail(); }).observe(trio);
onTimePasses(() => { near(); slots(); plan(); if (!$('[data-board]').contains(document.activeElement)) draw(); });
void weekdayOf; void formats;
