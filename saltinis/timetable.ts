// The timetable: a day as a time axis (width = duration, height = intensity), a week as seven axes, a plain list on phones.
import { coaches, coachById, type CoachId } from '../src/data/coaches';
import { formatById, type FormatId } from '../src/data/formats';
import { levelLabel, levels, type Level } from '../src/data/sessions';
import { spotsText, tx } from '../src/lib/i18n';
import {
  addDays, BOOKING_DAYS, classesOn, dateText, daysBetween, fullDateText, inSentence, isBookable, mondayOf, partOf, statusOf, studioNow, suitsNewcomer, whenText,
  type DayPart, type Occurrence,
} from '../src/lib/schedule';
import { $, $$, DAYS, DAYS_SHORT, endTime, esc, plural, prefersReducedMotion as calm, toMinutes } from '../src/lib/util';
import { openRegistration } from '../src/sections/registration';
import { INOUT, ORDER, OUT, phone, wave } from './shared';

const A0 = 7 * 60;
const A1 = 21 * 60 + 15;
const at = (m: number) => ((m - A0) / (A1 - A0)) * 100;
const EMPTY = { fmt: 'all' as FormatId | 'all', level: 'all' as Level | 'all', coach: 'all' as CoachId | 'all', free: false, part: 'all' as DayPart | 'all' };
const st = { view: 'day' as 'day' | 'week', date: studioNow().date, sel: '', showGone: false, ...EMPTY };

const last = () => addDays(studioNow().date, BOOKING_DAYS);
const fits = (o: Occurrence) =>
  (st.fmt === 'all' || o.session.format === st.fmt) && (st.level === 'all' || o.session.level === st.level) && (st.coach === 'all' || o.session.coach === st.coach) &&
  (st.part === 'all' || partOf(o.session.start) === st.part) && (!st.free || statusOf(o) === 'open');
const good = (o: Occurrence) => fits(o) && isBookable(o);
const gone = (o: Occurrence) => ['ended', 'closed'].includes(statusOf(o));
/** Suggested first: a class with free spots that suits a newcomer, unless the visitor has already narrowed the choice. */
const better = (o: Occurrence) => good(o) && o.left > 0 && (st.fmt !== 'all' || st.level !== 'all' || suitsNewcomer(o.session));
const nearest = (from = studioNow().date) => {
  for (let d = from; d <= last(); d = addDays(d, 1)) if (classesOn(d).some(good)) return d;
  return null;
};
const find = (id: string) => classesOn(id.slice(0, 10)).find((o) => o.id === id);
const closed = (o: Occurrence) => ({ ended: tx('Pasibaigė', 'Finished'), closed: tx('Registracija baigta', 'Booking closed'), later: `${tx('Registracija nuo', 'Booking opens')} ${dateText(addDays(o.date, -BOOKING_DAYS))}`, open: '', full: '' })[statusOf(o)];
const count = (n: number) => `${n} ${plural(n, ['treniruotė', 'treniruotės', 'treniruočių'], ['class', 'classes'])}`;
/** Four states that differ in shape, not only in colour: solid · outlined · a low stub · a dashed trace. */
const stateOf = (o: Occurrence) => (!fits(o) ? 'off' : gone(o) ? 'gone' : statusOf(o) === 'later' ? 'later' : o.left ? 'open' : 'full');
const label = (o: Occurrence) => `${formatById(o.session.format).full}, ${fullDateText(o.date)}, ${o.session.start}. ${closed(o) || spotsText(o.left)}`;

const block = (o: Occurrence) => {
  const s = o.session;
  const f = formatById(s.format);
  const state = stateOf(o);
  const pos = `left:${at(toMinutes(s.start)).toFixed(2)}%;width:${((s.duration / (A1 - A0)) * 100).toFixed(2)}%;--h:${52 + f.intensity * 9.6}%`;
  // Classes outside the filter stay as a trace of the day's rhythm; they are not controls and are not read out.
  if (state === 'off') return `<span class="b off" aria-hidden="true" style="${pos}"></span>`;
  const spots = state === 'open' ? tx(`Liko ${o.left}`, `${o.left} left`) : state === 'full' ? tx('Pilna', 'Full') : '';
  return `<button class="b ${state}" type="button" data-occ="${o.id}" aria-pressed="${o.id === st.sel}" aria-label="${s.start} ${esc(f.short)}${spots ? ` ${spots}` : ''}: ${esc(label(o))}" style="${pos}"><i></i><b>${s.start}</b> <span>${esc(f.short)}</span> <em>${spots}</em></button>`;
};
const hours = () => `<div class="hrs" aria-hidden="true">${[7, 9, 11, 13, 15, 17, 19, 21].map((h) => `<i style="left:${at(h * 60)}%">${h}</i>`).join('')}</div>`;

