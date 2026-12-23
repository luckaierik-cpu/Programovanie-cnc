#!/usr/bin/env node
/* Testy bez závislostí: node tests/run.js [filter]
   Načíta src/cycles.js + src/engine.js (ako v index.html) a spustí všetky tests/*.test.js */
'use strict';
const fs=require('fs'),path=require('path'),vm=require('vm');
const ROOT=path.join(__dirname,'..');
function loadEngine(){const code=['cycles.js','engine.js','store.js','edit.js'].filter(f=>fs.existsSync(path.join(ROOT,'src',f))).map(f=>fs.readFileSync(path.join(ROOT,'src',f),'utf8')).join('\n');
  const ctx={module:{exports:{}},console};vm.createContext(ctx);vm.runInContext(code,ctx,{filename:'engine'});return ctx.module.exports}
/* príklady z ui.js (EXAMPLES + doplnené EXAMPLES.X=...) a predvolené nástroje */
function loadExamples(){const src=fs.readFileSync(path.join(ROOT,'src','ui.js'),'utf8');
  const i0=src.indexOf('const EXAMPLES=');const i1=src.indexOf('`}};\n',i0)+3;const EX=vm.runInNewContext('('+src.slice(i0+15,i1)+')');
  const re=/^EXAMPLES\.(\w+)=(\{.*\});\s*$/gm;let m;while((m=re.exec(src)))EX[m[1]]=JSON.parse(m[2]);
  const arr=k=>{const a=src.indexOf('const '+k+'=')+k.length+7;return vm.runInNewContext(src.slice(a,src.indexOf(';',a)))};
  return{EX,SEED:arr('SEED_TOOLS'),SAMPLE:arr('SAMPLE_TOOLS')}}
const E=loadEngine();const ctx={E,ROOT,loadExamples};
const files=fs.readdirSync(__dirname).filter(f=>/\.test\.js$/.test(f)).sort();const flt=process.argv[2]||'';
let pass=0,fail=0;
for(const f of files){const tests=require(path.join(__dirname,f))(ctx);
  for(const [name,fn] of tests){const full=f.replace('.test.js','')+' › '+name;if(flt&&!full.includes(flt))continue;
    try{fn();pass++;console.log('  OK   '+full)}catch(e){fail++;console.log('  ZLE  '+full+'\n       '+String(e&&e.message||e).split('\n').join('\n       '))}}}
console.log(`\n${pass} OK, ${fail} ZLE`);process.exit(fail?1:0);
