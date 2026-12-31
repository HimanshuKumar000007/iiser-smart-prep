// node --test tests/pyq_interactive_experience.test.js
const { test } = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const fs = require('node:fs');

const read = f => fs.readFileSync(path.join(__dirname, '../', f), 'utf8');
const html = read('frontend/pyqs/pyq.html');
const script = read('frontend/assets/js/pyq-practice.js');
const practice = html.slice(html.indexOf('<section id="interactive-practice"'), html.indexOf('<!-- PYQ resources:'));
const bank = require('../backend/data/pyqQuestions.json');
const reviews = require('../scripts/data/pyqReviewedMappings.json');
const catalogue = require('../frontend/src/components/dashboard/paperCatalogue.json');
const notes = read('frontend/smart_notes/smart_notes_home.html');
const quick = read('frontend/mock_test/quick_mock_homepage.html');
const samples = [
  ['physics', 'Physics', 'D', 'phy_current_elec'],
  ['chemistry', 'Chemistry', 'A', 'chem_basic_concepts'],
  ['math', 'Mathematics', 'B', 'math_seq_series'],
  ['biology', 'Biology', 'C', 'bio_genetics'],
];

function article(id) {
  const start = practice.indexOf('id="' + id + '"');
  assert.notEqual(start, -1, id);
  return practice.slice(start, practice.indexOf('</article>', start));
}

function noteFor(id) {
  const row = notes.split('data-chapter-id="' + id + '"')[1];
  return row?.match(/class="sn-row-title" href="([^"]+)"/)?.[1];
}

test('two independent subject pickers with static readable material between library and comparison', () => {
  assert.ok(html.indexOf('id="iat-2017"') < html.indexOf('id="interactive-practice"'));
  assert.ok(practice.indexOf('id="subject-explorer"') > practice.indexOf('id="sample-biology"'));
  assert.equal((practice.match(/role="tablist"/g) || []).length, 2);
  assert.equal((practice.match(/<h2 /g) || []).length, 2);
  for (const prefix of ['sample', 'topics']) {
    const subjects = [...practice.matchAll(new RegExp('aria-controls="' + prefix + '-(\\w+)"', 'g'))];
    assert.deepEqual(subjects.map(m => m[1]), samples.map(s => s[0]));
    for (const [, key] of subjects) assert.match(article(prefix + '-' + key), /<h3>/);
  }
  assert.doesNotMatch(html, /demoBlurOverlay|option-btn|solution-teaser-box|sample-blur/);
});

test('only the four public examples, one answer each and specific feedback for every choice', () => {
  assert.equal((practice.match(/data-sample="/g) || []).length, samples.length);
  for (const [key, subject, correct, chapter] of samples) {
    const body = article('sample-' + key);
    assert.ok(body.includes('data-sample="' + key + '" data-answer="' + correct + '"'));
    assert.match(body, /<fieldset>\s*<legend>[^<]/);
    assert.match(body, /IAT-style practice question/);
    assert.doesNotMatch(body, /\b20\d\d\b|official (?:IAT|PYQ)/i);
    const options = [...body.matchAll(/type="radio" name="answer-(\w+)" value="([A-D])" data-feedback="([^"]+)"/g)];
    assert.deepEqual(options.map(m => m[2]), ['A', 'B', 'C', 'D']);
    assert.ok(options.every(m => m[1] === key && m[3].length > 25));
    assert.equal(new Set(options.map(m => m[3])).size, 4);
    assert.equal(options.filter(m => m[2] === correct).length, 1);
    assert.match(body, /role="status" aria-atomic="true"/);
    assert.match(body, /<details class="sample-solution">\s*<summary>Worked solution/);
    assert.ok(body.includes('Answer ' + correct + ' '));
    assert.ok((body.match(/<li>/g) || []).length >= 3);
    assert.match(body, /Common mistake/);
    assert.ok(body.includes('href="' + noteFor(chapter) + '"'), subject);
  }
});

test('worked examples agree with independent calculations and scientific notation', () => {
  // Length multiplied by two, area divided by two.
  assert.equal(2 / (1 / 2), 4);
  assert.match(article('sample-physics'), /Answer D .*?4<var>R<\/var>/);
  assert.equal(Math.min(0.20, 0.30 / 2), 0.15);
  assert.match(article('sample-chemistry'), /CaCO<sub>3<\/sub> \+ 2HCl → CaCl<sub>2<\/sub> \+ H<sub>2<\/sub>O \+ CO<sub>2<\/sub>/);
  assert.match(article('sample-chemistry'), /Answer A .*?0.15 mol/);
  for (let n = 1, a = 3; n <= 15; n++, a = 2 * a + 1) assert.equal(a, 4 * 2 ** (n - 1) - 1);
  assert.match(article('sample-math'), /Answer B .*?4 × 2<sup>n−1<\/sup> − 1/);
  const tall = ['TT', 'Tt', 'tT', 'tt'].filter(pair => pair.includes('T'));
  assert.equal(tall.filter(pair => pair.includes('t')).length / tall.length, 2 / 3);
  assert.match(article('sample-biology'), /Answer C .*?<mfrac><mn>2<\/mn><mn>3<\/mn><\/mfrac>.*?<span>2\/3<\/span>/);
  assert.doesNotMatch(practice, /\\(?:frac|sqrt|begin)|\$\$/);
});

test('every published chapter agrees with the bank, dashboard, reviewed mappings and Smart Notes', () => {
  const published = [...practice.matchAll(/data-chapter="([^"]+)"/g)].map(m => m[1]);
  assert.equal(published.length, new Set(published).size);
  const valid = catalogue.chapters.filter(c => {
    const group = bank.filter(q => q.chapterId === c.id);
    return group.length === c.count && group.every(q => reviews[q.id].reviewStatus === 'VERIFIED' &&
      reviews[q.id].chapterId === c.id && q.chapterTitle === c.title && q.subject === c.subject) && noteFor(c.id);
  });
  assert.deepEqual(published.sort(), valid.map(c => c.id).sort());
  for (const [key, subject] of samples) {
    const body = article('topics-' + key);
    const total = bank.filter(q => q.subject === subject).length;
    assert.ok(body.includes(total + ' questions across ' + catalogue.years.length + ' papers'));
    assert.match(body, /require Pro Pass/);
    assert.ok(quick.includes('data-filter="' + key + '"'));
    assert.ok(body.includes('?filter=' + key + '#library-workspace'));
    for (const c of valid.filter(c => c.subject === subject)) {
      const row = body.split('data-chapter="' + c.id + '"')[1].split('</li>')[0];
      const years = [...new Set(bank.filter(q => q.chapterId === c.id).map(q => q.year))].sort((a, b) => b - a);
      assert.ok(row.includes(c.title.replaceAll('&', '&amp;')), c.id);
      assert.ok(row.includes(c.count + ' question' + (c.count === 1 ? '' : 's') + ' · ' + years.join(', ')), c.id);
      assert.ok(row.includes('href="' + noteFor(c.id) + '"'), c.id);
    }
  }
});

test('no bank, external loader, real attempt submission, persistent state or HTML injection', () => {
  assert.doesNotMatch(practice + script, /pyqQuestions|iat-20\d\d-\d{3}|supabase|\/api\/|<form|<script|on(?:click|change)=/i);
  assert.doesNotMatch(script, /fetch\(|XMLHttpRequest|sendBeacon|localStorage|sessionStorage|indexedDB|\.innerHTML|insertAdjacentHTML|eval\(/);
  assert.equal((practice.match(/data-practise href="#iat-2017"/g) || []).length, 1);
  assert.match(practice, /href="#paper-library"/);
});