const row = (o: Occurrence) => {
  const s = o.session;
  const f = formatById(s.format);
  const c = closed(o);
  return `<li class="${c ? 'past' : ''}"><b>${s.start}</b><p><strong>${esc(f.full)}</strong><br>${esc(coachById(s.coach).name)}, ${esc(levelLabel(s.level).toLowerCase())}<br><span class="${!c && o.left < 3 ? 'low' : ''}">${c || spotsText(o.left)}</span></p>${c ? '' : `<button class="btn btn-s ${o.left ? '' : 'btn-l'}" type="button" data-book="${o.id}" aria-label="${o.left ? tx('Registruotis', 'Book') : tx('Laukti vietos', 'Join waitlist')}: ${esc(label(o))}">${o.left ? tx('Registruotis', 'Book') : tx('Laukti vietos', 'Join waitlist')}</button>`}</li>`;
};
const dayList = () => {
  const all = classesOn(st.date).filter(fits);
  const live = all.filter((o) => !gone(o));
  const n = all.length - live.length;
  return `<ul class="list">${(st.showGone ? all : live).map(row).join('')}</ul>${n ? `<button class="lnk" type="button" data-gone aria-expanded="${st.showGone}">${st.showGone ? tx('Slėpti pasibaigusias', 'Hide finished classes') : tx(`Rodyti pasibaigusias (${n})`, `Show finished classes (${n})`)}</button>` : ''}`;
};
const chip = (o: Occurrence) => `<button type="button" class="chip ${stateOf(o)}" data-occ="${o.id}" aria-pressed="${o.id === st.sel}" aria-label="${o.session.start} ${esc(formatById(o.session.format).short)}: ${esc(label(o))}"><b>${o.session.start}</b> ${esc(formatById(o.session.format).short)}</button>`;

export function draw(motion: 'none' | 'day' | 'week' = 'none') {
  const today = studioNow().date;
  const monday = mondayOf(st.date);
  const week = DAYS.map((_, i) => addDays(monday, i));
  const small = phone.matches;
  $$('[data-view]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.view === st.view)));
  $$('[data-kind]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.kind === st.fmt)));
  $<HTMLSelectElement>('[data-part]').value = st.part;
  $<HTMLSelectElement>('[data-level]').value = st.level;
  $<HTMLSelectElement>('[data-coach]').value = st.coach;
  $<HTMLInputElement>('[data-free]').checked = st.free;
  const extra = [st.part !== 'all', st.level !== 'all', st.coach !== 'all', st.free].filter(Boolean).length;
  $('[data-more-label]').textContent = extra ? tx(`Daugiau filtrų, pasirinkta: ${extra}`, `More filters, ${extra} selected`) : tx('Daugiau filtrų', 'More filters');
  $('[data-clear]').hidden = !extra && st.fmt === 'all';
  $<HTMLButtonElement>('[data-week="-1"]').disabled = monday <= mondayOf(today);
  $<HTMLButtonElement>('[data-week="1"]').disabled = addDays(monday, 7) > last();
  $('[data-days]').innerHTML = week.map((d, i) => `<button type="button" data-d="${d}" aria-pressed="${st.view === 'day' && d === st.date}" class="${classesOn(d).some(good) ? '' : 'none'} ${d === today ? 'today' : ''}" aria-label="${DAYS_SHORT[i]} ${Number(d.slice(8))}: ${fullDateText(d)}${d === today ? tx(', šiandien', ', today') : ''}"><span>${DAYS_SHORT[i]}</span> <b>${Number(d.slice(8))}</b></button>`).join('');

  const pool = st.view === 'day' ? classesOn(st.date) : week.flatMap((d) => classesOn(d));
  if (!pool.some((o) => o.id === st.sel && fits(o))) st.sel = (pool.find(better) ?? pool.find(good))?.id ?? '';
  const free = pool.filter((o) => fits(o) && statusOf(o) === 'open').length;
  $('[data-stat]').textContent = `${st.view === 'day' ? `${fullDateText(st.date)}${st.date === today ? tx(', šiandien', ', today') : ''}` : `${tx('Savaitė nuo', 'Week from')} ${dateText(monday)}`}: ${free ? `${count(free)} ${tx('su laisvomis vietomis', 'with free spots')}` : tx('laisvų vietų nėra', 'no free spots')}`;
  $('.key').hidden = small && st.view === 'day';
  $('.tt').classList.toggle('as-list', small && st.view === 'day' && pool.some(fits));

  const board = $('[data-board]');
  board.className = `board ${st.view}`;
  board.innerHTML = small
    ? st.view === 'day' ? dayList() : week.filter((d) => d >= today).map((d) => `<div class="chips"><h3>${DAYS_SHORT[DAYS.findIndex((_, i) => week[i] === d)]} ${Number(d.slice(8))}</h3><div>${classesOn(d).filter((o) => fits(o) && !gone(o)).map(chip).join('') || `<span class="note">${tx('nėra', 'none')}</span>`}</div></div>`).join('')
    : st.view === 'day' ? `<div class="axis">${classesOn(st.date).map(block).join('')}<span class="cur" aria-hidden="true"></span></div>${hours()}`
      : week.map((d, r) => `<div class="row ${d === today ? 'now' : ''}"><h3>${DAYS[r]}<span>${dateText(d)}</span></h3><div class="axis">${classesOn(d).map(block).join('')}</div></div>`).join('') + `<div class="row"><span></span>${hours()}</div>`;
  detail();
  if (calm() || motion === 'none') return;
  if (small || motion === 'week') $$('.row, .chips, .list li', board).forEach((el, i) => el.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 230, delay: wave(i, 28), easing: OUT, fill: 'backwards' }));
  else $$('.b i', board).forEach((el, i) => el.animate([{ transform: 'scaleY(.08)' }, { transform: 'none' }], { duration: 280, delay: wave(i), easing: OUT, fill: 'backwards' }));
}

