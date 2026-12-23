# Programovanie-cnc – pokyny pre prácu v repozitári

- Každý program/aplikácia má vlastný priečinok v koreni repozitára. Všetky úpravy, nové verzie a nové súbory danej aplikácie patria **do jej priečinka** – nevytvárať nové repozitáre ani súbory voľne v koreni.
- V koreni ostávajú len: `README.md` (zoznam programov), `index.html` (rozcestník pre GitHub Pages), `.nojekyll`, `CLAUDE.md`. Pri pridaní nového programu doplniť odkaz do oboch.
- GitHub Pages: https://luckaierik-cpu.github.io/Programovanie-cnc/ (názov repozitára s veľkým **P** – adresa rozlišuje veľkosť písmen).

## tnc640-klartext/ – editor a 3D simulácia HEIDENHAIN TNC 640 Klartext
- Zdrojáky sú v `tnc640-klartext/src/` (head.html, cycles.js, engine.js, store.js, ui.js). `index.html` sa **negeneruje ručne** – po úprave spustiť `sh tnc640-klartext/build.sh`. Testy: `npm test` v `tnc640-klartext/` (bez závislostí); revízia a stav nálezov v `tnc640-klartext/docs/REVIEW.md` (sú tam aj odkazy na príručky HEIDENHAIN), čo zostáva v `tnc640-klartext/docs/BACKLOG.md`.
- Funkcie `importText`, `simulate`, `exportFile`, `parseToolTable` používa WebCAD – nemeniť ich rozhranie (stráži `tests/rozhranie-webcad.test.js`).
- `lib/three.min.js` (r128) je lokálna kópia pre offline režim; `sw.js` je service worker – pri zmene zoznamu precache súborov zvýšiť `VER`.
- Programy používateľa sú v localStorage prehliadača (kľúč `tnc640…`, doména luckaierik-cpu.github.io) – nemeniť formát bez migrácie.
- Pôvodný repozitár `tnc640-klartext` je už len presmerovanie na tento priečinok – nerobiť v ňom zmeny aplikácie.
- Používateľ píše po slovensky; texty v aplikácii sú po slovensky, komentáre Q parametrov v NC programe po anglicky (ako na stroji).

### Zásady pre kontrolu NC programov (simulácia a „Kontrola“)
Kontrola pomáha programátorovi, nenahrádza jeho rozhodnutia. Rozhodnutia programátora nie sú chyby:
- **Rovnaké číslo nástroja na hrubovanie aj dokončovanie je ZÁMER** – nehlásiť.
- **SL hrubovanie s prídavkom bez dokončovania je ZÁMER** – nie je to chyba; najviac informácia, ktorú si používateľ môže v nastaveniach vypnúť.
- **Odjazd vysoko v súradniciach obrobku (napr. `L Z+200 R0 FMAX`) pred pohybom M91** – hlásiť ako UPOZORNENIE (riziko koncového spínača), nie ako chybu.
- **Skutočný program zo stroja musí kontrolou prejsť bez CHÝB.** `tests/golden/Deska_zebra.H` (reálne bežal a vyrobil dielec) nesmie mať žiadnu chybu. Ak ju kontrola nájde, chyba je v kontrole, nie v programe – opraviť kontrolu (a pridať test).
- CHYBA len vtedy, keď je program istotne zlý. Hlásenie, ktoré stojí na predpoklade (napr. polomer R5 pre nástroj, ktorý nie je v tabuľke), je najviac UPOZORNENIE s vysvetlením predpokladu.
- Pri oprave kontroly: najprv test, ktorý problém reprodukuje, potom oprava; `npm test` (v `tnc640-klartext/`) musí prejsť.
