# Čo zostáva po verzii 1.0

Nič z tohto nebráni používaniu appky. Čísla K, D, P, G a V sú z [REVIEW.md](REVIEW.md).

## Čaká na overenie na stroji alebo na podklad
| # | Čo | Čo treba |
|---|---|---|
| K2 | Export TOOL.T je vypnutý. | Skutočná TOOL.T skopírovaná zo stroja. Export sa smie zapnúť, až keď načítanie a zápis zachovajú všetky stĺpce, kódovanie a dĺžky. |
| .PNT | Formát exportu tabuľky bodov (šírky stĺpcov, hlavička) nie je v príručke opísaný. Príručka varuje, že tabuľky z iného modelu (iTNC 530) vedú k nepredvídateľnému správaniu. | Tabuľka .PNT vytvorená priamo na stroji, porovnať so súborom z appky. |
| Deska_zebra.H | Prepis z PDF, nie originál. Nemenil sa. | Originál .H zo stroja. |
| V6, P1 | Či TNC prijme súradnicu bez znamienka (`X10`). Appka ju hlási ako chybu (bezpečné). | Vyskúšať v editore stroja. |
| Telefón | Emulácia nemá klávesnicu Samsung, S Pen, grafický čip ani systémové okno Zdieľať. | Vyskúšať na telefóne podľa [MOBIL.md](MOBIL.md). |
| P2 | Diakritika v poznámkach zo stroja sa pri importe zmení na „?“ (súbor sa číta ako UTF-8). | Súbor zo stroja s diakritikou, aby sa zistilo kódovanie. |
| APPR s M | Príručka nemá príklad APPR s M funkciou; appka taký blok upravuje len ako text. | Vyskúšať v editore stroja. |

## Kontrola a simulácia – možné doplnenia
| # | Čo | Poznámka |
|---|---|---|
| nové | Program v palcoch (INCH): simulácia nepremieňa polomer nástroja z mm. | Týka sa len simulácie, nie exportu. Treba rozhodnúť, v akých jednotkách je tabuľka nástrojov. |
| nové | Hĺbka 0: podľa príručky stroj cyklus nevykoná, appka to nehlási. | Informácia pri Q201 = 0. |
| nové | Znamienko hĺbok zahĺbenia Q356 a Q358 pri 263–265 a kladné Q1 pri SL cykloch. | Príručka: znamienko určuje smer; výslovné varovanie je len pri hĺbke závitu. Kladné Q1 sa hlási ako upozornenie. |
| nové | RL → RR: príručka žiada pohyb s R0 v rovine XY. Appka kontroluje len to, či medzi nimi bolo R0. | Program, kde je R0 len v pohybe Z, sa nehlási. |
| nové | Export neupozorní, keď má program v Kontrole chyby. | Bola by to nová funkcia. |
| G4 | Pohyby M91/M92 sa nesimulujú. | Súradnice stroja appka nepozná. |

## Drobnosti
| # | Čo | Prečo nie teraz |
|---|---|---|
| G3 | Komentár Q parametra zarovnať na stĺpec 11 ako stroj (teraz 14). | Rozdiel len v medzerách; čaká na schválenie. |
| P3 | Import viacerých súborov naraz. | Nová funkcia. |
| nové | História Späť/Znova sa po zatvorení appky stratí. | Program a rozpísaný formulár ostanú. |
| P6 | Čas buildu v `APP_VER` mení `index.html` pri každom builde. | Slúži na zistenie verzie v telefóne. |
| P7 | Príklady sú v `ui.js` aj v `programy/`. | Bez vplyvu na používanie. |
| P8 | Husté dlhé riadky v zdrojoch. | Veľký zásah, žiadny prínos pre používateľa. |
| P9 | three.js r128, písma z Google Fonts. | Funguje aj offline. |
| P10 | `icon-180.png` nie je v offline sklade. | iPhone ju číta len pri pridaní na plochu. |
| D7 | Automatické testy na GitHube (CI). | Testy sa zatiaľ spúšťajú ručne: `npm test`. |
| D1 | ISO programy. | Zatiaľ nechcené. |
