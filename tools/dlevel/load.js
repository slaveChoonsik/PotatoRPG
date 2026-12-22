// Load the game's test page in jsdom and expose window.__ev
const {JSDOM,ResourceLoader,VirtualConsole}=require('jsdom');
const fs=require('fs'),path=require('path');
const ROOT=path.resolve(__dirname,'../..');
class L extends ResourceLoader{fetch(url,opt){
  if(url.startsWith('http://localhost/')){let p=decodeURIComponent(url.replace('http://localhost/','').split('?')[0]);const f=path.join(ROOT,p);
    if(/\.(js)$/.test(f)&&fs.existsSync(f))return Promise.resolve(fs.readFileSync(f));return Promise.resolve(Buffer.from(''));}
  return Promise.resolve(Buffer.from(''));}}
module.exports=function load(){return new Promise(res=>{
 const vc=new VirtualConsole();vc.on('jsdomError',e=>{if(process.env.V)console.error('ERR',e.message)});vc.on('error',()=>{});
 const html=fs.readFileSync(ROOT+'/test/index.html','utf8');
 const dom=new JSDOM(html,{url:'http://localhost/test/',runScripts:'dangerously',resources:new L(),pretendToBeVisual:true,virtualConsole:vc,
  beforeParse(w){w.HTMLCanvasElement.prototype.getContext=function(){return new Proxy({},{get:(t,k)=>k==='measureText'?()=>({width:10}):k==='getImageData'?()=>({data:new Uint8ClampedArray(4)}):k==='createLinearGradient'||k==='createRadialGradient'||k==='createPattern'?()=>({addColorStop(){}}):(typeof k==='string'?(t[k]!==undefined?t[k]:function(){}):undefined),set:(t,k,v)=>{t[k]=v;return true}})};
   w.Audio=function(){return{play(){return Promise.resolve()},pause(){},addEventListener(){}}};w.HTMLMediaElement.prototype.play=function(){return Promise.resolve()};
   w.matchMedia=()=>({matches:false,addListener(){},addEventListener(){}});w.scrollTo=()=>{};w.alert=()=>{};w.confirm=()=>true;
   w.Image=class{constructor(){this.complete=true;this.naturalWidth=32;this.naturalHeight=32;this.width=32;this.height=32}set src(v){this._s=v}get src(){return this._s}};
   w.requestAnimationFrame=()=>0;w.cancelAnimationFrame=()=>{};}});
 dom.window.addEventListener('load',()=>setTimeout(()=>res(dom.window),500));});}
