const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '../frontend');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const html = read('index.html');
const js = read('assets/js/homepage.js');

test('Homepage retains the recovery title, description, H1, canonical and indexability', () => {
  assert.ok(html.includes('<title>IISER IAT 2027 Preparation | Mock Tests, PYQs &amp; Study Plans</title>'));
  assert.ok(html.includes('<meta name="description" content="Prepare for IISER IAT 2027 with 45+ full-length mock tests, previous year papers, concept notes, and a personalized study plan."'));
  assert.ok(html.includes('<link rel="canonical" href="https://iisersmartprep.space/"'));
  assert.match(html, /<meta name="robots" content="index, follow,/);
  const headings = [...html.matchAll(/<h1\b[^>]*>(.*?)<\/h1>/gis)];
  assert.deepEqual(headings.map(m => m[1].replace(/<[^>]*>/g, '').trim()), ['IISER IAT prep with a clear plan.']);
  const graph = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'];
  assert.ok(graph.some(item => item['@type'] === 'FAQPage'));
  assert.match(read('_headers'), /https:\/\/:version\.:project\.pages\.dev\/\*\s+X-Robots-Tag: noindex, nofollow/);
});

test('All homepage resources, internal links and fragment targets resolve on disk', () => {
  const links = [...html.matchAll(/<(?:a|script|link|img)\b[^>]*?\b(?:href|src)="([^"]+)"/g)];
  assert.ok(links.length > 40);
  for (const [, href] of links) {
    const url = new URL(href.replaceAll('&amp;', '&'), 'https://iisersmartprep.space/');
    if (url.hostname !== 'iisersmartprep.space') continue;
    const file = url.pathname === '/' ? '/index.html' : url.pathname;
    const target = [file, file + '.html', file + '/index.html'].find(f =>
      fs.statSync(path.join(root, f), { throwIfNoEntry: false })?.isFile());
    assert.ok(target, href);
    if (url.hash) assert.ok(read(target).includes('id="' + url.hash.slice(1) + '"'), href);
  }
  for (const id of ['institutes', 'mock-tests', 'pricing', 'faqs', 'blog-announcements']) {
    assert.ok(html.includes('id="' + id + '"'), id);
  }
  assert.ok(html.includes('href="/smart_notes/smart_notes_home"'));
  assert.ok(html.includes('href="/pyqs/pyq"'));
  assert.ok(html.includes('href="/news/iiser-iat-2027-preparation-strategy"'));
  const css = read('assets/css/homepage.css');
  for (const name of ['instrument-serif-italic', ...[400, 500, 600, 700].map(w => 'poppins-latin-' + w + '-normal')]) {
    const file = 'fonts/' + name + '.woff2';
    assert.ok(css.includes('url(../' + file + ')'), file);
    assert.equal(fs.readFileSync(path.join(root, 'assets', file)).toString('ascii', 0, 4), 'wOF2');
  }
});

test('Coverage strip matches full papers, the configured quick library and the public Formula Sheet', () => {
  const files = fs.readdirSync(path.join(root, 'mock_test/data')).filter(f => /^mock\d\d\.json$/.test(f));
  const subjects = new Set();
  for (const file of files) {
    const paper = JSON.parse(read('mock_test/data/' + file));
    assert.equal(paper.questions.length, 60, file);
    assert.equal(paper.duration, 180, file);
    if (file === 'mock01.json') paper.questions.forEach(q => subjects.add(q.subject));
  }
  const context = { window: {} };
  vm.runInNewContext(read('mock_test/quick_mocks_config.js'), context);
  const tests = context.window.QUICK_MOCKS_CONFIG;
  assert.equal(new Set(tests.map(t => t.id)).size, tests.length);
  assert.equal(tests.filter(t => t.isFree).length, 18);
  for (const t of tests) assert.ok(fs.existsSync(path.join(root, 'mock_test', t.path)), t.path);
  const items = read('news/iiser-iat-formula-sheet.html').match(/<li class="formula-item"/g);
  const strip = html.match(/<dl class="sp-coverage[\s\S]*?<\/dl>/)[0];
  const numbers = [...strip.matchAll(/<dd>(\d+)<\/dd>/g)].map(m => Number(m[1]));
  assert.deepEqual(numbers, [files.length, tests.length, items.length, subjects.size]);
});

test('Every dashboard tab and SVG use has a target', () => {
  assert.match(html, /Sample data/);
  const tabs = [...html.matchAll(/role="tab" [^>]*aria-controls="([^"]+)"/g)];
  assert.deepEqual(tabs.map(m => m[1]), [
    'readiness', 'weak-chapters', 'daily-plan', 'mock-trend',
  ]);
  for (const [, id] of tabs) assert.ok(html.includes('id="' + id + '" role="tabpanel"'));
  for (const [, id] of html.matchAll(/<use href="#([^"]+)"/g)) assert.ok(html.includes('id="' + id + '"'), id);
});

  test('Explicit Free Mock anchors preserve Mock 01 selection and general signup CTAs route to dashboard signup', () => {
    const selected = '/mock_test/full_mock_test_homepage?pendingMock=1';
    const links = [...html.matchAll(/data-free-mock href="([^"]+)"/g)];
    assert.equal(links.length, 2);
    for (const [, href] of links) {
      const url = new URL(href.replaceAll('&amp;', '&'), 'https://iisersmartprep.space');
      assert.equal(url.pathname, '/login');
      assert.equal(url.searchParams.get('redirect'), selected);
    }
    const generalSignupLinks = [...html.matchAll(/<a[^>]+href="\/login\?mode=signup"[^>]*>/g)];
    assert.ok(generalSignupLinks.length >= 4, 'Hero, nav, pricing Free Starter, and final CTAs must link to /login?mode=signup');
  assert.ok(js.includes(selected));
  assert.ok(js.includes("localStorage.setItem('CURRENT_MOCK', '1')"));
  assert.ok(js.includes("localStorage.setItem('CURRENT_MOCK_TYPE', 'FULL')"));
  assert.doesNotMatch(js, /start_test|IAT_PLAN|localStorage\.clear|fetch\(|Razorpay|setInterval|(?:removeItem|setItem)\(['"]IAT_SESSION/);
});

test('The dashboard preview, FAQ, subject shortcuts and portrait remain in the initial HTML', () => {
  assert.doesNotMatch(html, /SmartPrep Lab|id="experiment"/);
  assert.match(html, /href="#dashboard">Dashboard preview/);
  assert.match(html, /href="\/login\?redirect=%2Fdashboard-react%2F"/);
  for (const id of ['dashboard', 'dash-progress', 'subjects']) {
    assert.equal(html.split('id="' + id + '"').length, 2, id);
  }
  const graph = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'];
  for (const faq of graph.find(x => x['@type'] === 'FAQPage').mainEntity) {
    assert.ok(html.includes('<summary class="faq-question">' + faq.name + '</summary>'));
    assert.ok(html.includes('<p>' + faq.acceptedAnswer.text), faq.name);
  }
  for (const w of [560, 1040]) {
    const file = 'assets/images/iat-aspirant-' + w + '.webp';
    assert.ok(html.includes(file));
    assert.ok(fs.statSync(path.join(root, file)).size < 200000);
  }
  assert.match(html, /<img [^>]*fetchpriority="high"[^>]*width="1040" height="1040"/);
  assert.equal((html.match(/class="prompt \w+" href="\/news\/iiser-iat-formula-sheet\?subject=/g) || []).length, 4);
});

test('The dashboard leads directly to institutes with no obsolete study anchors', () => {
  assert.match(html, /<section id="dashboard"[^]*?<\/section>\s*<section id="institutes"/);
  assert.doesNotMatch(html, /(?:id="|href="#)(?:lessons|practice|quick|results|resources|quiz|q[0-3])"/);
  assert.match(html, /href="\/mock_test\/quick_mock_homepage">Find a practice set/);
  assert.match(html, /href="#catalogue">[^<]*<svg[^\n]*Explore the platform/);
  assert.doesNotMatch(js, /setupPractice|filterDrills/);
});

test('Pricing matches the annual purchase terms, catalogue and existing review link', () => {
  const source = read('../backend/server.js');
  const [, amount, days] = source.match(/annual:\s*\{\s*amount: (\d+), durationDays: (\d+)/);
  const pricing = html.match(/<section id="pricing"[\s\S]*?<\/section>/)[0];
  assert.deepEqual([...pricing.matchAll(/<strong>₹(\d+)<\/strong>/g)].map(m => m[1]), ['0', amount]);
  assert.ok(pricing.includes('<strong>₹' + amount + '</strong> One-time payment'));
  assert.ok(pricing.includes('₹' + (amount / days).toFixed(2) + ' a day'));
  assert.ok(pricing.includes(days + ' days of access, at least through 15 July 2027'));
  assert.ok(source.includes('2027-07-15T23:59:59+05:30'));
  assert.ok(pricing.includes('href="/login?mode=signup&redirect=dashboard-react%2Findex.html%3FreturnTo%3Dsubscription"'));
  assert.doesNotMatch(js, /annualCtaBtn|\/pay\b/);
  assert.match(pricing, /<details class="plan-compare">/);
  assert.equal((pricing.match(/<th scope="row">/g) || []).length, 21);
  const pro = pricing.match(/<article id="pro-pass"[^]*?<\/article>/)[0];
  const [overview, inventory] = pro.split('<details class="pro-inventory">');
  assert.match(overview, /No monthly subscription\. No automatic renewal\./);
  assert.ok(overview.includes(days + ' days of access'));
  assert.match(overview, /id="annualCtaBtn"/);
  const [, limit] = source.match(/const DAILY_LIMIT = (\d+);/);
  assert.ok(overview.includes(limit + ' AI requests per IP address per day'));
  assert.ok(pricing.includes(limit + ' requests per IP per day</td><td>Same shared limit'));
  const highlights = overview.match(/<div class="pro-learning">[\s\S]*?<\/ul>/)[0];
  assert.equal((highlights.match(/<li>/g) || []).length, 3);
  assert.match(source, /app\.post\("\/api\/revision\/complete", authMiddleware, lessonAccess/);
  assert.match(pricing, /Saved revision sessions<\/th><td>Starter chapters<\/td><td>All chapters with confidence ratings/);
  for (const group of ['Examination practice', 'Premium study material', 'Smart performance tracking']) {
    assert.ok(inventory.includes('<h4>' + group + '</h4>'));
  }
  const papers = fs.readdirSync(path.join(root, 'src/data/pyqs')).filter(f => /^mock-\d{4}\.json$/.test(f));
  const count = papers.reduce((sum, f) => sum + JSON.parse(read('src/data/pyqs/' + f)).questions.length, 0);
  assert.ok(inventory.includes(count + ' interactive previous-year questions'));
  assert.ok(pricing.includes('<td>' + count + ' interactive questions</td>'));
  const context = { window: {} };
  vm.runInNewContext(read('mock_test/quick_mocks_config.js'), context);
  const tests = context.window.QUICK_MOCKS_CONFIG;
  for (const [label, quick] of [['Mixed library tests', true], ['Library chapter tests', false]]) {
    const group = tests.filter(t => (t.category === 'misc') === quick);
    const free = group.filter(t => t.isFree);
    const freeLabel = free.length + (quick ? ' tests' : ' Physics tests');
    if (!quick) assert.ok(free.every(t => t.category === 'physics'));
    assert.ok(pricing.includes(label + '</th><td>' + freeLabel + '</td><td>All ' + group.length + '</td>'));
  }
  const full = fs.readdirSync(path.join(root, 'mock_test/data')).filter(f => /^mock\d\d\.json$/.test(f));
  assert.ok(pricing.includes('All ' + full.length + ' full-length IAT mock tests'));
  assert.ok(pricing.includes('All ' + tests.length + ' quick and chapter tests'));
  assert.ok(pricing.includes('Dashboard quick mocks</th><td>Set 1 per chapter</td>'));
  assert.ok(pricing.includes('Previous-year questions</th><td>IAT 2017</td>'));
  assert.ok(pricing.includes('Detailed Read</th><td>First chapter in each subject</td>'));
});

test('Product catalogue links to the learning libraries and reflects the published inventory', () => {
  const section = html.match(/<section id="catalogue"[\s\S]*?<\/section>/)[0];
  assert.ok(html.indexOf('class="sp-coverage"') < html.indexOf(section));
  assert.ok(html.indexOf(section) < html.indexOf('<section id="mock-tests"'));
  assert.equal(section.match(/<h2\b/g).length, 1);
  assert.equal(section.match(/<h3\b/g).length, 4);
  const cards = [...section.matchAll(/<article\b[^>]*>([\s\S]*?)<\/article>/g)].map(m => m[1]);
  assert.deepEqual(cards.map(card => card.match(/<h3><a href="([^"]+)"/)[1]), [
    '/smart_notes/smart_notes_home', '/mock_test/full_mock_test_homepage', '/pyqs/pyq', '/iiser-iat-college-predictor',
  ]);
  for (const card of cards) assert.equal(card.match(/<li>/g).length, 3);
  assert.match(section, /href="#mock-tests">Explore the complete platform/);
  const [full, quick] = [...html.match(/<dl class="sp-coverage"[\s\S]*?<\/dl>/)[0].matchAll(/<dd>(\d+)<\/dd>/g)].map(match => Number(match[1]));
  assert.ok(cards[1].includes(full + ' full-length mock tests.'));
  assert.ok(cards[1].includes(quick + ' quick &amp; chapter tests.'));
  assert.ok(cards[1].includes('Free Full Mock 01.'));
  const papers = fs.readdirSync(path.join(root, 'src/data/pyqs')).filter(f => /^mock-\d{4}\.json$/.test(f));
  const count = papers.reduce((sum, f) => sum + JSON.parse(read('src/data/pyqs/' + f)).questions.length, 0);
  assert.ok(count > 0 && cards[2].includes(count + ' interactive PYQs.'));
});

test('Mock walkthrough uses local examples, consistent scoring and no exam state', () => {
  const tour = html.match(/<section id="mock-tests"[\s\S]*?<\/section>/)[0];
  assert.ok(html.indexOf(tour) < html.indexOf('<section id="dashboard"'));
  assert.match(tour, /Product demo[\s\S]*Sample data/);
  const facts = tour.match(/<dl class="tour-facts"[\s\S]*?<\/dl>/)[0];
  assert.deepEqual([...facts.matchAll(/<dd>(\d+)/g)].map(m => Number(m[1])), [45, 180, 60, 4]);
  const [right, wrong, skipped] = [...tour.matchAll(/<dt>(?:Correct|Incorrect|Unattempted)<\/dt><dd>(\d+)/g)]
    .map(m => Number(m[1]));
  const marks = right * 4 - wrong;
  assert.equal(right + wrong + skipped, 60);
  assert.ok(tour.includes('Total score<strong>' + marks + ' <small>/ 240'));
  assert.ok(tour.includes('Accuracy<strong>' + (right / (right + wrong) * 100).toFixed(1) + '%'));
  const subjects = [...tour.matchAll(/<dd>(\d+) \/ 60<\/dd>/g)].map(m => Number(m[1]));
  assert.equal(subjects.length, 4);
  assert.equal(subjects.reduce((total, n) => total + n, 0), marks);
  assert.doesNotMatch(tour, /<(iframe|video|audio)\b/);
  assert.doesNotMatch(read('assets/js/exam-demo.js'), /fetch\(|XMLHttpRequest|Storage|IAT_SESSION|\/api\//);
});

test('Target institutes showcase includes all 7 IISERs, differentiated IISc, verified images and CTAs', () => {
  const html = read('index.html');
  const start = html.indexOf('<section id="institutes"');
  const end = html.indexOf('</section>', start);
  assert.ok(start > -1 && end > start);
  const section = html.slice(start, end);
  assert.ok(section.includes('YOUR FUTURE IN SCIENCE'));
  assert.ok(section.includes('Dream beyond <em>the exam.</em>'));
  assert.doesNotMatch(section, /NISER/i);
  const institutes = [
    'IISER Pune',
    'IISER Kolkata',
    'IISER Mohali',
    'IISER Bhopal',
    'IISER Thiruvananthapuram',
    'IISER Tirupati',
    'IISER Berhampur',
    'IISc Bengaluru',
  ];
  for (const name of institutes) assert.ok(section.includes(name), name);
  assert.match(section, /class="institute-card institute-card--related"/);
  assert.match(section, /Related institute/);
  assert.match(section, /IAT &amp; JEE Adv\./);
  assert.doesNotMatch(section, /id="institutes-(prev|next|auto)"/);
  assert.ok(section.includes('id="institutes-stage"'));
  assert.match(section, /href="\/news\/iiser-seat-matrix-and-reservation-2027#campus-wise-matrix"[^>]*>Explore IISER campuses/);
  assert.doesNotMatch(section, /Try IISER College Predictor/);
  const imgs = [...section.matchAll(/<img\s+([^>]+)>/g)].map(m => m[1]);
  assert.equal(imgs.length, 8);
  for (const attrs of imgs) {
    assert.match(attrs, /width="560"/);
    assert.match(attrs, /height="700"/);
    assert.match(attrs, /assets\/images\/campuses\/[^"]+\.webp/);
  }
  assert.equal(imgs.filter(a => a.includes('loading="lazy"')).length, 4);
});

test('Community replaces the subject grid and preserves access to the subject guides and feedback', () => {
  assert.doesNotMatch(html, /Four ways to study the world/);
  assert.match(html, /<section id="institutes"[^]*?<\/section>\s*<section id="community"[^]*?<\/section>\s*<section id="pricing"/);
  const section = html.match(/<section id="community"[^]*?<\/section>/)[0];
  assert.match(section, /<h2 id="community-title">Different journeys\. <em>One scientific ambition\.<\/em><\/h2>/);
  assert.match(section, /href="\/contact-us#contact-form"/);
  assert.match(read('contact-us.html'), /<form id="contact-form"/);
  assert.match(section, /<img src="\/assets\/images\/community-book.svg" alt=""/);
  for (const id of ['physics-formulas', 'chemistry-formulas', 'mathematics-formulas', 'topicsList']) {
    assert.ok(section.includes('#' + id + '"'));
  }
  assert.match(section, /<template id="community-quote">/);
  assert.match(section, /<template id="community-achievement">/);
  const visible = section.replace(/<template[^]*?<\/template>/g, '');
  assert.doesNotMatch(visible, /<blockquote|All India Rank|registered learners|5,000|AggregateRating/i);
});

test('Guides, FAQ and closing links follow pricing', () => {
  const blocks = [...html.matchAll(/<section\b[^>]*>/g)].map(m => m[0]);
  const order = ['dashboard', 'institutes',
    'community', 'pricing', 'blog-announcements', 'faqs', 'final-title'];
  order.forEach((id, i) => assert.ok(blocks.slice(-order.length)[i].includes('"' + id + '"'), id));
  const guides = html.match(/<section id="blog-announcements"[^]*?<\/section>/)[0];
  const articles = [...guides.matchAll(/<a [^>]*href="(\/news\/[^"]+)"/g)].map(m => m[1]);
  assert.equal(new Set(articles).size, 6);
  for (const slug of articles) {
    assert.ok(read(slug + '.html').includes('rel="canonical" href="https://iisersmartprep.space' + slug + '"'), slug);
  }
  assert.match(guides, /href="\/news-and-announcements"/);
  assert.match(guides, /2026 results and estimated 2027 cutoffs/);
  assert.equal((html.match(/<details class="faq-item"/g) || []).length, 12);
  assert.match(html, /<section class="final"[^]*?href="\/login\?mode=signup"/);
  const footer = html.match(/<footer\b[^]*?<\/footer>/)[0];
  assert.equal((footer.match(/<nav /g) || []).length, 4);
  for (const href of ['#pricing', '/terms', '/privacy', '/about', '/contact-us', '/pyqs/pyq',
    '/mock_test/full_mock_test_homepage', '/mock_test/quick_mock_homepage']) {
    assert.ok(footer.includes('href="' + href + '"'), href);
  }
});
