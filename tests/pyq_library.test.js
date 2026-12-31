// node --test tests/pyq_library.test.js
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { isFreePaperRequest } = require('../backend/services/starterAccess');
const bank = require('../backend/data/pyqQuestions.json');
const { years } = require('../frontend/src/components/dashboard/paperCatalogue.json');

const read = name => fs.readFileSync(path.join(__dirname, '../frontend', name), 'utf8');
const html = read('pyqs/pyq.html');
const guide = read('news/iiser-iat-pyq.html');
const home = read('index.html');
const js = read('assets/js/pyq-library.js');
const canonical = 'https://iisersmartprep.space/pyqs/pyq';
const text = s => s.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const links = s => [...s.matchAll(/<a\b[^>]*?href="([^"]+)"/g)].map(m => m[1].replaceAll('&amp;', '&'));
const rows = [...html.matchAll(/<li class="paper-row" id="iat-(\d+)"[^>]*>([\s\S]*?)<\/li>/g)];
const title = 'IISER IAT Previous Year Question Papers with Solutions';

test('one canonical collection, visible heading and matching metadata', () => {
  const description = 'Practise IISER IAT previous year question papers with worked solutions and timed tests. Explore available papers by year and start IAT 2017 with a free account.';
  assert.deepEqual(html.match(/<title>.*?<\/title>/g), ['<title>' + title + '</title>']);
  assert.deepEqual(html.match(/<h1\b[^>]*>[\s\S]*?<\/h1>/g).map(text), [title]);
  assert.deepEqual(html.match(/<link[^>]+rel="canonical"[^>]+>/g), ['<link rel="canonical" href="' + canonical + '" />']);
  for (const [attr, value] of [['name="description"', description], ['property="og:description"', description],
    ['property="og:title"', title], ['property="og:url"', canonical]]) {
    assert.ok(html.includes('<meta ' + attr + ' content="' + value + '"'), attr);
  }
  assert.doesNotMatch(html, /noindex|100% verified|30% of your marks|download paper/i);
  const graph = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]+?)<\/script>/)[1])['@graph'];
  assert.equal(graph[0].url, canonical);
  assert.equal(graph[1].itemListElement.at(-1).item, canonical);
  assert.match(html, /aria-label="Breadcrumb"[\s\S]*?aria-current="page">Previous Year Papers/);
  assert.deepEqual(read('sitemap.xml').match(/<loc>[^<]*\/pyqs\/pyq[^<]*<\/loc>/g), ['<loc>' + canonical + '</loc>']);
  for (const suffix of ['', '.html']) {
    assert.ok(read('_redirects').split(/\r?\n/).includes('/pyqs/pyq-download' + suffix + ' /pyqs/pyq 301'));
  }
});

