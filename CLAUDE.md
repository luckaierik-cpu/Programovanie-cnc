# Programovanie-cnc – pokyny pre prácu v repozitári

- Každý program/aplikácia má vlastný priečinok v koreni repozitára. Všetky úpravy, nové verzie a nové súbory danej aplikácie patria **do jej priečinka** – nevytvárať nové repozitáre ani súbory voľne v koreni.
- V koreni ostávajú len: `README.md` (zoznam programov), `index.html` (rozcestník pre GitHub Pages), `.nojekyll`, `CLAUDE.md`. Pri pridaní nového programu doplniť odkaz do oboch.
- GitHub Pages: https://luckaierik-cpu.github.io/Programovanie-cnc/ (názov repozitára s veľkým **P** – adresa rozlišuje veľkosť písmen).

## tnc640-klartext/ – editor a 3D simulácia HEIDENHAIN TNC 640 Klartext
- Zdrojáky sú v `tnc640-klartext/src/` (head.html, cycles.js, engine.js, ui.js). `index.html` sa **negeneruje ručne** – po úprave spustiť `sh tnc640-klartext/build.sh`.
- `lib/three.min.js` (r128) je lokálna kópia pre offline režim; `sw.js` je service worker – pri zmene zoznamu precache súborov zvýšiť `VER`.
- Programy používateľa sú v localStorage prehliadača (kľúč `tnc640…`, doména luckaierik-cpu.github.io) – nemeniť formát bez migrácie.
- Pôvodný repozitár `tnc640-klartext` je už len presmerovanie na tento priečinok – nerobiť v ňom zmeny aplikácie.
- Používateľ píše po slovensky; texty v aplikácii sú po slovensky, komentáre Q parametrov v NC programe po anglicky (ako na stroji).
