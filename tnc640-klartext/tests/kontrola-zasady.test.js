'use strict';
/* Zásady z CLAUDE.md – rozhodnutia programátora sa nehlásia (na skutočnom programe Deska,zebra) */
const fs=require('fs'),path=require('path');
const {assert}=require('./helpers');
module.exports=({E,ROOT})=>{
  const b=()=>E.importText(fs.readFileSync(path.join(ROOT,'tests','golden','Deska_zebra.H'),'latin1'));
  const r=()=>E.simulate(b(),[{t:'15',r:'15',l:'80'},{t:'3',r:'3',l:'60'}]);
  return [
    ['rovnaký nástroj T15 na hrubovanie aj dokončovanie sa nehlási',()=>{
      const m=r().msgs.filter(x=>[5,31].includes(x.i)||/rovnak|ten ist|opakovan/i.test(x.m));assert.deepStrictEqual([...m.map(x=>x.i+': '+x.m)],[])}],
    ['SL hrubovanie s prídavkom bez dokončovania (T3) nie je chyba ani upozornenie',()=>{
      const m=r().msgs.filter(x=>/prídav|dokonč|načisto/i.test(x.m)||(x.i>=50&&x.i<=65));assert.deepStrictEqual([...m.map(x=>x.i+': '+x.m)],[])}],
    ['Deska,zebra: 0 chýb, odjazd pred M91 je upozornenie',()=>{
      const x=r();assert.strictEqual(x.msgs.filter(m=>m.l==='e').length,0);assert.ok(x.msgs.some(m=>m.l==='w'&&m.i===74))}],
  ];
};
