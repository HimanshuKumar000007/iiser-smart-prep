// node tests/pyq_conversion_resources.browser.cjs http://127.0.0.1:4873
// Public navigation in isolated contexts only. Never send credentials or attempt data.
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const origin = new URL(process.argv[2]);
assert.ok(['localhost','127.0.0.1'].includes(origin.hostname));
const url = origin.origin + '/pyqs/pyq';
const faults = [];
async function open(browser, options={}) {
  const page=await browser.newPage({serviceWorkers:'block',reducedMotion:'reduce',
    viewport:{width:1366,height:768},...options});
  page.setDefaultTimeout(10000);
  page.on('pageerror',e=>faults.push(e.message));
  page.on('response',r=>{if(r.status()>=400) faults.push(r.url())});
  await page.route('**/*',route=>{
    const request=route.request(), u=new URL(request.url());
    if(request.method()!=='GET' || /^\/(api|dashboard-react)(\/|$)|start_test|verify-payment/.test(u.pathname)){
      faults.push(request.method()+' '+u.pathname);
      return route.abort();
    }
    if(u.origin!==origin.origin){
      faults.push('External request '+u.origin);
      return route.abort();
    }
    return route.continue();
  });
  await page.goto(url);
  await page.evaluate(()=>document.fonts.ready.then(()=>true));
  return page;
}
async function steps(p) {
  const buttons=p.locator('.prep-step h3 button');
  assert.deepEqual(await p.locator('.step-number').allTextContents(),['01','02','03','04','05']);
  assert.equal(await buttons.count(),5);
  for(const i of [0,1,2,3,4,0]){
    if(await buttons.nth(i).getAttribute('aria-expanded')!=='true') await buttons.nth(i).click();
    assert.equal(await p.locator('.step-panel:visible').count(),1);
    const id='step-panel-'+(i+1);
    assert.equal(await buttons.nth(i).getAttribute('aria-controls'),id);
    assert.ok(await p.isVisible('#'+id));
  }
}

async function explore(p) {
  const storage=()=>p.evaluate(()=>[JSON.stringify(localStorage),JSON.stringify(sessionStorage)]);
  const initial=await storage();
  await p.click('.sp-ctas a[href="#paper-library"]');
  await p.click('#iat-2023 h3 a');
  await p.waitForURL(url+'#iat-2023');
  await p.click('[data-step="1"]');
  assert.equal(await p.textContent('#mini-position'),'2 / 12');
  await steps(p);
  await p.click('#step-panel-1 a');
  await p.waitForURL(url+'#paper-library');
  await p.locator('#step-heading-1 button').focus();
  await p.keyboard.press('ArrowDown');
  await p.keyboard.press('Enter');
  assert.ok(await p.isVisible('#step-panel-2'));
  await p.keyboard.press('Tab');
  assert.ok(await p.locator('.mistake-types summary').evaluate(e=>e===document.activeElement));
  await p.keyboard.press('Space');
  assert.ok(await p.isVisible('.mistake-types p'));
  await p.keyboard.press('Tab');
  assert.match(await p.evaluate(()=>document.activeElement.pathname),/motion-in-straight-line/);
  await p.locator('#step-heading-2 button').press('End');
  await p.keyboard.press('Space');
  assert.ok(await p.isVisible('#step-panel-5'));
  await p.locator('#step-heading-5 button').press('Home');
  await p.keyboard.press('Enter');
  assert.ok(await p.isVisible('#step-panel-1'));
  await p.locator('#review-tab-mistake').press('ArrowRight');
  assert.ok(await p.isVisible('#review-solution'));
  await p.keyboard.press('End');
  assert.ok(await p.isVisible('#review-revision'));
  await p.keyboard.press('Home');
  assert.ok(await p.isVisible('#review-mistake'));
  await p.locator('#product-experience .review-actions a').last().focus();
  await p.keyboard.press('Tab');
  for(let i=0;i<4;i++) {
    assert.ok(await p.evaluate(()=>!!document.activeElement.closest('#related-resources .product')));
    await p.keyboard.press('Tab');
  }
  const summaries=p.locator('#faq summary');
  assert.equal(await summaries.count(),11);
  for(let i=0;i<11;i++) {
    await summaries.nth(i).press('Enter');
    assert.ok(await p.locator('#faq details p').nth(i).isVisible());
    await p.keyboard.press('Space');
    assert.ok(await p.locator('#faq details p').nth(i).isHidden());
  }
  assert.deepEqual(await storage(), initial);
  assert.equal(await p.getAttribute('#review-start','href'),'/login?mode=signup');
  await summaries.nth(1).click();
  assert.match(await p.textContent('#faq details[open]'),/free SmartPrep account.*Pro Pass/);
  await p.click('#start-paper');
  assert.equal(await p.locator('dialog[open]').count(),1);
  const target=new URL(await p.getAttribute('#access-continue','href'),origin);
  assert.equal(target.origin,origin.origin);
  assert.equal(target.pathname,'/login');
  assert.equal(target.searchParams.get('mode'),'signup');
  assert.equal(target.searchParams.get('redirect'),'/pyqs/pyq#iat-2017');
  assert.ok(await p.isHidden('#access-plans'));
  await p.keyboard.press('Escape');
  assert.equal(await p.evaluate(()=>document.activeElement.id),'start-paper');
  await p.click('#start-practice a[href="#paper-library"]');
  await p.waitForURL(url+'#paper-library');
  console.log('Paper, preview, five steps, keyboard, answer review, links, FAQs, guest return and isolated storage passed');
}

