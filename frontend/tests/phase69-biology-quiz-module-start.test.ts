import { describe, expect, test } from 'bun:test';
import fs from 'node:fs';
import path from 'node:path';
import { getLessonContent } from '../src/data/lessonContent';
import { parseSmartLessonRoute } from '../src/data/conceptNavigationMap';
import {
  buildAttemptOptionPlan,
  createAttemptSeed,
  getOptionId,
  getQuestionDisplayEntries,
  isSpecialOptionQuestion,
  parseCanonicalIndexFromOptionId,
  toCanonicalIndex,
  toDisplayIndex,
} from '../src/components/smart-lessons/chapterQuizOptions';
import {
  clearAllUserLessonStorage,
  clearLegacyLessonStorage,
  getLessonUserScope,
  readLessonResumeState,
  resolveInitialLessonView,
  writeLessonResumeState,
} from '../src/components/smart-lessons/shared/lessonResumeState';
import {
  ensureLessonStorageOwner,
  resolveModuleCompletionSnapshot,
} from '../src/components/smart-lessons/shared/useModuleCompletion';
import { clearStudentSession } from '../src/lib/studentSession';

function withMockBrowserStorage(
  fn: (api: {
    store: Map<string, string>;
    sessionStore: Map<string, string>;
    makeJwt: (sub: string, email: string) => string;
  }) => void,
) {
  const store = new Map<string, string>();
  const sessionStore = new Map<string, string>();
  const prevLS = (globalThis as any).localStorage;
  const prevSS = (globalThis as any).sessionStorage;

  (globalThis as any).localStorage = {
    getItem: (k: string) => store.get(k) ?? null,
    setItem: (k: string, v: string) => {
      store.set(k, String(v));
    },
    removeItem: (k: string) => {
      store.delete(k);
    },
    clear: () => {
      store.clear();
    },
    get length() {
      return store.size;
    },
    key: (idx: number) => Array.from(store.keys())[idx] ?? null,
  };
  (globalThis as any).sessionStorage = {
    getItem: (k: string) => sessionStore.get(k) ?? null,
    setItem: (k: string, v: string) => {
      sessionStore.set(k, String(v));
    },
    removeItem: (k: string) => {
      sessionStore.delete(k);
    },
    clear: () => {
      sessionStore.clear();
    },
  };

  const makeJwt = (sub: string, email: string) => {
    const header = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url');
    const payload = Buffer.from(JSON.stringify({ sub, email })).toString('base64url');
    return `${header}.${payload}.sig`;
  };

  try {
    fn({ store, sessionStore, makeJwt });
  } finally {
    (globalThis as any).localStorage = prevLS;
    (globalThis as any).sessionStorage = prevSS;
  }
}

