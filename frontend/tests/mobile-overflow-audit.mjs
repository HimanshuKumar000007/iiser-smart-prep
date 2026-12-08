/**
 * Automated Chrome CDP Multi-Viewport & Overflow Audit for SmartPrep Revision Notes.
 *
 * Tests Chemistry Ch 1 (Topics 1, 3, 5, 8, 9, Master Overview, Active Recall),
 * Mathematics Ch 1 (Sets), and Physics Ch 26 (Atoms) across:
 *   - 320, 360, 375, 390, 412, 430, 600, 768, 1024, 1440px viewports + 667x375 landscape
 *   - Both dark and light themes
 *   - Diagram expand/zoom lightbox, segmented mode switching, topic sheet drawer
 *
 * Usage (with Vite dev server running on http://localhost:3000):
 *   node frontend/tests/mobile-overflow-audit.mjs
 */

import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import assert from 'node:assert/strict';

const BASE_URL = process.env.SMARTPREP_URL || 'http://localhost:3000/dashboard-react/index.html';
const CHROME_PATH =
  process.env.CHROME_PATH ||
  [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  ].find((p) => fs.existsSync(p));

const VIEWPORTS = [
  { name: '320px (Very small phone)', width: 320, height: 568 },
  { name: '360px (Compact Android)', width: 360, height: 740 },
  { name: '375px (Small iPhone)', width: 375, height: 667 },
  { name: '390px (Standard iPhone)', width: 390, height: 844 },
  { name: '412px (Android)', width: 412, height: 915 },
  { name: '430px (Large phone)', width: 430, height: 932 },
  { name: '600px (Small tablet)', width: 600, height: 960 },
  { name: '768px (Tablet)', width: 768, height: 1024 },
  { name: '1024px (Small laptop)', width: 1024, height: 768 },
  { name: '1440px (Desktop)', width: 1440, height: 900 },
  { name: '667x375 (Landscape mobile)', width: 667, height: 375 },
];

class CdpClient {
  constructor(ws) {
    this.ws = ws;
    this.id = 1;
    this.pending = new Map();
    ws.addEventListener('message', (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message));
        else resolve(msg.result);
      }
    });
  }
  send(method, params = {}) {
    const id = this.id++;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  async eval(expression) {
    const res = await this.send('Runtime.evaluate', {
      expression,
      returnByValue: true,
      awaitPromise: true,
    });
    if (res.exceptionDetails) {
      throw new Error(res.exceptionDetails.text || 'Eval error');
    }
    return res.result?.value;
  }
}

async function waitForSelector(cdp, predicateJs, timeoutMs = 45000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    const ok = await cdp.eval(`Boolean(${predicateJs})`);
    if (ok) return true;
    await new Promise((r) => setTimeout(r, 150));
  }
  return false;
}

