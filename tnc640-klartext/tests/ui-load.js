'use strict';
/* Spustí celý index-ový kód (src/*.js) v Node s minimálnou náhradou prehliadača – na testy formulárov.
   innerHTML formulára sa číta tak, ako to vidí prehliadač: hodnoty polí sa berú z atribútu value. */
const fs=require('fs'),path=require('path'),vm=require('vm');
const un=s=>s.replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&amp;/g,'&');
module.exports=ROOT=>{
  const els={};
  const mk=id=>{const base={id,value:'',textContent:'',hidden:false,disabled:false,style:{},dataset:{},scrollTop:0,classList:{add(){},remove(){},toggle(){},contains:()=>false},
      getBoundingClientRect:()=>({left:0,top:0,width:0,height:0,right:0,bottom:0}),querySelector:()=>null,querySelectorAll:()=>[],closest:()=>null,matches:()=>false,
      on:{},addEventListener(t,f){(this.on[t]=this.on[t]||[]).push(f)},removeEventListener(){},setAttribute(){},getAttribute:()=>null,removeAttribute(){},appendChild(){},remove(){},click(){},focus(){},blur(){},scrollIntoView(){},setPointerCapture(){},getContext:()=>new Proxy({},{get:(t,k)=>k==='measureText'?()=>({width:0}):()=>{},set:()=>true}),_h:''};
    Object.defineProperty(base,'innerHTML',{get(){return this._h},set(h){this._h=String(h);let m;const re=/<input\b[^>]*>/g;while((m=re.exec(h))){const i=/\bid="([^"]+)"/.exec(m[0]),v=/\bvalue="([^"]*)"/.exec(m[0]);if(i)get(i[1]).value=v?un(v[1]):''}
      const rt=/<textarea\b[^>]*\bid="([^"]+)"[^>]*>([\s\S]*?)<\/textarea>/g;while((m=rt.exec(h)))get(m[1]).value=un(m[2])}});return base};
  const get=id=>els[id]||(els[id]=mk(id));const noop=()=>{};
  const store={};const ls={getItem:k=>k in store?store[k]:null,setItem:(k,v)=>{store[k]=String(v)},removeItem:k=>{delete store[k]}};
  const document={getElementById:get,querySelector:q=>get('q:'+q),querySelectorAll:()=>[],createElement:()=>mk(''),addEventListener:noop,body:mk('body'),documentElement:mk('html'),head:mk('head'),hidden:false,visibilityState:'visible'};
  const ctx={console,document,localStorage:ls,navigator:{userAgent:'node',platform:'',maxTouchPoints:0},location:{href:'',protocol:'http:',search:'',hash:''},performance,confirm:()=>true,alert:noop,
    setTimeout:()=>0,clearTimeout:noop,setInterval:()=>0,clearInterval:noop,requestAnimationFrame:()=>0,cancelAnimationFrame:noop,getComputedStyle:()=>({getPropertyValue:()=>''}),matchMedia:()=>({matches:false,addEventListener:noop,addListener:noop}),
    ResizeObserver:function(){this.observe=noop;this.disconnect=noop},addEventListener:noop,removeEventListener:noop,devicePixelRatio:1,URL,Blob};
  ctx.MutationObserver=ctx.ResizeObserver;ctx.window=ctx;ctx.self=ctx;vm.createContext(ctx);
  let ui=fs.readFileSync(path.join(ROOT,'src','ui.js'),'utf8');const k=ui.lastIndexOf('})();');ui=ui.slice(0,k)+';window.__ev=s=>eval(s);\n'+ui.slice(k);
  vm.runInContext("const APP_VER='test';"+['cycles.js','engine.js','store.js','edit.js'].map(f=>fs.readFileSync(path.join(ROOT,'src',f),'utf8')).join('\n')+'\n'+ui,ctx,{filename:'ui'});
  /* bez simulácie a kreslenia – tu ide len o text blokov */
  ctx.__ev("runSim=()=>{};renderList=()=>{};renderChk=()=>{};draw=()=>{};saveLocal=()=>{};fitView=()=>{}");
  return{ev:ctx.__ev,ctx,el:get,src:ui};
};
