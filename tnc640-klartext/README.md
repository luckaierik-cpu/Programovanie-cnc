# TNC 640 Klartext editor – verzia 1.0

Webová aplikácia na písanie, kontrolu a 3D simuláciu NC programov v dialógovom jazyku Klartext pre riadenie HEIDENHAIN TNC 640, prispôsobená na mobil aj PC.

**Otvoriť:** https://luckaierik-cpu.github.io/Programovanie-cnc/tnc640-klartext/

## Funkcie
### Editor
- Vkladanie a úprava blokov cez softklávesy a formuláre: dráhy L, CC, C, CR, CT, LP, CP, RND, CHF, APPR/DEP (LT, LN, CT, LCT), **voľné programovanie kontúr FK** (FL, FLT, FC, FCT, FPOL, FSELECT), TOOL CALL/TOOL DEF, BLK FORM, LBL, CALL LBL REP, Q-parametre, FN 9–12 skoky, komentáre a nadpisy
- Všetky cykly s parametrami podľa príručky HEIDENHAIN TNC 640, softvér 34059x-17 (10/2022): vŕtanie a závity, kapsy, čapy a drážky, čelné frézovanie 232/233, SL kontúry 14/20–25, 270/275/276, vzory 220/221, PATTERN DEF, DataMatrix 224, transformácie 7/8/10/11/26/247, TRANS DATUM, snímanie 4xx a 14xx
- Režim Text na priame písanie, späť/znova, import a export súborov `.H` (ASCII, CRLF) na prenos do stroja
- Načíta aj programy v dialógu stroja (napr. český: NULOVY BOD, OBRYS, LBL OBRYSU, `Q…= AUTO`, `F AUTO`), samostatné bloky M13/M99/M2

### Kontrola a simulácia
- Kontrola programu: chyby syntaxe, chýbajúce povinné parametre (parametre z novšieho softvéru len ako upozornenie), kladná hĺbka, rýchloposuv do materiálu, nástroj pod dnom polotovaru, zmena RL → RR bez R0, nástroj väčší ako kapsa/drážka, nedefinované LBL a tabuľky bodov, porušenie kontúry pri RL/RR
- 3D simulácia s úberom materiálu a presnými hranami, farby podľa nástroja alebo hĺbky, valcové, guľové a rádiusové frézy (R2), vrtáky s uhlom hrotu, korekcia RL/RR, pohľady 3D/XY/XZ/YZ, prehrávanie, odhad času a dĺžky dráhy
- Správanie ako na TNC: parametre cyklov sú globálne Q parametre (`FN 0: Q374 = +90` medzi volaniami zmení ďalšie volanie), M89 volá cyklus aj v bloku, kde je zapísané, M99 ho ruší, CYCL DEF ruší M89; APPR/DEP CT a LCT: R = polomer dráhy stredu nástroja; drážka 253 so šírkou = priemer nástroja je povolená; pohyby s M91/M92 sa vynechajú s upozornením
- FK kontúry sa dopočítajú aj vnútri SL kontúr (LBL pre cyklus 14); nejednoznačné riešenia podľa FSELECT
- Simulácia snímacích cyklov 400–417 a 1400–1420 (schematické dráhy sondy, bez výpočtu výsledkov)

### Tabuľky
- Tabuľka nástrojov: import TOOL.T zo stroja, CSV z Excelu alebo vložený text (Doplniť / Nahradiť); DR/DR2 sa započíta. Export TOOL.T je vypnutý, kým sa neoverí na skutočnej tabuľke zo stroja (nález K2)
- Tabuľky bodov `.PNT`: editor, import/export, FADE, `SEL PATTERN` + `CYCL CALL PAT`

