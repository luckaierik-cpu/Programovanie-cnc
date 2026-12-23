'use strict';
/* bod 3 a 4: ciele aspoň 44 px, nič orezané, na šírku vidno program aj klávesy, systémová klávesnica nič nezakryje */
const ALL=['p360','p384','p412','l360','l384','l412'],LAND=['l360','l384','l412'],PORT=['p360','p384','p412'];
module.exports=[
  ['hlavné obrazovky: 44 px, nič orezané, bez posúvania do strán',ALL,async({p,h})=>{await h.audit('Program');await h.tab('sim');await p.waitForTimeout(300);await h.audit('Simulácia');await h.tab('chk');await h.audit('Kontrola')}],
  ['okná: programy, nový, menu, nástroje, body, pomoc, vlastnosti',ALL,async({p,h})=>{
    const X=()=>h.tap('#shX');await h.tap('#pgmBtn');await h.audit('Programy');await h.tap('#pNew');await h.audit('Nový program');await X();
    await h.tap('#menuBtn');await h.audit('Menu');for(const m of['tools','pnts','props','help','net']){if(!await p.locator('#scrim.on').count())await h.tap('#menuBtn');await h.tap(`[data-m=${m}]`);if(m==='pnts'){await h.audit('Tabuľky bodov');await h.tap('#pnNew')}await h.audit('Menu → '+m);await X()}}],
  ['formuláre všetkých skupín: 44 px, nič orezané',['p360','l360','p384'],async({p,h})=>{const n=await p.locator('#grp button').count();
    for(let g=0;g<n;g++){await h.tap(`#grp [data-g="${g}"]`);await h.audit('skupina '+g);const ks=await p.locator('#kgrid button').evaluateAll(a=>a.map(b=>b.dataset.k));
      for(const k of ks.slice(0,6)){await h.tap(`#kgrid [data-k="${k}"]`);await h.audit('formulár '+k);await h.tap('#shX')}}}],
  ['na šírku je vidno aspoň 5 riadkov programu a klávesy',LAND,async({p,h})=>{const r=await p.evaluate(()=>({l:document.getElementById('list').getBoundingClientRect().height,k:document.getElementById('kgrid').getBoundingClientRect().height}));h.assert.ok(r.l>=160,'zoznam má len '+r.l+' px');h.assert.ok(r.k>=90,'klávesy majú len '+r.k+' px')}],
  ['na výšku je vidno aspoň 6 riadkov; po skrytí kláves aspoň dvakrát toľko priestoru',PORT,async({p,h})=>{const H=()=>p.evaluate(()=>document.getElementById('list').getBoundingClientRect().height);const a=await H();h.assert.ok(a>=185,'zoznam '+a);await h.tap('#kTog');const b=await H();h.assert.ok(b>a+150,a+' → '+b);await p.reload();await p.waitForSelector('#list .row');h.assert.ok(Math.abs(await H()-b)<3,'voľba sa nezapamätala')}],
  ['simulácia: plátno zaberá väčšinu obrazovky',ALL,async({p,h,size})=>{await h.tab('sim');const r=await p.evaluate(()=>{const b=document.getElementById('cv').getBoundingClientRect();return{w:b.width/innerWidth,h:b.height/innerHeight}});h.assert.ok(size[0]==='p'?r.h>.52:r.h>.8&&r.w>.6,JSON.stringify(r))}],
  ['systémová klávesnica (zmenšené okno): pole aj Vložiť ostanú viditeľné',['p360','p384','l384'],async({p,h,size,w})=>{
    h.assert.ok(/interactive-widget=resizes-content/.test(await p.locator('meta[name=viewport]').getAttribute('content')),'Chrome by klávesnicou prekryl spodok stránky');
    const vp=p.viewportSize();await h.grp('Program');await h.key('cmt');await h.tap('#f_C');await p.setViewportSize({width:w,height:size[0]==='l'?130:vp.height-290});await p.waitForTimeout(150);
    for(const s of['#f_C','#fOk']){const b=await p.locator(s).boundingBox();const H=p.viewportSize().height;h.assert.ok(b&&b.y>=0&&b.y+b.height<=H+1,s+' je mimo: '+JSON.stringify(b)+' pri výške '+H)}
    await p.keyboard.insertText('SKUSKA');await h.tap('#fOk');h.assert.ok((await h.blocks()).includes('; SKUSKA'))}],
  ['režim Text s klávesnicou: ostáva miesto na písanie',['p384','l384'],async({p,h,size,w})=>{await h.tap('#mTxt');await h.tap('#txt');await p.setViewportSize({width:w,height:size[0]==='l'?130:430});await p.waitForTimeout(150);const b=await p.locator('#txt').boundingBox();h.assert.ok(b.height>=100,'len '+b.height)}],
  ['tabuľka nástrojov: hodnoty sú vidno celé',['p360','p384'],async({p,h})=>{await h.tap('#menuBtn');await h.tap('[data-m=tools]');const cut=await p.evaluate(()=>[...document.querySelectorAll('#shB input')].filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>e.value));h.assert.deepStrictEqual(cut,[])}],
];
