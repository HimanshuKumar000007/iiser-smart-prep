// Dashboard access is tied to catalogue IDs, independent of display order or titles.
const catalogue = require('../data/quickMockCatalog.json');
const quickIds = new Set(Object.values(catalogue).flat().flatMap(chapter =>
  chapter.mocks.filter(m => m.variant === 1 && m.status === 'AVAILABLE' && m.questionCount === 16 &&
    m.id === 'qm_' + chapter.chapterId + '_01').map(m => m.id)));
const introLessons = new Map([
  ['phy_units', 'Physics'],
  ['chem_basic_concepts', 'Chemistry'],
  ['math_sets', 'Mathematics'],
  ['bio_diversity', 'Biology'],
]);

const isFreeQuick = id => quickIds.has(id);
const isFreeLesson = (id, subject) => introLessons.has(id) &&
  (subject === undefined || introLessons.get(id) === subject);

function isFreePaperRequest({ yearRange, exam, chapterId, subject } = {}) {
  const years = Array.isArray(yearRange) ? yearRange : [yearRange];
  return years.length === 1 && (years[0] === 2017 || years[0] === '2017') &&
    (!exam || exam === 'IAT') && !chapterId && (!subject || subject === 'All');
}

function isFreePaperSubmission({ mockId, answers } = {}) {
  if (mockId !== 'pyq_year_iat_2017' || !Array.isArray(answers) || !answers.length) return false;
  // Check actual questions as well as the title supplied at submit time.
  const paper = new Set(require('../data/pyqQuestions.json')
    .filter(q => q.year === 2017 && q.exam === 'IAT').map(q => q.id));
  return answers.every(a => paper.delete(a?.questionId));
}

module.exports = { isFreeQuick, isFreeLesson, isFreePaperRequest, isFreePaperSubmission };
