// node tests/pyq_interactive_experience.browser.cjs http://127.0.0.1:4873
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const base = new URL(process.argv[2]);
assert.ok(['localhost', '127.0.0.1'].includes(base.hostname));
const pageUrl = base.origin + '/pyqs/pyq';
const samples = { physics: 'D', chemistry: 'A', math: 'B', biology: 'C' };
const faults = [];
const requests = [];

async function open(browser, options = {}) {
  const page = await browser.newPage({
    viewport: { width: 1366, height: 768 }, serviceWorkers: 'block', reducedMotion: 'reduce', ...options,
  });
  page.setDefaultTimeout(6000);
  page.on('requestfailed', req => faults.push(req.url() + ' ' + req.failure().errorText));
  page.on('pageerror', err => faults.push(err.message));
  page.on('response', r => { if (r.status() >= 400) faults.push(r.url()); });
  await page.route('**/*', route => {
    const req = route.request();
    const url = new URL(req.url());
    requests.push(url.pathname);
    if (url.origin !== base.origin || req.method() !== 'GET' ||
        !/^\/(pyqs\/pyq$|assets\/(css|js|fonts)\/|favicon-96x96\.png$)/.test(url.pathname)) {
      faults.push(req.method() + ' ' + url.pathname);
      return route.abort();
    }
    return route.continue();
  });
  await page.goto(pageUrl + '#interactive-practice');
  await page.evaluate(() => document.fonts.ready.then(() => true));
  assert.deepEqual(faults, []);
  return page;
}

async function checkAll(page) {
  const storage = () => page.evaluate(() => [JSON.stringify(localStorage), JSON.stringify(sessionStorage)]);
  const initial = await storage();
  const start = requests.length;
  const tabs = page.locator('.practice-workspace [role=tab]');
  assert.equal(await tabs.count(), 4);
  await tabs.first().press('ArrowRight');
  assert.equal(await page.getAttribute('#sample-tab-chemistry', 'aria-selected'), 'true');
  await page.keyboard.press('End');
  assert.equal(await page.getAttribute('#sample-tab-biology', 'aria-selected'), 'true');
  await page.keyboard.press('Home');
  for (const [key, answer] of Object.entries(samples)) {
    await page.click('#sample-tab-' + key);
    const panel = page.locator('#sample-' + key);
    const check = panel.locator('.check-answer');
    const solution = panel.locator('details');
    const feedback = panel.locator('[role=status]');
    assert.ok(await check.isDisabled());
    assert.ok(await solution.isHidden());
    assert.equal(await feedback.innerText(), '');
    await panel.locator('label').first().click();
    assert.ok(await check.isEnabled());
    await page.keyboard.press('ArrowDown');
    assert.equal(await panel.locator(':checked').getAttribute('value'), 'B');
    await panel.locator('.clear-answer').click();
    assert.equal(await panel.locator(':checked').count(), 0);
    assert.ok(await check.isDisabled());
    for (const choice of 'ABCD') {
      const input = panel.locator('input[value=' + choice + ']');
      await input.press('Space');
      assert.ok(await input.isChecked());
      const correction = await input.getAttribute('data-feedback');
      assert.ok(await solution.isHidden());
      await check.press('Enter');
      assert.equal(await panel.getAttribute('data-checked'), choice === answer ? 'right' : 'wrong');
      const message = await feedback.innerText();
      assert.ok(message.includes('You chose ' + choice));
      assert.ok(message.includes(correction));
      assert.ok(message.includes(choice === answer ? 'Correct.' : 'correct answer is ' + answer));
      assert.equal(await panel.locator('input:disabled').count(), 4);
      assert.equal(await panel.locator('label[data-result*="Correct"] input').getAttribute('value'), answer);
      assert.equal(await panel.locator('details[open] ol li').count(), 3);
      assert.ok(await panel.locator('.study-revise').isVisible());
      await check.evaluate(el => el.click());
      assert.equal(await feedback.innerText(), message);
      await panel.locator('summary').press('Enter');
      assert.ok(await panel.locator('ol').isHidden());
      await panel.locator('summary').press('Space');
      if (choice !== 'D') {
        await panel.locator('.retry-answer').click();
        assert.ok(await solution.isHidden());
        assert.ok(await check.isDisabled());
        assert.equal(await feedback.textContent(), '');
      }
    }
    assert.equal(await page.locator('dialog[open]').count(), 0);
  }
  for (const key of Object.keys(samples)) {
    await page.click('#sample-tab-' + key);
    assert.equal(await page.locator('#sample-' + key + ' input:checked').getAttribute('value'), 'D');
    assert.ok(await page.isVisible('#sample-' + key + ' details[open]'));
    await page.click('#topics-tab-' + key);
    const panel = page.locator('#topics-' + key);
    await panel.locator('summary').press('Enter');
    assert.ok(await panel.locator('details li').last().isVisible());
    await panel.locator('[data-chapters]').click();
    const redirect = new URL(await page.getAttribute('#access-continue', 'href'), base).searchParams.get('redirect');
    assert.equal(redirect, '/dashboard-react/?returnTo=pyqs:chapters');
    assert.match(await page.textContent('#access-note'), /Pro Pass/);
    await page.keyboard.press('Escape');
  }
  await page.click('.sample-next [data-practise]');
  assert.equal(new URL(await page.getAttribute('#access-continue', 'href'), base).searchParams.get('redirect'),
    '/pyqs/pyq#iat-2017');
  await page.keyboard.press('Escape');
  assert.deepEqual(await storage(), initial);
  assert.deepEqual(requests.slice(start), []);
  console.log('All 16 responses, corrections, clear, retry, keyboard, disclosures, session state, routes and zero requests passed');
}

async function devices(browser) {
  const page = await open(browser, { hasTouch: true, isMobile: true });
  await page.evaluate(() => { localStorage.IAT_TOKEN = 'ui-test-only'; });
  await page.reload({ waitUntil: 'networkidle' });
  const count = requests.length;
  for (const width of [430, 414, 390, 375, 360, 320]) {
    await page.setViewportSize({ width, height: 800 });
    await page.tap('#sample-tab-biology');
    await page.tap('#sample-biology label:nth-child(3)');
    await page.tap('#sample-biology .check-answer');
    assert.equal(await page.getAttribute('#sample-biology', 'data-checked'), 'right');
    await page.tap('#sample-biology .retry-answer');
    await page.tap('#topics-tab-math');
    assert.ok(await page.isVisible('#topics-math'));
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  }
  assert.equal(await page.evaluate(() => localStorage.IAT_TOKEN), 'ui-test-only');
  assert.deepEqual(requests.slice(count), []);
  await page.close();
  console.log('Touch, narrow screens and public practice with a synthetic session hint passed');
}

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
  try {
    const page = await open(browser);
    await checkAll(page);
    await page.close();
    await devices(browser);
    const fallback = await open(browser, { javaScriptEnabled: false, viewport: { width: 320, height: 720 } });
    assert.equal(await fallback.locator('.study-sample:visible').count(), 4);
    assert.equal(await fallback.locator('.topic-panel:visible').count(), 4);
    await fallback.click('#sample-biology summary');
    assert.ok(await fallback.isVisible('#sample-biology ol'));
    await fallback.click('#topics-chemistry summary');
    assert.ok(await fallback.locator('#topics-chemistry details a').last().isVisible());
    assert.ok(await fallback.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    assert.deepEqual(faults, []);
    console.log('No-script solution, directory and browser network restrictions passed');
  } finally {
    await browser.close();
  }
})();
