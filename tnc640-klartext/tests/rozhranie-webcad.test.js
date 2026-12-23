'use strict';
/* Rozhranie, ktoré používa WebCAD: importText, simulate, exportFile, parseToolTable. Názvy, parametre a tvar výsledku sa nesmú zmeniť. */
const {assert}=require('./helpers');const P='BEGIN PGM T MM\nBLK FORM 0.1 Z X+0 Y+0 Z-40\nBLK FORM 0.2 X+100 Y+100 Z+0\nTOOL CALL 1 Z S2000 F300\nL X+10 Y+10 Z+50 R0 FMAX M3\nL Z-5 F100\nL X+50 F300\nL Z+50 R0 FMAX M30\nEND PGM T MM';
module.exports=({E})=>[
  ['importText vracia pole textov blokov',()=>{const b=E.importText(P);assert.strictEqual(b.length,9);assert.strictEqual(b[0],'BEGIN PGM T MM')}],
  ['simulate(bloky, nástroje) vracia nodes, moves, msgs, stock, tools, stats, Q',()=>{const r=E.simulate(E.importText(P),[{t:'1',r:'5',l:'50'}]);
    for(const k of['nodes','moves','msgs','stock','tools','stats','Q'])assert.ok(k in r,'chýba '+k);assert.strictEqual(r.msgs.length,0);assert.strictEqual(r.tools[0].R,5);
    assert.ok(r.moves.length>=3);for(const k of['k','pts','i','F','R'])assert.ok(k in r.moves[0],'pohyb nemá '+k);
    const e=E.simulate(E.importText(P.replace('L Z-5 F100','LX Z-5')),[]).msgs;assert.ok(e.some(m=>m.l==='e'&&m.i===5&&typeof m.m==='string'));assert.ok(e.every(m=>m.l==='e'||m.l==='w'))}],
  ['exportFile(bloky) vracia text s číslami blokov, CRLF a ASCII',()=>{const s=E.exportFile(E.importText(P));assert.strictEqual(s.split('\r\n').length,10);assert.ok(/^0 BEGIN PGM T MM\r\n1 BLK FORM/.test(s));assert.ok(!/[^\x00-\x7f]/.test(s));assert.ok(!/[^\r]\n/.test(s))}],
  ['parseToolTable(text) vracia tools, bad, err',()=>{const r=E.parseToolTable('T;NAME;R;L\n1;FREZA;5;50');assert.deepStrictEqual(JSON.parse(JSON.stringify(r)),{tools:[{t:'1',name:'FREZA',r:'5',l:'50'}],bad:[],err:''})}],
];
