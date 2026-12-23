// HTML of every page, built once per language by build-pages.mjs (no copy lives in the generated files).
import { coaches } from '../src/data/coaches';
import { formatById } from '../src/data/formats';
import { arrival, faq, studio } from '../src/data/studio';
import { terms } from '../src/data/pricing';
import { isEn, tx } from '../src/lib/i18n';
import { esc } from '../src/lib/util';
import { about, contacts, crew, doors, kinds, meta, phone, privacy, reviews, studioText } from './content';
import { href, ORDER, otherHref, SLUGS, type PageKey } from './shared';

/** **key words** → highlighted text */
const rich = (s: string) => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
const NAV: PageKey[] = ['classes', 'timetable', 'prices', 'coaches', 'studio', 'contacts'];
const TRY = tx('Išbandyk nemokamai', 'Try it free');
const LOGO = '<span class="bars" aria-hidden="true"><i></i><i></i><i></i><i></i></span>Pulsas';
const HERO_SET = 'srcset="/img/hero-720.webp 720w, /img/hero-1180.webp 1180w"';
const link = (k: PageKey, cur: PageKey) => `<a href="${href(k)}"${k === cur ? ' aria-current="page"' : ''}>${meta[k].nav}</a>`;
const langLink = (cur: PageKey, cls = 'lang') => `<a class="${cls}" href="${otherHref(cur)}" lang="${isEn ? 'lt' : 'en'}" hreflang="${isEn ? 'lt' : 'en'}">${isEn ? 'Lietuviškai' : 'English'}</a>`;
const seam = '<div class="seam" aria-hidden="true" data-seam></div>';
const partOptions = (any: string, anyText: string) => `<option value="${any}">${anyText}</option><option value="ryte">${tx('ryte', 'morning')}</option><option value="diena">${tx('dieną', 'daytime')}</option><option value="vakare">${tx('vakare', 'evening')}</option>`;

const CTA = `\n<section class="cta" aria-labelledby="cta-h"><div><h2 id="cta-h">${meta.first.h1}</h2><p>${meta.first.lead}</p></div><a class="btn" href="${href('first')}">${tx('Pasirinkti laiką', 'Choose a time')}</a></section>`;

const head = (k: PageKey) => `<section class="head" data-hero><div><h1 id="h1">${meta[k].h1}</h1><p>${meta[k].lead}</p></div><span class="bars big" aria-hidden="true"><i></i><i></i><i></i><i></i></span></section>`;

const firstSection = (tag: 'h1' | 'h2') => `<section class="first" id="pirmas" aria-labelledby="first-h">${tag === 'h2' ? seam : ''}
  <figure><img src="/img/first-900.webp" srcset="/img/first-640.webp 640w, /img/first-900.webp 900w" sizes="(min-width: 961px) 36vw, 100vw" width="900" height="1125" loading="lazy" alt="${tx('Treneris rodo klientei, kaip laikyti štangą ant stovų', 'The coach shows a client how to hold the bar on the rack')}"></figure>
  <div class="first-t"><h2 id="first-h">${tag === 'h1' ? tx('Pasirink laiką', 'Choose a time') : meta.first.h1}</h2><p class="lead">${tx('Vieną kartą vienam žmogui, į treniruotę visiems lygiams arba pradedantiesiems.', 'Once per person, for an all-levels or beginners class.')}</p>
    <div class="ask"><label>${tx('Tikslas', 'Goal')} <select data-t-goal></select></label><label>${tx('Laikas', 'Time')} <select data-t-part>${partOptions('all', tx('bet kada', 'any time'))}</select></label></div>
    <ul class="slots" data-slots aria-live="polite"></ul></div>
</section>`;

