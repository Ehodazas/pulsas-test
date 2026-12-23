# PULSAS – testinis prototipas

Gyva versija: **https://ehodazas.github.io/pulsas-test/**

Funkcinių treniruočių studijos Vilniuje demonstracinis puslapis (lietuviškai). Studija, treneriai, kainos, tvarkaraštis ir laisvų vietų skaičius išgalvoti. Registracijos forma veikia demonstraciniu režimu: niekas niekur nesiunčiama.

## Kaip atrodo

Kompiuteryje:

![Kompiuteryje](perziura/kompiuteris.webp)

Telefone (puslapis iš kairės į dešinę, iš viršaus į apačią):

![Telefone](perziura/telefonas.webp)

## Kas veikia

- Tvarkaraštis su datomis (Vilniaus laikas): dienos laiko juosta ir savaitės rodinys su pavadinimais. Laisvos, pilnos, pasibaigusios ir filtro neatitinkančios treniruotės skiriasi forma. Registracija iki 14 dienų į priekį.
- Filtras pagal treniruotės rūšį; paros metas, lygis, treneris ir laisvos vietos – „Daugiau filtrų“.
- Registracija, laukiančiųjų sąrašas, nemokama pirma treniruotė, paketo ir narystės užklausa.
- Kainų palyginimas 1–4 kartams per savaitę: atskirai rodoma, kiek sumoki ir kiek atsieina viena treniruotė.
- Savaitės planas: galima pakeisti treniruotę ir atsisiųsti kalendoriaus failą (.ics).
- Keturios treniruotės: slenkant nuotrauką uždengia ir atidengia keturi logotipo stulpeliai. Įjungus „mažiau judesio“ (taip pat kai Windows animacijos išjungtos) rodoma rami versija.

## Matavimai (2026-12-23, vietinė versija)

Lighthouse telefone 100 (3 matavimų mediana; ankstesnė versija 92), kompiuteryje 100, prieinamumas 100. LCP telefone 1,59 s, CLS 0. SEO balas sąmoningai žemas: demonstracinis puslapis paslėptas nuo paieškos (`noindex`). Playwright: 320–1920 px, Chromium, Firefox ir WebKit. Tikrame telefone ir su ekrano skaitytuvu netikrinta.

## Dizainas

Sistema – logotipo keturi stulpeliai (platus, siauras, siauras, platus). Spalvos: žalsvai mėlyna #12323a, persikinė #f5b597, šviesi #eef2ef. Šriftai: antraštėms Bricolage Grotesque, tekstui Onest (abu SIL Open Font License 1.1). Nuotraukos: Unsplash.

Skaitomas kodas: `saltinis/` (naudoja bendrus PULSAS modulius, atskirai nesikompiliuoja).

## Visas puslapio tekstas

