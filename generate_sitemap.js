const fs = require('fs');
const path = require('path');

const base = 'https://iisersmartprep.space';
const today = new Date().toISOString().split('T')[0];

const corePages = [
  { loc: '/', priority: '1.0', changefreq: 'daily' },
  { loc: '/news-and-announcements', priority: '0.95', changefreq: 'daily' },
  { loc: '/features', priority: '0.9', changefreq: 'weekly' },
  { loc: '/smart_notes/smart_notes_home', priority: '0.9', changefreq: 'weekly' },
  { loc: '/pyqs/pyq', priority: '0.9', changefreq: 'weekly' },
  { loc: '/pyqs/pyq-download', priority: '0.85', changefreq: 'monthly' },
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

const allPages = [...corePages, ...newsPages, ...subjectPages];

let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n\n';

allPages.forEach(p => {
  xml += '  <url>\n';
  xml += '    <loc>' + escapeXml(base + p.loc) + '</loc>\n';
  xml += '    <lastmod>' + today + '</lastmod>\n';
  xml += '    <priority>' + p.priority + '</priority>\n';
  xml += '    <changefreq>' + p.changefreq + '</changefreq>\n';
  xml += '  </url>\n\n';
});

xml += '</urlset>\n';

fs.writeFileSync(path.join(__dirname, 'frontend', 'sitemap.xml'), xml);
fs.writeFileSync(path.join(__dirname, 'sitemap.xml'), xml);

console.log('Successfully generated clean sitemap with ' + allPages.length + ' total URLs!');
