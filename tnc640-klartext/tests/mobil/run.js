#!/usr/bin/env node
/* Testy v emulácii Androidu (Chromium cez Playwright): node tests/mobil/run.js [filter]
   Každý súbor *.mob.js vráti zoznam [názov, veľkosti, async ({p,c,h,size})=>{}]. Bez Playwrightu sa testy preskočia. */
'use strict';
const http=require('http'),fs=require('fs'),path=require('path'),os=require('os');
let pw;try{pw=require('playwright')}catch(e){console.log('Playwright nie je nainštalovaný – testy v emulácii preskočené');process.exit(0)}
const ROOT=path.join(__dirname,'..','..');
/* telefón na výšku a na šírku; výška je bez lišty Chrome a stavového riadku (najhorší prípad = karta v prehliadači) */
const SIZES={p360:[360,640],p384:[384,725],p412:[412,785],l360:[640,280],l384:[832,304],l412:[915,332]};
const UA='Mozilla/5.0 (Linux; Android 16; SM-S948B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Mobile Safari/537.36';
const TYPES={'.html':'text/html; charset=utf-8','.js':'text/javascript','.webmanifest':'application/manifest+json','.png':'image/png','.woff2':'font/woff2','.css':'text/css'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);if(u.endsWith('/'))u+='index.html';const f=path.join(ROOT,path.normalize(u));if(!f.startsWith(ROOT)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end()}
  r.writeHead(200,{'content-type':TYPES[path.extname(f)]||'text/plain'});r.end(fs.readFileSync(f))});
const helpers=require('./helpers');
(async()=>{await new Promise(r=>srv.listen(0,r));const url='http://localhost:'+srv.address().port+'/';const flt=process.argv[2]||'';
  const b=await pw.chromium.launch();const jobs=[];
  for(const f of fs.readdirSync(__dirname).filter(f=>/\.mob\.js$/.test(f)).sort())for(const[name,sizes,fn]of require(path.join(__dirname,f)))for(const s of sizes){const full=f.replace('.mob.js','')+' › '+name+' ['+s+']';if(!flt||full.includes(flt))jobs.push({full,s,fn})}
  let ok=0,bad=0;const res=[];
  const one=async j=>{const[w,h]=SIZES[j.s];const opt={viewport:{width:w,height:h},deviceScaleFactor:1,isMobile:true,hasTouch:true,userAgent:UA,acceptDownloads:true};const c=await b.newContext(opt);await c.route(/googleapis|gstatic|cdnjs/,r=>r.abort());c.setDefaultTimeout(8000);
    const errs=[];const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));let e1=null;
    try{await p.goto(url);await p.waitForSelector('#list .row');await j.fn({p,c,b,url,opt,size:j.s,w,h:helpers(p),ROOT});if(errs.length)throw new Error('chyba JS: '+errs[0])}catch(e){e1=e}
    if(e1){bad++;console.log('  ZLE  '+j.full+'\n       '+String(e1.message||e1).split('\n').slice(0,14).join('\n       '));if(process.env.SHOT)await p.screenshot({path:path.join(process.env.SHOT,j.full.replace(/[^\w]+/g,'_')+'.png')}).catch(()=>{})}else{ok++;console.log('  OK   '+j.full)}
    await c.close()};
  const q=jobs.slice();await Promise.all(Array.from({length:Math.max(2,Math.min(4,os.cpus().length))},async()=>{while(q.length)await one(q.shift())}));
  await b.close();srv.close();console.log(`\n${ok} OK, ${bad} ZLE`);process.exit(bad?1:0)})();
