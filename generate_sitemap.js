const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const base = 'https://iisersmartprep.space';
const today = new Date().toISOString().split('T')[0];

// Commits from bulk metadata/canonical/link-cleanup sweeps that touched many unchanged files at once
const BULK_SWEEP_COMMITS = new Set([
  '8cc0c220',
  '2470f07f',
  'e8ed8dd0',
  '706bde0a',
  '0da714bb',
  '96294aa7',
]);

const corePages = [
  { loc: '/', priority: '1.0', changefreq: 'daily' },
  { loc: '/news-and-announcements', priority: '0.95', changefreq: 'daily' },
  { loc: '/features', priority: '0.9', changefreq: 'weekly' },
  { loc: '/smart_notes/smart_notes_home', priority: '0.9', changefreq: 'weekly' },
  { loc: '/pyqs/pyq', priority: '0.9', changefreq: 'weekly' },
  { loc: '/mock_test/full_mock_test_homepage', priority: '0.9', changefreq: 'weekly' },
  { loc: '/mock_test/quick_mock_homepage', priority: '0.9', changefreq: 'weekly' },
  { loc: '/iiser-iat-college-predictor', priority: '0.9', changefreq: 'weekly' },
  { loc: '/iat-planner-pro', priority: '0.9', changefreq: 'weekly' },
  { loc: '/about', priority: '0.7', changefreq: 'monthly' },
  { loc: '/contact-us', priority: '0.7', changefreq: 'monthly' },
  { loc: '/privacy', priority: '0.5', changefreq: 'monthly' },
  { loc: '/terms', priority: '0.5', changefreq: 'monthly' }
];

const excludedNewsFiles = new Set([
  'how-to-crack-iat-in-3-months.html',
  'iiser-iat-preparation-strategy.html',
  'iiser-iat-syllabus-2026.html',
  'independence-day-special-sale-iat-2027.html'
]);

const excludedSubjectFiles = new Set([
  'smart_notes/subjects/short-notes/biology/iat-mathematics-reproduction-short-notes.html',
  'smart_notes/subjects/mindmap/biology/iat-biology-diversity-in-living-world.html',
  'smart_notes/subjects/biology/diversity-in-the-living-world/home.html',
  'smart_notes/subjects/biology/strucural-organism-in-plant-and-animal/unit-2-homepage-biology.html'
]);

const newsDir = path.join(__dirname, 'frontend', 'news');
const newsFiles = fs
  .readdirSync(newsDir)
  .filter(f => f.endsWith('.html') && !excludedNewsFiles.has(f))
  .sort();

const newsPages = newsFiles.map(f => ({
  loc: '/news/' + f.replace(/\.html$/i, ''),
  priority: '0.85',
  changefreq: 'weekly'
}));

function walkHtml(dir, results = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkHtml(full, results);
    } else if (entry.name.endsWith('.html')) {
      results.push(full);
    }
  }
  return results;
}

const frontendDir = path.join(__dirname, 'frontend');
const subjectsDir = path.join(frontendDir, 'smart_notes', 'subjects');
const subjectPages = walkHtml(subjectsDir)
  .map(full => path.relative(frontendDir, full).replace(/\\/g, '/'))
  .filter(rel => !excludedSubjectFiles.has(rel))
  .sort()
  .map(rel => ({
    loc: '/' + rel.replace(/\.html$/i, ''),
    priority: '0.8',
    changefreq: 'monthly'
  }));