async function returning(p) {
  // A hint selects the dashboard route. This page cannot establish a plan or a valid session.
  await p.evaluate(()=>{localStorage.IAT_TOKEN='local-navigation-only';});
  await p.reload();
  assert.equal(await p.getAttribute('#review-start','href'),'/dashboard-react/');
  assert.equal(await p.getAttribute('#start-paper','href'),'/dashboard-react/?returnTo=pyqs');
  assert.match(await p.textContent('#start-paper'),/Open PYQ library/);
  assert.match(await p.textContent('#start-copy'),/Choose IAT 2017/);
  await p.click('#iat-2024 [data-practise]');
  assert.ok(await p.isHidden('#access-account'));
  assert.match(await p.textContent('#access-note'),/Pro Pass/);
  assert.equal(await p.getAttribute('#access-continue','href'),'/dashboard-react/?returnTo=pyqs');
  await p.keyboard.press('Escape');
  await p.evaluate(()=>{localStorage.removeItem('IAT_TOKEN');window.dispatchEvent(new Event('storage'));});
  assert.equal(await p.getAttribute('#start-paper','href'),'#iat-2017');
  assert.equal(await p.getAttribute('#review-start','href'),'/login?mode=signup');
  console.log('Local returning-session navigation and sign-out reset passed. No account or entitlement checks performed.');
}

async function screens(p) {
  for(const [width,height] of [[1920,1080],[1440,900],[1366,768],[1280,800],[1024,768],[768,1024],
    [430,932],[414,896],[390,844],[375,812],[360,800],[320,720]]) {
    await p.setViewportSize({width,height});
    await p.locator('#step-heading-2 button').tap();
    await p.locator('#review-tab-revision').tap();
    await p.locator('#faq summary').first().tap();
    for(const dark of [true,false]) {
      await p.locator('#themeToggleBtn').evaluate(e=>e.click());
      assert.equal(await p.evaluate(()=>document.documentElement.classList.contains('dark')),dark);
      for(const zoom of [100,200]) {
        const problem=await p.evaluate(zoom=>{
          document.documentElement.style.fontSize=zoom+'%';
          const issues=[...document.querySelectorAll('#preparation-strategy *,#product-experience *,#related-resources *,#faqs *,#start-practice *,footer *')]
            .filter(e=>e instanceof HTMLElement && e.clientWidth && e.scrollWidth>e.clientWidth+3).map(e=>e.id||e.tagName);
          if(document.documentElement.scrollWidth>innerWidth)issues.push('page');
          return issues;
        },zoom);
        assert.deepEqual(problem,[],width+'px at '+zoom+'%');
      }
      await p.evaluate(()=>{document.documentElement.style.fontSize='';});
    }
    await p.locator('#step-heading-1 button').tap();
    await p.locator('#review-tab-mistake').tap();
    await p.locator('#faq summary').first().tap();
  }
  console.log('Touch and two themes, 12 viewports and doubled text passed');
}
(async()=>{
  const b=await chromium.launch({executablePath:process.env.CHROME_PATH});
  try {
    const p=await open(b);
    await explore(p);
    await returning(p);
    await p.close();
    const mobile=await open(b,{isMobile:true,hasTouch:true,viewport:{width:390,height:844}});
    await screens(mobile);
    await mobile.close();
    const fallback=await open(b,{javaScriptEnabled:false,viewport:{width:320,height:720}});
    assert.equal(await fallback.locator('.step-panel:visible').count(),5);
    assert.equal(await fallback.locator('.review-window article:visible').count(),3);
    await fallback.locator('#faq summary').first().click();
    assert.ok(await fallback.locator('#faq p').first().isVisible());
    assert.equal(await fallback.getAttribute('#start-paper','href'),'#iat-2017');
    assert.ok(await fallback.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    assert.deepEqual(faults,[]);
    console.log('Native fallback, no third-party requests and no writes passed');
  } finally {await b.close();}
})();
