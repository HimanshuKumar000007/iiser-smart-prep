// Run with Playwright and Chromium available, against a local static server with clean URLs.
// node tests/homepage.browser.cjs http://127.0.0.1:4188
const assert = require('node:assert/strict');
const { chromium } = require('playwright');

const base = new URL(process.argv[2]);
assert.ok(['localhost', '127.0.0.1'].includes(base.hostname), 'Use a local, disposable site');
const pending = '/mock_test/full_mock_test_homepage?pendingMock=1';
const cta = '.sp-ctas [data-free-mock]';
const faults = [];
const calls = [];

async function open(browser, width = 1440, options = {}) {
  const page = await browser.newPage({
    viewport: { width, height: 840 }, reducedMotion: 'reduce', ...options,
  });
  page.setDefaultTimeout(5000);
  page.on('pageerror', e => faults.push(e.message));
  page.on('response', r => { if (r.status() >= 400) faults.push(r.url()); });
  await page.route('**/*', route => {
    const req = route.request();
    const url = new URL(req.url());
    if (/^\/api\/(me|signup|login)$/.test(url.pathname)) {
      calls.push(url.pathname);
      return route.fulfill({
        json: { token: 'test-session', plan: 'FREE', user: { name: 'Test', plan: 'FREE' } },
        headers: { 'access-control-allow-origin': base.origin },
      });
    }
    if (req.method() !== 'GET' || /\/(start_test|pay)(\/|$)|\/api\/|\/verify-payment/.test(url.pathname)) {
      faults.push('Unexpected request ' + url.pathname);
      return route.abort();
    }
    // No remote analytics, real identity providers, payment SDKs or external requests.
    if (url.origin !== base.origin) return route.fulfill({ body: '', contentType: 'text/javascript' });
    return route.continue();
  });
  const response = await page.goto(base.href);
  assert.equal(response.status(), 200);
  await page.evaluate(() => document.fonts.ready);
  return page;
}

async function typography(browser) {
  const page = await open(browser);
  const faces = await page.evaluate(() => [...document.fonts].filter(f => f.status === 'loaded')
    .map(f => f.family.replaceAll('"', '') + ' ' + f.weight));
  for (const face of ['Poppins 400', 'Poppins 500', 'Poppins 600', 'Poppins 700', 'Instrument Serif 400']) {
    assert.ok(faces.includes(face), face + ' should load locally');
  }
  for (const [width, height] of [[320, 568], [390, 844], [568, 320], [667, 375], [844, 390],
    [768, 1024], [1024, 768], [1280, 720], [1440, 900], [2560, 1440]]) {
    await page.setViewportSize({ width, height });
    const layout = await page.evaluate(() => {
      const actions = [...document.querySelectorAll('.sp-ctas a')].map(a => a.getBoundingClientRect());
      return {
        viewport: document.documentElement.scrollWidth,
        primaryBottom: actions[0].bottom,
        aligned: actions[0].top === actions[1].top,
        targets: [...document.querySelectorAll('.sp-ctas a,.prompt')].map(a => a.offsetHeight),
      };
    });
    assert.equal(layout.viewport, width);
    assert.ok(layout.primaryBottom <= height, 'First action below the fold at ' + width);
    assert.ok(layout.aligned, 'Actions wrapped at ' + width);
    assert.ok(layout.targets.every(h => h >= 44), 'Small touch target at ' + width);
  }
  await page.close();
  console.log('Local fonts and responsive controls passed');
}