const BODY: Record<PageKey, () => string> = {
  home: () => `<section class="hero" data-hero aria-labelledby="h1">
  <!-- The logo's four columns at full size: text, two details of the room, people -->
  <div class="cols">
    <span class="c1"><img src="/img/hero-rack-300.webp" width="300" height="1000" alt=""></span>
    <span class="c2"><img src="/img/hero-plates-260.webp" width="260" height="693" alt=""></span>
    <span class="c3"><img src="/img/hero-1180.webp" ${HERO_SET} sizes="(min-width: 961px) 42vw, 66vw" width="1180" height="1125" fetchpriority="high" alt="${tx('Treneris ir klientė laiko giras virš galvos šviesioje salėje', 'The coach and a client hold kettlebells overhead in a bright gym')}"></span>
  </div>
  <div class="say"><h1 id="h1">${meta.home.h1}</h1><p>${meta.home.lead}</p>
    <div class="acts"><a class="btn" href="${href('first')}">${TRY}</a><a class="lnk" href="${href('timetable')}">${tx('Žiūrėti tvarkaraštį', 'See the timetable')}</a></div>
    <div class="soon" data-near></div></div>
</section>
<section class="about" aria-labelledby="about-h"><h2 id="about-h">${about.h2}</h2><div><p data-marks>${rich(about.text)}</p><a class="lnk" href="${href('studio')}">${tx('Daugiau apie studiją', 'More about the studio')}</a></div></section>
<nav class="doors" aria-label="${tx('Puslapiai', 'Pages')}" data-doors>${doors.map((d) => `<a href="${href(d.key)}"><span class="pic"><img src="/img/${d.img}-900.webp" srcset="/img/${d.img}-480.webp 480w, /img/${d.img}-900.webp 900w" sizes="(min-width: 961px) 46vw, 50vw" width="900" height="720" loading="lazy" alt=""></span><span class="tag"><strong>${meta[d.key].nav}</strong><span>${d.text}</span></span></a>`).join('')}</nav>
<section class="say-so" aria-labelledby="rev-h"><div class="split"><h2 id="rev-h">${reviews.h2}</h2><p class="note">${reviews.note}</p></div><ul tabindex="0" aria-label="${reviews.h2}">${reviews.list.map((r) => `<li><blockquote>${isEn ? "“" : "„"}${rich(r.text)}${isEn ? "”" : "“"}</blockquote><p>${r.who}</p></li>`).join('')}</ul></section>
${firstSection('h2')}`,

  classes: () => `${head('classes')}
<section class="four" aria-label="${tx('Keturios treniruotės', 'Four classes')}"><div class="pin"><div class="four-l" data-kindlist>
  <div class="prog" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
  <div class="kl">${ORDER.map((id, i) => {
    const f = formatById(id);
    const k = kinds[id];
    return `<article data-k="${id}" id="${id}"><figure><img src="/img/${id}-1200.webp" srcset="/img/${id}-640.webp 640w, /img/${id}-1200.webp 1200w" sizes="(min-width: 961px) 50vw, 78vw" width="1200" height="1125" loading="lazy" alt="${k.alt}"></figure>
    <h2><button type="button" data-go="${i}">${esc(f.full)}</button></h2>
    <div class="k-body"><div><p class="facts">${f.duration} min, ${tx('intensyvumas', 'intensity:')} ${f.intensityLabel.toLowerCase()}</p>
      <p><b>${tx('Kam tinka.', 'Who it suits.')}</b> ${rich(k.forWho)}</p><p><b>${tx('Kas vyksta.', 'What happens.')}</b> ${rich(k.what)}</p>
      <p><b>${tx('Pradedantiesiems.', 'Beginners.')}</b> ${f.rhythm.beginners}.</p>
      <ol class="flow" aria-label="${tx('Treniruotės eiga', 'Class structure')}">${k.flow.map(([m, t]) => `<li style="flex:${m} 1 0"><i></i><span>${m} min <br>${t}</span></li>`).join('')}</ol>
      <a class="lnk" href="${href('timetable')}?fmt=${id}">${tx('Rasti laiką', 'Find a time')}</a></div></div></article>`;
  }).join('')}</div></div><div class="frame" data-frame aria-hidden="true"></div></div></section>`,

  timetable: () => `${head('timetable')}
<section class="tt" id="tvarkarastis" aria-label="${meta.timetable.h1}">
  <div class="split"><div class="kinds" role="group" aria-label="${tx('Treniruotės rūšis', 'Class type')}" data-kinds></div>
    <div class="seg" role="group" aria-label="${tx('Rodinys', 'View')}"><button type="button" data-view="day">${tx('Diena', 'Day')}</button><button type="button" data-view="week">${tx('Savaitė', 'Week')}</button></div></div>
  <details class="more" data-more><summary><span data-more-label>${tx('Daugiau filtrų', 'More filters')}</span></summary><div>
    <label>${tx('Paros metas', 'Time of day')} <select data-part><option value="all">${tx('visas', 'any')}</option><option value="ryte">${tx('rytas (iki 11 val.)', 'morning (before 11:00)')}</option><option value="diena">${tx('diena (11–17 val.)', 'daytime (11:00–17:00)')}</option><option value="vakare">${tx('vakaras (nuo 17 val.)', 'evening (from 17:00)')}</option></select></label>
    <label>${tx('Lygis', 'Level')} <select data-level></select></label>
    <label>${tx('Treneris', 'Coach')} <select data-coach></select></label>
    <label class="chk"><input type="checkbox" data-free> ${tx('Tik su laisvomis vietomis', 'Only with free spots')}</label>
    <button class="lnk" type="button" data-clear>${tx('Išvalyti filtrus', 'Clear filters')}</button></div></details>
  <div class="cal"><button class="arr" type="button" data-week="-1" aria-label="${tx('Ankstesnė savaitė', 'Previous week')}">←</button><div class="days" role="group" aria-label="${tx('Diena', 'Day')}" data-days></div><button class="arr" type="button" data-week="1" aria-label="${tx('Kita savaitė', 'Next week')}">→</button></div>
  <h2 class="stat" aria-live="polite" data-stat></h2>
  <div class="board" data-board></div>
  <ul class="key" aria-label="${tx('Žymėjimas', 'Key')}"><li><i></i>${tx('Laisva', 'Free spots')}</li><li><i class="k-full"></i>${tx('Pilna, laukiančiųjų sąrašas', 'Full, waitlist')}</li><li><i class="k-gone"></i>${tx('Pasibaigė', 'Finished')}</li><li><i class="k-off"></i>${tx('Neatitinka filtro', 'Outside the filter')}</li></ul>
  <div class="det" aria-live="polite" data-det></div>
</section>`,

  prices: () => `${head('prices')}
<section class="cost" id="kainos" aria-labelledby="how">
  <div class="howoften"><h2 id="how">${tx('Kiek kartų per savaitę planuoji ateiti?', 'How many times a week do you plan to come?')}</h2><div class="times" role="group" aria-labelledby="how" data-times></div></div>
  <p class="why" data-why aria-live="polite"></p>
  <ul class="plans" data-plans></ul>
  <p class="note" data-cost-note></p>
  <details class="fold"><summary>${tx('Registracijos, atšaukimo ir mokėjimo sąlygos', 'Booking, cancellation and payment terms')}</summary><ul class="dots">${terms[3].items.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></details>
  <div class="mine"><div class="split"><div><h2 data-mine-h></h2><p class="lead">${tx('Parinkome laisvas artimiausių 7 dienų treniruotes su poilsiu tarp jų. Netinkamą gali pakeisti.', 'We picked free classes from the next 7 days with rest in between. You can change any that does not suit you.')}</p></div>
    <div class="ask"><label>${tx('Tikslas', 'Goal')} <select data-goal></select></label><label>${tx('Laikas', 'Time')} <select data-goal-part>${partOptions('any', tx('bet kada', 'any time'))}</select></label></div></div>
    <div class="short" data-short aria-live="polite"></div>
    <ol class="wk" data-wk></ol>
    <div class="swap" id="swap" data-swap hidden></div>
    <p class="icsrow"><button class="btn btn-s btn-l" type="button" data-ics>${tx('Atsisiųsti planą kalendoriui (.ics)', 'Download the plan for your calendar (.ics)')}</button><span>${tx('Tai tik priminimas sau. Vietas rezervuok atskirai.', 'This is only a reminder for you. Book the spots separately.')}</span></p></div>
</section>`,

  coaches: () => `${head('coaches')}
<section class="crew" aria-label="${meta.coaches.h1}">
  <div class="crew-t" data-who aria-live="polite">${coaches.map((c) => `<article class="who" data-coach-card="${c.id}"><h2>${esc(c.name)}</h2><p class="role">${esc(c.role)}</p><p>${rich(crew[c.id].how)}</p>
    <p><b>${tx('Rinkis, jei', 'Choose if')}</b> ${crew[c.id].pick.charAt(0).toLowerCase() + crew[c.id].pick.slice(1)}</p>
    <p><b>${tx('Stiprybės', 'Focus')}:</b> ${c.focus.map((x) => x.toLowerCase()).join(', ')}.</p>
    <p><b>${tx('Veda', 'Teaches')}:</b> ${c.formats.map((x) => esc(formatById(x).full)).join(', ')}.</p>
    <p class="next" data-next="${c.id}"></p><a class="lnk" href="${href('timetable')}?coach=${c.id}">${tx('Visos šio trenerio treniruotės', 'All classes with this coach')}</a></article>`).join('')}</div>
  <div class="trio" role="group" aria-label="${tx('Pasirink trenerį', 'Choose a coach')}" data-trio>${coaches.map((c, i) => `<button type="button" data-c="${i}" class="${c.id}"><img src="/img/coach-${c.id}-640.webp" width="640" height="853" alt=""><span class="name">${esc(c.name.split(' ')[0])}</span><span class="vh">, ${esc(c.role.toLowerCase())}</span></button>`).join('')}</div>
</section>`,

  studio: () => `${head('studio')}
<section class="story">${studioText.blocks.map((b) => `<div><h2>${b.h}</h2><p data-marks>${rich(b.p)}</p></div>`).join('')}</section>
<section class="room" aria-labelledby="room-h">
  <h2 id="room-h">${studioText.roomH}</h2>
  <figure class="r-main"><img src="/img/studio-1600.webp" srcset="/img/studio-800.webp 800w, /img/studio-1600.webp 1600w" sizes="(min-width: 961px) 66vw, 100vw" width="1600" height="941" loading="lazy" alt="${studioText.alts[0]}"></figure>
  <figure class="r-box"><img src="/img/studio-box-560.webp" width="560" height="682" loading="lazy" alt="${studioText.alts[1]}"></figure>
  <figure class="r-rope"><img src="/img/studio-rope-520.webp" width="520" height="711" loading="lazy" alt="${studioText.alts[2]}"></figure>
  <div class="r-text">${studioText.room.map((r) => `<div><h3>${r.h}</h3><p>${rich(r.p)}</p></div>`).join('')}</div>
</section>`,

  contacts: () => `${head('contacts')}
<section class="contact" aria-label="${meta.contacts.h1}"><div class="c-list">
  <div><h2>${contacts.call}</h2><p class="c-big">${phone}</p><p class="note">${contacts.callNote}</p></div>
  <div><h2>${contacts.mail}</h2><p class="c-big"><a href="mailto:${studio.email}">${studio.email}</a></p><p class="note">${contacts.mailNote}</p><button class="btn btn-s" type="button" data-ask>${tx('Užduoti klausimą', 'Ask a question')}</button></div>
  <div><h2>${contacts.place}</h2><p class="c-big">${contacts.placeText}</p><p class="note">${contacts.placeNote}</p></div>
  </div><div class="c-map"><div class="map" role="region" aria-label="${contacts.map}" data-map><p>${contacts.noMap}</p></div>
  <div class="c-under"><p class="note">${contacts.hint}</p><button class="lnk" type="button" data-map-home>${contacts.home}</button><a class="lnk" href="https://www.openstreetmap.org/#map=15/54.6872/25.2797" target="_blank" rel="noopener">${contacts.big}</a></div></div></section>`,

  privacy: () => `${head('privacy')}
<section class="legal">${privacy.map((b) => `<div><h2>${b.h}</h2><div>${b.p.map((x) => `<p>${rich(x)}</p>`).join('')}</div></div>`).join('')}</section>`,

  first: () => `${head('first')}
${firstSection('h1')}
<section class="faq" aria-labelledby="faq-h"><h2 id="faq-h">${tx('Prieš ateinant', 'Before you come')}</h2><div class="faq-g"><ol class="steps">${arrival.map((a) => `<li><h3>${esc(a.title)}</h3><p>${esc(a.text)}</p></li>`).join('')}</ol><div>${faq.filter((_, i) => i !== 2).map((f) => `<details name="faq" class="fold"><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('')}</div></div></section>`,
};

export function render(k: PageKey): string {
  const m = meta[k];
  return `<!doctype html>
