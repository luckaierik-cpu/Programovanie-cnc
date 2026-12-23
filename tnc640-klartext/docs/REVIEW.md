# Revízia aplikácie TNC 640 Klartext

Revízia z 20. 12. 2026 nad commitom `26e18b3`. Pri oprave každého nálezu sa tu doplní stav a commit. Doplnené: nálezy G1–G6 zo skutočného programu Deska,zebra.

**Stav:** `OTVORENÉ` · `ČIASTOČNE` · `OPRAVENÉ` · `ODLOŽENÉ` · `OVERIŤ` (čaká na odpoveď podľa praxe a manuálu, kód sa nemení)

## Zhrnutie
- Generovaný Klartext je v poriadku: syntax, poradie a znamienka predvolených hodnôt Q parametrov, oblúky CR/C aj export .H (CRLF, ASCII). Všetkých 8 príkladov sa pri svojich nástrojoch simuluje bez chýb.
- Najväčšie riziko je v kontrole programu a v dátach:
  - kontrola nehlási rýchloposuv do materiálu vnútri cyklov,
  - export TOOL.T môže poškodiť tabuľku nástrojov na stroji,
  - programy sa dajú stratiť: sú len v prehliadači, ukladanie zlyháva potichu, viac kariet sa prepisuje navzájom.
- ISO režim aplikácia nemá; zatiaľ sa nerobí.
- BOGIE_PODEST21.H v repozitári nie je, je tu BOGIE_PODEST23.H.

## Build a testy (v čase revízie)
- `sh build.sh` prechádza. Jediný rozdiel medzi buildmi je čas v `APP_VER`.
- V repozitári neboli žiadne testy. Pomocné skripty z vývoja (audit, DataMatrix, FK, tabuľky) prešli, ale neboli uložené v repozitári.
- Pokrytie sa nemeria. `engine.js` je pokrytý scenármi, `ui.js` len základnými testami v prehliadači, ukladanie dát vôbec.

## KRITICKÉ
| # | Kde | Čo je zle | Prečo to vadí | Oprava | Náročnosť | Stav |
|---|---|---|---|---|---|---|
| K1 | `src/engine.js:534` | Kontrola „FMAX pod povrch“ sleduje len pohyby `L`, nie rýchloposuvy vnútri cyklov. Pri Q200 = −2 alebo pri Q203 nižšie ako vrch polotovaru ide simulácia FMAX do materiálu bez hlásenia. | Zlé Q203 je typická príčina kolízie pri cykloch. | Kontrolovať aj rýchloposuvy cyklov; Q200 ≤ 0 = chyba; Q203 nesúhlasí s vrchom BLK FORM = upozornenie. | S–M | OPRAVENÉ |
| K2 | `src/engine.js:1146`, `src/ui.js:2019` | Export TOOL.T: prázdna dĺžka L sa zapíše ako `+0`; názov dlhší ako 32 znakov posunie pevné stĺpce (L sa stratí); chýbajú ostatné stĺpce stroja; žiadne varovanie. | Prepísanie TOOL.T na stroji týmto súborom = L 0 → kolízia v Z. Pravdepodobnosť nízka, dopad vysoký. | Varovanie pri exporte; názov max. 32 znakov; round-trip na skutočnej TOOL.T zo stroja (zachovať stĺpce, kódovanie, koncovky). | S + M | OPRAVENÉ – export vypnutý `c03b10a`, import ostáva; opätovné zapnutie až po overení na skutočnej TOOL.T (BACKLOG) |
| K3 | `src/ui.js:1479–1480` | Jediné úložisko je localStorage. Safari na iPhone maže dáta stránky, ktorá sa 7 dní používania Safari neotvorila (netýka sa aplikácie na ploche). Aplikácia nežiada trvalé úložisko a nemá zálohu všetkého naraz. | Strata všetkých programov naraz (istota pravidla ~85 %). | Záloha všetkého do jedného súboru a obnova; `navigator.storage.persist()`; pripomienka zálohy. | M | OPRAVENÉ |
| K4 | `src/ui.js:1480` | Prázdny `catch` pri ukladaní: pri plnom úložisku (~5 MB) alebo v súkromnom režime sa zmeny neuložia a aplikácia mlčí. | Po obnovení stránky sú zmeny preč. | Hlásenie a červený stav „NEULOŽENÉ“, ponuka zálohy. | S | OPRAVENÉ |
| K5 | `src/ui.js:1479–1480` | Každá karta drží celý stav v pamäti a pri uložení prepíše celý kľúč; zmeny z iných kariet nesleduje. | Program vytvorený v jednej karte zmizne, keď druhá karta uloží. | Pred uložením zlúčiť programy podľa času zmeny, sledovať udalosť `storage`. | M | OPRAVENÉ |

