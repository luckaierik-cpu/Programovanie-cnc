'use strict';
/* K2: export TOOL.T nesmie posunúť pevné stĺpce a riziká exportu musia byť zistiteľné (varovanie v aplikácii) */
const {assert}=require('./helpers');
const LONG='FREZA VALCOVA D12 HM 4Z DLHA PRE HLINIK';
const TOOLS=[{t:'1',name:LONG,r:'6',l:'75'},{t:'2',name:'VRTAK 5',r:'2.5',l:''},{t:'3',name:'NAVRTAVAK',r:'5',l:'70'}];
module.exports=({E})=>[
  ['dlhý názov neposunie stĺpce',()=>{const out=E.exportToolT(TOOLS).split('\r\n');const hdr=out[1];
    for(const col of ['L','R','R2','DL','DR']){const pos=hdr.search(new RegExp('(^|\\s)'+col+'(\\s|$)'))+(hdr[hdr.search(new RegExp('(^|\\s)'+col+'(\\s|$)'))]===' '?1:0);
      for(const ln of out.slice(2,5))if(col==='L'&&/VRTAK 5|VRTAK_5/.test(ln))assert.strictEqual((ln[pos]||' '),' ','prázdne L nesmie byť +0');else assert.ok(/[+-]/.test(ln[pos]),'stĺpec '+col+' na pozícii '+pos+' v riadku: '+JSON.stringify(ln))}}],
  ['názov orezaný na 32 znakov, L a R sa načítajú späť',()=>{const back=E.parseToolTable(E.exportToolT(TOOLS)).tools;
    const t1=back.find(t=>t.t==='1');assert.strictEqual(t1.name.length,32);assert.strictEqual(t1.l,'75');assert.strictEqual(t1.r,'6')}],
  ['riziká exportu: chýbajúca dĺžka L a orezaný názov',()=>{assert.strictEqual(typeof E.toolTRisks,'function','chýba E.toolTRisks');
    const r=JSON.parse(JSON.stringify(E.toolTRisks(TOOLS)));assert.deepStrictEqual(r.noL,['2']);assert.deepStrictEqual(r.longName,['1'])}],
  ['bez rizík pri úplných údajoch',()=>{const r=E.toolTRisks([{t:'5',name:'A',r:'1',l:'50'}]);assert.strictEqual(r.noL.length+r.longName.length,0)}],
  ['CRLF a koncový riadok [END]',()=>{const s=E.exportToolT(TOOLS);assert.ok(!/[^\r]\n/.test(s),'LF bez CR');assert.ok(/\[END\]\r\n$/.test(s))}],
];
