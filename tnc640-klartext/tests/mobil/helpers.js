'use strict';
/* spoločné kroky: všetko len dotykom (touchscreen.tap), nič sa nepíše cez programové rozhranie appky */
const assert=require('assert');
module.exports=p=>{const h={assert,
  /* ťuknutie do stredu prvku; ak je mimo posúvaného zoznamu, najprv sa posunie doň (ako prstom) */
  async tap(sel){const l=typeof sel==='string'?p.locator(sel).first():sel;await l.waitFor({state:'visible'});await l.evaluate(e=>{const r=e.getBoundingClientRect();if(r.top<0||r.bottom>innerHeight||r.left<0||r.right>innerWidth)e.scrollIntoView({block:'nearest',inline:'nearest'});let q=e.parentElement;while(q){const o=getComputedStyle(q);if(/auto|scroll/.test(o.overflowY+o.overflowX)){const a=e.getBoundingClientRect(),b=q.getBoundingClientRect();if(a.top<b.top||a.bottom>b.bottom||a.left<b.left||a.right>b.right)e.scrollIntoView({block:'center',inline:'nearest'});break}q=q.parentElement}});
    await l.evaluate(()=>new Promise(r=>setTimeout(()=>requestAnimationFrame(r),0)));const b=await l.boundingBox();const x=b.x+b.width/2,y=b.y+b.height/2;
    const hit=await l.evaluate((e,[x,y])=>{const t=document.elementFromPoint(x,y);return!!t&&(e===t||e.contains(t)||t.contains(e))||(t?t.outerHTML.slice(0,120):'nič')},[x,y]);assert.strictEqual(hit,true,'prvok '+(typeof sel==='string'?sel:'')+' je zakrytý: '+hit);
    await p.touchscreen.tap(x,y);h.taps++},taps:0,
  /* prvky, ktoré používateľ vidí a na ktoré ťuká: aspoň 44 px, celé na obrazovke, stránka sa neposúva do strán */
  async audit(what){const r=await p.evaluate(()=>{const o=[];const on=document.querySelector('#scrim.on');const root=on||document.body;const scr=e=>{let q=e.parentElement;while(q&&q!==document.body){const s=getComputedStyle(q);if(/auto|scroll/.test(s.overflowX)&&q.scrollWidth>q.clientWidth+1&&q.id==='grp')return true;q=q.parentElement}return false};
      for(const e of root.querySelectorAll('button,input,select,textarea,summary,a')){if(e.type==='file')continue;const b=e.getBoundingClientRect(),cs=getComputedStyle(e);if(!b.width||!b.height||cs.visibility==='hidden')continue;const n=(e.id||e.getAttribute('aria-label')||e.textContent.trim().slice(0,20)||e.className)+' '+Math.round(b.width)+'×'+Math.round(b.height);
        if(b.width<43.5||b.height<43.5)o.push('malé: '+n);if(!scr(e)&&(b.right>innerWidth+1||b.left<-1))o.push('mimo obrazovky: '+n);
        if(e.tagName==='BUTTON'&&e.scrollWidth>e.clientWidth+1&&cs.overflow!=='visible')o.push('orezaný text: '+n);
        if(e.tagName==='BUTTON'&&!scr(e)){const rg=document.createRange();rg.selectNodeContents(e);const t=rg.getBoundingClientRect();if(t.width&&(t.left<b.left-1.5||t.right>b.right+1.5))o.push('text presahuje: '+n)}}
      const S=document.documentElement;if(S.scrollWidth>innerWidth)o.push('vodorovné posúvanie '+(S.scrollWidth-innerWidth)+' px');if(S.scrollHeight>innerHeight+1)o.push('zvislé posúvanie stránky');
      for(const e of root.querySelectorAll('.sh-b,.list,.keys,.kgrid,.edbar,.blkact,.vbar,.play,#chk')){if(e.offsetWidth&&e.scrollWidth>e.clientWidth+1)o.push('orezané vodorovne: '+(e.id||e.className)+' o '+(e.scrollWidth-e.clientWidth))}
      return[...new Set(o)]});assert.deepStrictEqual(r,[],what)},
  blocks:()=>p.evaluate(()=>{const st=JSON.parse(localStorage.getItem('tnc640:v1'));return st.progs[st.cur].blocks}),
  toast:()=>p.locator('#toast').textContent(),
  async load(name,txt){await p.setInputFiles('#file',{name,mimeType:'application/octet-stream',buffer:Buffer.from(txt)});await p.waitForFunction(n=>document.getElementById('pgmName').textContent===n,name.replace(/\..*$/,''))},
  tab:t=>h.tap(`[data-tab=${t}]`),
  row:i=>h.tap(`#list .row[data-i="${i}"]`),
  async grp(n){await h.tap(p.locator('#grp button',{hasText:new RegExp('^'+n+'$')}))},
  async key(k){await h.tap(`#kgrid [data-k="${k}"]`)},
};return h};
