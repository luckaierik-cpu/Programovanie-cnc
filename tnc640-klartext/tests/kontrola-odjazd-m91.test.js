'use strict';
/* Zásada z praxe: vysoký odjazd v súradniciach obrobku (napr. L Z+200 R0 FMAX) tesne pred pohybom M91/M92
   = UPOZORNENIE (pri vysoko položenom nulovom bode hrozí softvérový koncový spínač Z+), nie chyba.
   Hranica: cieľ odjazdu je aspoň 100 mm nad vrchom polotovaru (predpoklad; bežná bezpečná výška Z+50 sa nehlási). */
const fs=require('fs'),path=require('path');
const {assert}=require('./helpers');
module.exports=({E,ROOT})=>{
  const H='BEGIN PGM T MM\nBLK FORM 0.1 Z X+0 Y+0 Z-40\nBLK FORM 0.2 X+100 Y+100 Z+0\nTOOL CALL 1 Z S2000 F300\nL Z+50 R0 FMAX M3\nL X+10 Y+10 R0 FMAX\nL Z-2 F200\n';
  const run=body=>E.simulate(E.importText(H+body+'\nEND PGM T MM'),[{t:'1',r:'5',l:'50'}]);
  const hit=r=>r.msgs.filter(m=>/koncov[ýy] spínač/.test(m.m));
  return [
    ['reprodukcia: Deska,zebra – L Z+200 pred L X+0 Y+0 M91 = upozornenie na bloku 74, žiadna chyba',()=>{
      const b=E.importText(fs.readFileSync(path.join(ROOT,'tests','golden','Deska_zebra.H'),'latin1'));
      const r=E.simulate(b,[{t:'15',r:'15',l:'80'},{t:'3',r:'3',l:'60'}]);
      const h=hit(r);assert.strictEqual(h.length,1,'počet hlásení: '+h.length);
      assert.strictEqual(h[0].l,'w');assert.strictEqual(h[0].i,74);assert.ok(/Z\+200/.test(h[0].m)&&/M91/.test(h[0].m),h[0].m);
      assert.ok(!r.msgs.some(m=>m.l==='e'),'chyby: '+r.msgs.filter(m=>m.l==='e').map(m=>m.m).join('; '))}],
    ['L Z+200 a potom M92 (s komentárom medzi) = upozornenie',()=>{
      const h=hit(run('L Z+200 R0 FMAX\n; odjazd\nL X+0 Y+0 R0 FMAX M92\nM30'));assert.strictEqual(h.length,1);assert.ok(/M92/.test(h[0].m))}],
    ['bežná bezpečná výška L Z+50 pred M91 = bez upozornenia',()=>{
      assert.strictEqual(hit(run('L Z+50 R0 FMAX\nL X+0 Y+0 R0 FMAX M91\nM30')).length,0)}],
    ['odjazd v súradniciach stroja L Z-5 R0 FMAX M91 = bez upozornenia',()=>{
      assert.strictEqual(hit(run('L Z-5 R0 FMAX M91\nL X+0 Y+0 R0 FMAX M91\nM30')).length,0)}],
    ['L Z+200 bez nasledujúceho M91 = bez upozornenia (zásada sa týka len odjazdu pred M91)',()=>{
      assert.strictEqual(hit(run('L Z+200 R0 FMAX\nL X+0 Y+0 R0 FMAX\nM30')).length,0)}],
    ['medzi Z+200 a M91 je iný pohyb = bez upozornenia',()=>{
      assert.strictEqual(hit(run('L Z+200 R0 FMAX\nL X+50 Y+50 R0 FMAX\nL Z+60 R0 FMAX\nL X+0 Y+0 R0 FMAX M91\nM30')).length,0)}],
  ];
};
