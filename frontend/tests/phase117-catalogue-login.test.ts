import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

import { CATALOGUE_STATS } from '../src/data/catalogueStats';
import { totalQuestions as pyqTotalQuestions, years as pyqYears } from '../src/components/dashboard/pyqData';
import { LESSONS_DATA } from '../src/data/lessons';

const ROOT = path.resolve(__dirname, '..', '..');
const FE = path.join(ROOT, 'frontend');
const readFe = (rel: string) => fs.readFileSync(path.join(FE, rel), 'utf8');

function extractLoginScripts() {
  const loginHtml = readFe('login.html');
  const scriptMatches = [...loginHtml.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  assert.ok(scriptMatches.length >= 3, 'Expected inline scripts in login.html');
  return {
    headScript: scriptMatches[0],
    mixpanelGuardScript: scriptMatches.find((s) => s.includes('__SP_DISABLE_SESSION_RECORDING')) || '',
    mainAuthScript: scriptMatches[scriptMatches.length - 1],
  };
}

function buildLoginSandbox({
  search = '?redirect=%2Fdashboard-react%2Findex.html',
  fetchImpl,
  online = true,
  localStorageSeed = {},
}: {
  search?: string;
  fetchImpl: (...args: any[]) => Promise<any>;
  online?: boolean;
  localStorageSeed?: Record<string, string>;
}) {
  const { headScript, mixpanelGuardScript, mainAuthScript } = extractLoginScripts();
  const mixpanelJs = readFe('assets/js/mixpanel-tracker.js');

  const store = new Map<string, string>(Object.entries(localStorageSeed));
  const elements = new Map<string, any>();
  const makeEl = (id: string) => ({
    id,
    value: '',
    disabled: false,
    textContent: '',
    innerHTML: '',
    hidden: false,
    style: { display: '' },
    className: '',
    classList: { toggle() {}, contains: () => false },
    setAttribute() {},
    addEventListener() {},
    querySelector: () => null,
    focus() {},
  });
  for (const id of [
    'login-error', 'login-email', 'login-password', 'login-btn', 'login-spin', 'login-btn-text',
    'signup-error', 'signup-success', 'signup-name', 'signup-email', 'signup-password', 'signup-confirm',
    'signup-btn', 'signup-spin', 'signup-btn-text', 'tab-login', 'tab-signup',
    'panel-login', 'panel-signup', 'auth-switch-hint', 'redirect-banner', 'redirect-banner-text',
  ]) {
    elements.set(id, makeEl(id));
  }

  let capturedMixpanelConfig: any = null;
  const navEvents: string[] = [];

  const locationObj: any = {
    protocol: 'https:',
    hostname: 'iisersmartprep.space',
    origin: 'https://iisersmartprep.space',
    pathname: '/login',
    search,
    _href: 'https://iisersmartprep.space/login' + search,
    get href() {
      return this._href;
    },
    set href(v: string) {
      navEvents.push(`href:${v}`);
      this._href = v;
    },
    replace(v: string) {
      navEvents.push(`replace:${v}`);
      this._href = v;
    },
  };

  const sandbox: any = {
    console: { log() {}, info() {}, warn() {}, error() {} },
    URL,
    URLSearchParams,
    AbortController,
    setTimeout,
    clearTimeout,
    setInterval: () => 0,
    clearInterval() {},
    encodeURIComponent,
    decodeURIComponent,
    atob: (s: string) => Buffer.from(s, 'base64').toString('binary'),
    API_BASE_URL: 'https://api.iisersmartprep.space/api',
    MIXPANEL_TOKEN: 'live_test_token_123456',
    navigator: { onLine: online },
    localStorage: {
      getItem: (k: string) => (store.has(k) ? store.get(k)! : null),
      setItem: (k: string, v: string) => store.set(k, String(v)),
      removeItem: (k: string) => store.delete(k),
      clear: () => store.clear(),
      get length() { return store.size; },
      key: (i: number) => [...store.keys()][i] ?? null,
    },
    location: locationObj,
    document: {
      location: locationObj,
      getElementById: (id: string) => elements.get(id) || null,
      querySelector: () => null,
      createElement: () => ({ src: '', async: false, type: '' }),
      getElementsByTagName: () => [{ parentNode: { insertBefore() {} } }],
    },
    mixpanel: {
      __SV: 1.2,
      init: (_token: string, cfg: any) => { capturedMixpanelConfig = cfg; },
      identify() {},
      track() {},
      people: { set() {} },
    },
    addEventListener() {},
    document_title: '',
    fetch: fetchImpl,
  };
  sandbox.window = sandbox;

  // Strip the tail DOM/timer side-effect calls cleanly after setup
  const mainTrimmed = mainAuthScript
    .replace("window.addEventListener('DOMContentLoaded', setupGoogleAuth);", '')
    .replace("window.addEventListener('load', renderGoogleButtons);", '');

  const ctx = vm.createContext(sandbox);
  vm.runInContext(headScript, ctx);
  vm.runInContext(mixpanelGuardScript, ctx);
  vm.runInContext(mixpanelJs, ctx);
  vm.runInContext(mainTrimmed, ctx);

  return { ctx, store, elements, navEvents, getCapturedMixpanelConfig: () => capturedMixpanelConfig };
}

test('Issue 3: Dashboard components, catalogueStats.ts, PYQHub, and public HTML pages agree cleanly', () => {
  assert.equal(LESSONS_DATA.length, CATALOGUE_STATS.smartLessons.totalChapters);
  assert.equal(pyqYears.length, CATALOGUE_STATS.pyqs.verifiedPapers);
  assert.equal(pyqTotalQuestions, CATALOGUE_STATS.pyqs.verifiedQuestions);

  // Verify dashboard components import CATALOGUE_STATS rather than conflicting hardcoded 78 vs 70 copy
  for (const rel of ['QuickMockModal.tsx', 'Subscription.tsx', 'Support.tsx', 'Settings.tsx']) {
    const src = readFe(path.join('src/components/dashboard', rel));
    assert.ok(src.includes('CATALOGUE_STATS'), `${rel} must consume authoritative CATALOGUE_STATS`);
  }

  const quickMockModal = readFe('src/components/dashboard/QuickMockModal.tsx');
  assert.ok(!quickMockModal.includes('275 active across 78 chapters'), 'Old ambiguous QuickMockModal text must not return');

  // Verify public HTML pages have no stale inflated numbers or login.html hops
  const pyqHtml = readFe('pyqs/pyq.html');
  assert.doesNotMatch(pyqHtml, /600\+/);
  assert.doesNotMatch(pyqHtml, /150\+ Verified PYQs/);
  assert.doesNotMatch(pyqHtml, /420\+ PYQs Free/);
  assert.ok(!pyqHtml.includes('/login.html'));

  const signupHtml = readFe('signup.html');
  assert.ok(signupHtml.includes("'/login?mode=signup'"));

  const appTsx = readFe('src/App.tsx');
  assert.ok(!appTsx.includes('/login.html'));
});

test('Issue 4: login.html disables Mixpanel session recording and normalizes redirect URLs safely', async () => {
  const env = buildLoginSandbox({
    search: '?redirect=%2Fdashboard-react%2F%3Fchapter%3Dchem_eq',
    fetchImpl: async () => ({
      ok: true,
      status: 200,
      text: async () => JSON.stringify({ token: 'jwt-abc', user: { name: 'Riya', email: 'riya@example.com', plan: 'FREE' } }),
    }),
  });

  assert.equal(env.ctx.__SP_DISABLE_SESSION_RECORDING, true);
  assert.equal(env.getCapturedMixpanelConfig()?.record_sessions_percent, 0);
  assert.equal(env.ctx.resolveFinalNavigationUrl('dashboard-react/index.html'), '/dashboard-react/');
  assert.equal(env.ctx.resolveFinalNavigationUrl('/dashboard.html'), '/dashboard-react/');
  assert.equal(env.ctx.resolveFinalNavigationUrl('/'), '/dashboard-react/');
  assert.equal(env.ctx.resolveFinalNavigationUrl('/login'), '/dashboard-react/');
  assert.equal(env.ctx.resolveFinalNavigationUrl('/signup'), '/dashboard-react/');
  assert.equal(env.ctx.safeRedirectTarget('https://evil.example/steal'), 'dashboard-react/index.html');

  env.elements.get('login-email').value = 'riya@example.com';
  env.elements.get('login-password').value = 'StrongPass!1';
  await env.ctx.handleLogin({ preventDefault() {} });

  assert.equal(env.store.get('IAT_TOKEN'), 'jwt-abc');
  assert.ok(env.navEvents.some((n) => n === 'href:/dashboard-react/?chapter=chem_eq'));
});

test('Issue 4: Wrong password (401) and rate limit (429) NEVER auto-retry; email stays preserved', async () => {
  let calls = 0;
  const env401 = buildLoginSandbox({
    fetchImpl: async () => {
      calls++;
      return {
        ok: false,
        status: 401,
        text: async () => JSON.stringify({ error: 'Invalid credentials' }),
      };
    },
  });

  env401.elements.get('login-email').value = 'student@example.com';
  env401.elements.get('login-password').value = 'WrongPass';
  await env401.ctx.handleLogin({ preventDefault() {} });

  assert.equal(calls, 1, '401 invalid credentials must NOT retry');
  assert.match(env401.elements.get('login-error').textContent, /Invalid credentials/i);
  assert.equal(env401.elements.get('login-email').value, 'student@example.com');
  assert.equal(env401.elements.get('login-btn').disabled, false);

  let calls429 = 0;
  await assert.rejects(
    () =>
      env401.ctx.__spAuthResilience.postAuthWithResilience(
        'https://api.iisersmartprep.space/api/login',
        { email: 'a@b.com', password: 'x' },
        {
          idempotent: true,
          retryDelayMs: 5,
        }
      ),
    (err: any) => err && err.status === 401
  );

  const env429 = buildLoginSandbox({
    fetchImpl: async () => {
      calls429++;
      return { ok: false, status: 429, text: async () => JSON.stringify({ error: 'Too many login attempts' }) };
    },
  });
  await assert.rejects(
    () =>
      env429.ctx.__spAuthResilience.postAuthWithResilience(
        'https://api.iisersmartprep.space/api/login',
        { email: 'a@b.com', password: 'x' },
        { idempotent: true, retryDelayMs: 5 }
      ),
    (err: any) => err && err.status === 429
  );
  assert.equal(calls429, 1, '429 rate limit must NOT auto-retry');
});

test('Issue 4: Transient network drop / 503 retries ONCE for idempotent login and recovers; signup NEVER auto-retries; double-click locked', async () => {
  let attempt = 0;
  let retryUiFired = false;
  const env = buildLoginSandbox({
    fetchImpl: async () => {
      attempt++;
      if (attempt === 1) {
        throw new TypeError('Failed to fetch');
      }
      return {
        ok: true,
        status: 200,
        text: async () => JSON.stringify({ token: 'jwt-recovered', user: { name: 'Riya', email: 'riya@example.com', plan: 'PRO' } }),
      };
    },
  });

  const { postAuthWithResilience, authInFlight } = env.ctx.__spAuthResilience;
  const res = await postAuthWithResilience(
    'https://api.iisersmartprep.space/api/login',
    { email: 'riya@example.com', password: 'secret' },
    {
      idempotent: true,
      retryDelayMs: 5,
      onRetry: () => { retryUiFired = true; },
    }
  );
  assert.equal(attempt, 2);
  assert.equal(retryUiFired, true);
  assert.equal(res.data.token, 'jwt-recovered');

  // Non-idempotent signup NEVER retries even on 503
  let signupAttempts = 0;
  const envSignup = buildLoginSandbox({
    fetchImpl: async () => {
      signupAttempts++;
      return {
        ok: false,
        status: 503,
        text: async () => '<html><body>503 Service Unavailable</body></html>',
      };
    },
  });
  envSignup.elements.get('signup-name').value = 'Test';
  envSignup.elements.get('signup-email').value = 'test@example.com';
  envSignup.elements.get('signup-password').value = 'StrongPass!1';
  envSignup.elements.get('signup-confirm').value = 'StrongPass!1';
  await envSignup.ctx.handleSignup({ preventDefault() {} });
  assert.equal(signupAttempts, 1, 'Signup must NEVER auto-retry');
  assert.equal(envSignup.elements.get('signup-btn').disabled, false);
  assert.match(envSignup.elements.get('signup-error').textContent, /temporarily unavailable/i);

  // Rapid duplicate-click lock stops overlapping handleLogin submissions
  let slowCalls = 0;
  let releaseSlow!: () => void;
  const slowGate = new Promise<void>((resolve) => { releaseSlow = resolve; });
  const envLock = buildLoginSandbox({
    fetchImpl: async () => {
      slowCalls++;
      await slowGate;
      return {
        ok: true,
        status: 200,
        text: async () => JSON.stringify({ token: 'jwt-once', user: { name: 'Riya', email: 'riya@example.com', plan: 'FREE' } }),
      };
    },
  });
  envLock.elements.get('login-email').value = 'riya@example.com';
  envLock.elements.get('login-password').value = 'StrongPass!1';
  const p1 = envLock.ctx.handleLogin({ preventDefault() {} });
  const p2 = envLock.ctx.handleLogin({ preventDefault() {} });
  assert.equal(envLock.ctx.__spAuthResilience.authInFlight.login, true);
  releaseSlow();
  await Promise.all([p1, p2]);
  assert.equal(slowCalls, 1, 'Duplicate click while in flight must not dispatch second request');
  assert.ok(authInFlight);
});

test('Issue 5: Default post-login and post-signup route directly to /dashboard-react/, block stale/loop redirects, and keep explicit protected destinations', async () => {
  // 1. Existing student login without ?redirect= lands directly on /dashboard-react/
  const envDefaultLogin = buildLoginSandbox({
    search: '',
    fetchImpl: async () => ({
      ok: true,
      status: 200,
      text: async () => JSON.stringify({
        token: 'jwt-existing',
        user: { name: 'Riya', email: 'riya@example.com', plan: 'PRO' },
      }),
    }),
  });
  envDefaultLogin.elements.get('login-email').value = 'riya@example.com';
  envDefaultLogin.elements.get('login-password').value = 'ValidPass#2027';
  await envDefaultLogin.ctx.handleLogin({ preventDefault() {} });
  assert.ok(envDefaultLogin.navEvents.some((e) => e === 'href:/dashboard-react/'));

  // 2. Existing student with stale ?redirect=/ or /index.html or /dashboard.html or /login is rescued to /dashboard-react/
  for (const badSearch of [
    '?redirect=%2F',
    '?redirect=%2Findex.html',
    '?redirect=%2Fdashboard.html',
    '?redirect=%2Flogin',
    '?redirect=%2Fsignup',
    '?redirect=https%3A%2F%2Fevil.example%2Fphish',
  ]) {
    const envStale = buildLoginSandbox({
      search: badSearch,
      fetchImpl: async () => ({
        ok: true,
        status: 200,
        text: async () => JSON.stringify({ token: 'jwt-ok', user: { name: 'Riya', email: 'riya@example.com', plan: 'FREE' } }),
      }),
    });
    envStale.elements.get('login-email').value = 'riya@example.com';
    envStale.elements.get('login-password').value = 'ValidPass#2027';
    await envStale.ctx.handleLogin({ preventDefault() {} });
    assert.ok(
      envStale.navEvents.some((e) => e === 'href:/dashboard-react/'),
      `Expected /dashboard-react/ for ${badSearch}, got ${JSON.stringify(envStale.navEvents)}`
    );
  }

  // 3. New student signup without explicit protected resource lands on /dashboard-react/?returnTo=path for study-plan setup
  const envSignup = buildLoginSandbox({
    search: '?mode=signup',
    fetchImpl: async () => ({
      ok: true,
      status: 200,
      text: async () => JSON.stringify({
        token: 'jwt-new',
        user: { name: 'Arjun', email: 'arjun@example.com', plan: 'FREE' },
      }),
    }),
  });
  envSignup.elements.get('signup-name').value = 'Arjun';
  envSignup.elements.get('signup-email').value = 'arjun@example.com';
  envSignup.elements.get('signup-password').value = 'StrongPass!2027';
  envSignup.elements.get('signup-confirm').value = 'StrongPass!2027';
  await envSignup.ctx.handleSignup({ preventDefault() {} });
  // Wait for 600ms post-signup navigation callback
  await new Promise((r) => setTimeout(r, 650));
  assert.ok(
    envSignup.navEvents.some((e) => e === 'href:/dashboard-react/?returnTo=path'),
    `Expected /dashboard-react/?returnTo=path after new signup, got ${JSON.stringify(envSignup.navEvents)}`
  );

  // 4. Already-authenticated visit to /login with valid token immediately redirects to /dashboard-react/
  const validExp = Math.floor(Date.now() / 1000) + 3600;
  const fakeHeader = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url');
  const fakePayload = Buffer.from(JSON.stringify({ id: 'u1', exp: validExp })).toString('base64url');
  const envAuthed = buildLoginSandbox({
    search: '',
    localStorageSeed: { IAT_TOKEN: `${fakeHeader}.${fakePayload}.sig` },
    fetchImpl: async () => ({ ok: true, status: 200, text: async () => '{}' }),
  });
  assert.ok(envAuthed.navEvents.some((e) => e === 'replace:/dashboard-react/'));

  // 5. Expired JWT on /login clears stale token instead of causing redirect loop
  const expiredPayload = Buffer.from(JSON.stringify({ id: 'u1', exp: Math.floor(Date.now() / 1000) - 60 })).toString('base64url');
  const envExpired = buildLoginSandbox({
    search: '',
    localStorageSeed: { IAT_TOKEN: `${fakeHeader}.${expiredPayload}.sig` },
    fetchImpl: async () => ({ ok: true, status: 200, text: async () => '{}' }),
  });
  assert.equal(envExpired.navEvents.length, 0);
  assert.equal(envExpired.store.get('IAT_TOKEN'), undefined);

  // 6. Logout links in Sidebar and Settings clear session and target /login (not /index.html)
  for (const rel of ['src/components/layout/Sidebar.tsx', 'src/components/dashboard/Settings.tsx']) {
    const src = readFe(rel);
    assert.ok(src.includes("clearStudentSession()"), `${rel} must call clearStudentSession()`);
    assert.ok(src.includes("window.location.replace('/login')"), `${rel} must redirect logout to /login`);
  }
});
