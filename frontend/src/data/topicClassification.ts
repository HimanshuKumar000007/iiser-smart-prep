export type TopicClassificationKey =
  | 'NEEDS_REVIEW'
  | 'REPEATED_SINGLE_QUESTION'
  | 'EARLY_STRENGTH'
  | 'DEVELOPING_WEAKNESS'
  | 'CONFIRMED_WEAKNESS'
  | 'RECENTLY_RECOVERED'
  | 'DEMONSTRATED_MASTERY';

export interface TopicClassificationBadge {
  key: TopicClassificationKey;
  label:
    | 'Needs review'
    | 'Repeated miss (1 question)'
    | 'Early strength'
    | 'Developing weakness'
    | 'Confirmed weakness'
    | 'Recently recovered'
    | 'Demonstrated mastery';
  shortDescription: string;
  tone: 'amber' | 'cyan' | 'orange' | 'rose' | 'teal' | 'emerald';
  isActionableWeakness: boolean;
}

export interface TopicClassificationInput {
  accuracy: number;
  questionsAttempted: number;
  uniqueQuestions?: number;
  repeatedSameQuestion?: boolean;
  attemptCount?: number;
  missedInLatest?: boolean;
  historicalOnly?: boolean;
  resolvedInLatestAttempt?: boolean;
}

/**
 * Classifies topic performance using both accuracy and sample-size evidence.
 * Prevents binary "weak"/"strong" judgments from a single question or tiny sample.
 */
export function classifyTopicPerformance(
  input: TopicClassificationInput
): TopicClassificationBadge {
  const accuracy = Number.isFinite(input.accuracy) ? input.accuracy : 0;
  const count = Math.max(0, Number(input.questionsAttempted) || 0);
  const distinctCount =
    input.uniqueQuestions !== undefined
      ? Math.max(0, Number(input.uniqueQuestions) || 0)
      : count;
  const attempts = Math.max(1, Number(input.attemptCount) || 1);
  const resolved = Boolean(input.historicalOnly || input.resolvedInLatestAttempt);

  if (resolved) {
    return {
      key: 'RECENTLY_RECOVERED',
      label: 'Recently recovered',
      shortDescription: 'Previously missed, but answered correctly in your latest check. Revisit once during spaced revision.',
      tone: 'teal',
      isActionableWeakness: false,
    };
  }

  const isRepeatedSingleQuestion = Boolean(
    input.repeatedSameQuestion || (distinctCount <= 1 && count >= 2 && accuracy < 100)
  );
  if (isRepeatedSingleQuestion) {
    return {
      key: 'REPEATED_SINGLE_QUESTION',
      label: 'Repeated miss (1 question)',
      shortDescription: `Missed the same question across ${count} responses — review the concept and verify recovery on a fresh question.`,
      tone: 'orange',
      isActionableWeakness: true,
    };
  }

  // Single-question or minimal evidence (< 3 responses and <= 1 quiz attempt)
  if (count < 3 && attempts < 2) {
    if (accuracy >= 80 && !input.missedInLatest) {
      return {
        key: 'EARLY_STRENGTH',
        label: 'Early strength',
        shortDescription: `Good initial accuracy on a small sample (${count} question${count === 1 ? '' : 's'}). Confirm with future checks.`,
        tone: 'cyan',
        isActionableWeakness: false,
      };
    }

    return {
      key: 'NEEDS_REVIEW',
      label: 'Needs review',
      shortDescription:
        count <= 1
          ? 'Missed in a 1-question check — review this concept and confirm with more practice.'
          : `Missed in a small sample (${count} questions) — review before judging long-term mastery.`,
      tone: 'amber',
      isActionableWeakness: true,
    };
  }

  // Repeated or multi-question evidence
  if (accuracy >= 85 && !input.missedInLatest && distinctCount >= 2) {
    return {
      key: 'DEMONSTRATED_MASTERY',
      label: 'Demonstrated mastery',
      shortDescription: `Consistent accuracy (${Math.round(accuracy)}%) across ${distinctCount} distinct questions.`,
      tone: 'emerald',
      isActionableWeakness: false,
    };
  }

  if (accuracy < 60 && distinctCount >= 2 && (attempts >= 2 || count >= 3)) {
    return {
      key: 'CONFIRMED_WEAKNESS',
      label: 'Confirmed weakness',
      shortDescription: `Recurring errors across ${distinctCount} distinct questions (${Math.round(accuracy)}% accuracy). Prioritise concept revision.`,
      tone: 'rose',
      isActionableWeakness: true,
    };
  }

  if (accuracy < 85 || input.missedInLatest) {
    return {
      key: 'DEVELOPING_WEAKNESS',
      label: 'Developing weakness',
      shortDescription: `Inconsistent performance (${Math.round(accuracy)}% across ${count} responses). Practise targeted problems.`,
      tone: 'orange',
      isActionableWeakness: true,
    };
  }

  return {
    key: 'EARLY_STRENGTH',
    label: 'Early strength',
    shortDescription: 'Positive initial trend across recent problems.',
    tone: 'cyan',
    isActionableWeakness: false,
  };
}

/**
 * Summarises a quiz attempt's topic map into evidence-sensitive bucket counts
 * so post-quiz headers never label a 1-question miss as a chronic "weak" area.
 */
export function summarizeQuizTopicsByEvidence(
  topics: Array<{
    topicId: string;
    total: number;
    correct: number;
    accuracy: number;
  }>
): {
  needsReviewCount: number;
  developingWeaknessCount: number;
  confirmedWeaknessCount: number;
  earlyStrengthCount: number;
  demonstratedMasteryCount: number;
} {
  let needsReviewCount = 0;
  let developingWeaknessCount = 0;
  let confirmedWeaknessCount = 0;
  let earlyStrengthCount = 0;
  let demonstratedMasteryCount = 0;

  for (const t of topics) {
    const cls = classifyTopicPerformance({
      accuracy: t.accuracy,
      questionsAttempted: t.total,
      attemptCount: 1,
      missedInLatest: t.correct < t.total,
    });
    if (cls.key === 'NEEDS_REVIEW') needsReviewCount += 1;
    else if (cls.key === 'DEVELOPING_WEAKNESS') developingWeaknessCount += 1;
    else if (cls.key === 'CONFIRMED_WEAKNESS') confirmedWeaknessCount += 1;
    else if (cls.key === 'EARLY_STRENGTH') earlyStrengthCount += 1;
    else if (cls.key === 'DEMONSTRATED_MASTERY') demonstratedMasteryCount += 1;
  }

  return {
    needsReviewCount,
    developingWeaknessCount,
    confirmedWeaknessCount,
    earlyStrengthCount,
    demonstratedMasteryCount,
  };
}
