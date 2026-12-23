// Prices for the visitor's own pace, and a personal week that can be changed and saved to a calendar.
import { coachById } from '../src/data/coaches';
import { formatById, type FormatId } from '../src/data/formats';
import { plans, terms } from '../src/data/pricing';
import { plural, spotsText } from '../src/lib/i18n';
import { toIcs } from '../src/lib/ics';
import { compare, PACK_CLASSES, PACK_WEEKS, recommend, type PlanCost, type PlanId } from '../src/lib/plan-cost';
import { addDays, dayParts, fullDateText, studioNow, weekdayOf, whenText, type DayPart, type Occurrence } from '../src/lib/schedule';
import { $, $$, DAYS, esc, prefersReducedMotion as calm } from '../src/lib/util';
import { alternatives, planWeek } from '../src/sections/planner';
import { openRegistration } from '../src/sections/registration';
import { ORDER, OUT, wave } from './shared';
import { toTimetable } from './timetable';

const P = (id: PlanId) => plans.find((p) => p.id === id)!;
const eur = (v: number) => `${v.toFixed(2).replace('.00', '').replace('.', ',')} €`;
const about = (v: number) => (Math.abs(v - Math.round(v * 100) / 100) > 1e-9 ? `apie ${eur(v)}` : eur(v));
const timesText = (n: number) => `${n} ${plural(n, ['kartą', 'kartus', 'kartų'], ['', ''])} per savaitę`;
const classes = (n: number) => `${n} ${plural(n, ['treniruotė', 'treniruotės', 'treniruočių'], ['', ''])}`;

/** The three terms people ask about, next to the price. * = unconfirmed demo term. */
const TERMS: Record<PlanId, [string, string][]> = {
  single: [['Galioja', 'pasirinktai treniruotei'], ['Atnaujinimas', 'nėra, moki tik už apsilankymą'], ['Atšaukimas', 'likus ne mažiau kaip 6 val.*']],
  'pack-8': [['Galioja', `${PACK_WEEKS} savaites nuo pirmos treniruotės*`], ['Atnaujinimas', 'automatiškai neatsinaujina*'], ['Nepanaudotos', 'treniruotės po 6 savaičių nebegalioja*']],
  unlimited: [['Galioja', 'kalendorinį mėnesį*'], ['Atnaujinimas', 'atsinaujina kas mėnesį*'], ['Atšaukimas', 'bet kada iki kito mokėjimo dienos*']],
};
const PAY: Record<PlanId, string> = { single: 'kiekvieną kartą', 'pack-8': 'iš karto, už 8 treniruotes', unlimited: 'kas mėnesį' };

let times = 2;
const fact = (c: PlanCost): string => {
  if (c.id === 'single') return 'Kaina nepriklauso nuo to, kaip dažnai ateini.';
  if (c.id === 'pack-8') return c.unused ? `Per ${PACK_WEEKS} savaites spėsi į ${c.used} iš ${PACK_CLASSES}, tad ${c.unused} liks nepanaudotos.` : `Išnaudosi visas ${PACK_CLASSES}, užteks ${c.weeks! % 1 ? `apie ${String(c.weeks!.toFixed(1)).replace('.', ',')}` : c.weeks} savaičių.`.replace('2 savaičių', '2 savaitėms').replace('4 savaičių', '4 savaitėms').replace(/apie ([\d,]+) savaičių/, 'apie $1 savaitės');
  return `Vidutiniškai ${Math.round(c.perMonth!)} ${plural(Math.round(c.perMonth!), ['apsilankymas', 'apsilankymai', 'apsilankymų'], ['', ''])} per mėnesį.`;
};
const why = (best: PlanCost): string => {
  if (best.id === 'single') return `Ateinant ${timesText(times)} paprasčiausia mokėti po vieną. 8 treniruočių paketo per ${PACK_WEEKS} savaites visiškai išnaudoti nepavyktų.`;
  const single = P('single').price;
  return `Ateinant ${timesText(times)} labiausiai tinka ${best.id === 'pack-8' ? '8 treniruočių paketas' : 'neribota narystė'}: viena treniruotė atsieina ${about(best.perClass)}, o perkant po vieną – ${single} €.`;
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
    $('[data-flag]', li).textContent = c.id === best.id ? 'Tinka tavo ritmui' : '';
  }
  $('[data-mine-h]').textContent = `Tavo savaitė: ${classes(times)}`;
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
    const day = `<span>${i === 0 ? 'Šiandien' : i === 1 ? 'Rytoj' : DAYS[weekdayOf(d)]}, ${Number(d.slice(8))} d.</span>`;
    if (!o) return `<li>${day}<em>Poilsis</em></li>`;
    const name = `${formatById(o.session.format).full}, ${fullDateText(d)}, ${o.session.start}`;
    return `<li class="on">${day}<b>${o.session.start}</b><p>${sub(o)}</p><div><button class="btn btn-s" type="button" data-mine="${o.id}" aria-label="Registruotis: ${esc(name)}">Registruotis</button><button class="lnk" type="button" data-change="${o.id}" aria-expanded="${swapping === o.id}" aria-controls="swap" aria-label="Keisti: ${esc(name)}">Keisti</button></div></li>`;
  }).join('');
  const missing = times - mine.length;
  const partName = dayParts.find((p) => p.id === part())?.label.toLowerCase();
  $('[data-short]').innerHTML = missing > 0
    ? `<p><strong>${mine.length ? `Radome ${mine.length} iš ${times}.` : 'Tinkamų treniruočių neradome.'}</strong> ${part() === 'any' ? 'Per artimiausias 7 dienas daugiau laisvų šio tikslo treniruočių skirtingomis dienomis nėra.' : `Per artimiausias 7 dienas ${partName} daugiau laisvų šio tikslo treniruočių nėra.`}</p>${part() === 'any' ? '<button class="lnk" type="button" data-all>Visas tvarkaraštis</button>' : '<button class="lnk" type="button" data-any>Ieškoti bet kuriuo laiku</button>'}`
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
  box.innerHTML = `<p tabindex="-1"><strong>Vietoj ${whenText(old.date).toLowerCase()}, ${old.session.start}</strong> gali rinktis:</p>${list.length ? `<ul>${list.map((o) => `<li><button type="button" data-to="${o.id}"><b>${whenText(o.date)}, ${o.session.start}</b>${sub(o).replace('<br>', ', ')}</button></li>`).join('')}</ul>` : '<p>Kitų laisvų šio tikslo treniruočių per 7 dienas nėra.</p>'}<button class="lnk" type="button" data-keep>Palikti kaip yra</button>`;
}
function rebuild(motion = true) {
  swapping = '';
  mine = planWeek(goal(), times, part());
  paint(motion);
}
/** Keeps the visitor's own swaps while the page stays open; only classes that have started are dropped. */
export const refreshPlan = (open: (o: Occurrence) => boolean) => { if (mine.some((o) => !open(o))) rebuild(false); };

