'use strict';
/* VÝZNAM PROGRAMU: import → export nesmie nič stratiť, pridať ani zmeniť.
   Originál číta vlastná čítačka (read), nie importText – inak by strata pri importe ostala skrytá.
   Povolené rozdiely: medzery, číslovanie blokov, diakritika v komentároch (TNC súbor je ASCII). */
const fs=require('fs'),path=require('path');
const {assert}=require('./helpers');
const MULTI=/^(CYCL DEF \d+(?!\.)|TCH PROBE \d+(?!\.)|PATTERN DEF)\b/;// len tieto bloky pokračujú cez ~
/* text .H → [{code:[slová], cmt, par:[[slová],cmt]…}] */
function read(txt){
  const out=[];let cont=false;
  const part=l=>{let q=false,k=-1;for(let i=0;i<l.length;i++){if(l[i]==='"')q=!q;else if(l[i]===';'&&!q){k=i;break}}
    const code=(k<0?l:l.slice(0,k)).replace(/\s*=\s*/g,'=').trim();return{code:code?code.split(/\s+/):[],cmt:k<0?'':l.slice(k).replace(/\s+/g,' ').trim()}};
  for(const raw of txt.replace(/^\uFEFF/,'').split(/\r?\n/)){let l=raw.trim();if(!l)continue;
    if(cont){const b=out[out.length-1];cont=/~$/.test(l);b.par.push(part(l.replace(/\s*~$/,'')));continue}
    l=l.replace(/^\d+\s+/,'');cont=MULTI.test(l)&&/~$/.test(l);if(cont)l=l.replace(/\s*~$/,'');
    out.push(Object.assign(part(l),{par:[],raw:l}))}
  return out}
const show=b=>b?[b,...b.par].map(p=>p.code.join(' ')+(p.cmt?' '+p.cmt:'')).join(' | '):'∅ (blok chýba)';
function same(orig,out){const A=read(orig),B=read(out),d=[];
  for(let i=0;i<Math.max(A.length,B.length)&&d.length<5;i++)if(show(A[i])!==show(B[i]))d.push('blok '+i+': '+show(A[i])+'  ≠  '+show(B[i]));
  if(A.length!==B.length)d.push('počet blokov '+A.length+' ≠ '+B.length);return d}
