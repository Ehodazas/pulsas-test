// Prices for the visitor's own pace, and a personal week that can be changed and saved to a calendar.
import { coachById } from '../src/data/coaches';
import { formatById, type FormatId } from '../src/data/formats';
import { plans } from '../src/data/pricing';
import { isEn, plural, spotsText, tx } from '../src/lib/i18n';
import { toIcs } from '../src/lib/ics';
import { compare, PACK_CLASSES, PACK_WEEKS, recommend, type PlanCost, type PlanId } from '../src/lib/plan-cost';
import { addDays, dayParts, fullDateText, inSentence, studioNow, weekdayOf, whenText, type DayPart, type Occurrence } from '../src/lib/schedule';
import { $, $$, DAYS, esc, prefersReducedMotion as calm } from '../src/lib/util';
import { alternatives, planWeek } from '../src/sections/planner';
import { openRegistration } from '../src/sections/registration';
import { href, ORDER, OUT, wave } from './shared';

const P = (id: PlanId) => plans.find((p) => p.id === id)!;
const eur = (v: number) => { const n = v.toFixed(2).replace('.00', ''); return isEn ? `€${n}` : `${n.replace('.', ',')} €`; };
const about = (v: number) => (Math.abs(v - Math.round(v * 100) / 100) > 1e-9 ? `${tx('apie', 'about')} ${eur(v)}` : eur(v));
const timesText = (n: number) => tx(`${n} ${plural(n, ['kartą', 'kartus', 'kartų'], ['', ''])} per savaitę`, n === 1 ? 'once a week' : n === 2 ? 'twice a week' : `${n} times a week`);
const classes = (n: number) => `${n} ${plural(n, ['treniruotė', 'treniruotės', 'treniruočių'], ['class', 'classes'])}`;

/** The three terms people ask about, next to the price. * = unconfirmed demo term. */
const TERMS: Record<PlanId, [string, string][]> = {
  single: [[tx('Galioja', 'Valid'), tx('pasirinktai treniruotei', 'for the class you choose')], [tx('Atnaujinimas', 'Renewal'), tx('nėra, moki tik už apsilankymą', 'none, you pay per visit')], [tx('Atšaukimas', 'Cancelling'), tx('likus ne mažiau kaip 6 val.*', 'at least 6 hours before*')]],
  'pack-8': [[tx('Galioja', 'Valid'), tx(`${PACK_WEEKS} savaites nuo pirmos treniruotės*`, `${PACK_WEEKS} weeks from the first class*`)], [tx('Atnaujinimas', 'Renewal'), tx('automatiškai neatsinaujina*', 'does not renew automatically*')], [tx('Nepanaudotos', 'Unused'), tx('treniruotės po 6 savaičių nebegalioja*', 'classes expire after 6 weeks*')]],
  unlimited: [[tx('Galioja', 'Valid'), tx('kalendorinį mėnesį*', 'one calendar month*')], [tx('Atnaujinimas', 'Renewal'), tx('atsinaujina kas mėnesį*', 'renews every month*')], [tx('Atšaukimas', 'Cancelling'), tx('bet kada iki kito mokėjimo dienos*', 'any time before the next payment*')]],
};
const PAY: Record<PlanId, string> = { single: tx('kiekvieną kartą', 'each time'), 'pack-8': tx('iš karto, už 8 treniruotes', 'at once, for 8 classes'), unlimited: tx('kas mėnesį', 'every month') };

let times = 2;
const fact = (c: PlanCost): string => {
  if (c.id === 'single') return tx('Kaina nepriklauso nuo to, kaip dažnai ateini.', 'The price does not depend on how often you come.');
  if (c.id === 'pack-8') {
    if (c.unused) return tx(`Per ${PACK_WEEKS} savaites spėsi į ${c.used} iš ${PACK_CLASSES}, tad ${c.unused} liks nepanaudotos.`, `In ${PACK_WEEKS} weeks you will make ${c.used} of ${PACK_CLASSES}, so ${c.unused} go unused.`);
    const w = c.weeks!;
    const n = Number(w.toFixed(1));
    return tx(`Išnaudosi visas ${PACK_CLASSES}, užteks ${w % 1 ? `apie ${String(n).replace('.', ',')} savaitės` : `${n} savaitėms`}.`, `You will use all ${PACK_CLASSES} in ${w % 1 ? 'about ' : ''}${n} weeks.`);
  }
  const visits = Math.round(c.perMonth!);
  return tx(`Vidutiniškai ${visits} ${plural(visits, ['apsilankymas', 'apsilankymai', 'apsilankymų'], ['', ''])} per mėnesį.`, `About ${visits} visits a month on average.`);
};
const why = (best: PlanCost): string => {
  const pace = timesText(times);
  if (best.id === 'single') return tx(`Ateinant ${pace} paprasčiausia mokėti po vieną. ${PACK_CLASSES} treniruočių paketo per ${PACK_WEEKS} savaites visiškai išnaudoti nepavyktų.`, `If you come ${pace}, paying per class is simplest. You could not use up the ${PACK_CLASSES}-class pack within ${PACK_WEEKS} weeks.`);
  const single = eur(P('single').price);
  const pack = best.id === 'pack-8';
  return tx(`Ateinant ${pace} labiausiai tinka ${pack ? '8 treniruočių paketas' : 'neribota narystė'}: viena treniruotė atsieina ${about(best.perClass)}, o perkant po vieną – ${single}.`, `If you come ${pace}, the ${pack ? '8-class pack' : 'unlimited membership'} suits you best: one class costs ${about(best.perClass)} instead of ${single}.`);
};