## DÔLEŽITÉ
| # | Kde | Čo / prečo | Oprava | Náročnosť | Stav |
|---|---|---|---|---|---|
| D1 | celá aplikácia | ISO režim neexistuje: ISO program sa načíta ako samé „Neznámy blok“. | Samostatná funkcia. | L | ODLOŽENÉ (zatiaľ nechcené) |
| D2 | `src/engine.js:471` | Chýbajúce parametre cyklu sú len upozornenie s textom „pridané v novších verziách“, aj pri základných Q206/Q203/Q204. Simulácia doplní predvolené hodnoty a grafika vyzerá v poriadku. | Zoznam skutočne nových parametrov pre každý cyklus, ostatné chýbajúce = chyba. | M | OPRAVENÉ `41817d2` |
| D3 | `src/engine.js:651` | Kladná hĺbka Q201 je len upozornenie s nepresným textom („obrába smerom nahor“). | Hlásiť ako chybu s presným textom (znenie pozri V5). | S | OPRAVENÉ `41817d2` |
| D4 | `src/engine.js` | Pohyb pod dno polotovaru sa nehlási (Z−60 pri polotovare do Z−40): stôl alebo zverák. | Upozorniť, ak nástroj ide o viac ako ~2 mm pod dno BLK FORM. | S | OPRAVENÉ `41817d2` |
| D5 | `src/ui.js:1973` | Zmazanie programu sa nedá vrátiť; potvrdenie druhým ťuknutím nemá časový limit. | Späť na ~10 s, zrušenie potvrdenia po 3 s. | S | OPRAVENÉ `9d684f8` |
| D6 | `src/head.html:83` | Textový režim má písmo 14 px, iPhone pri ťuknutí priblíži stránku. | 16 px. | S | OPRAVENÉ `15a348f` |
| D7 | repozitár | Testy neboli v repozitári, žiadne CI. | `tests/` + golden testy + GitHub Action. | M | ČIASTOČNE – `tests/run.js` (Node, bez závislostí) a testy pribúdajú s opravami; golden test Deska,zebra (provizórny) `78f1f30`, `npm test`; CI zatiaľ nie |
| D8 | iOS | Safari a aplikácia na ploche majú pravdepodobne oddelené úložisko: programy z jedného v druhom „chýbajú“ (~70 %, overiť na zariadení). | Vysvetliť v Pomocníkovi; rieši aj záloha z K3. | S | OPRAVENÉ `15a348f` (vysvetlené v Pomoci; oddelenie úložísk overiť na iPhone) |

## DROBNÉ
| # | Kde | Čo | Náročnosť | Stav |
|---|---|---|---|---|
| P1 | `src/engine.js:40–69` | `X10` bez znamienka, `X +10`, desatinná čiarka a malé písmená v TOOL CALL sú chyba „Nerozpoznané slovo“ (bezpečné, nič sa nevykoná potichu). Pozri V6. | S | BACKLOG |
| P2 | `src/ui.js:2097` | Import číta súbor len ako UTF-8: české znaky v komentároch zo stroja sa zmenia na „?“. | S | BACKLOG |
| P3 | `src/head.html:243` | Import len po jednom súbore. | S | BACKLOG |
| P4 | `src/head.html` | 24 dotykových prvkov má 36–43 px (odporúčanie 44 px). | S | BACKLOG |
| P5 | `src/engine.js:39`, `src/ui.js:1649`, `src/engine.js:1152` | Nepoužité `AX`, `RC0`; `hmStamp` dvakrát v exporte modulu. | S | OPRAVENÉ `15a348f` |
| P6 | `build.sh` | Čas v `APP_VER` mení `index.html` pri každom builde. | S | BACKLOG |
| P7 | `src/ui.js`, `programy/` | Príklady sú uložené dvakrát; DESKA_ZEBRA_3S a TEST_VSETKO chýbajú v `programy/`. | M | BACKLOG |
| P8 | `src/*.js` | Husté dlhé riadky sťažujú revíziu a porovnávanie zmien. | L | BACKLOG |
| P9 | `lib/`, `src/head.html` | three.js r128 (2021) – zneužiteľné miesto nevidno, kreslí len vlastné dáta; Google Fonts sa načítavajú pri každom spustení (súkromie). | S | BACKLOG |
| P10 | `sw.js` | `icons/icon-180.png` sa neukladá na offline použitie. | S | BACKLOG |

