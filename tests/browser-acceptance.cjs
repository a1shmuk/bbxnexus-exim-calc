const engine=process.env.BROWSER_ENGINE||'chromium';const browserType=require('playwright-core')[engine];
const {spawn}=require('child_process');const {pathToFileURL}=require('url');const path=require('path');const assert=require('assert');
(async()=>{const server=spawn(process.execPath,['serve.mjs'],{cwd:process.cwd(),env:{...process.env,PORT:'18081'},stdio:'ignore'});let browser;
try {for(let i=0;i<50;i++){try{await fetch('http://127.0.0.1:18081');break}catch{await new Promise(r=>setTimeout(r,100))}}
 browser=await browserType.launch({headless:true,...(engine==='chromium'&&process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{})});
 const page=await browser.newPage({viewport:{width:1440,height:1000}});let errors=[],external=[];
 page.on('pageerror',e=>errors.push(String(e)));page.on('request',r=>{if(!r.url().startsWith('http://127.0.0.1:18081')&&!r.url().startsWith('file:'))external.push(r.url())});
 await page.goto('http://127.0.0.1:18081');await page.locator('#results').getByText('INR 99550.00',{exact:true}).first().waitFor();
 assert((await page.locator('#results').innerText()).includes('INR 141523.87'));console.log('PASS served fictional machine');
 await page.locator('#demo').selectOption('agri');await page.locator('#load').click();assert((await page.locator('#results').innerText()).includes('INR 20.90 / kg'));console.log('PASS mandatory agricultural fixture');
 await page.locator('#lang').click();assert.equal(await page.locator('html').getAttribute('lang'),'mr');await page.locator('#lang').click();console.log('PASS language switch');
 for(const width of [320,360,390,768,1024,1440]){await page.setViewportSize({width,height:900});assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`overflow ${width}`);console.log('PASS viewport '+width)}
 await page.locator('#theme').click();assert.equal(await page.locator('#theme').getAttribute('aria-pressed'),'true');assert(await page.locator('html').evaluate(e=>e.classList.contains('dark')));await page.locator('#lang').click();assert((await page.locator('#theme').innerText()).includes('थीम'));await page.locator('#lang').click();await page.locator('#theme').click();console.log('PASS theme and translation');
 await page.setViewportSize({width:390,height:844});await page.screenshot({path:'docs/evidence/mobile-390.png',fullPage:true});
 await page.setViewportSize({width:1440,height:1000});await page.screenshot({path:'docs/evidence/desktop-1440.png',fullPage:true});
 await page.keyboard.press('Tab');assert(await page.evaluate(()=>document.activeElement.tagName==='BUTTON'||document.activeElement.tagName==='A'||document.activeElement.tagName==='SELECT'));console.log('PASS initial keyboard focus');
 await page.emulateMedia({media:'print'});assert(await page.locator('#editor').isHidden());assert(await page.locator('#results').isVisible());console.log('PASS print CSS');await page.emulateMedia({media:'screen'});
 await page.goto(pathToFileURL(path.resolve('BBXNexus_EXIM_Calc_Offline.html')).href);await page.locator('#results').getByText('INR 99550.00',{exact:true}).first().waitFor();console.log('PASS standalone file');
 assert.deepEqual(errors,[]);assert.deepEqual(external,[]);console.log('PASS no JS exceptions or external requests');
}finally{if(browser)await browser.close();server.kill()}})().catch(e=>{console.error(e);process.exitCode=1});
