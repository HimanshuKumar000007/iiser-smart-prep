const { test, describe, before, after } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const { posix: posixPath } = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const FE = path.join(ROOT, 'frontend');
const BASE_URL = 'https://iisersmartprep.space';

function walkFiles(dir, extFilter, skipDirs = new Set()) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      const rel = path.relative(FE, full).replace(/\\/g, '/');
      if (skipDirs.has(rel) || skipDirs.has(entry.name)) continue;
      results.push(...walkFiles(full, extFilter, skipDirs));
    } else if (!extFilter || entry.name.endsWith(extFilter)) {
      results.push(full);
    }
  }
  return results;
}

function unescapeXml(str) {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'");
}

function parseSitemapUrls(xml) {
  const urls = [];
  const urlBlockRe = /<url>([\s\S]*?)<\/url>/g;
  let match;
  while ((match = urlBlockRe.exec(xml)) !== null) {
    const block = match[1];
    const rawLoc = (block.match(/<loc>(.*?)<\/loc>/) || [])[1]?.trim();
    const loc = rawLoc ? unescapeXml(rawLoc) : undefined;
    const lastmod = (block.match(/<lastmod>(.*?)<\/lastmod>/) || [])[1]?.trim();
    const priority = (block.match(/<priority>(.*?)<\/priority>/) || [])[1]?.trim();
    const changefreq = (block.match(/<changefreq>(.*?)<\/changefreq>/) || [])[1]?.trim();
    urls.push({ loc, lastmod, priority, changefreq });
  }
  return urls;
}

