# Appka na telefóne (Android, Chrome)

Overené v emulácii Androidu (Chromium cez Playwright): 360×640, 384×725, 412×785 a na šírku 640×280, 832×304, 915×332.
Skutočný telefón, klávesnica Samsung a S Pen v emulácii nie sú.

`npm run test:mobil` spustí všetky dotykové testy (`tests/mobil/*.mob.js`), `node tests/mobil/run.js bogie` len hlavný akceptačný test.

## Hlavný akceptačný test: BOGIE_PODEST23 od nuly
`tests/mobil/bogie.mob.js` napíše celý program (215 blokov) od prázdnej appky len ťuknutiami a stiahnutý súbor porovná so vzorom po bajtoch.
Výsledok: súbor je rovnaký, Kontrola má 0 nálezov. `POCET=1 node tests/mobil/run.js bogie` vypíše počty: 1 107 ťuknutí a asi 1 900 znakov na klávesnici telefónu (poznámky).

Popisy parametrov cyklov 251 a 252 a názov cyklu 14 má vzor v inom znení ako príručka 34059x-17 (napr. `DIRECTION OF MILLING` namiesto `CLIMB OR UP-CUT`).
Appka píše znenie príručky; riadiaci systém popis nevyhodnocuje. V teste sa prepisujú tlačidlom Text; označenie slova prstom tam nahrádza skript.

## Kde to bolo zdĺhavé alebo mätúce a čo sa zmenilo
| Miesto vo vzore | Problém | Riešenie |
|---|---|---|
| N29–N113: 12 prstencov | Každý sa písal zvlášť, 84 blokov. | Zadá sa jeden (7 blokov). Zvyšok: Označiť → Kopírovať → Vložiť → Zmeniť (X, Z alebo otočiť znamienko). |
| N123, N138, N170, N185: tie isté 4× 10 dier | 40 blokov ručne. | Formulár Polohy (len X a Y), potom Polohy ↻ pre ďalší nástroj: kópia alebo LBL. |
| Vložená skupina a ďalšia kópia | Po zmene hodnoty zmizlo Vložiť, skupina sa musela zrušiť. | Vložiť ostáva, ďalšia kópia ide hneď za skupinu. |
| Dlhý program | K bloku N181 len posúvaním. | Ťuknutie na „N… / …“: nástroj, cyklus, LBL, nadpis alebo číslo bloku. |
| Klávesnica pri písaní | Náhľad bloku menil výšku a klávesy uskočili spod prsta; FMAX prekreslil formulár. | Pevná výška náhľadu, FMAX formulár neprekresľuje. |
| BLK FORM X−575…+575, Y−525…+5 | Nový program vedel len roh v nule. | Voľba nulového bodu: roh, stred, vlastné MIN a MAX. |
| L po prvej L | Vždy sa predvyplnilo R0; v kontúre by korekciu zrušilo. | R0 sa predvyplní len po TOOL CALL alebo LBL, ďalej platí predošlá korekcia. |
| M9 ako samostatný blok | Len priamy zápis. | Nástroj → M. |
| 8 poznámok za sebou | 8× otvoriť formulár. | Jeden formulár, každý riadok = jeden blok. |
| Cyklus 200 trikrát | Vždy od predvolených hodnôt. | „Hodnoty z N122“ prevezme parametre už napísaného cyklu. |
| Séria priamok | Okno sa po každom bloku zavrelo. | „Vložiť +“ nechá formulár otvorený, R a F ostanú. |
| Popis parametra | Nedal sa zmeniť inak ako v celom texte programu. | Tlačidlo Text pri úprave bloku. |
| Hlásenia | Prekrývali tlačidlá dole. | Sú hore. |

Najviac práce ostáva pri voľných tvaroch: skosenie hrán (16 blokov, 205 ťuknutí) a kontúry (18 blokov, 182). Každý blok má iné čísla, tam sa opakovanie skrátiť nedá.

## Ukladanie a súbory
- Program sa ukladá po každej zmene. Rozpísaný formulár, miesto v programe a schránka blokov prežijú zatvorenie appky. **História Späť/Znova nie.**
- Stiahnuť uloží `.H` do priečinka Stiahnuté. Zdieľať na Androide posiela `NAZOV.H.txt`: podľa našich informácií Chrome cez Web Share iné prípony ako bežné (`.txt`, `.csv`, …) nepustí. **Na telefóne ešte neoverené.** Import berie `.H` aj `.H.txt`.
- Offline: po prvom otvorení so signálom funguje celá appka vrátane 3D (test vypne server a appku znovu otvorí).

## Plynulosť (4 000 blokov, procesor spomalený 4×, bez grafickej karty)
| | pred | po |
|---|---|---|
| ťuknutie na blok | 990 ms | asi 300 ms |
| snímka s dráhami a rýchloposuvmi | 145 ms | asi 160 ms* |
| posuvník späť | 357 ms | 235 ms |

\* Výpočet appky je v profile len malá časť snímky, zvyšok je softvérové kreslenie servera. V telefóne kreslí grafický čip, preto sa plynulosť musí overiť tam.