<!-- Generated by prototipas/build-pages.mjs from content.ts and pages.ts -->
<html lang="${isEn ? 'en' : 'lt'}" data-page="${k}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<!-- Demo project: kept out of search engines on purpose (costs Lighthouse SEO points) -->
<meta name="robots" content="noindex">
<meta name="theme-color" content="#12323a">
<title>${m.title}</title>
<meta name="description" content="${m.desc}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="alternate" vite-ignore hreflang="${isEn ? 'lt' : 'en'}" href="${otherHref(k)}">
<script>(function(d,s){try{s=localStorage.getItem('motion')}catch(e){}d.dataset.motion=s||(matchMedia('(prefers-reduced-motion: reduce)').matches?'less':'full');function v(e){var t=e.viewTransition,n=function(){};if(!t)return;t.ready.catch(n);t.finished.catch(n);if(d.dataset.motion==='less')t.skipTransition()}addEventListener('pagereveal',v);addEventListener('pageswap',v)})(document.documentElement)</script>
<link rel="preload" as="font" type="font/woff2" href="/fonts/bricolage-latin.woff2" crossorigin>
<link rel="preload" as="font" type="font/woff2" href="/fonts/onest-latin.woff2" crossorigin>
${k === 'home' ? '<link rel="preload" as="image" type="image/webp" href="/img/hero-1180.webp" imagesrcset="/img/hero-720.webp 720w, /img/hero-1180.webp 1180w" imagesizes="(min-width: 961px) 42vw, 66vw" fetchpriority="high">' : ''}
</head>
<body>
<a class="skip" href="#turinys">${tx('Pereiti prie turinio', 'Skip to content')}</a>
<header class="top" data-top>
  <a class="logo" href="${href('home')}" aria-label="${tx('Pulsas, pradžia', 'Pulsas, home')}">${LOGO}</a>
  <nav aria-label="${tx('Pagrindinė navigacija', 'Main navigation')}">${NAV.map((n) => link(n, k)).join('')}</nav>
  ${langLink(k)}
  <a class="btn btn-s" href="${href('first')}">${TRY}</a>
  <button class="burger" type="button" aria-expanded="false" aria-controls="menu" data-burger><span class="vh">${tx('Meniu', 'Menu')}</span><i></i><i></i></button>
