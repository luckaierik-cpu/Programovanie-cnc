/* ---------- úpravy skupín blokov (bez prehliadača, testovateľné): celky, označený rozsah, hromadná zmena, polohy dier, prehľad programu ---------- */
/* celok = bloky, ktoré patria k sebe a nesmú sa rozdeliť: starý cyklus 7.0 + 7.1 …, BLK FORM 0.1 + 0.2 */
function unitAt(b,i){const n=parse(b[i]||'');
  if(n.t==='oldcyc'){let a=i;while(a>0){const p=parse(b[a]);if(p.t==='oldcyc'&&p.n===n.n&&p.sub>0)a--;else break}const h=parse(b[a]);
    if(h.t==='oldcyc'&&h.n===n.n&&h.sub===0){let e=a+1;while(e<b.length){const p=parse(b[e]);if(p.t==='oldcyc'&&p.n===n.n&&p.sub>0)e++;else break}return{a,n:e-a}}}
  if(n.t==='blk1'&&parse(b[i+1]||'').t==='blk2')return{a:i,n:2};
  if(n.t==='blk2'&&i>0&&parse(b[i-1]).t==='blk1')return{a:i-1,n:2};
  return{a:i,n:1}}
/* rozsah medzi dvoma blokmi rozšírený na celé celky, bez BEGIN PGM a END PGM; null = nič na úpravu */
function rangeOf(b,i,j){const lo=parse(b[0]||'').t==='begin'?1:0,hi=b.length-1-(parse(b[b.length-1]||'').t==='end'?1:0);
  let x=Math.max(lo,Math.min(i,j)),y=Math.min(hi,Math.max(i,j));if(x>y)return null;const u=unitAt(b,x),v=unitAt(b,y);return{a:u.a,n:v.a+v.n-u.a}}
/* posun rozsahu o jeden celok hore (-1) alebo dole (+1); null = ďalej sa nedá */
function moveRange(b,r,dir){const R=rangeOf(b,0,b.length-1);if(!R)return null;const e=r.a+r.n,o=b.slice(),cut=o.splice(r.a,r.n);
  if(dir<0){if(r.a<=R.a)return null;const u=unitAt(b,r.a-1);o.splice(u.a,0,...cut);return{b:o,a:u.a}}
  if(e>=R.a+R.n)return null;const u=unitAt(b,e);o.splice(r.a+u.n,0,...cut);return{b:o,a:r.a+u.n}}
