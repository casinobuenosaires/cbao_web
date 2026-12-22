/* CBA Aviso +18 v1.0.1 · Activo solo en juegos */
(function(){
const CONFIG = Object.freeze({
  enabled: true,
  origin: 'https://caba.casinobuenosairesonline.bet.ar',
  pathPrefix: '/es-ar/game/',
  height: '15dvh',
  heightFallback: '15vh',
  reopenSeconds: 1800,
  collapsible: true,
  storageKey: 'cba-aviso18-v1-until',
  message: 'Los juegos de apuestas en línea pueden generar problemas en tu salud',
  legal: 'El jugar compulsivamente es perjudicial para la salud.'
});

const STYLES = ":host {\n  all: initial; display:block; position:fixed; z-index:2147483647;\n  left:0; right:0; bottom:0; box-sizing:border-box; color:#fff;\n  font-family:'Encode Sans',Arial,sans-serif; color-scheme:dark;\n}\n* {box-sizing:border-box}\n.banner {\n  position:relative; height:var(--cba-height-fallback,15vh); height:var(--cba-height,15dvh);\n  width:100%; background:#000; color:#fff; display:flex;\n  flex-direction:column; justify-content:center; align-items:center;\n  gap:clamp(2px,.45vh,5px); padding:3px 42px; text-align:center;\n}\n.age {\n  display:block; flex:none; width:clamp(22px,4.2vh,52px);\n  aspect-ratio:1; height:auto; object-fit:contain;\n}\n.message {font-family:'Agrandir Extended','Encode Sans',Arial,sans-serif;\n  font-size:clamp(11px,1.8vh,23px); font-weight:800; line-height:1.12;\n  margin:0; max-width:650px}\n.legal {width:min(100%,600px); border-top:1px solid #aaa; padding-top:2px;\n  font-size:clamp(9px,1.15vh,13px); line-height:1.12; letter-spacing:.01em}\n.toggle {position:absolute; right:4px; top:3px; width:36px; height:36px; border:0;\n  background:transparent; color:white; cursor:pointer; display:grid; place-items:center;\n  border-radius:4px; padding:0}\n.toggle:focus-visible {outline:2px solid white; outline-offset:-3px}\n.toggle svg {width:18px;height:18px}\n.banner.compact {height:auto; min-height:36px; padding:5px 42px; flex-direction:row; gap:9px}\n.compact .age {width:25px}\n.compact .message {font-size:11px; line-height:1.2}\n.compact .legal {display:none}\n.compact .toggle {top:50%;transform:translateY(-50%)}\n@media (max-height:500px) and (orientation:landscape) {\n  .banner:not(.compact) {flex-direction:row;gap:10px;padding:2px 42px}\n  .banner:not(.compact) .legal {width:auto;border-top:0;border-left:1px solid #aaa;padding:0 0 0 9px}\n}\n@media (max-width:360px) {.banner {padding-left:30px;padding-right:38px}.compact .message{font-size:10px}}\n";
const AGE_IMAGE = "data:image/webp;base64,UklGRgQFAABXRUJQVlA4WAoAAAAwAAAAPQAAPAAASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZBTFBIqwIAAAFvoKhtG6gQjm2v8Ec6EhGR8h8+zIKyrG2HBOktMyPa1k5jrNy2V2PbtnauiLHbu4pp7yaibeQwC1mVz9X8ykuI6P8EyHfpj3/CsS9WK+cfM+w7puWx4AK+68ImDPFfH3QeIP717bd/umwwM2APwLMlmY+nQFzxujGDeKGcE84DHa8+xNPlex6Y6fEIMFPeE4ZwrODqwwsKXJpBy7EV4lKIDsMOxxm4XeEp1CwTxsTFHL6GTZZP4A7lOSYuGAlUcjkFdWNMR/4rV5aMG+E6SY/AHMcjUF6QQlyVpAE7JJ2EqmM3lE8DdIyTUJR67Jf9xiGURwYlSY9AQ0p50LYUYArWuiRlzNEEaHuthP0XoGX0eVGPQDVk7m6IjFPs0NdQDIm+dnwNOskx2Ses7MMbEL3i2Arl/+gYS1eWpQSe8JoAtYQHjX+ILCu9NKYx4M6g6z6BpiWlNSDyK2fsOA91y4AorA8QFy19opSmtGxlwqaVU4yvjY2yJkQjI8HcZBw1jhVcg5ApGTFQ84n8VsJ1Z6FlGTj2dUfs796WwBMQvQKRq8edkvQPkZTAG9B+BK6zpLQTHgxqLoVNlozmP3TyWwCNQxwLaj/ieASqn0BR0u5u0zX3FYiMr6G4FGpyJvAE7Djr+JdYymh73Yq1aQzoSENe9CqPLVVJEzKuk/4j9jtj7JCkV6ApfQ01x75utzThEhyrGqegLC2Aax325StlTdkvSSn7A5yPwCbjFNRzOQMNYyu8mMeEjLhgKIVqDodhk6yH4cWwCWOo2iZkUAs6AzvkPAP7iwGPAA3XjRm84HfjCHbI8zDwgs+CFKj6TEiBD4qOR0bARnlvzYD4npKkZT8B7Cj46Rusf3THmHFFofsszni6wr/NPI5NU55bLzneLynn7Z92u92np8gbAFZQOCBiAAAAEAcAnQEqPgA9AD5pKJBFpCKhmf80AEAGhLSACvAP4B+AH6AfqrVfo3k5pE9tgGQXVftb2y9jJaCP3sXjEdGlAwAA/vIZf/5aH//LD///lYlKjI/5ACjFAQOEMvFcgs3DAAA=";
(function(){
  'use strict';
  var current = document.currentScript;
  if (window.CBAAviso18) { window.CBAAviso18.refresh(); return; }
  // Demo only on an explicitly marked script outside the production origin.
  var demo = location.origin !== CONFIG.origin && current && current.dataset.cbaDemo === 'true';
  var demoRoute = true, seconds = demo ? 10 : CONFIG.reopenSeconds;
  var key = CONFIG.storageKey + (demo ? '-demo' : '');
  var host, panel, button, message, timer, memoryUntil = 0, renderedState;
  function allowed(){return CONFIG.enabled && (demo ? demoRoute :
    location.origin === CONFIG.origin && location.pathname.indexOf(CONFIG.pathPrefix) === 0);}
  function read(){try{return Number(sessionStorage.getItem(key)) || 0;}catch(e){return memoryUntil;}}
  function write(value){memoryUntil=value;try{sessionStorage.setItem(key,String(value));}catch(e){}}
  function mount(){
    host=document.createElement('cba-age-notice'); host.id='cba-aviso-18';
    var shadow=host.attachShadow({mode:'open'});
    var style=document.createElement('style');style.textContent=STYLES;shadow.appendChild(style);
    panel=document.createElement('aside');panel.className='banner';panel.setAttribute('aria-label','Restricción de edad');
    panel.style.setProperty('--cba-height-fallback',CONFIG.heightFallback);
    panel.style.setProperty('--cba-height',CONFIG.height);
    var age=document.createElement('img');age.className='age';age.src=AGE_IMAGE;age.alt='+18';
    message=document.createElement('p');message.className='message';message.textContent=CONFIG.message;
    var legal=document.createElement('div');legal.className='legal';legal.textContent=CONFIG.legal;
    button=document.createElement('button');button.type='button';button.className='toggle';
    button.addEventListener('click',function(){write(read()>Date.now()?0:Date.now()+seconds*1000);refresh();});
    panel.append(age,message,legal);if(CONFIG.collapsible)panel.append(button);
    shadow.appendChild(panel);document.body.appendChild(host);renderedState=undefined;
  }
  function remove(){if(host)host.remove();host=null;renderedState=undefined;}
  function refresh(){
    clearTimeout(timer);
    if(!allowed()){remove();return;}
    if(!document.body)return;
    if(!host||!host.isConnected)mount();
    var left=CONFIG.collapsible?read()-Date.now():0, compact=left>0;
    if(renderedState!==compact){
      panel.classList.toggle('compact',compact);
      // Keep the prohibition visible even in compact mode.
      message.textContent=CONFIG.message;
      button.setAttribute('aria-label',compact?'Desplegar aviso':'Minimizar aviso');
      button.setAttribute('aria-expanded',String(!compact));
      button.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="'+(compact?'M6 15l6-6 6 6':'M6 9l6 6 6-6')+'"/></svg>';
      renderedState=compact;
    }
    if(compact)timer=setTimeout(refresh,Math.max(1,left));
    else if(read())write(0);
  }
  window.CBAAviso18={refresh:refresh, state:function(){return {visible:allowed(),minimized:allowed()&&read()>Date.now(),remainingSeconds:Math.max(0,Math.ceil((read()-Date.now())/1000))};}};
  if(demo)window.CBAAviso18.demo={
    setRoute:function(v){demoRoute=!!v;refresh();},
    setSeconds:function(v){seconds=v===1800?1800:10;write(0);refresh();},
    reset:function(){write(0);refresh();}
  };
  window.addEventListener('popstate',refresh);
  window.addEventListener('pageshow',refresh);
  document.addEventListener('visibilitychange',refresh);
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',refresh,{once:true});
  else refresh();
})();

})();
