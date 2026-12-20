'use strict';
/* K1: rýchloposuv cyklu do materiálu (zlé Q203 alebo záporné Q200) musí kontrola nahlásiť */
const {assert,sim,cyc200,msgs}=require('./helpers');
const RAP=/Rýchloposuv cyklu do materiálu/;
module.exports=({E,loadExamples})=>[
  ['Q200 záporná = chyba',()=>{const r=sim(E,cyc200({q200:'-2'})+'\nL X+50 Y+50 R0 FMAX M99');
    assert.ok(msgs(r,/Q200/,'e').length,'chýba chyba Q200: '+JSON.stringify(r.msgs))}],
  ['Q203 pod vrchom polotovaru → rýchloposuv do materiálu',()=>{const r=sim(E,cyc200({q203:'-5'})+'\nL X+50 Y+50 R0 FMAX M99');
    assert.ok(msgs(r,RAP).length,'chýba hlásenie: '+JSON.stringify(r.msgs))}],
  ['Q200 záporná → aj rýchloposuv do materiálu',()=>{const r=sim(E,cyc200({q200:'-2'})+'\nL X+50 Y+50 R0 FMAX M99');
    assert.ok(msgs(r,RAP).length,'chýba hlásenie: '+JSON.stringify(r.msgs))}],
  ['správny cyklus bez hlásenia',()=>{const r=sim(E,cyc200()+'\nL X+50 Y+50 R0 FMAX M99');
    assert.strictEqual(msgs(r,RAP).length+msgs(r,/Q200/).length,0,JSON.stringify(r.msgs))}],
  ['Q203 na dne už vyfrézovanej kapsy bez hlásenia',()=>{
    const pocket='CYCL DEF 252 CIRCULAR POCKET ~\nQ215=+0 ~\nQ223=+40 ~\nQ368=+0 ~\nQ207=+500 ~\nQ351=+1 ~\nQ201=-10 ~\nQ202=+5 ~\nQ369=+0 ~\nQ206=+150 ~\nQ338=+0 ~\nQ200=+2 ~\nQ203=+0 ~\nQ204=+50 ~\nQ370=+1 ~\nQ366=+1 ~\nQ385=+500 ~\nQ439=+0\nL X+50 Y+50 R0 FMAX M99\n';
    const r=sim(E,pocket+cyc200({q203:'-10',q201:'-5'})+'\nL X+50 Y+50 R0 FMAX M99');
    assert.strictEqual(msgs(r,RAP).length,0,JSON.stringify(r.msgs))}],
  ['mimo polotovaru bez hlásenia',()=>{const r=sim(E,cyc200({q203:'-5'})+'\nL X+150 Y+50 R0 FMAX M99');
    assert.strictEqual(msgs(r,RAP).length,0,JSON.stringify(r.msgs))}],
  ['vzor: hlásenie len raz na blok',()=>{const r=sim(E,cyc200({q203:'-5'})+'\nPATTERN DEF ~\nPOS1( X+20 Y+20 Z+0 ) ~\nPOS2( X+40 Y+20 Z+0 ) ~\nPOS3( X+60 Y+20 Z+0 )\nCYCL CALL PAT FMAX M13');
    assert.strictEqual(msgs(r,RAP).length,1,JSON.stringify(r.msgs))}],
  ['príklady bez chýb (regresia)',()=>{const {EX,SEED,SAMPLE}=loadExamples();
    for(const [n,x] of Object.entries(EX)){const T=(x.tools||[]).concat(SEED,SAMPLE).filter((t,k,a)=>a.findIndex(y=>y.t===t.t)===k);
      const pnt={};for(const [k,v] of Object.entries(x.pnts||{}))pnt[k]=E.parsePNT(v,k);
      const r=E.simulate(E.importText(x.txt),T,{pnt});const e=r.msgs.filter(m=>m.l==='e'||RAP.test(m.m));
      assert.strictEqual(e.length,0,n+': '+e.slice(0,4).map(m=>m.i+':'+m.m).join(' | '))}}],
];
