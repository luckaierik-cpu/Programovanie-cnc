'use strict';
/* spoločné pomôcky pre testy */
const assert=require('assert');
const H='BEGIN PGM T MM\nBLK FORM 0.1 Z X+0 Y+0 Z-40\nBLK FORM 0.2 X+100 Y+100 Z+0\nTOOL CALL 1 Z S2000 F300\nL Z+50 R0 FMAX M3\n';
const END='\nL Z+50 R0 FMAX M30\nEND PGM T MM';
const TOOLS=[{t:'1',r:'5',l:'50'},{t:'2',r:'3',l:'50'}];
function sim(E,body,tools){return E.simulate(E.importText(H+body+END),tools||TOOLS)}
function cyc200(o){o=Object.assign({q200:'+2',q201:'-10',q203:'+0',q204:'+50'},o||{});
  return 'CYCL DEF 200 DRILLING ~\nQ200='+o.q200+' ;SET-UP CLEARANCE ~\nQ201='+o.q201+' ;DEPTH ~\nQ206=+150 ;FEED RATE FOR PLNGNG ~\nQ202=+5 ;PLUNGING DEPTH ~\nQ210=+0 ;DWELL TIME AT TOP ~\nQ203='+o.q203+' ;SURFACE COORDINATE ~\nQ204='+o.q204+' ;2ND SET-UP CLEARANCE ~\nQ211=+0 ;DWELL TIME AT DEPTH ~\nQ395=+0 ;DEPTH REFERENCE'}
const msgs=(r,re,l)=>r.msgs.filter(m=>(!l||m.l===l)&&re.test(m.m));
module.exports={assert,H,END,TOOLS,sim,cyc200,msgs};