/* ---- slová v blokoch: X+10, IZ-5, F300, M99, Q201=-5; poznámky, nadpisy, názvy a texty v úvodzovkách sa nečítajú ---- */
const W_AX=/^I?(X|Y|Z|PR|PA)$/,W_RE=/(^|[\s(])(I?(?:X|Y|Z|PR|PA)|LEN|CCA|F|S|M|R)([+-]?(?:\d+(?:[.,]\d+)?|[.,]\d+|Q[LRS]?\d+)|MAX|AUTO)(?=[\s)]|$)/g;
function lineWords(l){const[c]=cutCmt(l);if(/^\s*(\*|BEGIN PGM|END PGM|LBL|CALL|TCH PROBE|CYCL DEF (?!7\.|10\.)|FN )/.test(c))return[];
  let m=/^(\s*)(QS?\d+)(\s*=\s*)([^"]\S*)\s*$/.exec(c);if(m)return[{w:m[2],v:m[4],p:m[1].length+m[2].length+m[3].length}];if(/^\s*Q/.test(c))return[];
  const s=c.replace(/"[^"]*"/g,x=>'"'.repeat(x.length)),out=[];W_RE.lastIndex=0;
  while((m=W_RE.exec(s))){const w=m[2],v=m[3];if(/^(MAX|AUTO)$/.test(v)&&w!=='F')continue;if(w==='R'&&v==='0')continue;if(w==='M'&&!/^\d+$/.test(v))continue;out.push({w,v,p:m.index+m[1].length+w.length})}return out}
const wKey=v=>{const x=dec(String(v).trim()).toUpperCase();return/^[+-]?(\d+\.?\d*|\.\d+)$/.test(x)?String(+x||0):x.replace(/^\+/,'')};
/* prehľad: [{w:'X',vals:[{v:'+545',n:3},…]}] v poradí osí, posuvov, Q parametrov */
function wordsIn(bl){const M=new Map();for(const b of bl)for(const l of b.split('\n'))for(const x of lineWords(l)){if(!M.has(x.w))M.set(x.w,new Map());const V=M.get(x.w),k=wKey(x.v),e=V.get(k);if(e)e.n++;else V.set(k,{v:x.v,n:1})}
  const ord=['X','Y','Z','IX','IY','IZ','PR','PA','IPR','IPA','R','LEN','CCA','F','S','M'];const o=w=>{const i=ord.indexOf(w);return i<0?100+(parseInt(w.replace(/\D/g,''),10)||0):i};
  return[...M].sort((a,b)=>o(a[0])-o(b[0])).map(([w,V])=>({w,vals:[...V.values()]}))}
const wSigned=w=>W_AX.test(w)||/^Q\d+$/.test(w);
/* o = {w:slovo, from:hodnota alebo null (všetky), op:'set'|'neg'|'add', to}; vráti {b,n,ch:[zmenené bloky],err} */
function bulkChange(bl,o){let n=0,err='';const ch=[];let nv='';
  if(o.op!=='neg'){const r=numIn(o.to,{w:/^Q\d/.test(o.w)?1:0,int:o.w==='M'?1:0,pos:/^(F|S|LEN)$/.test(o.w)?1:0,plain:o.op==='add'?1:0});
    if(o.w==='F'&&o.op==='set'&&/^\s*F?(MAX|AUTO)\s*$/i.test(o.to))nv=String(o.to).trim().toUpperCase().replace(/^F(?=MAX|AUTO)/,'');else if(r.e)return{b:bl,n:0,ch,err:r.e};else if(r.v==='')return{b:bl,n:0,ch,err:'vyplňte hodnotu'};else nv=r.v}
  const keep=o.from==null?null:wKey(o.from);
  const val=v=>{const x=dec(v),num=/^[+-]?(\d+\.?\d*|\.\d+)$/.test(x);
    if(o.op==='neg'){if(num&&+x===0)return v;return x[0]==='-'?'+'+x.slice(1):'-'+x.replace(/^\+/,'')}
    if(o.op==='add'){if(!num){err='hodnota '+v+' nie je číslo – k nej sa nedá pripočítať';return v}const s=+x+ +nv;return/^[+-]/.test(x)||wSigned(o.w)?sgn(s):fnum(s)}
    return wSigned(o.w)?(/^Q\d/.test(o.w)?qsv(nv).trim():sv(nv)):/^[+-]/.test(v)&&!/^[A-Z]/.test(nv)?sv(nv):nv.replace(/^\+/,'')};
  const b=bl.map((blk,i)=>{let hit=false;const r=blk.split('\n').map(l=>{for(const x of lineWords(l).reverse()){if(x.w!==o.w||(keep!==null&&wKey(x.v)!==keep))continue;const v=val(x.v);if(v===x.v)continue;n++;hit=true;l=l.slice(0,x.p)+v+l.slice(x.p+x.v.length)}return l}).join('\n');if(hit)ch.push(i);return r});
  return{b,n,ch,err}}
/* ---- polohy: po sebe idúce bloky „L X… Y… M99“ alebo celé telo LBL s takými blokmi ---- */
const isPos=x=>{const n=parse(x);return n.t==='path'&&n.kw==='L'&&!!n.c.X&&!!n.c.Y&&!n.c.Z&&!(n.extra||[]).length&&(n.m||[]).includes(99)};
function posGroups(b){const out=[];let tool='';for(let i=0;i<b.length;i++){const n=parse(b[i]);if(n.t==='tcall'&&n.tool)tool=n.tool;if(!isPos(b[i]))continue;let e=i;while(e<b.length&&isPos(b[e]))e++;
    const h=parse(b[i-1]||''),z=parse(b[e]||'');const lbl=h.t==='lbl'&&h.lbl!=='0'&&z.t==='lbl'&&z.lbl==='0'?h.lbl:null;out.push({a:i,n:e-i,lbl,tool:lbl?'':tool,pos:b.slice(i,e)});i=e-1}return out}
/* najbližšie voľné číslo LBL – berie aj návestia, na ktoré program len odkazuje (cyklus 14, CALL LBL, FN) */
function freeLbl(b){let mx=0;const t=s=>{for(const x of String(s).match(/\d+/g)||[])mx=Math.max(mx,+x)};for(const x of b){const n=parse(x);if(n.t==='lbl'||n.t==='call'){if(/^\d+$/.test(n.lbl))t(n.lbl)}else if(n.t==='oldcyc'&&n.n===14&&n.sub>0)t(n.rest);else{const m=/GOTO LBL\s+(\d+)/.exec(x);if(m)t(m[1])}}return mx+1}
/* podprogram s blokmi na koniec programu (pred END PGM) */
function addSub(b,lbl,body){const o=b.slice(),e=parse(o[o.length-1]||'').t==='end'?o.length-1:o.length;o.splice(e,0,'LBL '+lbl,...body,'LBL 0');return o}
/* skupina polôh g sa presunie do nového LBL, na jej mieste ostane CALL LBL a druhé volanie pribudne za blok at */
function posToLbl(b,g,at){const k=freeLbl(b),o=b.slice(),call='CALL LBL '+k;const ins=x=>o.splice(x,0,call);
  if(at>=g.a+g.n-1){ins(at+1);o.splice(g.a,g.n,call);return{b:addSub(o,k,g.pos),lbl:k,sel:at+1-(g.n-1)}}
  const p=at<g.a?at+1:g.a;o.splice(g.a,g.n,call);ins(p);return{b:addSub(o,k,g.pos),lbl:k,sel:p}}
/* program končí M30/M2 skôr, ako sa dostane k podprogramom? (inak by sa LBL na konci vykonal ešte raz) */
function endsBeforeSubs(b){for(const x of b){const n=parse(x);if((n.m||[]).some(m=>m===30||m===2))return true}return false}
/* ---- prehľad programu na rýchly presun ---- */
function outline(b,tools){const nm=t=>{const x=(tools||[]).find(z=>String(z.t)===String(t));return x&&x.name?' '+x.name:''};const out=[];
  b.forEach((x,i)=>{const n=parse(x),l=x.split('\n')[0].trim();
    if(n.t==='tcall'&&n.tool)out.push({i,k:'tool',x:'T'+n.tool+nm(n.tool)+(n.S?' · S'+n.S:'')});
    else if(n.t==='cycdef'||(n.t==='oldcyc'&&n.sub===0)||n.t==='patdef')out.push({i,k:'cyc',x:l.replace(/\s*~$/,'')});
    else if(n.t==='lbl'&&n.lbl!=='0')out.push({i,k:'lbl',x:l});
    else if(n.t==='call')out.push({i,k:'call',x:l});
    else if(n.t==='head')out.push({i,k:'head',x:l});
    else if(n.t==='comment'&&n.cmt)out.push({i,k:'cmt',x:l})});return out}
if(typeof module!=='undefined')Object.assign(module.exports,{unitAt,rangeOf,moveRange,wordsIn,bulkChange,posGroups,posToLbl,addSub,freeLbl,endsBeforeSubs,outline});