## Príklady (menu → Programy → Príklad)
| Program | Obsah |
|---|---|
| **KOMPLEX.H** | upínacia doska prípravku 240×144 s 2 lôžkami, celý technologický postup s hlavičkou a zoznamom nástrojov: snímanie 1410 (len meranie), čelo 233, obrys hrubo s prídavkom DR+0.2 po vrstvách (LBL REP) a načisto (APPR/DEP LCT, RND, CR, CHF), lôžko krúžku SL 14/20/22/23/24 s čapom (CT), lôžko konzoly FK s posunom 7, kapsy 252 a 251 (TRANS DATUM + rotácia 10), unášacie drážky 253 v slučke FN 12, polárna značka guľovou frézou, 13× M8 (PATTERN DEF, kruh 220, M89 so zmenou Q203) v podprogramoch pre navŕtanie, vŕtanie aj závit, kolíky H7 z tabuľky KOLIKY.PNT, DataMatrix 224 |
| BOGIE_PODEST23.H | podest 1150×530, SL cykly, prstence, vŕtanie, skosenie, závity M20 |
| DOSKA.H | snímanie hrany, čelo, kontúra RL s APPR/DEP LCT, kapsa, vŕtanie, závity, drážka guľovou frézou |
| Deska_zebra.H | program zo stroja (český dialóg): 2 kusy cez posun 7 a LBL, čelo 232, ostrov SL |
| FK_2.H | program zo stroja: FK kontúra s FSELECT, vzor 221, drážky 253 |
| 4b.H | program zo stroja: vrstvy cez CALL LBL REP, kríž drážok cez FN 0: Q374, vŕtanie s M89 |
| TEST_VSETKO | test takmer všetkých cyklov (len na simuláciu) |

Pri načítaní príkladu sa doplnia chýbajúce nástroje a tabuľky bodov; ak program s rovnakým názvom už máte, aplikácia ponúkne jeho prepísanie aktuálnou verziou (vrátiť sa dá tlačidlom Späť) namiesto ďalšej kópie; ak už máte nástroj s rovnakým číslom a iným polomerom, aplikácia sa opýta, či ho nahradiť. Zdrojové súbory sú v priečinku [programy/](programy/) a dajú sa priamo skopírovať na stroj (KOMPLEX.H potrebuje aj KOLIKY.PNT).

## Offline a inštalácia na plochu
Po prvom otvorení sa aplikácia aj s 3D knižnicou uloží do zariadenia a funguje bez internetu. Android (Chrome): menu ⋮ → **Inštalovať aplikáciu**. iPhone (Safari): Zdieľať → **Pridať na plochu**. Keď je signál, nová verzia sa stiahne automaticky (verzia je v menu → Pomoc).

## Ukladanie
Programy, nástroje a tabuľky bodov sa ukladajú v prehliadači (localStorage), na každom zariadení zvlášť. Prehliadač ich môže vymazať – Safari na iPhone maže dáta stránok, ktoré 7 dní neotvoríte (aplikácie pridanej na plochu sa to netýka).
- **Menu → Záloha všetkého** uloží všetky programy, nástroje a tabuľky bodov do jedného súboru `TNC640_zaloha_RRRR-MM-DD.json`. Aplikácia pripomenie zálohu, ak je posledná staršia ako 7 dní a programy sa odvtedy zmenili.
- **Menu → Obnoviť zo zálohy** (alebo Importovať) doplní chýbajúce programy, nástroje a tabuľky; vaše údaje neprepíše (nahradí len nedotknuté predvolené nástroje a ukážky) – program s rovnakým názvom a iným obsahom sa uloží ako kópia `NAZOV_Z`.
- Zmazaný program sa dá vrátiť v zozname programov, kým appku nezatvoríte.
- Keď sa zmeny nedajú uložiť (plné úložisko, súkromný režim), v hlavičke svieti červené **⚠ NEULOŽENÉ**.

## Obmedzenia
- Simulácia je orientačná kontrola a **nenahrádza testovaciu grafiku na stroji**; programy pred prvým obrábaním vyskúšajte v režime Test programu.
- Naklopenie roviny (PLANE, cyklus 19) a gravírovanie 225 sa graficky nezobrazujú; SL, závitové a 3D cykly sa kreslia zjednodušene; snímacie cykly nepočítajú výsledky.
- Poradie riešení FSELECT je odvodené z príkladov v príručke (príručka ho výslovne neuvádza) – pri FK kontúre skontrolujte tvar v grafike.
- Prvé prepočítanie zložitej FK kontúry trvá približne 1 s (na mobile viac), ďalšie úpravy sú okamžité.

## Vývoj
Podrobná analýza, overenie a postup aktualizácie: [ANALYZA.md](ANALYZA.md).

Zdrojové súbory sú v `src/` (head.html, cycles.js, engine.js, store.js, edit.js, ui.js), knižnica three.js r128 (MIT) v `lib/`. Po úprave spustite `./build.sh`, ktorý zostaví `index.html`. Testy: `node tests/run.js` (Node 18+, bez závislostí), dotyk v emulácii Androidu `npm run test:mobil` (Playwright). Používanie na telefóne: [docs/MOBIL.md](docs/MOBIL.md). Revízia a stav opráv: [docs/REVIEW.md](docs/REVIEW.md), čo zostáva: [docs/BACKLOG.md](docs/BACKLOG.md).