## OVERIŤ (odpovie používateľ podľa praxe a manuálu – kód sa nemení)
| # | Otázka | Stav |
|---|---|---|
| V1 | Poradie a obsah Q parametrov: 205 (Q373 na konci), 208 (Q370), 240 (Q342, Q253), 224 (Q458/Q459), 225, 1412/1416 (QS400) podľa 34059x-17. | VYRIEŠENÉ – poradie a obsah parametrov všetkých cyklov je zhodný s príkladmi v príručkách 34059x-17 |
| V2 | APPR/DEP: aplikácia zapisuje polomer `R+5`, príklady v príručke majú `R5`. Prijme TNC oba zápisy? (pôvodne P11) | VYRIEŠENÉ – príručka Klartext má platné oba zápisy (`R10` pri APPR LCT, `R+10` pri APPR CT); nemení sa |
| V3 | Je na TNC 640 povolená priama zmena korekcie RL → RR bez R0? Aplikácia ju nehlási. | VYRIEŠENÉ – nie je povolená, medzi RL a RR musí byť pohyb v rovine s R0; kontrola to hlási ako chybu `41817d2` |
| V4 | Ako sa TNC správa pri zápornom Q200 (bezpečná vzdialenosť)? Berie znamienko, absolútnu hodnotu, alebo hlási chybu? (K1 ho hlási ako chybu podľa pravidla „bezpečná vzdialenosť musí byť kladná“) | VYRIEŠENÉ – príručka cyklov: rozsah Q200 je 0…99999.9999, záporná hodnota je neplatná; chyba z K1 je správna |
| V5 | Presné správanie pri kladnej hĺbke Q201 (parameter stroja displayDepthErr): chyba, alebo FMAX na bezpečnú vzdialenosť pod povrch? | VYRIEŠENÉ – príručka cyklov: pri kladnej hĺbke ide nástroj rýchloposuvom na bezpečnostnú vzdialenosť POD povrchom, alebo stroj hlási chybu (parameter displayDepthErr, č. 201003); D3 |
| V6 | Prijme TNC pri načítaní súboru súradnicu bez znamienka (`X10`)? | OVERIŤ na stroji – v príručkách nie je pravidlo ani príklad bez znamienka |
| V7 | Klávesnica na iPhone: zakrýva formulár alebo textový režim? (len na zariadení) | OVERIŤ |

## Skutočný program zo stroja – Deska,zebra (20. 12. 2026)
`tests/golden/Deska_zebra.H` – TNC 640, české dialógy, program bežal na stroji a vyrobil dielec. **Provizórny:** prepis z PDF (prevod z RTF), originál .H dodá používateľ. Obsah je skontrolovaný proti textu PDF (199 riadkov, 0 rozdielov). Medzery sú doplnené podľa zvyklosti TNC: komentár Q na stĺpci 11, ako v `programy/4b.H` a `FK_2.H`.

**Golden test** (`tests/golden-deska-zebra.test.js`, `npm test`): načítanie → vygenerovanie dá obsahovo identický program. Zhodujú sa:
- bloky 0–140 a 58 riadkov Q,
- 6× AUTO a 58× `~`,
- komentáre `;` a `*` (český text) a LBL,
- názov `Deska,zebra`.

Druhé kolo je bajtovo zhodné s prvým. Medzerami sa líši 58 riadkov Q (G3), nič iné.

**Podpora konštrukcií programu:**
| Konštrukcia | Stav |
|---|---|
| SL 14.0/14.1 (`LBL OBRYSU1 /2`, `/3 /4 /5 /6`), 20, 22 | podporované, simulované: kapsa LBL 1 s ostrovom LBL 2; drážky LBL 3–6 |
| SL 24 (stará sada bez Q438), 23 | simulované; Q438 chýba → upozornenie (pozri G5) |
| 232 čelné frézovanie (Q207/Q385 AUTO) | podporované, oba kusy X −15…565 |
| 7 NULOVY BOD (7.0–7.3) | podporované; posun X+300 pre 2. kus sa uplatní |
| LBL 50/51/52, CALL LBL, LBL 0 | podporované; operácie v LBL prebehnú na oboch kusoch |
| RND R5 v kontúrach SL | podporované |
| M13, M5 M9 | rozpoznané (vreteno + chladenie) |
| M91 | rozpoznané; pohyb v súradniciach stroja sa nesimuluje (G4) |
| M2 | koniec programu; podprogramy kontúr za ním sa nevykonajú |
| `*` členenie, `;` komentáre | podporované, zachované |
| Názov s čiarkou | podporovaný (`BEGIN PGM (\S+)`), export `Deska,zebra.H` |

