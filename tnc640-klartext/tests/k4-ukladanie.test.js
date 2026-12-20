'use strict';
/* K4: zlyhanie zápisu do localStorage nesmie byť tiché; poškodené dáta sa pred prepísaním zálohujú */
const {assert}=require('./helpers');
function mem(opt){const d={};opt=opt||{};return{d,getItem:k=>k in d?d[k]:null,
  setItem:(k,v)=>{if(opt.fail){const e=new Error(opt.fail==='quota'?'The quota has been exceeded.':'The operation is insecure.');e.name=opt.fail==='quota'?'QuotaExceededError':'SecurityError';if(opt.fail==='quota')e.code=22;throw e}d[k]=String(v)},
  removeItem:k=>{delete d[k]},key:i=>Object.keys(d)[i],get length(){return Object.keys(d).length}}}
module.exports=({E})=>[
  ['saveState existuje',()=>assert.strictEqual(typeof E.saveState,'function','chýba src/store.js / saveState')],
  ['plné úložisko → ok:false, err:quota',()=>{const r=E.saveState(mem({fail:'quota'}),'k',{a:1});assert.strictEqual(r.ok,false);assert.strictEqual(r.err,'quota')}],
  ['zakázané úložisko (súkromný režim) → ok:false, err:unavailable',()=>{const r=E.saveState(mem({fail:'sec'}),'k',{a:1});assert.strictEqual(r.ok,false);assert.strictEqual(r.err,'unavailable')}],
  ['bez úložiska → ok:false',()=>{const r=E.saveState(null,'k',{a:1});assert.strictEqual(r.ok,false)}],
  ['úspešné uloženie',()=>{const m=mem();const r=E.saveState(m,'k',{a:1});assert.strictEqual(r.ok,true);assert.strictEqual(m.d.k,'{"a":1}');assert.ok(r.bytes>0)}],
  ['loadState: poškodené dáta sa zálohujú pod iný kľúč',()=>{const m=mem();m.d.k='{"progs":{"p1":';const r=E.loadState(m,'k');
    assert.strictEqual(r.state,null);assert.strictEqual(r.corrupt,true);const bk=Object.keys(m.d).filter(x=>x.startsWith('k:poskodene:'));assert.strictEqual(bk.length,1);assert.strictEqual(m.d[bk[0]],'{"progs":{"p1":')}],
  ['loadState: chýbajúce dáta = prázdny stav bez chyby',()=>{const r=E.loadState(mem(),'k');assert.strictEqual(r.state,null);assert.strictEqual(r.corrupt,false)}],
  ['loadState: platné dáta',()=>{const m=mem();m.d.k='{"progs":{"p1":{"id":"p1"}}}';const r=E.loadState(m,'k');assert.strictEqual(r.state.progs.p1.id,'p1')}],
];
