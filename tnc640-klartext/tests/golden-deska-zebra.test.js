'use strict';
/* GOLDEN TEST – Deska,zebra (skutočný program zo stroja TNC 640, české dialógy)
   PROVIZÓRNY: tests/golden/Deska_zebra.H je prepis z PDF (prevod z RTF), nie originálny súbor zo stroja.
   Obsah (znaky, bloky, komentáre) je prepísaný presne; medzery PDF nezachovalo, preto sú doplnené
   podľa zvyklosti TNC (komentár Q na stĺpci 11 ako v programy/4b.H a FK_2.H, dve medzery pred osou).
   Keď príde originálny .H zo stroja: nahradiť súbor, zmazať značku PROVIZÓRNY a doplniť test bajtovej zhody. */
const fs=require('fs'),path=require('path');
const {assert}=require('./helpers');
const PROV='[PROVIZÓRNY – prepis z PDF] ';
module.exports=({E,ROOT})=>{
  const file=path.join(ROOT,'tests','golden','Deska_zebra.H');
  const orig=fs.readFileSync(file,'latin1');
  const lines=t=>t.split(/\r?\n/).filter(l=>l.trim());
  const norm=l=>l.replace(/\s+/g,' ').trim();
  const blocks=E.importText(orig);
  const out=E.exportFile(blocks);
  const A=lines(orig),B=lines(out);
  return [
    [PROV+'súbor: CRLF, ASCII, 141 blokov, 199 riadkov',()=>{
      assert.ok(!/[^\r]\n/.test(orig),'súbor nemá všade CRLF');
      assert.ok(!/[^\x09\x0a\x0d\x20-\x7e]/.test(orig),'súbor nie je ASCII');
      assert.strictEqual(A.length,199);assert.strictEqual(blocks.length,141)}],
    [PROV+'načítanie → vygenerovanie: obsahovo identický program (každý riadok, mimo medzier)',()=>{
      assert.strictEqual(B.length,A.length,'počet riadkov');
      const diff=[];A.forEach((a,i)=>{if(norm(a)!==norm(B[i]))diff.push((i+1)+': '+a+'  ≠  '+B[i])});
      assert.deepStrictEqual(diff,[],'obsahové rozdiely:\n'+diff.join('\n'));
      /* vypísať rozdiely len v medzerách (informatívne) */
      const ws=A.map((a,i)=>[a,B[i]]).filter(([a,b])=>a!==b);
      const q=ws.filter(([a])=>/^\s*Q\d+=/.test(a)).length;
      console.log('       info: '+ws.length+' riadkov sa líši len medzerami ('+q+' z nich sú Q parametre: aplikácia zarovnáva komentár na 14 znakov, stroj na 11 – nález P11)');
      ws.filter(([a])=>!/^\s*Q\d+=/.test(a)).forEach(([a,b])=>console.log('       medzery: '+JSON.stringify(a)+' → '+JSON.stringify(b)))}],
    [PROV+'názov s čiarkou „Deska,zebra“ v BEGIN aj END PGM',()=>{
      assert.strictEqual(B[0],'0 BEGIN PGM Deska,zebra MM');
      assert.strictEqual(B[B.length-1],'140 END PGM Deska,zebra MM');
      const r=E.simulate(blocks,[{t:'15',r:'15',l:'80'},{t:'3',r:'3',l:'60'}]);
      assert.ok(!r.msgs.some(m=>/BEGIN|END PGM|názov/i.test(m.m)&&m.l==='E'),'chyba pri názve programu')}],
    [PROV+'čísla blokov 0…140 za sebou, rovnaké ako v origináli',()=>{
      const nums=t=>lines(t).filter(l=>/^\d+\s/.test(l)).map(l=>+/^(\d+)/.exec(l)[1]);
      const n=nums(out);assert.deepStrictEqual(n,[...Array(141).keys()]);assert.deepStrictEqual(nums(orig),n)}],
    [PROV+'Q parametre, AUTO a pokračovanie riadkov ~ zachované',()=>{
      const q=t=>lines(t).filter(l=>/^\s*Q\d+=/.test(l)).map(norm);
      assert.strictEqual(q(orig).length,58);assert.deepStrictEqual(q(out),q(orig));
      const auto=t=>lines(t).filter(l=>/=\s*AUTO\b/.test(l)).map(norm);
      assert.strictEqual(auto(orig).length,6);assert.deepStrictEqual(auto(out),auto(orig));
      const tilde=t=>lines(t).map((l,i)=>/~\s*$/.test(l)?i:-1).filter(i=>i>=0);
      assert.strictEqual(tilde(orig).length,58);assert.deepStrictEqual(tilde(out),tilde(orig))}],
    [PROV+'komentáre (české dialógy, ; a *) a LBL zachované',()=>{
      const pick=re=>t=>lines(t).filter(l=>re.test(l)).map(norm);
      for(const re of [/;/,/^\d+\s+\*/,/LBL/,/CYCL DEF/]){assert.deepStrictEqual(pick(re)(out),pick(re)(orig),String(re))}
      assert.ok(out.includes(';STRATEGIE ~')&&out.includes('CYCL DEF 24 DOKONCOVANI STEN ~')&&out.includes('CYCL DEF 14.1 LBL OBRYSU3 /3 /4 /5 /6'))}],
    [PROV+'druhé kolo je bajtovo zhodné s prvým (idempotencia)',()=>{
      assert.strictEqual(E.exportFile(E.importText(out)),out)}],
  ];
};