async function catalogue(browser) {
  const page = await open(browser);
  const section = page.locator('#catalogue');
  const cards = section.locator('.product');
  const names = ['Smart Notes', 'Mock Test Series', 'Previous Year Papers', 'Preparation Tools'];
  assert.deepEqual(await cards.evaluateAll(items => items.map(card => {
    const icon = getComputedStyle(card.querySelector('.product-icon'));
    return icon.fill === 'none' && icon.stroke === icon.color;
  })), [true, true, true, true]);
  for (const name of names) {
    assert.equal(await section.getByRole('link', { name, exact: true }).count(), 1);
  }
  for (const width of [320, 360, 390, 430, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    const columns = width < 640 ? 1 : width < 1140 ? 2 : 4;
    await cards.first().evaluate(el => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
    const layout = await section.evaluate(el => {
      const cards = [...el.querySelectorAll('.product')];
      const y = element => Math.round(element.getBoundingClientRect().top);
      return {
        clipped: [...el.querySelectorAll('h2, h3, p, a, li')].some(node => node.scrollWidth > node.clientWidth + 1),
        width: document.documentElement.scrollWidth,
        rows: cards.map(card => [y(card), card.offsetHeight, y(card.querySelector('ul')), ...[...card.querySelectorAll('li')].map(y)]),
      };
    });
    assert.equal(layout.width, width);
    assert.ok(await cards.first().evaluate(el => {
      const { left, bottom } = el.getBoundingClientRect();
      return document.elementFromPoint(left + 32, bottom - 20)?.closest('a') === el.querySelector('a');
    }));
    assert.equal(layout.clipped, false, 'Clipped catalogue at ' + width);
    assert.equal(new Set(layout.rows.map(row => row[0])).size, 4 / columns);
    for (const [i, row] of layout.rows.entries()) {
      assert.ok(row[1] >= 44);
      if (i % columns) assert.deepEqual(row, layout.rows[i - 1]);
    }
  }
  await cards.first().hover();
  assert.equal(await cards.first().evaluate(el => getComputedStyle(el).transform), 'none');
  await page.mouse.move(0, 0);
  await cards.first().locator('a').focus();
  for (const name of names.slice(1)) {
    await page.keyboard.press('Tab');
    assert.ok(await section.getByRole('link', { name, exact: true }).evaluate(el =>
      el === document.activeElement && getComputedStyle(el, '::after').outlineStyle !== 'none'));
  }
  await page.keyboard.press('Enter');
  await page.waitForURL('**/#resources');
  await section.locator('.text-link').click();
  await page.waitForURL('**/#lessons');
  await page.close();
  console.log('Product catalogue layout, names, reduced motion, keyboard and in-page links passed');
}

async function examTour(browser) {
  const page = await open(browser, 390, { reducedMotion: 'no-preference' });
  const position = page.locator('.tour-player input');
  const play = page.locator('.tour-play');
  const show = () => page.locator('.tour').evaluate(el => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
  const hide = () => page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  const storage = () => page.evaluate(() => [JSON.stringify(localStorage), JSON.stringify(sessionStorage)]);
  const before = await storage();
  const requests = calls.length;
  assert.equal(await position.inputValue(), '0');
  await show();
  await page.waitForFunction(() => Number(document.querySelector('.tour-player input').value) > .1);
  await hide();
  await page.waitForSelector('.tour-play:not(.playing)');
  const paused = await position.inputValue();
  await page.waitForTimeout(225);
  assert.equal(await position.inputValue(), paused);
  await show();
  await page.waitForSelector('.tour-play.playing');
  await play.click();
  const manual = await position.inputValue();
  await hide();
  await page.waitForTimeout(120);
  await show();
  await page.waitForTimeout(250);
  assert.equal(await position.inputValue(), manual);

  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 840 });
    await show();
    const heights = new Set();
    for (const [t, selector, text] of [
      [0, '.tour-clock', '03:00:00'], [5, '.tour-options .selected', 'Vertical'],
      [7.6, '.tour-palette .saved', '1'], [9.3, '.tour-tabs .current', 'Chemistry'],
      [10.2, '.tour-tabs .current', 'Mathematics'], [11, '.tour-tabs .current', 'Biology'],
      [11.9, '.tour-palette .flagged', '46'], [12.5, '.tour-next', 'Submit Test'],
      [14, '.tour-confirm b', 'Submit Assessment'], [17, '.tour-summary strong', '128 / 240'],
      [21, '.tour-options .correct', 'SF₆'], [23, '.tour-outro b', 'Your next mockstarts here.'],
    ]) {
      await position.evaluate((el, value) => {
        el.value = value;
        el.dispatchEvent(new Event('input'));
        el.dispatchEvent(new Event('change'));
      }, t);
      const item = page.locator(selector).first();
      assert.equal(await item.textContent(), text);
      assert.ok(await item.isVisible(), selector);
      heights.add(await page.locator('.tour').evaluate(el => el.offsetHeight));
      assert.ok(await page.locator('.tour-work').evaluate(el => el.scrollWidth <= el.clientWidth + 1));
      assert.equal(await page.locator('.tour-reason').isVisible(), t === 21 || t === 23);
    }
    assert.equal(heights.size, 1, 'Frame shifted at ' + width);
  }
  await page.click('.tour-replay');
  await page.waitForSelector('.tour-play.playing');
  assert.ok(Number(await position.inputValue()) < 2);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.waitForSelector('.tour-play:not(.playing)');
  assert.equal(await position.inputValue(), '0');
  assert.deepEqual(await storage(), before);
  assert.equal(calls.length, requests);
  await page.close();
  console.log('Mock tour playback, scenes, layout, motion preferences and isolation passed');
}