**Kontrola** (podľa zásad v `CLAUDE.md`):
- S nástrojmi T15 R15 a T3 R3: 0 chýb. Upozornenia:
  - Q438 v cykle 24 (G5),
  - M91 sa nesimuluje (G4),
  - odjazd Z+200 pred M91 (G2).
- Bez tabuľky nástrojov: pred opravou G1 4 chyby, po oprave 0 chýb.
- Rovnaký nástroj T15 na hrubovanie aj dokončenie sa nehlási.
- SL hrubovanie T3 s prídavkom bez dokončenia sa nehlási. Nové informačné hlásenie sa nepridalo: zásada pripúšťa najviac vypínateľnú informáciu, nie povinnosť.
- Rýchloposuv do materiálu (K1): žiadne hlásenie.
- V aplikácii (Playwright, iPhone 13): import súboru → „Importované: Deska,zebra (141 blokov)“, Kontrola 0 chýb / 5 upozornení (s predvolenou tabuľkou nástrojov), stiahnutie `Deska,zebra.H` je obsahovo zhodné s originálom, CRLF, bez JS chýb.
- Zásady sú zapísané v `CLAUDE.md` (Zásady pre kontrolu NC programov) a strážia ich testy `tests/kontrola-zasady.test.js`.

| # | Priorita | Kde | Čo | Oprava | Stav |
|---|---|---|---|---|---|
| G1 | DÔLEŽITÉ | `src/engine.js` (SL 14/20/22, 251, 252, drážky, závity) | Nástroj, ktorý nie je v tabuľke, simulácia počíta s R5. „Nástroj je príliš veľký…“ bola potom CHYBA, hoci vychádza len z predpokladu. Deska,zebra bez tabuľky: 4 chyby pri drážkach šírky 10 mm (T3 je D6). | Chyby závislé od polomeru sú pri predpokladanom polomere upozornením s vysvetlením („polomer R5 je len predpoklad, nástroj 3 nie je v tabuľke; doplňte ho“). Pri nástroji z tabuľky ostáva chyba. | OPRAVENÉ |
| G2 | DÔLEŽITÉ | `src/engine.js` | Odjazd vysoko v súradniciach obrobku (`L Z+200 R0 FMAX`) tesne pred pohybom M91 sa nehlási. Pri vysoko položenom nulovom bode hrozí softvérový koncový spínač Z+. | UPOZORNENIE (nie chyba), zásada z praxe. | OPRAVENÉ |
| G3 | DROBNÉ | `src/engine.js` `padQ` | Export zarovnáva komentár Q na 14 znakov, stroj na 11 (`programy/4b.H`, `FK_2.H`). Obsah je rovnaký, súbor však nie je bajtovo zhodný so súborom zo stroja. | `padEnd(11)` + aspoň 1 medzera; potom môže golden test overovať bajtovú zhodu. Čaká na schválenie. | BACKLOG |
| G4 | DROBNÉ | `src/engine.js` | Pohyby M91/M92 sa nesimulujú: súradnice stroja nie sú známe; upozornenie „simulácia tento pohyb vynechá“. | Ponechať. Prípadne len informácia namiesto upozornenia. | BACKLOG |
| G5 | DÔLEŽITÉ (súvisí s D2) | `src/engine.js:471` | Cyklus 24 má starú sadu parametrov bez Q438 a na stroji bežal. Ak sa pri oprave D2 zmenia chýbajúce parametre na chybu, tento program by neprešiel. | Pri D2: neskôr pridané parametre (Q438 v 24 a pod.) ostávajú upozornením; Deska,zebra je regresný test. | OPRAVENÉ `41817d2` (spolu s D2) |
| G6 | DROBNÉ | `src/ui.js:1781` | Úprava cyklu vo formulári (OK) prepíše názov cyklu a komentáre Q z češtiny do angličtiny a doplní chýbajúce parametre (napr. Q438 do 24). Hodnoty sa nemenia. Na staršom stroji môže byť nový parameter neznámy. Neisté, či TNC pri otvorení prepisuje komentáre podľa jazyka dialógu. | Zachovať pôvodné komentáre a nedopĺňať parametre bez opýtania. | OPRAVENÉ `fd56a2a` (A2) |