test('raw year list and totals match the dashboard, bank and server access rules', () => {
  const known = [2024, 2023, 2022, 2021, 2019, 2018, 2017];
  assert.deepEqual(rows.map(m => Number(m[1])), known);
  assert.deepEqual(years.map(y => y.year), known);
  const iat = bank.filter(q => q.exam === 'IAT');
  assert.equal(iat.length, 420);
  for (const [, id, row] of rows) {
    const year = Number(id);
    const paper = iat.filter(q => q.year === year);
    const free = isFreePaperRequest({ exam: 'IAT', yearRange: [year] });
    assert.equal(free, year === 2017);
    assert.equal(paper.length, 60);
    assert.equal(years.find(y => y.year === year).count, paper.length);
    assert.deepEqual(['Physics', 'Chemistry', 'Mathematics', 'Biology'].map(s =>
      paper.filter(q => q.subject === s).length), [15, 15, 15, 15]);
    assert.equal(text(row.match(/<h3>.*?<\/h3>/)[0]), 'IAT ' + year + ' Question Paper');
    assert.equal(text(row.match(/<span class="paper-count">.*?<\/span>/)[0]), '60 questions');
    assert.equal(text(row.match(/<span class="paper-access .*?<\/span>/)[0]), free ? 'Free with account' : 'Pro Pass');
    assert.match(row, /aria-label="Physics, Chemistry, Mathematics and Biology"/);
    const [anchor, login] = links(row);
    assert.equal(anchor, '#iat-' + year);
    assert.equal(new URL(login, canonical).searchParams.get('redirect'), '/pyqs/pyq' + anchor);
  }
  const stats = [...html.matchAll(/<dt>([^<]+)<\/dt><dd>(\d+)<\/dd>/g)].map(m => m.slice(1));
  assert.deepEqual(stats, [['Previous-year papers', '7'], ['Practice questions', '420'], ['Science subjects', '4'], ['Free paper', '1']]);
});

test('shared navigation and public hero destinations, no home-only code or bank requests', () => {
  const header = s => s.match(/<header\b[^>]*>[\s\S]*?<\/header>/g);
  assert.equal(header(html).length, 1);
  assert.deepEqual(links(header(html)[0]), links(header(home)[0]).map(h =>
    h === '#top' ? '/' : h.startsWith('#') ? '/' + h : h));
  assert.match(header(html)[0], /href="\/pyqs\/pyq" aria-current="page"/);
  assert.deepEqual(links(html.match(/<div class="sp-ctas">[\s\S]+?<\/div>/)[0]), ['#paper-library', '#iat-2017']);
  assert.match(html, /href="#iat-2024" id="cover-link"/);
  assert.match(html, /id="cover-year">2024</);
  assert.deepEqual([...html.matchAll(/<script defer src="([^"]+)"/g)].map(m => m[1]),
    ['/assets/js/pyq-practice.js', '/assets/js/smart-notes-shell.js', '/assets/js/pyq-library.js', '/assets/js/pyq-analysis.js']);
  assert.doesNotMatch(html + js + read('assets/js/pyq-practice.js') + read('assets/js/pyq-analysis.js'), /homepage\.js|exam-demo\.js|pyqQuestions|\/api\/|fetch\(|XMLHttpRequest|IAT_PLAN|\.innerHTML/);
  assert.equal((html.match(/class="study-options"/g) || []).length, 4);
  assert.equal((html.match(/type="radio"/g) || []).length, 16);
  assert.match(html, /data-sample="physics" data-answer="D"/);
});

test('no duplicate IDs or missing local link targets, including symbols and homepage fragments', () => {
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]);
  assert.equal(ids.length, new Set(ids).size);
  const targets = [...links(html), ...[...html.matchAll(/<(?:use|link|script)\b[^>]*?(?:href|src)="([^"]+)"/g)].map(m => m[1])];
  for (const href of new Set(targets)) {
    const u = new URL(href, canonical);
    if (href === 'https://iiseradmission.in/iat') {
      assert.ok(html.split('id="analysis-method"')[1].split('</details>')[0].includes('href="' + href + '"'));
      continue;
    }
    if (['https://www.iiseradmission.in/notices', 'https://www.iiseradmission.in/eligibility'].includes(href)) {
      assert.ok(html.split('id="faq"')[1].split('</section>')[0].includes('href="' + href + '"'));
      continue;
    }
    assert.equal(u.origin, new URL(canonical).origin);
    const file = u.pathname.endsWith('/') ? u.pathname + 'index.html' :
      u.pathname + (path.extname(u.pathname) ? '' : '.html');
    const body = read(file);
    if (u.hash) assert.ok(body.includes('id="' + u.hash.slice(1) + '"'), href);
  }
});

test('guide cards and starter link point to the correct individual rows', () => {
  const cards = [...guide.matchAll(/<div class="pyq-year">(\d+)<\/div>([\s\S]*?)<\/a>/g)];
  assert.deepEqual(cards.map(m => m[1]), rows.map(m => m[1]));
  for (const [, year, body] of cards) {
    assert.deepEqual(links(body), ['/pyqs/pyq#iat-' + year]);
    assert.ok(text(body).includes(year));
    assert.ok(text(body).includes(year === '2017' ? 'Free with account' : 'Pro Pass'));
  }
  assert.match(guide, /class="hero-cta">\s*<a href="\/pyqs\/pyq#iat-2017"/);
});
