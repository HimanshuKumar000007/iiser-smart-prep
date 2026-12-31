// node tests/pyq_resources.browser.cjs http://127.0.0.1:4873
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const { aggregate, classify } = require('../scripts/build_pyq_analysis');
const bank = require('../backend/data/pyqQuestions.json');
const sample = require('../scripts/data/pyqMiniPaper.json');
const {groups} = aggregate(classify(bank));
const url = new URL('/pyqs/pyq', process.argv[2]);
assert.ok(['localhost','127.0.0.1'].includes(url.hostname));
const errors = [];
let count = 0;

async function open(browser, options) {
  const p = await browser.newPage({serviceWorkers:'block',reducedMotion:'reduce',...options});
  p.setDefaultTimeout(9000);
  p.on('pageerror',e=>errors.push(e.message));
  p.on('response',res=>{if(res.status()>=400)errors.push(res.url())});
  await p.route('**/*',route=>{
    const req=route.request(), u=new URL(req.url());
    count++;
    if (u.origin!==url.origin || req.method()!=='GET' ||
        !/^\/(pyqs\/pyq$|assets\/(css|js|fonts)\/|favicon-96x96\.png$)/.test(u.pathname)) {
      errors.push(req.method()+' '+u.pathname);
      return route.abort();
    }
    return route.continue();
  });
  await p.goto(url.href+'#sample-paper');
  await p.evaluate(()=>document.fonts.ready.then(()=>true));
  // Chrome may request the document icon after fonts.ready. Measure the
  // interaction-only request count once the initial navigation has settled.
  await p.waitForLoadState('networkidle');
  return p;
}

async function printMode(page, mode) {
  // Hold the print state until Chromium has generated an actual document.
  await page.evaluate(()=>{ window.print=()=>{ window.requestedPrint=true; }; });
  await page.locator('[data-print='+mode+']').first().click();
  assert.ok(await page.evaluate(()=>window.requestedPrint));
  await page.emulateMedia({media:'print'});
  const other=mode==='answers'?'questions':'answers';
  assert.equal(await page.locator('#mini-'+mode+' .mini-page:visible').count(),2);
  assert.ok(await page.isHidden('#mini-'+other));
  assert.ok(await page.isHidden('header'));
  assert.ok(await page.isHidden('#chapter-explorer'));
  const pdf=await page.pdf({preferCSSPageSize:true});
  assert.equal(pdf.subarray(0,5).toString(),'%PDF-');
  await page.emulateMedia({media:'screen'});
  await page.evaluate(()=>{window.dispatchEvent(new Event('afterprint'));window.requestedPrint=false;});
  assert.equal(await page.getAttribute('body','data-mini-print'),null);
}

async function desktop(page) {
  const start=count;
  const snapshot=()=>page.evaluate(()=>[JSON.stringify(localStorage),JSON.stringify(sessionStorage)]);
  const first=await snapshot();
  for(let i=0;i<12;i++){
    const example=page.locator('#mini-example');
    assert.equal(await example.locator('p').textContent(),(i+1)+'. '+sample[i].question);
    assert.deepEqual(await example.locator('li').allTextContents(),sample[i].options);
    await page.locator('[data-step="1"]').press('Enter');
  }
  assert.equal(await page.textContent('#mini-position'),'1 / 12');
  await page.locator('[data-step="-1"]').click();
  assert.equal(await page.textContent('#mini-position'),'12 / 12');
  await page.click('[data-open-paper=questions]');
  assert.equal(await page.locator('.mini-item:visible').count(),12);
  await page.click('[data-open-paper=answers]');
  assert.equal((await page.locator('.mini-key b').allTextContents()).join(''),'BDACBDCADBAC');
  assert.equal(await page.locator('#mini-answers .mini-set > li:visible').count(),12);
  await printMode(page,'questions');
  await printMode(page,'answers');
  await page.locator('#history-tab-physics').press('End');
  assert.ok(await page.isVisible('#history-biology'));
  await page.locator('#history-tab-biology').press('Home');
  for(const [i,g] of groups.entries()) {
    const k=g.name.toLowerCase();
    await page.locator('#history-tab-'+k).click();
    const panel=page.locator('#history-'+k);
    assert.equal(await panel.locator('tbody tr:visible').count(),5);
    await panel.locator('.expand-history').click();
    assert.equal(await panel.locator('tbody tr:visible').count(),g.chapters.length);
    for(const [j,ch] of g.chapters.entries()){
      const button=panel.locator('tbody th button').nth(j);
      assert.equal(await button.textContent(),ch.title);
      await button.press('Enter');
      const detail=panel.locator('.history-detail');
      const values=await detail.locator('li').allTextContents();
      assert.deepEqual(values,ch.counts.map((n,i)=>String([2017,2018,2019,2021,2022,2023,2024][i])+n+' of '+g.byYear[i]));
      assert.equal(await detail.locator('a').getAttribute('href'),ch.notes.replaceAll('&amp;','&'));
      await button.press('Space');
      assert.equal(await detail.count(),0);
    }
    await panel.locator('.expand-history').click();
  }
  await page.click('#analysis-method summary');
  assert.ok(await page.isVisible('#analysis-method time'));
  assert.deepEqual(await snapshot(),first);
  assert.equal(count,start);
}

(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROME_PATH});
  try {
    const page=await open(browser,{viewport:{width:1366,height:768}});
    await desktop(page);
    await page.close();
    console.log('All 12 previews, both print modes, four subjects, 43 drills, keyboard, notes and isolated requests passed');
    const touch=await open(browser,{hasTouch:true,isMobile:true,viewport:{width:390,height:844}});
    await touch.tap('[data-step="1"]');
    await touch.tap('[data-open-paper=answers]');
    await touch.evaluate(()=>document.documentElement.classList.replace('light','dark'));
    await printMode(touch,'questions');
    await printMode(touch,'answers');
    for(const width of [320,360,375,390,414,430,768]) {
      await touch.setViewportSize({width,height:800});
      await touch.tap('#history-tab-chemistry');
      await touch.tap('#history-tab-physics');
      const panel=touch.locator('#history-physics');
      await panel.locator('.year-view').tap();
      assert.ok(await panel.locator('thead th').nth(4).isVisible());
      await panel.locator('.history-scroll').evaluate(e=>e.scrollLeft=e.scrollWidth);
      await panel.locator('tbody button').nth(1).tap();
      assert.ok(await panel.locator('.history-detail').isVisible());
      assert.equal(await panel.locator('.history-detail a').getAttribute('href'),'/smart_notes/subjects/short-notes/physics/iat-current-electricity-short-notes');
      await panel.locator('.year-view').tap();
      assert.ok(await touch.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    }
    await touch.close();
    const fallback=await open(browser,{javaScriptEnabled:false,viewport:{width:320,height:720}});
    assert.equal(await fallback.locator('.history-panel:visible').count(),4);
    assert.equal(await fallback.locator('.history-panel tbody tr:visible').count(),43);
    await fallback.click('#mini-questions summary');
    await fallback.click('#mini-answers summary');
    assert.equal(await fallback.locator('.mini-item:visible').count(),12);
    assert.equal(await fallback.locator('.mini-key b:visible').count(),12);
    assert.ok(await fallback.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    assert.deepEqual(errors,[]);
    console.log('Touch, dark mode, mobile PDFs, year comparison and no-script fallback passed');
  } finally { await browser.close(); }
})();
