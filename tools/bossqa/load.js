const {JSDOM,ResourceLoader,VirtualConsole}=require('jsdom');
const fs=require('fs'),path=require('path');
const ROOT=process.env.ROOT||'/home/claude/potatorpg';
class L extends ResourceLoader{fetch(url,opt){
  if(url.startsWith('http://localhost/')){let p=decodeURIComponent(url.replace('http://localhost/','').split('?')[0]);const f=path.join(ROOT,p);
    if(/\.(js)$/.test(f)&&fs.existsSync(f))return Promise.resolve(fs.readFileSync(f));return Promise.resolve(Buffer.from(''));}
  return Promise.resolve(Buffer.from(''));}}
module.exports=function load(K=25,page='test/index.html'){return new Promise(res=>{
 const errs=[];const vc=new VirtualConsole();vc.on('jsdomError',e=>{errs.push(String(e.message||e).slice(0,300))});vc.on('error',()=>{});
 const html=fs.readFileSync(ROOT+'/'+page,'utf8');
 const dom=new JSDOM(html,{url:'http://localhost/'+page.replace('index.html',''),runScripts:'dangerously',resources:new L(),pretendToBeVisual:true,virtualConsole:vc,
  beforeParse(w){w.HTMLCanvasElement.prototype.getContext=function(){const cvE=this;return new Proxy({},{get:(t,k)=>k==='canvas'?cvE:k==='getTransform'?()=>({a:1,b:0,c:0,d:1,e:0,f:0,transformPoint:p=>({x:(p&&p.x)||0,y:(p&&p.y)||0}),inverse(){return this}}):k==='measureText'?()=>({width:10}):(k==='getImageData'||k==='createImageData')?((a,b)=>({data:new Uint8ClampedArray(Math.max(4,(+a||1)*(+b||1)*4)),width:+a||1,height:+b||1})):k==='createLinearGradient'||k==='createRadialGradient'||k==='createPattern'?()=>({addColorStop(){}}):(typeof k==='string'?(t[k]!==undefined?t[k]:function(){}):undefined),set:(t,k,v)=>{t[k]=v;return true}})};
   w.Audio=function(){return{play(){return Promise.resolve()},pause(){},addEventListener(){}}};w.HTMLMediaElement.prototype.play=function(){return Promise.resolve()};
   w.matchMedia=()=>({matches:false,addListener(){},addEventListener(){}});w.scrollTo=()=>{};w.alert=()=>{};w.confirm=()=>true;w.prompt=()=>null;
   w.Image=class{constructor(){this.complete=true;this.naturalWidth=32;this.naturalHeight=32;this.width=32;this.height=32}set src(v){this._s=v;setTimeout(()=>{try{this.onload&&this.onload()}catch(e){}},0)}get src(){return this._s}decode(){return Promise.resolve()}};
   const st=w.setTimeout.bind(w),si=w.setInterval.bind(w),pn=w.performance.now.bind(w.performance);
   w.setTimeout=(f,ms,...a)=>st(f,(ms||0)/K,...a);w.setInterval=(f,ms,...a)=>si(f,Math.max(1,(ms||0)/K),...a);
   const t0=pn();w.performance.now=()=>t0+(pn()-t0)*K;
   w.requestAnimationFrame=f=>st(()=>f(w.performance.now()),16);w.cancelAnimationFrame=()=>{};
   w.DOMPoint=class{constructor(x=0,y=0,z=0,ww=1){this.x=x;this.y=y;this.z=z;this.w=ww}matrixTransform(){return this}};w.DOMMatrix=class{constructor(){this.a=1;this.b=0;this.c=0;this.d=1;this.e=0;this.f=0}transformPoint(p){return p}inverse(){return this}};w.onerror=(m)=>{errs.push('onerror '+m)};w.__errs=errs;}});
 dom.window.addEventListener('load',()=>setTimeout(()=>res(dom.window),800));});}
