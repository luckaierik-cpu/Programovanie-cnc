# TNC 640 Klartext editor 1.0 – analýza, overenie a aktualizácia

Dokument zhŕňa, čo sa v aplikácii vytvorilo, doplnilo a prerobilo, ako sa to overilo, čo ostáva otvorené a čo treba kde aktualizovať.

## 1. Stav: verzia 1.0
- Živá verzia: https://luckaierik-cpu.github.io/Programovanie-cnc/tnc640-klartext/ (číslo verzie: menu → Pomoc)
- Repozitár: `luckaierik-cpu/Programovanie-cnc`, priečinok `tnc640-klartext/`
- Zdroje: `src/head.html`, `src/cycles.js` (definície cyklov), `src/engine.js` (parser, kontrola, simulácia), `src/ui.js` (editor, 3D, tabuľky); `build.sh` z nich zostaví `index.html`

## 2. Čo sa vytvorilo a doplnilo (podľa oblastí)
| Oblasť | Obsah |
|---|---|
| Editor | bloky cez softklávesy a formuláre, režim Text, späť/znova, import/export `.H` (ASCII, CRLF), mobilné ovládanie |
| Cykly | 56 cyklov s parametrami podľa príručky 34059x-17 (vŕtanie, závity, kapsy, čapy, drážky, čelo 232/233, SL 14/20–25, 270/275/276, vzory 220/221, PATTERN DEF, DataMatrix 224, transformácie, snímanie 4xx/14xx) |
| Kontrola | syntax, chýbajúce/navyše parametre, rýchloposuv do materiálu, korekcia pri cykle, nástroj väčší ako kapsa/drážka, porušenie kontúry RL/RR, LBL, tabuľky bodov |
| 3D simulácia | úber materiálu s presnými hranami, valcové/guľové/rádiusové frézy (R2), vrtáky s uhlom, farby podľa nástroja/hĺbky, pohľady, prehrávanie, čas a dráha |
| Snímanie | schematické dráhy sondy pre 400–417 a 1400–1420 |
| Tabuľky | tabuľka nástrojov (import TOOL.T/CSV/text, export TOOL.T, DR/DR2), tabuľky bodov `.PNT` (editor, import/export, FADE, SEL PATTERN) |
| Programy zo stroja | český dialóg (NULOVY BOD, OBRYS, LBL OBRYSU), `Q…= AUTO`, `F AUTO`, samostatné M-bloky, M2 ukončí simuláciu, M91/M92 sa vynechajú |
| FK | voľné programovanie kontúr FL/FLT/FC/FCT/FPOL/FSELECT vrátane FK v SL kontúrach; formulár Dráhy → FK |
| Správanie TNC | globálne Q parametre cyklov, M89/M99, APPR/DEP CT/LCT polomer dráhy stredu, drážka 253 = priemer nástroja, záporné strany 232/233, ostrovy v SL |
| Offline | service worker, inštalácia na plochu, lokálna three.js |
| Príklady | KOMPLEX, BOGIE_PODEST23, DOSKA, Deska_zebra, FK_2, 4b, TEST_VSETKO |

## 3. Opravy z posledných kôl (programy zo stroja a finálny audit)
| # | Zistenie | Dôsledok pred opravou | Oprava |
|---|---|---|---|
| 1 | Deska_zebra: český 14.1 LBL OBRYSU, samostatné M13/M99/M2, cyklus 232 so zápornou stranou, ostrovy SL | kontúra sa nenašla, cyklus sa nevolal, ostrov sa vyfrézoval | rozpoznanie, M-bloky, smer podľa znamienka, orezanie dráh okolo ostrovov |
| 2 | FK_2: FK bloky | kontúra sa vôbec nekreslila | riešič FK (Levenberg–Marquardt, výber podľa FSELECT), overený na FK1–FK3 z príručky |
| 3 | APPR/DEP CT a LCT | polomer sa bral ako polomer kontúry | podľa príručky = polomer dráhy stredu nástroja |
| 4 | 4b: `FN 0: Q374 = +90` medzi volaniami | druhá drážka nebola otočená, diery M89 v zlej výške | parametre cyklu = globálne Q, čítajú sa pri volaní |
| 5 | 4b: M89 + M99 | chýbala diera v bloku s M89, posledná sa vŕtala 2× | M89 platí na konci vlastného bloku, M99 ho ruší |
| 6 | Šírka drážky = priemer nástroja | zbytočné varovanie | povolené (pozdĺžny otvor), menšia šírka = chyba |
| 7 | Audit: riadok `Q5=-30` hneď za cyklom (bez čísla bloku) | pripojil sa k cyklu ako parameter | k cyklu sa pripojí len parameter, ktorý mu patrí, a len ak cyklus nepoužíva `~` |
| 8 | Audit: FK chyba vnútri SL kontúry | hlásenie sa stratilo | chyby kontúry LBL sa hlásia pri volaní cyklu |
| 9 | Audit: cache FK výsledku | po vložení riadku nad FK kontúrou sa dráha priradila zlým blokom (76 namiesto 77 pohybov) | kľúč s relatívnymi číslami blokov, posun čísel v hláseniach |
| 10 | Príklady z rôznych strojov majú rovnaké čísla nástrojov (T3, T10, T12) | simulácia potichu použila iný polomer | otázka, či nástroj nahradiť |
| 11 | Príklad s tabuľkou bodov | tabuľka chýbala | príklad doplní aj `.PNT` |
| 12 | Opätovné načítanie príkladu | vznikala ďalšia kópia (KOMPLEX_2…) a stará tabuľka bodov ostala | ponúkne prepísanie existujúceho programu aj tabuľky (Späť vráti) |