/* čísla blokov v exporte: 0,1,2… bez medzier a duplicít (odsadené riadky = parametre cyklu, tie číslo nemajú) */
function numbering(out){const n=out.split(/\r?\n/).filter(l=>/^\s*\d+\s/.test(l)).map(l=>parseInt(l,10));const k=n.findIndex((v,i)=>v!==i);return k<0?[]:['číslo bloku '+n[k]+' namiesto '+k]}
module.exports=({E,ROOT,loadExamples})=>{
  const rt=t=>E.exportFile(E.importText(t));
  /* bloky pre simuláciu z nezávislej čítačky */
  const toBlocks=t=>read(t).map(b=>[b.raw,...b.par.map(p=>p.code.join(' ')+' '+p.cmt)].join('\n').trim());
  /* bloky, s ktorými appka naozaj pracuje (editor, simulácia), oproti nezávislej čítačke */
  const inApp=t=>{const A=read(t),B=E.importText(t),d=[];if(A.length!==B.length)d.push('appka má '+B.length+' blokov, súbor '+A.length);
    for(let i=0;i<Math.max(A.length,B.length)&&d.length<5;i++){const ls=B[i]===undefined?[]:B[i].split('\n');if(!A[i]||ls.length!==1+A[i].par.length)d.push('blok '+i+' v appke: '+JSON.stringify(B[i])+'  ≠  '+show(A[i]))}return d};
  const check=t=>{const o=rt(t);return[...same(t,o),...inApp(t),...numbering(o)]};
  const {EX,SEED,SAMPLE}=loadExamples();const dir=path.join(ROOT,'programy');const P=[];
  for(const f of fs.readdirSync(dir).filter(f=>/\.(h|i)$/i.test(f)).sort())P.push(['programy/'+f,fs.readFileSync(path.join(dir,f),'latin1'),(EX[f.replace(/\.\w+$/,'')]||{}).tools]);
  for(const k in EX)P.push(['príklad '+k,EX[k].txt,EX[k].tools]);
  const pnt={};const pf=path.join(dir,'KOLIKY.PNT');if(fs.existsSync(pf)){const t=E.parsePNT(fs.readFileSync(pf,'latin1'),'KOLIKY');pnt[t.name]=t}
  const moves=(b,tl)=>{const r=E.simulate(b,(tl||[]).concat(SEED,SAMPLE),{pnt});return{n:r.moves.length,mv:JSON.stringify(r.moves.map(m=>[m.i,m.k,m.F,m.R,m.R2,m.rc,m.tool,m.pts])),msgs:JSON.stringify(r.msgs)}};
  const T=[];
  for(const [n,txt,tl] of P){
    T.push([n+': bloky, slová, R0/RL/RR, I, F, M, Q aj komentáre sú rovnaké',()=>{const o=rt(txt);assert.deepStrictEqual(check(txt),[]);
      assert.strictEqual(rt(o),o,'druhý export sa líši od prvého');assert.ok(!/[^\r]\n/.test(o),'export nemá všade CRLF')}]);
    T.push([n+': rovnaké dráhy a hlásenia v simulácii',()=>{const a=moves(toBlocks(txt),tl),b=moves(E.importText(rt(txt)),tl);
      assert.ok(a.n>0,'program nemá žiadne dráhy');assert.ok(a.mv===b.mv,'dráhy sa líšia ('+a.n+' a '+b.n+')');assert.ok(a.msgs===b.msgs,'hlásenia sa líšia')}])}
  /* okrajové zápisy, ktoré v príkladoch nie sú */
  const wrap=(...b)=>['BEGIN PGM T MM',...b,'END PGM T MM'].map((l,i)=>i+' '+l).join('\r\n')+'\r\n';
  const C={
    'inkrementálne súradnice':wrap('L X+10 Y+10 R0 FMAX','L IX+5 IY-3 RL F200','L IZ-2','CC IX+10 IY+0','CP IPA+360 IZ-1 DR+','LP IPR+5 IPA+30','C IX+0 IY+10 DR-'),
    'zmeny korekcie':wrap('L X+0 Y+0 RL F200','L X+10','L Y+10 R0','L X+20 RR','L Y+0 R0 FMAX M5 M9'),
    'M funkcie s parametrom':wrap('L Z+50 R0 FMAX M140 MB MAX','L X+0 F125 M140 MB 50 F750','L X+5 F500 M128 F1000'),
    'nástroj a delty':wrap('TOOL CALL 5.1 Z S1000','TOOL CALL "FREZA D10" Z S2000 F300 DL+0.1 DR-0.05 DR2+0.1','TOOL DEF 7 L+Q1 R+5'),
    'Q parametre a texty':wrap('Q1 = Q2 * ( SIN 30 + 5 )','FN 0: Q5 = -Q6','QS1 = "A;B"','CALL LBL "A B" REP3'),
    'neznámy cyklus s ~':'0 BEGIN PGM T MM\r\n1 CYCL DEF 1271 OCM RECTANGLE ~\r\n    Q650=+1    ;TYP ~\r\n    QS401="A;B" ;T ~\r\n    Q218=-Q5  ;DLZKA\r\n2 Q218 = 3\r\n3 END PGM T MM\r\n',
    'TCH PROBE a PATTERN DEF':'0 BEGIN PGM T MM\r\n1 TCH PROBE 421 MEASURE HOLE ~\r\n    Q273=+50 ;X ~\r\n    Q274=+50 ;Y\r\n2 PATTERN DEF ~\r\n    ROW1( X+10 Y+10 D+10 NUM3 ROT+0 Z+0 ) ~\r\n    ROW2( X+10 Y+50 D+10 NUM3 ROT+0 Z+0 )\r\n3 L X+1\r\n4 END PGM T MM\r\n',
    'tabulátory a LF':'0 BEGIN PGM T MM\n1 L\tX+10\tY+10 R0\tFMAX\n\n2 END PGM T MM\n',
    'komentár končiaci ~ nepohltí ďalší blok':wrap('; pozor ~','L X+1 R0 FMAX','L Z-5 F100 ; hlbka ~','L X+50')};
  for(const k in C)T.push(['okrajové: '+k,()=>{assert.deepStrictEqual(check(C[k]),[])}]);
  /* samoskúška: porovnanie musí poškodenie nájsť */
  const base=wrap('L IX+10 Y+5 RL F200 M8 ; poznamka','L Z-5','CYCL DEF 7.0 DATUM SHIFT');
  const bad={'RL → RR':['RL','RR'],'I sa stratí':['IX','X'],'znamienko':['Z-5','Z+5'],'M sa stratí':[' M8',''],'komentár':['poznamka','x'],'stratený blok':['2 L Z-5\r\n','']};
  T.push(['samoskúška: porovnanie zachytí každé umelé poškodenie',()=>{assert.deepStrictEqual(same(base,base),[]);for(const k in bad)assert.ok(same(base,base.replace(...bad[k])).length>0,'nezachytené: '+k)}]);
  return T;
};