```text
Judėk savo ritmu
Jėgos, funkcinės, mobilumo ir HIIT treniruotės mažose grupėse Vilniuje.
Išbandyk nemokamai
Žiūrėti tvarkaraštį
Artimiausia laisva treniruotė: rytoj, gruodžio 24 d., 07:00.

---

Tvarkaraštis
Pasirink treniruotę ir palik kontaktus. Vietą patvirtina studija el. paštu.
Diena
Savaitė
Visos
Mobilumo
Funkcinė
Jėgos
HIIT
Daugiau filtrų
Paros metas
visas
rytas (iki 11 val.)
diena (11–17 val.)
vakaras (nuo 17 val.)
Lygis
visi
visi lygiai
pradedantiesiems
pažengusiems
Treneris
visi
Ieva K.
Lukas R.
Dovydas P.
Tik su laisvomis vietomis
←
Pr
21
An
22
Tr
23
Kt
24
Pn
25
Št
26
Sk
27
→
Ketvirtadienis, gruodžio 24 d.: 4 treniruotės su laisvomis vietomis
07:00
Funkcinė
Liko 7
12:15
Jėgos
Liko 6
17:30
HIIT
Liko 1
18:45
Mobilumo
Liko 6
7
9
11
13
15
17
19
21
Laisva
Pilna, laukiančiųjų sąrašas
Pasibaigė
Neatitinka filtro
Funkcinė treniruotė (Functional)
Rytoj, gruodžio 24 d., 07:00–07:55
Dovydas P.
Visi lygiai
Liko 7 vietos
Registruotis

---

Keturios treniruotės
Mobilumo treniruotė (Mobility)
Ramus tempas sąnariams ir nugarai. 50 min, intensyvumas žemas.
10 min apšilimas, 25 min sąnarių mobilumas, 15 min tempimas ir kvėpavimas.
Rasti laiką
Funkcinė treniruotė (Functional)
Jėga, kurios reikia kasdien. 55 min, intensyvumas vidutinis.
10 min apšilimas, 35 min darbas stotelėmis, 10 min tempimas.
Rasti laiką
Jėgos treniruotė (Strength)
Mokaisi kelti štangą ir matai pažangą. 60 min, intensyvumas vidutinis–aukštas.
15 min apšilimas ir technika, 40 min pagrindinio pratimo serijos, 5 min tempimas.
Rasti laiką
Intensyvi intervalinė treniruotė (HIIT)
Trumpi intervalai ištvermei. 45 min, intensyvumas aukštas.
10 min apšilimas, 28 min intervalai, 7 min atsistatymas.
Rasti laiką

---

Viena salė. Maža grupė. Treneris šalia.
Treneris mato kiekvieną
Parodo pratimą, pataiso techniką ir pasiūlo lengvesnį ar sunkesnį variantą.
Iki 14 žmonių
Jėgos treniruotėse – iki 10, kad kiekvienam užtektų vietos prie štangos.
Įranga visam kūnui
Štangos ir diskai, giros, medicininiai kamuoliai, virvės, dėžės, žiedai, skersinis ir irklavimo treniruokliai.

---

Kainos
Kiek kartų per savaitę planuoji ateiti?
1
2
3
4
Ateinant 2 kartus per savaitę labiausiai tinka 8 treniruočių paketas: viena treniruotė atsieina apie 11,13 €, o perkant po vieną – 15 €.
Vienkartinė treniruotė
Sumoki
15 €
kiekvieną kartą
Viena treniruotė atsieina
15 €
Kaina nepriklauso nuo to, kaip dažnai ateini.
Galioja
pasirinktai treniruotei
Atnaujinimas
nėra, moki tik už apsilankymą
Atšaukimas
likus ne mažiau kaip 6 val.*
Rinktis treniruotę
Tinka tavo ritmui
8 treniruočių paketas
Sumoki
89 €
iš karto, už 8 treniruotes
Viena treniruotė atsieina
apie 11,13 €
Išnaudosi visas 8, užteks 4 savaitėms.
Galioja
6 savaites nuo pirmos treniruotės*
Atnaujinimas
automatiškai neatsinaujina*
Nepanaudotos
treniruotės po 6 savaičių nebegalioja*
Teirautis dėl paketo
Neribota narystė
Sumoki
119 €
kas mėnesį
Viena treniruotė atsieina
apie 13,73 €
Vidutiniškai 9 apsilankymai per mėnesį.
Galioja
kalendorinį mėnesį*
Atnaujinimas
atsinaujina kas mėnesį*
Atšaukimas
bet kada iki kito mokėjimo dienos*
Teirautis dėl narystės
Paketo vertė skaičiuojama per jo 6 savaites, narystės – per vidutinį mėnesį (52 savaitės / 12). Kainos demonstracinės, * sąlygos nepatvirtintos.
Registracijos, atšaukimo ir mokėjimo sąlygos
Registruotis galima likus ne daugiau kaip 14 dienų ir ne mažiau kaip 15 min. iki treniruotės*.
Registracija yra užklausa: vieta patvirtinama, kai studija atsako el. laišku.
Atšaukti galima likus ne mažiau kaip 6 valandoms iki treniruotės, parašius el. paštu*.
Mokėjimo informaciją atsiunčiame el. paštu, internetu mokėti nereikia.
Tavo savaitė: 2 treniruotės
Parinkome laisvas artimiausių 7 dienų treniruotes su poilsiu tarp jų. Netinkamą gali pakeisti.
Tikslas
atgauti lankstumą
sustiprinti visą kūną
išmokti kelti štangą
pagerinti ištvermę
Laikas
bet kada
ryte
dieną
vakare
Šiandien, 23 d.
Poilsis
Rytoj, 24 d.
07:00
Funkcinė, Dovydas P.
Liko 7 vietos
Registruotis
Keisti
Penktadienis, 25 d.
Poilsis
Šeštadienis, 26 d.
Poilsis
Sekmadienis, 27 d.
Poilsis
Pirmadienis, 28 d.
17:30
Jėgos, Lukas R.
Liko 6 vietos
Registruotis
Keisti
Antradienis, 29 d.
Poilsis
Atsisiųsti planą kalendoriui (.ics)
Tai tik priminimas sau. Vietas rezervuok atskirai.

---

Treneriai
Lukas R.
Jėgos treniruočių treneris
Sudaro jėgos programą kelių savaičių ciklais.
Šio trenerio treniruotės
Ieva K., funkcinių treniruočių trenerė
Lukas R., jėgos treniruočių treneris
Dovydas P., ištvermės ir hiit treneris

---

Pirma treniruotė nemokama
Vieną kartą vienam žmogui, į treniruotę visiems lygiams arba pradedantiesiems. Pasirink laiką, kuris tinka.
Tikslas
dar nežinau
atgauti lankstumą
sustiprinti visą kūną
išmokti kelti štangą
pagerinti ištvermę
Laikas
bet kada
ryte
dieną
vakare
Rytoj, gruodžio 24 d., 07:00
Funkcinė treniruotė (Functional)
Dovydas P., visi lygiai, liko 7 vietos
Registruotis
Rytoj, gruodžio 24 d., 12:15
Jėgos treniruotė (Strength)
Lukas R., pradedantiesiems, liko 6 vietos
Registruotis
Rytoj, gruodžio 24 d., 18:45
Mobilumo treniruotė (Mobility)
Ieva K., visi lygiai, liko 6 vietos
Registruotis

---

Pirmas kartas
Atvyk 10 min. anksčiau
Spėsi persirengti ir papasakoti treneriui apie savo patirtį ir traumas.
Ką pasiimti
Sportinė apranga, švarūs bateliai, gertuvė ir rankšluostis. Spintelės ir dušai – vietoje.
Pasakyk, kad esi pirmą kartą
Treneris parodys lengvesnius pratimų variantus.
Niekada nesportavau grupėje. Ar man tiks?
Kaip vyksta pirma treniruotė?
Kaip atšaukti registraciją?
Atšaukti galima likus ne mažiau kaip 6 valandoms iki treniruotės, parašius el. paštu. Vėliau atšaukta treniruotė įskaičiuojama į paketą.

---

Pulsas
Vilnius
labas@pulsas.example
Užduoti klausimą
Pirmadienis–penktadienis
06:30–21:30
Šeštadienis
08:30–14:00
Sekmadienis
09:30–13:00
Demonstracinis projektas. Studija, treneriai, kainos, tvarkaraštis, laisvos vietos ir * pažymėtos sąlygos išgalvoti. Nuotraukos iš „Unsplash“.
```
