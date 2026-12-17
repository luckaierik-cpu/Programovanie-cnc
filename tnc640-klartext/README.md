# TNC 640 Klartext editor

Webová aplikácia na písanie NC programov v dialógovom jazyku Klartext pre riadenie HEIDENHAIN TNC 640, prispôsobená aj na mobil.

**Otvoriť:** https://luckaierik-cpu.github.io/Programovanie-cnc/tnc640-klartext/

## Funkcie
- Vkladanie blokov cez softklávesy a formuláre: dráhy (L, C, CR, CT, LP, CP, RND, CHF), APPR/DEP, TOOL CALL, cykly (vŕtanie, závity, kapsy, SL kontúry vrátane 3D ťahu 276, vzory 220/221, PATTERN DEF, kód DataMatrix 224, transformácie, snímanie 4xx a 14xx), LBL, Q-parametre
- Parametre cyklov podľa príručky HEIDENHAIN TNC 640, softvér 34059x-17 (10/2022)
- Kontrola programu (chyby a upozornenia)
- 3D simulácia s presnými hranami (okraje stien podľa skutočného obrysu nástroja, nie po mriežke), farby podľa nástroja, tmavé priechodné otvory; obrobok s úberom materiálu, farba podľa hĺbky, valcové, guľové a rádiusové frézy (R2), korekcia polomeru RL/RR
- Simulácia snímacích cyklov 400–417 a 1400–1420 (schematické dráhy sondy: predpolohovanie, bezpečná vzdialenosť Q320, dotyky na menovitej geometrii; bez výpočtu výsledkov)
- Import tabuľky nástrojov: TOOL.T zo stroja, CSV z Excelu alebo vložený text (Doplniť / Nahradiť), export TOOL.T; DR/DR2 sa započíta
- Vzorové programy BOGIE_PODEST23.H, DOSKA.H a Deska_zebra.H (skutočný program zo stroja, český dialóg) (menu → Programy → Príklad) – doplní aj chýbajúce nástroje vrátane sondy T99
- Tabuľky bodov (.PNT): editor, import/export, FADE, `SEL PATTERN` + `CYCL CALL PAT` v simulácii
- Import a export súborov `.H` (ASCII, CRLF), ktoré sa dajú preniesť na stroj cez sieť
- Načíta aj programy v dialógu stroja (napr. český: NULOVY BOD, OBRYS, LBL OBRYSU, Q… = AUTO), samostatné bloky M13/M99/M2 a záporné dĺžky strán v cykloch 232/233

## Offline a inštalácia na plochu
Po prvom otvorení sa aplikácia aj s 3D knižnicou uloží do zariadenia (service worker) a funguje bez internetu. V Chrome na Androide: menu ⋮ → **Inštalovať aplikáciu** / **Pridať na plochu**. Na iPhone v Safari: Zdieľať → **Pridať na plochu**. Keď je signál, nová verzia sa stiahne automaticky.

## Ukladanie
Programy sa ukladajú v prehliadači (localStorage), na každom zariadení zvlášť. Dôležité programy si zálohujte exportom do súboru `.H`.

## Vývoj
Zdrojové súbory sú v `src/`, knižnica three.js r128 (MIT) v `lib/`. Po úprave spustite `./build.sh`, ktorý zostaví `index.html`.

Simulácia slúži len ako orientačná kontrola a nenahrádza simuláciu priamo na stroji.

## Programy
Zdrojové NC programy príkladov sú v priečinku [programy/](programy/) (BOGIE_PODEST23.H, DOSKA.H, Deska_zebra.H) – dajú sa priamo skopírovať na stroj.
