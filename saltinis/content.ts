// All page copy in both languages. **word** = highlighted key words. The studio is fictional: nothing here states an address,
// floor area, equipment counts, qualifications or reviews.
import type { CoachId } from '../src/data/coaches';
import type { FormatId } from '../src/data/formats';
import { tx } from '../src/lib/i18n';
import type { PageKey } from './shared';

export const meta: Record<PageKey, { nav: string; title: string; desc: string; h1: string; lead: string }> = {
  home: {
    nav: tx('Pradžia', 'Home'), title: tx('PULSAS – funkcinės treniruotės Vilniuje (demo)', 'PULSAS – functional training in Vilnius (demo)'),
    desc: tx('Jėgos, funkcinės, mobilumo ir HIIT treniruotės mažose grupėse Vilniuje. Pirma treniruotė nemokama. Demonstracinis projektas.', 'Strength, functional, mobility and HIIT classes in small groups in Vilnius. Your first class is free. Demo project.'),
    h1: tx('Judėk savo ritmu', 'Move at your own pace'), lead: tx('Jėgos, funkcinės, mobilumo ir HIIT treniruotės mažose grupėse Vilniuje.', 'Strength, functional, mobility and HIIT classes in small groups in Vilnius.'),
  },
  classes: {
    nav: tx('Treniruotės', 'Classes'), title: tx('Treniruotės – PULSAS (demo)', 'Classes – PULSAS (demo)'), desc: tx('Keturios treniruočių rūšys: kam tinka, kas vyksta ir kiek trunka.', 'Four kinds of classes: who they suit, what happens and how long they take.'),
    h1: tx('Treniruotės', 'Classes'), lead: tx('Keturios rūšys, nuo ramios iki intensyvios. Visas veda treneris, o kiekvienas pratimas turi lengvesnį variantą.', 'Four kinds, from calm to intense. A coach leads every one of them, and every exercise has an easier option.'),
  },
  timetable: {
    nav: tx('Tvarkaraštis', 'Timetable'), title: tx('Tvarkaraštis – PULSAS (demo)', 'Timetable – PULSAS (demo)'), desc: tx('Artimiausių 14 dienų treniruotės, laisvos vietos ir registracija.', 'Classes for the next 14 days, free spots and booking.'),
    h1: tx('Tvarkaraštis', 'Timetable'), lead: tx('Pasirink treniruotę ir palik kontaktus. Vietą patvirtina studija el. paštu.', 'Choose a class and leave your details. The studio confirms your spot by e-mail.'),
  },
  prices: {
    nav: tx('Kainos', 'Prices'), title: tx('Kainos – PULSAS (demo)', 'Prices – PULSAS (demo)'), desc: tx('Vienkartinė treniruotė, 8 treniruočių paketas ir neribota narystė: kiek sumoki ir kiek atsieina viena treniruotė.', 'Single class, 8-class pack and unlimited membership: what you pay and what one class costs.'),
    h1: tx('Kainos', 'Prices'), lead: tx('Pasakyk, kaip dažnai planuoji ateiti, ir parodysime, kas tau apsimoka.', 'Tell us how often you plan to come and we will show what makes sense for you.'),
  },
  coaches: {
    nav: tx('Treneriai', 'Coaches'), title: tx('Treneriai – PULSAS (demo)', 'Coaches – PULSAS (demo)'), desc: tx('Trys treneriai: kaip dirba, kam tinka ir kada veda treniruotes.', 'Three coaches: how they work, who they suit and when they teach.'),
    h1: tx('Treneriai', 'Coaches'), lead: tx('Trys treneriai, trys skirtingi tempai. Pasirink trenerį ir pamatysi, kam jis tinka ir kada veda treniruotes.', 'Three coaches, three different paces. Choose one to see who they suit and when they teach.'),
  },
  studio: {
    nav: tx('Studija', 'Studio'), title: tx('Studija – PULSAS (demo)', 'Studio – PULSAS (demo)'), desc: tx('Kas yra PULSAS, kam skirta studija, kaip vyksta treniruotės ir ką rasi vietoje.', 'What PULSAS is, who it is for, how classes work and what you will find on site.'),
    h1: tx('Studija', 'Studio'), lead: tx('Viena salė, maža grupė ir treneris šalia nuo apšilimo iki tempimo.', 'One room, a small group and a coach beside you from warm-up to stretching.'),
  },
  first: {
    nav: tx('Pirma treniruotė', 'First class'), title: tx('Pirma treniruotė nemokama – PULSAS (demo)', 'Your first class is free – PULSAS (demo)'), desc: tx('Pasirink laiką nemokamai pirmai treniruotei. Kaip ji vyksta ir ką pasiimti.', 'Choose a time for your free first class. What it looks like and what to bring.'),
    h1: tx('Pirma treniruotė nemokama', 'Your first class is free'), lead: tx('Pasirink laiką, palik kontaktus ir ateik. Patirties nereikia.', 'Choose a time, leave your details and come along. No experience needed.'),
  },
  contacts: {
    nav: tx('Kontaktai', 'Contacts'), title: tx('Kontaktai – PULSAS (demo)', 'Contacts – PULSAS (demo)'), desc: tx('Telefonas, el. paštas, darbo laikas ir žemėlapis.', 'Phone, e-mail, opening hours and map.'),
    h1: tx('Kontaktai', 'Contacts'), lead: tx('Turi klausimą prieš ateidamas? Parašyk – atsakome darbo dienomis.', 'Have a question before you come? Write to us – we reply on working days.'),
  },
  privacy: {
    nav: tx('Privatumo politika', 'Privacy policy'), title: tx('Privatumo politika – PULSAS (demo)', 'Privacy policy – PULSAS (demo)'), desc: tx('Kokius duomenis naudoja ši demonstracinė svetainė.', 'What data this demo site uses.'),
    h1: tx('Privatumo politika', 'Privacy policy'), lead: tx('Atnaujinta 2026 m. gruodžio 23 d.', 'Updated 23 December 2026'),
  },
};

