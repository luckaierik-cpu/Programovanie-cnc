'use strict';
/* D2, D3, D4, V3 – kontrola podľa príručiek TNC 640 34059x-17 (cykly 1303406-22, Klartext 892903-2B) */
const {assert,sim,cyc200,msgs}=require('./helpers');
const GO='\nL X+20 Y+20 R0 FMAX M99';const drop=(c,...qs)=>{const l=c.split('\n').filter(x=>!qs.some(q=>x.startsWith('Q'+q+'=')));l[l.length-1]=l[l.length-1].replace(/ ~$/,'');return l.join('\n')};
/* celý cyklus z predvolených hodnôt, so zmenami */
const full=(E,n,o,skip)=>{const q=E.CY[n].q.filter(k=>!(skip||[]).includes(k));return'CYCL DEF '+n+' '+E.CY[n].n+' ~\n'+q.map((k,i)=>'Q'+k+'='+(o&&o[k]!==undefined?o[k]:k==='S500'?'"A"':E.sgn(+E.qDef(n,k)||0))+(i<q.length-1?' ~':'')).join('\n')};
const NEW={24:[438],25:[18,446,447,448],200:[395],203:[395],205:[208,395,373],208:[370],225:[367,574,202],233:[367],240:[342,253],241:[435,401,202,212,205],251:[439],252:[439],253:[439],254:[439],256:[437,215,369,338,385],257:[376,215,369,338,385],262:[512],263:[512],264:[512],267:[512],275:[439]};
module.exports=({E})=>[
  ['D2: chýbajú základné parametre (Q203, Q204, Q211) = chyba, nie „novšia verzia“',()=>{const r=sim(E,drop(cyc200(),203,204,211,395)+GO);
    const e=msgs(r,/Chýbajú/,'e');assert.strictEqual(e.length,1);for(const q of['Q203','Q204','Q211'])assert.ok(e[0].m.includes(q),q);assert.ok(!e[0].m.includes('Q395'));assert.strictEqual(msgs(r,/Q395/,'w').length,1)}],
  ['D2: chýba len Q395 (pridaný od 34059x-04) = upozornenie',()=>{const r=sim(E,drop(cyc200(),395)+GO);assert.strictEqual(msgs(r,/Chýbajú/,'w').length,1);assert.strictEqual(r.msgs.filter(m=>m.l==='e').length,0)}],
  ['D2: zoznam neskôr pridaných parametrov zodpovedá príručkám 34059x-01 až -17 a stoja na konci cyklu',()=>{assert.deepStrictEqual(JSON.parse(JSON.stringify(E.QNEW)),NEW);
    for(const n in NEW)assert.deepStrictEqual([...E.CY[n].q].slice(-NEW[n].length).map(Number),NEW[n],'cyklus '+n)}],
  ['D2: každý cyklus bez posledného pôvodného parametra = chyba',()=>{for(const n in E.CY){if(E.CY[n].g==='probe')continue;const nw=NEW[n]||[];const base=E.CY[n].q.filter(q=>!nw.includes(q));const last=base[base.length-1];
    const r=sim(E,full(E,n,{},nw.concat(last)));assert.ok(r.msgs.some(m=>m.l==='e'&&/Chýba/.test(m.m)&&m.m.includes('Q'+last)),'cyklus '+n+' bez Q'+last)}}],
  ['D3: kladná hĺbka Q201 = chyba pri všetkých cykloch, kde príručka varuje pred kolíziou',()=>{for(const n of[200,201,202,203,205,206,207,208,209,241,251,252,253,254,256,257,258,262,263,264,265,267]){const r=sim(E,full(E,n,{201:'+10'})+GO);assert.ok(msgs(r,/Q201 je kladná/,'e').length===1,'cyklus '+n+': '+r.msgs.map(m=>m.l+m.m).join('|'))}}],
  ['D3: záporná aj nulová hĺbka bez hlásenia o znamienku',()=>{for(const z of['-10','+0'])assert.strictEqual(msgs(sim(E,cyc200({q201:z})+GO),/kladná/).length,0,z)}],
  ['D3: cyklus 240 – platí parameter vybraný v Q343',()=>{assert.strictEqual(msgs(sim(E,full(E,240,{343:'+0',201:'+2',344:'-9'})+GO),/Q201 je kladná/,'e').length,1);assert.strictEqual(msgs(sim(E,full(E,240,{343:'+1',201:'+2',344:'-9'})+GO),/kladn/).length,0);
    assert.strictEqual(msgs(sim(E,full(E,240,{343:'+1',201:'-2',344:'+9'})+GO),/Q344 je kladný/,'w').length,1)}],
  ['D4: hlboko pod dno polotovaru = jedno upozornenie s hodnotou',()=>{const r=sim(E,'L X+10 Y+10 R0 FMAX\nL Z+2 R0 FMAX\nL Z-60 F100\nL X+50\nL X+60 Y+60');const m=msgs(r,/pod dno/,'w');assert.strictEqual(m.length,1);assert.ok(/Z-60/.test(m[0].m)&&/20 mm/.test(m[0].m),m[0].m);assert.strictEqual(m[0].i,7)}],
  ['D4: bežné prerezanie dna (1 mm) a špička vrtáka bez hlásenia',()=>{assert.strictEqual(msgs(sim(E,'L X+10 Y+10 R0 FMAX\nL Z-41 F100'),/pod dno/).length,0);
    assert.strictEqual(msgs(sim(E,cyc200({q201:'-45'})+GO),/pod dno/).length,0,'D10: 2 mm + špička 3 mm');assert.strictEqual(msgs(sim(E,cyc200({q201:'-50'})+GO),/pod dno/,'w').length,1)}],
  ['D4: aj rýchloposuv vedľa polotovaru (stôl, zverák)',()=>assert.strictEqual(msgs(sim(E,'L X-50 Y-50 R0 FMAX\nL Z-80 R0 FMAX'),/pod dno/,'w').length,1)],
  ['V3: priama zmena RL → RR bez R0 = chyba (Klartext, Radius compensation)',()=>{const P='L X-10 Y-10 R0 FMAX\nL Z-5 R0 F500\nL X+0 Y+0 RL F200\nL Y+50\n';
    assert.strictEqual(msgs(sim(E,P+'L X+50 RR\nL X-20 R0'),/RL.*RR.*R0/,'e').length,1);assert.strictEqual(msgs(sim(E,P+'L X-20 R0\nL X+0 Y+0 RR\nL X-20 R0'),/RL.*RR/).length,0);
    assert.strictEqual(msgs(sim(E,P+'L Y+70 RL\nL X-20 R0'),/RL.*RR/).length,0)}],
];