describe('Phase 6.9 — Issue 1: Central option randomisation & stable option IDs', () => {
  test('bio_diversity quiz distributes correct answers across A/B/C/D without clusters or staircase patterns', () => {
    const bio = getLessonContent('bio_diversity');
    expect(bio).toBeTruthy();
    expect(bio!.quizQuestions.length).toBe(18);

    // Every authored question should be non-special and shuffleable
    for (const q of bio!.quizQuestions) {
      expect(isSpecialOptionQuestion(q)).toBe(false);
    }

    const plan = buildAttemptOptionPlan(bio!.quizQuestions, 'user_1:bio_diversity:attempt_1');
    const counts = [0, 0, 0, 0];
    const displayCorrectPositions: number[] = [];

    for (const q of bio!.quizQuestions) {
      const order = plan.ordersByQuestionId[q.id];
      expect(order).toHaveLength(4);
      expect(new Set(order).size).toBe(4);

      const displayCorrect = toDisplayIndex(order, q.correctAnswerIndex, q.options.length)!;
      expect(displayCorrect).toBeGreaterThanOrEqual(0);
      expect(displayCorrect).toBeLessThan(4);
      counts[displayCorrect] += 1;
      displayCorrectPositions.push(displayCorrect);

      const entries = getQuestionDisplayEntries(q, order);
      const correctEntry = entries[displayCorrect];
      expect(correctEntry.canonicalIndex).toBe(q.correctAnswerIndex);
      expect(correctEntry.text).toBe(q.options[q.correctAnswerIndex]);
      expect(correctEntry.optionId).toBe(getOptionId(q.id, q.correctAnswerIndex));
      expect(parseCanonicalIndexFromOptionId(correctEntry.optionId, q.id)).toBe(q.correctAnswerIndex);
    }

    // All 4 positions A/B/C/D well represented (18 / 4 -> counts in [4, 5])
    for (const count of counts) {
      expect(count).toBeGreaterThanOrEqual(4);
      expect(count).toBeLessThanOrEqual(5);
    }

    // No 3+ consecutive identical display correct positions
    for (let i = 2; i < displayCorrectPositions.length; i += 1) {
      const run3 =
        displayCorrectPositions[i] === displayCorrectPositions[i - 1] &&
        displayCorrectPositions[i - 1] === displayCorrectPositions[i - 2];
      expect(run3).toBe(false);
    }
  });

  test('Central option randomisation applies across Physics, Chemistry, Mathematics, and Biology with same-attempt determinism and fresh retake orders', () => {
    for (const chapterId of ['phy_units', 'chem_basic_concepts', 'math_sets', 'bio_diversity']) {
      const content = getLessonContent(chapterId);
      expect(content).toBeTruthy();

      const seedA = createAttemptSeed('student_1', chapterId, 'sub_a');
      const seedB = createAttemptSeed('student_1', chapterId, 'sub_b');
      expect(seedA).not.toBe(seedB);

      const planA1 = buildAttemptOptionPlan(content!.quizQuestions, seedA);
      // Simulating reload/rerender mid-attempt restores identical order
      const planA2 = buildAttemptOptionPlan(content!.quizQuestions, seedA, planA1.ordersByQuestionId);
      expect(planA2.ordersByQuestionId).toEqual(planA1.ordersByQuestionId);

      // Fresh attempt gets a different sequence
      const planB = buildAttemptOptionPlan(content!.quizQuestions, seedB);
      const changedCount = content!.quizQuestions.filter(
        (q) => JSON.stringify(planA1.ordersByQuestionId[q.id]) !== JSON.stringify(planB.ordersByQuestionId[q.id]),
      ).length;
      expect(changedCount).toBeGreaterThan(Math.floor(content!.quizQuestions.length / 2));

      // Verify round-trip display <-> canonical mapping for every question & option
      for (const q of content!.quizQuestions) {
        const order = planA1.ordersByQuestionId[q.id];
        for (let displayIdx = 0; displayIdx < q.options.length; displayIdx += 1) {
          const canonical = toCanonicalIndex(order, displayIdx, q.options.length);
          expect(canonical).not.toBeNull();
          expect(toDisplayIndex(order, canonical!, q.options.length)).toBe(displayIdx);
        }
      }
    }
  });

  test('Special questions ("All of the above", "None of the above", "Both A and B", and real bank items) are excluded from shuffling', () => {
    const syntheticSpecials = [
      { id: 'syn-1', options: ['First', 'Second', 'Third', 'All of the above'], correctAnswerIndex: 3 },
      { id: 'syn-2', options: ['Alpha', 'Beta', 'None of the above', 'Gamma'], correctAnswerIndex: 2 },
      { id: 'syn-3', options: ['X increases', 'Y increases', 'Both A and B', 'Neither'], correctAnswerIndex: 2 },
      { id: 'syn-4', options: ['S1', 'S2', 'Both statements are correct', 'S4'], correctAnswerIndex: 2 },
    ];
    for (const item of syntheticSpecials) {
      expect(isSpecialOptionQuestion(item)).toBe(true);
    }

    const planSyn = buildAttemptOptionPlan(syntheticSpecials, 'test:specials:seed');
    for (const item of syntheticSpecials) {
      expect(planSyn.ordersByQuestionId[item.id]).toEqual([0, 1, 2, 3]);
    }

    // Check real special items across Chemistry, Maths, Biology
    const periodic = getLessonContent('chem_periodic')!;
    const qChem13 = periodic.quizQuestions.find((q) => q.id === 'chem_periodic-q13')!;
    const mathSets = getLessonContent('math_sets')!;
    const qMath11 = mathSets.quizQuestions.find((q) => q.id === 'math_sets-q11')!;
    const bioStruct = getLessonContent('bio_struct_org')!;
    const qBio17 = bioStruct.quizQuestions.find((q) => q.id === 'bio_struct_org-q17')!;

    expect(isSpecialOptionQuestion(qChem13)).toBe(true);
    expect(isSpecialOptionQuestion(qMath11)).toBe(true);
    expect(isSpecialOptionQuestion(qBio17)).toBe(true);

    const mixedPlan = buildAttemptOptionPlan(
      [qChem13, qMath11, qBio17, ...getLessonContent('bio_diversity')!.quizQuestions],
      'mixed-seed-1',
    );
    expect(mixedPlan.ordersByQuestionId[qChem13.id]).toEqual([0, 1, 2, 3]);
    expect(mixedPlan.ordersByQuestionId[qMath11.id]).toEqual([0, 1, 2, 3]);
    expect(mixedPlan.ordersByQuestionId[qBio17.id]).toEqual([0, 1, 2, 3]);
  });
});

