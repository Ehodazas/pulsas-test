# PULSAS – testinė versija

Lietuviškai: **https://ehodazas.github.io/pulsas-test/** · Angliškai: **https://ehodazas.github.io/pulsas-test/en/**

Funkcinių treniruočių studijos Vilniuje demonstracinė svetainė. Studija, treneriai, **atsiliepimai, telefonas**, kainos, tvarkaraštis ir laisvų vietų skaičius išgalvoti ir svetainėje taip pažymėti. Registracijos forma veikia demonstraciniu režimu: niekas niekur nesiunčiama.

## Puslapiai

| Puslapis | Kas jame |
| --- | --- |
| [Pradžia](https://ehodazas.github.io/pulsas-test/) | Kas yra PULSAS, keturios „durys“ į puslapius, pavyzdiniai atsiliepimai, nemokama pirma treniruotė |
| [Treniruotės](https://ehodazas.github.io/pulsas-test/treniruotes.html) | Kam tinka, kas vyksta, kiek minučių trunka kiekviena dalis |
| [Tvarkaraštis](https://ehodazas.github.io/pulsas-test/tvarkarastis.html) | Dienos ir savaitės rodinys, filtrai, registracija iki 14 dienų į priekį |
| [Kainos](https://ehodazas.github.io/pulsas-test/kainos.html) | Kiek sumoki ir kiek atsieina viena treniruotė, savaitės planas, .ics failas |
| [Treneriai](https://ehodazas.github.io/pulsas-test/treneriai.html) | Kaip dirba, kam tinka, artimiausia treniruotė |
| [Studija](https://ehodazas.github.io/pulsas-test/studija.html) | Kas vyksta, kam skirta, įranga |
| [Kontaktai](https://ehodazas.github.io/pulsas-test/kontaktai.html) | Interaktyvus žemėlapis, telefonas, el. paštas |
| [Privatumo politika](https://ehodazas.github.io/pulsas-test/privatumas.html) | Ką ši demonstracinė svetainė iš tikrųjų daro su duomenimis |

## Kaip atrodo

![Kompiuteryje](perziura/kompiuteris.webp)

![Telefone](perziura/telefonas.webp)

## Animacijos

Pirmo ekrano stulpeliai juda paskui pelę ir slenkant; „durys“ prasiplečia užvedus pelę; svarbiausi žodžiai pažymimi slenkant; treniruočių nuotrauką uždengia ir atidengia keturi stulpeliai; naujas puslapis užkyla keturiais laiptais. Jei įrenginyje animacijos išjungtos, jas galima įjungti mygtuku puslapio apačioje.

## Matavimai (2026-12-23, vietinė versija)

Lighthouse telefone: pradžia 96 (3 matavimų mediana), kontaktai 93, prieinamumas 100. SEO balas sąmoningai žemas: puslapis paslėptas nuo paieškos (`noindex`). Playwright: 320–1920 px, Chromium, Firefox ir WebKit. Tikrame telefone ir su ekrano skaitytuvu netikrinta.

## Dizainas

Sistema – logotipo keturi stulpeliai. Spalvos: žalsvai mėlyna #12323a, persikinė #f5b597, šviesi #eef2ef. Šriftai: Bricolage Grotesque ir Onest (SIL Open Font License 1.1). Nuotraukos: Unsplash. Žemėlapis: Leaflet, duomenys © „OpenStreetMap“ bendradarbiai.

Skaitomas kodas: `saltinis/` (visi tekstai abiem kalbomis – `content.ts`; naudoja bendrus PULSAS modulius, atskirai nesikompiliuoja).

## Visas tekstas lietuviškai

### PULSAS – funkcinės treniruotės Vilniuje (demo)

```text
Judėk savo ritmu
Jėgos, funkcinės, mobilumo ir HIIT treniruotės mažose grupėse Vilniuje.
Išbandyk nemokamai
Žiūrėti tvarkaraštį
Artimiausia laisva treniruotė: rytoj, gruodžio 24 d., 07:00.
Kas yra PULSAS
PULSAS – funkcinių treniruočių studija Vilniuje. Čia sportuoji mažoje grupėje iki 14 žmonių, todėl treneris mato kiekvieną: parodo pratimą, pataiso techniką ir parenka tau tinkamą variantą. Ateik sustiprėti, pagerinti ištvermę arba atgauti lankstumą. Tinka ir tiems, kas sportuoja pirmą kartą.
Daugiau apie studiją
Treniruotės
Keturios rūšys, 45–60 min.
Studija
Salė, įranga ir darbo laikas
Treneriai
Kas veda ir kam tinka
Kainos
Po vieną, paketas ar narystė
Ką sakytų klientai
Pavyzdiniai atsiliepimai. Studija ir šie žmonės išgalvoti.
„Bijojau, kad nespėsiu kartu su grupe. Treneris parodė lengvesnį variantą ir visą laiką buvo šalia.“
Rasa, pirma treniruotė
„Pagaliau supratau, kaip taisyklingai kelti štangą. Svorį didinu kas kelias savaites.“
Tomas, jėgos treniruotės
„Grupė maža, o laiką išsirenku iš anksto. Po darbo nebereikia galvoti, ką daryti salėje.“
Monika, funkcinės treniruotės
Pirma treniruotė nemokama
Vieną kartą vienam žmogui, į treniruotę visiems lygiams arba pradedantiesiems.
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
```

### Treniruotės – PULSAS (demo)

```text
Treniruotės
Keturios rūšys, nuo ramios iki intensyvios. Visas veda treneris, o kiekvienas pratimas turi lengvesnį variantą.
Mobilumo treniruotė (Mobility)
50 min, intensyvumas žemas
Kam tinka. Visiems: po ilgų valandų prie stalo, po sunkios savaitės arba greta jėgos treniruočių.
Kas vyksta. Judini klubus, pečius ir nugarą, tempiesi ir ramiai kvėpuoji. Jokių šuolių. Kilimėliai ir volai – vietoje.
Pradedantiesiems. Tinka nuo pirmos treniruotės.
10 min
apšilimas
25 min
sąnarių mobilumas
15 min
tempimas
Rasti laiką
Funkcinė treniruotė (Functional)
55 min, intensyvumas vidutinis
Kam tinka. Tiems, kas nori kasdien jaustis stipresni: lengviau kelti, nešti ir pasisukti.
Kas vyksta. Dirbi stotelėmis ratu: medicininiai kamuoliai, giros, hanteliai ir savo svoris. Tarp stotelių – trumpas atokvėpis.
Pradedantiesiems. Tinka, yra lengvesnių variantų.
10 min
apšilimas
35 min
darbas stotelėmis
10 min
tempimas
Rasti laiką
Jėgos treniruotė (Strength)
60 min, intensyvumas vidutinis–aukštas
Kam tinka. Pradedantiesiems, kurie nori išmokti taisyklingai kelti, ir pažengusiems, kurie nori kelti daugiau.
Kas vyksta. Pritūpimai, traukos ir spaudimai. 3–4 pagrindinio pratimo serijos su poilsiu tarp jų, iki 10 žmonių grupėje.
Pradedantiesiems. Tinka, technikos mokome nuo pradžių.
15 min
apšilimas, technika
40 min
pagrindinis pratimas
5 min
tempimas
Rasti laiką
Intensyvi intervalinė treniruotė (HIIT)
45 min, intensyvumas aukštas
Kam tinka. Tiems, kas jau sportuoja ir nori daugiau ištvermės arba išsikrauti po darbo.
Kas vyksta. Trumpi intensyvūs intervalai ir trumpas poilsis: šokdynės, irklavimo treniruoklis, giros. Tempą renkiesi pats.
Pradedantiesiems. Geriau po kelių kitų treniruočių.
10 min
apšilimas
28 min
intervalai
7 min
atsistatymas
Rasti laiką
Pirma treniruotė nemokama
Pasirink laiką, palik kontaktus ir ateik. Patirties nereikia.
Pasirinkti laiką
```

### Tvarkaraštis – PULSAS (demo)

```text
Tvarkaraštis
Pasirink treniruotę ir palik kontaktus. Vietą patvirtina studija el. paštu.
Visos
Mobilumo
Funkcinė
Jėgos
HIIT
Diena
Savaitė
Daugiau filtrų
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
```

### Kainos – PULSAS (demo)

```text
Kainos
Pasakyk, kaip dažnai planuoji ateiti, ir parodysime, kas tau apsimoka.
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
```

### Treneriai – PULSAS (demo)

```text
Treneriai
Trys treneriai, trys skirtingi tempai. Pasirink trenerį ir pamatysi, kam jis tinka ir kada veda treniruotes.
Ieva K.
Funkcinių treniruočių trenerė
Ieva pradeda nuo judesio kokybės: pirmiausia išmoksti pratimą be svorio, tik tada jį sunkini. Veda funkcines ir mobilumo treniruotes, dažnai dirba su pradedančiaisiais.
Rinkis, jei pradedi nuo nulio, grįžti po pertraukos arba jautiesi sustingęs.
Stiprybės: pirmi žingsniai, judesio kokybė, mobilumas.
Veda: Funkcinė treniruotė (Functional), Mobilumo treniruotė (Mobility).
Artimiausia: rytoj, gruodžio 24 d., 18:45, Mobilumo treniruotė (Mobility). Liko 6 vietos.
Visos šio trenerio treniruotės
Lukas R.
Jėgos treniruočių treneris
Lukas moko štangos technikos ir jėgos programą dėlioja kelių savaičių ciklais, kad svoris augtų nuosekliai. Jo jėgos treniruotėse – iki 10 žmonių.
Rinkis, jei nori išmokti kelti štangą arba matyti aiškią pažangą.
Stiprybės: štangos technika, pažangos planas, mažos grupės.
Veda: Jėgos treniruotė (Strength), Funkcinė treniruotė (Functional).
Visos šio trenerio treniruotės
Dovydas P.
Ištvermės ir HIIT treneris
Dovydas veda intervalines treniruotes ir laiko grupės tempą. Kiekvienam pratimui parodo lengvesnį ir sunkesnį variantą, todėl greta gali dirbti skirtingo pajėgumo žmonės.
Rinkis, jei trūksta ištvermės arba nori gerai išsikrauti po darbo.
Stiprybės: intervalai, ištvermė, tempas grupėje.
Veda: Intensyvi intervalinė treniruotė (HIIT), Funkcinė treniruotė (Functional).
Visos šio trenerio treniruotės
Ieva
, funkcinių treniruočių trenerė
Lukas
, jėgos treniruočių treneris
Dovydas
, ištvermės ir hiit treneris
Pirma treniruotė nemokama
Pasirink laiką, palik kontaktus ir ateik. Patirties nereikia.
Pasirinkti laiką
```

### Studija – PULSAS (demo)

```text
Studija
Viena salė, maža grupė ir treneris šalia nuo apšilimo iki tempimo.
Kas čia vyksta
PULSAS salėje vyksta tik grupinės treniruotės su treneriu. Tau nereikia galvoti, nuo ko pradėti ar kiek kartoti: treniruotės eiga paruošta iš anksto, o treneris ją veda nuo apšilimo iki tempimo.
Kam skirta
Žmonėms, kurie nori sportuoti reguliariai ir saugiai, bet nenori to daryti vieni. Pradedantieji gauna lengvesnį pratimo variantą, pažengę – sunkesnį, todėl toje pačioje grupėje užtenka darbo visiems.
Kaip dirbame
Prieš pirmą treniruotę treneris paklausia apie tavo patirtį ir traumas. Per treniruotę parodo pratimą, apeina grupę ir pataiso techniką. Svorį ir tempą renkiesi pats.
Viena salė. Maža grupė. Treneris šalia.
Iki 14 žmonių
Jėgos treniruotėse – iki 10, kad kiekvienam užtektų vietos prie štangos.
Įranga visam kūnui
Štangos ir diskai, giros, hanteliai, medicininiai kamuoliai, virvės, dėžės, žiedai, skersinis ir irklavimo treniruoklis.
Vietoje
Spintelės ir dušai, kilimėliai ir volai. Pasiimk tik aprangą, švarius batelius, gertuvę ir rankšluostį.
Pirma treniruotė nemokama
Pasirink laiką, palik kontaktus ir ateik. Patirties nereikia.
Pasirinkti laiką
```

### Pirma treniruotė nemokama – PULSAS (demo)

```text
Pirma treniruotė nemokama
Pasirink laiką, palik kontaktus ir ateik. Patirties nereikia.
Pasirink laiką
Vieną kartą vienam žmogui, į treniruotę visiems lygiams arba pradedantiesiems.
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
Prieš ateinant
Atvyk 10 min. anksčiau
Spėsi persirengti ir papasakoti treneriui apie savo patirtį ir traumas.
Ką pasiimti
Sportinė apranga, švarūs bateliai, gertuvė ir rankšluostis. Spintelės ir dušai – vietoje.
Pasakyk, kad esi pirmą kartą
Treneris parodys lengvesnius pratimų variantus.
Niekada nesportavau grupėje. Ar man tiks?
Kaip vyksta pirma treniruotė?
Kaip atšaukti registraciją?
Kurią treniruotę rinktis?
```

### Kontaktai – PULSAS (demo)

```text
Kontaktai
Turi klausimą prieš ateidamas? Parašyk – atsakome darbo dienomis.
Telefonas
+370 600 00000
Pavyzdinis numeris, skambinti nereikia.
El. paštas
labas@pulsas.example
Pavyzdinis adresas, laiškai nepristatomi.
Užduoti klausimą
Vieta
Vilniaus centras
Studija išgalvota, todėl žemėlapyje pažymėta zona, ne tikras adresas.
Artink mygtukais arba dviem pirštais. Pelės ratukas veikia spustelėjus žemėlapį.
Grįžti į vietą
Atidaryti „OpenStreetMap“
```

### Privatumo politika – PULSAS (demo)

```text
Privatumo politika
Atnaujinta 2026 m. gruodžio 23 d.
Trumpai
Tai demonstracinis projektas. Formos niekur nesiunčiamos, slapukų nenaudojame, lankytojų nesekame ir reklamos nerodome.
Kas vyksta su formos duomenimis
Vardas, el. paštas, telefonas ir komentaras lieka tavo naršyklėje, kol uždarai langą. Jei pasirenki „Atidaryti el. laišką“, duomenys perkeliami į laiško juodraštį tavo el. pašto programoje. Išsiunti jį tik tu.
Kas įrašoma tavo įrenginyje
Tik vienas nustatymas: ar įjungei, ar išjungei svetainės animacijas. Jis įrašomas tik paspaudus mygtuką puslapio apačioje. Ištrinsi jį išvalęs naršyklės duomenis.
Kitos paslaugos
„GitHub Pages“ talpina svetainę ir saugumo tikslais gali fiksuoti lankytojo IP adresą.
„OpenStreetMap“ siunčia žemėlapio vaizdus. Atidarius puslapį „Kontaktai“, jos serveriai gauna tavo IP adresą. Kituose puslapiuose žemėlapis nekraunamas.
Kai svetainė priklausys tikrai studijai
Prieš priimant tikras registracijas čia turi būti įrašyta: duomenų valdytojas [pavadinimas, kodas, adresas, el. paštas], tikslas (registracija ir atsakymas į užklausą), teisinis pagrindas [nurodyti], saugojimo laikas [nurodyti] ir duomenų gavėjai [formos ir el. pašto paslaugų teikėjai].
Tavo teisės
Pagal BDAR gali prašyti susipažinti su savo duomenimis, juos ištaisyti, ištrinti, apriboti jų tvarkymą, perkelti juos arba atšaukti sutikimą. Dėl pažeidimo gali kreiptis į Valstybinę duomenų apsaugos inspekciją (vdai.lrv.lt).
```
