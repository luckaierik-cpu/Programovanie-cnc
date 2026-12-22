'use strict';
/* POISTKA FORMULÁROV: „otvoriť blok a uložiť bez zmeny“ nesmie zmeniť ani znak;
   zmena jedného poľa nesmie zahodiť nič iné (poznámku, M funkciu, neznáme údaje). */
const {assert}=require('./helpers');
module.exports=({E,ROOT,loadExamples})=>{
  let U=null;const ui=()=>U||(U=require('./ui-load')(ROOT));
  const load=b=>{const u=ui();u.ctx.__b=b;u.ev("(()=>{const p=newProg('T','MM',window.__b.slice());st.cur=p.id;sel=0;undoS=[]})()")};
  const now=()=>[...ui().ev('blocks()')];
  /* otvorí formulár, zmení polia a uloží cez okForm ako tlačidlo Uložiť */
  const edit=(b,i,ch)=>{load(b);const u=ui();u.ev('F=null;editBlock('+i+')');if(!u.ev('!!F'))return{raw:false,b:now(),none:true};const raw=u.ev('F.spec===rawSpec');for(const k in ch||{}){assert.ok(!raw||k==='RAW','čakal sa formulár, nie priamy zápis');u.el('f_'+k).value=ch[k]}u.ev('okForm()');return{raw,b:now()}};
  const wrap=(...b)=>['BEGIN PGM T MM',...b,'END PGM T MM'];
  const T=[];const {EX}=loadExamples();
  for(const k in EX)T.push(['príklad '+k+': otvoriť a uložiť každý blok bez zmeny = nula rozdielov',()=>{const b=[...E.importText(EX[k].txt)];const d=[];
    for(let i=1;i<b.length-1;i++){const r=edit(b,i).b;if(JSON.stringify(r)!==JSON.stringify(b)&&d.length<6)d.push(b[i]+'  →  '+r[i])}assert.deepStrictEqual(d,[])}]);
  const S={'poznámka':['L X+10 Y+10 R0 F500 M3 ;dolezite'],'CR so Z':['CR X+10 Y+20 Z-5 R+15 DR+'],'CHF s F':['CHF 5 F200'],'APPR s M8':['APPR LCT X+10 Y+10 R5 RL F200 M8'],'DEP s M9':['DEP LCT X+10 Y+10 R5 F200 M9'],
    'M128 F':['L X+5 F500 M128 F1000'],'M140 MB':['L Z+50 R0 FMAX M140 MB MAX'],'TOOL CALL poznámka':['TOOL CALL 5 Z S1000 F300 ;HRUBOVANIE'],'TOOL DEF L+Q1':['TOOL DEF 5 L+Q1 R+5'],'CALL POS R0':['CYCL CALL POS X+1 Y+1 Z+0 R0 FMAX M3'],
    'cyklus 7 s osou C':['CYCL DEF 7.0 NULOVY BOD','CYCL DEF 7.1  X+10 ;posun','CYCL DEF 7.2  C+45'],'cyklus 7 z tabuľky':['CYCL DEF 7.0 DATUM SHIFT','CYCL DEF 7.1 #5'],'cyklus 19 s Q':['CYCL DEF 19.0 WORKING PLANE','CYCL DEF 19.1 A+0 B+Q5 C+0'],
    'cyklus 26 s Q':['CYCL DEF 26.0 AXIS-SPEC. SCALING','CYCL DEF 26.1 X Q1 Y0.5 CCX+0 CCY+0'],'cyklus 9 česky':['CYCL DEF 9.0 C.PRODLEVY','CYCL DEF 9.1 C.PROD 2'],'cyklus 12 malé písmená':['CYCL DEF 12.0 PGM CALL','CYCL DEF 12.1 PGM TNC:\\nc_prog\\Kapsa.H'],
    'cyklus s FAUTO':['CYCL DEF 200 VRTANI ;otvor\nQ200=+2    ;BEZPEC\nQ201=-Q5   ;HLOUBKA\nQ206= FAUTO ;POSUV\nQ202=+5    ;X\nQ210=+0    ;X\nQ203=+0    ;X\nQ204=+50   ;X\nQ211=+0    ;X'],
    'neznáma sonda':['TCH PROBE 421 MEASURE HOLE\nQ273=+50 ;X\nQ274=+50 ;Y'],'neznámy cyklus s QS':['CYCL DEF 1271 OCM RECTANGLE\nQ650=+1 ;X\nQS401="A" ;Y\nQ218=+60 ;Z'],
    'PATTERN DEF 2 vzory':['PATTERN DEF\nROW1( X+10 Y+10 D+10 NUM3 ROT+0 Z+0 )\nROW2( X+10 Y+50 D+10 NUM3 ROT+0 Z+0 )'],'prázdna poznámka':[';'],'nadpis bez pomlčky':['* Hrubovanie'],'LBL poznámka':['LBL 1 ;kapsa'],'Q poznámka':['Q1 = Q2+5 ;hlbka'],
    'BLK FORM poznámka':['BLK FORM 0.1 Z X-10 Y-10 Z-40 ;min','BLK FORM 0.2 IX+100 IY+100 IZ+40'],'inkrementálne':['L IX+10 IY-5 F100'],'Q výrazy':['L X+Q1 Y-Q2 Z+Q3 R0 FMAX']};
  for(const k in S)T.push(['bez zmeny: '+k,()=>{const b=wrap(...S[k]);for(let i=1;i<=S[k].length;i++)assert.deepStrictEqual(edit(b,i).b,b)}]);
  /* zmena jedného poľa */
  const ch=(n,b,f,want,i)=>T.push(['zmena: '+n,()=>assert.deepStrictEqual(edit(wrap(...b),i||1,f).b,wrap(...want))]);
  ch('L – poznámka ostane',['L X+10 Y+10 R0 F500 M3 ;dolezite'],{X:'20'},['L X+20 Y+10 R0 F500 M3 ;dolezite']);
  ch('DEP – M9 ostane',['DEP LCT X+10 Y+10 R+5 F200 M9'],{X:'20'},['DEP LCT X+20 Y+10 R+5 F200 M9']);
  ch('CHF – F ostane',['CHF 5 F200'],{LEN:'6'},['CHF 6 F200']);
  ch('TOOL CALL – DR+0 a poznámka ostanú',['TOOL CALL 5 Z S1000 F300 DR+0 ;HRUB'],{S:'2000'},['TOOL CALL 5 Z S2000 F300 DR+0 ;HRUB']);
  ch('nadpis – veľkosť písmen ostane',['* - Celo D30'],{C:'Celo D63'},['* - Celo D63']);
  ch('cyklus 7 – český názov a poznámka správnej osi',['CYCL DEF 7.0 NULOVY BOD','CYCL DEF 7.1  X+10 ;posun x','CYCL DEF 7.2  Z+5 ;posun z'],{Y:'3'},['CYCL DEF 7.0 NULOVY BOD','CYCL DEF 7.1 X+10 ;posun x','CYCL DEF 7.2 Y+3','CYCL DEF 7.3 Z+5 ;posun z']);
  ch('cyklus 14 – český zápis ostane',['CYCL DEF 14.0 OBRYS','CYCL DEF 14.1 LBL OBRYSU1 /2'],{L:'1 2 3'},['CYCL DEF 14.0 OBRYS','CYCL DEF 14.1 LBL OBRYSU1 /2 /3']);
  const C='CYCL DEF 200 VRTANI\nQ200=+2 ;BEZPEC\nQ201=-20 ;HLOUBKA\nQ206= AUTO ;POSUV\nQ202=+5 ;PRISUV\nQ210=+0 ;CAS\nQ203=+0 ;POVRCH\nQ204=+50 ;2.BEZPEC\nQ211=+0 ;CAS DOLE';
  ch('cyklus – AUTO, český názov a poznámky ostanú, parameter sa sám nepridá',[C],{Q201:'-25'},[C.replace('-20','-25')]);
  ch('cyklus – chýbajúci parameter sa pridá, len keď ho vyplním',[C],{Q395:'1'},[C+'\nQ395=+1 ;DEPTH REFERENCE']);
  ch('cyklus – slovo bez znamienka aj z malých písmen',[C],{Q206:'fmax'},[C.replace('= AUTO','= FMAX')]);
  T.push(['cyklus s AUTO: Uložiť formulár zavrie (predtým tlačidlo mlčky nefungovalo); nezmysel nepustí',()=>{const u=ui();edit(wrap(C),1,{Q201:'-25'});assert.strictEqual(u.ev('F'),null);
    edit(wrap(C),1,{Q201:'abc'});assert.ok(u.ev('F'),'formulár s neplatnou hodnotou sa nesmie uložiť');assert.ok(/Q201/.test(u.el('toast').textContent));assert.deepStrictEqual(now(),wrap(C));u.ev('hideSheet()')}]);
  T.push(['zmena: priamy zápis nerozbije sondu, vzory ani QS',()=>{for(const [k,a,z] of [['neznáma sonda','Q273=+50','Q273=+51'],['PATTERN DEF 2 vzory','NUM3','NUM4'],['neznámy cyklus s QS','Q218=+60','Q218=+61']]){const o=S[k][0],n=o.replace(a,z);const r=edit(wrap(o),1,{RAW:n});assert.ok(r.raw,k);assert.deepStrictEqual(r.b,wrap(n))}}]);
  T.push(['nový blok z formulára: AUTO bez znamienka; vymazaný parameter sa nedoplní predvolenou hodnotou',()=>{load(wrap());const u=ui();u.ev("openForm(cycSpec(200),cycDefaults(200))");u.el('f_Q206').value='AUTO';u.el('f_Q211').value='';u.ev('okForm()');assert.ok(u.ev('F'),'prázdny Q211 sa nesmie uložiť');u.el('f_Q211').value='0';u.ev('okForm()');const b=now()[1];assert.ok(/\nQ206= AUTO ;/.test(b),b);assert.ok(/\nQ211=\+0 ;/.test(b),b)}]);
  /* kontrola */
  const q=v=>E.simulate(E.importText(wrap(C.replace('= AUTO','='+v)).join('\n')),[]).msgs.filter(m=>m.l==='e'&&/Q206/.test(m.m)).length;
  T.push(['kontrola: +AUTO, +FMAX a 1,5,2 v cykle = chyba; 1,5, AUTO, FMAX, FAUTO, PREDEF, MAX, +150, -Q5 = bez chyby',()=>{for(const v of['+AUTO','+FMAX','-FAUTO'])assert.strictEqual(q(v),1,v);assert.ok(E.simulate(E.importText(wrap(C.replace('= AUTO','=1,5,2')).join('\n')),[]).msgs.some(m=>m.l==='e'&&/1,5,2/.test(m.m)));for(const v of[' AUTO','AUTO','FMAX',' FAUTO','PREDEF','MAX','FU','FZ','+150','150','-Q5','+0.5','+1,5'])assert.strictEqual(q(v),0,v)}]);
  return T;
};