async function headline(browser) {
  const page = await open(browser, 390, { reducedMotion: 'no-preference', hasTouch: true });
  const toggle = page.locator('.motion-toggle');
  const loops = () => page.locator('.sp-hero').evaluate(hero =>
    hero.getAnimations({ subtree: true }).filter(a => a.effect.getTiming().iterations === Infinity)
      .map(a => a.animationName).sort());
  const running = await loops();
  assert.ok(running.includes('draw-line') && running.includes('ink') && running.includes('revolve'));
  await toggle.tap();
  assert.deepEqual(await loops(), []);
  assert.equal(await toggle.getAttribute('aria-label'), 'Play animation');
  assert.equal(await page.locator('.swash').evaluate(el => getComputedStyle(el).clipPath), 'none');
  await toggle.press('Enter');
  assert.deepEqual(await loops(), running);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  assert.ok(await toggle.isHidden());
  assert.deepEqual(await loops(), []);
  await page.close();
  console.log('Headline motion, pause, keyboard replay and reduced motion passed');
}

async function desktop(browser) {
  const page = await open(browser);
  const key = k => page.keyboard.press(k);
  const focus = () => page.evaluate(() => document.activeElement.id || document.activeElement.textContent.trim());
  await key('Tab');
  assert.equal(await focus(), 'Skip to content');
  await key('Tab');
  await key('Tab');
  assert.equal(await focus(), 'Learn');
  await key('ArrowDown');
  assert.equal(await focus(), 'Smart Notes');
  await key('Escape');
  assert.equal(await focus(), 'Learn');
  for (const trigger of await page.locator('.sp-nav summary').all()) {
    await trigger.click();
    await page.waitForSelector('summary[aria-expanded=true]');
    assert.equal(await page.locator('details[open] .sp-list').count(), 1);
    await page.locator('h1').click({ position: { x: 12, y: 12 } });
    assert.equal(await page.locator('.sp-nav [open]').count(), 0);
  }
  await page.locator('.sp-nav summary').first().focus();
  for (const id of ['Mock Tests', 'PYQs', 'Resources', 'Pricing', 'themeToggleBtn', 'Log in',
    'roadmap-btn', 'Start preparing free', 'Explore the platform', 'try-physics',
    'try-chemistry', 'try-maths', 'try-biology']) {
    await key('Tab');
    assert.equal(await focus(), id);
    assert.ok(await page.evaluate(() => parseFloat(getComputedStyle(document.activeElement).outlineWidth) >= 2));
  }
  await page.focus('#tab-performance');
  for (const [button, panel] of [['ArrowRight', 'breakdown'], ['End', 'accuracy'], ['ArrowRight', 'performance'],
    ['ArrowLeft', 'accuracy'], ['Home', 'performance']]) {
    await key(button);
    assert.equal(await focus(), 'tab-' + panel);
    assert.equal(await page.locator('#results').getByRole('tabpanel').count(), 1);
    assert.ok(await page.locator('#' + panel).isVisible());
  }
  assert.equal(calls.length, 0);
  assert.equal(await page.evaluate(() => document.getAnimations().filter(a =>
    a.effect.target.closest('.sp-hero,.sp-head')).length), 0);
  await page.click('#themeToggleBtn');
  await page.reload();
  assert.equal(await page.getAttribute('html', 'data-theme'), 'dark_premium');
  await page.click('#themeToggleBtn');
  assert.equal(await page.evaluate(() => localStorage.dashboard_theme), 'light_homepage');
  await page.click('.sp-nav a[href="#pricing"]');
  assert.ok(page.url().endsWith('#pricing'));
  assert.equal(await focus(), 'pricing');
  await page.locator('.faq-question').nth(1).click();
  assert.ok(await page.locator('.faq-item').nth(1).evaluate(el => el.open));
  await page.close();
  console.log('Desktop navigation, focus, tabs, themes, reduced motion, pricing and FAQ passed');
}

