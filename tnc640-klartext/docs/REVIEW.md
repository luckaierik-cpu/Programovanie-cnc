# Revízia aplikácie TNC 640 Klartext

Revízia z 20. 12. 2026 nad commitom `26e18b3`. Pri oprave každého nálezu sa tu doplní stav a commit.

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
| K2 | `src/engine.js:1146`, `src/ui.js:2019` | Export TOOL.T: prázdna dĺžka L sa zapíše ako `+0`; názov dlhší ako 32 znakov posunie pevné stĺpce (L sa stratí); chýbajú ostatné stĺpce stroja; žiadne varovanie. | Prepísanie TOOL.T na stroji týmto súborom = L 0 → kolízia v Z. Pravdepodobnosť nízka, dopad vysoký. | Varovanie pri exporte; názov max. 32 znakov; round-trip na skutočnej TOOL.T zo stroja (zachovať stĺpce, kódovanie, koncovky). | S + M | ČIASTOČNE – varovanie a orezanie názvu hotové; round-trip čaká na skutočnú TOOL.T zo stroja |
| K3 | `src/ui.js:1479–1480` | Jediné úložisko je localStorage. Safari na iPhone maže dáta stránky, ktorá sa 7 dní používania Safari neotvorila (netýka sa aplikácie na ploche). Aplikácia nežiada trvalé úložisko a nemá zálohu všetkého naraz. | Strata všetkých programov naraz (istota pravidla ~85 %). | Záloha všetkého do jedného súboru a obnova; `navigator.storage.persist()`; pripomienka zálohy. | M | OPRAVENÉ |
| K4 | `src/ui.js:1480` | Prázdny `catch` pri ukladaní: pri plnom úložisku (~5 MB) alebo v súkromnom režime sa zmeny neuložia a aplikácia mlčí. | Po obnovení stránky sú zmeny preč. | Hlásenie a červený stav „NEULOŽENÉ“, ponuka zálohy. | S | OPRAVENÉ |
| K5 | `src/ui.js:1479–1480` | Každá karta drží celý stav v pamäti a pri uložení prepíše celý kľúč; zmeny z iných kariet nesleduje. | Program vytvorený v jednej karte zmizne, keď druhá karta uloží. | Pred uložením zlúčiť programy podľa času zmeny, sledovať udalosť `storage`. | M | OPRAVENÉ |

## DÔLEŽITÉ
| # | Kde | Čo / prečo | Oprava | Náročnosť | Stav |
|---|---|---|---|---|---|
| D1 | celá aplikácia | ISO režim neexistuje: ISO program sa načíta ako samé „Neznámy blok“. | Samostatná funkcia. | L | ODLOŽENÉ (zatiaľ nechcené) |
| D2 | `src/engine.js:471` | Chýbajúce parametre cyklu sú len upozornenie s textom „pridané v novších verziách“, aj pri základných Q206/Q203/Q204. Simulácia doplní predvolené hodnoty a grafika vyzerá v poriadku. | Zoznam skutočne nových parametrov pre každý cyklus, ostatné chýbajúce = chyba. | M | OTVORENÉ |
| D3 | `src/engine.js:651` | Kladná hĺbka Q201 je len upozornenie s nepresným textom („obrába smerom nahor“). | Hlásiť ako chybu s presným textom (znenie pozri V5). | S | OTVORENÉ |
| D4 | `src/engine.js` | Pohyb pod dno polotovaru sa nehlási (Z−60 pri polotovare do Z−40): stôl alebo zverák. | Upozorniť, ak nástroj ide o viac ako ~2 mm pod dno BLK FORM. | S | OTVORENÉ |
| D5 | `src/ui.js:1973` | Zmazanie programu sa nedá vrátiť; potvrdenie druhým ťuknutím nemá časový limit. | Späť na ~10 s, zrušenie potvrdenia po 3 s. | S | OTVORENÉ |
| D6 | `src/head.html:83` | Textový režim má písmo 14 px, iPhone pri ťuknutí priblíži stránku. | 16 px. | S | OTVORENÉ |
| D7 | repozitár | Testy neboli v repozitári, žiadne CI. | `tests/` + golden testy + GitHub Action. | M | ČIASTOČNE – `tests/run.js` (Node, bez závislostí) a testy pribúdajú s opravami; golden testy a CI zatiaľ nie |
| D8 | iOS | Safari a aplikácia na ploche majú pravdepodobne oddelené úložisko: programy z jedného v druhom „chýbajú“ (~70 %, overiť na zariadení). | Vysvetliť v Pomocníkovi; rieši aj záloha z K3. | S | OTVORENÉ |