export const phone = '+370 600 00000';

/** SAMPLE quotes. The studio is fictional, so are these people; the page says so next to them. Replace with real, permitted reviews. */
export const reviews = {
  h2: tx('Ką sakytų klientai', 'What clients might say'),
  note: tx('Pavyzdiniai atsiliepimai. Studija ir šie žmonės išgalvoti.', 'Sample reviews. The studio and these people are made up.'),
  list: [
    { text: tx('Bijojau, kad nespėsiu kartu su grupe. Treneris parodė **lengvesnį variantą** ir visą laiką buvo šalia.', 'I was afraid I would not keep up. The coach showed me an **easier option** and stayed close the whole time.'), who: tx('Rasa, pirma treniruotė', 'Rasa, first class') },
    { text: tx('Pagaliau supratau, kaip **taisyklingai kelti štangą**. Svorį didinu kas kelias savaites.', 'I finally understand how to **lift a barbell properly**. I add weight every few weeks.'), who: tx('Tomas, jėgos treniruotės', 'Tomas, strength classes') },
    { text: tx('Grupė maža, o **laiką išsirenku iš anksto**. Po darbo nebereikia galvoti, ką daryti salėje.', 'The group is small and I **choose my time in advance**. After work I no longer have to think about what to do in the gym.'), who: tx('Monika, funkcinės treniruotės', 'Monika, functional classes') },
  ],
};

export const contacts = {
  call: tx('Telefonas', 'Phone'), callNote: tx('Pavyzdinis numeris, skambinti nereikia.', 'Sample number, please do not call it.'),
  mail: tx('El. paštas', 'E-mail'), mailNote: tx('Pavyzdinis adresas, laiškai nepristatomi.', 'Sample address, messages are not delivered.'),
  place: tx('Vieta', 'Location'), placeText: tx('Vilniaus centras', 'Vilnius city centre'), placeNote: tx('Studija išgalvota, todėl žemėlapyje pažymėta zona, ne tikras adresas.', 'The studio is fictional, so the map marks an area, not a real address.'),
  map: tx('Žemėlapis: Vilniaus centras', 'Map: Vilnius city centre'), hint: tx('Artink mygtukais arba dviem pirštais. Pelės ratukas veikia spustelėjus žemėlapį.', 'Zoom with the buttons or two fingers. The mouse wheel works after you click the map.'),
  home: tx('Grįžti į vietą', 'Back to the location'), big: tx('Atidaryti „OpenStreetMap“', 'Open in OpenStreetMap'), noMap: tx('Žemėlapis kraunamas.', 'The map is loading.'),
};

