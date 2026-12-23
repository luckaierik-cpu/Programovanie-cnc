'use strict';
/* HLAVNÝ AKCEPTAČNÝ TEST: BOGIE_PODEST23 napísaný celý od nuly len dotykom (384 px) musí dať súbor do bajtu rovnaký ako vzor.
   Čísla a voľby = ťuknutia; poznámky a názov = klávesnica telefónu (insertText). Popisy parametrov cyklov 251 a 252 a názov cyklu 14 má vzor vo vlastnom znení,
   preto sa opravujú tlačidlom Text; označenie slova prstom tu nahrádza setSelectionRange. */
const fs=require('fs'),path=require('path');
module.exports=[
  ['BOGIE_PODEST23 od nuly dotykom: rovnaký súbor ako vzor, 0 nálezov v Kontrole',['p384'],async({p,h,ROOT})=>{p.setDefaultTimeout(8000);const SRC=fs.readFileSync(path.join(ROOT,'programy','BOGIE_PODEST23.H'));const st={};let chars=0,t0=0;const part=n=>{st[n]=h.taps-t0;t0=h.taps};
    const type=async s=>{chars+=s.length;await p.keyboard.insertText(s)};const num=async s=>{for(const c of String(s))await h.tap(`#np [data-n="${c==='-'?'pm':c}"]`)};
    const field=async(id,v)=>{const f=p.locator('#'+id);if(await f.inputValue()===String(v))return;if(!await f.evaluate(e=>e===document.activeElement))await h.tap(f);await num(v)};
    const ok=()=>h.tap('#fOk');const seg=async(k,v)=>{const b=p.locator(`[data-seg="${k}"][data-v="${v}"]`);if(await b.getAttribute('aria-pressed')!=='true')await h.tap(b)};
    const grp=async g=>{if(!await p.locator('#grp button[aria-selected=true]',{hasText:new RegExp('^'+g+'$')}).count())await h.grp(g)};
    /* dráha zapísaná ako vo vzore, napr. 'L X+545 Y-290 R0 FMAX M3'; more = ostať vo formulári */
    const fill=async s=>{const w=s.split(' '),kw=w.shift();const R=w.find(x=>/^R[0LR]$/.test(x))||'';if(await p.locator('[data-seg=R]').count())await seg('R',R);for(const x of w){let m;if((m=/^([XYZ])([+-][\d.]+)$/.exec(x)))await field('f_'+m[1],m[2].replace('+',''));else if(x==='FMAX')await h.tap('[data-fm]');else if((m=/^F(\d+)$/.exec(x)))await field('f_F',m[1]);else if((m=/^M(\d+)$/.exec(x)))await h.tap(`[data-mq="${m[1]}"]`);else if((m=/^DR([+-])$/.exec(x)))await seg('DR',m[1])}};
    const path1=async(...L)=>{for(const s of L){await grp('Dráhy');await h.key(s.split(' ')[0]);await fill(s);await ok()}};
    const cmt=async(...L)=>{await grp('Program');await h.key('cmt');await type(L.join('\n'));await ok()};
    const cyc=async(g,nr,V,o)=>{await grp(g);await h.key('cyc'+nr);if(o)await h.tap(`[data-cyf="${o}"]`);for(const q in V)await field('f_Q'+q,V[q]);await ok()};
    const tool=async(t,S)=>{await grp('Nástroj');await h.key('tcall');await h.tap(p.locator('[data-tool="'+t+'"]'));await field('f_S',S);await ok()};
    const mBlk=async m=>{await grp('Nástroj');await h.key('mfn');await h.tap(`[data-mq="${m}"]`);await ok()};
    const call=async()=>{await grp('SL kontúry');await h.key('ccall');await ok()};
    const pos=async L=>{await grp('Vŕtanie');await h.key('pos');let i=0;for(const [x,y] of L){await field('pt_'+i+'_0',x);await field('pt_'+i+'_1',y);i++}await ok()};
    const go=async n=>{await h.tap('#navBtn');await h.tap('#nvN');await num(n);await h.tap('#nvGo')};
    const mark=async(a,b)=>{await go(a);await h.tap('#bSel');await go(b)};
    const bulk=async(w,f,op,to)=>{await h.tap('#bChg');await h.tap(`[data-bw="${w}"]`);if(f)await h.tap(`[data-bf="${f}"]`);if(op==='neg')await h.tap('[data-bo=neg]');else{await h.tap('#blV');await num(to)}await h.tap('#blOk')};
    const words=async(i,R)=>{await go(i);await h.tap('#bEdit');await h.tap('#shTx');for(const [a,b] of R){await p.evaluate(a=>{const e=document.getElementById('f_RAW'),i=e.value.indexOf(a);if(i<0)throw new Error('chýba '+a);e.focus();e.setSelectionRange(i,i+a.length)},a);await type(b)}await ok()};
    const at=async n=>{const B=(await h.blocks()).length-2;h.assert.strictEqual(B,n,'počet blokov po kroku')};
    /* 0–10 hlavička */
    await h.tap('#pgmBtn');await h.tap('#pNew');await h.tap('#nName');await type('bogie_podest23');await h.tap('[data-nz=min]');for(const [id,v] of [['nAX',-575],['nAY',-525],['nAZ',-43],['nBX',575],['nBY',5],['nBZ',2]])await field(id,v);await h.audit('nový program MIN/MAX');await h.tap('#nOk');
    const C=[...SRC.toString('latin1').matchAll(/^(\d+) ; (.*?)\r?$/gm)].reduce((o,m)=>(o[m[1]]=m[2],o),{});
    await cmt(...[3,4,5,6,7,8,9,10].map(i=>C[i]));part('hlavička');
    /* 11–27 kapsy a SL */
    await tool(22,1900);await path1('L Z+150 R0 FMAX M3 M8');await cmt(C[13]);await cyc('Kapsy a čapy',251,{218:180,219:238,220:20,368:'0.2',201:-2,202:2,200:3,203:2,366:0,385:400});await pos([[0,'-372.5']]);
    await cmt(C[16]);await cyc('Kapsy a čapy',252,{223:135,368:'0.2',207:450,201:-37,202:6,366:0,385:250});await pos([[0,-78]]);await at(18);part('kapsy');
    const W=[['FEED RATE MILLING','FEED RATE FOR MILLING'],['CLIMB OR UP-CUT','DIRECTION OF MILLING'],['FEED RATE FOR PLNGNG','FEED RATE FOR PLUNGING'],[';PLUNGE ',';PLUNGING STRATEGY '],['FINISHING FEED RATE','FEED RATE FOR FINISHING']].map(([a,b])=>a===';PLUNGE '?[';PLUNGE',';PLUNGING STRATEGY']:[a,b]);
    await words(14,[['2ND SIDE LENGTH','SECOND SIDE LENGTH'],...W]);await words(17,W);part('popisy parametrov (Text)');
    await mark(17,18);await h.tap('#bDup');await h.tap('#bPaste');await h.tap('#bEnd');await go(19);await h.tap('#bEdit');await field('f_Q223',126);await field('f_Q201',-46);await ok();await go(20);await cmt(C[21],C[22]);
    await grp('SL kontúry');await h.key('cyc14');await h.tap('#f_L');await num('1');await h.tap('#npSlot');await num('2');await ok();await cyc('SL kontúry',20,{1:-46,3:'0.4',5:2,6:3});await cyc('SL kontúry',22,{10:10,12:600});await words(23,[['CONTOUR','CONTOUR GEOMETRY']]);await go(26);await call();await cmt(C[28]);await at(28);part('SL cykly');
    /* 29–113 prstence: jeden zadaný, ostatných 11 kópiou a hromadnou zmenou */
    await path1('L Z+10 R0 FMAX','L X+545 Y-290 R0 FMAX','L Z+5 FMAX','L Z+1 F150','CC X+400 Y-290','C X+255 Y-290 DR+ F300','C X+545 Y-290 DR+ F300');await mark(29,35);await h.tap('#bDup');for(const [a,b] of [[558,242],[561,239]]){await h.tap('#bPaste');await bulk('X','+545','set',a);await bulk('X','+255','set',b)}
    await mark(29,49);await h.tap('#bDup');await h.tap('#bPaste');await bulk('X',null,'neg');await mark(29,70);await h.tap('#bDup');await h.tap('#bPaste');await bulk('Z','+1','set',0);await path1('L Z+10 R0 FMAX');await at(113);part('12 prstencov');
    /* 114–132 */
    await cmt(C[114]);await cyc('SL kontúry',24,{10:23,11:100,12:250});await call();await path1('L Z+150 R0 FMAX');await mBlk(9);await tool(9,800);await path1('L Z+150 R0 FMAX M3 M8');await cmt(C[121]);await cyc('Vŕtanie',200,{200:3,206:100,201:-5,203:2});part('dokončenie, centrovanie');
    const X=['448.825','-139.733','242','-290','448.825','-440.267','50','-463.5','-50','-463.5','-50','-293.5','50','-293.5','-242','-290','-448.825','-139.733','-448.825','-440.267'];await pos(X.reduce((a,v,i)=>(i%2?a[a.length-1].push(v):a.push([v]),a),[]));await at(132);part('10 polôh');
    /* vŕtanie: celá skupina kópiou, zmení sa nástroj, poznámka a cyklus */
    await mark(118,132);await h.tap('#bDup');await h.tap('#bPaste');await h.tap('#bEnd');await go(134);await h.tap('#bEdit');await h.tap('[data-tool="10"]');await field('f_S',450);await ok();await go(136);await h.tap('#bEdit');await h.tap('#f_C');await p.evaluate(()=>document.getElementById('f_C').select());await type(C[136]);await ok();await go(137);await h.tap('#bEdit');for(const [q,v] of [[201,-51],[206,80],[202,8]])await field('f_Q'+q,v);await ok();await go(147);await at(147);part('vŕtanie (kópia skupiny)');
    /* 148–180 skosenie; polohy znova */
    await mBlk(9);await tool(13,800);await path1('L Z+150 R0 FMAX M3 M8');await cmt(C[151]);await path1('L X+587 Y-177.5 R0 FMAX','L Z+5 FMAX','L Z-6 F100','L X+469.0489 F250','CC X+400 Y-290','C X+469.0489 Y-402.5 DR+ F250','L X+587 F250','L Z+10 FMAX','L X-587 Y-382 R0 FMAX','L Z+5 FMAX','L Z-6 F100','L X-494.6573 F250','CC X-400 Y-290','C X-469.0489 Y-177.5 DR+ F250','L X-587 F250','L Z+10 FMAX');part('skosenie hrán');
    await cmt(C[168]);await cyc('Vŕtanie',200,{201:-13,206:100,202:13},122);await grp('Vŕtanie');await h.key('posre');await h.tap('[data-pc="0"]');await at(179);await mBlk(9);await tool(12,160);await path1('L Z+150 R0 FMAX M3 M8');await cmt(C[183]);await cyc('Závity',207,{201:-47,204:10,239:'2.5'});await h.key('posre');await h.tap('[data-pc="0"]');await path1('L Z+200 R0 FMAX M5 M9 M30');await at(195);part('skosenie dier a závit');
    /* 196–213 kontúry */
    const lbl=async()=>{await grp('Program');await h.key('lbl');await ok()},end=async()=>{await grp('Program');await h.key('lbl');await h.tap('#f_L');await h.tap('#np [data-n="0"]');await ok()};
    await cmt(C[196]);await lbl();await path1('L X+600 Y-174.5 RL','L X+469.891 Y-174.5','CC X+400 Y-290','C X+469.891 Y-405.5 DR+','L X+600 Y-405.5','L X+600 Y-174.5');await end();await cmt(C[205]);await lbl();await path1('L X-600 Y-385 RL','L X-495.9166 Y-385','CC X-400 Y-290','C X-469.891 Y-174.5 DR+','L X-600 Y-174.5','L X-600 Y-385');await end();await at(213);part('kontúry');
    const B=await h.blocks();const W2=SRC.toString('latin1').split(/\r?\n/);
    const [d]=await Promise.all([p.waitForEvent('download'),(async()=>{await h.tap('#menuBtn');await h.tap('[data-m=export]')})()]);const out=fs.readFileSync(await d.path());if(!out.equals(SRC)){const o=out.toString('latin1').split(/\r?\n/);const i=o.findIndex((l,k)=>l!==W2[k]);h.assert.strictEqual(o.slice(i-1,i+3).join('\n'),W2.slice(i-1,i+3).join('\n'),'riadok '+i)}
    h.assert.strictEqual(B.length,215);await h.tab('chk');h.assert.strictEqual(await p.locator('#msgs li button').count(),0);await h.tab('sim');await p.waitForFunction(()=>!document.getElementById('gl').hidden);
    if(process.env.POCET)console.log('       ťuknutí spolu '+h.taps+', znakov na klávesnici telefónu '+chars+' | '+Object.entries(st).map(([k,v])=>k+' '+v).join(' | '))}],
];