## DROBNÉ
| # | Kde | Čo | Náročnosť | Stav |
|---|---|---|---|---|
| P1 | `src/engine.js:40–69` | `X10` bez znamienka, `X +10`, desatinná čiarka a malé písmená v TOOL CALL sú chyba „Nerozpoznané slovo“ (bezpečné, nič sa nevykoná potichu). Pozri V6. | S | OTVORENÉ |
| P2 | `src/ui.js:2097` | Import číta súbor len ako UTF-8: české znaky v komentároch zo stroja sa zmenia na „?“. | S | OTVORENÉ |
| P3 | `src/head.html:243` | Import len po jednom súbore. | S | OTVORENÉ |
| P4 | `src/head.html` | 24 dotykových prvkov má 36–43 px (odporúčanie 44 px). | S | OTVORENÉ |
| P5 | `src/engine.js:39`, `src/ui.js:1649`, `src/engine.js:1152` | Nepoužité `AX`, `RC0`; `hmStamp` dvakrát v exporte modulu. | S | OTVORENÉ |
| P6 | `build.sh` | Čas v `APP_VER` mení `index.html` pri každom builde. | S | OTVORENÉ |
| P7 | `src/ui.js`, `programy/` | Príklady sú uložené dvakrát; DESKA_ZEBRA_3S a TEST_VSETKO chýbajú v `programy/`. | M | OTVORENÉ |
| P8 | `src/*.js` | Husté dlhé riadky sťažujú revíziu a porovnávanie zmien. | L | OTVORENÉ |
| P9 | `lib/`, `src/head.html` | three.js r128 (2021) – zneužiteľné miesto nevidno, kreslí len vlastné dáta; Google Fonts sa načítavajú pri každom spustení (súkromie). | S | OTVORENÉ |
| P10 | `sw.js` | `icons/icon-180.png` sa neukladá na offline použitie. | S | OTVORENÉ |

## OVERIŤ (odpovie používateľ podľa praxe a manuálu – kód sa nemení)
| # | Otázka | Stav |
|---|---|---|
| V1 | Poradie a obsah Q parametrov: 205 (Q373 na konci), 208 (Q370), 240 (Q342, Q253), 224 (Q458/Q459), 225, 1412/1416 (QS400) podľa 34059x-17. | OVERIŤ |
| V2 | APPR/DEP: aplikácia zapisuje polomer `R+5`, príklady v príručke majú `R5`. Prijme TNC oba zápisy? (pôvodne P11) | OVERIŤ |
| V3 | Je na TNC 640 povolená priama zmena korekcie RL → RR bez R0? Aplikácia ju nehlási. | OVERIŤ |
| V4 | Ako sa TNC správa pri zápornom Q200 (bezpečná vzdialenosť)? Berie znamienko, absolútnu hodnotu, alebo hlási chybu? (K1 ho hlási ako chybu podľa pravidla „bezpečná vzdialenosť musí byť kladná“) | OVERIŤ |
| V5 | Presné správanie pri kladnej hĺbke Q201 (parameter stroja displayDepthErr): chyba, alebo FMAX na bezpečnú vzdialenosť pod povrch? | OVERIŤ |
| V6 | Prijme TNC pri načítaní súboru súradnicu bez znamienka (`X10`)? | OVERIŤ |
| V7 | Klávesnica na iPhone: zakrýva formulár alebo textový režim? (len na zariadení) | OVERIŤ |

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
| K5 | *(tento commit)* | `store.js`: `mergeStates`/`saveMerged`. Pred každým zápisom sa stav zlúči s tým, čo je v úložisku (ak ho medzitým zapísala iná karta): program z inej karty sa prevezme, pri úprave toho istého programu vyhrá novšia, program zmazaný v tejto karte sa nevráti, zmazanie v inej karte sa prejaví (záznam o zmazaní 30 dní; úprava po zmazaní program zachová), novšia tabuľka nástrojov/bodov sa prevezme. `ui.js`: udalosť `storage` – otvorená karta sa zlúči hneď, keď iná karta uloží, a oznámi to; pri zmene aktuálneho programu zvonka sa vyprázdni Späť/Znova. Ak sa nič nezmenilo, zápis ide bez zlúčenia (porovnanie s posledným vlastným zápisom). | `node tests/run.js k5` → 9 OK (vrátane testu, ktorý popisuje pôvodnú chybu). V aplikácii: otvoriť aplikáciu v dvoch kartách, v prvej načítať príklad, v druhej upraviť iný program → v zozname programov druhej karty sú oba; zmazanie v jednej karte sa nevráti po úprave v druhej. Overené v Playwright s dvoma kartami. |