## Návrh golden testov (D7)
- Sada: 6 programov z `programy/`, TEST_VSETKO, DESKA_ZEBRA_3S a okrajové prípady (ručne písané varianty z P1, každý cyklus s minimom aj maximom parametrov, INCH, LF/CRLF/tabulátory, český dialóg, nebezpečné hodnoty z K1/D3/D4).
- Pre každý program musí platiť:
  1. načítanie → export → načítanie dá rovnaké bloky,
  2. druhý export je bajtovo zhodný s prvým,
  3. export je bajtovo zhodný s referenčným súborom v `tests/golden/`,
  4. CRLF, ASCII, každý blok má známy typ a neobsahuje nerozpoznané slová,
  5. pri nástrojoch príkladu 0 chýb a zoznam upozornení zhodný s uloženým,
  6. odtlačok simulácie (počet pohybov, rozmery dráhy, najnižšie Z, čas) v tolerancii,
  7. pri nebezpečných prípadoch sa objaví očakávaná chyba.
- Referenčný súbor je súbor po prvom exporte: súbory zo stroja majú komentáre Q zarovnané inak, rozdiel je len v medzerách.

## Priebeh opráv
| Nález | Commit | Čo sa zmenilo | Ako overiť |
|---|---|---|---|
| K1 | `9797d84` | `engine.js`: (1) rýchloposuvy cyklov smerom dole sa kontrolujú proti výške materiálu = vrch BLK FORM znížený o všetky predchádzajúce rezné pohyby (mriežka 10 mm, polomer nástroja); hlásenie „Rýchloposuv cyklu do materiálu…“ (upozornenie, raz na blok); (2) Q200 < 0 = chyba; (3) SL cykly 20–25/275: ponorenie pod bezpečnostnú vzdialenosť Q5+Q6 sa kreslí posuvom, nie rýchloposuvom (predtým to bol rýchloposuv do materiálu už v simulácii). Odjazdy po obrábaní sa nekontrolujú (simulácia ich kreslí zjednodušene). Znamienko Q200 pozri V4. | `node tests/run.js` → `k1-…` 8 OK. V aplikácii: cyklus 200 s Q203=-5 (vrch polotovaru Z0) → Kontrola: „Rýchloposuv cyklu do materiálu“; Q200=-2 → chyba Q200; vŕtanie na dne vyfrézovanej kapsy s Q203 = dno kapsy → bez hlásenia. |
| K2 (1. časť) | `880af37` | `engine.js`: názov v exporte TOOL.T sa oreže na 32 znakov (stĺpce sa už neposunú); nová funkcia `toolTRisks` (nástroje bez L, dlhé názvy). `ui.js`: „Stiahnuť TOOL.T“ najprv otvorí červené varovanie – neprepisovať TOOL.T na stroji, len 9 stĺpcov, formát neoverený, zoznam nástrojov bez L (v súbore L = +0); stiahne sa až po „Stiahnuť napriek tomu“. Formát súboru a názov TOOL.T sa nemenili. **Zostáva:** round-trip na skutočnej TOOL.T zo stroja (zachovať stĺpce, kódovanie, koncovky). | `node tests/run.js k2` → 5 OK. V aplikácii: Menu → Tabuľka nástrojov → Pridať nástroj (bez L) → Stiahnuť TOOL.T → varovanie s „Nástroje bez dĺžky L: T…“; Späť sa vráti do tabuľky. |
| K4 | `f9e8eb6` | Nový `src/store.js` (`saveState`/`loadState`, testovateľné bez prehliadača, zaradený do `build.sh`). Zápis vracia výsledok: pri plnom úložisku alebo zakázanom ukladaní sa v hlavičke zobrazí červené **⚠ NEULOŽENÉ**, objaví sa upozornenie (najviac raz za 30 s) a v zozname programov červený rámik s tlačidlom „Stiahnuť <program>.H“; keď ukladanie znova funguje, aplikácia to oznámi. Navyše: poškodené dáta v úložisku sa pred prepísaním odložia pod kľúč `tnc640:v1:poskodene:<čas>` (predtým by ich prvé uloženie prepísalo). | `node tests/run.js k4` → 8 OK. Na overenie v aplikácii treba zaplniť úložisko – ručne to nejde ľahko; overil som v Playwright (iPhone 13) simuláciou QuotaExceededError: stav ⚠ NEULOŽENÉ, upozornenie, rámik, stiahnutie .H, po uvoľnení návrat do normálu; poškodený JSON → upozornenie a odložená kópia. |
| K3 | `e1bb4bf` | `store.js`: `makeBackup`/`parseBackup`/`mergeBackup`/`backupDue`. **Menu → Záloha všetkého** stiahne `TNC640_zaloha_RRRR-MM-DD.json` (všetky programy, nástroje, tabuľky bodov). **Obnoviť zo zálohy** (aj cez Importovať, súbor .json) len dopĺňa: rovnaký program sa preskočí, iný obsah s rovnakým názvom → kópia `NAZOV_Z` (BEGIN/END PGM premenované), opakovaná obnova nič nezduplikuje, nedotknutá ukážka sa nahradí; existujúce nástroje a tabuľky ostanú (počet ponechaných sa oznámi). Pripomienka: raz denne pri štarte, ak je posledná záloha staršia ako 7 dní a programy sa odvtedy zmenili; v zozname programov rámik „Posledná záloha…“ s tlačidlami a upozornením pre Safari na iPhone (pridať na plochu). Pri štarte sa žiada trvalé úložisko (`navigator.storage.persist()`). README – časť Ukladanie. | `node tests/run.js k3` → 10 OK. V aplikácii: Programy → Záloha všetkého → súbor .json; potom napr. zmazať program → Menu → Obnoviť zo zálohy → vybrať súbor → program je späť, hlásenie „Obnovené: …“; druhá obnova: „0 nových, … už bolo“. Overené aj v Playwright (iPhone 13): záloha → vymazanie úložiska → obnova. |
| K5 | `88a43d9` | `store.js`: `mergeStates`/`saveMerged`. Pred každým zápisom sa stav zlúči s tým, čo je v úložisku (ak ho medzitým zapísala iná karta): program z inej karty sa prevezme, pri úprave toho istého programu vyhrá novšia, program zmazaný v tejto karte sa nevráti, zmazanie v inej karte sa prejaví (záznam o zmazaní 30 dní; úprava po zmazaní program zachová), novšia tabuľka nástrojov/bodov sa prevezme. `ui.js`: udalosť `storage` – otvorená karta sa zlúči hneď, keď iná karta uloží, a oznámi to; pri zmene aktuálneho programu zvonka sa vyprázdni Späť/Znova. Ak sa nič nezmenilo, zápis ide bez zlúčenia (porovnanie s posledným vlastným zápisom). | `node tests/run.js k5` → 9 OK (vrátane testu, ktorý popisuje pôvodnú chybu). V aplikácii: otvoriť aplikáciu v dvoch kartách, v prvej načítať príklad, v druhej upraviť iný program → v zozname programov druhej karty sú oba; zmazanie v jednej karte sa nevráti po úprave v druhej. Overené v Playwright s dvoma kartami. |
| G1 | `b85f7ce` | `engine.js`: nová pomôcka `ER` – chyby závislé od polomeru nástroja sú pri predpokladanom R5 (nástroj nie je v tabuľke) upozornením s vysvetlením. Týka sa: SL kontúra (14/20/22/23), kapsa 251/252, drážka 253/254, závit. Nástroj z tabuľky, ktorý sa nezmestí, je naďalej chyba. | `node tests/run.js predpokladany` → 6 OK. V aplikácii: Deska,zebra s prázdnou tabuľkou nástrojov → Kontrola bez chýb, 4 upozornenia „…polomer R5 je len predpoklad…“. Pridať T3 s R5 → chyba „Nástroj je príliš veľký pre kontúru LBL 3“. |
| G2 | `19e5086` | `engine.js`: nové upozornenie: pohyb `L` len v osi Z rýchloposuvom, cieľ aspoň 100 mm nad vrchom polotovaru a hneď ďalší pohyb je s M91/M92 (bloky bez pohybu, napr. komentáre, medzi nimi môžu byť) → „Odjazd Z+200 v súradniciach obrobku tesne pred pohybom M91 (blok 75): … hrozí softvérový koncový spínač Z+ … Bezpečnejší odjazd je v súradniciach stroja, napr. L Z… R0 FMAX M91“. Je to upozornenie, nie chyba. Hranica 100 mm je predpoklad (Z+50 sa nehlási). Upozornenie dostanú aj príklady Deska_zebra a DESKA_ZEBRA_3S. | `node tests/run.js odjazd` → 6 OK. V aplikácii: príklad Deska_zebra → Kontrola: blok 74 upozornenie „Odjazd Z+200…“, 0 chýb. |

