const { test, describe } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const FE = path.resolve(__dirname, '../frontend');

function readHtml(rel) {
  return fs.readFileSync(path.join(FE, rel), 'utf8');
}

function makeJwt(payload) {
  const b64u = (obj) => Buffer.from(JSON.stringify(obj), 'utf8').toString('base64url');
  return `${b64u({ alg: 'HS256', typ: 'JWT' })}.${b64u(payload)}.sig`;
}

function runHeadRedirectScript(rel, { token = null, hostname = 'iisersmartprep.space', search = '', throwStorage = false } = {}) {
  const html = readHtml(rel);
  const match = html.match(/<script>([\s\S]*?)<\/script>/);
  assert.ok(match, `Missing inline head script in ${rel}`);

  const store = new Map();
  if (token !== null) store.set('IAT_TOKEN', token);
  const listeners = {};
  const replaced = [];

  const ctx = {
    window: {
      location: {
        hostname,
        origin: `https://${hostname}`,
        search,
        replace: (url) => replaced.push(url),
      },
      addEventListener: (event, fn) => {
        (listeners[event] ||= []).push(fn);
      },
    },
    document: {
      documentElement: {
        classList: { add() {}, toggle() {} },
        dataset: {},
      },
    },
    localStorage: throwStorage
      ? {
          getItem() { throw new Error('storage blocked'); },
          removeItem() { throw new Error('storage blocked'); },
        }
      : {
          getItem: (key) => (store.has(key) ? store.get(key) : null),
          removeItem: (key) => store.delete(key),
        },
    URL,
    URLSearchParams,
    decodeURIComponent,
    atob: (s) => Buffer.from(s, 'base64').toString('binary'),
    TextDecoder,
    Uint8Array,
    Date,
  };

  vm.runInNewContext(match[1], ctx);
  return { replaced, store, listeners };
}