async function slowMobileScript(browser) {
  const page = await browser.newPage({ viewport: { width: 412, height: 823 } });
  let release;
  const paused = new Promise(resolve => { release = resolve; });
  await page.route('**/*', async route => {
    const url = new URL(route.request().url());
    if (url.origin !== base.origin) return route.fulfill({ body: '', contentType: 'text/javascript' });
    if (url.pathname === '/assets/js/homepage.js') await paused;
    return route.continue();
  });
  const top = () => page.locator('main').evaluate(el => el.getBoundingClientRect().top);
  const loaded = page.goto(base.href);
  try {
    await page.waitForSelector('.sp-hero');
    await page.evaluate(() => document.fonts.ready);
    const initial = await top();
    assert.ok(await page.isHidden('.sp-head .sp-nav'));
    release();
    await loaded;
    assert.equal(await top(), initial, 'Mobile navigation must not shift the page');
    assert.ok(await page.isVisible('#open-menu'));
  } finally {
    release();
    await page.close();
  }
  console.log('Slow mobile script preserves the hero position');
}

async function mobile(browser) {
  const page = await open(browser, 320, { hasTouch: true, isMobile: true });
  for (const width of [320, 360, 390, 430, 768, 1023]) {
    await page.setViewportSize({ width, height: 680 });
    await page.tap('#open-menu');
    assert.ok(await page.locator('#mobile-menu').isVisible());
    assert.equal(await page.getAttribute('#open-menu', 'aria-expanded'), 'true');
    assert.equal(await page.evaluate(() => getComputedStyle(document.documentElement).overflowY), 'hidden');
    await page.locator('summary').first().tap();
    assert.ok(await page.locator('.sp-list').first().isVisible());
    await page.keyboard.press('Escape');
    assert.equal(await page.locator('.sp-nav details[open]').count(), 0);
    await page.keyboard.press('Escape');
    await page.waitForSelector('#open-menu[aria-expanded=false]');
    assert.equal(await page.evaluate(() => document.activeElement.id), 'open-menu');
    await page.tap('#open-menu');
    await page.locator('.sp-nav summary').first().tap();
    const oldTheme = await page.getAttribute('html', 'data-theme');
    await page.tap('#themeToggleBtn');
    assert.notEqual(await page.getAttribute('html', 'data-theme'), oldTheme);
    await page.tap('[aria-label="Close menu"]');
    assert.ok(await page.locator('#mobile-menu').isHidden());
    await page.tap('#open-menu');
    await page.touchscreen.tap(2, 2);
    assert.ok(await page.locator('#mobile-menu').isHidden());
  }
  for (const width of [320, 336, 360, 375, 390, 430, 455, 456, 480, 560, 568, 640, 768, 799, 800, 820, 960, 981, 1023, 1024,
    1080, 1121, 1181, 1280, 1366, 1440, 1920, 2560]) {
    await page.setViewportSize({ width, height: 900 });
    const heights = [[], []];
    for (const tab of ['read', 'notes', 'formulas', 'map', 'important', 'performance', 'breakdown', 'accuracy']) {
      await page.click('#tab-' + tab);
      const size = await page.evaluate(() => ({
        width: document.documentElement.scrollWidth,
        headline: document.querySelector('h1').offsetHeight / parseFloat(getComputedStyle(document.querySelector('h1')).lineHeight),
        height: [...document.querySelectorAll('.sp-workspace')].map(el => el.offsetHeight),
        iconErrors: [...document.querySelectorAll('.sp-head use,.sp-hero use')].filter(e =>
          e.getClientRects().length && !e.getBBox().width).length,
      }));
      assert.equal(size.width, width);
      if (width >= 1024) {
        const row = await page.locator('.sp-ctas a').evaluateAll(links => links.map(a => a.offsetTop));
        assert.equal(row[0], row[1], 'CTA row at ' + width);
      }
      assert.ok(size.headline < 2.1, 'Heading wrapped at ' + width);
      assert.equal(size.iconErrors, 0);
      size.height.forEach((height, i) => heights[i].push(height));
    }
    for (const group of heights) assert.ok(Math.max(...group) - Math.min(...group) <= 1, width + 'px panel heights ' + group);
  }
  await page.close();
  console.log('Touch menu and responsive preview passed');
}