/** What this demo site really does today. [..] = what a real studio must fill in before launch. */
export const privacy: { h: string; p: string[] }[] = [
  { h: tx('Trumpai', 'In short'), p: [tx('Tai demonstracinis projektas. **Formos niekur nesiunčiamos**, slapukų nenaudojame, lankytojų nesekame ir reklamos nerodome.', 'This is a demo project. **Forms are not sent anywhere**, we use no cookies, we do not track visitors and show no advertising.')] },
  { h: tx('Kas vyksta su formos duomenimis', 'What happens to form data'), p: [tx('Vardas, el. paštas, telefonas ir komentaras lieka tavo naršyklėje, kol uždarai langą. Jei pasirenki „Atidaryti el. laišką“, duomenys perkeliami į laiško juodraštį **tavo el. pašto programoje**. Išsiunti jį tik tu.', 'Your name, e-mail, phone and comment stay in your browser until you close the window. If you choose “Open the e-mail”, they are copied into a draft **in your own mail app**. Only you can send it.')] },
  { h: tx('Kas įrašoma tavo įrenginyje', 'What is stored on your device'), p: [tx('Tik vienas nustatymas: ar įjungei, ar išjungei **svetainės animacijas**. Jis įrašomas tik paspaudus mygtuką puslapio apačioje. Ištrinsi jį išvalęs naršyklės duomenis.', 'Only one setting: whether you turned **the site’s animations** on or off. It is saved only when you press the button at the bottom of the page. Clearing your browser data removes it.')] },
  { h: tx('Kitos paslaugos', 'Other services'), p: [tx('**„GitHub Pages“** talpina svetainę ir saugumo tikslais gali fiksuoti lankytojo IP adresą.', '**GitHub Pages** hosts the site and may record visitors’ IP addresses for security.'), tx('**„OpenStreetMap“** siunčia žemėlapio vaizdus. Atidarius puslapį „Kontaktai“, jos serveriai gauna tavo IP adresą. Kituose puslapiuose žemėlapis nekraunamas.', '**OpenStreetMap** provides the map pictures. When you open the Contacts page, its servers receive your IP address. The map is not loaded on other pages.')] },
  { h: tx('Kai svetainė priklausys tikrai studijai', 'When the site belongs to a real studio'), p: [tx('Prieš priimant tikras registracijas čia turi būti įrašyta: **duomenų valdytojas** [pavadinimas, kodas, adresas, el. paštas], **tikslas** (registracija ir atsakymas į užklausą), **teisinis pagrindas** [nurodyti], **saugojimo laikas** [nurodyti] ir **duomenų gavėjai** [formos ir el. pašto paslaugų teikėjai].', 'Before taking real bookings this page must state: **the data controller** [name, company code, address, e-mail], **the purpose** (booking and replying to a request), **the legal basis** [to be stated], **the retention period** [to be stated] and **the recipients** [form and e-mail providers].')] },
  { h: tx('Tavo teisės', 'Your rights'), p: [tx('Pagal BDAR gali prašyti **susipažinti su savo duomenimis**, juos ištaisyti, ištrinti, apriboti jų tvarkymą, perkelti juos arba atšaukti sutikimą. Dėl pažeidimo gali kreiptis į **Valstybinę duomenų apsaugos inspekciją** (vdai.lrv.lt).', 'Under the GDPR you can ask to **see your data**, correct it, delete it, restrict its use, move it elsewhere or withdraw consent. You can complain to the Lithuanian **State Data Protection Inspectorate** (vdai.lrv.lt).')] },
];

export const about = {
  h2: tx('Kas yra PULSAS', 'What PULSAS is'),
  text: tx(
    'PULSAS – **funkcinių treniruočių studija** Vilniuje. Čia sportuoji **mažoje grupėje iki 14 žmonių**, todėl **treneris mato kiekvieną**: parodo pratimą, pataiso techniką ir parenka tau tinkamą variantą. Ateik **sustiprėti**, **pagerinti ištvermę** arba **atgauti lankstumą**. Tinka ir tiems, kas sportuoja **pirmą kartą**.',
    'PULSAS is a **functional training studio** in Vilnius. You train in a **small group of up to 14 people**, so **the coach sees everyone**: they show the exercise, correct your technique and pick the option that suits you. Come to **get stronger**, **build endurance** or **move more freely**. It also works if this is your **very first time**.',
  ),
};

/** The four columns of the logo as doors to the pages. */
export const doors: { key: PageKey; img: string; text: string }[] = [
  { key: 'classes', img: 'door-classes', text: tx('Keturios rūšys, 45–60 min.', 'Four kinds, 45–60 min') },
  { key: 'studio', img: 'door-studio', text: tx('Salė, įranga ir darbo laikas', 'The room, equipment and hours') },
  { key: 'coaches', img: 'door-coaches', text: tx('Kas veda ir kam tinka', 'Who teaches and who they suit') },
  { key: 'prices', img: 'door-prices', text: tx('Po vieną, paketas ar narystė', 'Single, pack or membership') },
];

