const { chromium } = require('playwright');
const assert = require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH,args:['--no-sandbox']});
 try {
  const page=await browser.newPage();
  const errors=[]; page.on('pageerror',e=>errors.push(e.message));
  const base=process.env.BASE_URL||'http://127.0.0.1:4321';
  const paths=['/','/work/','/work/sawa/','/work/petsense/','/about/','/contact/','/resume/','/design-system/','/404.html'];
  for(const width of [320,390,768,1024,1440]){
   await page.setViewportSize({width,height:900});
   for(const path of paths){
    const response=await page.goto(base+path);
    assert.equal(response.status(),200,path);
    await page.evaluate(async()=>{await document.fonts.load('16px "Geist Variable"');await document.fonts.load('16px "Geist Mono Variable"');await document.fonts.ready;});
    assert.equal(await page.locator('h1').count(),1,path);
    const view=await page.evaluate(()=>({overflow:document.documentElement.scrollWidth>innerWidth+1,fonts:document.fonts.check('16px "Geist Variable"')&&document.fonts.check('16px "Geist Mono Variable"'),loaded:[...document.fonts].some(f=>f.family==='Geist Variable'&&f.status==='loaded')&&[...document.fonts].some(f=>f.family==='Geist Mono Variable'&&f.status==='loaded')}));
    assert(!view.overflow,width+' '+path+' overflow');
    assert(view.fonts,width+' '+path+' font check');
    if(path==='/work/'||path==='/')assert(view.loaded,width+' '+path+' font loading');
    if(path.includes('/work/')&&path!='/work/'){
     const links=await page.locator('.case-sidebar a').evaluateAll(xs=>xs.map(a=>a.hash));
     assert.equal(links.length,11,path);for(const hash of links)assert(await page.locator(hash).count(),path+hash);
    }
   }
   console.log('PASS all 9 routes at '+width+'px');
  }
  await page.setViewportSize({width:390,height:844});
  await page.goto(base+'/work/sawa/');
  const open=page.getByRole('button',{name:'Open navigation'});await open.click();
  assert(await page.locator('dialog').evaluate(d=>d.open));
  assert.equal(await open.getAttribute('aria-expanded'),'true');
  assert.equal(await page.evaluate(()=>document.activeElement.getAttribute('aria-label')),'Close navigation');
  await page.keyboard.press('Escape');await page.waitForFunction(()=>!document.querySelector('dialog').open && document.querySelector('.drawer-toggle').getAttribute('aria-expanded')==='false');
  assert.equal(await open.getAttribute('aria-expanded'),'false');
  assert(await open.evaluate(e=>document.activeElement===e));
  await open.click();await page.getByRole('navigation',{name:'Mobile navigation'}).getByRole('link',{name:'About'}).click();
  await page.waitForURL('**/about/');
  console.log('PASS drawer keyboard, focus, navigation');
  await page.goto(base+'/contact/'); assert((await page.getByRole('link',{name:'Send an email'}).getAttribute('href')).startsWith('mailto:'));
  await page.goto(base+'/resume/'); assert(await page.getByRole('link',{name:'Download PDF'}).getAttribute('download') !== null); assert.equal((await page.request.get(base+'/docs/Nooraldeen_Alnasarat_Resume.pdf')).status(),200);
  await page.goto(base+'/work/sawa/'); await page.locator('.case-sidebar a').nth(3).click();assert(page.url().includes('#system-architecture'));
  assert.deepEqual(errors,[]);
  console.log('PASS contact and resume links, anchor navigation, no JS exceptions');
 } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
