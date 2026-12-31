// node scripts/build_pyq_analysis.js [--check]
// Only the marked region is generated. Never serialize the input records into the frontend.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const catalogue = require('../frontend/src/components/dashboard/paperCatalogue.json');
const registry = require('./data/pyqReviewedMappings.json');
const review = require('./data/pyqAnalysisReview.json');
const bank = require('../backend/data/pyqQuestions.json');
const sample = require('./data/pyqMiniPaper.json');
const subjects = ['Physics', 'Chemistry', 'Mathematics', 'Biology'];
const years = catalogue.years.map(p => p.year).sort((a,b) => a-b);
assert.deepEqual(years, [2017,2018,2019,2021,2022,2023,2024], 'Review year labels and scope before adding papers');
const root = path.join(__dirname, '../frontend');
const notes = fs.readFileSync(path.join(root, 'smart_notes/smart_notes_home.html'), 'utf8');
const page = path.join(root, 'pyqs/pyq.html');
const percent = (n, d) => d ? (100*n/d).toFixed(1) + '%' : '—';
const sum = numbers => numbers.reduce((a,b) => a+b, 0);
const esc = value => value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const arrow = '<svg aria-hidden="true"><use href="#sp-arrow"/></svg>';
const chevron = '<svg aria-hidden="true"><use href="#sp-chevron"/></svg>';
const brand = '<div class="sp-brand"><svg aria-hidden="true"><use href="#sp-mark"/></svg><span>IISER <b>SmartPrep</b></span></div>';

function classify(records, map = review) {
  const ids = new Set(), texts = new Set(), primary = new Map();
  for (const [id, chapter] of Object.entries(map.primary)) {
    const c = catalogue.chapters.find(c => c.id === id);
    assert(c && c.title === chapter.title && chapter.ids.length, 'Unknown or empty chapter ' + id);
    assert.equal(records.filter(q => q.chapterId === id).length, c.count, 'Catalogue mismatch ' + id);
    const href = notes.split('data-chapter-id="' + id + '"')[1]?.match(/class="sn-row-title" href="([^"]+)"/)?.[1];
    assert.equal(chapter.notes, href, 'Mismatched Smart Notes link ' + id);
    assert(/^\/smart_notes\/subjects\/short-notes\/[a-zA-Z0-9/_,&;-]+$/.test(href) && fs.existsSync(path.join(root, href.replaceAll('&amp;', '&') + '.html')), href);
    for (const key of chapter.ids) {
      assert(!primary.has(key) && !Object.hasOwn(map.excluded,key), 'Multiple classifications ' + key);
      primary.set(key, c);
    }
  }
  const result = records.map(q => {
    const id = q?.id;
    assert(q && q.exam === 'IAT' && years.includes(q.year) && new RegExp('^iat-' + q.year + '-\\d{3}$').test(id), 'Unknown record ' + id);
    assert(subjects.includes(q.subject) && q.subject.toLowerCase() === q.subjectId, 'Subject ' + id);
    const content = [q.question, q.explanation, ...q.options];
    assert(q.options.length === 4 && content.every(s => typeof s === 'string' && s.trim()) &&
      new Set(q.options.map(s=>s.trim())).size === 4 && Number.isInteger(q.correct) && q.correct >= 0 && q.correct < 4, 'Invalid item ' + id);
    const text = q.question.normalize('NFKC').replace(/\s+/g,' ').trim().toLowerCase();
    assert(!ids.has(id) && !texts.has(text), 'Duplicate or repeated stem needs review ' + id);
    ids.add(id);
    texts.add(text);
    const r = registry[id];
    assert(['VERIFIED','MANUAL_REVIEW'].includes(r?.reviewStatus), 'Unknown review status ' + id);
    const c = primary.get(id);
    if (c) {
      assert(r.reviewStatus === 'VERIFIED' && r.chapterId === c.id &&
        q.chapterId === c.id && q.chapterTitle === c.title && q.subject === c.subject, 'Stale classification ' + id);
    }
    const reason = map.excluded[id];
    const status = c ? 'Verified' : reason ? 'Excluded' : q.chapterId ? 'Proposed for review' : 'Unclassified';
    return {id, status, reason: reason || (c ? 'Primary match' : q.chapterId ? 'Needs chapter review' : 'No primary label'),
      subject:q.subject, year:q.year, primary:c?.id ?? null, candidate:q.chapterId};
  });
  for (const key of [...primary.keys(),...Object.keys(map.excluded)]) assert(ids.has(key), 'Missing ' + key);
  for (const p of catalogue.years) {
    const rows = result.filter(r => r.year === p.year);
    assert.equal(rows.length, p.count, 'Incomplete paper ' + p.year);
    for (const name of subjects) assert.equal(rows.filter(r => r.subject === name).length, 15, 'Unbalanced ' + p.year);
  }
  return result;
}

