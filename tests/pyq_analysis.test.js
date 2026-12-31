const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { classify, aggregate, generate, percent, renderSubject } = require('../scripts/build_pyq_analysis');
const bank = require('../backend/data/pyqQuestions.json');
const map = require('../scripts/data/pyqAnalysisReview.json');
const page = fs.readFileSync(path.join(__dirname, '../frontend/pyqs/pyq.html'), 'utf8').replace(/\r\n/g, '\n');
const fragment = page.split('<!-- PYQ resources:')[1].split('<!-- End PYQ resources')[0];
const rows = classify(bank);
const data = aggregate(rows);

test('active archive, reviewed subset and remaining queue reconcile', () => {
  assert.deepEqual(data.years,[2017,2018,2019,2021,2022,2023,2024]);
  assert.equal(new Set(rows.map(r=>r.id)).size,420);
  assert.equal(data.total,420);
  assert.equal(data.classified,109);
  assert.equal(percent(data.classified,data.total),'26.0%');
  assert.deepEqual(['Verified','Proposed for review','Unclassified','Excluded'].map(s=>rows.filter(r=>r.status===s).length),[109,64,224,23]);
  assert.deepEqual(data.groups.map(g=>[g.total,g.classified,g.chapters.length]),[[105,42,18],[105,24,10],[105,16,6],[105,27,9]]);
  for (const year of data.years) {
    assert.equal(bank.filter(q=>q.year===year).length,60);
    for (const {name} of data.groups) assert.equal(bank.filter(q=>q.subject===name && q.year===year).length,15);
  }
});

test('each displayed cell agrees with the independent ID list, including ties and partial years', () => {
  for (const group of data.groups) {
    const markup = renderSubject(group);
    assert.ok(fragment.includes(markup));
    group.byYear.forEach((n,i)=>assert.equal(n+group.missing[i],15));
    const totals = data.years.map(()=>0);
    let previous = Infinity;
    for (const ch of group.chapters) {
      const approved = new Set(map.primary[ch.id].ids);
      const counts = data.years.map(y=>bank.filter(q=>q.year===y && approved.has(q.id)).length);
      assert.deepEqual(ch.counts,counts);
      counts.forEach((n,i)=>totals[i]+=n);
      assert.equal(ch.papers,counts.filter(n=>n>0).length);
      assert.equal(ch.count,approved.size);
      assert.ok(ch.count<=previous);
      previous=ch.count;
      const row = markup.split('\n').find(line=>line.includes('href="'+ch.notes+'"'));
      assert.ok(row.includes('--share:'+(100*ch.count/group.chapters[0].count).toFixed(1)+'%'));
      assert.ok(row.includes('<td>'+(100*ch.count/group.classified).toFixed(1)+'%</td><td>'+ch.papers+'</td>'));
      assert.deepEqual([...row.matchAll(/<td(?: class="heat-\d")?>(\d+)<\/td>/g)].slice(1).map(m=>+m[1]),counts);
    }
    assert.deepEqual(totals,group.byYear);
  }
  assert.deepEqual(data.groups[0].chapters.find(c=>c.id==='phy_current_elec').counts,[2,1,0,0,0,1,0]);
});

test('missing year labels show dashes, never manufactured zeros or percentages', () => {
  assert.equal(percent(0,0),'—');
  const missing = rows.map(r=>r.year===2017 ? {...r,primary:null}:r);
  const group = aggregate(missing).groups[0];
  assert.equal(group.missing[0],15);
  assert.equal((renderSubject(group).match(/<td>—<\/td>/g)||[]).length,group.chapters.length);
  const empty = aggregate(rows.map(r=>({...r,primary:null}))).groups[1];
  assert.equal(empty.classified,0);
  assert.doesNotMatch(renderSubject(empty),/NaN|Infinity/);
});

test('source validation rejects collisions, changes of subject, missing records and stale reviews', () => {
  for (const patch of [{year:2020},{correct:4},{id:bank[1].id},{question:bank[1].question.toUpperCase()},
    {subject:'Physics'},{options:['A','B','C','C']},{chapterTitle:'Wrong chapter'}]) {
    assert.throws(()=>classify([{...bank[0],...patch},...bank.slice(1)]));
  }
  assert.throws(()=>classify(bank.slice(0,-1)));
  const invalid = structuredClone(map);
  invalid.primary.phy_units.ids.push(invalid.primary.phy_current_elec.ids[0]);
  assert.throws(()=>classify(bank,invalid),/Multiple classifications/);
});

test('static output is deterministic, safe and in the existing canonical document', () => {
  assert.ok(generate()===page && generate()===page);
  assert.deepEqual(aggregate(classify([...bank].reverse())),data);
  assert.equal((page.match(/<h1\b/g)||[]).length,1);
  assert.deepEqual(page.match(/<link rel="canonical"[^>]+>/g),['<link rel="canonical" href="https://iisersmartprep.space/pyqs/pyq" />']);
  assert.equal((fragment.match(/<table>/g)||[]).length,4);
  assert.equal((fragment.match(/<caption>/g)||[]).length,4);
  const exposed = JSON.stringify(data) + fragment;
  assert.doesNotMatch(exposed,/iat-20\d\d-\d\d\d|"(question|correct|options|explanation|imagePrompt|candidate|ids)"|cloudinary|supabase|service.role|\/api\/|pyqQuestions/i);
  for (const q of bank) {
    for (const s of [q.question,q.explanation]) if(s.length>25) assert.ok(!exposed.includes(s),q.id);
  }
  const js = fs.readFileSync(path.join(__dirname,'../frontend/assets/js/pyq-analysis.js'),'utf8');
  assert.doesNotMatch(js,/fetch\(|XMLHttpRequest|sendBeacon|localStorage|sessionStorage|indexedDB|innerHTML|insertAdjacentHTML|eval\(|\/api\//);
});