function saveIcs() {
  const ics = toIcs(mine, (o) => ({ title: `PULSAS planas: ${formatById(o.session.format).full}`, note: `Treneris: ${coachById(o.session.coach).name}. Tai tik planas, vieta nerezervuota. PULSAS yra demonstracinis projektas.` }));
  const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' })), download: 'pulsas-savaites-planas.ics' });
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}

export function initPlan() {
  $('[data-times]').innerHTML = [1, 2, 3, 4].map((n) => `<button type="button" data-n="${n}" aria-label="${timesText(n)}"><i></i><b>${n}</b></button>`).join('');
  $('[data-plans]').innerHTML = compare(times).map(({ id }) => `<li data-p="${id}"><div class="p-name"><em data-flag></em><h3>${esc(P(id).name)}</h3></div>
    <p class="p-pay"><span>Sumoki</span><b>${P(id).price} €</b>${PAY[id]}</p><p class="p-each"><span>Viena treniruotė atsieina</span><b data-each></b><small data-fact></small></p>
    <dl>${TERMS[id].map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
    ${id === 'single' ? '<button class="btn btn-s btn-l" type="button" data-single>Rinktis treniruotę</button>' : `<button class="btn btn-s btn-l" type="button" data-plan="${id}">${id === 'pack-8' ? 'Teirautis dėl paketo' : 'Teirautis dėl narystės'}</button>`}</li>`).join('');
  $('[data-cost-note]').textContent = 'Paketo vertė skaičiuojama per jo 6 savaites, narystės – per vidutinį mėnesį (52 savaitės / 12). Kainos demonstracinės, * sąlygos nepatvirtintos.';
  $('[data-terms]').innerHTML = terms[3].items.map((t) => `<li>${esc(t)}</li>`).join('');
  $('[data-goal]').innerHTML = ORDER.map((id) => `<option value="${id}">${esc(formatById(id).goal.toLowerCase())}</option>`).join('');
  $<HTMLSelectElement>('[data-goal]').value = 'functional';
  $('.ask', $('.mine')).addEventListener('change', () => rebuild());
  $('.cost').addEventListener('click', (e) => {
    const q = (s: string) => (e.target as HTMLElement).closest<HTMLElement>(s);
    const n = q('[data-n]'), plan = q('[data-plan]'), book = q('[data-mine]'), change = q('[data-change]'), to = q('[data-to]');
    if (n) { times = Number(n.dataset.n); price(); rebuild(); }
    else if (plan) openRegistration({ kind: 'plan', plan: P(plan.dataset.plan as PlanId) }, plan);
    else if (q('[data-single]') || q('[data-all]')) toTimetable({});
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
