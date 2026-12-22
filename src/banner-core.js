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