async function demos(browser) {
  const page = await open(browser, 390);
  const requests = calls.length;
  const state = () => page.evaluate(() => JSON.stringify([localStorage, sessionStorage]));
  await page.evaluate(() => {
    localStorage.CURRENT_MOCK = '7';
    localStorage.CURRENT_MOCK_TYPE = 'QUICK';
    localStorage.IAT_SESSION_QUICK_7 = 'in-progress';
  });
  const before = await state();
  for (const [i, id] of ['physics', 'chemistry', 'maths', 'biology'].entries()) {
    await page.click('#try-' + id);
    assert.ok(await page.locator('#q' + i).isVisible());
    assert.equal(await page.locator('.choice-bar button:focus').getAttribute('aria-controls'), 'q' + i);
    assert.equal(await page.locator('#quiz input:checked').count(), 0);
  }
  await page.click('#try-physics');
  const dashboard = page.locator('#dashboard');
  const expectPanel = async id => {
    const panel = dashboard.getByRole('tabpanel');
    assert.equal(await panel.count(), 1);
    assert.equal(await panel.getAttribute('id'), id);
  };
  await expectPanel('readiness');
  await dashboard.locator('[data-view="tab-weak"]').click();
  await expectPanel('weak-chapters');
  await dashboard.locator('[data-view="tab-coach"]').click();
  await expectPanel('daily-plan');
  const tasks = dashboard.getByRole('checkbox');
  await tasks.first().check();
  assert.equal(await page.textContent('#dash-progress'), '1 of 3 done · 30 min left');
  await tasks.nth(1).check();
  await tasks.nth(2).check();
  assert.equal(await page.textContent('#dash-progress'), 'All 3 tasks complete');
  await page.press('#tab-coach', 'ArrowRight');
  await expectPanel('mock-trend');
  await dashboard.locator('a[href="#results"]').click();
  await page.waitForURL('**/#results');
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.press('#tab-trend', 'ArrowUp');
  await expectPanel('daily-plan');
  assert.equal(await dashboard.locator('input:checked').count(), 3);
  await page.click('#dash-reset');
  assert.equal(await page.textContent('#dash-progress'), '0 of 3 done · 45 min left');
  await page.press('#tab-coach', 'Home');
  await expectPanel('readiness');
  await page.setViewportSize({ width: 390, height: 840 });
  await page.click('#check');
  assert.match(await page.textContent('#q0 .feedback'), /Choose/);
  await page.click('#q0 .mark');
  for (const [i, answer] of [2, 1, 0, 3].entries()) {
    const q = page.locator('#q' + i);
    assert.ok(await q.isVisible());
    await q.locator('input').nth((answer + 1) % 4).check();
    await page.click('#check');
    assert.match(await q.locator('.feedback').textContent(), /Incorrect/);
    await q.locator('input').nth(answer).check();
    await page.click('#check');
    assert.match(await q.locator('.feedback').textContent(), /Correct/);
    assert.ok(await q.locator('details p').isVisible());
    await page.click('#next');
  }
  assert.equal(await page.getAttribute('#q0 .mark', 'aria-pressed'), 'true');
  assert.equal(await page.locator('#quiz input:checked').count(), 4);
  await page.click('#reset');
  assert.equal(await page.locator('#quiz input:checked,.mark[aria-pressed=true],#quiz details[open]').count(), 0);
  await page.locator('.choice-bar button').last().click();
  assert.ok(await page.locator('#q3').isVisible());
  await page.focus('#tab-read');
  for (const id of ['notes', 'formulas', 'map', 'important', 'read']) {
    await page.keyboard.press('ArrowRight');
    assert.ok(await page.locator('#' + id).isVisible());
    assert.equal(await page.locator('#lessons').getByRole('tabpanel').count(), 1);
    assert.equal(await page.locator(':focus').getAttribute('id'), 'tab-' + id);
  }
  await page.selectOption('#subject', 'physics');
  assert.equal(await page.locator('#drill-list li:visible').count(), 2);
  await page.selectOption('#chapter', '49');
  assert.equal(await page.locator('#drill-list li:visible strong').textContent(), 'Pro');
  await page.selectOption('#subject', 'misc');
  assert.equal(await page.locator('#drill-list li:visible').count(), 2);
  assert.equal(await state(), before);
  assert.equal(calls.length, requests);
  await page.close();
  console.log('Dashboard views and study plan, quiz feedback, reset, lesson keyboard, filters and storage isolation passed');
}

