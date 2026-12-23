# PULSAS – testinis prototipas

Gyva versija: **https://ehodazas.github.io/pulsas-test/**

Funkcinių treniruočių studijos Vilniuje demonstracinis puslapis (lietuviškai). Studija, treneriai, kainos, tvarkaraštis ir laisvų vietų skaičius išgalvoti. Registracijos forma veikia demonstraciniu režimu: niekas niekur nesiunčiama.

## Kaip atrodo

Kompiuteryje:

![Kompiuteryje](perziura/kompiuteris.webp)

Telefone (puslapis iš kairės į dešinę, iš viršaus į apačią):

![Telefone](perziura/telefonas.webp)

## Kas veikia

- Tvarkaraštis su datomis (Vilniaus laikas), dienos ir savaitės rodinys, filtrai pagal tikslą, lygį, trenerį ir laisvas vietas; registracija iki 14 dienų į priekį.
- Registracija, laukiančiųjų sąrašas, nemokama pirma treniruotė, narystės užklausa.
- Kainų palyginimas pagal tai, kiek kartų per savaitę sportuoji, ir savaitės planas iš laisvų treniruočių.
- Perėjimai slenkant: tvarkaraštis užslenka ant pirmo ekrano, treniruočių nuotraukos keičiasi juostomis, nauja spalva pakyla juostomis. Įjungus „mažiau judesio“ jie nerodomi.

## Dizainas

Spalvos: žalsvai mėlyna #12323a, persikinė #f5b597, šviesi #eef2ef. Šriftas: Onest (SIL Open Font License 1.1). Nuotraukos: Unsplash.

Skaitomas kodas: `saltinis/` (naudoja bendrus PULSAS modulius, atskirai nesikompiliuoja).

## Visas puslapio tekstas

```text
Judėk savo ritmu
Funkcinės treniruotės mažose grupėse Vilniuje. Pirma treniruotė nemokama.
Išbandyk nemokamai
Žiūrėti tvarkaraštį
Artimiausia laisva: šiandien, gruodžio 23 d., 18:45, Strength.

---

Tvarkaraštis
Pasirink dieną ir treniruotę, palik kontaktus. Vietą patvirtinsime el. paštu.
Diena
Savaitė
Visos
Atgauti lankstumą
Sustiprinti visą kūną
Išmokti kelti štangą
Pagerinti ištvermę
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
Tik laisvos vietos
Jau sportuoju, siūlyk ir pažengusiems
←
Pr
21
An
22
Šiandien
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
Trečiadienis, gruodžio 23 d.: 5 treniruotės
Ryte
Dieną
Vakare
07:00
HIIT
Įvyko
12:15
Functional
Įvyko
17:30
Functional
Baigta
18:45
Strength
Liko 1
20:00
Mobility
Liko 8
7
9
11
13
15
17
19
21
Strength, 18:45–19:45
Šiandien, gruodžio 23 d.
Lukas R.
Visi lygiai
Paskutinė vieta
Registruotis

---

Treniruotės
Keturios rūšys, nuo ramios iki intensyvios. Pradedantiesiems tinka pirmosios trys.
Atgauti lankstumą
Mobility, 50 min, intensyvumas žemas
10 min apšilimas, 25 min sąnarių mobilumas, 15 min tempimas ir kvėpavimas.
Rasti laiką
Sustiprinti visą kūną
Functional, 55 min, intensyvumas vidutinis
10 min apšilimas, 35 min darbas stotelėmis, 10 min tempimas.
Rasti laiką
Išmokti kelti štangą
Strength, 60 min, intensyvumas vidutinis–aukštas
15 min apšilimas ir technika, 40 min pagrindinio pratimo serijos, 5 min tempimas.
Rasti laiką
Pagerinti ištvermę
HIIT, 45 min, intensyvumas aukštas
10 min apšilimas, 28 min intervalai, 7 min atsistatymas.
Rasti laiką

---

Kainos
Kiek kartų per savaitę planuoji sportuoti? Pažymėsime, kas tau pigiausia.
1
2
3
4
Vienkartinė treniruotė
Kai ateini kartais
15 €
už treniruotę
Be įsipareigojimų
Per 4 savaites
120 €
Rinktis laiką
8 treniruočių paketas
Kai sportuoji 1–2 kartus per savaitę
89 €
už 8 treniruotes
Galioja 6 savaites, neatsinaujina*
Per 4 savaites
89 €Pigiausia tau
Teirautis
Neribota narystė
Kai sportuoji 3 ir daugiau kartų
119 €
per mėnesį
Atsinaujina kas mėnesį, minimalaus termino nėra*
Per 4 savaites
119 €
Teirautis
Pigiausia: 8 treniruočių paketas, 89 € per 4 savaites
Paketo, narystės ir atšaukimo sąlygos
8 treniruočių paketas
Mokama vieną kartą.
Galioja 6 savaites nuo pirmos paketo treniruotės*. Nepanaudotos treniruotės vėliau nebegalioja*.
Susirgus galiojimą galima pristabdyti*.
Neribota narystė
Mokama kas mėnesį, narystė atsinaujina, kol jos neatsisakai*.
Minimalaus termino nėra*. Atsisakyti galima parašius el. paštu iki kito mokėjimo dienos*.
Pristabdyti galima vieną kartą per metus iki 30 dienų*.
Pirma nemokama treniruotė
Vieną kartą vienam žmogui, užsiregistravus iš anksto, į treniruotę visiems lygiams arba pradedantiesiems, kurioje yra laisvų vietų.
Registracija ir mokėjimas
Registruotis galima likus ne daugiau kaip 14 dienų ir ne mažiau kaip 15 min. iki treniruotės*.
Registracija yra užklausa: vieta patvirtinama, kai studija atsako el. laišku.
Atšaukti galima likus ne mažiau kaip 6 valandoms iki treniruotės, parašius el. paštu*.
Mokėjimo informaciją atsiunčiame el. paštu, internetu mokėti nereikia.
Studija išgalvota: kainos demonstracinės, * sąlygos nepatvirtintos.
Tavo savaitė: 2 treniruotės
Parinkome laisvas treniruotes su poilsio dienomis tarp jų. Gali registruotis iškart.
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
18:45
Strength, Lukas R.
Paskutinė vieta
Registruotis
Rytoj, 24 d.
Poilsis
Penktadienis, 25 d.
Poilsis
Šeštadienis, 26 d.
09:00
Functional, Ieva K.
Liko 5 vietos
Registruotis
Sekmadienis, 27 d.
Poilsis
Pirmadienis, 28 d.
Poilsis
Antradienis, 29 d.
Poilsis

---

Treneriai
Grupėje iki 14 žmonių, jėgos treniruotėse iki 10, todėl treneris spėja prieiti prie kiekvieno.
Lukas R.
Jėgos treniruočių treneris
Sudaro jėgos programą kelių savaičių ciklais.
Rodyti šio trenerio treniruotes

---

Pirma treniruotė nemokama
Vieną kartą vienam žmogui, užsiregistravus iš anksto, į treniruotę visiems lygiams arba pradedantiesiems, kurioje yra laisvų vietų.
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
Šiandien, gruodžio 23 d., 18:45
Strength, Lukas R., paskutinė vieta
Registruotis
Šiandien, gruodžio 23 d., 20:00
Mobility, Ieva K., liko 8 vietos
Registruotis
Rytoj, gruodžio 24 d., 07:00
Functional, Dovydas P., liko 7 vietos
Registruotis
Rinktis kitą laiką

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
Demonstracinis projektas: studija, treneriai, kainos ir tvarkaraštis išgalvoti. Nuotraukos iš „Unsplash“.
```
