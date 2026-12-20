'use strict';
/* K5: dve karty nad tým istým localStorage nesmú prepísať navzájom svoje programy */
const {assert}=require('./helpers');
const J=x=>JSON.parse(JSON.stringify(x));
function mem(){const d={};return{d,getItem:k=>k in d?d[k]:null,setItem:(k,v)=>{d[k]=String(v)},removeItem:k=>{delete d[k]}}}
const P=(id,name,upd,extra)=>Object.assign({id,name,unit:'MM',blocks:['BEGIN PGM '+name+' MM','END PGM '+name+' MM'],updated:upd},extra||{});
/* karta = vlastná kópia stavu v pamäti + množina programov, ktoré videla */
function tab(storage){const r=JSON.parse(storage.getItem('k')||'{"progs":{},"tools":[],"pnts":{}}');return{st:r,known:new Set(Object.keys(r.progs))}}
module.exports=({E})=>[
  ['saveMerged existuje',()=>assert.strictEqual(typeof E.saveMerged,'function','chýba saveMerged')],
  ['reprodukcia: obyčajný zápis celého stavu stratí program z druhej karty',()=>{const m=mem();E.saveState(m,'k',{progs:{a:P('a','A',1)},tools:[],pnts:{}});
    const A=tab(m),B=tab(m);A.st.progs.b=P('b','B',2);E.saveState(m,'k',A.st);B.st.progs.a.updated=3;E.saveState(m,'k',B.st);
    assert.ok(!JSON.parse(m.d.k).progs.b,'očakávaná strata (popis pôvodnej chyby)')}],
  ['nový program z inej karty ostane',()=>{const m=mem();E.saveState(m,'k',{progs:{a:P('a','A',1)},tools:[],pnts:{}});
    const A=tab(m),B=tab(m);A.st.progs.b=P('b','B',2);A.known.add('b');E.saveMerged(m,'k',A.st,A.known);
    B.st.progs.a.updated=3;B.st.progs.a.blocks.push('L X+1');const r=E.saveMerged(m,'k',B.st,B.known);
    const d=JSON.parse(m.d.k);assert.ok(d.progs.b,'program B zmizol');assert.strictEqual(d.progs.a.blocks.length,3);assert.ok(r.state.progs.b,'karta B nevidí program B');assert.strictEqual(r.changed,true)}],
  ['rovnaký program upravený v oboch – vyhrá novšia úprava',()=>{const m=mem();E.saveState(m,'k',{progs:{a:P('a','A',1)},tools:[],pnts:{}});
    const A=tab(m),B=tab(m);A.st.progs.a.updated=5;A.st.progs.a.blocks=['A5'];E.saveMerged(m,'k',A.st,A.known);B.st.progs.a.updated=4;B.st.progs.a.blocks=['B4'];E.saveMerged(m,'k',B.st,B.known);
    assert.deepStrictEqual(JSON.parse(m.d.k).progs.a.blocks,['A5'])}],
  ['program zmazaný v tejto karte sa z disku neobnoví',()=>{const m=mem();E.saveState(m,'k',{progs:{a:P('a','A',1),b:P('b','B',1)},tools:[],pnts:{}});
    const A=tab(m);delete A.st.progs.b;A.st.tomb={b:Date.now()};E.saveMerged(m,'k',A.st,A.known);assert.ok(!JSON.parse(m.d.k).progs.b)}],
  ['program zmazaný v inej karte zmizne aj tu',()=>{const m=mem();E.saveState(m,'k',{progs:{a:P('a','A',1),b:P('b','B',1)},tools:[],pnts:{}});
    const A=tab(m),B=tab(m);delete A.st.progs.b;A.st.tomb={b:Date.now()};E.saveMerged(m,'k',A.st,A.known);
    B.st.progs.a.updated=20;const r=E.saveMerged(m,'k',B.st,B.known);assert.ok(!JSON.parse(m.d.k).progs.b,'zmazaný program sa vrátil');assert.ok(!r.state.progs.b)}],
  ['úprava po zmazaní v inej karte program zachová',()=>{const m=mem();E.saveState(m,'k',{progs:{a:P('a','A',1),b:P('b','B',1)},tools:[],pnts:{}});
    const A=tab(m),B=tab(m);delete A.st.progs.b;A.st.tomb={b:Date.now()-5000};E.saveMerged(m,'k',A.st,A.known);B.st.progs.b.updated=Date.now();E.saveMerged(m,'k',B.st,B.known);assert.ok(JSON.parse(m.d.k).progs.b)}],
  ['novšia tabuľka nástrojov z inej karty sa prevezme',()=>{const m=mem();E.saveState(m,'k',{progs:{},tools:[{t:'1',r:'5'}],toolsUpd:1,pnts:{}});
    const A=tab(m),B=tab(m);A.st.tools=[{t:'1',r:'6'}];A.st.toolsUpd=5;E.saveMerged(m,'k',A.st,A.known);B.st.progs.x=P('x','X',6);B.known.add('x');const r=E.saveMerged(m,'k',B.st,B.known);
    const d=JSON.parse(m.d.k);assert.strictEqual(d.tools[0].r,'6');assert.ok(d.progs.x);assert.strictEqual(r.state.tools[0].r,'6')}],
  ['mergeStates bez zápisu (udalosť storage)',()=>{const mine={progs:{a:P('a','A',1)},tools:[],pnts:{}},disk={progs:{a:P('a','A',1),n:P('n','N',2)},tools:[],pnts:{}};
    const r=E.mergeStates(mine,disk,new Set(['a']));assert.ok(r.state.progs.n);assert.strictEqual(r.changed,true)}],
];
