const test = require('node:test');
const assert = require('node:assert/strict');
const { isFreeQuick, isFreeLesson, isFreePaperRequest, isFreePaperSubmission } = require('../backend/services/starterAccess');
const catalogue = require('../backend/data/quickMockCatalog.json');
const sets = require('../backend/data/quickMockQuestions.json');
const papers = require('../backend/data/pyqQuestions.json');

test('only the first published quick mock is free for each chapter', () => {
  const available = Object.values(catalogue).flat().filter(ch => ch.mocks.some(m => m.status === 'AVAILABLE'));
  assert.ok(available.length >= 70);
  for (const ch of available) {
    const free = ch.mocks.filter(m => isFreeQuick(m.id));
    assert.deepEqual(free.map(m => m.variant), [1], ch.chapterId);
    assert.equal(sets[free[0].id].length, 16);
  }
  for (const id of Object.keys(sets)) assert.equal(isFreeQuick(id), id.endsWith('_01'), id);
  for (const id of ['qm_phy_units_02','qm_phy_units_01_other','qm_unknown_01', null, ['qm_phy_units_01']]) {
    assert.equal(isFreeQuick(id), false);
  }
});

test('starter chapter IDs match the first lesson in each subject', () => {
  const ids = { Physics: 'phy_units', Chemistry: 'chem_basic_concepts', Mathematics: 'math_sets', Biology: 'bio_diversity' };
  for (const [subject, id] of Object.entries(ids)) {
    assert.ok(isFreeLesson(id, subject));
    assert.ok(isFreeLesson(id));
    assert.equal(isFreeLesson(id, 'Other'), false);
  }
  for (const id of ['phy_motion_straight','chem_eq','bio_cell','math_vec',null,['phy_units']]) {
    assert.equal(isFreeLesson(id), false);
  }
});

test('2017 is the only free interactive IAT paper, including short and timed attempts', () => {
  for (const year of new Set(papers.map(q => q.year))) {
    assert.equal(isFreePaperRequest({ yearRange: [year], exam: 'IAT' }), year === 2017);
  }
  for (const yearRange of ['modern','classic','all',[],[2017,2024],undefined]) {
    assert.equal(isFreePaperRequest({ yearRange }), false);
  }
  const answers = papers.filter(q => q.year === 2017).map(q => ({questionId:q.id}));
  const mockId = 'pyq_year_iat_2017';
  assert.equal(answers.length, 60);
  assert.ok(isFreePaperSubmission({ mockId, answers }));
  assert.ok(isFreePaperSubmission({ mockId, answers: answers.slice(0,10) }));
  assert.equal(isFreePaperSubmission({ mockId: 'pyq_year_iat_2024', answers }), false);
  assert.equal(isFreePaperSubmission({ mockId, answers: [answers[0], answers[0]] }), false);
  assert.equal(isFreePaperSubmission({ mockId, answers: [answers[1], { questionId: papers.find(q => q.year === 2024).id }] }), false);
});
