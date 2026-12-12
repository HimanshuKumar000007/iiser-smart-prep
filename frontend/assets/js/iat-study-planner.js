/**
 * IISER SmartPrep — IAT 2027 Interactive Study Planner & Weekly Tracker Engine
 * Pure, deterministic planning calculator for /news/iiser-iat-2027-preparation-strategy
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
    { id: 't1', text: 'Review weekly official syllabus targets & classify Weak/Average/Strong chapters' },
    { id: 't2', text: 'Complete scheduled concept learning (NCERT + Smart Notes Detailed Read)' },
    { id: 't3', text: 'Attempt chapter-wise drill sets immediately after studying each chapter' },
    { id: 't4', text: 'Solve 15–25 topic-wise IAT PYQs and log concept tags for errors' },
    { id: 't5', text: 'Review wrong and guessed questions inside your error notebook' },
    { id: 't6', text: 'Attempt scheduled Quick Mock(s) or Weekend Full Mock (180-min block when ready)' },
    { id: 't7', text: 'Revise formula sheets, reactions, and Biology diagrams from earlier weeks' },
    { id: 't8', text: 'Adjust next week\'s weak-subject hours using accuracy trends' }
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
    const days = Number(input.durationDays);
    if (!Number.isFinite(days) || !Number.isInteger(days) || days < 14 || days > 365) {
      return { valid: false, error: 'Preparation duration must be an integer between 14 and 365 days.' };
    }
    const weakest = SUBJECTS.includes(input.weakestSubject) ? input.weakestSubject : 'biology';
    const ratings = {};
    for (const s of SUBJECTS) {
      const r = input.ratings && VALID_RATINGS.includes(input.ratings[s]) ? input.ratings[s] : (s === weakest ? 'weak' : 'average');
      ratings[s] = r;
    }
    if (!Object.values(ratings).includes('weak') && SUBJECTS.includes(weakest)) {
      ratings[weakest] = 'weak';
    }
    return {
      valid: true,
      normalized: {
        stream: input.stream,
        background: input.background,
        durationDays: days,
        dailyHours: hours,
        level: input.level,
        weakestSubject: weakest,
        ratings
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

  function buildPhases(cfg) {
    if (cfg.durationDays <= 45) {
      return [
        { phase: 'Week 1', title: 'Diagnostic Mock & Priority Selection', detail: 'Take one baseline PYQ/full paper, lock your NCERT core checklist, and shortlist the top 5 high-leverage weak topics.' },
        { phase: 'Week 2', title: 'Targeted Repair & Topic PYQs', detail: 'Fix selected weak concepts, solve chapter-wise PYQs, and consolidate formulas/reactions alongside daily error logging.' },
        { phase: 'Week 3', title: 'Timed Mocks & Accuracy Control', detail: 'Attempt CBT mocks on dedicated 3-hour blocks, cut negative marks, and practice question-skipping discipline.' },
        { phase: 'Week 4', title: 'Final Revision & Exam Rhythm', detail: 'Light active-recall passes over error notebooks and summary sheets; take at most one early-week mock and protect sleep.' }
      ];
    }
    if (cfg.durationDays <= 110) {
      return [
        { phase: 'Month 1', title: 'Prioritized Concept Coverage', detail: 'Close major syllabus gaps rapidly via NCERT + Smart Notes and take chapter drills right after completing each topic.' },
        { phase: 'Month 2', title: 'PYQ Mastery & Fourth-Subject Bridge', detail: 'Work systematically through 2017–2024 PYQs, strengthen your fourth subject (' + (cfg.stream === 'PCM' ? 'Biology' : cfg.stream === 'PCB' ? 'Mathematics' : SUBJECT_LABELS[cfg.weakestSubject]) + '), and start weekly timed sprints.' },
        { phase: 'Month 3 (Weeks 1–2)', title: 'Weekly Full Mocks & Error Audits', detail: 'Attempt full 60-question CBT mocks every week with deep post-test error classification (concept vs calculation vs guessing).' },
        { phase: 'Month 3 (Weeks 3–4)', title: 'Consolidation & Selective Repair', detail: 'Reattempt previously missed PYQs, drill high-frequency formula/diagram recall, and avoid unverified last-minute resources.' }
      ];
    }
    return [
      { phase: 'Months 1–2', title: 'Concept Building & Chapter Drills', detail: 'Study official NCERT syllabus units systematically, begin topic-wise PYQs from week one, and clear chapter drills immediately.' },
      { phase: 'Months 3–4', title: 'Syllabus Consolidation & Mixed PYQs', detail: 'Complete remaining syllabus chapters, blend multi-concept problems, maintain your error notebook, and introduce timed 30-min Quick Mocks.' },
      { phase: 'Month 5', title: 'Full Mocks & Weak-Topic Repair', detail: 'Transition to weekly full 180-minute CBT simulations, refine section ordering across PCMB, and fix weak-topic accuracy dips.' },
      { phase: 'Month 6', title: 'Final Revision & Exam Execution', detail: 'Rotate high-frequency formula sheets, reactions, and Biology diagrams, reattempt flagged error-log items, and lock consistent rest.' }
    ];
  }

  function buildSchedulesAndWarnings(cfg, minutes) {
    const warnings = [];
    const recommendations = [];
    const totalMinutes = cfg.dailyHours * 60;

    if (cfg.durationDays <= 45 && (cfg.level === 'Not Started' || cfg.level === 'Basic Foundation')) {
      warnings.push('Short Timeline Warning: Attempting to finish four full Class 11–12 subjects from scratch inside ~30 days is unrealistic. Prioritize NCERT high-yield core chapters, essential formulas, and active PYQs rather than trying to cover low-probability fringe material.');
    } else if (cfg.durationDays <= 45 && cfg.dailyHours <= 2) {
      warnings.push('Tight Daily Budget Warning: With 30 days and 1–2 hours/day outside classes, skip secondary reference books completely and center every session on NCERT revision, solved PYQs, and quick error reviews.');
    }

    if (cfg.dailyHours <= 2) {
      recommendations.push('Mock Format Fit (1–2h Daily Budget): Do not force a 180-minute full mock into a 60–120 minute weekday study slot. Run 30-minute Quick Mocks (15 Qs) on weekdays and reserve full 3-hour CBT mocks for weekends or holidays when a continuous 3-hour block is available.');
    } else {
      recommendations.push('Mock Format Fit (' + cfg.dailyHours + 'h Daily Budget): Your daily budget supports rotating weekday Chapter/Quick Mocks with full 180-minute CBT mocks on scheduled test days, leaving dedicated recovery time for post-test error review.');
    }

    if (cfg.stream === 'PCM') {
      recommendations.push('PCM -> Fourth Subject (Biology, ' + minutes.biology + ' min/day allocated): Your PCM background already supports Physics, Chemistry, and Maths. Introduce Biology steadily right now (Cell Biology, Biomolecules, Genetics, Biotechnology, Ecology) via NCERT reading and active recall instead of postponing those 60 marks until the last month.');
    } else if (cfg.stream === 'PCB') {
      recommendations.push('PCB -> Fourth Subject (Mathematics, ' + minutes.mathematics + ' min/day allocated): Build Maths marks step-by-step from worked examples using accessible NCERT units (Matrices, Determinants, Statistics, Probability, Straight Lines, Vectors, Sequences & Series). Note that Class 12 Maths is separately mandatory for IISER B.Tech, BS Economics, BS-MS CDS (Kolkata), IISc BS Research, and IITM MSE.');
    } else {
      recommendations.push('PCMB Advantage (' + SUBJECT_LABELS[cfg.weakestSubject] + ' prioritized at ' + minutes[cfg.weakestSubject] + ' min/day): Protect accuracy across all four sections without neglecting your strongest subject\'s revision loop.');
    }

    if (cfg.background === 'JEE') {
      recommendations.push('JEE + IAT Integration: Reuse core PCM mechanics, organic mechanisms, and calculus while tuning accuracy for IAT\'s 3 minutes/question pace and steady Biology gains (no sectional cutoffs, but skipping Biology caps maximum score at 180/240).');
    } else if (cfg.background === 'NEET') {
      recommendations.push('NEET + IAT Integration: Leverage deep Biology/Chemistry NCERT fluency while adapting to IAT\'s slightly deeper Physics conceptual chains and gradual Mathematics exposure.');
    } else if (cfg.background === 'Boards') {
      recommendations.push('Boards + IAT Integration: Convert descriptive Class 12 textbook theory into objective MCQ problem solving right after studying each school chapter so board prep directly feeds IAT.');
    } else if (cfg.background === 'From Zero') {
      recommendations.push('Starting From Zero Roadmap: Begin with core Class 11–12 NCERT foundations in sequence, solve worked examples before timed mocks, and track weak topics honestly week by week.');
    } else {
      recommendations.push('Dedicated IAT Focus: Balance daily new-topic study with immediate chapter drills and 2017–2024 PYQ pattern analysis.');
    }

    const weeklySchedules = {
      pyqCadence: cfg.durationDays <= 45 ? 'Daily (20–30 min topic-wise PYQs + error reattempts)' : '4–5 days/week topic-wise PYQs after completing chapter concepts',
      chapterDrillCadence: 'Immediately after finishing any single NCERT chapter (do not wait for 40–50% completion)',
      quickMockCadence: cfg.dailyHours <= 2 ? '3 Quick Mocks/week (30 min each)' : '2 Quick Mocks/week (30 min each for speed + mixed recall)',
      fullMockCadence: cfg.dailyHours <= 2
        ? 'Weekend / extended 3+ hour slots only (never squeezed into 1–2h weekday blocks): start with a baseline paper cleanly, then 1 full mock every 1–2 weekends'
        : (cfg.durationDays <= 45
            ? '1–2 Full CBT Mocks/week (strictly in 180-min dedicated weekend/extended blocks) + 60-min error analysis'
            : (cfg.level === 'Revision Stage' || cfg.level === 'Mostly Completed'
                ? '1 Full CBT Mock/week (strictly on 3+ hour dedicated slots) + deep error audit'
                : '1 baseline diagnostic mock in Month 1, scaling to weekly full 180-min mocks on extended 3+ hour slots as coverage builds')),
      revisionCadence: minutes.revisionAndErrors + ' min/day (' + (minutes.revisionAndErrors * 7) + ' min/week) via active recall, formulas, and error-log retries'
    };

    return { warnings, recommendations, weeklySchedules, totalMinutes };
  }

  function generateStudyPlan(rawInput) {
    const check = validatePlannerInput(rawInput);
    if (!check.valid) return check;

    const cfg = check.normalized;
    const totalDailyMinutes = cfg.dailyHours * 60;

    // Determine revision & error review share (slightly higher on shorter timelines)
    let revShare = REVISION_SHARE_BY_LEVEL[cfg.level] || 0.20;
    if (cfg.durationDays <= 45 && cfg.level !== 'Revision Stage') {
      revShare = Math.min(0.32, revShare + 0.08);
    }
    const revisionMinutes = Math.max(10, Math.round(totalDailyMinutes * revShare));
    const subjectPool = totalDailyMinutes - revisionMinutes;

    const weights = {};
    for (const s of SUBJECTS) {
      let w = RATING_WEIGHTS[cfg.ratings[s]] || 1.0;
      if (s === cfg.weakestSubject && cfg.ratings[s] !== 'weak') {
        w = Math.max(w, RATING_WEIGHTS.weak);
      }
      // Stream fourth-subject steady ramp support when rated average
      if (cfg.stream === 'PCM' && s === 'biology' && cfg.ratings[s] === 'average') w += 0.15;
      if (cfg.stream === 'PCB' && s === 'mathematics' && cfg.ratings[s] === 'average') w += 0.15;
      weights[s] = w;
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

    return {
      valid: true,
      config: cfg,
      totalDailyMinutes,
      weeklyMinutes: totalDailyMinutes * 7,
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
    const lines = [
      'IISER IAT 2027 Personalized Study Plan (SmartPrep Guide)',
      `Profile: ${c.stream} | Background: ${c.background} | Level: ${c.level}`,
      `Timeline: ${c.durationDays} days | Daily Focus Time (outside classes): ${c.dailyHours} hrs (${plan.totalDailyMinutes} min/day)`,
      `Weakest Subject Focus: ${SUBJECT_LABELS[c.weakestSubject]}`,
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
      'Weekly Cadence:',
      `- PYQs: ${plan.weeklySchedules.pyqCadence}`,
      `- Chapter Drills: ${plan.weeklySchedules.chapterDrillCadence}`,
      `- Quick Mocks: ${plan.weeklySchedules.quickMockCadence}`,
      `- Full Mocks: ${plan.weeklySchedules.fullMockCadence}`,
      '- Note: Illustrative planning benchmark only; adjust weekly based on mock accuracy & syllabus coverage.'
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
    DEFAULT_STATE: Object.assign({}, DEFAULT_STATE, { ratings: Object.assign({}, DEFAULT_STATE.ratings) }),
    DEFAULT_WEEKLY_TASKS: DEFAULT_WEEKLY_TASKS.map(t => Object.assign({}, t)),
    validatePlannerInput,
    allocateIntegerMinutes,
    generateStudyPlan,
    formatPlanAsText,
    getDefaultPlan
  };
})(typeof window !== 'undefined' ? window : globalThis);