function price() {
  const best = recommend(times);
  $$('[data-n]').forEach((b) => { const n = Number(b.dataset.n); b.setAttribute('aria-pressed', String(n === times)); b.classList.toggle('in', n <= times); });
  $('[data-why]').textContent = why(best);
  for (const c of compare(times)) {
    const li = $(`[data-p="${c.id}"]`);
    li.classList.toggle('best', c.id === best.id);
    $('[data-each]', li).textContent = about(c.perClass);
    $('[data-fact]', li).textContent = fact(c);
    $('[data-flag]', li).textContent = c.id === best.id ? tx('Tinka tavo ritmui', 'Fits your pace') : '';
  }
  $('[data-mine-h]').textContent = `${tx('Tavo savaitė', 'Your week')}: ${classes(times)}`;
}

/* ---------- The week ---------- */
let mine: Occurrence[] = [];
let swapping = '';
const goal = () => $<HTMLSelectElement>('[data-goal]').value as FormatId;
const part = () => $<HTMLSelectElement>('[data-goal-part]').value as DayPart | 'any';
const sub = (o: Occurrence) => `${esc(formatById(o.session.format).short)}, ${esc(coachById(o.session.coach).name)}<br>${spotsText(o.left)}`;

function paint(motion = false) {
  const today = studioNow().date;
  $('[data-wk]').innerHTML = Array.from({ length: 7 }, (_, i) => {
    const d = addDays(today, i);
    const o = mine.find((x) => x.date === d);
    const day = `<span>${i === 0 ? tx('Šiandien', 'Today') : i === 1 ? tx('Rytoj', 'Tomorrow') : DAYS[weekdayOf(d)]}, ${Number(d.slice(8))}${tx(' d.', '')}</span>`;
    if (!o) return `<li>${day}<em>${tx('Poilsis', 'Rest')}</em></li>`;
    const name = `${formatById(o.session.format).full}, ${fullDateText(d)}, ${o.session.start}`;
    return `<li class="on">${day}<b>${o.session.start}</b><p>${sub(o)}</p><div><button class="btn btn-s" type="button" data-mine="${o.id}" aria-label="${tx('Registruotis', 'Book')}: ${esc(name)}">${tx('Registruotis', 'Book')}</button><button class="lnk" type="button" data-change="${o.id}" aria-expanded="${swapping === o.id}" aria-controls="swap" aria-label="${tx('Keisti', 'Change')}: ${esc(name)}">${tx('Keisti', 'Change')}</button></div></li>`;
  }).join('');
  const missing = times - mine.length;
  const partName = dayParts.find((p) => p.id === part())?.label.toLowerCase();
  $('[data-short]').innerHTML = missing > 0
    ? `<p><strong>${mine.length ? tx(`Radome ${mine.length} iš ${times}.`, `We found ${mine.length} of ${times}.`) : tx('Tinkamų treniruočių neradome.', 'We found no matching classes.')}</strong> ${part() === 'any' ? tx('Per artimiausias 7 dienas daugiau laisvų šio tikslo treniruočių skirtingomis dienomis nėra.', 'There are no more free classes for this goal on separate days in the next 7 days.') : tx(`Per artimiausias 7 dienas ${partName} daugiau laisvų šio tikslo treniruočių nėra.`, `There are no more free ${partName} classes for this goal in the next 7 days.`)}</p>${part() === 'any' ? `<a class="lnk" href="${href('timetable')}">${tx('Visas tvarkaraštis', 'Full timetable')}</a>` : `<button class="lnk" type="button" data-any>${tx('Ieškoti bet kuriuo laiku', 'Search at any time')}</button>`}`
    : '';
  $<HTMLButtonElement>('[data-ics]').disabled = !mine.length;
  options();
  if (motion && !calm()) $$('.wk .on').forEach((el, i) => el.animate([{ clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0)' }], { duration: 300, delay: wave(i, 45), easing: OUT, fill: 'backwards' }));
}
function options() {
  const box = $('[data-swap]');
  const old = mine.find((o) => o.id === swapping);
  box.hidden = !old;
  if (!old) return void (box.innerHTML = '');
  const list = alternatives(goal(), mine, old).slice(0, 6);
  box.innerHTML = `<p tabindex="-1"><strong>${tx('Vietoj', 'Instead of')} ${inSentence(whenText(old.date))}, ${old.session.start}</strong> ${tx('gali rinktis', 'you can choose')}:</p>${list.length ? `<ul>${list.map((o) => `<li><button type="button" data-to="${o.id}"><b>${whenText(o.date)}, ${o.session.start}</b>${sub(o).replace('<br>', ', ')}</button></li>`).join('')}</ul>` : `<p>${tx('Kitų laisvų šio tikslo treniruočių per 7 dienas nėra.', 'There are no other free classes for this goal in the next 7 days.')}</p>`}<button class="lnk" type="button" data-keep>${tx('Palikti kaip yra', 'Keep it as it is')}</button>`;
}
function rebuild(motion = true) {
  swapping = '';
  mine = planWeek(goal(), times, part());
  paint(motion);
}
/** Keeps the visitor's own swaps while the page stays open; only classes that have started are dropped. */
export const refreshPlan = (open: (o: Occurrence) => boolean) => { if (mine.some((o) => !open(o))) rebuild(false); };

function saveIcs() {
  const ics = toIcs(mine, (o) => ({ title: `${tx('PULSAS planas', 'PULSAS plan')}: ${formatById(o.session.format).full}`, note: `${tx('Treneris', 'Coach')}: ${coachById(o.session.coach).name}. ${tx('Tai tik planas, vieta nerezervuota. PULSAS yra demonstracinis projektas.', 'This is only a plan, no spot is booked. PULSAS is a demo project.')}` }));
  const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' })), download: tx('pulsas-savaites-planas.ics', 'pulsas-week-plan.ics') });
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}

export function initPlan() {
  $('[data-times]').innerHTML = [1, 2, 3, 4].map((n) => `<button type="button" data-n="${n}" aria-label="${timesText(n)}"><i></i><b>${n}</b></button>`).join('');
  $('[data-plans]').innerHTML = compare(times).map(({ id }) => `<li data-p="${id}"><div class="p-name"><em data-flag></em><h3>${esc(P(id).name)}</h3></div>
    <p class="p-pay"><span>${tx('Sumoki', 'You pay')}</span><b>${eur(P(id).price)}</b>${PAY[id]}</p><p class="p-each"><span>${tx('Viena treniruotė atsieina', 'One class costs you')}</span><b data-each></b><small data-fact></small></p>
    <dl>${TERMS[id].map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
    ${id === 'single' ? `<a class="btn btn-s btn-l" href="${href('timetable')}">${tx('Rinktis treniruotę', 'Choose a class')}</a>` : `<button class="btn btn-s btn-l" type="button" data-plan="${id}">${P(id).cta}</button>`}</li>`).join('');
  $('[data-cost-note]').textContent = tx('Paketo vertė skaičiuojama per jo 6 savaites, narystės – per vidutinį mėnesį (52 savaitės / 12). Kainos demonstracinės, * sąlygos nepatvirtintos.', 'The pack is worked out over its 6 weeks, the membership over an average month (52 weeks / 12). Demo prices; terms marked * are not confirmed.');
  $('[data-goal]').innerHTML = ORDER.map((id) => `<option value="${id}">${esc(formatById(id).goal.toLowerCase())}</option>`).join('');
  $<HTMLSelectElement>('[data-goal]').value = 'functional';
  $('.ask', $('.mine')).addEventListener('change', () => rebuild());
  $('.cost').addEventListener('click', (e) => {
    const q = (s: string) => (e.target as HTMLElement).closest<HTMLElement>(s);
    const n = q('[data-n]'), plan = q('[data-plan]'), book = q('[data-mine]'), change = q('[data-change]'), to = q('[data-to]');
    if (n) { times = Number(n.dataset.n); price(); rebuild(); }
    else if (plan) openRegistration({ kind: 'plan', plan: P(plan.dataset.plan as PlanId) }, plan);
    else if (book) { const o = mine.find((x) => x.id === book.dataset.mine); if (o) openRegistration({ kind: 'session', occ: o }, book); }
    else if (change) {
      swapping = swapping === change.dataset.change ? '' : change.dataset.change!;
      paint();
      if (swapping) { const box = $('[data-swap]'); $('p', box).focus({ preventScroll: true }); box.scrollIntoView({ block: 'nearest', behavior: calm() ? 'auto' : 'smooth' }); } else $(`[data-change="${change.dataset.change}"]`).focus();
    } else if (to) {
      const o = alternatives(goal(), mine, mine.find((x) => x.id === swapping)!).find((x) => x.id === to.dataset.to)!;
      mine = [...mine.filter((x) => x.id !== swapping), o].sort((a, b) => a.id.localeCompare(b.id));
      swapping = '';
      paint();
      $(`[data-change="${o.id}"]`).focus();
    } else if (q('[data-keep]')) { const id = swapping; swapping = ''; paint(); $(`[data-change="${id}"]`).focus(); }
    else if (q('[data-any]')) { $<HTMLSelectElement>('[data-goal-part]').value = 'any'; rebuild(); $('[data-goal-part]').focus(); }
    else if (q('[data-ics]')) saveIcs();
  });
  price();
  rebuild(false);
}
