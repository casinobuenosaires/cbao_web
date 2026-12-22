const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const code=fs.readFileSync('aviso-18/banner.js','utf8');
function harness(origin,pathname,demo=false) {
 let now=1000,scheduled=[],storage=new Map();
 const make=()=>({children:[],style:{setProperty(){}},attrs:{},classList:{toggle(k,v){this[k]=v}},setAttribute(k,v){this.attrs[k]=v},addEventListener(k,v){this[k]=v},append(...x){for(const e of x){e.isConnected=true;this.children.push(e)}},appendChild(e){this.append(e)},attachShadow(){this.shadow=make();return this.shadow},remove(){this.isConnected=false}});
 const document={currentScript:{dataset:{cbaDemo:String(demo)}},readyState:'complete',body:make(),createElement:make,addEventListener(){}};
 const window={addEventListener(){}},location={origin,pathname};
 const context=vm.createContext({document,window,location,Date:{now:()=>now},sessionStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)},clearTimeout:id=>{if(id)id.cancelled=true},setTimeout:(f,ms)=>{const t={f,at:now+ms};scheduled.push(t);return t}});
 vm.runInContext(code,context);
 return {window,location,document,context,advance(ms){now+=ms;const old=scheduled;scheduled=[];old.filter(t=>!t.cancelled&&t.at<=now).forEach(t=>t.f())},button(){const host=document.body.children.filter(x=>x.isConnected).at(-1);return host.shadow.children[1].children[3]}};
}
let a=harness('https://caba.casinobuenosairesonline.bet.ar','/es-ar/game/demo');
assert.equal(a.window.CBAAviso18.state().visible,true);
assert.equal(a.window.CBAAviso18.state().minimized,false);
a.button().click();assert.equal(a.window.CBAAviso18.state().remainingSeconds,1800);
a.location.pathname='/es-ar/home';a.window.CBAAviso18.refresh();assert.equal(a.window.CBAAviso18.state().visible,false);
a.location.pathname='/es-ar/game/demo2';a.window.CBAAviso18.refresh();assert.equal(a.window.CBAAviso18.state().minimized,true);
a.advance(1800000);assert.equal(a.window.CBAAviso18.state().minimized,false);
vm.runInContext(code,a.context);assert.equal(a.document.body.children.filter(x=>x.isConnected).length,1);
assert.equal(harness('https://example.com','/es-ar/game/demo').window.CBAAviso18.state().visible,false);
let b=harness('null','/index.html',true);b.button().click();assert.equal(b.window.CBAAviso18.state().remainingSeconds,10);b.advance(10000);assert.equal(b.window.CBAAviso18.state().minimized,false);
b.window.CBAAviso18.demo.setRoute(false);assert.equal(b.window.CBAAviso18.state().visible,false);
console.log('PASS: production route, 30m timer, route persistence, duplicate guard, foreign host, demo 10s, hide');