export const kinds: Record<FormatId, { alt: string; forWho: string; what: string; flow: [number, string][] }> = {
  mobility: {
    alt: tx('Klientė tempiasi ant kilimėlio, treneris stebi šalia', 'A client stretches on a mat while the coach watches'),
    forWho: tx('Visiems: po ilgų valandų **prie stalo**, po sunkios savaitės arba greta jėgos treniruočių.', 'Everyone: after long hours **at a desk**, after a hard week or alongside strength training.'),
    what: tx('Judini **klubus, pečius ir nugarą**, tempiesi ir ramiai kvėpuoji. Jokių šuolių. Kilimėliai ir volai – vietoje.', 'You move your **hips, shoulders and back**, stretch and breathe calmly. No jumps. Mats and rollers are provided.'),
    flow: [[10, tx('apšilimas', 'warm-up')], [25, tx('sąnarių mobilumas', 'joint mobility')], [15, tx('tempimas', 'stretching')]],
  },
  functional: {
    alt: tx('Klientė ir treneris ridena didelę padangą', 'A client and the coach flip a large tyre'),
    forWho: tx('Tiems, kas nori **kasdien jaustis stipresni**: lengviau kelti, nešti ir pasisukti.', 'Anyone who wants to **feel stronger every day**: lift, carry and turn with less effort.'),
    what: tx('Dirbi **stotelėmis ratu**: medicininiai kamuoliai, giros, hanteliai ir savo svoris. Tarp stotelių – trumpas atokvėpis.', 'You work through **stations in a circuit**: medicine balls, kettlebells, dumbbells and bodyweight, with a short breather in between.'),
    flow: [[10, tx('apšilimas', 'warm-up')], [35, tx('darbas stotelėmis', 'stations')], [10, tx('tempimas', 'stretching')]],
  },
  strength: {
    alt: tx('Klientė laiko štangą ant pečių', 'A client holds a barbell on her shoulders'),
    forWho: tx('Pradedantiesiems, kurie nori **išmokti taisyklingai kelti**, ir pažengusiems, kurie nori kelti daugiau.', 'Beginners who want to **learn to lift properly** and experienced lifters who want to lift more.'),
    what: tx('**Pritūpimai, traukos ir spaudimai.** 3–4 pagrindinio pratimo serijos su poilsiu tarp jų, **iki 10 žmonių** grupėje.', '**Squats, pulls and presses.** 3–4 sets of the main lift with rest in between, in groups of **up to 10**.'),
    flow: [[15, tx('apšilimas, technika', 'warm-up, technique')], [40, tx('pagrindinis pratimas', 'main lift')], [5, tx('tempimas', 'stretch')]],
  },
  hiit: {
    alt: tx('Klientė šokinėja per šokdynę, treneris ją ragina', 'A client skips rope while the coach encourages her'),
    forWho: tx('Tiems, kas **jau sportuoja** ir nori daugiau ištvermės arba išsikrauti po darbo.', 'People who **already train** and want more endurance, or to let off steam after work.'),
    what: tx('**Trumpi intensyvūs intervalai** ir trumpas poilsis: šokdynės, irklavimo treniruoklis, giros. **Tempą renkiesi pats.**', '**Short, intense intervals** with short rests: jump ropes, rowing machine, kettlebells. **You set the pace.**'),
    flow: [[10, tx('apšilimas', 'warm-up')], [28, tx('intervalai', 'intervals')], [7, tx('atsistatymas', 'cool-down')]],
  },
};

