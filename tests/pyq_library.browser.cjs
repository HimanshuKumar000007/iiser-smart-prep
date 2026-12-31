// node tests/pyq_library.browser.cjs http://127.0.0.1:4873
// A disposable clean-URL site only. No real login, checkout or exam requests.
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const { years } = require('../frontend/src/components/dashboard/paperCatalogue.json');
const base = new URL(process.argv[2]);
assert.ok(['127.0.0.1', 'localhost'].includes(base.hostname));
const archive = base.origin + '/pyqs/pyq';
const faults = [];
const authCalls = [];

async function open(browser, width = 1366, options = {}) {
  const page = await browser.newPage({
    viewport: { width, height: 768 }, reducedMotion: 'reduce', serviceWorkers: 'block', ...options,
  });
  page.setDefaultTimeout(7000);
  page.on('requestfailed', req => { if (req.resourceType() === 'script') faults.push(req.url() + ' ' + req.failure().errorText); });
  page.on('pageerror', err => faults.push(err.message));
  page.on('response', r => { if (r.status() >= 400) faults.push(r.url()); });
  await page.route('**/*', route => {
    const req = route.request();
    const url = new URL(req.url());
    if (/^\/api\/(me|login|signup)$/.test(url.pathname)) {
      if (req.method() === 'POST') authCalls.push(url.pathname);
      return route.fulfill({
        headers: { 'access-control-allow-origin': base.origin },
        json: { token: 'test-session', plan: 'FREE', user: { name: 'Test', plan: 'FREE' } },
      });
    }
    if (req.method() !== 'GET' || /^\/(api|dashboard-react)\/|\/(start_test|pay|verify-payment)$/.test(url.pathname)) {
      faults.push('Unexpected request ' + url.pathname);
      return route.abort();
    }
    if (url.origin !== base.origin) return route.fulfill({ body: '', contentType: 'text/javascript' });
    return route.continue();
  });
  await page.goto(archive);
  await page.evaluate(() => document.fonts.ready.then(() => true));
  assert.deepEqual(faults, []);
  return page;
}

async function selected(page, year) {
  const hash = '#iat-' + year;
  await page.waitForURL(archive + hash);
  await page.waitForSelector(hash + '.is-selected');
  await page.waitForFunction(id => {
    const r = document.querySelector(id).getBoundingClientRect();
    return r.top >= 0 && r.bottom <= innerHeight;
  }, hash);
}

async function preview(browser) {
  const page = await open(browser);
  assert.equal(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior), 'auto');
  for (const [i, { year, count }] of years.entries()) {
    assert.equal(await page.textContent('#cover-year'), String(year));
    assert.equal(await page.textContent('#cover-count'), count + ' questions');
    assert.equal(await page.textContent('#cover-access'), year === 2017 ? 'Free with account' : 'Pro Pass');
    assert.equal(await page.textContent('#cover-position'), (i + 1) + ' / 7');
    assert.equal(await page.getAttribute('#cover-link', 'href'), '#iat-' + year);
    await page.press('#next-paper', 'Enter');
  }
  await page.press('#prev-paper', 'Space');
  assert.equal(await page.textContent('#cover-year'), '2017');
  await page.click('#next-paper');
  await page.click('#next-paper');
  await page.click('#cover-link');
  await selected(page, 2023);
  await page.click('#iat-2017 h3 a');
  await selected(page, 2017);
  await page.goBack();
  await selected(page, 2023);
  await page.goForward();
  await selected(page, 2017);
  await page.reload();
  await selected(page, 2017);
  await page.waitForSelector('.is-selected', { state: 'detached' });
  await page.click('.sp-ctas .sp-button');
  await page.waitForURL(archive + '#paper-library');
  for (const { year } of years) {
    await page.goto(archive + '#iat-' + year);
    await selected(page, year);
    await page.click('#iat-' + year + ' [data-practise]');
    assert.match(await page.textContent('#access-note'), year === 2017 ? /Free with/ : /Pro Pass/);
    for (const id of ['#access-account', '#access-continue']) {
      const url = new URL(await page.getAttribute(id, 'href'), base);
      assert.equal(url.searchParams.get('redirect'), '/pyqs/pyq#iat-' + year);
    }
    await page.keyboard.press('Escape');
    assert.equal(await page.evaluate(() => document.activeElement.closest('li').id), 'iat-' + year);
  }
  await page.click('#topics-tab-math');
  await page.click('[data-subject="Mathematics"]');
  assert.match(await page.textContent('#access-note'), /Pro Pass/);
  assert.equal(new URL(await page.getAttribute('#access-continue', 'href'), base).searchParams.get('redirect'),
    '/dashboard-react/?returnTo=pyqs:subjects');
  await page.click('#authSheet button');
  const physics = page.locator('#sample-physics');
  await physics.locator('label').first().click();
  await physics.locator('.check-answer').click();
  assert.match(await physics.locator('.answer-feedback').textContent(), /You chose A. The correct answer is D/);
  await physics.locator('.retry-answer').click();
  await physics.locator('input[value=D]').press('Space');
  await physics.locator('.check-answer').press('Enter');
  assert.match(await physics.locator('.answer-feedback').textContent(), /Correct/);
  assert.equal(await physics.locator('input:checked').count(), 1);
  await page.close();
  console.log('Preview, all seven fragments, history, refresh, highlight expiry, access, focus and demo passed');
}