// Only counts, approved chapter names, local notes paths and fixed metadata cross this boundary.
function aggregate(rows, map = review) {
  const groups = subjects.map(name => {
    const subset = rows.filter(r => r.subject === name);
    const chapters = [];
    for (const [id, {title, notes}] of Object.entries(map.primary)) {
      const matches = subset.filter(r => r.primary === id);
      if (!matches.length) continue;
      const counts = years.map(y => matches.filter(r => r.year === y).length);
      chapters.push({id,title,notes,counts,count:sum(counts),papers:counts.filter(Boolean).length});
    }
    chapters.sort((a,b) => b.count-a.count || (a.title < b.title ? -1 : a.title > b.title ? 1 : 0));
    const byYear = years.map(y => subset.filter(r => r.year === y && r.primary).length);
    const missing = years.map((y,i) => subset.filter(r => r.year === y).length - byYear[i]);
    const classified = sum(byYear);
    assert.equal(classified, sum(chapters.map(c => c.count)));
    return {name,total:subset.length,classified,byYear,missing,chapters};
  });
  return {version:1, reviewedOn:map.reviewedOn, years, total:rows.length,
    classified:sum(groups.map(s => s.classified)), groups};
}

function renderSubject(group) {
  const {name, total, classified, chapters, byYear, missing} = group;
  const key = name.toLowerCase();
  const scale = chapters[0]?.count || 1;
  const columns = years.map(y => `<th scope="col">${y}</th>`).join('');
  const cells = values => values.map(n => `<td>${n}</td>`).join('');
  const rows = chapters.map(c => {
    const label = esc(c.title);
    const heat = c.counts.map((n,i) => !byYear[i] ? '<td>—</td>' :
      n ? `<td class="heat-${Math.min(3,n)}">${n}</td>` : '<td>0</td>').join('');
    return `              <tr><th scope="row">${label}</th><td><span class="frequency" style="--share:${percent(c.count,scale)}">${c.count}</span></td><td>${percent(c.count,classified)}</td><td>${c.papers}</td>${heat}<td><a href="${c.notes}" aria-label="Revise ${label}">Revise ${arrow}</a></td></tr>`;
  }).join('\n');
  return `          <article id="history-${key}" class="history-panel ${name === 'Mathematics' ? 'maths' : key}">
            <h3>${name} chapter distribution</h3>
            <p><strong>${classified} of ${total} questions</strong> classified (${percent(classified,total)}) across ${chapters.length} chapters in ${years.length} papers. Shares use only the ${classified} classified questions.</p>
            <div class="history-scroll" role="region" aria-label="${name} frequencies and years" tabindex="0">
            <table>
              <caption>${name} · Questions by primary chapter and year</caption>
              <thead><tr><th scope="col">Chapter</th><th scope="col">Questions</th><th scope="col">Share</th><th scope="col">Papers</th>${columns}<th scope="col">Notes</th></tr></thead>
              <tbody>
${rows}
              </tbody>
              <tfoot><tr><th scope="row">Classified</th><td>${classified}</td><td colspan="2"></td>${cells(byYear)}<td></td></tr>
              <tr><th scope="row">Unclassified</th><td>${total-classified}</td><td colspan="2"></td>${cells(missing)}<td></td></tr></tfoot>
            </table>
            </div>
            <button class="text-link expand-history" type="button" hidden>Show all ${chapters.length} chapters ${chevron}</button>
          </article>`;
}

const tips = [
  ['phy_current_elec','Redraw a resistor network by marking points at the same potential. Which resistors really share both endpoints?'],
  ['chem_bonding','Sketch the electron pairs around a central atom. Remove the lone pairs from your sketch to see the molecular shape.'],
  ['math_seq_series','Write three consecutive terms as a − d, a and a + d. Use their sum to find the middle term before solving for d.'],
  ['bio_plant_physio','Sketch how photosynthesis changes as light increases. Mark where more light stops helping and name another limiting factor.']
];

