'use strict';
/* BOGIE_PODEST23 = vzor programu písaného na mobile; súbor sa nesmie meniť (stavba od nuly dotykom: tests/mobil/bogie.mob.js) */
const {assert}=require('./helpers');const fs=require('fs'),path=require('path'),crypto=require('crypto');
module.exports=({E,ROOT,loadExamples})=>{const raw=fs.readFileSync(path.join(ROOT,'programy','BOGIE_PODEST23.H'));const t=raw.toString('latin1');return[
  ['vzor je nezmenený',()=>assert.ok(crypto.createHash('sha256').update(raw).digest('hex').startsWith('321af6d7'))],
  ['import a export nezmenia ani znak, ani na druhý raz; záloha a obnova tiež nie',()=>{const b=E.importText(t),x=E.exportFile(b);assert.strictEqual(b.length,215);assert.ok(Buffer.from(x,'latin1').equals(raw));assert.strictEqual(E.exportFile(E.importText(x)),x);const st={progs:{a:{id:'a',name:'BOGIE_PODEST23',unit:'MM',blocks:b,updated:1}},tools:[],pnts:{}};const r=E.parseBackup(E.makeBackup(st,'t'));assert.ok(r.ok);assert.strictEqual(E.exportFile(Object.values(r.data.progs)[0].blocks),x)}],
  ['Kontrola bez nálezov, simulácia rýchla',()=>{const {EX}=loadExamples();const T=Object.values(EX).find(x=>/BOGIE_PODEST23/.test(x.txt||'')).tools||[];const T2=T.length?T:[['22',10],['9',8],['10',8.75],['12',10],['13',12,90]].map(([t,r,a])=>({t,r:String(r),a:a?String(a):''}));const t0=Date.now(),s=E.simulate(E.importText(t),T2);const ms=Date.now()-t0;assert.strictEqual(s.msgs.map(m=>'N'+m.i+' '+m.m).join('\n'),'');assert.ok(s.moves.length>600,String(s.moves.length));assert.ok(ms<2000,ms+' ms')}],
]};
