'use strict';
/* Offline sa musí otvoriť posledná stiahnutá verzia appky, nie tá, ktorá sa uložila pri inštalácii */
const {assert}=require('./helpers');const path=require('path'),{execFileSync}=require('child_process');
let R;const run=()=>R||(R=JSON.parse(execFileSync(process.execPath,[path.join(__dirname,'sw-sim.js')],{encoding:'utf8'})));
module.exports=()=>[
  ['online príde nová verzia',()=>assert.strictEqual(run().online,'v2')],
  ['offline po aktualizácii sa otvorí nová verzia',()=>{const r=run();assert.deepStrictEqual([r.offline,r.offlineIndex,r.offlineQuery],['v2','v2','v2'])}],
  ['slabý signál: po čakaní nová uložená verzia',()=>assert.strictEqual(run().slaby,'v2')],
  ['otvorenie iného súboru neprepíše uloženú appku',()=>assert.strictEqual(run().poInomSubore,'v2')],
  ['telefón so starým skladom v2 prejde na novú verziu',()=>{const r=run();assert.strictEqual(r.poPrechode,'v2');assert.ok(!r.sklady.includes('tnc640-v2'),'starý sklad ostal: '+r.sklady)}],
  ['nezmazaný starý sklad nepodstrčí starú stránku',()=>assert.strictEqual(run().zvysok,'v2')]];