async function confirmSelection(page, saved) {
  await page.waitForSelector('#pendingLaunchBanner.show');
  assert.equal(new URL(page.url()).pathname, pending.split('?')[0]);
  assert.deepEqual(await page.evaluate(() => [localStorage.CURRENT_MOCK, localStorage.CURRENT_MOCK_TYPE]), ['1', 'FULL']);
  assert.equal(await page.evaluate(() => localStorage.getItem('IAT_SESSION_FULL_1')), saved);
  assert.match(await page.textContent('#pendingLaunchBtn'), saved ? /Resume/ : /Start Free/);
  // Until this point open() rejects all attempts to navigate to a runner.
  // After the explicit click, capture only the request, never the exam code.
  let launches = 0;
  await page.route(base.origin + '/mock_test/start_test', route => {
    launches++;
    return route.fulfill({ contentType: 'text/html', body: '<p>Runner intercepted</p>' });
  });
  await page.click('#pendingLaunchBtn');
  await page.waitForURL(base.origin + '/mock_test/start_test');
  assert.equal(launches, 1);
  assert.equal(await page.evaluate(() => localStorage.getItem('IAT_SESSION_FULL_1')), saved);
  await page.close();
}

async function checkPricing(browser) {
  const page = await open(browser, 390);
  const compare = page.locator('.plan-compare');
  assert.equal(await compare.evaluate(el => el.open), false);
  await compare.locator('summary').press('Enter');
  assert.equal(await compare.locator('table').isVisible(), true);
  await compare.locator('summary').press('Space');
  assert.equal(await compare.evaluate(el => el.open), false);
  await page.click('.plan-jumps a[href="#pro-pass"]');
  await page.waitForURL('**/#pro-pass');
  await page.click('#annualCtaBtn');
  await page.waitForSelector('#signupForm');
  const review = 'dashboard-react/index.html?returnTo=subscription';
  assert.equal(new URL(page.url()).searchParams.get('redirect'), review);
  // Check the sign-in return without loading checkout or contacting a payment provider.
  await page.route(base.origin + '/dashboard-react/**', route =>
    route.fulfill({ contentType: 'text/html', body: '<p>Review handoff</p>' }));
  await page.click('#tab-login');
  await page.fill('#login-email', 'student@example.invalid');
  await page.fill('#login-password', 'MockOnly123!');
  await page.click('#login-btn');
  await page.waitForURL(new URL(review, base).href);
  await page.close();

  const starter = await open(browser);
  await starter.click('#free-starter [data-free-mock]');
  await starter.waitForSelector('#signupForm');
  assert.equal(new URL(starter.url()).searchParams.get('redirect'), pending);
  await starter.click('#tab-login');
  await starter.fill('#login-email', 'student@example.invalid');
  await starter.fill('#login-password', 'MockOnly123!');
  await starter.click('#login-btn');
  await starter.waitForSelector('#pendingLaunchBanner.show');
  // The library consumes the pending selection and cleans up the URL.
  assert.equal(new URL(starter.url()).pathname, pending.split('?')[0]);
  assert.deepEqual(await starter.evaluate(() => [localStorage.CURRENT_MOCK, localStorage.CURRENT_MOCK_TYPE]), ['1', 'FULL']);
  assert.match(await starter.textContent('#pendingLaunchBtn'), /Start Free/);
  await starter.close();
  console.log('Pricing comparison, Free confirmation and Pro purchase-review handoff passed');
}

async function endOfPage(browser) {
  const page = await open(browser, 390);
  const q = page.locator('.faq-question').first();
  await q.focus();
  await q.press('Space');
  assert.equal(await page.locator('.faq-item').first().evaluate(el => el.open), false);
  await q.press('Enter');
  assert.ok(await page.locator('.faq-item p').first().isVisible());
  await page.click('footer a[href="#pricing"]');
  assert.equal(new URL(page.url()).hash, '#pricing');
  await page.click('.final [data-free-mock]');
  await page.waitForSelector('#signupForm');
  assert.equal(new URL(page.url()).searchParams.get('redirect'), pending);
  await page.click('#tab-login');
  await page.fill('#login-email', 'student@example.invalid');
  await page.fill('#login-password', 'MockOnly123!');
  await page.click('#login-btn');
  await confirmSelection(page, null);
  console.log('FAQ keyboard, footer pricing link and final Mock 01 confirmation passed');
}

