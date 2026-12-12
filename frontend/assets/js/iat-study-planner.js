/**
 * IISER SmartPrep — IAT 2027 Interactive Study Planner & Weekly Tracker Engine
 * Pure planning calculator for /news/iiser-iat-2027-preparation-strategy
 */
(function (global) {
  'use strict';

  const SUBJECTS = ['physics', 'chemistry', 'mathematics', 'biology'];
  const SUBJECT_LABELS = {
    physics: 'Physics',
    chemistry: 'Chemistry',
    mathematics: 'Mathematics',
    biology: 'Biology'
  };

  const VALID_STREAMS = ['PCM', 'PCB', 'PCMB'];
  const VALID_BACKGROUNDS = ['JEE', 'NEET', 'Boards', 'IAT Dedicated', 'From Zero'];
  const VALID_LEVELS = ['Not Started', 'Basic Foundation', 'Partially Completed', 'Mostly Completed', 'Revision Stage'];
  const VALID_RATINGS = ['weak', 'average', 'strong'];
  const VALID_STUDY_DAYS = [5, 6, 7];
  const WEEKDAY_NAMES = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  const RATING_WEIGHTS = {
    weak: 1.66,
    average: 1.0,
    strong: 0.72
  };

  const REVISION_SHARE_BY_LEVEL = {
    'Not Started': 0.16,
    'Basic Foundation': 0.18,
    'Partially Completed': 0.20,
    'Mostly Completed': 0.25,
    'Revision Stage': 0.32
  };

  const DEFAULT_STATE = {
    stream: 'PCM',
    background: 'JEE',
    durationDays: 180,
    dailyHours: 4,
    studyDaysPerWeek: 6,
    level: 'Partially Completed',
    weakestSubject: 'biology',
    ratings: {
      physics: 'average',
      chemistry: 'average',
      mathematics: 'average',
      biology: 'weak'
    }
  };

  const DEFAULT_WEEKLY_TASKS = [
    { id: 't1', text: 'Review weekly official syllabus targets & tag Weak/Average/Strong chapters' },
    { id: 't2', text: 'Complete scheduled concept learning (NCERT + Smart Notes Detailed Read)' },
    { id: 't3', text: 'Attempt chapter-wise drill sets right after studying each chapter' },
    { id: 't4', text: 'Solve 15–25 topic-wise IAT PYQs and log concept tags for wrong answers' },
    { id: 't5', text: 'Review mistakes and guesswork inside your error notebook' },
    { id: 't6', text: 'Attempt scheduled Quick Mock(s) or a Weekend 3-hour Full Mock when ready' },
    { id: 't7', text: 'Revise formula sheets, reaction tables, and Biology diagrams from earlier weeks' },
    { id: 't8', text: 'Adjust next week\'s weak-subject hours using recent accuracy trends' }
  ];

  function validatePlannerInput(rawInput) {
    const input = Object.assign({}, DEFAULT_STATE, rawInput || {});
    if (!VALID_STREAMS.includes(input.stream)) {
      return { valid: false, error: 'Stream must be PCM, PCB, or PCMB.' };
    }
    if (!VALID_BACKGROUNDS.includes(input.background)) {
      return { valid: false, error: 'Unsupported preparation background.' };
    }
    if (!VALID_LEVELS.includes(input.level)) {
      return { valid: false, error: 'Unsupported preparation level.' };
    }
    const hours = Number(input.dailyHours);
    if (!Number.isFinite(hours) || !Number.isInteger(hours) || hours < 1 || hours > 8) {
      return { valid: false, error: 'Daily study hours outside classes must be an integer from 1 to 8.' };
    }
    const studyDaysPerWeek = Number(input.studyDaysPerWeek === undefined ? DEFAULT_STATE.studyDaysPerWeek : input.studyDaysPerWeek);
    if (!Number.isFinite(studyDaysPerWeek) || !Number.isInteger(studyDaysPerWeek) || !VALID_STUDY_DAYS.includes(studyDaysPerWeek)) {
      return { valid: false, error: 'Study days per week must be 5, 6, or 7.' };
    }
    const days = Number(input.durationDays);
    if (!Number.isFinite(days) || !Number.isInteger(days) || days < 14 || days > 365) {
      return { valid: false, error: 'Preparation duration must be an integer between 14 and 365 days.' };
    }

    let weakest = SUBJECTS.includes(input.weakestSubject) ? input.weakestSubject : 'biology';
    const ratings = {};
    for (const s of SUBJECTS) {
      const r = input.ratings && VALID_RATINGS.includes(input.ratings[s])
        ? input.ratings[s]
        : (s === weakest ? 'weak' : 'average');
      ratings[s] = r;
    }

    let contradictionNote = null;
    const explicitWeak = SUBJECTS.find(s => ratings[s] === 'weak');
    if (ratings[weakest] === 'strong' && explicitWeak) {
      contradictionNote = SUBJECT_LABELS[weakest] + ' is marked Strong while ' + SUBJECT_LABELS[explicitWeak] + ' is rated Weak, so extra practice weight follows your Weak rating (' + SUBJECT_LABELS[explicitWeak] + ').';
      weakest = explicitWeak;
    } else if (ratings[weakest] === 'average' && explicitWeak) {
      contradictionNote = SUBJECT_LABELS[explicitWeak] + ' is rated Weak while ' + SUBJECT_LABELS[weakest] + ' is Average, so extra weight shifts toward ' + SUBJECT_LABELS[explicitWeak] + '.';
      weakest = explicitWeak;
    }

    return {
      valid: true,
      normalized: {
        stream: input.stream,
        background: input.background,
        durationDays: days,
        dailyHours: hours,
        studyDaysPerWeek,
        level: input.level,
        weakestSubject: weakest,
        ratings,
        contradictionNote
      }
    };
  }

  /**
   * Largest-remainder integer allocation guaranteeing exact sum === targetTotal
   */
  function allocateIntegerMinutes(weightsMap, keys, targetTotal) {
    const sumWeights = keys.reduce((acc, k) => acc + weightsMap[k], 0);
    const floors = {};
    const remainders = [];
    let allocated = 0;

    for (const k of keys) {
      const exact = (weightsMap[k] / sumWeights) * targetTotal;
      const floored = Math.floor(exact);
      floors[k] = floored;
      allocated += floored;
      remainders.push({ key: k, rem: exact - floored, weight: weightsMap[k] });
    }

    let left = targetTotal - allocated;
    remainders.sort((a, b) => (b.rem - a.rem) || (b.weight - a.weight));
    let idx = 0;
    while (left > 0 && remainders.length > 0) {
      floors[remainders[idx % remainders.length].key] += 1;
      left -= 1;
      idx += 1;
    }
    return floors;
  }

  function buildWeeklyDayStrip(cfg) {
    return WEEKDAY_NAMES.map((day, idx) => {
      if (idx < cfg.studyDaysPerWeek) {
        return { day, active: true, hours: cfg.dailyHours, label: cfg.dailyHours + 'h' };
      }
      if (cfg.studyDaysPerWeek === 5 && idx === 5) {
        return { day, active: false, hours: 0, label: 'Catch-up' };
      }
      return { day, active: false, hours: 0, label: 'Rest' };
    });
  }

  function buildPhases(cfg) {
    const fourthSubj = cfg.stream === 'PCM' ? 'Biology' : cfg.stream === 'PCB' ? 'Mathematics' : SUBJECT_LABELS[cfg.weakestSubject];
    if (cfg.durationDays <= 45) {
      return [
        { phase: 'Week 1', title: 'Diagnostic Check & Core Priorities', detail: 'Take one baseline PYQ/full paper, lock your core NCERT syllabus list, and pick the most important weak chapters to fix first.' },
        { phase: 'Week 2', title: 'Focused Repair & Topic PYQs', detail: 'Rework selected weak concepts, solve chapter-wise PYQs, and review formulas and reactions alongside your error notebook.' },
        { phase: 'Week 3', title: 'Timed Practice & Accuracy', detail: 'Attempt CBT mocks in separate 3-hour blocks, reduce guesswork losses, and practice skipping time-heavy questions early.' },
        { phase: 'Week 4', title: 'Final Revision & Steady Rest', detail: 'Stick to light active-recall passes over summary sheets and your error log; take at most one early-week mock and protect sleep.' }
      ];
    }
    if (cfg.durationDays <= 110) {
      return [
        { phase: 'Month 1', title: 'Focused Concept Coverage', detail: 'Close major syllabus gaps step by step using NCERT + Smart Notes and take chapter drills right after completing each topic.' },
        { phase: 'Month 2', title: 'PYQ Practice & Fourth-Subject Growth', detail: 'Work steadily through 2017–2024 PYQs, strengthen your fourth subject (' + fourthSubj + '), and add weekly timed sprints.' },
        { phase: 'Month 3 (Weeks 1–2)', title: 'Weekly Full Mocks & Error Review', detail: 'Attempt 60-question CBT mocks in dedicated 3-hour slots with honest post-test error tracking (concept vs calculation vs guesswork).' },
        { phase: 'Month 3 (Weeks 3–4)', title: 'Final Polishing & Selective Fixes', detail: 'Reattempt previously missed PYQs, refresh key formulas and Biology diagrams, and avoid piling on unfamiliar books.' }
      ];
    }
    return [
      { phase: 'Months 1–2', title: 'Concept Building & Chapter Drills', detail: 'Work through NCERT syllabus chapters in order, solve topic-wise PYQs from week one, and take chapter drills right after each topic.' },
      { phase: 'Months 3–4', title: 'Coverage & Mixed Problem Sets', detail: 'Finish remaining syllabus units, practice questions combining multiple concepts, keep an error notebook, and add 30-min Quick Mocks.' },
      { phase: 'Month 5', title: 'Full Mocks & Weak-Topic Repair', detail: 'Move to weekly 180-minute CBT simulations in 3-hour blocks, test your preferred PCMB section order, and fix recurring accuracy slips.' },
      { phase: 'Month 6', title: 'Final Revision & Exam Rhythm', detail: 'Rotate formula sheets, reaction tables, and Biology diagrams, retry old error-log misses, and keep sleep steady before test day.' }
    ];
  }

  function buildSchedulesAndWarnings(cfg, minutes) {
    const warnings = [];
    const recommendations = [];
    const totalMinutes = cfg.dailyHours * 60;
    const weeklyHours = Number(((totalMinutes * cfg.studyDaysPerWeek) / 60).toFixed(1));
    const restDays = 7 - cfg.studyDaysPerWeek;

    if (cfg.contradictionNote) {
      warnings.push('Subject Focus Adjustment: ' + cfg.contradictionNote);
    }

    if (cfg.durationDays <= 45 && (cfg.level === 'Not Started' || cfg.level === 'Basic Foundation')) {
      warnings.push('Short Timeline Check: Covering four full Class 11–12 subjects from fundamentals in ~30 days is not realistic. Prioritize familiar high-weightage NCERT chapters, essential formulas, and active PYQs rather than trying to finish every low-probability topic.');
    } else if (cfg.durationDays <= 45 && cfg.dailyHours <= 2) {
      warnings.push('Tight Daily Time Check: With ~30 days and 1–2 hours/day outside classes, drop extra reference books and spend every session on NCERT revision, solved PYQs, and reviewing mistakes.');
    } else if (cfg.studyDaysPerWeek === 5 && cfg.durationDays <= 45) {
      warnings.push('5-Day Sprint Note: With under 45 days remaining, use one weekend catch-up block (' + restDays + ' rest/catch-up days open) whenever you need extra time for a 3-hour mock paper.');
    }

    if (cfg.dailyHours < 3) {
      recommendations.push('Mock Timing for ' + cfg.dailyHours + 'h Daily Budget: Never try to fit a 180-minute full mock into a ' + cfg.dailyHours + '-hour weekday study block. Practice 30-minute Quick Mocks (15 Qs) on study weekdays and book a separate 3-hour weekend or holiday slot only for full CBT tests.');
    } else {
      recommendations.push('Mock Timing for ' + cfg.dailyHours + 'h Daily Budget (' + weeklyHours + 'h/week across ' + cfg.studyDaysPerWeek + ' days): Run weekday chapter drills or 30-min Quick Mocks alongside concepts, and run full 180-min mocks on your scheduled test day with dedicated review time.');
    }

    if (cfg.stream === 'PCM') {
      recommendations.push('PCM -> Fourth Subject (Biology, ' + minutes.biology + ' min/day allocated): Your PCM track already supports Physics, Chemistry, and Maths. Build steady Biology fluency from Week 1 (Cell Biology, Biomolecules, Genetics, Biotechnology, Ecology) via NCERT reading instead of leaving those 60 marks until the final weeks.');
    } else if (cfg.stream === 'PCB') {
      recommendations.push('PCB -> Fourth Subject (Mathematics, ' + minutes.mathematics + ' min/day allocated): Pick up structured Maths marks via worked examples in approachable NCERT chapters (Matrices, Determinants, Statistics, Probability, Straight Lines, Vectors, Sequences). Check separate Class 12 Maths requirements early for IISER B.Tech, BS Economics, BS-MS CDS, IISc BS, and IITM Med Sci (verify latest 2027 criteria on official portals).');
    } else {
      recommendations.push('PCMB Balance (' + SUBJECT_LABELS[cfg.weakestSubject] + ' prioritized at ' + minutes[cfg.weakestSubject] + ' min/day): Keep steady accuracy across all four subjects while maintaining periodic revision on your stronger topics.');
    }

    if (cfg.background === 'JEE') {
      recommendations.push('JEE + IAT Integration: Reuse shared Physics, Chemistry, and Maths prep while pacing carefully for 3 minutes per question and adding steady NCERT Biology practice (remember skipping a subject lowers your max score from 240 to 180).');
    } else if (cfg.background === 'NEET') {
      recommendations.push('NEET + IAT Integration: Carry over your NCERT Biology and Chemistry strength while spending focused weekly time on conceptual Physics problems and accessible Maths chapters.');
    } else if (cfg.background === 'Boards') {
      recommendations.push('Boards + IAT Integration: Read school chapters carefully in NCERT first, then convert descriptive board topics into timed MCQ speed drills right after class.');
    } else if (cfg.background === 'From Zero') {
      recommendations.push('Starting From Fundamentals: Work through Class 11–12 NCERT concepts step by step, master solved examples before heavy timing pressure, and review mistakes every weekend.');
    } else {
      recommendations.push('Dedicated IAT Track: Pair daily concept learning directly with chapter practice drills and 2017–2024 IAT past questions.');
    }

    const weeklySchedules = {
      pyqCadence: cfg.durationDays <= 45
        ? 'Study days (' + cfg.studyDaysPerWeek + '/wk): 20–30 min topic-wise PYQs + retrying old misses'
        : Math.min(cfg.studyDaysPerWeek, 5) + ' study days/week of topic-wise PYQs right after studying chapter theory',
      chapterDrillCadence: 'Immediately after finishing any single NCERT chapter (do not wait for 40–50% syllabus completion)',
      quickMockCadence: cfg.dailyHours < 3
        ? '2–3 Quick Mocks/week (30 min each fit well inside 1–2h study days)'
        : '2 Quick Mocks/week (30 min mixed-chapter bursts for recall speed)',
      fullMockCadence: cfg.dailyHours < 3
        ? 'Separate weekend / extended 3-hour slot ONLY (never inside 1–2h study days): start with 1 diagnostic baseline, then 1 full mock every 1–2 weekends'
        : (cfg.durationDays <= 45
            ? '1–2 Full CBT Mocks/week in dedicated 180-min blocks + 60-min error review'
            : (cfg.level === 'Revision Stage' || cfg.level === 'Mostly Completed'
                ? '1 Full CBT Mock/week on a scheduled 3-hour session + detailed error review'
                : '1 diagnostic paper in Month 1, scaling to 1 weekly full 180-min mock once ~50–60% syllabus is covered')),
      revisionCadence: minutes.revisionAndErrors + ' min/day (' + (minutes.revisionAndErrors * cfg.studyDaysPerWeek) + ' min across ' + cfg.studyDaysPerWeek + ' study days' + (restDays > 0 ? ', plus ' + restDays + ' rest/catch-up ' + (restDays === 1 ? 'day' : 'days') : '') + ')'
    };

    return { warnings, recommendations, weeklySchedules, totalMinutes };
  }

  function generateStudyPlan(rawInput) {
    const check = validatePlannerInput(rawInput);
    if (!check.valid) return check;

    const cfg = check.normalized;
    const totalDailyMinutes = cfg.dailyHours * 60;
    const weeklyMinutes = totalDailyMinutes * cfg.studyDaysPerWeek;
    const weeklyHours = Number((weeklyMinutes / 60).toFixed(1));
    const restDays = 7 - cfg.studyDaysPerWeek;

    let revShare = REVISION_SHARE_BY_LEVEL[cfg.level] || 0.20;
    if (cfg.durationDays <= 45 && cfg.level !== 'Revision Stage') {
      revShare = Math.min(0.32, revShare + 0.08);
    } else if (cfg.background === 'From Zero' && cfg.level === 'Not Started') {
      revShare = Math.max(0.15, revShare - 0.02);
    }
    const revisionMinutes = Math.max(10, Math.round(totalDailyMinutes * revShare));
    const subjectPool = totalDailyMinutes - revisionMinutes;

    const weights = {};
    for (const s of SUBJECTS) {
      let w = RATING_WEIGHTS[cfg.ratings[s]] || 1.0;
      if (s === cfg.weakestSubject) {
        w += 0.22;
        if (cfg.ratings[s] === 'average') {
          w = Math.max(w, 1.38);
        }
      }
      if (cfg.stream === 'PCM' && s === 'biology' && cfg.ratings[s] !== 'strong') w += 0.14;
      if (cfg.stream === 'PCB' && s === 'mathematics' && cfg.ratings[s] !== 'strong') w += 0.14;
      if (cfg.background === 'JEE' && s === 'biology' && cfg.ratings[s] !== 'strong') w += 0.08;
      if (cfg.background === 'NEET' && (s === 'mathematics' || s === 'physics') && cfg.ratings[s] !== 'strong') w += 0.06;
      weights[s] = Number(w.toFixed(3));
    }

    const subjAlloc = allocateIntegerMinutes(weights, SUBJECTS, subjectPool);
    const minutes = {
      physics: subjAlloc.physics,
      chemistry: subjAlloc.chemistry,
      mathematics: subjAlloc.mathematics,
      biology: subjAlloc.biology,
      revisionAndErrors: revisionMinutes
    };

    const percentages = {};
    for (const k of [...SUBJECTS, 'revisionAndErrors']) {
      percentages[k] = Number(((minutes[k] / totalDailyMinutes) * 100).toFixed(1));
    }

    const phases = buildPhases(cfg);
    const details = buildSchedulesAndWarnings(cfg, minutes);
    const weeklyDayStrip = buildWeeklyDayStrip(cfg);

    return {
      valid: true,
      config: cfg,
      totalDailyMinutes,
      weeklyMinutes,
      weeklyHours,
      restDays,
      weeklyDayStrip,
      minutes,
      percentages,
      phases,
      warnings: details.warnings,
      recommendations: details.recommendations,
      weeklySchedules: details.weeklySchedules,
      weeklyChecklistDefault: DEFAULT_WEEKLY_TASKS.map(t => Object.assign({}, t))
    };
  }

  function formatPlanAsText(plan) {
    if (!plan || !plan.valid) return '';
    const c = plan.config;
    const m = plan.minutes;
    const stripSummary = (plan.weeklyDayStrip || []).map(d => `${d.day}: ${d.label}`).join(' | ');
    const lines = [
      'IISER IAT 2027 Personalized Study Plan (SmartPrep Guide)',
      `Profile: ${c.stream} | Background: ${c.background} | Level: ${c.level}`,
      `Timeline: ${c.durationDays} days | Daily Focus Time (outside classes): ${c.dailyHours} hrs (${plan.totalDailyMinutes} min/day)`,
      `Weekly Schedule: ${c.studyDaysPerWeek} study days/week = ${plan.weeklyHours} hrs/week (${plan.restDays} rest/catch-up ${plan.restDays === 1 ? 'day' : 'days'})`,
      `Mon–Sun Pattern: ${stripSummary}`,
      `Primary Weakest Subject Focus: ${SUBJECT_LABELS[c.weakestSubject]}`,
      '',
      'Daily Time Allocation (Total = ' + plan.totalDailyMinutes + ' min):',
      `- Physics (${c.ratings.physics}): ${m.physics} min`,
      `- Chemistry (${c.ratings.chemistry}): ${m.chemistry} min`,
      `- Mathematics (${c.ratings.mathematics}): ${m.mathematics} min`,
      `- Biology (${c.ratings.biology}): ${m.biology} min`,
      `- Revision & Error Review: ${m.revisionAndErrors} min`,
      '',
      'Roadmap Phases:',
      ...plan.phases.map(p => `- ${p.phase} — ${p.title}: ${p.detail}`),
      '',
      'Weekly Routine:',
      `- PYQs: ${plan.weeklySchedules.pyqCadence}`,
      `- Chapter Drills: ${plan.weeklySchedules.chapterDrillCadence}`,
      `- Quick Mocks: ${plan.weeklySchedules.quickMockCadence}`,
      `- Full Mocks: ${plan.weeklySchedules.fullMockCadence}`,
      '- Note: Illustrative planning guide only; adjust weekly based on mock accuracy and syllabus coverage.'
    ];
    return lines.join('\n');
  }

  function getDefaultPlan() {
    return generateStudyPlan(DEFAULT_STATE);
  }

  global.IAT_STUDY_PLANNER = {
    SUBJECTS,
    SUBJECT_LABELS,
    VALID_STREAMS,
    VALID_BACKGROUNDS,
    VALID_LEVELS,
    VALID_RATINGS,
    VALID_STUDY_DAYS,
    DEFAULT_STATE: Object.assign({}, DEFAULT_STATE, { ratings: Object.assign({}, DEFAULT_STATE.ratings) }),
    DEFAULT_WEEKLY_TASKS: DEFAULT_WEEKLY_TASKS.map(t => Object.assign({}, t)),
    validatePlannerInput,
    allocateIntegerMinutes,
    buildWeeklyDayStrip,
    generateStudyPlan,
    formatPlanAsText,
    getDefaultPlan
  };
})(typeof window !== 'undefined' ? window : globalThis);
