/* ---------- ukladanie stavu do localStorage (testovateľné bez prehliadača: storage = objekt s getItem/setItem) ---------- */
/* K4: zápis vráti výsledok namiesto tichého zlyhania; err: quota (plné úložisko) | unavailable (zakázané, súkromný režim) | other */
function storeErr(e){const n=e&&e.name||'',c=e&&e.code,m=String(e&&e.message||'');
  if(n==='QuotaExceededError'||n==='NS_ERROR_DOM_QUOTA_REACHED'||c===22||c===1014||/quota|exceeded/i.test(m))return 'quota';
  if(n==='SecurityError'||c===18||/insecure|denied|disabled/i.test(m))return 'unavailable';return 'other'}
function saveState(storage,key,state){
  if(!storage)return{ok:false,err:'unavailable',msg:'úložisko nie je dostupné'};
  let s;try{s=JSON.stringify(state)}catch(e){return{ok:false,err:'other',msg:String(e&&e.message||e)}}
  try{storage.setItem(key,s);return{ok:true,bytes:s.length}}catch(e){return{ok:false,err:storeErr(e),msg:String(e&&e.message||e),bytes:s.length}}}
/* poškodené dáta sa pred prvým prepísaním odložia pod kľúč „<key>:poskodene:<čas>“, aby sa dali zachrániť */
function loadState(storage,key){
  let raw=null;try{raw=storage?storage.getItem(key):null}catch(e){return{state:null,corrupt:false,err:storeErr(e)}}
  if(raw==null)return{state:null,corrupt:false};
  try{const j=JSON.parse(raw);if(j&&typeof j==='object')return{state:j,corrupt:false};throw new Error('neplatný obsah')}
  catch(e){let saved=null;try{saved=key+':poskodene:'+Date.now();storage.setItem(saved,raw)}catch(e2){saved=null}return{state:null,corrupt:true,saved}}}
if(typeof module!=='undefined')Object.assign(module.exports,{saveState,loadState,storeErr});
