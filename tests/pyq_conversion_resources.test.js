// node --test tests/pyq_conversion_resources.test.js
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const read = file => fs.readFileSync(path.join(__dirname,'..',file),'utf8').replace(/\r\n/g,'\n');
const html = read('frontend/pyqs/pyq.html');
const home = read('frontend/index.html');
const shell = read('frontend/assets/js/pyq-library.js');
const prep = html.slice(html.indexOf('<section id="preparation-strategy"'),html.indexOf('</main>'));
const footer = page => page.match(/<footer class="sp-footer">[\s\S]*?<\/footer>/)[0].replaceAll('\r\n','\n');
const hrefs = block => [...block.matchAll(/<a\b[^>]*href="([^"]+)"/g)].map(m=>m[1].replaceAll('&amp;', '&'));
const between = (s,start,end) => s.slice(s.indexOf(start),s.indexOf(end,s.indexOf(start)));
const component = name => read('frontend/src/components/dashboard/'+name+'.tsx');

test('one library and one ordered preparation flow after the historical analysis', () => {
  const ids = ['paper-library','interactive-practice','subject-explorer','sample-paper','historical-analysis',
    'revision-ideas','preparation-strategy','product-experience','related-resources','faqs','start-practice'];
  const positions=ids.map(id=>html.indexOf('id="'+id+'"'));
  assert.ok(positions.every((p,i)=>p>0 && (!i || p>positions[i-1])));
  assert.equal((html.match(/<h1\b/g)||[]).length,1);
  assert.deepEqual(html.match(/<link rel="canonical"[^>]*>/g),['<link rel="canonical" href="https://iisersmartprep.space/pyqs/pyq" />']);
  assert.doesNotMatch(html,/pyq-download|noindex|pyq-comparison|compare-title|FAQPage/i);
  assert.deepEqual([...html.matchAll(/<li class="paper-row" id="iat-(\d+)"/g)].map(m=>+m[1]),[2024,2023,2022,2021,2019,2018,2017]);
  assert.equal((html.match(/class="study-options"/g)||[]).length,4);
  assert.equal((html.match(/class="mini-item"/g)||[]).length,12);
  assert.equal((html.match(/class="history-panel /g)||[]).length,4);
  assert.equal((prep.match(/class="prep-step"/g)||[]).length,5);
  for (let n=1;n<=5;n++) {
    assert.ok(prep.includes('id="step-heading-'+n+'"><span class="step-number">0'+n+'</span>'));
    assert.ok(prep.includes('id="step-panel-'+n+'" role="region" aria-labelledby="step-heading-'+n+'"'));
  }
  assert.match(prep,/href="#paper-library">Explore previous year papers/);
  assert.match(prep,/href="\/news\/iiser-iat-pyq"/);
  assert.match(prep,/4 − 4 = 0 m/);
  assert.match(prep,/4 \+ 4 = 8 m/);
  assert.equal(2*4/2 + 2*(-4)/2,0);
  assert.equal(2*4/2 + 2*4/2,8);
});

test('preview links resolve to matching chapters, formulas and supported drill searches', () => {
  const preview = between(prep,'id="product-experience"','id="related-resources"');
  assert.match(preview,/Interactive product preview · Sample data/);
  assert.equal((preview.match(/role="tab"/g)||[]).length,3);
  for (const id of ['mistake','solution','revision']) assert.ok(preview.includes('aria-controls="review-'+id+'"') && preview.includes('<article id="review-'+id+'">'));
  assert.match(preview,/N<sub>2<\/sub>\(g\) \+ 3H<sub>2<\/sub>\(g\) ⇌ 2NH<sub>3<\/sub>\(g\)/);
  assert.match(preview,/fewer moles of gas/);
  const notes = read('frontend/smart_notes/smart_notes_home.html');
  const quick = read('frontend/mock_test/quick_mock_homepage.html');
  assert.match(quick,/params\.get\('q'\)/);
  for (const [key,subject,topic] of [['phy_motion_straight','physics','motion in a straight line'],['chem_eq','chemistry','equilibrium']]) {
    const link=notes.split('data-chapter-id="'+key+'"')[1].match(/class="sn-row-title" href="([^"]+)"/)[1];
    assert.ok(hrefs(prep).includes(link));
    const urls=hrefs(prep).map(href=>new URL(href,'https://iisersmartprep.space'));
    assert.ok(urls.some(u=>u.pathname==='/mock_test/quick_mock_homepage' && u.searchParams.get('filter')===subject &&
      u.searchParams.get('q')===topic && u.hash==='#library-workspace'));
  }
  const resources=between(prep,'id="related-resources"','id="faqs"');
  assert.equal((resources.match(/class="product product-/g)||[]).length,4);
  assert.deepEqual(hrefs(resources).slice(0,4),['/news/iiser-iat-mock-test','/smart_notes/smart_notes_home',
    '/news/iat-syllabus-2026-checklist','/news/iiser-iat-formula-sheet']);
  assert.ok(hrefs(resources).includes('/ai_tutor'));
});

test('assessment copy follows the application and existing starter access', () => {
  const {isFreePaperRequest} = require('../backend/services/starterAccess');
  const access = year => isFreePaperRequest({exam:'IAT',yearRange:[year],subject:'All'});
  assert.ok(access(2017));
  for(const year of [2018,2019,2021,2022,2023,2024]) assert.equal(access(year),false);
  assert.equal(isFreePaperRequest({exam:'IAT',yearRange:[2017],chapterId:'phy_units'}),false);
  assert.match(component('PYQResults'),/By subject[\s\S]+Accuracy[\s\S]+Review solutions[\s\S]+Missed in this set/);
  assert.match(component('MockHistory'),/Full-length attempts[\s\S]+negative marking/);
  assert.match(component('QuickMockResults'),/Practice only[\s\S]+test history, accuracy, or mastery/);
  assert.match(prep,/saved full mock/);
  assert.match(prep,/Quick Mocks are practice only/);
  assert.match(prep,/id="review-start" href="\/login\?mode=signup" data-cta-dest="\/dashboard-react\/"/);
  assert.match(prep,/id="start-paper" class="sp-button" data-practise data-cta-dest="\/dashboard-react\/\?returnTo=pyqs" href="#iat-2017"/);
  assert.match(prep,/href="#paper-library">Explore all papers/);
  assert.equal((html.match(/id="authSheet"/g)||[]).length,1);
  assert.doesNotMatch(prep + shell,/\/api\/|XMLHttpRequest|fetch\(|sendBeacon|supabase|razorpay|pyqQuestions|iat-\d{4}-\d{3}|dashboard-react\/assets|IAT_PLAN|gtag\(|dataLayer|\.innerHTML|₹/i);
  assert.doesNotMatch(shell.slice(shell.indexOf('const reviewStart')), /localStorage|sessionStorage|location\.(assign|replace)|setInterval|setTimeout/);
});

test('11 native FAQs retain complete answers and source links without script', () => {
  const items = [...prep.matchAll(/<details class="faq-item">\s*<summary class="faq-question">([^<]+)<\/summary>\s*<p>([\s\S]+?)<\/p>\s*<\/details>/g)];
  assert.equal(items.length,11);
  assert.equal(new Set(items.map(m=>m[1])).size,11);
  for (const m of items) assert.ok(m[2].trim().split(/\s+/).length>=20);
  assert.match(prep,/complete 2017 paper[\s\S]*free SmartPrep account[\s\S]*Pro Pass/);
  assert.ok(prep.includes('2017, 2018, 2019, 2021, 2022, 2023 and 2024'));
  assert.match(prep,/no PDF download for the individual archive papers/);
  assert.match(prep,/don’t update your results, accuracy or mastery/);
  assert.deepEqual(hrefs(prep).filter(x=>x.startsWith('https:')),['https://iiseradmission.in/iat',
    'https://www.iiseradmission.in/notices','https://www.iiseradmission.in/eligibility']);
});

test('exact homepage footer with cross-page URLs and local back-to-top link', () => {
  const expected = footer(home).replace('href="#top"','href="/"').replace(/href="#(pricing|mock-tests|faqs)"/g,'href="/#$1"');
  assert.equal(footer(html),expected);
  assert.equal(hrefs(footer(html)).at(-1),'#top');
  for(const part of ['pricing','mock-tests','faqs']) assert.ok(home.includes('id="'+part+'"'));
  assert.doesNotMatch(read('frontend/assets/css/pyq-library.css'),/foot-links|pyq-grid|pyq-comparison/);
  assert.equal(read('frontend/pyqs/pyq.html'),require('../scripts/build_pyq_analysis').generate());
});