async function navigation(browser) {
  const page = await open(browser, 320);
  await page.press('#open-menu', 'Enter');
  await page.waitForSelector('#mobile-menu[open]');
  assert.equal(await page.evaluate(() => getComputedStyle(document.documentElement).overflowY), 'hidden');
  assert.equal(await page.evaluate(() => document.activeElement.id), 'close-menu');
  await page.click('#themeToggleBtn');
  assert.equal(await page.evaluate(() => localStorage.dashboard_theme), 'dark_premium');
  await page.click('#close-menu');
  await page.waitForSelector('#open-menu[aria-expanded=false]');
  assert.equal(await page.evaluate(() => document.activeElement.id), 'open-menu');
  await page.reload();
  assert.equal(await page.locator('html.dark').count(), 1);
  await page.click('#open-menu');
  await page.keyboard.press('Escape');
  await page.waitForSelector('#open-menu[aria-expanded=false]');
  assert.notEqual(await page.evaluate(() => getComputedStyle(document.documentElement).overflowY), 'hidden');
  await page.click('#open-menu');
  await page.click('.sp-nav [aria-current]');
  await page.waitForSelector('#open-menu[aria-expanded=false]');
  await page.click('#open-menu');
  await page.setViewportSize({ width: 1024, height: 600 });
  await page.waitForSelector('.sp-head .sp-nav');
  assert.equal(await page.locator('dialog[open]').count(), 0);
  await page.click('#themeToggleBtn');
  assert.equal(await page.evaluate(() => localStorage.theme), 'light');
  const learn = page.locator('.sp-nav summary').first();
  await learn.press('ArrowDown');
  assert.equal(await page.evaluate(() => document.activeElement.textContent), 'Smart Notes');
  await page.keyboard.press('Escape');
  assert.equal(await page.evaluate(() => document.activeElement.tagName), 'SUMMARY');
  await page.evaluate(() => { localStorage.IAT_SESSION_FULL_4 = 'saved'; });
  await page.locator('.sp-nav summary').nth(1).click();
  await page.click('[data-free-mock]');
  await page.waitForSelector('#mock-notice[open]');
  assert.equal(await page.evaluate(() => localStorage.IAT_SESSION_FULL_4), 'saved');
  await page.keyboard.press('Escape');
  await page.evaluate(() => localStorage.clear());
  await page.locator('.sp-nav summary').nth(1).click();
  await page.click('[data-free-mock]');
  await page.waitForSelector('#signupForm');
  assert.equal(new URL(page.url()).searchParams.get('redirect'), '/mock_test/full_mock_test_homepage?pendingMock=1');
  assert.deepEqual(await page.evaluate(() => [localStorage.CURRENT_MOCK, localStorage.CURRENT_MOCK_TYPE]), ['1', 'FULL']);
  await page.close();
  console.log('Drawer, scroll lock, orientation, destinations, theme, keyboard and saved mock guard passed');
}

async function authReturn(browser, mode, year) {
  const page = await open(browser, 390);
  await page.click(mode === 'signup' ? '.sp-ctas [data-practise]' : '#iat-' + year + ' [data-practise]');
  assert.equal(await page.locator('dialog[open]').count(), 1);
  await page.click('#access-continue');
  await page.waitForSelector('#' + mode + 'Form');
  if (mode === 'signup') {
    await page.fill('#signup-name', 'Test');
    await page.fill('#signup-confirm', 'MockOnly123!');
  }
  await page.fill('#' + mode + '-email', 'student@example.invalid');
  await page.fill('#' + mode + '-password', 'MockOnly123!');
  await page.click('#' + mode + '-btn');
  await selected(page, year);
  assert.equal(await page.textContent('.sp-head .sp-login'), 'Dashboard');
  await page.click('#iat-' + year + ' [data-practise]');
  assert.ok((await page.textContent('#access-note')).includes(String(year)));
  assert.equal(await page.getAttribute('#access-continue', 'href'), '/dashboard-react/?returnTo=pyqs');
  assert.equal(await page.isVisible('#access-account'), false);
  await page.close();
  console.log('Simulated ' + mode + ' returned to IAT ' + year + ' and offered the supported dashboard destination');
}

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
  try {
    await preview(browser);
    await navigation(browser);
    await authReturn(browser, 'signup', 2017);
    await authReturn(browser, 'login', 2023);
    assert.deepEqual(authCalls, ['/api/signup', '/api/login']);
    const page = await open(browser, 360, { javaScriptEnabled: false });
    assert.equal(await page.locator('.paper-row:visible').count(), 7);
    assert.ok(await page.isVisible('h1'));
    assert.ok(await page.isVisible('nav.sp-nav'));
    await page.close();
    assert.deepEqual(faults, []);
    console.log('No-JS reading and local request checks passed');
  } finally {
    await browser.close();
  }
})();