let curX = '';
function detail() {
  const o = st.sel ? find(st.sel) : undefined;
  $$('[data-occ]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.occ === st.sel)));
  const cur = document.querySelector<HTMLElement>('.cur');
  const bar = document.querySelector<HTMLElement>(`.board.day [data-occ="${st.sel}"]`);
  if (cur) cur.hidden = !bar;
  if (cur && bar) {
    const to = `translateX(${bar.offsetLeft}px) scaleX(${(bar.offsetWidth / cur.parentElement!.clientWidth).toFixed(4)})`;
    if (curX && curX !== to && !calm()) cur.animate([{ transform: curX }, { transform: to }], { duration: 260, easing: INOUT });
    cur.style.transform = curX = to;
  }
  const box = $('[data-det]');
  if (!o) {
    const d = nearest();
    box.innerHTML = `<div><strong>${st.view === 'day' ? tx('Šią dieną tinkamų treniruočių nebėra', 'No more matching classes on this day') : tx('Šią savaitę tinkamų treniruočių nebėra', 'No more matching classes this week')}</strong><p>${d ? `${tx('Artimiausia', 'Next')}: ${inSentence(fullDateText(d))}.` : tx('Per artimiausias 14 dienų tokių treniruočių nėra. Pakeisk filtrus.', 'There are no such classes in the next 14 days. Change the filters.')}</p></div>${d ? `<button class="btn" type="button" data-goto="${d}">${tx('Rodyti šią dieną', 'Show that day')}</button>` : `<button class="btn" type="button" data-clear>${tx('Išvalyti filtrus', 'Clear filters')}</button>`}`;
    return;
  }
  const s = o.session;
  const c = closed(o);
  box.innerHTML = `<div><strong>${esc(formatById(s.format).full)}</strong><p>${whenText(o.date)}, ${s.start}–${endTime(s.start, s.duration)}</p></div><p>${esc(coachById(s.coach).name)}<br>${esc(levelLabel(s.level))}</p>${c ? `<p class="shut">${c}</p>` : `<p class="${o.left < 3 ? 'low' : ''}">${spotsText(o.left)}</p><button class="btn ${o.left ? '' : 'btn-l'}" type="button" data-book="${o.id}">${o.left ? tx('Registruotis', 'Book') : tx('Į laukiančiųjų sąrašą', 'Join the waitlist')}</button>`}`;
}

export const refresh = () => { if (!$('.tt').contains(document.activeElement)) draw(); };

export function initTimetable() {
  $('[data-kinds]').innerHTML = `<button type="button" data-kind="all">${tx('Visos', 'All')}</button>${ORDER.map((id) => `<button type="button" data-kind="${id}">${esc(formatById(id).short)}</button>`).join('')}`;
  $('[data-level]').innerHTML = `<option value="all">${tx('visi', 'any')}</option>${levels.map((l) => `<option value="${l.id}">${esc(l.label.toLowerCase())}</option>`).join('')}`;
  $('[data-coach]').innerHTML = `<option value="all">${tx('visi', 'any')}</option>${coaches.map((c) => `<option value="${c.id}">${esc(c.name)}</option>`).join('')}`;
  // Links from other pages: ?fmt=strength, ?coach=ieva
  const q = new URLSearchParams(location.search);
  const fmt = ORDER.find((x) => x === q.get('fmt'));
  const coach = coaches.find((x) => x.id === q.get('coach'));
  if (fmt) st.fmt = fmt;
  if (coach) { st.coach = coach.id; $<HTMLDetailsElement>('[data-more]').open = true; }
  st.date = nearest() ?? st.date;
  const root = $('.tt');
  root.addEventListener('click', (e) => {
    const q = (s: string) => (e.target as HTMLElement).closest<HTMLElement>(s);
    const view = q('[data-view]'), kind = q('[data-kind]'), day = q('[data-d]'), week = q('[data-week]'), occ = q('[data-occ]'), book = q('[data-book]'), go = q('[data-goto]');
    if (view) {
      if (st.view === view.dataset.view) return;
      st.view = view.dataset.view as 'day' | 'week';
      if (st.view === 'day' && st.sel) st.date = st.sel.slice(0, 10);
      draw(st.view);
    } else if (kind) {
      st.fmt = kind.dataset.kind as FormatId;
      const n = st.view === 'day' && !classesOn(st.date).some(good) ? nearest() : null;
      if (n) st.date = n;
      draw(n ? 'day' : 'none');
    } else if (day) {
      Object.assign(st, { date: day.dataset.d!, sel: '', view: 'day', showGone: false });
      draw('day');
      $(`[data-d="${st.date}"]`).focus({ preventScroll: true });
    } else if (week) {
      const step = Number(week.dataset.week) * 7;
      const mon = addDays(mondayOf(st.date), step);
      const n = nearest(mon < studioNow().date ? studioNow().date : mon);
      st.date = n && daysBetween(mon, n) < 7 ? n : mon < studioNow().date ? studioNow().date : mon;
      st.sel = '';
      draw(st.view);
    } else if (occ) {
      st.sel = occ.dataset.occ!;
      detail();
      if (phone.matches) $('[data-det]').scrollIntoView({ block: 'nearest', behavior: calm() ? 'auto' : 'smooth' });
    } else if (book) {
      const o = find(book.dataset.book!);
      if (o) openRegistration({ kind: 'session', occ: o }, book);
    } else if (go) {
      Object.assign(st, { date: go.dataset.goto!, view: 'day', sel: '' });
      draw('day');
      $(`[data-d="${st.date}"]`).focus({ preventScroll: true });
    } else if (q('[data-gone]')) { st.showGone = !st.showGone; draw(); $('[data-gone]').focus({ preventScroll: true }); }
    else if (q('[data-clear]')) { Object.assign(st, EMPTY); draw(); $('[data-kind="all"]').focus({ preventScroll: true }); }
  });
  $('[data-more]').addEventListener('change', () => {
    st.part = $<HTMLSelectElement>('[data-part]').value as DayPart;
    st.level = $<HTMLSelectElement>('[data-level]').value as Level;
    st.coach = $<HTMLSelectElement>('[data-coach]').value as CoachId;
    st.free = $<HTMLInputElement>('[data-free]').checked;
    draw();
  });
  // Arrow keys move inside a group of days or classes; Tab still reaches every control.
  root.addEventListener('keydown', (e) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    const el = (e.target as HTMLElement).closest<HTMLElement>('[data-d], [data-occ], [data-kind]');
    if (!step || !el) return;
    const all = $$<HTMLElement>(el.dataset.d ? '[data-d]' : el.dataset.occ ? '[data-occ]' : '[data-kind]', root);
    all[(all.indexOf(el) + step + all.length) % all.length].focus();
    e.preventDefault();
  });
  phone.addEventListener('change', () => draw());
  new ResizeObserver(() => { if (st.view === 'day') { curX = ''; detail(); } }).observe($('[data-board]'));
  draw();
}
