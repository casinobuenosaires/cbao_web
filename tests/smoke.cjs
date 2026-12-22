const { chromium } = require('playwright');
const assert = require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH || '/usr/bin/chromium',args:['--no-sandbox']});
 try {
  for(const viewport of [{width:1440,height:900},{width:390,height:844},{width:320,height:568},{width:844,height:390}]){
   const page=await browser.newPage({viewport});await page.goto('http://127.0.0.1:8765/');
   const notice=page.locator('cba-age-notice');
   await notice.waitFor();
   const expanded=await notice.locator('.banner').boundingBox();
   assert(Math.abs(expanded.height-viewport.height*.15)<1);
   const overflow=await notice.locator('.banner').evaluate(el=>el.scrollHeight>el.clientHeight+1);
   assert(!overflow,'banner overflow at '+JSON.stringify(viewport));
   await notice.getByRole('button',{name:'Minimizar aviso'}).click();
   assert(await notice.locator('.compact').count());
   assert(await page.locator('#visibility').innerText()==='Estado: Minimizado');
   await page.locator('#route').selectOption('home');assert.equal(await notice.count(),0);
   await page.locator('#route').selectOption('game');assert(await notice.locator('.compact').count());
   await page.clock.install();await page.clock.fastForward(11000);
   assert.equal(await notice.locator('.compact').count(),0);
   await page.locator('#duration').selectOption('1800');
   await notice.getByRole('button',{name:'Minimizar aviso'}).click();
   assert((await page.evaluate(()=>window.CBAAviso18.state().remainingSeconds))>=1799);
   await page.clock.fastForward(1801000);assert.equal(await notice.locator('.compact').count(),0);
   console.log('PASS',viewport,expanded.height);
   await page.close();
  }
  const page=await browser.newPage({viewport:{width:390,height:844}});
  // Mock only the document request; never contact the real platform.
  const url='https://caba.casinobuenosairesonline.bet.ar/es-ar/game/test';
  await page.route('https://caba.casinobuenosairesonline.bet.ar/**', r=>r.fulfill({contentType:'text/html',body:'<!doctype html><html><body>test</body></html>'}));
  await page.goto(url);await page.addScriptTag({path:'aviso-18/banner.js'});
  assert.equal(await page.locator('cba-age-notice').count(),1);
  await page.evaluate(()=>history.pushState({},'', '/es-ar/home'));await page.evaluate(()=>window.CBAAviso18.refresh());
  assert.equal(await page.locator('cba-age-notice').count(),0);
  await page.evaluate(()=>history.pushState({},'', '/es-ar/game/example'));await page.evaluate(()=>window.CBAAviso18.refresh());
  assert.equal(await page.locator('cba-age-notice').count(),1);
  await page.addScriptTag({path:'aviso-18/banner.js'});assert.equal(await page.locator('cba-age-notice').count(),1);
  console.log('PASS routing and duplicate guard');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