async function run() {
  assert.ok(CHROME_PATH, 'Chrome or Edge binary not found for headless CDP overflow verification');
  const debugPort = 9235 + Math.floor(Math.random() * 50);
  const userDataDir = path.join(os.tmpdir(), 'sp-audit-' + Date.now());
  fs.mkdirSync(userDataDir, { recursive: true });

  const chrome = spawn(
    CHROME_PATH,
    [
      '--headless=new',
      '--disable-gpu',
      '--no-sandbox',
      `--remote-debugging-port=${debugPort}`,
      `--user-data-dir=${userDataDir}`,
      'about:blank',
    ],
    { stdio: 'ignore' }
  );

  try {
    let targets;
    for (let i = 0; i < 40; i++) {
      try {
        const r = await fetch(`http://127.0.0.1:${debugPort}/json/list`);
        targets = await r.json();
        if (targets.length) break;
      } catch {
        await new Promise((r) => setTimeout(r, 200));
      }
    }
    const pageTarget = targets.find((t) => t.type === 'page') || targets[0];
    const ws = new WebSocket(pageTarget.webSocketDebuggerUrl);
    await new Promise((r) => ws.addEventListener('open', r));
    const cdp = new CdpClient(ws);
    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');

    const auditScenario = async ({ lesson, label, prepFn, checkViewports }) => {
      await cdp.send('Emulation.setDeviceMetricsOverride', {
        width: 390,
        height: 844,
        deviceScaleFactor: 2,
        mobile: true,
      });
      await cdp.send('Page.navigate', { url: `${BASE_URL}?lesson=${lesson}` });
      const tabReady = await waitForSelector(
        cdp,
        `[...document.querySelectorAll('button')].find(b => /Revision Notes|Notes/i.test(b.textContent || ''))`
      );
      assert.ok(tabReady, `Revision Notes tab did not render for ${lesson}`);

      await cdp.eval(`(() => {
        const btns = [...document.querySelectorAll('button')];
        const b = btns.find(x => x.textContent && x.textContent.includes('Revision Notes')) ||
                  btns.find(x => x.textContent && x.textContent.trim() === 'Notes');
        b?.click();
      })()`);

      const contentReady = await waitForSelector(
        cdp,
        `document.querySelector('[data-revision-engine="universal"], [data-smartprep-rev="true"]')`
      );
      assert.ok(contentReady, `Revision Notes content container did not render for ${lesson}`);

      // Helper exposed to jump topics genuinely via the mobile Topic Sheet
      const openMobileTopic = async (topicPrefix) => {
        await cdp.eval(`(() => {
          const tocBtn = document.querySelector('button[aria-label="Open topics list"]');
          tocBtn?.click();
        })()`);
        await new Promise((r) => setTimeout(r, 250));
        const clicked = await cdp.eval(`(() => {
          const btns = [...document.querySelectorAll('nav button, div button')];
          const target = btns.find(b => b.textContent && b.textContent.trim().startsWith(${JSON.stringify(topicPrefix)}));
          if (!target) return false;
          target.click();
          return true;
        })()`);
        assert.equal(clicked, true, `Topic button starting with ${topicPrefix} should exist in mobile drawer`);
        await new Promise((r) => setTimeout(r, 450));
      };

      if (prepFn) {
        if (typeof prepFn === 'function') {
          await prepFn({ openMobileTopic, cdp });
        } else {
          await cdp.eval(prepFn);
        }
        await new Promise((r) => setTimeout(r, 450));
      }

      const vps = checkViewports || VIEWPORTS;
      const results = [];
      for (const vp of vps) {
        await cdp.send('Emulation.setDeviceMetricsOverride', {
          width: vp.width,
          height: vp.height,
          deviceScaleFactor: vp.width < 768 ? 2 : 1,
          mobile: vp.width < 768,
        });
        await new Promise((r) => setTimeout(r, 200));
        const metrics = await cdp.eval(`(() => {
          const docOverflow = document.documentElement.scrollWidth > window.innerWidth;
          const scroller = document.getElementById('lesson-reader-scroll-container');
          const scrollerOverflow = scroller ? scroller.scrollWidth > scroller.clientWidth + 1 : false;
          const root = document.querySelector('[data-revision-engine="universal"], [data-smartprep-rev="true"]');
          const article = root?.querySelector('article') || root?.querySelector(':scope > div.space-y-6 > div, :scope > div.grid > div, :scope > div:nth-child(2)') || root;
          const prose = article?.querySelector('div[class*="border-l-"]') || article?.querySelector('p') || article;
          const artRect = article ? article.getBoundingClientRect() : null;
          const proseRect = prose ? prose.getBoundingClientRect() : null;
          const bodyFontPx = prose ? parseFloat(getComputedStyle(prose).fontSize) : null;
          const clippedSvgs = [...(root?.querySelectorAll('svg') || [])].filter(s => {
            const r = s.getBoundingClientRect();
            return r.width > window.innerWidth + 1;
          }).length;
          const diagSvg = [...(root?.querySelectorAll('svg[viewBox]') || [])].find((s) => {
            const vb = s.getAttribute('viewBox') || '';
            return vb !== '0 0 24 24' && s.getBoundingClientRect().width > 40;
          });
          const diagRect = diagSvg ? diagSvg.getBoundingClientRect() : null;
          return {
            innerWidth: window.innerWidth,
            scrollWidth: document.documentElement.scrollWidth,
            docOverflow,
            scrollerOverflow,
            clippedSvgs,
            articleWidth: artRect ? Math.round(artRect.width) : null,
            articlePct: artRect ? +((artRect.width / window.innerWidth) * 100).toFixed(1) : null,
            proseWidth: proseRect ? Math.round(proseRect.width) : null,
            prosePct: proseRect ? +((proseRect.width / window.innerWidth) * 100).toFixed(1) : null,
            sampleSvg: diagRect ? Math.round(diagRect.width) + 'x' + Math.round(diagRect.height) : null,
            bodyFontPx,
          };
        })()`);

        assert.equal(
          metrics.docOverflow,
          false,
          `Horizontal document overflow at ${vp.name} in ${label}: scrollWidth=${metrics.scrollWidth} > innerWidth=${metrics.innerWidth}`
        );
        assert.equal(
          metrics.scrollerOverflow,
          false,
          `Lesson scroller overflow at ${vp.name} in ${label}`
        );
        assert.equal(metrics.clippedSvgs, 0, `SVG overflowed viewport at ${vp.name} in ${label}`);
        if (vp.width < 768 && metrics.articlePct !== null) {
          assert.ok(
            metrics.articlePct >= 90,
            `Expected mobile reading canvas >=90% of ${vp.width}px in ${label}, got ${metrics.articlePct}% (${metrics.articleWidth}px)`
          );
          if (metrics.bodyFontPx !== null) {
            assert.ok(
              metrics.bodyFontPx >= 15,
              `Expected readable body font >=15px on mobile in ${label}, got ${metrics.bodyFontPx}px`
            );
          }
        }
        results.push({ label, vp: vp.name, ...metrics });
      }
      return results;
    };

    const allResults = [];

    // 1. Chemistry Ch 1 Topic 5 (Mole Concept — equations, SVG triangle, table, calculator) across ALL 11 viewports
    allResults.push(
      ...(await auditScenario({
        lesson: 'chem_basic_concepts',
        label: 'Chem Ch1 Topic 5 (Mole Concept, Dark)',
        prepFn: async ({ openMobileTopic }) => {
          await cdp.eval(`document.documentElement.classList.remove('light')`);
          await openMobileTopic('05');
        },
      }))
    );

    // Test Diagram Expand & Zoom modal on 390px without mutating scrollTop
    await cdp.send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
    const zoomTest = await cdp.eval(`(() => {
      const scroller = document.getElementById('lesson-reader-scroll-container');
      const beforeScroll = scroller ? scroller.scrollTop : window.scrollY;
      const zoomBtn = [...document.querySelectorAll('button')].find(b => /Zoom/i.test(b.getAttribute('aria-label') || ''));
      if (!zoomBtn) return { found: false };
      zoomBtn.click();
      return { found: true, beforeScroll };
    })()`);
    assert.equal(zoomTest.found, true, 'Diagram Zoom button should exist on Topic 5 Mole Triangle');
    await new Promise((r) => setTimeout(r, 200));
    const modalCheck = await cdp.eval(`(() => {
      const dlg = document.querySelector('[role="dialog"]');
      const closeBtn = dlg?.querySelector('button[aria-label="Close expanded diagram"]');
      closeBtn?.click();
      const scroller = document.getElementById('lesson-reader-scroll-container');
      const afterScroll = scroller ? scroller.scrollTop : window.scrollY;
      return { hasDialog: !!dlg, scrollUnchanged: afterScroll === ${zoomTest.beforeScroll} };
    })()`);
    assert.equal(modalCheck.hasDialog, true, 'Diagram full-screen Zoom modal should open');
    assert.equal(modalCheck.scrollUnchanged, true, 'Diagram modal must not change underlying scroll position');

    // 2. Chemistry Ch 1 Topic 9 (Stoichiometry — longest formulas, Limiting Reagent simulator, ICE table) across ALL 11 viewports
    allResults.push(
      ...(await auditScenario({
        lesson: 'chem_basic_concepts',
        label: 'Chem Ch1 Topic 9 (Stoichiometry, Dark)',
        prepFn: async ({ openMobileTopic }) => {
          await openMobileTopic('09');
        },
      }))
    );

    // Verify interactive stoichiometry simulator on Topic 9 at 360px
    await cdp.send('Emulation.setDeviceMetricsOverride', { width: 360, height: 740, deviceScaleFactor: 2, mobile: true });
    const simReady = await waitForSelector(
      cdp,
      `[...document.querySelectorAll('button')].find(b => /Haber|Combustion|Thermite/i.test(b.textContent || ''))`,
      5000
    );
    assert.equal(simReady, true, 'Interactive simulator preset button should render on Topic 9');
    const interactiveCheck = await cdp.eval(`(() => {
      const presetBtn = [...document.querySelectorAll('button')].find(b => /Haber|Combustion|Thermite/i.test(b.textContent || ''));
      if (!presetBtn) return { clicked: false, ok: false };
      presetBtn.click();
      return {
        clicked: true,
        ok: document.documentElement.scrollWidth <= window.innerWidth,
      };
    })()`);
    assert.equal(interactiveCheck.clicked, true, 'Interactive simulator preset button clicked');
    assert.equal(interactiveCheck.ok, true, 'Interactive simulator update must not trigger horizontal overflow');

    // 3. Chemistry Ch 1 Topic 3 (Laws & 5-col table) in Light Mode
    allResults.push(
      ...(await auditScenario({
        lesson: 'chem_basic_concepts',
        label: 'Chem Ch1 Topic 3 (Laws, Light)',
        prepFn: async ({ openMobileTopic }) => {
          await cdp.eval(`document.documentElement.classList.add('light')`);
          await openMobileTopic('03');
        },
        checkViewports: VIEWPORTS.filter((v) => [320, 360, 390, 430, 768, 1440].includes(v.width)),
      }))
    );

    // Verify Master Overview & Active Recall & Diagram Zoom on 320px and 390px
    await cdp.eval(`(() => {
      document.documentElement.classList.remove('light');
      const btns = [...document.querySelectorAll('button')];
      btns.find(b => /Formula Vault & Traps|Chapter Master Overview/.test(b.textContent || ''))?.click();
    })()`);
    await new Promise((r) => setTimeout(r, 400));
    for (const w of [320, 390, 768]) {
      await cdp.send('Emulation.setDeviceMetricsOverride', { width: w, height: 844, deviceScaleFactor: 2, mobile: w < 768 });
      await new Promise((r) => setTimeout(r, 150));
      const ov = await cdp.eval(`({ sw: document.documentElement.scrollWidth, iw: window.innerWidth })`);
      assert.equal(ov.sw <= ov.iw, true, `Master Overview overflow at ${w}px: ${ov.sw} > ${ov.iw}`);
    }

    await cdp.eval(`(() => {
      const btns = [...document.querySelectorAll('button')];
      btns.find(b => b.getAttribute('role') === 'tab' && /Recall/.test(b.textContent || ''))?.click();
    })()`);
    await new Promise((r) => setTimeout(r, 350));
    for (const w of [320, 390]) {
      await cdp.send('Emulation.setDeviceMetricsOverride', { width: w, height: 844, deviceScaleFactor: 2, mobile: true });
      await new Promise((r) => setTimeout(r, 150));
      const rc = await cdp.eval(`({ sw: document.documentElement.scrollWidth, iw: window.innerWidth })`);
      assert.equal(rc.sw <= rc.iw, true, `Active Recall overflow at ${w}px: ${rc.sw} > ${rc.iw}`);
    }

    // 4. Mathematics Ch 1 (Sets) & Physics Ch 26 (Atoms) cross-subject verification
    allResults.push(
      ...(await auditScenario({
        lesson: 'math_sets',
        label: 'Math Ch1 (Sets)',
        checkViewports: VIEWPORTS.filter((v) => [320, 360, 390, 430, 768, 1024, 1440].includes(v.width)),
      }))
    );

    allResults.push(
      ...(await auditScenario({
        lesson: 'phy_atoms',
        label: 'Physics Ch26 (Atoms)',
        checkViewports: VIEWPORTS.filter((v) => [320, 360, 390, 430, 768, 1024, 1440].includes(v.width)),
      }))
    );

    allResults.push(
      ...(await auditScenario({
        lesson: 'phy_thermo',
        label: 'Physics Ch11 (Thermodynamics)',
        checkViewports: VIEWPORTS.filter((v) => [320, 360, 390, 430, 768, 1440].includes(v.width)),
      }))
    );

    allResults.push(
      ...(await auditScenario({
        lesson: 'phy_nuclei',
        label: 'Physics Ch27 (Nuclei)',
        checkViewports: VIEWPORTS.filter((v) => [320, 360, 390, 430, 768, 1440].includes(v.width)),
      }))
    );

    allResults.push(
      ...(await auditScenario({
        lesson: 'phy_semiconductors',
        label: 'Physics Ch28 (Semiconductors)',
        checkViewports: VIEWPORTS.filter((v) => [320, 360, 390, 430, 768, 1440].includes(v.width)),
      }))
    );

    // 5. Physics Ch1 (Units & Measurements — handwritten image RevisionNotesReader)
    await cdp.send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
    await cdp.send('Page.navigate', { url: `${BASE_URL}?lesson=phy_units` });
    const unitsTabReady = await waitForSelector(
      cdp,
      `[...document.querySelectorAll('button')].find(b => /Revision Notes|Notes/i.test(b.textContent || ''))`
    );
    assert.equal(unitsTabReady, true, 'Revision Notes tab should render for phy_units');
    await cdp.eval(`(() => {
      const btns = [...document.querySelectorAll('button')];
      (btns.find(x => (x.textContent || '').includes('Revision Notes')) || btns.find(x => (x.textContent || '').trim() === 'Notes'))?.click();
    })()`);
    await new Promise((r) => setTimeout(r, 450));
    for (const vp of VIEWPORTS.filter((v) => [320, 390, 768, 1440].includes(v.width))) {
      await cdp.send('Emulation.setDeviceMetricsOverride', {
        width: vp.width,
        height: vp.height,
        deviceScaleFactor: vp.width < 768 ? 2 : 1,
        mobile: vp.width < 768,
      });
      await new Promise((r) => setTimeout(r, 200));
      const u = await cdp.eval(`(() => {
        const scroller = document.getElementById('lesson-reader-scroll-container');
        const main = document.querySelector('main');
        const banner = main?.querySelector('.rounded-xl, .rounded-2xl');
        return {
          sw: document.documentElement.scrollWidth,
          iw: window.innerWidth,
          scrollerOv: scroller ? scroller.scrollWidth > scroller.clientWidth + 1 : false,
          bannerW: banner ? Math.round(banner.getBoundingClientRect().width) : null,
        };
      })()`);
      assert.equal(u.sw <= u.iw, true, `Physics Ch1 overflow at ${vp.name}: ${u.sw} > ${u.iw}`);
      assert.equal(u.scrollerOv, false, `Physics Ch1 scroller overflow at ${vp.name}`);
      allResults.push({ label: 'Physics Ch1 (Units Image Reader)', vp: vp.name, innerWidth: u.iw, scrollWidth: u.sw, docOverflow: false, scrollerOverflow: false, articleWidth: u.bannerW });
    }

    const probeLessonLocked = async (lessonId) => {
      await cdp.send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
      await cdp.send('Page.navigate', { url: 'about:blank' });
      await new Promise((r) => setTimeout(r, 150));
      await cdp.send('Page.navigate', { url: `${BASE_URL}?lesson=${lessonId}` });
      await waitForSelector(
        cdp,
        `(document.body?.innerText || '').toUpperCase().includes('PRO CHAPTER LOCKED') || [...document.querySelectorAll('button')].some(b => /Detailed Read/i.test(b.textContent || ''))`,
        25000
      );
      return await cdp.eval(`(document.body?.innerText || '').toUpperCase().includes('PRO CHAPTER LOCKED')`);
    };

    // 6. Chemistry Ch 2 (Structure of the Atom) — Topics 1, 4 (Bohr), 6 (Quantum + Orbitals + Config), Light Mode, Master Overview, Active Recall
    // Respect Pro entitlement gating without bypassing access control: probe first, run live CDP suite if accessible.
    let chem2LiveAudit = 'PASSED';
    const chem2Locked = await probeLessonLocked('chem_atom_struct');
    if (chem2Locked) {
      chem2LiveAudit = 'SKIPPED_PRO_LOCKED (chem_atom_struct requires authenticated Pro session)';
    } else {

    allResults.push(
      ...(await auditScenario({
        lesson: 'chem_atom_struct',
        label: 'Chem Ch2 Topic 1 (Subatomic, Dark)',
        prepFn: async ({ openMobileTopic }) => {
          await cdp.eval(`document.documentElement.classList.remove('light')`);
          await openMobileTopic('01');
        },
        checkViewports: VIEWPORTS.filter((v) => [320, 360, 390, 430, 768, 1024, 1440].includes(v.width)),
      }))
    );

    allResults.push(
      ...(await auditScenario({
        lesson: 'chem_atom_struct',
        label: 'Chem Ch2 Topic 4 (Bohr Model, Dark)',
        prepFn: async ({ openMobileTopic }) => {
          await openMobileTopic('04');
        },
        checkViewports: VIEWPORTS.filter((v) => [320, 360, 390, 430, 768, 1440].includes(v.width)),
      }))
    );

    // Verify interactive Bohr Simulator control on Topic 4 at 360px
    await cdp.send('Emulation.setDeviceMetricsOverride', { width: 360, height: 740, deviceScaleFactor: 2, mobile: true });
    const bohrReady = await waitForSelector(
      cdp,
      `[...document.querySelectorAll('button')].find(b => /He\\+\\s*\\(Z=2\\)|He⁺ \\(Z=2\\)/.test(b.textContent || ''))`,
      5000
    );
    assert.equal(bohrReady, true, 'Bohr Atom Simulator He⁺ button should render in Topic 4');
    await cdp.eval(`(() => {
      const btn = [...document.querySelectorAll('button')].find(b => /He⁺ \\(Z=2\\)/.test(b.textContent || ''));
      btn?.click();
    })()`);
    await new Promise((r) => setTimeout(r, 200));
    const bohrOverflow = await cdp.eval(`document.documentElement.scrollWidth > window.innerWidth`);
    assert.equal(bohrOverflow, false, 'Bohr Atom Simulator interaction must not overflow at 360px');

    allResults.push(
      ...(await auditScenario({
        lesson: 'chem_atom_struct',
        label: 'Chem Ch2 Topic 6 (Quantum & Orbitals, Light)',
        prepFn: async ({ openMobileTopic }) => {
          await cdp.eval(`document.documentElement.classList.add('light')`);
          await openMobileTopic('06');
        },
        checkViewports: VIEWPORTS.filter((v) => [320, 360, 390, 430, 768, 1024, 1440].includes(v.width)),
      }))
    );

    // Verify Electronic Config Builder & Atomic Orbital Explorer interactivity on Topic 6 at 360px
    await cdp.send('Emulation.setDeviceMetricsOverride', { width: 360, height: 740, deviceScaleFactor: 2, mobile: true });
    const quantReady = await waitForSelector(
      cdp,
      `[...document.querySelectorAll('button')].find(b => /Fe³⁺/.test(b.textContent || ''))`,
      5000
    );
    assert.equal(quantReady, true, 'ElectronicConfigBuilder Fe³⁺ preset should render on Topic 6');
    const quantCheck = await cdp.eval(`(() => {
      const pBtn = [...document.querySelectorAll('button')].find(b => /^p \\(l=1\\)$/.test((b.textContent || '').trim()));
      const feBtn = [...document.querySelectorAll('button')].find(b => /Fe³⁺/.test(b.textContent || ''));
      pBtn?.click();
      feBtn?.click();
      return {
        has3d5: document.body.innerText.includes('[Ar] 3d⁵'),
        sw: document.documentElement.scrollWidth,
        iw: window.innerWidth,
      };
    })()`);
    assert.equal(quantCheck.has3d5, true, 'ElectronicConfigBuilder should display [Ar] 3d⁵ for Fe³⁺');
    assert.equal(quantCheck.sw <= quantCheck.iw, true, `Topic 6 interactive overflow at 360px: ${quantCheck.sw} > ${quantCheck.iw}`);

    // Verify Chapter 2 Master Overview (Physical Constants + Formula Vault) & Active Recall at 320px and 390px
    await cdp.eval(`(() => {
      document.documentElement.classList.remove('light');
      const btns = [...document.querySelectorAll('button')];
      btns.find(b => /Formula Vault & Traps|Chapter Master Revision/.test(b.textContent || ''))?.click();
    })()`);
    await new Promise((r) => setTimeout(r, 350));
    const hasPhysConsts = await cdp.eval(`document.body.innerText.includes('Physical Constants') && document.body.innerText.includes('Principles Matrix')`);
    assert.equal(hasPhysConsts, true, 'Chapter 2 Master Overview should display Physical Constants & Principles Matrix labels');
    for (const w of [320, 390]) {
      await cdp.send('Emulation.setDeviceMetricsOverride', { width: w, height: 844, deviceScaleFactor: 2, mobile: true });
      await new Promise((r) => setTimeout(r, 150));
      const ov2 = await cdp.eval(`({ sw: document.documentElement.scrollWidth, iw: window.innerWidth })`);
      assert.equal(ov2.sw <= ov2.iw, true, `Chem Ch2 Master Overview overflow at ${w}px: ${ov2.sw} > ${ov2.iw}`);
    }

    await cdp.eval(`(() => {
      const btns = [...document.querySelectorAll('button')];
      btns.find(b => b.getAttribute('role') === 'tab' && /Recall/.test(b.textContent || ''))?.click();
    })()`);
    await new Promise((r) => setTimeout(r, 300));
    for (const w of [320, 390]) {
      await cdp.send('Emulation.setDeviceMetricsOverride', { width: w, height: 844, deviceScaleFactor: 2, mobile: true });
      await new Promise((r) => setTimeout(r, 150));
      const rc2 = await cdp.eval(`({ sw: document.documentElement.scrollWidth, iw: window.innerWidth })`);
      assert.equal(rc2.sw <= rc2.iw, true, `Chem Ch2 Active Recall overflow at ${w}px: ${rc2.sw} > ${rc2.iw}`);
    }
    }

    // 7. Chemistry Ch 3 (Classification of Elements & Periodicity) — Probe Pro gate & verify Topics 1, 5, Light Mode, Master Overview, Active Recall
    let chem3LiveAudit = 'PASSED';
    const chem3Locked = await probeLessonLocked('chem_periodic');
    if (chem3Locked) {
      chem3LiveAudit = 'SKIPPED_PRO_LOCKED (chem_periodic requires authenticated Pro session)';
    } else {
      allResults.push(
        ...(await auditScenario({
          lesson: 'chem_periodic',
          label: 'Chem Ch3 Topic 1 (Genesis, Dark)',
          prepFn: async ({ openMobileTopic }) => {
            await cdp.eval(`document.documentElement.classList.remove('light')`);
            await openMobileTopic('01');
          },
          checkViewports: VIEWPORTS.filter((v) => [320, 360, 390, 430, 768, 1024, 1440].includes(v.width)),
        }))
      );
      allResults.push(
        ...(await auditScenario({
          lesson: 'chem_periodic',
          label: 'Chem Ch3 Topic 5 (Periodic Trends, Light)',
          prepFn: async ({ openMobileTopic }) => {
            await cdp.eval(`document.documentElement.classList.add('light')`);
            await openMobileTopic('05');
          },
          checkViewports: VIEWPORTS.filter((v) => [320, 360, 390, 430, 768, 1024, 1440].includes(v.width)),
        }))
      );
      await cdp.eval(`(() => {
        document.documentElement.classList.remove('light');
        const btns = [...document.querySelectorAll('button')];
        btns.find(b => /Formula Vault & Traps|Chapter Master Revision/.test(b.textContent || ''))?.click();
      })()`);
      await new Promise((r) => setTimeout(r, 350));
      const hasCh3Bench = await cdp.eval(`document.body.innerText.includes('Periodic Benchmarks') && document.body.innerText.includes('Periodic Laws & Rules')`);
      assert.equal(hasCh3Bench, true, 'Chapter 3 Master Overview should display custom labels');
      for (const w of [320, 390]) {
        await cdp.send('Emulation.setDeviceMetricsOverride', { width: w, height: 844, deviceScaleFactor: 2, mobile: true });
        await new Promise((r) => setTimeout(r, 150));
        const ov3 = await cdp.eval(`({ sw: document.documentElement.scrollWidth, iw: window.innerWidth })`);
        assert.equal(ov3.sw <= ov3.iw, true, `Chem Ch3 Master Overview overflow at ${w}px: ${ov3.sw} > ${ov3.iw}`);
      }
    }

    // 8. Chemistry Ch 4 (Chemical Bonding & Molecular Structure) — Probe Pro gate & verify Topics 1, 4, 7, Light Mode, Master Overview
    let chem4LiveAudit = 'PASSED';
    const chem4Locked = await probeLessonLocked('chem_bonding');
    if (chem4Locked) {
      chem4LiveAudit = 'SKIPPED_PRO_LOCKED (chem_bonding requires authenticated Pro session)';
    } else {
      allResults.push(
        ...(await auditScenario({
          lesson: 'chem_bonding',
          label: 'Chem Ch4 Topic 4 (VSEPR, Dark)',
          prepFn: async ({ openMobileTopic }) => {
            await cdp.eval(`document.documentElement.classList.remove('light')`);
            await openMobileTopic('04');
          },
          checkViewports: VIEWPORTS.filter((v) => [320, 360, 390, 430, 768, 1024, 1440].includes(v.width)),
        }))
      );
      allResults.push(
        ...(await auditScenario({
          lesson: 'chem_bonding',
          label: 'Chem Ch4 Topic 7 (MOT, Light)',
          prepFn: async ({ openMobileTopic }) => {
            await cdp.eval(`document.documentElement.classList.add('light')`);
            await openMobileTopic('07');
          },
          checkViewports: VIEWPORTS.filter((v) => [320, 360, 390, 430, 768, 1024, 1440].includes(v.width)),
        }))
      );
      await cdp.eval(`(() => {
        document.documentElement.classList.remove('light');
        const btns = [...document.querySelectorAll('button')];
        btns.find(b => /Formula Vault & Traps|Chapter Master Revision/.test(b.textContent || ''))?.click();
      })()`);
      await new Promise((r) => setTimeout(r, 350));
      const hasCh4Bench = await cdp.eval(`document.body.innerText.includes('Bonding Benchmarks') && document.body.innerText.includes('Bonding Theories & Rules')`);
      assert.equal(hasCh4Bench, true, 'Chapter 4 Master Overview should display custom labels');
      for (const w of [320, 390]) {
        await cdp.send('Emulation.setDeviceMetricsOverride', { width: w, height: 844, deviceScaleFactor: 2, mobile: true });
        await new Promise((r) => setTimeout(r, 150));
        const ov4 = await cdp.eval(`({ sw: document.documentElement.scrollWidth, iw: window.innerWidth })`);
        assert.equal(ov4.sw <= ov4.iw, true, `Chem Ch4 Master Overview overflow at ${w}px: ${ov4.sw} > ${ov4.iw}`);
      }
    }

    // 9. Chemistry Ch 5 (The d- & f-Block Elements) — Probe Pro gate & verify Topics 3, 4, Light Mode, Master Overview
    let chem5LiveAudit = 'PASSED';
    const chem5Locked = await probeLessonLocked('chem_df_block');
    if (chem5Locked) {
      chem5LiveAudit = 'SKIPPED_PRO_LOCKED (chem_df_block requires authenticated Pro session)';
    } else {
      allResults.push(
        ...(await auditScenario({
          lesson: 'chem_df_block',
          label: 'Chem Ch5 Topic 3 (Transition Properties, Dark)',
          prepFn: async ({ openMobileTopic }) => {
            await cdp.eval(`document.documentElement.classList.remove('light')`);
            await openMobileTopic('03');
          },
          checkViewports: VIEWPORTS.filter((v) => [320, 360, 390, 430, 768, 1024, 1440].includes(v.width)),
        }))
      );
      allResults.push(
        ...(await auditScenario({
          lesson: 'chem_df_block',
          label: 'Chem Ch5 Topic 4 (K2Cr2O7 & KMnO4, Light)',
          prepFn: async ({ openMobileTopic }) => {
            await cdp.eval(`document.documentElement.classList.add('light')`);
            await openMobileTopic('04');
          },
          checkViewports: VIEWPORTS.filter((v) => [320, 360, 390, 430, 768, 1024, 1440].includes(v.width)),
        }))
      );
      await cdp.eval(`(() => {
        document.documentElement.classList.remove('light');
        const btns = [...document.querySelectorAll('button')];
        btns.find(b => /Formula Vault & Traps|Chapter Master Revision/.test(b.textContent || ''))?.click();
      })()`);
      await new Promise((r) => setTimeout(r, 350));
      const hasCh5Bench = await cdp.eval(`document.body.innerText.includes('d/f Benchmarks') && document.body.innerText.includes('Rules & Redox Principles')`);
      assert.equal(hasCh5Bench, true, 'Chapter 5 Master Overview should display custom labels');
      for (const w of [320, 390]) {
        await cdp.send('Emulation.setDeviceMetricsOverride', { width: w, height: 844, deviceScaleFactor: 2, mobile: true });
        await new Promise((r) => setTimeout(r, 150));
        const ov5 = await cdp.eval(`({ sw: document.documentElement.scrollWidth, iw: window.innerWidth })`);
        assert.equal(ov5.sw <= ov5.iw, true, `Chem Ch5 Master Overview overflow at ${w}px: ${ov5.sw} > ${ov5.iw}`);
      }
    }

    // 10. Chemistry Ch 6 (Coordination Compounds) — Probe Pro gate & verify Topics 4, 5, Light Mode, Master Overview
    let chem6LiveAudit = 'PASSED';
    const chem6Locked = await probeLessonLocked('chem_coord');
    if (chem6Locked) {
      chem6LiveAudit = 'SKIPPED_PRO_LOCKED (chem_coord requires authenticated Pro session)';
    } else {
      allResults.push(
        ...(await auditScenario({
          lesson: 'chem_coord',
          label: 'Chem Ch6 Topic 4 (Isomerism, Dark)',
          prepFn: async ({ openMobileTopic }) => {
            await cdp.eval(`document.documentElement.classList.remove('light')`);
            await openMobileTopic('04');
          },
          checkViewports: VIEWPORTS.filter((v) => [320, 360, 390, 430, 768, 1024, 1440].includes(v.width)),
        }))
      );
      allResults.push(
        ...(await auditScenario({
          lesson: 'chem_coord',
          label: 'Chem Ch6 Topic 5 (VBT & CFT, Light)',
          prepFn: async ({ openMobileTopic }) => {
            await cdp.eval(`document.documentElement.classList.add('light')`);
            await openMobileTopic('05');
          },
          checkViewports: VIEWPORTS.filter((v) => [320, 360, 390, 430, 768, 1024, 1440].includes(v.width)),
        }))
      );
      await cdp.eval(`(() => {
        document.documentElement.classList.remove('light');
        const btns = [...document.querySelectorAll('button')];
        btns.find(b => /Formula Vault & Traps|Chapter Master Revision/.test(b.textContent || ''))?.click();
      })()`);
      await new Promise((r) => setTimeout(r, 350));
      const hasCh6Bench = await cdp.eval(`document.body.innerText.includes('Complex Benchmarks') && document.body.innerText.includes('Theories & Rules')`);
      assert.equal(hasCh6Bench, true, 'Chapter 6 Master Overview should display custom labels');
      for (const w of [320, 390]) {
        await cdp.send('Emulation.setDeviceMetricsOverride', { width: w, height: 844, deviceScaleFactor: 2, mobile: true });
        await new Promise((r) => setTimeout(r, 150));
        const ov6 = await cdp.eval(`({ sw: document.documentElement.scrollWidth, iw: window.innerWidth })`);
        assert.equal(ov6.sw <= ov6.iw, true, `Chem Ch6 Master Overview overflow at ${w}px: ${ov6.sw} > ${ov6.iw}`);
      }
    }

    // 11. Chemistry Ch 7 (Chemical Thermodynamics) — Probe Pro gate & verify Topics 5, 7, Light Mode, Master Overview
    let chem7LiveAudit = 'PASSED';
    const chem7Locked = await probeLessonLocked('chem_thermo');
    if (chem7Locked) {
      chem7LiveAudit = 'SKIPPED_PRO_LOCKED (chem_thermo requires authenticated Pro session)';
    } else {
      allResults.push(
        ...(await auditScenario({
          lesson: 'chem_thermo',
          label: 'Chem Ch7 Topic 5 (Enthalpy Types & Hess, Dark)',
          prepFn: async ({ openMobileTopic }) => {
            await cdp.eval(`document.documentElement.classList.remove('light')`);
            await openMobileTopic('05');
          },
          checkViewports: VIEWPORTS.filter((v) => [320, 360, 390, 430, 768, 1024, 1440].includes(v.width)),
        }))
      );
      allResults.push(
        ...(await auditScenario({
          lesson: 'chem_thermo',
          label: 'Chem Ch7 Topic 7 (Gibbs & Equilibrium, Light)',
          prepFn: async ({ openMobileTopic }) => {
            await cdp.eval(`document.documentElement.classList.add('light')`);
            await openMobileTopic('07');
          },
          checkViewports: VIEWPORTS.filter((v) => [320, 360, 390, 430, 768, 1024, 1440].includes(v.width)),
        }))
      );
      await cdp.eval(`(() => {
        document.documentElement.classList.remove('light');
        const btns = [...document.querySelectorAll('button')];
        btns.find(b => /Formula Vault & Traps|Chapter Master Revision/.test(b.textContent || ''))?.click();
      })()`);
      await new Promise((r) => setTimeout(r, 350));
      const hasCh7Bench = await cdp.eval(`document.body.innerText.includes('Thermo Benchmarks') && document.body.innerText.includes('Laws & Formulas')`);
      assert.equal(hasCh7Bench, true, 'Chapter 7 Master Overview should display custom labels');
      for (const w of [320, 390]) {
        await cdp.send('Emulation.setDeviceMetricsOverride', { width: w, height: 844, deviceScaleFactor: 2, mobile: true });
        await new Promise((r) => setTimeout(r, 150));
        const ov7 = await cdp.eval(`({ sw: document.documentElement.scrollWidth, iw: window.innerWidth })`);
        assert.equal(ov7.sw <= ov7.iw, true, `Chem Ch7 Master Overview overflow at ${w}px: ${ov7.sw} > ${ov7.iw}`);
      }
    }

    // 12. Chemistry Ch 8 (Equilibrium) — Probe Pro gate & verify Topics 5, 7, Light Mode, Master Overview
    let chem8LiveAudit = 'PASSED';
    const chem8Locked = await probeLessonLocked('chem_eq');
    if (chem8Locked) {
      chem8LiveAudit = 'SKIPPED_PRO_LOCKED (chem_eq requires authenticated Pro session)';
    } else {
      allResults.push(
        ...(await auditScenario({
          lesson: 'chem_eq',
          label: 'Chem Ch8 Topic 5 (Ionization & Hydrolysis, Dark)',
          prepFn: async ({ openMobileTopic }) => {
            await cdp.eval(`document.documentElement.classList.remove('light')`);
            await openMobileTopic('05');
          },
          checkViewports: VIEWPORTS.filter((v) => [320, 360, 390, 430, 768, 1024, 1440].includes(v.width)),
        }))
      );
      allResults.push(
        ...(await auditScenario({
          lesson: 'chem_eq',
          label: 'Chem Ch8 Topic 7 (Solubility & Ksp, Light)',
          prepFn: async ({ openMobileTopic }) => {
            await cdp.eval(`document.documentElement.classList.add('light')`);
            await openMobileTopic('07');
          },
          checkViewports: VIEWPORTS.filter((v) => [320, 360, 390, 430, 768, 1024, 1440].includes(v.width)),
        }))
      );
      await cdp.eval(`(() => {
        document.documentElement.classList.remove('light');
        const btns = [...document.querySelectorAll('button')];
        btns.find(b => /Formula Vault & Traps|Chapter Master Revision/.test(b.textContent || ''))?.click();
      })()`);
      await new Promise((r) => setTimeout(r, 350));
      const hasCh8Bench = await cdp.eval(`document.body.innerText.includes('Equilibrium Benchmarks') && document.body.innerText.includes('Mass Action & Ionic Laws')`);
      assert.equal(hasCh8Bench, true, 'Chapter 8 Master Overview should display custom labels');
      for (const w of [320, 390]) {
        await cdp.send('Emulation.setDeviceMetricsOverride', { width: w, height: 844, deviceScaleFactor: 2, mobile: true });
        await new Promise((r) => setTimeout(r, 150));
        const ov8 = await cdp.eval(`({ sw: document.documentElement.scrollWidth, iw: window.innerWidth })`);
        assert.equal(ov8.sw <= ov8.iw, true, `Chem Ch8 Master Overview overflow at ${w}px: ${ov8.sw} > ${ov8.iw}`);
      }
    }

    // 13. Chemistry Ch 9 (Redox Reactions) — Probe Pro gate & verify Topics 3, 5, Light Mode, Master Overview
    let chem9LiveAudit = 'PASSED';
    const chem9Locked = await probeLessonLocked('chem_redox');
    if (chem9Locked) {
      chem9LiveAudit = 'SKIPPED_PRO_LOCKED (chem_redox requires authenticated Pro session)';
    } else {
      allResults.push(
        ...(await auditScenario({
          lesson: 'chem_redox',
          label: 'Chem Ch9 Topic 3 (Oxidation Number & Exceptions, Dark)',
          prepFn: async ({ openMobileTopic }) => {
            await cdp.eval(`document.documentElement.classList.remove('light')`);
            await openMobileTopic('03');
          },
          checkViewports: VIEWPORTS.filter((v) => [320, 360, 390, 430, 768, 1024, 1440].includes(v.width)),
        }))
      );
      allResults.push(
        ...(await auditScenario({
          lesson: 'chem_redox',
          label: 'Chem Ch9 Topic 5 (Electrode Processes, Light)',
          prepFn: async ({ openMobileTopic }) => {
            await cdp.eval(`document.documentElement.classList.add('light')`);
            await openMobileTopic('05');
          },
          checkViewports: VIEWPORTS.filter((v) => [320, 360, 390, 430, 768, 1024, 1440].includes(v.width)),
        }))
      );
      await cdp.eval(`(() => {
        document.documentElement.classList.remove('light');
        const btns = [...document.querySelectorAll('button')];
        btns.find(b => /Formula Vault & Traps|Chapter Master Revision/.test(b.textContent || ''))?.click();
      })()`);
      await new Promise((r) => setTimeout(r, 350));
      const hasCh9Bench = await cdp.eval(`document.body.innerText.includes('Redox & E° Benchmarks') && document.body.innerText.includes('Redox Rules & Balancing Laws')`);
      assert.equal(hasCh9Bench, true, 'Chapter 9 Master Overview should display custom labels');
      for (const w of [320, 390]) {
        await cdp.send('Emulation.setDeviceMetricsOverride', { width: w, height: 844, deviceScaleFactor: 2, mobile: true });
        await new Promise((r) => setTimeout(r, 150));
        const ov9 = await cdp.eval(`({ sw: document.documentElement.scrollWidth, iw: window.innerWidth })`);
        assert.equal(ov9.sw <= ov9.iw, true, `Chem Ch9 Master Overview overflow at ${w}px: ${ov9.sw} > ${ov9.iw}`);
      }
    }

    // 14. Chemistry Ch 10 (Solutions) — Probe Pro gate & verify Topics 4, 6, Light Mode, Master Overview
    let chem10LiveAudit = 'PASSED';
    const chem10Locked = await probeLessonLocked('chem_solutions');
    if (chem10Locked) {
      chem10LiveAudit = 'SKIPPED_PRO_LOCKED (chem_solutions requires authenticated Pro session)';
    } else {
      allResults.push(
        ...(await auditScenario({
          lesson: 'chem_solutions',
          label: 'Chem Ch10 Topic 4 (Vapour Pressure & Raoult VLE, Dark)',
          prepFn: async ({ openMobileTopic }) => {
            await cdp.eval(`document.documentElement.classList.remove('light')`);
            await openMobileTopic('04');
          },
          checkViewports: VIEWPORTS.filter((v) => [320, 360, 390, 430, 768, 1024, 1440].includes(v.width)),
        }))
      );
      allResults.push(
        ...(await auditScenario({
          lesson: 'chem_solutions',
          label: 'Chem Ch10 Topic 6 (Colligative & Molar Mass, Light)',
          prepFn: async ({ openMobileTopic }) => {
            await cdp.eval(`document.documentElement.classList.add('light')`);
            await openMobileTopic('06');
          },
          checkViewports: VIEWPORTS.filter((v) => [320, 360, 390, 430, 768, 1024, 1440].includes(v.width)),
        }))
      );
      await cdp.eval(`(() => {
        document.documentElement.classList.remove('light');
        const btns = [...document.querySelectorAll('button')];
        btns.find(b => /Formula Vault & Traps|Chapter Master Revision/.test(b.textContent || ''))?.click();
      })()`);
      await new Promise((r) => setTimeout(r, 350));
      const hasCh10Bench = await cdp.eval(`document.body.innerText.includes('Solvent & Colligative Constants') && document.body.innerText.includes('Solution Laws & VLE Matrix')`);
      assert.equal(hasCh10Bench, true, 'Chapter 10 Master Overview should display custom labels');
      for (const w of [320, 390]) {
        await cdp.send('Emulation.setDeviceMetricsOverride', { width: w, height: 844, deviceScaleFactor: 2, mobile: true });
        await new Promise((r) => setTimeout(r, 150));
        const ov10 = await cdp.eval(`({ sw: document.documentElement.scrollWidth, iw: window.innerWidth })`);
        assert.equal(ov10.sw <= ov10.iw, true, `Chem Ch10 Master Overview overflow at ${w}px: ${ov10.sw} > ${ov10.iw}`);
      }
    }

    // 15. Chemistry Ch 11 (Electrochemistry) — Probe Pro gate & verify Topics 3, 4, Light Mode, Master Overview
    let chem11LiveAudit = 'PASSED';
    const chem11Locked = await probeLessonLocked('chem_electrochemistry');
    if (chem11Locked) {
      chem11LiveAudit = 'SKIPPED_PRO_LOCKED (chem_electrochemistry requires authenticated Pro session)';
    } else {
      allResults.push(
        ...(await auditScenario({
          lesson: 'chem_electrochemistry',
          label: 'Chem Ch11 Topic 3 (Nernst Equation, Dark)',
          prepFn: async ({ openMobileTopic }) => {
            await cdp.eval(`document.documentElement.classList.remove('light')`);
            await openMobileTopic('03');
          },
          checkViewports: VIEWPORTS.filter((v) => [320, 360, 390, 430, 768, 1024, 1440].includes(v.width)),
        }))
      );
      allResults.push(
        ...(await auditScenario({
          lesson: 'chem_electrochemistry',
          label: 'Chem Ch11 Topic 4 (Conductance & Kohlrausch, Light)',
          prepFn: async ({ openMobileTopic }) => {
            await cdp.eval(`document.documentElement.classList.add('light')`);
            await openMobileTopic('04');
          },
          checkViewports: VIEWPORTS.filter((v) => [320, 360, 390, 430, 768, 1024, 1440].includes(v.width)),
        }))
      );
      await cdp.eval(`(() => {
        document.documentElement.classList.remove('light');
        const btns = [...document.querySelectorAll('button')];
        btns.find(b => /Formula Vault & Traps|Chapter Master Revision/.test(b.textContent || ''))?.click();
      })()`);
      await new Promise((r) => setTimeout(r, 350));
      const hasCh11Bench = await cdp.eval(`document.body.innerText.includes('Series & Conductance Benchmarks') && document.body.innerText.includes('Electrochemistry Core Laws')`);
      assert.equal(hasCh11Bench, true, 'Chapter 11 Master Overview should display custom labels');
      for (const w of [320, 390]) {
        await cdp.send('Emulation.setDeviceMetricsOverride', { width: w, height: 844, deviceScaleFactor: 2, mobile: true });
        await new Promise((r) => setTimeout(r, 150));
        const ov11 = await cdp.eval(`({ sw: document.documentElement.scrollWidth, iw: window.innerWidth })`);
        assert.equal(ov11.sw <= ov11.iw, true, `Chem Ch11 Master Overview overflow at ${w}px: ${ov11.sw} > ${ov11.iw}`);
      }
    }

    // 16. Chemistry Ch 12 (Chemical Kinetics) — Probe Pro gate & verify Topics 3, 4, Light Mode, Master Overview
    let chem12LiveAudit = 'PASSED';
    const chem12Locked = await probeLessonLocked('chem_kinetics');
    if (chem12Locked) {
      chem12LiveAudit = 'SKIPPED_PRO_LOCKED (chem_kinetics requires authenticated Pro session)';
    } else {
      allResults.push(
        ...(await auditScenario({
          lesson: 'chem_kinetics',
          label: 'Chem Ch12 Topic 3 (Integrated Rate Laws, Dark)',
          prepFn: async ({ openMobileTopic }) => {
            await cdp.eval(`document.documentElement.classList.remove('light')`);
            await openMobileTopic('03');
          },
          checkViewports: VIEWPORTS.filter((v) => [320, 360, 390, 430, 768, 1024, 1440].includes(v.width)),
        }))
      );
      allResults.push(
        ...(await auditScenario({
          lesson: 'chem_kinetics',
          label: 'Chem Ch12 Topic 4 (Arrhenius & Catalysis, Light)',
          prepFn: async ({ openMobileTopic }) => {
            await cdp.eval(`document.documentElement.classList.add('light')`);
            await openMobileTopic('04');
          },
          checkViewports: VIEWPORTS.filter((v) => [320, 360, 390, 430, 768, 1024, 1440].includes(v.width)),
        }))
      );
      await cdp.eval(`(() => {
        document.documentElement.classList.remove('light');
        const btns = [...document.querySelectorAll('button')];
        btns.find(b => /Formula Vault & Traps|Chapter Master Revision/.test(b.textContent || ''))?.click();
      })()`);
      await new Promise((r) => setTimeout(r, 350));
      const hasCh12Bench = await cdp.eval(`document.body.innerText.includes('Order, Half-Life & E_a Benchmarks') && document.body.innerText.includes('Kinetic & Temperature Laws')`);
      assert.equal(hasCh12Bench, true, 'Chapter 12 Master Overview should display custom labels');
      for (const w of [320, 390]) {
        await cdp.send('Emulation.setDeviceMetricsOverride', { width: w, height: 844, deviceScaleFactor: 2, mobile: true });
        await new Promise((r) => setTimeout(r, 150));
        const ov12 = await cdp.eval(`({ sw: document.documentElement.scrollWidth, iw: window.innerWidth })`);
        assert.equal(ov12.sw <= ov12.iw, true, `Chem Ch12 Master Overview overflow at ${w}px: ${ov12.sw} > ${ov12.iw}`);
      }
    }

    // 17. Chemistry Ch 13 (Organic Chemistry Basics) — Probe Pro gate & verify Topics 4, 9, Light Mode, Master Overview
    let chem13LiveAudit = 'PASSED';
    const chem13Locked = await probeLessonLocked('chem_org_basics');
    if (chem13Locked) {
      chem13LiveAudit = 'SKIPPED_PRO_LOCKED (chem_org_basics requires authenticated Pro session)';
    } else {
      allResults.push(
        ...(await auditScenario({
          lesson: 'chem_org_basics',
          label: 'Chem Ch13 Topic 4 (IUPAC Nomenclature, Dark)',
          prepFn: async ({ openMobileTopic }) => {
            await cdp.eval(`document.documentElement.classList.remove('light')`);
            await openMobileTopic('04');
          },
          checkViewports: VIEWPORTS.filter((v) => [320, 360, 390, 430, 768, 1024, 1440].includes(v.width)),
        }))
      );
      allResults.push(
        ...(await auditScenario({
          lesson: 'chem_org_basics',
          label: 'Chem Ch13 Topic 9 (Qualitative Lassaigne Tests, Light)',
          prepFn: async ({ openMobileTopic }) => {
            await cdp.eval(`document.documentElement.classList.add('light')`);
            await openMobileTopic('09');
          },
          checkViewports: VIEWPORTS.filter((v) => [320, 360, 390, 430, 768, 1024, 1440].includes(v.width)),
        }))
      );
      await cdp.eval(`(() => {
        document.documentElement.classList.remove('light');
        const btns = [...document.querySelectorAll('button')];
        btns.find(b => /Formula Vault & Traps|Chapter Master Revision/.test(b.textContent || ''))?.click();
      })()`);
      await new Promise((r) => setTimeout(r, 350));
      const hasCh13Bench = await cdp.eval(`document.body.innerText.includes('GOC, IUPAC & Analysis Benchmarks') && document.body.innerText.includes('GOC & Analytical Rules')`);
      assert.equal(hasCh13Bench, true, 'Chapter 13 Master Overview should display custom labels');
      for (const w of [320, 390]) {
        await cdp.send('Emulation.setDeviceMetricsOverride', { width: w, height: 844, deviceScaleFactor: 2, mobile: true });
        await new Promise((r) => setTimeout(r, 150));
        const ov13 = await cdp.eval(`({ sw: document.documentElement.scrollWidth, iw: window.innerWidth })`);
        assert.equal(ov13.sw <= ov13.iw, true, `Chem Ch13 Master Overview overflow at ${w}px: ${ov13.sw} > ${ov13.iw}`);
      }
    }

    // 18. Chemistry Ch 14 (Hydrocarbons) — Probe Pro gate & verify Topics 3, 5, Light Mode, Master Overview
    let chem14LiveAudit = 'PASSED';
    const chem14Locked = await probeLessonLocked('chem_hydrocarbons');
    if (chem14Locked) {
      chem14LiveAudit = 'SKIPPED_PRO_LOCKED (chem_hydrocarbons requires authenticated Pro session)';
    } else {
      allResults.push(
        ...(await auditScenario({
          lesson: 'chem_hydrocarbons',
          label: 'Chem Ch14 Topic 3 (Alkenes, Peroxide & Ozonolysis, Dark)',
          prepFn: async ({ openMobileTopic }) => {
            await cdp.eval(`document.documentElement.classList.remove('light')`);
            await openMobileTopic('03');
          },
          checkViewports: VIEWPORTS.filter((v) => [320, 360, 390, 430, 768, 1024, 1440].includes(v.width)),
        }))
      );
      allResults.push(
        ...(await auditScenario({
          lesson: 'chem_hydrocarbons',
          label: 'Chem Ch14 Topic 5 (Aromaticity & EAS, Light)',
          prepFn: async ({ openMobileTopic }) => {
            await cdp.eval(`document.documentElement.classList.add('light')`);
            await openMobileTopic('05');
          },
          checkViewports: VIEWPORTS.filter((v) => [320, 360, 390, 430, 768, 1024, 1440].includes(v.width)),
        }))
      );
      await cdp.eval(`(() => {
        document.documentElement.classList.remove('light');
        const btns = [...document.querySelectorAll('button')];
        btns.find(b => /Formula Vault & Traps|Chapter Master Revision/.test(b.textContent || ''))?.click();
      })()`);
      await new Promise((r) => setTimeout(r, 350));
      const hasCh14Bench = await cdp.eval(`document.body.innerText.includes('Reactions, Energies & Selectivity Benchmarks') && document.body.innerText.includes('Hydrocarbon Laws & Rules')`);
      assert.equal(hasCh14Bench, true, 'Chapter 14 Master Overview should display custom labels');
      for (const w of [320, 390]) {
        await cdp.send('Emulation.setDeviceMetricsOverride', { width: w, height: 844, deviceScaleFactor: 2, mobile: true });
        await new Promise((r) => setTimeout(r, 150));
        const ov14 = await cdp.eval(`({ sw: document.documentElement.scrollWidth, iw: window.innerWidth })`);
        assert.equal(ov14.sw <= ov14.iw, true, `Chem Ch14 Master Overview overflow at ${w}px: ${ov14.sw} > ${ov14.iw}`);
      }
    }

    // 19. Chemistry Ch 15 (Haloalkanes & Haloarenes) — Probe Pro gate & verify Topics 4, 7, Light Mode, Master Overview
    let chem15LiveAudit = 'PASSED';
    const chem15Locked = await probeLessonLocked('chem_haloalkanes');
    if (chem15Locked) {
      chem15LiveAudit = 'SKIPPED_PRO_LOCKED (chem_haloalkanes requires authenticated Pro session)';
    } else {
      allResults.push(
        ...(await auditScenario({
          lesson: 'chem_haloalkanes',
          label: 'Chem Ch15 Topic 4 (Methods of Preparation of Haloalkanes, Dark)',
          prepFn: async ({ openMobileTopic }) => {
            await cdp.eval(`document.documentElement.classList.remove('light')`);
            await openMobileTopic('04');
          },
          checkViewports: VIEWPORTS.filter((v) => [320, 360, 390, 430, 768, 1024, 1440].includes(v.width)),
        }))
      );
      allResults.push(
        ...(await auditScenario({
          lesson: 'chem_haloalkanes',
          label: 'Chem Ch15 Topic 7 (Chemical Reactions: SN1/SN2, Chirality & SNAr, Light)',
          prepFn: async ({ openMobileTopic }) => {
            await cdp.eval(`document.documentElement.classList.add('light')`);
            await openMobileTopic('07');
          },
          checkViewports: VIEWPORTS.filter((v) => [320, 360, 390, 430, 768, 1024, 1440].includes(v.width)),
        }))
      );
      await cdp.eval(`(() => {
        document.documentElement.classList.remove('light');
        const btns = [...document.querySelectorAll('button')];
        btns.find(b => /Formula Vault & Traps|Chapter Master Revision/.test(b.textContent || ''))?.click();
      })()`);
      await new Promise((r) => setTimeout(r, 350));
      const hasCh15Bench = await cdp.eval(`document.body.innerText.includes('Reagents, Energies & Metrics') && document.body.innerText.includes('Haloalkane Rules & Mechanisms')`);
      assert.equal(hasCh15Bench, true, 'Chapter 15 Master Overview should display custom labels');
      for (const w of [320, 390]) {
        await cdp.send('Emulation.setDeviceMetricsOverride', { width: w, height: 844, deviceScaleFactor: 2, mobile: true });
        await new Promise((r) => setTimeout(r, 150));
        const ov15 = await cdp.eval(`({ sw: document.documentElement.scrollWidth, iw: window.innerWidth })`);
        assert.equal(ov15.sw <= ov15.iw, true, `Chem Ch15 Master Overview overflow at ${w}px: ${ov15.sw} > ${ov15.iw}`);
      }
    }

    // 20. Chemistry Ch 16 (Alcohols, Phenols & Ethers) — Probe Pro gate & verify Topics 4, 6, Light Mode, Master Overview
    let chem16LiveAudit = 'PASSED';
    const chem16Locked = await probeLessonLocked('chem_alcohol');
    if (chem16Locked) {
      chem16LiveAudit = 'SKIPPED_PRO_LOCKED (chem_alcohol requires authenticated Pro session)';
    } else {
      allResults.push(
        ...(await auditScenario({
          lesson: 'chem_alcohol',
          label: 'Chem Ch16 Topic 4 (Alcohols & Phenols, Dark)',
          prepFn: async ({ openMobileTopic }) => {
            await cdp.eval(`document.documentElement.classList.remove('light')`);
            await openMobileTopic('04');
          },
          checkViewports: VIEWPORTS.filter((v) => [320, 360, 390, 430, 768, 1024, 1440].includes(v.width)),
        }))
      );
      allResults.push(
        ...(await auditScenario({
          lesson: 'chem_alcohol',
          label: 'Chem Ch16 Topic 6 (Ethers, Williamson & HI, Light)',
          prepFn: async ({ openMobileTopic }) => {
            await cdp.eval(`document.documentElement.classList.add('light')`);
            await openMobileTopic('06');
          },
          checkViewports: VIEWPORTS.filter((v) => [320, 360, 390, 430, 768, 1024, 1440].includes(v.width)),
        }))
      );
      await cdp.eval(`(() => {
        document.documentElement.classList.remove('light');
        const btns = [...document.querySelectorAll('button')];
        btns.find(b => /Formula Vault & Traps|Chapter Master Revision/.test(b.textContent || ''))?.click();
      })()`);
      await new Promise((r) => setTimeout(r, 350));
      const hasCh16Bench = await cdp.eval(`document.body.innerText.includes('pKa, Angles & Reagent Benchmarks') && document.body.innerText.includes('Alcohol, Phenol & Ether Rules')`);
      assert.equal(hasCh16Bench, true, 'Chapter 16 Master Overview should display custom labels');
      for (const w of [320, 390]) {
        await cdp.send('Emulation.setDeviceMetricsOverride', { width: w, height: 844, deviceScaleFactor: 2, mobile: true });
        await new Promise((r) => setTimeout(r, 150));
        const ov16 = await cdp.eval(`({ sw: document.documentElement.scrollWidth, iw: window.innerWidth })`);
        assert.equal(ov16.sw <= ov16.iw, true, `Chem Ch16 Master Overview overflow at ${w}px: ${ov16.sw} > ${ov16.iw}`);
      }
    }

    // 21. Chemistry Ch 17 (Aldehydes, Ketones & Carboxylic Acids) — Probe Pro gate & verify Topics 4, 9, Light Mode, Master Overview
    let chem17LiveAudit = 'PASSED';
    const chem17Locked = await probeLessonLocked('chem_aldehyde');
    if (chem17Locked) {
      chem17LiveAudit = 'SKIPPED_PRO_LOCKED (chem_aldehyde requires authenticated Pro session)';
    } else {
      allResults.push(
        ...(await auditScenario({
          lesson: 'chem_aldehyde',
          label: 'Chem Ch17 Topic 4 (Carbonyl Addition, Aldol & Cannizzaro, Dark)',
          prepFn: async ({ openMobileTopic }) => {
            await cdp.eval(`document.documentElement.classList.remove('light')`);
            await openMobileTopic('04');
          },
          checkViewports: VIEWPORTS.filter((v) => [320, 360, 390, 430, 768, 1024, 1440].includes(v.width)),
        }))
      );
      allResults.push(
        ...(await auditScenario({
          lesson: 'chem_aldehyde',
          label: 'Chem Ch17 Topic 9 (Carboxylic Reactions & HVZ, Light)',
          prepFn: async ({ openMobileTopic }) => {
            await cdp.eval(`document.documentElement.classList.add('light')`);
            await openMobileTopic('09');
          },
          checkViewports: VIEWPORTS.filter((v) => [320, 360, 390, 430, 768, 1024, 1440].includes(v.width)),
        }))
      );
      await cdp.eval(`(() => {
        document.documentElement.classList.remove('light');
        const btns = [...document.querySelectorAll('button')];
        btns.find(b => /Formula Vault & Traps|Chapter Master Revision/.test(b.textContent || ''))?.click();
      })()`);
      await new Promise((r) => setTimeout(r, 350));
      const hasCh17Bench = await cdp.eval(`document.body.innerText.includes('pKa, bp & Diagnostic Benchmarks') && document.body.innerText.includes('Carbonyl & Carboxylic Rules')`);
      assert.equal(hasCh17Bench, true, 'Chapter 17 Master Overview should display custom labels');
      for (const w of [320, 390]) {
        await cdp.send('Emulation.setDeviceMetricsOverride', { width: w, height: 844, deviceScaleFactor: 2, mobile: true });
        await new Promise((r) => setTimeout(r, 150));
        const ov17 = await cdp.eval(`({ sw: document.documentElement.scrollWidth, iw: window.innerWidth })`);
        assert.equal(ov17.sw <= ov17.iw, true, `Chem Ch17 Master Overview overflow at ${w}px: ${ov17.sw} > ${ov17.iw}`);
      }
    }

    // 22. Chemistry Ch 18 (Organic Compounds Containing Nitrogen) — Probe Pro gate & verify Topics 6, 9, Light Mode, Master Overview
    let chem18LiveAudit = 'PASSED';
    const chem18Locked = await probeLessonLocked('chem_amines');
    if (chem18Locked) {
      chem18LiveAudit = 'SKIPPED_PRO_LOCKED (chem_amines requires authenticated Pro session)';
    } else {
      allResults.push(
        ...(await auditScenario({
          lesson: 'chem_amines',
          label: 'Chem Ch18 Topic 6 (Basicity, Hinsberg & Aniline EAS, Dark)',
          prepFn: async ({ openMobileTopic }) => {
            await cdp.eval(`document.documentElement.classList.remove('light')`);
            await openMobileTopic('06');
          },
          checkViewports: VIEWPORTS.filter((v) => [320, 360, 390, 430, 768, 1024, 1440].includes(v.width)),
        }))
      );
      allResults.push(
        ...(await auditScenario({
          lesson: 'chem_amines',
          label: 'Chem Ch18 Topic 9 (Diazonium Displacements & Azo Dyes, Light)',
          prepFn: async ({ openMobileTopic }) => {
            await cdp.eval(`document.documentElement.classList.add('light')`);
            await openMobileTopic('09');
          },
          checkViewports: VIEWPORTS.filter((v) => [320, 360, 390, 430, 768, 1024, 1440].includes(v.width)),
        }))
      );
      await cdp.eval(`(() => {
        document.documentElement.classList.remove('light');
        const btns = [...document.querySelectorAll('button')];
        btns.find(b => /Formula Vault & Traps|Chapter Master Revision/.test(b.textContent || ''))?.click();
      })()`);
      await new Promise((r) => setTimeout(r, 350));
      const hasCh18Bench = await cdp.eval(`document.body.innerText.includes('pKb, Angles & Synthesis Benchmarks') && document.body.innerText.includes('Amine & Diazonium Rules')`);
      assert.equal(hasCh18Bench, true, 'Chapter 18 Master Overview should display custom labels');
      for (const w of [320, 390]) {
        await cdp.send('Emulation.setDeviceMetricsOverride', { width: w, height: 844, deviceScaleFactor: 2, mobile: true });
        await new Promise((r) => setTimeout(r, 150));
        const ov18 = await cdp.eval(`({ sw: document.documentElement.scrollWidth, iw: window.innerWidth })`);
        assert.equal(ov18.sw <= ov18.iw, true, `Chem Ch18 Master Overview overflow at ${w}px: ${ov18.sw} > ${ov18.iw}`);
      }
    }

    // 23. Chemistry Ch 19 (Biomolecules) — Probe Pro gate & verify Topics 1, 5, Light Mode, Master Overview
    let chem19LiveAudit = 'PASSED';
    const chem19Locked = await probeLessonLocked('chem_biomolecules');
    if (chem19Locked) {
      chem19LiveAudit = 'SKIPPED_PRO_LOCKED (chem_biomolecules requires authenticated Pro session)';
    } else {
      allResults.push(
        ...(await auditScenario({
          lesson: 'chem_biomolecules',
          label: 'Chem Ch19 Topic 1 (Carbohydrates, Glucose Proofs & Invert Sugar, Dark)',
          prepFn: async ({ openMobileTopic }) => {
            await cdp.eval(`document.documentElement.classList.remove('light')`);
            await openMobileTopic('01');
          },
          checkViewports: VIEWPORTS.filter((v) => [320, 360, 390, 430, 768, 1024, 1440].includes(v.width)),
        }))
      );
      allResults.push(
        ...(await auditScenario({
          lesson: 'chem_biomolecules',
          label: 'Chem Ch19 Topic 5 (Nucleic Acids, Chargaff Helix & Fingerprinting, Light)',
          prepFn: async ({ openMobileTopic }) => {
            await cdp.eval(`document.documentElement.classList.add('light')`);
            await openMobileTopic('05');
          },
          checkViewports: VIEWPORTS.filter((v) => [320, 360, 390, 430, 768, 1024, 1440].includes(v.width)),
        }))
      );
      await cdp.eval(`(() => {
        document.documentElement.classList.remove('light');
        const btns = [...document.querySelectorAll('button')];
        btns.find(b => /Formula Vault & Traps|Chapter Master Revision/.test(b.textContent || ''))?.click();
      })()`);
      await new Promise((r) => setTimeout(r, 350));
      const hasCh19Bench = await cdp.eval(`document.body.innerText.includes('Rotations, pI & Biomolecule Benchmarks') && document.body.innerText.includes('Biomolecule & Diagnostic Rules')`);
      assert.equal(hasCh19Bench, true, 'Chapter 19 Master Overview should display custom labels');
      for (const w of [320, 390]) {
        await cdp.send('Emulation.setDeviceMetricsOverride', { width: w, height: 844, deviceScaleFactor: 2, mobile: true });
        await new Promise((r) => setTimeout(r, 150));
        const ov19 = await cdp.eval(`({ sw: document.documentElement.scrollWidth, iw: window.innerWidth })`);
        assert.equal(ov19.sw <= ov19.iw, true, `Chem Ch19 Master Overview overflow at ${w}px: ${ov19.sw} > ${ov19.iw}`);
      }
    }

    const overallStatus =
      chem2LiveAudit === 'PASSED' && chem3LiveAudit === 'PASSED' && chem4LiveAudit === 'PASSED' && chem5LiveAudit === 'PASSED' && chem6LiveAudit === 'PASSED' && chem7LiveAudit === 'PASSED' && chem8LiveAudit === 'PASSED' && chem9LiveAudit === 'PASSED' && chem10LiveAudit === 'PASSED' && chem11LiveAudit === 'PASSED' && chem12LiveAudit === 'PASSED' && chem13LiveAudit === 'PASSED' && chem14LiveAudit === 'PASSED' && chem15LiveAudit === 'PASSED' && chem16LiveAudit === 'PASSED' && chem17LiveAudit === 'PASSED' && chem18LiveAudit === 'PASSED' && chem19LiveAudit === 'PASSED'
        ? 'ALL_VIEWPORT_CHECKS_PASSED'
        : 'UNLOCKED_VIEWPORTS_PASSED_PRO_CHAPTERS_SKIPPED';
    console.log(JSON.stringify({ status: overallStatus, chem2LiveAudit, chem3LiveAudit, chem4LiveAudit, chem5LiveAudit, chem6LiveAudit, chem7LiveAudit, chem8LiveAudit, chem9LiveAudit, chem10LiveAudit, chem11LiveAudit, chem12LiveAudit, chem13LiveAudit, chem14LiveAudit, chem15LiveAudit, chem16LiveAudit, chem17LiveAudit, chem18LiveAudit, chem19LiveAudit, count: allResults.length, samples: allResults }, null, 2));
    ws.close();
  } finally {
    chrome.kill();
    setTimeout(() => {
      try {
        fs.rmSync(userDataDir, { recursive: true, force: true });
      } catch {
        // Ignore transient Windows Chrome file lock on temp profile cleanup
      }
    }, 500);
  }
}

run().catch((err) => {
  console.error('MOBILE_OVERFLOW_AUDIT_FAILED:', err);
  process.exit(1);
});