async function selection(browser) {
  for (const mode of ['login', 'signup']) {
    const page = await open(browser);
    await page.evaluate(() => { localStorage.CURRENT_MOCK = '4'; localStorage.CURRENT_MOCK_TYPE = 'QUICK'; });
    await page.click(mode === 'signup' ? '.tour-links [data-free-mock]' : cta);
    await page.waitForSelector('#signupForm');
    assert.deepEqual(await page.evaluate(() => [localStorage.CURRENT_MOCK, localStorage.CURRENT_MOCK_TYPE]), ['1', 'FULL']);
    assert.equal(new URL(page.url()).searchParams.get('redirect'), pending);
    if (mode === 'signup') {
      await page.fill('#signup-name', 'Test');
      await page.fill('#signup-confirm', 'MockOnly123!');
    } else await page.click('#tab-login');
    await page.fill('#' + mode + '-email', 'student@example.invalid');
    await page.fill('#' + mode + '-password', 'MockOnly123!');
    await page.click('#' + mode + '-btn');
    await confirmSelection(page, null);
  }
  const page = await open(browser);
  await page.evaluate(() => {
    localStorage.IAT_TOKEN = 'test-session';
    localStorage.IAT_SESSION_FULL_1 = 'saved';
    localStorage.IAT_PLAN = 'PRO';
  });
  await page.reload();
  await page.locator('.sp-nav summary').nth(1).click();
  await page.click('.sp-nav [data-free-mock]');
  await confirmSelection(page, 'saved');

  for (const state of ['signed out', 'other paper', 'storage denied', 'quota']) {
    const p = await open(browser);
    await p.evaluate(state => {
      localStorage.CURRENT_MOCK = '2';
      localStorage.IAT_SESSION_FULL_2 = 'saved';
      if (state !== 'signed out') localStorage.IAT_TOKEN = 'test-session';
      if (state === 'storage denied') Storage.prototype.getItem = () => { throw Error('denied'); };
      if (state === 'quota') {
        localStorage.removeItem('IAT_SESSION_FULL_2');
        const set = Storage.prototype.setItem;
        Storage.prototype.setItem = function (key, val) {
          if (key === 'CURRENT_MOCK_TYPE') throw Error('quota');
          set.call(this, key, val);
        };
      }
    }, state);
    await p.click(state === 'other paper' ? '.final [data-free-mock]' : cta);
    assert.ok(await p.locator('#mock-notice').isVisible(), state);
    assert.equal(await p.evaluate(() => localStorage.CURRENT_MOCK), '2');
    if (state !== 'quota') assert.equal(await p.evaluate(() => localStorage.IAT_SESSION_FULL_2), 'saved');
    await p.close();
  }
  console.log('Mocked sign-up, login, confirmation, saved attempts and storage exceptions passed');
}

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
  try {
    await desktop(browser);
    await typography(browser);
    await headline(browser);
    await demos(browser);
    await catalogue(browser);
    await examTour(browser);
    const premium = await open(browser);
    await premium.evaluate(() => {
      localStorage.IAT_PLAN = 'PRO';
      localStorage.IAT_TOKEN = 'test-session';
    });
    await premium.goto(new URL(pending.replace('=1', '=2'), base).href);
    await premium.waitForSelector('#pendingLaunchBanner.show');
    assert.match(await premium.textContent('#pendingLaunchBtn'), /Unlock Pro/);
    assert.equal(await premium.evaluate(() => localStorage.getItem('IAT_SESSION_FULL_2')), null);
    await premium.close();
    await checkPricing(browser);
    await endOfPage(browser);
    await selection(browser);
    await slowMobileScript(browser);
    await mobile(browser);
    const fallback = await open(browser, 390, { javaScriptEnabled: false });
    for (const s of ['h1', cta, '.sp-nav summary', '#performance', '.sp-coverage', '.product-grid a', '.tour-question p', '#readiness', '.dash-open', '.guide-feature', '.faq-item p', '.final .sp-button', 'footer .sp-brand']) {
      assert.ok(await fallback.locator(s).first().isVisible(), s);
    }
    await fallback.close();
    assert.deepEqual(faults, []);
    console.log('No-JS fallback passed. No broken resources, real API calls, timers or payment requests.');
  } finally {
    await browser.close();
  }
})();
