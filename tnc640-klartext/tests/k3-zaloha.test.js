'use strict';
/* K3: záloha všetkých programov, nástrojov a tabuliek bodov do jedného súboru a obnova bez prepísania */
const {assert}=require('./helpers');
const J=x=>JSON.parse(JSON.stringify(x));
const ST=()=>({progs:{
  a:{id:'a',name:'DOSKA',unit:'MM',blocks:['BEGIN PGM DOSKA MM','L X+0','END PGM DOSKA MM'],updated:1000},
  b:{id:'b',name:'KRYT',unit:'MM',blocks:['BEGIN PGM KRYT MM','END PGM KRYT MM'],updated:2000},
  c:{id:'c',name:'ZMAZANY',unit:'MM',blocks:['BEGIN PGM ZMAZANY MM','END PGM ZMAZANY MM'],updated:3000,deleted:true}},
  tools:[{t:'1',name:'FREZA',r:'5',l:'60'}],pnts:{DIERY:{name:'DIERY',unit:'MM',rows:[{x:'+1',y:'+2',z:'+0',fade:'',clamp:''}]}},cur:'a'});
module.exports=({E})=>[
  ['makeBackup existuje',()=>assert.strictEqual(typeof E.makeBackup,'function','chýba makeBackup')],
  ['záloha obsahuje programy (bez zmazaných), nástroje a tabuľky bodov',()=>{const d=JSON.parse(E.makeBackup(ST(),'test'));
    assert.strictEqual(d.format,'tnc640-zaloha');assert.deepStrictEqual(d.progs.map(p=>p.name).sort(),['DOSKA','KRYT']);assert.strictEqual(d.tools.length,1);assert.ok(d.pnts.DIERY)}],
  ['parseBackup odmietne cudzí súbor',()=>{assert.strictEqual(E.parseBackup('{"a":1}').ok,false);assert.strictEqual(E.parseBackup('BEGIN PGM X MM').ok,false)}],
  ['obnova do prázdneho stavu vráti všetko',()=>{const b=E.parseBackup(E.makeBackup(ST(),'t'));assert.ok(b.ok);const st={progs:{},tools:[],pnts:{}};
    const r=J(E.mergeBackup(st,b.data));const ps=Object.values(st.progs);assert.strictEqual(ps.length,2);assert.strictEqual(r.added,2);
    assert.deepStrictEqual(J(ps.find(p=>p.name==='DOSKA').blocks),ST().progs.a.blocks);assert.strictEqual(st.tools.length,1);assert.ok(st.pnts.DIERY)}],
  ['rovnaký program sa neduplikuje',()=>{const st=ST();const r=J(E.mergeBackup(st,E.parseBackup(E.makeBackup(ST(),'t')).data));
    assert.strictEqual(r.added,0);assert.strictEqual(r.same,2);assert.strictEqual(Object.values(st.progs).filter(p=>!p.deleted).length,2)}],
  ['iný obsah s rovnakým názvom → kópia, pôvodný sa neprepíše',()=>{const bk=ST();bk.progs.a.blocks=['BEGIN PGM DOSKA MM','L X+99','END PGM DOSKA MM'];
    const st=ST();const r=J(E.mergeBackup(st,E.parseBackup(E.makeBackup(bk,'t')).data));assert.strictEqual(r.copies,1);
    assert.deepStrictEqual(J(st.progs.a.blocks),ST().progs.a.blocks);const cp=Object.values(st.progs).find(p=>p.name!=='DOSKA'&&/^DOSKA/.test(p.name));
    assert.ok(cp,'chýba kópia');assert.strictEqual(cp.blocks[0],'BEGIN PGM '+cp.name+' MM');assert.strictEqual(cp.blocks[cp.blocks.length-1],'END PGM '+cp.name+' MM')}],
  ['opakovaná obnova nevytvorí ďalšiu kópiu',()=>{const bk=ST();bk.progs.a.blocks=['BEGIN PGM DOSKA MM','L X+99','END PGM DOSKA MM'];const d=E.parseBackup(E.makeBackup(bk,'t')).data;
    const st=ST();E.mergeBackup(st,d);const r=J(E.mergeBackup(st,d));assert.strictEqual(r.copies,0);assert.strictEqual(r.same,2);assert.strictEqual(Object.values(st.progs).filter(p=>!p.deleted).length,3)}],
  ['nedotknutá ukážka sa nahradí programom zo zálohy (žiadna kópia)',()=>{const st={progs:{s:{id:'s',name:'DOSKA',unit:'MM',blocks:['BEGIN PGM DOSKA MM','END PGM DOSKA MM'],sample:true,updated:1}},tools:[],pnts:{}};
    const r=J(E.mergeBackup(st,E.parseBackup(E.makeBackup(ST(),'t')).data));assert.strictEqual(r.copies,0);const ps=Object.values(st.progs).filter(p=>p.name==='DOSKA');assert.strictEqual(ps.length,1);assert.deepStrictEqual(J(ps[0].blocks),ST().progs.a.blocks);assert.ok(!ps[0].sample)}],
  ['nástroje a tabuľky: chýbajúce sa doplnia, existujúce ostanú',()=>{const bk=ST();bk.tools=[{t:'1',name:'INA',r:'9'},{t:'2',name:'NOVY',r:'3'}];
    const st=ST();const r=J(E.mergeBackup(st,E.parseBackup(E.makeBackup(bk,'t')).data));assert.strictEqual(st.tools.find(t=>t.t==='1').r,'5');assert.ok(st.tools.find(t=>t.t==='2'));assert.strictEqual(r.toolsAdded,1);assert.strictEqual(r.toolConflicts,1)}],
  ['pripomienka zálohy',()=>{const now=Date.now(),D=864e5;const st={progs:{a:{id:'a',updated:now-D}}};
    assert.strictEqual(E.backupDue(st,now),true,'nikdy nezálohované');st.lastBackup=now-2*D;assert.strictEqual(E.backupDue(st,now),false,'záloha po zmene');
    st.progs.a.updated=now-D/2;assert.strictEqual(E.backupDue(st,now),false,'zmena, ale záloha mladšia ako 7 dní');st.lastBackup=now-8*D;assert.strictEqual(E.backupDue(st,now),true,'záloha staršia ako 7 dní a zmena po nej');
    assert.strictEqual(E.backupDue({progs:{s:{id:'s',sample:true,updated:now}}},now),false,'len ukážka')}],
];
