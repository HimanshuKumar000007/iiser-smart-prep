const { test, describe } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');
const FE = path.join(ROOT, 'frontend');
const LOGIN_PATH = path.join(FE, 'login.html');
const LOGIN_CSS_PATH = path.join(FE, 'assets', 'css', 'login.css');
const SIGNUP_PATH = path.join(FE, 'signup.html');

describe('Auth Pages Homepage UI Redesign & Functional Contracts', () => {
  const loginHtml = fs.readFileSync(LOGIN_PATH, 'utf8');
  const loginCss = fs.readFileSync(LOGIN_CSS_PATH, 'utf8');
  const signupHtml = fs.readFileSync(SIGNUP_PATH, 'utf8');

  test('preserves noindex boundaries, required font assets, and zero third-party icon/font bloat', () => {
    assert.match(loginHtml, /<meta\s+name="robots"\s+content="noindex,\s*nofollow"/i);
    assert.match(signupHtml, /<meta\s+name="robots"\s+content="noindex,\s*nofollow"/i);
    assert.match(loginHtml, /href="\/assets\/css\/login\.css"/);
    assert.doesNotMatch(loginHtml, /font-awesome|fonts\.googleapis\.com/i);
    for (const fontFile of [
      'poppins-latin-400-normal.woff2',
      'poppins-latin-500-normal.woff2',
      'poppins-latin-600-normal.woff2',
      'poppins-latin-700-normal.woff2',
      'instrument-serif-italic.woff2',
    ]) {
      assert.ok(fs.existsSync(path.join(FE, 'assets', 'fonts', fontFile)), `Missing self-hosted font ${fontFile}`);
    }
    assert.match(loginCss, /--paper:\s*#f8fbff/);
    assert.match(loginCss, /--blue:\s*#006dce/);
    assert.match(loginCss, /Instrument Serif/);
  });

  test('preserves all required DOM hooks, auth API calls, localStorage keys, and accessible labels', () => {
    for (const reqId of [
      'tab-login', 'tab-signup', 'panel-login', 'panel-signup',
      'loginForm', 'login-email', 'login-password', 'login-error', 'login-btn', 'login-spin', 'login-btn-text',
      'signupForm', 'signup-name', 'signup-email', 'signup-password', 'signup-confirm',
      's1', 's2', 's3', 's4', 'signup-error', 'signup-success', 'signup-btn', 'signup-spin', 'signup-btn-text',
      'google-btn-login', 'google-btn-signup',
    ]) {
      assert.match(loginHtml, new RegExp(`id="${reqId}"`), `Missing DOM ID #${reqId}`);
    }
    assert.match(loginHtml, /localStorage\.getItem\('IAT_TOKEN'\)/);
    assert.match(loginHtml, /'CURRENT_MOCK'/);
    assert.match(loginHtml, /'CURRENT_MOCK_TYPE'/);
    assert.match(loginHtml, /\$\{API_BASE\}\/login/);
    assert.match(loginHtml, /\$\{API_BASE\}\/signup/);
    assert.match(loginHtml, /\$\{API_BASE\}\/auth\/google/);
    assert.match(loginHtml, /<label\s+for="login-email"/);
    assert.match(loginHtml, /<label\s+for="login-password"/);
    assert.match(loginHtml, /<label\s+for="signup-name"/);
    assert.match(loginHtml, /<label\s+for="signup-password"/);
    assert.match(loginHtml, /<label\s+for="signup-confirm"/);
  });

  test('safeRedirectTarget blocks open redirects and preserves same-origin destinations', () => {
    const fnMatch = loginHtml.match(/function safeRedirectTarget\(raw\)\s*\{[\s\S]*?\n    \}/);
    assert.ok(fnMatch, 'Missing safeRedirectTarget function');
    const sandbox = { window: { location: { origin: 'https://iisersmartprep.space' } }, URL };
    vm.createContext(sandbox);
    vm.runInContext(fnMatch[0], sandbox);
    const fn = sandbox.safeRedirectTarget;
    assert.equal(fn('/dashboard-react/index.html?chapter=phy_units'), '/dashboard-react/index.html?chapter=phy_units');
    assert.equal(fn('/mock_test/full_mock_test_homepage?pendingMock=1'), '/mock_test/full_mock_test_homepage?pendingMock=1');
    assert.equal(fn('https://evil.example/steal'), 'dashboard-react/index.html');
    assert.equal(fn('//evil.example/steal'), 'dashboard-react/index.html');
    assert.equal(fn('%2F%2Fevil.example/steal'), 'dashboard-react/index.html');
    assert.equal(fn('javascript:alert(1)'), 'dashboard-react/index.html');
    assert.equal(fn('\\evil\\path'), 'dashboard-react/index.html');
    assert.equal(fn(''), 'dashboard-react/index.html');
  });

  test('avoids fabricated claims or repeated workspace promo cards and resolves all internal navigation links on disk', () => {
    assert.doesNotMatch(loginHtml, /Ananya Sharma|AIR 142|15,400\+|#1 IISER|Student Workspace|Free to start/i);
    assert.match(loginHtml, /You don&rsquo;t have to be perfectly prepared to <em>get started\./);
    assert.match(loginHtml, /Your journey to IISER starts here\./);
    assert.doesNotMatch(loginCss, /\.preview-stats/);
    const hrefs = [...loginHtml.matchAll(/href="([^"]+)"/g)].map(m => m[1]);
    for (const h of hrefs) {
      if (!h.startsWith('/') || h.startsWith('//')) continue;
      const clean = h.split('#')[0].split('?')[0].replace(/^\//, '');
      const ok = clean === ''
        ? fs.existsSync(path.join(FE, 'index.html'))
        : (fs.existsSync(path.join(FE, clean)) ||
           fs.existsSync(path.join(FE, clean + '.html')) ||
           fs.existsSync(path.join(FE, clean, 'index.html')));
      assert.ok(ok, `Broken internal href on login.html: ${h}`);
    }
  });
});