describe('Phase 6.9 — Issue 2: Module 1 start, user/chapter scoping, and concept route validation', () => {
  test('Unstarted Biology opens Module 1 despite legacy unscoped storage or invalid/stale params', () => {
    withMockBrowserStorage(({ store, makeJwt }) => {
      store.set('IAT_TOKEN', makeJwt('user-bio-fresh', 'fresh@example.com'));
      // Inject stale unscoped keys left over from another chapter or older build
      store.set('bio_ch01_current_concept', '6'); // Module 7 (0-indexed 6)
      store.set('bio_ch01_active_tab', 'practice');
      store.set('chapter1_current_concept', '6');

      clearLegacyLessonStorage(['bio_ch01_current_concept', 'bio_ch01_active_tab']);
      expect(store.get('bio_ch01_current_concept')).toBeUndefined();
      expect(store.get('bio_ch01_active_tab')).toBeUndefined();

      const view = resolveInitialLessonView({
        chapterId: 'bio_diversity',
        userScope: getLessonUserScope(),
        totalModules: 18,
        explicitInitialModule: null,
        routeConceptParam: '7',
        routeMatchesChapter: false, // stale param from another chapter
        validTabs: ['read', 'notes', 'formulas', 'concept_map', 'practice'],
        isCompleted: false,
        completedConcepts: new Array(18).fill(false),
      });

      expect(view.moduleIndex).toBe(0);
      expect(view.tab).toBe('read');
      expect(view.reason).toBe('unstarted');
    });
  });

  test('User+chapter resume preserves legitimate partial progress on refresh and isolates across users & subjects', () => {
    withMockBrowserStorage(({ store, makeJwt }) => {
      // User A works on Biology Module 4 and Physics Module 7
      store.set('IAT_TOKEN', makeJwt('user-a', 'a@example.com'));
      const scopeA = getLessonUserScope();
      ensureLessonStorageOwner(['bio_ch01_completed_concepts']);

      writeLessonResumeState('bio_diversity', { moduleIndex: 3, tab: 'notes' }, scopeA);
      writeLessonResumeState('phy_units', { moduleIndex: 6, tab: 'read' }, scopeA);

      // Refresh on Biology restores Module 4 for User A without leaking Physics Module 7
      const bioRefreshA = resolveInitialLessonView({
        chapterId: 'bio_diversity',
        userScope: scopeA,
        totalModules: 18,
        validTabs: ['read', 'notes', 'formulas', 'concept_map', 'practice'],
        isCompleted: false,
        completedConcepts: new Array(18).fill(false),
      });
      expect(bioRefreshA.moduleIndex).toBe(3);
      expect(bioRefreshA.tab).toBe('notes');

      // Switching to unstarted Chemistry chapter starts cleanly at Module 1
      const chemForA = resolveInitialLessonView({
        chapterId: 'chem_basic_concepts',
        userScope: scopeA,
        totalModules: 12,
        validTabs: ['read', 'notes', 'formulas', 'concept_map', 'practice'],
        isCompleted: false,
        completedConcepts: new Array(12).fill(false),
      });
      expect(chemForA.moduleIndex).toBe(0);
      expect(chemForA.tab).toBe('read');

      // Sign out clears session & unscoped state; User B logs in -> starts at Module 1 in Biology!
      clearStudentSession();
      store.set('IAT_TOKEN', makeJwt('user-b', 'b@example.com'));
      const scopeB = getLessonUserScope();
      expect(scopeB).not.toBe(scopeA);

      expect(readLessonResumeState('bio_diversity', scopeB)).toBeNull();
      const bioFreshB = resolveInitialLessonView({
        chapterId: 'bio_diversity',
        userScope: scopeB,
        totalModules: 18,
        validTabs: ['read', 'notes', 'formulas', 'concept_map', 'practice'],
        isCompleted: false,
        completedConcepts: new Array(18).fill(false),
      });
      expect(bioFreshB.moduleIndex).toBe(0);
      expect(bioFreshB.tab).toBe('read');

      // Server-hydrated partial modules without localStorage resume jumps to first incomplete module
      const partialCompleted = new Array(18).fill(false);
      partialCompleted[0] = true;
      partialCompleted[1] = true;
      const hydratedBioB = resolveInitialLessonView({
        chapterId: 'bio_diversity',
        userScope: scopeB,
        totalModules: 18,
        validTabs: ['read', 'notes', 'formulas', 'concept_map', 'practice'],
        isCompleted: false,
        completedConcepts: partialCompleted,
      });
      expect(hydratedBioB.moduleIndex).toBe(2); // Module 3 (0-indexed 2)
      expect(hydratedBioB.reason).toBe('partial_resume');

      // Completed chapter resets cleanly to Module 1 on return unless deliberately revising
      const completedBioB = resolveInitialLessonView({
        chapterId: 'bio_diversity',
        userScope: scopeB,
        totalModules: 18,
        validTabs: ['read', 'notes', 'formulas', 'concept_map', 'practice'],
        isCompleted: true,
        completedConcepts: new Array(18).fill(true),
      });
      expect(completedBioB.moduleIndex).toBe(0);
      expect(completedBioB.reason).toBe('completed_reset');

      clearAllUserLessonStorage();
    });
  });

  test('parseSmartLessonRoute rejects foreign/unmatched topic overrides when opening Biology', () => {
    const validBioRoute = parseSmartLessonRoute(
      '/smart-lessons/bio_diversity?topic=lichen-pollution-indicator&question=bio_diversity-q3',
    );
    expect(validBioRoute.lessonId).toBe('bio_diversity');
    expect(validBioRoute.targetModule).toBe(7);

    // Foreign physics topic + stray module=7 param must NOT hijack bio_diversity onto Module 7
    const poisonedRoute = parseSmartLessonRoute(
      '/smart-lessons/bio_diversity?topic=significant-figures-counting&module=7',
    );
    expect(poisonedRoute.lessonId).toBe('bio_diversity');
    expect(poisonedRoute.targetModule).toBeNull();
    expect(poisonedRoute.targetAnchorId).toBeNull();
  });

  test('Module completion snapshot remains additive and accurate for 18-module bio_diversity', () => {
    const partial = resolveModuleCompletionSnapshot({
      totalModules: 18,
      isCompleted: false,
      localStates: [true, true, false],
    });
    expect(partial.completedCount).toBe(2);
    expect(partial.allModulesCompleted).toBe(false);

    const allDone = resolveModuleCompletionSnapshot({
      totalModules: 18,
      isCompleted: true,
    });
    expect(allDone.completedCount).toBe(18);
    expect(allDone.allModulesCompleted).toBe(true);
  });
});