## Audit 22. 12. 2026 – spoľahlivosť NC kódu
| Nález | Čo bolo zle | Čo sa zmenilo | Ako overiť | Stav |
|---|---|---|---|---|
| Test významu | Zhodu importu a exportu strážil len Deska_zebra. | `tests/vyznam-import-export.test.js`: všetky programy, príklady a okrajové zápisy; originál číta čítačka nezávislá od `importText`. Porovnáva bloky, slová, Q parametre, komentáre, číslovanie a dráhy. | `node tests/run.js vyznam` → 38 OK | HOTOVÉ |
| A6 | Poznámka končiaca znakom `~` pohltila pri importe nasledujúci blok: v simulácii chýbal a čísla blokov v exporte sa opakovali. | `engine.js` `importText`: `~` v poznámke alebo nadpise je len text. | `node tests/run.js "nepohltí"` → 1 OK | OPRAVENÉ |
| A1 | Cyklus s `AUTO`, `FAUTO` alebo `FMAX` sa cez formulár nedal uložiť: tlačidlo Uložiť nič neurobilo a nič neoznámilo (výnimka v kontrole hodnôt). **Oprava auditu:** pôvodné tvrdenie, že sa uloží `+AUTO`, neplatí; tak by to dopadlo len bez tejto výnimky. | `engine.js` `qsv`/`qBad`, `ui.js` `cycSpec`: slovo sa píše bez znamienka, neplatná hodnota sa oznámi. Kontrola: `=+AUTO` = chyba (hlásenie čiarky ako chyby bolo nesprávne, zrušené v A3 + A4). Povolené slová sú z príručiek cyklov 34059x-17. | `node tests/run.js formulare` → 49 OK | OPRAVENÉ |
| A2 | Uloženie formulára zahodilo, čo nepoznal: poznámky, M v APPR/DEP, os C v cykle 7, Q v 19/26, F v CHF, Z v CR, L+Q v TOOL DEF, F pri M128. | `ui.js` `editForm`/`sameBlk`/`keepCmt`: formulár sa otvorí, len ak z neho bez zmeny vznikne ten istý blok, inak priamy zápis s vysvetlením. Uloženie bez zmeny nechá text do znaku. Poznámky, český názov cyklu a poradie parametrov ostanú; chýbajúci parameter sa sám nepridá. DEP má pole M, CHF pole F. APPR s M sa upravuje ako text: príručka M pri APPR v príkladoch neukazuje (TODO-OVERIŤ). | to isté; test otvorí a uloží každý blok 8 príkladov (2 260 blokov) | OPRAVENÉ |
| A5 | Priamy zápis rozbil TCH PROBE, PATTERN DEF s viacerými vzormi a cyklus s QS na samostatné bloky. | `ui.js` `rawSpec`: parametre ostávajú pri svojom cykle, sonde alebo vzore. Opravené už tu, lebo poistka na priamy zápis prepína. | `node tests/run.js "priamy zápis"` → 1 OK | OPRAVENÉ |
| A3 | Čiarka v šablónach sa potichu zmenila na 0 (X0 `10,5` → X+0), nový program na 100, bod v tabuľke bodov v simulácii na 0. Q-parameter v šablóne, ktorá počíta, bol tiež 0. | `engine.js` `numIn`/`dec`: jedno pravidlo pre všetky polia. 12,5 → 12.5; `1,2,3`, `abc`, `12,` sa neuloží, pole sčervenie a ukáže sa dôvod. Povinné prázdne pole blok neuloží, nedopĺňa sa 0 ani predvolená hodnota. Bod bez súradnice sa v simulácii vynechá a ohlási. | `node tests/run.js ciarka` → 30 OK (prejde každý formulár a režim z paletky) | OPRAVENÉ |
| A4 | Čiarka prešla do NC kódu (RND, CHF, LEN, CCA, SCL, S, DWELL…) a appka ju pri načítaní nevedela vyhodnotiť. | Appka zapisuje vždy bodku. Pri načítaní platí čiarka ako bodka a text bloku sa nemení. Dôvod: príručky 34059x-17 majú čiarku v platných príkladoch (Klartext s. 444 `Q5 = 3,75`, s. 489 a 513 `LN` s čiarkou; cykly s. 629 `Q510=+0,8`). Výslovné pravidlo v nich nie je, správanie konkrétneho stroja je TODO-OVERIŤ. `1,2,3` v programe = chyba. Poznámky, nadpisy, názvy a cesty sa nemenia. | to isté; 8 príkladov s čiarkami dá rovnaké dráhy a hlásenia ako s bodkami | OPRAVENÉ |
| Tabuľka nástrojov | `1,2,3` sa pri importe čítalo ako 1.2; CSV oddelené čiarkou s desatinnou čiarkou posunulo stĺpce; prázdne L sa do TOOL.T zapísalo ako +0. | Pokazené riadky sa nenačítajú a vypíšu sa. Prázdne L a R ostane v TOOL.T prázdne; ako ho stroj prečíta, je TODO-OVERIŤ. R2, DL, DR, DR2 a T-ANGLE majú predvolenú 0 (v appke je v poli naznačená). | to isté | OPRAVENÉ |
| Offline verzia | Bez internetu alebo pri odozve nad 4 s sa aj po aktualizácii otvorila stará appka. Stránka bola v telefóne uložená dvakrát (`./` a `./index.html`), aktualizácia prepísala len druhú, offline sa čítala prvá. | `sw.js`: stránka je uložená raz a číta sa len z aktuálneho skladu; otvorenie iného súboru ju neprepíše; `VER` v3. Pri ďalších verziách appky netreba `VER` zvyšovať. | `node tests/run.js "sw ›"` → 6 OK | OPRAVENÉ |