## 4. Overenie
- Engine: test všetkých cyklov, export→import, LBL REP, Q výpočty, transformácie, všetky dráhy a APPR/DEP, detekcia chýb, BOGIE a DOSKA bez chýb; snímanie, tabuľky bodov, R2 nástroje, DataMatrix 10/10, import TOOL.T, okrajové prípady FK/M89/CALL POS/Q.
- Všetkých 7 príkladov: rovnaké dráhy a hlásenia pred poslednou úpravou a po nej. Programy zo stroja nemajú žiadnu chybu, iba upozornenia (chýbajúce Q395/Q438/Q439 zo staršieho softvéru a vynechané M91).
- UI (Playwright, mobil aj PC): 11 testovacích scenárov bez JS chýb (menu, formuláre, simulácia, kontrola, import nástrojov, príklady, úprava FK cez formulár, výmena nástrojov).
- Známe „ZLE“ v testoch sú chyby testovacieho skriptu, nie aplikácie: cyklus 20/21 sa nedá volať samostatne; export mení len medzery.

## 5. Komplexný program KOMPLEX.H
**Upínacia doska prípravku** 240×144 s dvoma lôžkami (pre krúžok a pre konzolu). Polotovar 250×160×41, nulový bod v strede X/Y, Z0 = hotová horná plocha, upnutie vo zveráku za spodných 20 mm (obvodové osadenie Z-20 ostáva). Program má hlavičku (diel, materiál, nulový bod, upnutie, zoznam nástrojov, tabuľka bodov), očíslované operácie, jednotný začiatok (TOOL CALL → M13) a koniec každej operácie (Z+100 M9), riadny koniec programu (M5, odjazd M91, M30) a podprogramy za M30.

| Op. | Nástroj | Čo a prečo |
|---|---|---|
| 1 | T99 sonda | 1410 – kontrola natočenia prednej hrany (len meranie, Q1121=0) |
| 2 | T50 D50 | čelo 233 z Z+1 na Z0 |
| 3 | T51 D20 DR+0.2 | obrys hrubo po 5 mm (LBL 1 + REP3 volá obrys LBL 2), lôžko krúžku hrubo (SL 22, prídavok 0.3/0.2) |
| 4 | T51 D20 DR+0 | obrys načisto na plnú hĺbku Z-20 |
| 5 | T52 D10 | lôžko krúžku načisto (23, 24), lôžko konzoly FK s posunom 7 (22, 24), vybranie Ø24 (252, povrch Z-8), šikmé vybranie pre upínku (251 cez TRANS DATUM + rotácia 15°) |
| 6 | T53 D6 | 4 unášacie drážky na čape (253, Q374 = 0/45/90/135 v slučke FN 12) |
| 7 | T54 guľová D6 | polárna značka referenčného kolíka (CC/LP/CP) |
| 8 | T55 navrtávák | navŕtanie Ø9 pre M8 (LBL 50/51/52), Ø6.5 pre kolíky (KOLIKY.PNT), DataMatrix „KOMPLEX-01“ |
| 9 | T56 D6.8 | vŕtanie pre M8: 4× upnutie (PATTERN DEF), 6× na dne lôžka krúžku (220), 3× na dne lôžka konzoly (M89, Q203=Q22) |
| 10 | T57 M8 | závity v tých istých 13 dierach (rovnaké podprogramy) |
| 11 | T58 + T59 | kolíky Ø6 H7: vŕtanie 205 Ø5.8 a vystružovanie 201 |

Výsledok simulácie: 0 chýb, 2 upozornenia (vynechané M91), približne 18 min.

**Pred obrábaním na stroji overte:** nástroje T50–T59 a T99 v TOOL.T stroja, rezné podmienky (S, F sú orientačné pre hliník), polohy M91 (prevzaté z vašich programov), upnutie a test v grafike stroja.

## 6. Obmedzenia a neistoty
- Simulácia je orientačná. Programy nikto neskúšal na reálnom TNC; parser je napísaný podľa príručky.
- Poradie riešení FSELECT je odvodené z obrázkov v príručke a z programu FK_2 (9 volieb sedí). Príručka ho výslovne neuvádza, odhad správnosti ~90 %.
- Nástroj širší ako drážka 253 sa hlási ako chyba. Odvodené zo zvyku TNC, príručka to nepíše výslovne (~85 %).
- PLANE/19 a gravírovanie 225 sa nekreslia; SL a závitové cykly zjednodušene; snímanie bez výsledkov.
- Prvý výpočet zložitej FK kontúry trvá ~1 s (FK3 z príručky ~3 s), na mobile viac; ďalšie úpravy sú okamžité.

## 7. Čo kde stiahnuť a aktualizovať
| Kde | Čo urobiť |
|---|---|
| GitHub Pages (mobil, PC) | nič – aktualizuje sa sama; v nainštalovanej aplikácii ju raz zavrite a otvorte so signálom (verzia v Pomoc = 1.0) |
| claude.ai projekt „CNC“ | nahraďte `index.html` a `README.md`, pridajte `ANALYZA.md`, `programy/KOMPLEX.H`, `programy/KOLIKY.PNT` (podľa potreby aj FK_2.H, 4b.H) |
| Stroj TNC 640 | `KOMPLEX.H` do `TNC:\nc_prog`, `KOLIKY.PNT` do toho istého priečinka (SEL PATTERN „KOLIKY.PNT“ hľadá tabuľku pri programe) |
| Aplikácia – príklad | menu → Programy → Príklad KOMPLEX.H → OK = prepíše váš existujúci program KOMPLEX a tabuľku KOLIKY.PNT (staré kópie ako KOMPLEX_2 môžete zmazať v zozname programov) |
