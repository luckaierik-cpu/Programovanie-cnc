'use strict';
/* K2: export TOOL.T je vypnutý – formát sa nedá overiť bez skutočnej TOOL.T zo stroja a prepísanie tabuľky na stroji hrozí kolíziou.
   Import (parseToolTable) ostáva. Pred zapnutím exportu treba overiť načítanie a zápis na skutočnej TOOL.T. */
const fs=require('fs'),path=require('path');const {assert}=require('./helpers');const load=require('./ui-load');
const T='BEGIN TOOL.T MM\r\nT       NAME                             L           R           R2          DL       DR       DR2      T-ANGLE\r\n'+
  '1       FREZA_D12                        +75.25      +6          +0          +0       +0       +0       +0\r\n2       GULOVA_D10                                   +5          +5          +0       +0.1     +0       +0\r\n[END]\r\n';
module.exports=({E,ROOT})=>[
  ['tabuľka nástrojov neponúka stiahnutie TOOL.T',()=>{const u=load(ROOT);u.ev('openTools()');const h=u.el('shB').innerHTML+u.el('shF').innerHTML;
    assert.ok(/Importovať súbor/.test(h),'okno tabuľky nástrojov sa neotvorilo');assert.ok(!/Stiahnuť TOOL\.T/.test(h),'tlačidlo exportu je stále v okne')}],
  ['v kóde appky nie je zápis TOOL.T',()=>{for(const f of['src/engine.js','src/ui.js','index.html']){const s=fs.readFileSync(path.join(ROOT,f),'utf8');
    assert.ok(!/BEGIN TOOL\.T '/.test(s),f+': zapisuje hlavičku TOOL.T');assert.ok(!/saveFile\('TOOL\.T'/.test(s),f+': ukladá súbor TOOL.T')}
    assert.strictEqual(E.exportToolT,undefined)}],
  ['pomoc neodkazuje na zrušený export',()=>{const u=load(ROOT);u.ev('openHelp()');assert.ok(!/„Stiahnuť TOOL\.T“/.test(u.el('shB').innerHTML))}],
  ['import TOOL.T funguje ďalej, prázdna dĺžka ostane prázdna (nie 0)',()=>{const r=E.parseToolTable(T);assert.strictEqual(r.err,'');assert.strictEqual(r.tools.length,2);
    assert.strictEqual(r.tools[0].l,'75.25');assert.strictEqual(r.tools[0].r,'6');assert.strictEqual(r.tools[1].l,'');assert.strictEqual(r.tools[1].r2,'5');assert.strictEqual(r.tools[1].dr,'0.1')}],
];