## Verzia 1.0 – 23. 12. 2026
Zostávajúce veci sú v [BACKLOG.md](BACKLOG.md).

| Nález | Commit | Čo sa zmenilo | Ako overiť |
|---|---|---|---|
| K2 | `c03b10a` | Export TOOL.T je preč z appky aj z kódu: bez skutočnej tabuľky zo stroja sa formát nedá overiť. Import TOOL.T / CSV / vložený text ostáva. Prenos nástrojov medzi zariadeniami rieši záloha. Pribudol test rozhrania pre WebCAD (`importText`, `simulate`, `exportFile`, `parseToolTable`). | `node tests/run.js k2`, `node tests/run.js rozhranie` |
| Strata dát (nové nálezy) + D5 | `9d684f8` | (1) Import súboru bez `END PGM` s už použitým názvom prepísal posledný blok programu. (2) Import `.PNT` s rovnakým názvom potichu prepísal tabuľku bodov – teraz sa opýta. (3) Obnova na novom telefóne nevrátila nástroje s číslami predvolených nástrojov (ostal predvolený polomer) – nedotknutý predvolený nástroj sa nahradí, zmenený ostane. (4) Náhradné okno zálohy pri „Kopírovať“ kopírovalo program namiesto zálohy a záloha sa počítala za hotovú. (5) Súbor na stiahnutie sa uvoľnil po 4 s – ak sa iPhone medzitým pýtal, uloženie mohlo zlyhať; teraz 120 s. (6) Text písaný v režime Text sa uloží aj pri odchode z appky. (7) D5: zmazaný program sa dá vrátiť (do zatvorenia appky), potvrdenie mazania platí 3 s. Formát uložených dát sa nezmenil. | `node tests/run.js strata`. V Playwright (iPhone 13): import → zmazanie → vrátenie → záloha → nový telefón → obnova; dáta z prvej (`526b14f`) aj predošlej verzie (`1da7cb0`) sa načítajú bez zmeny. |
| D2, G5 | `41817d2` | Zoznam `QNEW` v `cycles.js`: parametre pridané v novšom softvéri, zistené porovnaním príručiek cyklov 34059x-01, -02, -04, -05, -08, -09, -11, -16 a -17. Chýbajúci parameter zo zoznamu = upozornenie, každý iný = chyba. Programy zo stroja (Deska_zebra, 4b, FK_2) majú 0 chýb – chýba im len Q395, Q438 a Q439. | `node tests/run.js prirucka` |
| D3, V5 | `41817d2` | Kladná hĺbka Q201 = chyba pri 23 cykloch, kde príručka varuje pred kolíziou. Pri 225 a 275 varovanie nie je, preto len upozornenie. Cyklus 240: hodnotí sa parameter vybraný v Q343. | to isté |
| D4 | `41817d2` | Nástroj viac ako 2 mm pod dnom polotovaru (pri vŕtaní a závitoch navyše špička 0,3 × D) = upozornenie s hĺbkou. Hranica je odhad, nie údaj z príručky. | to isté |
| V3 | `41817d2` | Priama zmena RL → RR alebo RR → RL bez R0 = chyba (Klartext 34059x-17, Radius compensation). | to isté |
| D6, D8, P5 | `15a348f` | Písmo 16 px v textových poliach, Pomoc „Kde sú programy“, upozornenie pri stiahnutí `.PNT`, odstránený nepoužitý kód. Service worker maže len vlastné sklady (na tej istej adrese beží aj WebCAD). | `node tests/run.js drobnosti` |

**Použité príručky** (content.heidenhain.de, `doku/tnc_guide/pdf_files/TNC640/`): cykly `34059x-17/zyklen_bearbeitung/1303406-22.pdf`, sonda `34059x-17/zyklen_messen/1303409-22.pdf`, Klartext `34059x-17/bhb/892903-2B.pdf`, nastavenie `34059x-17/einrichten/1261174-24.pdf`; staršie vydania cyklov `892905-20` až `-27`, `1303406-20`, `1303406-21`.