</header>
<div class="menu" id="menu" data-menu hidden><nav aria-label="${tx('Mobili navigacija', 'Mobile navigation')}">${(['home', ...NAV, 'first'] as PageKey[]).map((n) => link(n, k)).join('')}${langLink(k, 'menu-lang')}</nav></div>
<main id="turinys" tabindex="-1">
${BODY[k]()}${['classes', 'coaches', 'studio'].includes(k) ? CTA : ''}
</main>
<footer class="foot"><div><a class="logo" href="${href('home')}">${LOGO}</a><p>${tx('Funkcinių treniruočių studija Vilniuje', 'Functional training studio in Vilnius')}<br>${tx('Tel.', 'Phone')} ${phone} ${tx('(pavyzdinis)', '(sample)')}<br><a href="mailto:${studio.email}">${studio.email}</a></p><button class="btn btn-l btn-s" type="button" data-question>${tx('Užduoti klausimą', 'Ask a question')}</button></div>
<div><h2 class="foot-h">${studioText.hours}</h2><dl>${studio.hours.map((h) => `<div><dt>${esc(h.days)}</dt><dd>${esc(h.time)}</dd></div>`).join('')}</dl></div>
<p class="f-links">${(['contacts', 'privacy'] as PageKey[]).map((n) => link(n, k)).join('')}</p>
<p class="demo">${tx('Demonstracinis projektas. Studija, treneriai, atsiliepimai, kontaktai, kainos, tvarkaraštis, laisvos vietos ir * pažymėtos sąlygos išgalvoti. Nuotraukos iš „Unsplash“.', 'Demo project. The studio, coaches, reviews, contact details, prices, timetable, free spots and terms marked * are made up. Photos from Unsplash.')} <button type="button" class="motion" data-motion-toggle></button></p></footer>
<nav class="dock" aria-label="${tx('Greiti veiksmai', 'Quick actions')}" data-dock><a href="${href('timetable')}">${meta.timetable.nav}</a><a href="${href('prices')}">${meta.prices.nav}</a><a class="btn" href="${href('first')}">${TRY}</a></nav>
<dialog class="reg" data-privacy="${href('privacy')}" aria-labelledby="reg-title" data-register></dialog>
<script type="module" src="/main.ts"></script>
</body>
</html>
`;
}
export const files = (Object.keys(SLUGS) as PageKey[]).map((k) => ({ key: k, file: `${isEn ? 'en/' : ''}${SLUGS[k][isEn ? 1 : 0] || 'index'}.html` }));
