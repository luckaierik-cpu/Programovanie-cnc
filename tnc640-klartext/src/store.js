/* ---------- ukladanie stavu do localStorage (testovateľné bez prehliadača: storage = objekt s getItem/setItem) ---------- */
/* K4: zápis vráti výsledok namiesto tichého zlyhania; err: quota (plné úložisko) | unavailable (zakázané, súkromný režim) | other */
function storeErr(e){const n=e&&e.name||'',c=e&&e.code,m=String(e&&e.message||'');
  if(n==='QuotaExceededError'||n==='NS_ERROR_DOM_QUOTA_REACHED'||c===22||c===1014||/quota|exceeded/i.test(m))return 'quota';
  if(n==='SecurityError'||c===18||/insecure|denied|disabled/i.test(m))return 'unavailable';return 'other'}
function saveState(storage,key,state){
  if(!storage)return{ok:false,err:'unavailable',msg:'úložisko nie je dostupné'};
  let s;try{s=JSON.stringify(state)}catch(e){return{ok:false,err:'other',msg:String(e&&e.message||e)}}
  try{storage.setItem(key,s);return{ok:true,bytes:s.length,raw:s}}catch(e){return{ok:false,err:storeErr(e),msg:String(e&&e.message||e),bytes:s.length}}}
/* poškodené dáta sa pred prvým prepísaním odložia pod kľúč „<key>:poskodene:<čas>“, aby sa dali zachrániť */
function loadState(storage,key){
  let raw=null;try{raw=storage?storage.getItem(key):null}catch(e){return{state:null,corrupt:false,err:storeErr(e)}}
  if(raw==null)return{state:null,corrupt:false};
  try{const j=JSON.parse(raw);if(j&&typeof j==='object')return{state:j,corrupt:false};throw new Error('neplatný obsah')}
  catch(e){let saved=null;try{saved=key+':poskodene:'+Date.now();storage.setItem(saved,raw)}catch(e2){saved=null}return{state:null,corrupt:true,saved}}}
/* ---------- K3: záloha všetkého do jedného súboru a obnova (nič sa neprepisuje) ---------- */
const BACKUP_FMT='tnc640-zaloha';
function makeBackup(st,appVer){const progs=Object.values(st.progs||{}).filter(p=>!p.deleted).sort((a,b)=>String(a.name).localeCompare(String(b.name)))
    .map(p=>({id:p.id,name:p.name,unit:p.unit,blocks:p.blocks.slice(),updated:p.updated}));
  return JSON.stringify({format:BACKUP_FMT,ver:1,created:new Date().toISOString(),app:appVer||'',progs,tools:st.tools||[],pnts:st.pnts||{}},null,1)}
function parseBackup(txt){let d;try{d=JSON.parse(String(txt).replace(/^\uFEFF/,''))}catch(e){return{ok:false,err:'Súbor nie je záloha aplikácie (nie je to JSON).'}}
  if(!d||d.format!==BACKUP_FMT||!Array.isArray(d.progs))return{ok:false,err:'Súbor nie je záloha tejto aplikácie.'};
  for(const p of d.progs)if(!p||typeof p.name!=='string'||!Array.isArray(p.blocks)||p.blocks.some(b=>typeof b!=='string'))return{ok:false,err:'Záloha je poškodená (chybný program).'};
  return{ok:true,data:d}}
function renameBlocks(blocks,name,unit){const b=blocks.slice();if(/^BEGIN PGM\b/i.test(b[0]||''))b[0]='BEGIN PGM '+name+' '+unit;const l=b.length-1;if(l>0&&/^END PGM\b/i.test(b[l]||''))b[l]='END PGM '+name+' '+unit;return b}
/* nástroj, ktorý sa zhoduje s predvoleným (defs), nie je údaj používateľa – pri obnove ho nahradí nástroj zo zálohy */
const sameTool=(a,b)=>['name','r','r2','a','l','dl','dr','dr2'].every(k=>String(a[k]||'')===String(b[k]||''));
function mergeBackup(st,d,defs){const r={added:0,same:0,copies:0,toolsAdded:0,toolConflicts:0,pntsAdded:0,pntConflicts:0,names:[]};const now=Date.now();
  const live=()=>Object.values(st.progs).filter(p=>!p.deleted);
  const newId=()=>'p'+now.toString(36)+Math.random().toString(36).slice(2,7);
  for(const bp of d.progs){const unit=bp.unit==='INCH'?'INCH':'MM';const ex=live().find(p=>p.name===bp.name);const bj=JSON.stringify(bp.blocks);
    if(ex&&JSON.stringify(ex.blocks)===bj){r.same++;continue}
    // rovnaký obsah už existuje ako kópia z predchádzajúcej obnovy
    if(live().some(p=>p.unit===unit&&JSON.stringify(renameBlocks(bp.blocks,p.name,unit))===JSON.stringify(p.blocks))){r.same++;continue}
    // nedotknutá ukážka nie sú dáta používateľa – nahradí sa programom zo zálohy
    if(ex&&ex.sample&&!ex.dirty){ex.blocks=bp.blocks.slice();ex.unit=unit;ex.updated=now;ex.dirty=true;delete ex.sample;r.added++;r.names.push(ex.name);continue}
    let name=bp.name,blocks=bp.blocks.slice();
    if(ex){let k=1;const base=String(bp.name).slice(0,28);do{name=base+'_Z'+(k>1?k:'');k++}while(live().some(p=>p.name===name));blocks=renameBlocks(blocks,name,unit);r.copies++}else r.added++;
    let id=bp.id&&!st.progs[bp.id]?bp.id:newId();while(st.progs[id])id=newId();
    st.progs[id]={id,name,unit,blocks,updated:now,dirty:true};r.names.push(name)}
  const tools=Array.isArray(d.tools)?d.tools:[];let tc=false;if(!st.tools)st.tools=[];
  for(const t of tools){if(!t||t.t==null)continue;const e=st.tools.find(x=>String(x.t)===String(t.t));
    if(!e){st.tools.push(Object.assign({},t));r.toolsAdded++;tc=true}
    else if(!sameTool(e,t)){if((defs||[]).some(x=>String(x.t)===String(e.t)&&sameTool(x,e))){st.tools[st.tools.indexOf(e)]=Object.assign({},t);r.toolsAdded++;tc=true}else r.toolConflicts++}}
  if(tc){st.tools.sort((a,b)=>(+a.t||0)-(+b.t||0));st.toolsUpd=now}
  const pn=d.pnts&&typeof d.pnts==='object'?d.pnts:{};let pc=false;if(!st.pnts)st.pnts={};
  for(const k in pn){if(!st.pnts[k]){st.pnts[k]=JSON.parse(JSON.stringify(pn[k]));r.pntsAdded++;pc=true}else if(JSON.stringify(st.pnts[k].rows)!==JSON.stringify(pn[k].rows))r.pntConflicts++}
  if(pc)st.pntsUpd=now;return r}