function escapeXml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function resolveFrontendFile(loc) {
  if (loc === '/') return path.join(frontendDir, 'index.html');
  return path.join(frontendDir, loc.replace(/^\//, '') + '.html');
}

function getRealLastMod(filePath) {
  const relToRoot = path.relative(__dirname, filePath).replace(/\\/g, '/');
  try {
    const statusOut = execFileSync(
      'git',
      ['status', '--porcelain', '--', relToRoot],
      { cwd: __dirname, encoding: 'utf8' }
    ).trim();
    if (statusOut) {
      return today;
    }

    const logOut = execFileSync(
      'git',
      ['log', '-n', '10', '--format=%h %cs', '--', relToRoot],
      { cwd: __dirname, encoding: 'utf8' }
    ).trim();

    if (logOut) {
      const entries = logOut
        .split(/\r?\n/)
        .map(line => line.trim().split(/\s+/))
        .filter(parts => parts.length === 2);

      const meaningful = entries.find(([hash]) => !BULK_SWEEP_COMMITS.has(hash));
      if (meaningful && /^\d{4}-\d{2}-\d{2}$/.test(meaningful[1])) {
        return meaningful[1];
      }
      if (entries[0] && /^\d{4}-\d{2}-\d{2}$/.test(entries[0][1])) {
        return entries[0][1];
      }
    }
  } catch (_) {
    // Fallback to file mtime when Git is unavailable
  }

  return fs.statSync(filePath).mtime.toISOString().split('T')[0];
}

function decodeHtmlEntities(str) {
  return String(str || '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'");
}

function loadRedirectSources() {
  const redPath = path.join(__dirname, 'frontend', '_redirects');
  if (!fs.existsSync(redPath)) return new Set();
  const sources = new Set();
  for (const raw of fs.readFileSync(redPath, 'utf8').split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith('#')) continue;
    const [src] = line.split(/\s+/);
    if (src && !src.includes('*')) sources.add(src);
  }
  return sources;
}

const redirectSources = loadRedirectSources();

function validatePageForSitemap(page, fullUrl, lastmod) {
  if (/\.html$/i.test(page.loc)) {
    throw new Error(`Sitemap URL must be extensionless, found: ${page.loc}`);
  }
  if (/[?#]/.test(page.loc)) {
    throw new Error(`Sitemap URL must not contain query or hash parameters: ${page.loc}`);
  }
  if (redirectSources.has(page.loc)) {
    throw new Error(`Sitemap URL collides with a _redirects rule: ${page.loc}`);
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(lastmod)) {
    throw new Error(`Invalid lastmod "${lastmod}" for ${page.loc}`);
  }

  const filePath = resolveFrontendFile(page.loc);
  if (!fs.existsSync(filePath)) {
    throw new Error(`Missing target HTML file for ${page.loc}: ${filePath}`);
  }

  const html = fs.readFileSync(filePath, 'utf8');
  if (/<meta\s+name=["']robots["'][^>]*content=["'][^"']*noindex/i.test(html)) {
    throw new Error(`Blocked noindex page in sitemap: ${page.loc}`);
  }

  const canonicalMatch =
    html.match(/<link\s+[^>]*rel=["']canonical["'][^>]*href=["']([^"']+)["']/i) ||
    html.match(/<link\s+[^>]*href=["']([^"']+)["'][^>]*rel=["']canonical["']/i);
  const decodedCanonical = canonicalMatch ? decodeHtmlEntities(canonicalMatch[1].trim()) : 'MISSING';
  if (decodedCanonical !== fullUrl) {
    throw new Error(
      `Canonical mismatch for ${page.loc}: expected "${fullUrl}", got "${decodedCanonical}"`
    );
  }
}

const allPages = [...corePages, ...newsPages, ...subjectPages];
const seenLocs = new Set();

let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n\n';

allPages.forEach(p => {
  const fullUrl = base + p.loc;
  if (seenLocs.has(fullUrl)) {
    throw new Error(`Duplicate sitemap URL detected: ${fullUrl}`);
  }
  seenLocs.add(fullUrl);

  const filePath = resolveFrontendFile(p.loc);
  const lastmod = getRealLastMod(filePath);
  validatePageForSitemap(p, fullUrl, lastmod);

  xml += '  <url>\n';
  xml += '    <loc>' + escapeXml(fullUrl) + '</loc>\n';
  xml += '    <lastmod>' + lastmod + '</lastmod>\n';
  xml += '  </url>\n\n';
});

xml += '</urlset>\n';

fs.writeFileSync(path.join(__dirname, 'frontend', 'sitemap.xml'), xml);
fs.writeFileSync(path.join(__dirname, 'sitemap.xml'), xml);

console.log('Successfully generated & validated clean sitemap with ' + allPages.length + ' total URLs!');
