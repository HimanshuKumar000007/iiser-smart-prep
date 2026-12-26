export type Counts = { correct: number; wrong: number; skipped: number; totalTimeSeconds: number };
export type Status = 'Correct' | 'Wrong' | 'Skipped';
export type ReviewedQuestion = {
  number: number; question: string; options: string[]; selected: number; answer: number;
  explanation?: string | null; subject: string; difficulty?: string | null; chapter?: string;
  seconds?: number; status: Status; image?: string; chapterId?: string;
  rawChapterId?: string; topicId?: string | null; rawQuestionId?: string | number;
  sourceAssessmentId?: string;
};

export function scoreOf({ correct, wrong, skipped, totalTimeSeconds }: Counts) {
  const answered = correct + wrong;
  const total = answered + skipped;
  const percent = answered ? Math.round(1000 * correct / answered) / 10 : null;
  const earned = 4 * correct;
  return {
    answered, total, percent, accuracy: percent == null ? '—' : percent + '%',
    earned, marks: earned - wrong, maximum: 4 * total,
    coverage: total ? Math.round(100 * answered / total) : 0,
    averageSeconds: answered ? Math.round(totalTimeSeconds / answered) : null,
  };
}

export const timeLabel = (s?: number | null) => {
  if (s == null || !Number.isFinite(s) || s < 0) return '—';
  const seconds = Math.round(s);
  if (seconds < 60) return seconds + 's';
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor(seconds / 60) % 60;
  return [hours && hours + 'h', minutes && minutes + 'm', seconds % 60 && seconds % 60 + 's'].filter(Boolean).join(' ');
};

export type Filters = {
  status?: Status; subject?: string; chapter?: string; difficulty?: string;
  order?: 'slowest' | 'fastest'; number?: number;
};

export function selectQuestions(questions: ReviewedQuestion[], f: Filters) {
  const rows = questions.filter(q => (!f.status || f.status === q.status) && (!f.subject || f.subject === q.subject)
    && (!f.difficulty || f.difficulty === q.difficulty) && (!f.chapter || f.chapter === q.chapter));
  if (f.order) rows.sort((a, b) => {
    if (a.seconds == null || b.seconds == null) return Number(a.seconds == null) - Number(b.seconds == null);
    return f.order === 'slowest' ? b.seconds - a.seconds : a.seconds - b.seconds;
  });
  return rows;
}

export function groupResults(questions: ReviewedQuestion[], by: 'subject' | 'difficulty' | 'chapter') {
  const groups = new Map<string, { name: string; correct: number; wrong: number; skipped: number }>();
  for (const q of questions) {
    const name = q[by];
    if (!name) continue;
    const group = groups.get(name) ?? { name, correct: 0, wrong: 0, skipped: 0 };
    if (q.status === 'Correct') group.correct++;
    else if (q.status === 'Wrong') group.wrong++;
    else group.skipped++;
    groups.set(name, group);
  }
  return [...groups.values()];
}

export function feedbackFor(counts: Counts) {
  const { correct, wrong, skipped } = counts;
  const { answered, percent } = scoreOf(counts);
  if (percent == null) return 'You skipped every question. Try a few untimed before checking the solutions.';
  if (!wrong && !skipped) return 'You got every question right. Try another set under timed conditions.';
  if (!wrong) return 'Every answer you gave was correct. Try the skipped questions without a timer.';
  if (skipped > answered) return 'You skipped more than half the questions. Start with the ones you could solve with a little more time.';
  if (percent >= 80) return `You got ${correct} of ${answered} right. Check each mistake for a missed detail or a calculation error.`;
  if (percent >= 50) return `You got ${correct} of ${answered} right. Retry ${wrong === 1 ? 'the question' : 'the ' + wrong + ' questions'} you missed before reading the solutions.`;
  return 'More than half your attempts were incorrect. Work through one missed concept at a time before trying another timed set.';
}
