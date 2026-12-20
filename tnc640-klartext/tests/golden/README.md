# Golden programy

Skutočné programy zo stroja, na ktorých musí aplikácia fungovať bez straty obsahu a kontrola bez chýb.

| Súbor | Pôvod | Stav |
|---|---|---|
| `Deska_zebra.H` | TNC 640, české dialógy, program reálne bežal a vyrobil dielec. Názov programu `Deska,zebra`. | **PROVIZÓRNY** – prepis z PDF (prevod z RTF). Znaky sú prepísané presne a skontrolované proti textu PDF (199 riadkov, 0 rozdielov v obsahu). Medzery PDF nezachovalo – doplnené podľa zvyklosti TNC: komentár Q na stĺpci 11 (ako v `programy/4b.H` a `FK_2.H`), dve medzery pred súradnicou v `L  Z+50`, `BLK FORM 0.1 Z  X+0`, `CYCL DEF 7.1  X+0`. Koncovky CRLF, ASCII. Originál .H zo stroja dodá používateľ – potom súbor nahradiť a z testu odstrániť značku PROVIZÓRNY. |

Test: `tests/golden-deska-zebra.test.js` (spúšťa ho `npm test` aj `node tests/run.js`).