describe('Phase 6.9 — Issue 3: Biology content accuracy across quiz bank and lesson modules', () => {
  test('All 6 named Biology inaccuracies/typos and answer-revealing stems are resolved', () => {
    const bio = getLessonContent('bio_diversity')!;
    const qMap = new Map(bio.quizQuestions.map((q) => [q.id, q]));

    // 1. Pinus & mycorrhizae: no overgeneralised "cannot germinate"; accurate uptake/establishment role
    const q7 = qMap.get('bio_diversity-q7')!;
    const q7Text = `${q7.question} ${q7.options.join(' ')} ${q7.explanation}`.toLowerCase();
    expect(q7Text).not.toContain('cannot germinate');
    expect(q7Text).not.toContain('fail to germinate');
    expect(q7Text).toContain('nutrient absorption');
    expect(q7Text).toContain('water uptake');
    expect(q7Text).toContain('seedling establishment');

    // 2. Lichens & SO2 pollution: explains species sensitivity and inter-species variation
    const q3 = qMap.get('bio_diversity-q3')!;
    expect(q3.explanation.toLowerCase()).toContain('sulphur dioxide');
    expect(q3.explanation.toLowerCase()).toContain('varies between species');

    // 3. Echinoderm ancestry: bilateral evolutionary ancestry + common deuterostome ancestry (no "chordate/bilateral ancestry")
    const q14 = qMap.get('bio_diversity-q14')!;
    expect(q14.explanation.toLowerCase()).not.toContain('chordate/bilateral ancestry');
    expect(q14.explanation.toLowerCase()).toContain('bilateral evolutionary ancestry');
    expect(q14.explanation.toLowerCase()).toContain('deuterostome ancestry');

    // 4. Vascular plant evolution: shared inheritance through vascular plant evolution
    const q6 = qMap.get('bio_diversity-q6')!;
    expect(q6.explanation.toLowerCase()).not.toContain('evolved vascular tissues later');
    expect(q6.explanation.toLowerCase()).toContain('inherited');
    expect(q6.explanation.toLowerCase()).toContain('vascular plant evolution');

    // 5. Spelling: Basidiomycetes (not Basidiodomycetes)
    const q17 = qMap.get('bio_diversity-q17')!;
    const q17All = `${q17.question} ${q17.options.join(' ')} ${q17.explanation}`;
    expect(q17All).not.toContain('Basidiodomycetes');
    expect(q17All).toContain('Basidiomycetes');

    // 6. Chordate vs non-chordate nerve cords: no sweeping claim that every non-chordate has ventral/solid/double
    const q8 = qMap.get('bio_diversity-q8')!;
    expect(q8.explanation.toLowerCase()).toContain('vary greatly across non-chordates');
    expect(q8.explanation.toLowerCase()).toContain('sponges');

    // Removed answer-revealing cues on q1, q5, q11
    expect(qMap.get('bio_diversity-q1')!.options[0]).not.toContain('Genus capitalized');
    expect(qMap.get('bio_diversity-q5')!.options[0]).not.toContain('sperm motility');
    expect(qMap.get('bio_diversity-q11')!.question.toLowerCase()).not.toContain('cnidarians');

    // Also inspect modified Biology TSX components directly on disk
    const root = path.resolve(import.meta.dir, '../src/components/smart-lessons/bio-diversity');
    const mod12 = fs.readFileSync(path.join(root, 'Module12Gymnosperms.tsx'), 'utf8');
    expect(mod12).not.toContain('depend obligatorily');
    expect(mod12).toContain('seedling establishment');

    const mod18 = fs.readFileSync(path.join(root, 'Module18Chordates.tsx'), 'utf8');
    expect(mod18).toContain('Absent in sponges');

    const zooDiag = fs.readFileSync(path.join(root, 'diagrams/ZoologyDiagrams.tsx'), 'utf8');
    expect(zooDiag).toContain('sponges lack a nervous system');
  });
});
