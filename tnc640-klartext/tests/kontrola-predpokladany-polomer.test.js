'use strict';
/* Kontrola nesmie hlásiť CHYBU na základe predpokladu.
   Keď nástroj nie je v tabuľke, simulácia použije R5 – „nástroj je príliš veľký“ je potom len domnienka.
   Skutočný program Deska,zebra (T3 = D6) by bez tabuľky nástrojov hlásil 4 chyby pri drážkach šírky 10 mm. */
const fs=require('fs'),path=require('path');
const {assert,sim}=require('./helpers');
module.exports=({E,ROOT})=>{
  const dz=()=>E.importText(fs.readFileSync(path.join(ROOT,'tests','golden','Deska_zebra.H'),'latin1'));
  const err=r=>[...r.msgs.filter(m=>m.l==='e').map(m=>m.i+': '+m.m)];
  /* kapsa šírky 8 mm: R5 sa nezmestí, R3 áno */
  const slot='CYCL DEF 14.0 CONTOUR\nCYCL DEF 14.1 CONTOUR LABEL1\nCYCL DEF 20 CONTOUR DATA ~\nQ1=-5 ;MILLING DEPTH ~\nQ2=+1 ;TOOL PATH OVERLAP ~\nQ3=+0 ;ALLOWANCE FOR SIDE ~\nQ4=+0 ;ALLOWANCE FOR FLOOR ~\nQ5=+0 ;SURFACE COORDINATE ~\nQ6=+2 ;SET-UP CLEARANCE ~\nQ7=+50 ;CLEARANCE HEIGHT ~\nQ8=+0 ;ROUNDING RADIUS ~\nQ9=+1 ;ROTATIONAL DIRECTION\n'+
    'CYCL DEF 22 ROUGH-OUT ~\nQ10=-5 ;PLUNGING DEPTH ~\nQ11=+100 ;FEED RATE FOR PLNGNG ~\nQ12=+300 ;FEED RATE F. ROUGHNG ~\nQ18=+0 ;COARSE ROUGHING TOOL ~\nQ19=+100 ;FEED RATE FOR RECIP. ~\nQ208=+1000 ;RETRACTION FEED RATE ~\nQ401=+100 ;FEED RATE FACTOR ~\nQ404=+0 ;FINE ROUGH STRATEGY\nCYCL CALL\nL Z+50 R0 FMAX M30\nLBL 1\nL X+20 Y+20 RL\nL X+60\nL Y+28\nL X+20\nL Y+20\nLBL 0';
  const H2=t=>'BEGIN PGM T MM\nBLK FORM 0.1 Z X+0 Y+0 Z-40\nBLK FORM 0.2 X+100 Y+100 Z+0\nTOOL CALL '+t+' Z S2000 F300\nL Z+50 R0 FMAX M3\n'+slot+'\nEND PGM T MM';
  const run=(t,tools)=>E.simulate(E.importText(H2(t)),tools);
  return [
    ['Deska,zebra s nástrojmi T15 R15 a T3 R3: 0 chýb',()=>{
      assert.deepStrictEqual(err(E.simulate(dz(),[{t:'15',r:'15',l:'80'},{t:'3',r:'3',l:'60'}])),[])}],
    ['reprodukcia: Deska,zebra bez tabuľky nástrojov (predpoklad R5) – 0 chýb',()=>{
      const r=E.simulate(dz(),[]);assert.deepStrictEqual(err(r),[]);
      assert.strictEqual(r.msgs.filter(m=>m.l==='w'&&/príliš veľký pre kontúru LBL [3-6].*predpoklad/.test(m.m)).length,4,'chýba upozornenie s predpokladom')}],
    ['nástroj v tabuľke a naozaj príliš veľký (R5 v drážke 8 mm) = stále CHYBA',()=>{
      const r=run(1,[{t:'1',r:'5',l:'50'}]);assert.ok(r.msgs.some(m=>m.l==='e'&&/príliš veľký pre kontúru LBL 1/.test(m.m)),err(r).join('\n')||'žiadna chyba')}],
    ['nástroj nie je v tabuľke (predpoklad R5) v drážke 8 mm = upozornenie s vysvetlením, nie chyba',()=>{
      const r=run(7,[]);assert.deepStrictEqual(err(r),[]);
      assert.ok(r.msgs.some(m=>m.l==='w'&&/príliš veľký pre kontúru LBL 1.*predpoklad/.test(m.m)))}],
    ['nástroj R3 v tabuľke v drážke 8 mm = bez hlásenia veľkosti',()=>{
      const r=run(2,[{t:'2',r:'3',l:'50'}]);assert.ok(!r.msgs.some(m=>/príliš veľký/.test(m.m)))}],
    ['kapsa 251 menšia ako predpokladaný nástroj R5 = upozornenie, s nástrojom v tabuľke = chyba',()=>{
      const c='CYCL DEF 251 RECTANGULAR POCKET ~\nQ215=+0 ;MACHINING OPERATION ~\nQ218=+8 ;FIRST SIDE LENGTH ~\nQ219=+8 ;SECOND SIDE LENGTH ~\nQ220=+0 ;CORNER RADIUS ~\nQ368=+0 ;ALLOWANCE FOR SIDE ~\nQ224=+0 ;ANGLE OF ROTATION ~\nQ367=+0 ;POCKET POSITION ~\nQ207=+500 ;FEED RATE FOR MILLNG ~\nQ351=+1 ;CLIMB OR UP-CUT ~\nQ201=-5 ;DEPTH ~\nQ202=+5 ;PLUNGING DEPTH ~\nQ369=+0 ;ALLOWANCE FOR FLOOR ~\nQ206=+150 ;FEED RATE FOR PLNGNG ~\nQ338=+0 ;INFEED FOR FINISHING ~\nQ200=+2 ;SET-UP CLEARANCE ~\nQ203=+0 ;SURFACE COORDINATE ~\nQ204=+50 ;2ND SET-UP CLEARANCE ~\nQ370=+1 ;TOOL PATH OVERLAP ~\nQ366=+1 ;PLUNGE ~\nQ385=+500 ;FINISHING FEED RATE ~\nQ439=+0 ;FEED RATE REFERENCE\nL X+50 Y+50 R0 FMAX M99';
      const a=E.simulate(E.importText('BEGIN PGM T MM\nBLK FORM 0.1 Z X+0 Y+0 Z-40\nBLK FORM 0.2 X+100 Y+100 Z+0\nTOOL CALL 9 Z S2000 F300\nL Z+50 R0 FMAX M3\n'+c+'\nL Z+50 R0 FMAX M30\nEND PGM T MM'),[]);
      assert.deepStrictEqual(err(a),[]);assert.ok(a.msgs.some(m=>m.l==='w'&&/väčší ako kapsa.*predpoklad/.test(m.m)));
      const b=sim(E,c.replace('TOOL CALL',''),[{t:'1',r:'5',l:'50'}]);assert.ok(b.msgs.some(m=>m.l==='e'&&/väčší ako kapsa/.test(m.m)))}],
  ];
};