function historyHTML(data) {
  const {groups,total,classified,reviewedOn} = data;
  const tabs = groups.map(({name}) => {
    const key = name.toLowerCase(), icon = name === 'Mathematics' ? 'maths' : key;
    return `            <button type="button" role="tab" id="history-tab-${key}" class="${icon}" aria-controls="history-${key}"><svg class="subject-icon" aria-hidden="true"><use href="#pyq-${icon}"/></svg>${name}</button>`;
  }).join('\n');
  const insights = tips.map(([id,tip],i) => {
    const c = groups[i].chapters.find(c => c.id === id);
    if (!c) return '';
    const icon = ['physics','chemistry','maths','biology'][i];
    return `            <li class="${icon}"><svg aria-hidden="true" class="subject-icon"><use href="#pyq-${icon}"/></svg><div>
              <h3>${esc(c.title)}</h3><span>${c.count} classified questions across ${c.papers} of ${years.length} papers</span>
              <p>${tip}</p><a href="${c.notes}" class="text-link" aria-label="Revise ${esc(c.title)} in Smart Notes">Revise in Smart Notes ${arrow}</a>
            </div></li>`;
  }).join('\n');
  const date = new Date(reviewedOn+'T00:00:00Z').toLocaleDateString('en-GB',{dateStyle:'long',timeZone:'UTC'});
  return `      <section class="pyq-study" id="historical-analysis" aria-labelledby="history-title">
        <div class="sp-wrap">
          <div class="study-heading">
            <p class="paper-kicker">From our past-paper archive</p>
            <h2 id="history-title">What previous IAT papers <em>reveal.</em></h2>
            <p>Explore ${total} questions across ${years.length} papers from 2017–2019 and 2021–2024.<br>Only ${classified} questions (${percent(classified,total)}) have a primary chapter we can use here.</p>
          </div>
          <div id="chapter-explorer" class="study-surface" data-study-tabs>
            <div class="study-tabs" role="tablist" aria-label="Historical analysis by subject" hidden>
${tabs}
            </div>
${groups.map(renderSubject).join('\n')}
            <div class="history-guide">
              <p><strong>Reading the table</strong> · 0 means no match among classified questions. A dash means no labels for that subject and year. Each year has 15 questions per subject.</p>
              <p>Coverage varies by year. These counts are lower bounds and cannot predict future chapter weightage. The archive has no 2020, 2025 or 2026 paper.</p>
            </div>
          </div>
        </div>
      </section>

      <section class="pyq-study" id="revision-ideas" aria-labelledby="ideas-title">
        <div class="sp-wrap">
          <div class="study-heading"><h2 id="ideas-title">Find the chapters <em>worth revisiting.</em></h2></div>
          <ul class="revision-list">
${insights}
          </ul>
          <details id="analysis-method" class="paper-disclosure">
            <summary>About this analysis ${chevron}</summary>
            <div>
              <p>SmartPrep checked its archive on <time datetime="${reviewedOn}">${date}</time>. Our ${years.length} papers (${years.join(', ')}) contain ${total} distinct records, with 15 each in Physics, Chemistry, Mathematics and Biology per paper. We exclude mocks and the mini paper.</p>
              <p>We count one primary chapter per question. The archive label, review register and chapter catalogue must agree, with a matching Smart Notes chapter. We set aside ambiguous or conflicting topics, including questions that span several chapters without a clear primary one. This stricter check leaves ${classified} classified and ${total-classified} unclassified here. The practice directory above uses broader catalogue labels.</p>
              <p>Coverage divides classified questions by all questions in the selection. Share divides a chapter’s count by the classified subject total. Bars start at zero and end at the largest count in that subject. The Papers column counts distinct years with a match. Rounding can affect percentage totals.</p>
              <p>These independent archive counts do not certify the original questions or keys. Historical frequency can guide revision, but cannot predict a future paper. SmartPrep is independent of the IISERs and the Joint Admissions Committee. See <a href="https://iiseradmission.in/iat">IISER Admissions for official exam information</a> or <a href="#paper-library">browse the available papers</a>.</p>
            </div>
          </details>
        </div>
      </section>`;
}