function resolveFrontendHtml(pathname) {
  const clean = pathname.split('#')[0].split('?')[0];
  if (clean === '/' || clean === '') return path.join(FE, 'index.html');
  const trimmed = clean.replace(/^\//, '').replace(/\/$/, '');
  const candidates = [
    path.join(FE, trimmed),
    path.join(FE, trimmed + '.html'),
    path.join(FE, trimmed, 'index.html'),
  ];
  for (const c of candidates) {
    if (fs.existsSync(c) && fs.statSync(c).isFile()) return c;
  }
  return null;
}

function extractAttrValue(tag, attrName) {
  const re = new RegExp(`\\b${attrName}\\s*=\\s*(["'])([\\s\\S]*?)\\1`, 'i');
  const m = tag.match(re);
  return m ? m[2].replace(/\s+/g, ' ').trim() : null;
}

function findMetaContent(html, attrName, attrVal) {
  for (const m of html.matchAll(/<meta\b[^>]*>/gi)) {
    const tag = m[0];
    const v = extractAttrValue(tag, attrName);
    if (v && v.toLowerCase() === attrVal.toLowerCase()) {
      return extractAttrValue(tag, 'content');
    }
  }
  return null;
}

function extractCanonical(html) {
  for (const m of html.matchAll(/<link\b[^>]*>/gi)) {
    const tag = m[0];
    const rel = extractAttrValue(tag, 'rel');
    if (rel && rel.toLowerCase() === 'canonical') {
      const href = extractAttrValue(tag, 'href');
      return href ? unescapeXml(href) : null;
    }
  }
  return null;
}

function extractRobots(html) {
  const c = findMetaContent(html, 'name', 'robots');
  return c ? c.toLowerCase() : null;
}

function extractTitle(html) {
  const m = html.match(/<title>([\s\S]*?)<\/title>/i);
  return m ? m[1].replace(/\s+/g, ' ').trim() : '';
}

function extractDescription(html) {
  return findMetaContent(html, 'name', 'description') || '';
}

function extractH1s(html) {
  return [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)].map(m =>
    m[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
  );
}

function normalizeInternalHref(srcRel, rawHref) {
  if (!rawHref) return null;
  const href = unescapeXml(rawHref.trim());
  if (/^(?:#|mailto:|tel:|javascript:|data:)/i.test(href)) return null;
  let pathname;
  if (/^https?:\/\//i.test(href)) {
    const parsed = new URL(href);
    if (parsed.hostname !== 'iisersmartprep.space' && parsed.hostname !== 'www.iisersmartprep.space') {
      return null;
    }
    pathname = parsed.pathname || '/';
  } else if (href.startsWith('/')) {
    pathname = href.split('#')[0].split('?')[0];
  } else {
    const baseDir = '/' + posixPath.dirname(srcRel).replace(/^\.$/, '');
    pathname = posixPath.normalize((baseDir === '/' ? '' : baseDir) + '/' + href.split('#')[0].split('?')[0]);
    if (!pathname.startsWith('/')) pathname = '/' + pathname;
  }
  return pathname;
}

function parseRedirects(filePath) {
  const rules = [];
  for (const rawLine of fs.readFileSync(filePath, 'utf8').split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const parts = line.split(/\s+/);
    if (parts.length >= 2) {
      rules.push({
        source: parts[0],
        target: parts[1],
        status: Number(parts[2] || 302),
      });
    }
  }
  return rules;
}

function parseHeaders(filePath) {
  const blocks = [];
  let current = null;
  for (const rawLine of fs.readFileSync(filePath, 'utf8').split(/\r?\n/)) {
    const trimmed = rawLine.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    if (!rawLine.startsWith(' ') && !rawLine.startsWith('\t')) {
      current = { pattern: trimmed, headers: {} };
      blocks.push(current);
    } else if (current) {
      const idx = trimmed.indexOf(':');
      if (idx > 0) {
        current.headers[trimmed.slice(0, idx).trim()] = trimmed.slice(idx + 1).trim();
      }
    }
  }
  return blocks;
}

function matchPattern(pattern, reqPath) {
  if (pattern === reqPath) return true;
  if (pattern.endsWith('/*')) {
    const prefix = pattern.slice(0, -1); // keep trailing '/'
    return reqPath.startsWith(prefix);
  }
  return false;
}

describe('Phase 1 Technical SEO & Routing Regression Suite', () => {
  const sitemapPath = path.join(FE, 'sitemap.xml');
  const rootSitemapPath = path.join(ROOT, 'sitemap.xml');
  const redirectsPath = path.join(FE, '_redirects');
  const rootRedirectsPath = path.join(ROOT, '_redirects');
  const headersPath = path.join(FE, '_headers');

  const sitemapXml = fs.readFileSync(sitemapPath, 'utf8');
  const sitemapEntries = parseSitemapUrls(sitemapXml);
  const redirectRules = parseRedirects(redirectsPath);
  const headerRules = parseHeaders(headersPath);

  test('robots.txt allows crawling and declares production sitemap', () => {
    const robots = fs.readFileSync(path.join(FE, 'robots.txt'), 'utf8');
    assert.match(robots, /^User-agent:\s*\*/m);
    assert.match(robots, /^Allow:\s*\//m);
    assert.doesNotMatch(robots, /^Disallow:\s*\/\s*$/m);
    assert.match(robots, /^Sitemap:\s*https:\/\/iisersmartprep\.space\/sitemap\.xml\s*$/m);
  });

  test('sitemap.xml matches root copy, contains 107 unique extensionless URLs, and uses varied Git lastmod dates', () => {
    assert.equal(sitemapXml, fs.readFileSync(rootSitemapPath, 'utf8'));
    assert.equal(sitemapEntries.length, 107);

    const locs = new Set();
    const lastmods = new Set();
    for (const entry of sitemapEntries) {
      assert.ok(entry.loc && entry.loc.startsWith(BASE_URL + '/'), `Bad loc: ${entry.loc}`);
      assert.ok(!entry.loc.endsWith('.html'), `Sitemap loc ends with .html: ${entry.loc}`);
      assert.ok(!locs.has(entry.loc), `Duplicate sitemap loc: ${entry.loc}`);
      locs.add(entry.loc);

      assert.match(entry.lastmod || '', /^\d{4}-\d{2}-\d{2}$/, `Invalid lastmod on ${entry.loc}`);
      lastmods.add(entry.lastmod);
    }
    assert.ok(lastmods.size >= 3, `Expected historical lastmod variety across sitemap, got ${lastmods.size} distinct dates`);
  });

  test('all 107 sitemap pages resolve on disk with self-canonicals, indexability, metadata, H1, and unlocked viewports', () => {
    for (const entry of sitemapEntries) {
      const urlPath = new URL(entry.loc).pathname;
      const htmlFile = resolveFrontendHtml(urlPath);
      assert.ok(htmlFile && htmlFile.endsWith('.html'), `Missing HTML file for ${entry.loc}`);

      const html = fs.readFileSync(htmlFile, 'utf8');
      const robots = extractRobots(html);
      assert.ok(!robots || !robots.includes('noindex'), `Noindex found on sitemap URL ${entry.loc}`);

      assert.equal(extractCanonical(html), entry.loc, `Canonical mismatch on ${entry.loc}`);
      assert.ok(extractTitle(html).length > 5, `Missing/short title on ${entry.loc}`);
      assert.ok(extractDescription(html).length > 20, `Missing/short meta description on ${entry.loc}`);

      const h1s = extractH1s(html);
      assert.equal(h1s.length, 1, `Expected single <h1> on ${entry.loc}, got ${h1s.length}`);
      assert.ok(h1s[0].length > 0, `Empty visible <h1> on ${entry.loc}`);
      assert.doesNotMatch(html, /header\s*\{[^}]*display\s*:\s*none/i, `Hidden <header> found on ${entry.loc}`);

      const vp = html.match(/<meta\s+[^>]*name=["']viewport["'][^>]*content=["']([^"']+)["']/i)?.[1] || '';
      assert.doesNotMatch(vp, /user-scalable\s*=\s*no/i, `Viewport locks zoom on ${entry.loc}`);
      assert.doesNotMatch(vp, /maximum-scale\s*=\s*1(\.0)?\b/i, `Viewport maximum-scale=1 on ${entry.loc}`);
    }
  });

  test('zero orphan sitemap URLs and zero .html internal links on indexable public pages', () => {
    const siteFiles = walkFiles(FE, '.html', new Set(['node_modules', 'dist', 'assets/taste']));
    const inboundCounts = new Map();
    const sitemapSet = new Set(sitemapEntries.map(e => new URL(e.loc).pathname));
    const redirectSources = new Set(redirectRules.map(r => r.source));

    for (const file of siteFiles) {
      const rel = path.relative(FE, file).replace(/\\/g, '/');
      const html = fs.readFileSync(file, 'utf8');
      const htmlWithoutScripts = html.replace(/<script\b[\s\S]*?<\/script>/gi, '');
      const robots = extractRobots(html);
      const isIndexableSource = !robots || !robots.includes('noindex');
      const urlSlug = '/' + rel.replace(/\.html$/i, '');
      const isPublicInSitemap = sitemapSet.has(rel === 'index.html' ? '/' : urlSlug);

      for (const m of htmlWithoutScripts.matchAll(/<a\b[^>]*href=(["'])([^"']*)\1/gi)) {
        const rawHref = m[2].trim();
        const pathname = normalizeInternalHref(rel, rawHref);
        if (!pathname) continue;

        if (isPublicInSitemap && isIndexableSource) {
          assert.ok(
            !pathname.endsWith('.html'),
            `Indexable page ${rel} contains .html internal href: ${rawHref}`
          );
          if (!redirectSources.has(pathname)) {
            assert.ok(
              resolveFrontendHtml(pathname),
              `Broken internal href in ${rel}: ${rawHref} -> ${pathname}`
            );
          }
        }

        if (isIndexableSource) {
          let canonicalPath = pathname.endsWith('.html') ? pathname.slice(0, -5) : pathname;
          if (canonicalPath === '/index') canonicalPath = '/';
          inboundCounts.set(canonicalPath, (inboundCounts.get(canonicalPath) || 0) + 1);
        }
      }
    }

    const orphans = [];
    for (const locPath of sitemapSet) {
      if (locPath === '/') continue;
      if ((inboundCounts.get(locPath) || 0) === 0) {
        orphans.push(locPath);
      }
    }
    assert.deepEqual(orphans, [], `Orphan URLs detected in sitemap: ${orphans.join(', ')}`);
  });

  test('noindex boundaries, _headers, and auth/Pro protections remain intact', () => {
    const expectedNoindex = [
      'login.html', 'signup.html', 'forgot-password.html', 'reset-password.html',
      'onboarding.html', 'pay.html', 'admin.html', 'admin/index.html',
      'dashboard-react.html', 'dashboard-react/index.html', 'ai_tutor.html',
      '404.html', '12.html', 'landing.html', 'news.html', 'iiser-iat-pyq.html',
      'pyqs/pyq-2019.html', 'pyqs/pyq-2022.html', 'pyqs/pyq-2023.html', 'pyqs/pyq-2024.html',
      'pyqs/view-paper.html', 'pyqs/start-test-pyq.html', 'pyqs/result-pyq.html',
      'mock_test/start_test.html', 'mock_test/result.html',
      'mock_test/subject-wise-quick-mock-test/debug_loader.html',
      'mock_test/subject-wise-quick-mock-test/start_test.html',
      'mock_test/subject-wise-quick-mock-test/result.html',
      'news/iiser-iat-preparation-strategy.html',
      'news/iiser-iat-syllabus-2026.html',
      ...Array.from({ length: 28 }, (_, i) => `chapter${i + 1}.html`),
    ];

    const expectedShadowedRemoved = [
      'blog.html',
      'news/how-to-crack-iat-in-3-months.html',
      'news/independence-day-special-sale-iat-2027.html',
    ];
    for (const rel of expectedShadowedRemoved) {
      assert.ok(!fs.existsSync(path.join(FE, rel)), `Shadowed redirect stub must not exist on disk: ${rel}`);
    }

    const sitemapSet = new Set(sitemapEntries.map(e => new URL(e.loc).pathname));
    for (const rel of expectedNoindex) {
      const full = path.join(FE, rel);
      assert.ok(fs.existsSync(full), `Missing expected noindex file: ${rel}`);
      const html = fs.readFileSync(full, 'utf8');
      const robots = extractRobots(html);
      assert.ok(robots && robots.includes('noindex'), `Expected noindex on ${rel}`);
      const slug = '/' + rel.replace(/\.html$/i, '');
      assert.ok(!sitemapSet.has(slug), `Noindex page leaked into sitemap: ${slug}`);
    }

    // Verify auth and Pro locks preserved
    const loginHtml = fs.readFileSync(path.join(FE, 'login.html'), 'utf8');
    assert.match(loginHtml, /localStorage\.getItem\('IAT_TOKEN'\)/);
    const dashHtml = fs.readFileSync(path.join(FE, 'dashboard-react', 'index.html'), 'utf8');
    assert.match(dashHtml, /localStorage\.getItem\('IAT_TOKEN'\)/);

    const smartNotesHtml = fs.readFileSync(path.join(FE, 'smart_notes', 'smart_notes_home.html'), 'utf8');
    const completeLessonLinks = [...smartNotesHtml.matchAll(/<a\b[^>]*class="sn-act-lesson"[^>]*href="([^"]+)"[^>]*>/g)];
    assert.equal(completeLessonLinks.length, 71, 'All 71 mapped dashboard units in smart_notes_home.html must render Complete lesson actions');
    for (const m of completeLessonLinks) {
      assert.match(m[1], /^\/login\?redirect=%2Fdashboard-react%2F/, `Smart Notes Complete lesson CTA must route via /login: ${m[1]}`);
    }

    // Sync check for _redirects
    assert.equal(fs.readFileSync(redirectsPath, 'utf8'), fs.readFileSync(rootRedirectsPath, 'utf8'));

    // _headers rules present
    const headerPatterns = new Set(headerRules.map(h => h.pattern));
    for (const required of ['/assets/taste/*', '/admin/*', '/dashboard-react/*', '/dist/*', '/.homepage-template*', '/forgot-password.htm', '/mock_test/audit_ids.js', '/mock_test/compare_output.txt']) {
      assert.ok(headerPatterns.has(required), `Missing _headers X-Robots-Tag rule for ${required}`);
    }
  });

  test('catalogue manifest, 100% JSON-LD coverage, official IAT 2027 facts, entity separation & encoding hygiene', () => {
    const manifest = JSON.parse(fs.readFileSync(path.join(FE, 'assets/data/catalogue-manifest.json'), 'utf8'));
    assert.equal(manifest.officialExam2027.confirmed.examDate, '2027-06-06');
    assert.equal(manifest.officialExam2027.confirmed.totalQuestions, 60);
    assert.equal(manifest.officialExam2027.confirmed.durationMinutes, 180);
    assert.equal(manifest.officialExam2027.confirmed.maxMarks, 240);
    assert.equal(manifest.officialExam2027.confirmed.correctMarks, 4);
    assert.equal(manifest.officialExam2027.confirmed.incorrectMarks, -1);
    assert.equal(manifest.officialExam2027.confirmed.unansweredMarks, 0);
    assert.equal(manifest.officialExam2027.confirmed.sectionalCutoff, false);
    assert.equal(manifest.fullMocks.totalPapers, 45);
    assert.equal(manifest.fullMocks.standard15x4Papers, 43);
    assert.equal(manifest.fullMocks.subjectOffsetPapers.length, 2);
    assert.equal(manifest.webQuickLibrary.totalDrills, 319);
    assert.equal(manifest.webQuickLibrary.chapterDrills, 279);
    assert.equal(manifest.pyqs.verifiedPapers, 7);
    assert.equal(manifest.pyqs.freePapers, 1);
    assert.equal(manifest.formulaSheet.totalFormulas, 344);

    assert.doesNotMatch(sitemapXml, /<priority>|<changefreq>/);

    const seenTitles = new Map();
    const seenDescs = new Map();
    for (const entry of sitemapEntries) {
      const urlPath = new URL(entry.loc).pathname;
      const html = fs.readFileSync(resolveFrontendHtml(urlPath), 'utf8');

      // Valid parseable JSON-LD on every sitemap URL
      const ldBlocks = [...html.matchAll(/<script\s+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
      assert.ok(ldBlocks.length >= 1, `Missing JSON-LD on ${entry.loc}`);
      for (const blk of ldBlocks) {
        assert.doesNotThrow(() => JSON.parse(blk[1]), `Invalid JSON-LD on ${entry.loc}`);
      }

      // Unique title & meta description across all 108 URLs
      const t = unescapeXml(extractTitle(html));
      const d = unescapeXml(extractDescription(html));
      assert.ok(!seenTitles.has(t), `Duplicate title "${t}" on ${urlPath} and ${seenTitles.get(t)}`);
      seenTitles.set(t, urlPath);
      assert.ok(!seenDescs.has(d), `Duplicate description on ${urlPath} and ${seenDescs.get(d)}`);
      seenDescs.set(d, urlPath);

      // No raw unencoded & inside short-notes hrefs
      const shortNoteHrefs = [...html.matchAll(/href="(\/smart_notes\/subjects\/short-notes\/[^"]*)"/g)].map(m => m[1]);
      for (const h of shortNoteHrefs) {
        assert.doesNotMatch(h, /&(?!amp;)/, `Unencoded & in href on ${urlPath}: ${h}`);
      }
    }

    // Entity separation from sciprep.in in sameAs
    for (const rel of ['index.html', 'about.html']) {
      const html = fs.readFileSync(path.join(FE, rel), 'utf8');
      assert.doesNotMatch(html, /"sameAs"\s*:\s*\[[^\]]*sciprep\.in/i, `sameAs conflation on ${rel}`);
    }

    // Key factual accuracy & disclosure checks
    const mockGuide = fs.readFileSync(path.join(FE, 'news/iiser-iat-mock-test.html'), 'utf8');
    assert.doesNotMatch(mockGuide, /\b284\b/);
    assert.match(mockGuide, /June 6, 2027/);
    assert.match(mockGuide, /14P \/ 14C \/ 15M \/ 17B/);

    const fullMocksHome = fs.readFileSync(path.join(FE, 'mock_test/full_mock_test_homepage.html'), 'utf8');
    assert.match(fullMocksHome, /June 6, 2027/);
    assert.match(fullMocksHome, /15P, 15C, 14M and 16B/);
    assert.match(fullMocksHome, /14P, 14C, 15M and 17B/);

    const subjMocks = fs.readFileSync(path.join(FE, 'news/iiser-subject-wise-mock-test.html'), 'utf8');
    assert.doesNotMatch(subjMocks, /\+3\s*\/\s*[-−–]1|120\/180|40\+ out of 45|30–36\/45/);
    assert.match(subjMocks, /June 6, 2027/);
    assert.match(subjMocks, /240 marks/);

    const notif = fs.readFileSync(path.join(FE, 'news/iat-2026-notification.html'), 'utf8');
    assert.doesNotMatch(notif, /IAT 2026 Pass|₹399/);
    assert.doesNotMatch(notif, /\.fade-in-up\s*\{\s*opacity:\s*0/);

    const newsPyq = fs.readFileSync(path.join(FE, 'news/iiser-iat-pyq.html'), 'utf8');
    const newsPyqText = newsPyq.replace(/<[^>]+>/g, '');
    assert.match(newsPyqText, /IAT 2017 \(60 questions\) is free/);
    assert.match(newsPyqText, /IAT 2017 is free with a student account/);
    assert.doesNotMatch(newsPyq, /Free access to all archived IAT PYQs/i);
  });

  describe('Cloudflare Pages Routing, Redirects & 404 HTTP Verification', () => {
    let server;
    let baseUrl;

    before(async () => {
      server = http.createServer((req, res) => {
        const reqUrl = new URL(req.url, 'http://127.0.0.1');
        const reqPath = decodeURIComponent(reqUrl.pathname);

        const extraHeaders = {};
        for (const hRule of headerRules) {
          if (matchPattern(hRule.pattern, reqPath)) {
            Object.assign(extraHeaders, hRule.headers);
          }
        }

        // Exact _redirects rules first
        for (const rule of redirectRules) {
          if (!rule.source.includes('*') && rule.source === reqPath) {
            res.writeHead(rule.status, { Location: rule.target, ...extraHeaders });
            res.end();
            return;
          }
        }

        // Wildcard /blog/* rule
        for (const rule of redirectRules) {
          if (rule.source.endsWith('/*')) {
            const prefix = rule.source.slice(0, -1);
            if (reqPath.startsWith(prefix)) {
              const splat = reqPath.slice(prefix.length);
              const dest = rule.target.replace(':splat', splat);
              res.writeHead(rule.status, { Location: dest, ...extraHeaders });
              res.end();
              return;
            }
          }
        }

        // Extensionless serving
        if (reqPath.endsWith('.html')) {
          const clean = reqPath === '/index.html' ? '/' : reqPath.slice(0, -5);
          res.writeHead(308, { Location: clean, ...extraHeaders });
          res.end();
          return;
        }

        const resolved = resolveFrontendHtml(reqPath);
        if (resolved) {
          const ext = path.extname(resolved).toLowerCase();
          const mime = ext === '.html' ? 'text/html; charset=utf-8'
            : ext === '.js' ? 'application/javascript; charset=utf-8'
            : ext === '.xml' ? 'application/xml; charset=utf-8'
            : 'text/plain; charset=utf-8';
          res.writeHead(200, { 'Content-Type': mime, ...extraHeaders });
          fs.createReadStream(resolved).pipe(res);
          return;
        }

        const notFoundHtml = fs.readFileSync(path.join(FE, '404.html'), 'utf8');
        res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8', ...extraHeaders });
        res.end(notFoundHtml);
      });

      await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
      const { port } = server.address();
      baseUrl = `http://127.0.0.1:${port}`;
    });

    after(async () => {
      if (server) await new Promise(resolve => server.close(resolve));
    });

    test('primary public pages return HTTP 200 with canonicals and H1', async () => {
      for (const route of [
        '/', '/news-and-announcements', '/smart_notes/smart_notes_home',
        '/mock_test/full_mock_test_homepage', '/mock_test/quick_mock_homepage',
        '/pyqs/pyq', '/iiser-iat-college-predictor',
        '/iat-planner-pro', '/news/iat-2026-notification',
      ]) {
        const resp = await fetch(`${baseUrl}${route}`, { redirect: 'manual' });
        assert.equal(resp.status, 200, `Expected 200 for ${route}, got ${resp.status}`);
        const body = await resp.text();
        assert.equal(extractCanonical(body), `${BASE_URL}${route}`);
        const h1s = extractH1s(body);
        assert.equal(h1s.length, 1);
        assert.ok(h1s[0].length > 0);
      }
    });

    test('all explicit _redirects rules resolve cleanly in one hop without chains or loops', async () => {
      for (const rule of redirectRules) {
        if (rule.source.includes('*')) continue;
        const first = await fetch(`${baseUrl}${rule.source}`, { redirect: 'manual' });
        assert.equal(first.status, rule.status, `Redirect ${rule.source} expected ${rule.status}, got ${first.status}`);
        const loc = first.headers.get('location');
        assert.equal(loc, rule.target);

        const second = await fetch(`${baseUrl}${loc}`, { redirect: 'manual' });
        if (rule.status === 301) {
          assert.equal(second.status, 200, `301 target ${loc} (from ${rule.source}) did not return 200 directly (got ${second.status})`);
        } else {
          // 302 SPA redirects (/admin/index.html, /dashboard-react/index.html) normalize via /index.html -> /
          const finalResp = second.status === 308
            ? await fetch(`${baseUrl}${second.headers.get('location')}`, { redirect: 'manual' })
            : second;
          assert.equal(finalResp.status, 200, `302 target ${loc} did not settle on 200 (got ${finalResp.status})`);
        }
      }

      const blogWildcard = await fetch(`${baseUrl}/blog/iat-2026-notification`, { redirect: 'manual' });
      assert.equal(blogWildcard.status, 301);
      assert.equal(blogWildcard.headers.get('location'), '/news/iat-2026-notification');
    });

    test('unknown routes return HTTP 404 with branded noindex 404.html (not HTTP 200)', async () => {
      for (const badRoute of ['/nonexistent-phase1-404-check', '/random-missing/path', '/mock_test/no-such-test']) {
        const resp = await fetch(`${baseUrl}${badRoute}`, { redirect: 'manual' });
        assert.equal(resp.status, 404, `Expected 404 for ${badRoute}, got ${resp.status}`);
        const body = await resp.text();
        assert.match(body, /404\s*—\s*Page Not Found/i);
        assert.match(body, /<meta\s+name=["']robots["'][^>]*noindex,\s*follow/i);
      }
    });

    test('X-Robots-Tag noindex headers apply to taste templates, debug scripts, admin, and dashboard', async () => {
      const tasteFile = walkFiles(path.join(FE, 'assets', 'taste'), '.html')[0];
      assert.ok(tasteFile, 'Expected sample file under assets/taste');
      const tasteUrl = '/' + path.relative(FE, tasteFile).replace(/\\/g, '/').replace(/\.html$/i, '');

      for (const urlPath of [
        '/mock_test/audit_ids.js',
        '/mock_test/compare_output.txt',
        '/admin/index.html',
        '/dashboard-react/index.html',
        tasteUrl,
      ]) {
        const resp = await fetch(`${baseUrl}${urlPath}`, { redirect: 'manual' });
        assert.equal(resp.headers.get('x-robots-tag'), 'noindex, nofollow', `Missing X-Robots-Tag on ${urlPath}`);
      }
    });
  });
});