/* pripomenúť zálohu: vlastné programy sa zmenili po poslednej zálohe a tá je staršia ako 7 dní (alebo žiadna) */
function backupDue(st,now){now=now||Date.now();const own=Object.values(st.progs||{}).filter(p=>!p.deleted&&!(p.sample&&!p.dirty));if(!own.length)return false;
  const last=st.lastBackup||0;const changed=own.some(p=>(p.updated||0)>last);return changed&&now-last>7*864e5}
/* ---------- K5: viac kariet nad jedným úložiskom – pred zápisom zlúčiť s tým, čo uložila iná karta ----------
   known = programy, ktoré táto karta videla (chýbajúci známy program = zmazaný v tejto karte);
   tomb = {id: čas zmazania} – zmazanie v inej karte; program upravený neskôr ako zmazanie ostáva */
function mergeStates(mine,disk,known){
  if(!disk||typeof disk!=='object'||!disk.progs)return{state:mine,changed:false};
  const now=Date.now(),T={};const addT=t=>{for(const k in t||{})if(!(T[k]>=t[k]))T[k]=t[k]};addT(disk.tomb);addT(mine.tomb);
  for(const k in T)if(now-T[k]>30*864e5)delete T[k];
  const mp=mine.progs||{},dp=disk.progs,progs={};let changed=false;
  for(const id of new Set(Object.keys(mp).concat(Object.keys(dp)))){const a=mp[id],b=dp[id];
    if(a&&b){if((b.updated||0)>(a.updated||0)){progs[id]=b;changed=true}else progs[id]=a}
    else if(a){if(T[id]!==undefined&&T[id]>=(a.updated||0)){changed=true;continue}if(T[id]!==undefined)delete T[id];progs[id]=a}
    else{if(T[id]!==undefined&&T[id]>=(b.updated||0))continue;if(known&&known.has(id))continue;progs[id]=b;changed=true}}
  const st=Object.assign({},mine,{progs,tomb:T});
  if((disk.toolsUpd||0)>(mine.toolsUpd||0)&&Array.isArray(disk.tools)){st.tools=disk.tools;st.toolsUpd=disk.toolsUpd;changed=true}
  if((disk.pntsUpd||0)>(mine.pntsUpd||0)&&disk.pnts){st.pnts=disk.pnts;st.pntsUpd=disk.pntsUpd;changed=true}
  st.lastBackup=Math.max(mine.lastBackup||0,disk.lastBackup||0)||undefined;st.toolsSeed=Math.max(mine.toolsSeed||0,disk.toolsSeed||0)||undefined;
  if(known)for(const id in progs)known.add(id);
  return{state:st,changed}}
function saveMerged(storage,key,mine,known,lastRaw){let disk=null;
  if(known)for(const id in mine.progs||{})known.add(id);
  try{const raw=storage?storage.getItem(key):null;if(raw&&raw!==lastRaw)disk=JSON.parse(raw)}catch(e){disk=null}
  const m=disk?mergeStates(mine,disk,known):{state:mine,changed:false};
  const r=saveState(storage,key,m.state);return Object.assign(r,{state:m.state,changed:m.changed})}
if(typeof module!=='undefined')Object.assign(module.exports,{saveState,mergeStates,saveMerged,loadState,storeErr,makeBackup,parseBackup,mergeBackup,backupDue,renameBlocks});