export const crew: Record<CoachId, { alt: string; how: string; pick: string }> = {
  ieva: {
    alt: tx('Trenerė Ieva', 'Coach Ieva'),
    how: tx('Ieva pradeda nuo **judesio kokybės**: pirmiausia išmoksti pratimą be svorio, tik tada jį sunkini. Veda funkcines ir mobilumo treniruotes, dažnai dirba su pradedančiaisiais.', 'Ieva starts with **how you move**: you learn the exercise without weight first and only then make it harder. She teaches Functional and Mobility, often with beginners.'),
    pick: tx('Pradedi nuo nulio, grįžti po pertraukos arba jautiesi sustingęs.', 'You are starting from zero, coming back after a break or feeling stiff.'),
  },
  lukas: {
    alt: tx('Treneris Lukas', 'Coach Lukas'),
    how: tx('Lukas moko **štangos technikos** ir jėgos programą dėlioja **kelių savaičių ciklais**, kad svoris augtų nuosekliai. Jo jėgos treniruotėse – iki 10 žmonių.', 'Lukas teaches **barbell technique** and plans strength work in **cycles of several weeks**, so the weight grows steadily. His strength classes take up to 10 people.'),
    pick: tx('Nori išmokti kelti štangą arba matyti aiškią pažangą.', 'You want to learn to lift a barbell or see clear progress.'),
  },
  dovydas: {
    alt: tx('Treneris Dovydas', 'Coach Dovydas'),
    how: tx('Dovydas veda **intervalines treniruotes** ir laiko grupės tempą. Kiekvienam pratimui parodo **lengvesnį ir sunkesnį** variantą, todėl greta gali dirbti skirtingo pajėgumo žmonės.', 'Dovydas teaches **interval classes** and keeps the pace of the group. He shows an **easier and a harder** option for every exercise, so people of different fitness levels can work side by side.'),
    pick: tx('Trūksta ištvermės arba nori gerai išsikrauti po darbo.', 'You need more endurance or want to let off steam after work.'),
  },
};

export const studioText = {
  blocks: [
    { h: tx('Kas čia vyksta', 'What happens here'), p: tx('PULSAS salėje vyksta **tik grupinės treniruotės su treneriu**. Tau nereikia galvoti, nuo ko pradėti ar kiek kartoti: treniruotės eiga paruošta iš anksto, o treneris ją veda nuo apšilimo iki tempimo.', 'PULSAS runs **only coach-led group classes**. You do not have to work out where to start or how many repetitions to do: the class is planned in advance and the coach leads it from warm-up to stretching.') },
    { h: tx('Kam skirta', 'Who it is for'), p: tx('Žmonėms, kurie nori sportuoti **reguliariai ir saugiai**, bet nenori to daryti vieni. Pradedantieji gauna **lengvesnį pratimo variantą**, pažengę – sunkesnį, todėl toje pačioje grupėje užtenka darbo visiems.', 'People who want to train **regularly and safely** but not alone. Beginners get an **easier option**, experienced people a harder one, so there is enough work for everyone in the same group.') },
    { h: tx('Kaip dirbame', 'How we work'), p: tx('Prieš pirmą treniruotę treneris paklausia apie **tavo patirtį ir traumas**. Per treniruotę parodo pratimą, apeina grupę ir **pataiso techniką**. Svorį ir tempą renkiesi pats.', 'Before your first class the coach asks about **your experience and any injuries**. During the class they show the exercise, walk around the group and **correct your technique**. You choose the weight and the pace.') },
  ],
  roomH: tx('Viena salė. Maža grupė. Treneris šalia.', 'One room. A small group. A coach beside you.'),
  room: [
    { h: tx('Iki 14 žmonių', 'Up to 14 people'), p: tx('Jėgos treniruotėse – **iki 10**, kad kiekvienam užtektų vietos prie štangos.', '**Up to 10** in strength classes, so everyone has room at the barbell.') },
    { h: tx('Įranga visam kūnui', 'Equipment for the whole body'), p: tx('Štangos ir diskai, giros, hanteliai, medicininiai kamuoliai, virvės, dėžės, žiedai, skersinis ir irklavimo treniruoklis.', 'Barbells and plates, kettlebells, dumbbells, medicine balls, ropes, boxes, rings, a pull-up bar and a rowing machine.') },
    { h: tx('Vietoje', 'On site'), p: tx('**Spintelės ir dušai**, kilimėliai ir volai. Pasiimk tik aprangą, švarius batelius, gertuvę ir rankšluostį.', '**Lockers and showers**, mats and rollers. Just bring sportswear, clean shoes, a water bottle and a towel.') },
  ],
  alts: [
    tx('Klientė kelia štangą nuo žemės, treneris stovi šalia ir stebi techniką prie didelių langų', 'A client lifts a barbell from the floor while the coach watches her technique by the tall windows'),
    tx('Šuolis ant medinės dėžės, fone sudėti štangos diskai', 'A jump onto a wooden box with barbell plates in the background'),
    tx('Klientė dirba su kovinėmis virvėmis', 'A client works with battle ropes'),
  ],
  hours: tx('Darbo laikas', 'Opening hours'),
};
