'use strict';
/* Strata dát v prehliadači – doplnok ku K3–K5: import, obnova na novom telefóne, zmazanie, rozpísaný text, stiahnutie zálohy */
const {assert}=require('./helpers');const load=require('./ui-load');const J=x=>JSON.parse(JSON.stringify(x));
const PG=(n,x)=>['BEGIN PGM '+n+' MM','L X+'+x,'END PGM '+n+' MM'];
const btn=(id,ds)=>({id:id||'',dataset:ds||{},style:{},querySelector:()=>({style:{}})});
const click=(u,b)=>u.ev('(e=>sheetCb(e))')({target:Object.assign(b,{closest:()=>b,matches:()=>false})});
const names=u=>J(u.ev('Object.values(st.progs).filter(p=>!p.deleted).map(p=>p.name)'));
module.exports=({E,ROOT})=>[
  ['import neúplného súboru (bez END PGM) s už použitým názvom neprepíše posledný blok',()=>{const u=load(ROOT);
    u.ev('importFile')('A.H','0 BEGIN PGM A MM\n1 L X+1\n2 END PGM A MM');u.ev('importFile')('A.H','0 BEGIN PGM A MM\n1 L X+5\n2 L Z+100 R0 FMAX');
    const p=J(u.ev('cur()'));assert.strictEqual(p.name,'A_2');assert.deepStrictEqual(p.blocks,['BEGIN PGM A_2 MM','L X+5','L Z+100 R0 FMAX'])}],
  ['import úplného súboru s použitým názvom: kópia A_2, pôvodný ostane',()=>{const u=load(ROOT);
    u.ev('importFile')('A.H',PG('A',1).join('\n'));u.ev('importFile')('A.H',PG('A',2).join('\n'));assert.deepStrictEqual(J(u.ev('cur()').blocks),PG('A_2',2));assert.ok(names(u).includes('A'))}],
  ['import tabuľky bodov s rovnakým názvom sa opýta; Zrušiť ponechá pôvodnú',()=>{const u=load(ROOT);const T=x=>'BEGIN D.PNT MM\nNR   X         Y         Z         FADE CLAMP\n0    +'+x+'       +0        +0\n[END]';
    u.ev('importFile')('D.PNT',T(1));let asked=0;u.ctx.confirm=()=>{asked++;return false};u.ev('importFile')('D.PNT',T(1));assert.strictEqual(asked,0,'rovnaká tabuľka sa nemá pýtať');
    u.ev('importFile')('D.PNT',T(9));assert.strictEqual(asked,1);assert.strictEqual(u.ev('st.pnts.D.rows[0].x'),'+1');
    u.ctx.confirm=()=>true;u.ev('importFile')('D.PNT',T(9));assert.strictEqual(u.ev('st.pnts.D.rows[0].x'),'+9')}],
  ['obnova na novom telefóne: predvolený nástroj sa nahradí nástrojom zo zálohy',()=>{const DEF=[{t:'1',name:'FREZA D12',r:'6',l:'75'},{t:'2',name:'FREZA D8',r:'4',l:'75'}];
    const st={progs:{},tools:J(DEF),pnts:{}};const d={progs:[],tools:[{t:'1',name:'MOJA',r:'8',l:'90'},{t:'2',name:'FREZA D8',r:'4',l:'75'}],pnts:{}};
    const r=J(E.mergeBackup(st,d,DEF));assert.strictEqual(st.tools[0].r,'8');assert.strictEqual(r.toolsAdded,1);assert.strictEqual(r.toolConflicts,0)}],
  ['obnova: nástroj, ktorý používateľ zmenil, ostane',()=>{const DEF=[{t:'1',name:'FREZA D12',r:'6',l:'75'}];const st={progs:{},tools:[{t:'1',name:'FREZA D12',r:'5.98',l:'75'}],pnts:{}};
    const r=J(E.mergeBackup(st,{progs:[],tools:[{t:'1',name:'MOJA',r:'8',l:'90'}]},DEF));assert.strictEqual(st.tools[0].r,'5.98');assert.strictEqual(r.toolConflicts,1)}],
  ['celý kolobeh v appke: záloha → prázdny telefón → obnova vráti programy aj nástroje',()=>{const a=load(ROOT);a.ev('importFile')('A.H',PG('A',1).join('\n'));a.ev("st.tools[0].r='7.5'");
    const txt=a.ev("makeBackup(st,'t')");const b=load(ROOT);b.ev('importFile')('TNC640_zaloha.json',txt);assert.ok(names(b).includes('A'));assert.strictEqual(b.ev('st.tools[0].r'),'7.5')}],
  ['zmazaný program sa dá vrátiť a vydrží aj zlúčenie s inou kartou',()=>{const u=load(ROOT);u.ev('importFile')('A.H',PG('A',1).join('\n'));const id=u.ev('st.cur');u.ev('openProgs()');
    const b=btn('',{delp:id});click(u,b);assert.ok(names(u).includes('A'),'prvé ťuknutie nesmie mazať');click(u,b);assert.ok(!names(u).includes('A'));
    const disk=J(u.ev('st'));assert.ok(/pUndel/.test(u.el('shB').innerHTML),'chýba Vrátiť');click(u,btn('pUndel'));assert.ok(names(u).includes('A'));assert.deepStrictEqual(J(u.ev('st.progs')[id].blocks),PG('A',1));
    const m=E.mergeStates(J(u.ev('st')),disk,new Set([id]));assert.ok(m.state.progs[id],'zlúčenie program znova zmazalo')}],
  ['potvrdenie mazania druhým ťuknutím platí len chvíľu',()=>{const u=load(ROOT);const T=[];u.ctx.setTimeout=(f,ms)=>{T.push([f,ms]);return T.length};u.ev('importFile')('A.H',PG('A',1).join('\n'));const id=u.ev('st.cur');u.ev('openProgs()');T.length=0;
    const b=btn('',{delp:id});click(u,b);const t=T.find(x=>x[1]>=2000&&x[1]<=5000&&/sure/.test(String(x[0])));assert.ok(t,'potvrdenie nemá časový limit');t[0]();click(u,b);assert.ok(names(u).includes('A'),'po uplynutí limitu sa maže jedným ťuknutím')}],
  ['text rozpísaný v režime Text sa uloží pri odchode z appky',()=>{const u=load(ROOT);u.ev('importFile')('A.H',PG('A',1).join('\n'));u.ev("setMode('txt')");u.el('txt').value='0 BEGIN PGM A MM\n1 L X+77\n2 END PGM A MM';
    u.ev('txtSync()');assert.deepStrictEqual(J(u.ev('cur().blocks')),PG('A',77));assert.ok(/pagehide',leaveSave/.test(u.src)&&/visibilitychange[^\n]*leaveSave/.test(u.src)&&/function leaveSave\(\)\{if\(txtT\)txtSync\(\)/.test(u.src))}],
  ['stiahnutý súbor sa neuvoľní skôr, ako ho iPhone stihne uložiť (≥ 60 s)',()=>{const u=load(ROOT);const T=[];u.ctx.setTimeout=(f,ms)=>{T.push([String(f),ms]);return 1};u.ev("saveFile('A.H','x')");const t=T.find(x=>/revoke/.test(x[0]));assert.ok(t&&t[1]>=60000,'uvoľnenie po '+(t&&t[1])+' ms')}],
  ['náhradné okno s textom kopíruje zobrazený text (zálohu), nie program',()=>{const u=load(ROOT);let c=null;u.ctx.navigator.clipboard={writeText:t=>{c=t;return Promise.resolve()}};u.ev("showText('ZALOHA','z.json')");click(u,btn('cpy'));assert.strictEqual(c,'ZALOHA')}],
];
