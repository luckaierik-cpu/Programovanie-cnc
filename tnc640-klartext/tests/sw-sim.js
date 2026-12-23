'use strict';
/* Pustí sw.js nad napodobeninou Cache API a siete; výsledok vypíše ako JSON (volá ho sw.test.js, lebo spúšťač testov je synchrónny) */
const fs=require('fs'),path=require('path'),vm=require('vm');
const BASE='https://x.test/app/',code=fs.readFileSync(path.join(__dirname,'..','sw.js'),'utf8');
const abs=r=>new URL(typeof r==='string'?r:r.url,BASE).href,cut=u=>u.split('?')[0];
const mk=(body,ok=true)=>({ok,type:'basic',body,clone(){return mk(body,ok)}});
let net={},online=true,slow=false;const stores=new Map();
function cache(){const m=new Map();return{m,
  async addAll(l){for(const u of l){const r=await fetchX(u);if(!r.ok)throw new Error('addAll '+u);m.set(abs(u),r)}},
  async put(k,r){m.set(abs(k),r)},
  async match(k,o){const u=abs(k);for(const[a,r]of m)if(a===u||(o&&o.ignoreSearch&&cut(a)===cut(u)))return r.clone()}}}
const caches={async open(n){if(!stores.has(n))stores.set(n,cache());return stores.get(n)},async keys(){return[...stores.keys()]},async delete(n){return stores.delete(n)},
  async match(k,o){for(const c of stores.values()){const r=await c.match(k,o);if(r)return r}}};
async function fetchX(r){if(!online)throw new TypeError('offline');if(slow)return new Promise(()=>{});const u=cut(abs(r)).slice(BASE.length);const page=u===''||u==='index.html';return page?mk(net.page):net[u]!==undefined?mk(net[u]):mk('lib')}
function load(src){const H={};const self={addEventListener:(t,f)=>H[t]=f,skipWaiting:async()=>{},clients:{claim:async()=>{}}};
  vm.runInNewContext(src,{self,caches,fetch:fetchX,URL,Promise,location:new URL(BASE+'sw.js'),clearTimeout,setTimeout:(f)=>setTimeout(f,20),
    Request:function(u){this.url=u},Response:{error:()=>mk('chyba',false)}});
  const life=async t=>{let p;H[t]({waitUntil:x=>p=x});await p};
  const nav=async u=>{let p;H.fetch({request:{method:'GET',mode:'navigate',url:BASE+u},respondWith:x=>p=x});const r=await p;await new Promise(z=>setTimeout(z,5));return r&&r.body};
  return{install:async()=>{await life('install');await life('activate')},nav}}
(async()=>{const out={};net={page:'v1'};const s=load(code);await s.install();await s.nav('');
  net={page:'v2','programy/A.H':'PROGRAM'};out.online=await s.nav('');
  online=false;out.offline=await s.nav('');out.offlineIndex=await s.nav('index.html');out.offlineQuery=await s.nav('?x=1');
  online=true;slow=true;out.slaby=await s.nav('');slow=false;
  await s.nav('programy/A.H');online=false;out.poInomSubore=await s.nav('');
  // telefón so starou vyrovnávacou pamäťou v2, kde ostala stará stránka pod adresou './'
  online=true;stores.clear();await caches.open('webcad-v1');const o=await caches.open('tnc640-v2');await o.put('./',mk('stara'));await o.put('./index.html',mk('v1'));
  const n=load(code);await n.install();online=false;out.poPrechode=await n.nav('');out.sklady=[...stores.keys()];
  // starý sklad sa ešte nestihol zmazať a hľadá sa v ňom ako v prvom
  const v3=[...stores];stores.clear();const z=await caches.open('tnc640-v2');await z.put('./index.html',mk('stara'));for(const[k,v]of v3)stores.set(k,v);out.zvysok=await n.nav('');
  console.log(JSON.stringify(out))})().catch(e=>{console.error(e);process.exit(1)});