function renderPaper(items) {
  assert.equal(items.length,12);
  const questions = items.map(({question,options,answer,solution},i) => {
    assert(question && solution && options.length === 4 && options.every(o=>o.trim()) &&
      new Set(options).size === 4 && options.includes(answer), 'Ambiguous question ' + (i+1));
    const letter = 'ABCD'[options.indexOf(answer)];
    return {
      key:`<span>${i+1} <b>${letter}</b></span>`,
      problem:`              <li class="mini-item"><p><b>${i+1}.</b> ${esc(question)}</p><ol type="A">${options.map(o=>'<li>'+esc(o)+'</li>').join('')}</ol></li>`,
      solution:`              <li><b>${i+1}. ${letter} · ${esc(answer)}</b> ${esc(solution)}</li>`
    };
  });
  function documentPages(answers) {
    return [0,1].map(page => {
      const heading = answers ? 'Answer key &amp; worked solutions' : 'IISER IAT 2027 Sample Paper';
      const instructions = answers ? 'Score 4 marks for each correct answer, subtract 1 for each error and leave blanks at 0.' :
        'Choose one option per question. Correct +4 · Incorrect −1 · Unattempted 0';
      const key = answers && page === 0 ? `<div class="mini-key">${questions.map(q=>q.key).join('')}</div>` : '';
      const sections = [page*2,page*2+1].map(i => `            <h4>${subjects[i]}</h4>
            <ol class="mini-set" start="${3*i+1}">
${questions.slice(i*3,i*3+3).map(q=>answers?q.solution:q.problem).join('\n')}
            </ol>`).join('\n');
      return `          <article class="mini-page">
            <div class="mini-top">${brand}<span>${answers?'IAT 2027 · Mini paper':'Mini practice paper'} · ${page+1} / 2</span></div>
            <h3>${heading}</h3>
            <p>12 questions · 36 minutes suggested · 48 marks</p>
            <p>${instructions}</p>${key}
${sections}
            <p class="mini-credit">iisersmartprep.space/pyqs/pyq · Independent SmartPrep practice material. No official IISER affiliation.</p>
          </article>`;
    }).join('\n');
  }
  const printIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9V3h12v6M6 17H3V9h18v8h-3M6 14h12v7H6zM17 11.5h1"/></svg>';
  return `      <section class="pyq-study" id="sample-paper" aria-labelledby="mini-title">
        <div class="sp-wrap">
          <div class="mini-layout">
            <div class="mini-intro">
              <div class="study-heading">
                <p class="paper-kicker">Free practice resource</p>
                <h2 id="mini-title">Practise with a sample paper, <em>at your own pace.</em></h2>
                <p>Try three questions each in Physics, Chemistry, Mathematics and Biology. Use the worked solutions to check your reasoning.</p>
              </div>
              <h3>IISER IAT 2027 Sample Paper</h3>
              <p>Independent SmartPrep mini paper · No sign-in required</p>
              <ul><li>12 questions</li><li>36 minutes suggested</li><li>48 marks</li></ul>
              <div class="mini-actions" hidden>
                <button type="button" data-print="questions" class="sp-button">${printIcon} Print / Save as PDF</button>
                <button type="button" class="text-link" data-open-paper="answers">View answer key ${arrow}</button>
              </div>
              <p class="mini-caption">The question paper prints separately from the answers.</p>
            </div>
            <div class="mini-preview" hidden>
              <div class="mini-top">${brand}<span>IAT 2027 · Mini paper</span></div>
              <div aria-live="polite" aria-atomic="true" id="mini-example"></div>
              <div class="mini-nav">
                <button type="button" class="text-link" data-open-paper="questions">Open full paper ${arrow}</button>
                <div>
                  <button type="button" aria-label="Previous question" data-step="-1">${chevron}</button>
                  <span id="mini-position"></span>
                  <button type="button" aria-label="Next question" data-step="1">${chevron}</button>
                </div>
              </div>
            </div>
          </div>
          <details class="paper-disclosure" id="mini-questions">
            <summary>Read all 12 questions ${chevron}</summary>
            <div class="mini-pages">
${documentPages(false)}
            </div>
            <button type="button" class="sp-button" data-print="questions" hidden>${printIcon} Print / Save as PDF</button>
          </details>
          <details class="paper-disclosure" id="mini-answers">
            <summary>View answer key and worked solutions ${chevron}</summary>
            <button type="button" class="sp-button" data-print="answers" hidden>${printIcon} Print answers / Save as PDF</button>
            <div class="mini-pages">
${documentPages(true)}
            </div>
          </details>
        </div>
      </section>`;
}

function generate() {
  const data = aggregate(classify(bank));
  const html = fs.readFileSync(page, 'utf8').replace(/\r\n/g, '\n');
  const start = '<!-- PYQ resources: generated by scripts/build_pyq_analysis.js -->';
  const end = '<!-- End PYQ resources -->';
  const parts = html.split(start);
  assert.equal(parts.length,2);
  const rest = parts[1].split(end);
  assert.equal(rest.length,2);
  return parts[0] + start + '\n' + renderPaper(sample) + '\n\n' + historyHTML(data) + '\n      ' + end + rest[1];
}

if (require.main === module) {
  const output = generate();
  if (process.argv.includes('--check')) assert(output === fs.readFileSync(page,'utf8').replace(/\r\n/g, '\n'), 'Regenerate PYQ HTML');
  else fs.writeFileSync(page, output);
}
module.exports = { classify, aggregate, generate, percent, renderPaper, renderSubject };
