'use strict';
/* D6, D8, tabuľka bodov a spoločná doména s inými aplikáciami */
const {assert}=require('./helpers');const fs=require('fs'),path=require('path');const load=require('./ui-load');const {execFileSync}=require('child_process');
module.exports=({ROOT})=>[
  ['D6: polia na písanie majú aspoň 16 px (iPhone inak priblíži stránku)',()=>{const h=fs.readFileSync(path.join(ROOT,'src','head.html'),'utf8');assert.ok(/textarea\.code\{[^}]*font-size:16px/.test(h));
    const ui=fs.readFileSync(path.join(ROOT,'src','ui.js'),'utf8');for(const m of ui.matchAll(/<(?:textarea|input)[^>]*font-size:(\d+)px/g))assert.ok(+m[1]>=16,m[0]);assert.ok(/id="pnName"[^>]*font-size:16px/.test(ui))}],
  ['D8: Pomoc vysvetľuje oddelené úložisko Safari a aplikácie na ploche',()=>{const u=load(ROOT);u.ev('openHelp()');const h=u.el('shB').innerHTML;assert.ok(/Kde sú programy/.test(h)&&/Safari/.test(h)&&/Záloha všetkého/.test(h))}],
  ['stiahnutie .PNT upozorní, že formát treba na stroji porovnať',()=>{const u=load(ROOT);u.ev("st.pnts={D:{name:'D',unit:'MM',rows:[{x:'+1',y:'+2',z:'+0'}]}};openPnts('D')");assert.ok(/porovnajte všetky body/.test(u.el('shB').innerHTML))}],
  ['service worker nemaže sklady iných aplikácií na tej istej adrese',()=>{const r=JSON.parse(execFileSync(process.execPath,[path.join(__dirname,'sw-sim.js')],{encoding:'utf8'}));assert.ok(r.sklady.includes('webcad-v1'),r.sklady.join())}],
];