describe('Returning-user dashboard redirect & SEO safety', () => {
  const futureJwt = makeJwt({ id: 'u1', name: 'Ananya', exp: Math.floor(Date.now() / 1000) + 3600 });
  const unicodeJwt = makeJwt({ id: 'u2', name: 'राम 🎓', exp: Math.floor(Date.now() / 1000) + 3600 });
  const expiredJwt = makeJwt({ id: 'u3', name: 'Expired', exp: Math.floor(Date.now() / 1000) - 60 });
  const noExpJwt = makeJwt({ id: 'u4', name: 'NoExp' });

  test('homepage stays crawlable & indexable for search engines (no meta refresh, no unauthenticated redirect)', () => {
    const home = readHtml('index.html');
    assert.doesNotMatch(home, /<meta[^>]*http-equiv=["']refresh["']/i);
    assert.match(home, /<link\s+rel="canonical"\s+href="https:\/\/iisersmartprep\.space\/"/);
    assert.match(home, /<meta\s+name="robots"\s+content="index,\s*follow,/i);

    assert.deepEqual(runHeadRedirectScript('index.html', { token: null }).replaced, []);
    assert.deepEqual(runHeadRedirectScript('index.html', { throwStorage: true }).replaced, []);
  });

  test('auth and alias entry pages preserve noindex boundaries', () => {
    for (const rel of ['login.html', 'landing.html', 'onboarding.html', 'signup.html']) {
      assert.match(readHtml(rel), /<meta\s+name="robots"\s+content="noindex,\s*nofollow"/i, rel);
    }
  });

  for (const rel of ['index.html', 'landing.html']) {
    test(`${rel} redirects active sessions to /dashboard-react/ and ignores invalid/guest/expired tokens`, () => {
      for (const bad of [null, 'undefined', 'null', '   ', 'guest_session_iat_2027']) {
        assert.deepEqual(runHeadRedirectScript(rel, { token: bad }).replaced, [], `${rel} token=${String(bad)}`);
      }
      assert.deepEqual(runHeadRedirectScript(rel, { token: 'dev-bypass-token', hostname: 'iisersmartprep.space' }).replaced, []);
      assert.deepEqual(runHeadRedirectScript(rel, { token: 'dev-bypass-token', hostname: 'localhost' }).replaced, ['/dashboard-react/']);
      assert.deepEqual(runHeadRedirectScript(rel, { token: futureJwt }).replaced, ['/dashboard-react/']);
      assert.deepEqual(runHeadRedirectScript(rel, { token: unicodeJwt }).replaced, ['/dashboard-react/']);
      assert.deepEqual(runHeadRedirectScript(rel, { token: noExpJwt }).replaced, ['/dashboard-react/']);

      const expired = runHeadRedirectScript(rel, { token: expiredJwt });
      assert.deepEqual(expired.replaced, []);
      assert.equal(expired.store.has('IAT_TOKEN'), false);

      assert.deepEqual(runHeadRedirectScript(rel, { throwStorage: true }).replaced, []);

      const bf = runHeadRedirectScript(rel, { token: null });
      bf.store.set('IAT_TOKEN', futureJwt);
      bf.listeners.pageshow.forEach((fn) => fn({ persisted: false }));
      assert.deepEqual(bf.replaced, []);
      bf.listeners.pageshow.forEach((fn) => fn({ persisted: true }));
      assert.deepEqual(bf.replaced, ['/dashboard-react/']);
    });
  }

  test('onboarding.html routes active sessions to My Path and logged-out/guest/expired visitors to signup', () => {
    assert.deepEqual(runHeadRedirectScript('onboarding.html', { token: futureJwt }).replaced, ['/dashboard-react/?returnTo=path']);
    assert.deepEqual(runHeadRedirectScript('onboarding.html', { token: unicodeJwt }).replaced, ['/dashboard-react/?returnTo=path']);
    assert.deepEqual(runHeadRedirectScript('onboarding.html', { token: null }).replaced, ['/login?mode=signup']);
    assert.deepEqual(runHeadRedirectScript('onboarding.html', { token: 'guest_session_iat_2027' }).replaced, ['/login?mode=signup']);
    assert.deepEqual(runHeadRedirectScript('onboarding.html', { token: expiredJwt }).replaced, ['/login?mode=signup']);
    assert.deepEqual(runHeadRedirectScript('onboarding.html', { token: 'dev-bypass-token', hostname: 'iisersmartprep.space' }).replaced, ['/login?mode=signup']);

    const bf = runHeadRedirectScript('onboarding.html', { token: null });
    bf.store.set('IAT_TOKEN', futureJwt);
    bf.listeners.pageshow.forEach((fn) => fn({ persisted: true }));
    assert.deepEqual(bf.replaced, ['/login?mode=signup', '/dashboard-react/?returnTo=path']);
  });

  test('login.html redirects active sessions safely, rejects guest/expired tokens, and handles bfcache', () => {
    assert.deepEqual(runHeadRedirectScript('login.html', { token: futureJwt }).replaced, ['/dashboard-react/']);
    assert.deepEqual(runHeadRedirectScript('login.html', { token: unicodeJwt }).replaced, ['/dashboard-react/']);
    assert.deepEqual(runHeadRedirectScript('login.html', { token: futureJwt, search: '?redirect=/login' }).replaced, ['/dashboard-react/']);
    assert.deepEqual(runHeadRedirectScript('login.html', { token: futureJwt, search: '?redirect=/signup' }).replaced, ['/dashboard-react/']);
    assert.deepEqual(runHeadRedirectScript('login.html', { token: futureJwt, search: '?redirect=/' }).replaced, ['/dashboard-react/']);
    assert.deepEqual(runHeadRedirectScript('login.html', { token: futureJwt, search: '?redirect=https://evil.example/x' }).replaced, ['/dashboard-react/']);
    assert.deepEqual(
      runHeadRedirectScript('login.html', { token: futureJwt, search: '?redirect=%2Fmock_test%2Ffull_mock_test_homepage%3FpendingMock%3D1' }).replaced,
      ['/mock_test/full_mock_test_homepage?pendingMock=1']
    );
    assert.deepEqual(runHeadRedirectScript('login.html', { token: 'guest_session_iat_2027' }).replaced, []);
    assert.deepEqual(runHeadRedirectScript('login.html', { token: 'dev-bypass-token', hostname: 'iisersmartprep.space' }).replaced, []);
    assert.deepEqual(runHeadRedirectScript('login.html', { token: 'dev-bypass-token', hostname: 'localhost' }).replaced, ['/dashboard-react/']);

    const expired = runHeadRedirectScript('login.html', { token: expiredJwt });
    assert.deepEqual(expired.replaced, []);
    assert.equal(expired.store.has('IAT_TOKEN'), false);

    const bf = runHeadRedirectScript('login.html', { token: null });
    bf.store.set('IAT_TOKEN', futureJwt);
    bf.listeners.pageshow.forEach((fn) => fn({ persisted: true }));
    assert.deepEqual(bf.replaced, ['/dashboard-react/']);
  });

  test('signup.html redirects active sessions directly without looping through login', () => {
    assert.deepEqual(runHeadRedirectScript('signup.html', { token: futureJwt }).replaced, ['/dashboard-react/']);
    assert.deepEqual(runHeadRedirectScript('signup.html', { token: unicodeJwt }).replaced, ['/dashboard-react/']);
    assert.deepEqual(runHeadRedirectScript('signup.html', { token: futureJwt, search: '?redirect=/login' }).replaced, ['/dashboard-react/']);
    assert.deepEqual(runHeadRedirectScript('signup.html', { token: futureJwt, search: '?redirect=/signup' }).replaced, ['/dashboard-react/']);
    assert.deepEqual(runHeadRedirectScript('signup.html', { token: futureJwt, search: '?redirect=https://evil.example/x' }).replaced, ['/dashboard-react/']);
    assert.deepEqual(
      runHeadRedirectScript('signup.html', { token: futureJwt, search: '?redirect=%2Fmock_test%2Ffull_mock_test_homepage%3FpendingMock%3D1' }).replaced,
      ['/mock_test/full_mock_test_homepage?pendingMock=1']
    );
    assert.deepEqual(runHeadRedirectScript('signup.html', { token: 'guest_session_iat_2027' }).replaced, ['/login?mode=signup']);
    assert.deepEqual(runHeadRedirectScript('signup.html', { token: expiredJwt }).replaced, ['/login?mode=signup']);
    assert.deepEqual(runHeadRedirectScript('signup.html', { token: 'dev-bypass-token', hostname: 'iisersmartprep.space' }).replaced, ['/login?mode=signup']);
    assert.deepEqual(runHeadRedirectScript('signup.html', { token: 'dev-bypass-token', hostname: 'localhost' }).replaced, ['/dashboard-react/']);

    const bf = runHeadRedirectScript('signup.html', { token: null });
    bf.store.set('IAT_TOKEN', futureJwt);
    bf.listeners.pageshow.forEach((fn) => fn({ persisted: true }));
    assert.deepEqual(bf.replaced, ['/login?mode=signup', '/dashboard-react/']);
  });
});
