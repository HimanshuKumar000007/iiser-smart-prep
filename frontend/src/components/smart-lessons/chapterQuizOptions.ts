/**
 * Central option-shuffling and stable-option-ID engine for all Smart Lesson
 * chapter quizzes across Physics, Chemistry, Mathematics, and Biology.
 *
 * Canonical indices (`0..n-1`) and stable option IDs (`<questionId>::opt_<n>`)
 * always remain tied to the authoritative question definition so backend
 * grading, historical attempts, and weakness/mastery analytics never break
 * regardless of display order.
 */

export type OptionLetter = 'A' | 'B' | 'C' | 'D';

export interface QuizQuestionOptionLike {
  id: string;
  options: readonly string[];
  correctAnswerIndex?: number;
}

export interface QuizQuestionOptionEntry {
  displayIndex: number;
  canonicalIndex: number;
  optionId: string;
  text: string;
  label: OptionLetter;
}

export interface AttemptOptionPlan {
  attemptSeed: string;
  ordersByQuestionId: Record<string, number[]>;
}

const OPTION_LETTERS: readonly OptionLetter[] = ['A', 'B', 'C', 'D'];

const SPECIAL_OPTION_PATTERN =
  /\b(all\s+of\s+(?:the\s+)?above|none\s+of\s+(?:the\s+)?above|all\s+of\s+these|none\s+of\s+these|both\s+(?:\(?[a-d1-4]\)?\s*(?:and|&|,)\s*\(?[a-d1-4]\)?|statements)|neither\s+\(?[a-d1-4]\)?\s*nor\s+\(?[a-d1-4]\)?|only\s+(?:option\s*)?\(?[a-d]\)?\b|option\s*\(?[a-d]\)?)/i;

let seedCounter = 0;

function fnv1a32(input: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

function createMulberry32(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffleInPlace<T>(items: T[], nextRand: () => number): T[] {
  for (let i = items.length - 1; i > 0; i -= 1) {
    const j = Math.floor(nextRand() * (i + 1));
    const tmp = items[i];
    items[i] = items[j];
    items[j] = tmp;
  }
  return items;
}

export function getOptionLabel(index: number): OptionLetter {
  return OPTION_LETTERS[index] ?? 'A';
}

export function getOptionId(questionId: string, canonicalIndex: number): string {
  return `${String(questionId || '').trim()}::opt_${canonicalIndex}`;
}

export function parseCanonicalIndexFromOptionId(
  optionId: unknown,
  expectedQuestionId?: string,
): number | null {
  if (typeof optionId !== 'string') return null;
  const trimmed = optionId.trim();
  const match = trimmed.match(/^(.*)::opt_(\d+)$/);
  if (!match) return null;
  if (expectedQuestionId && match[1] !== expectedQuestionId) {
    return null;
  }
  const idx = Number.parseInt(match[2], 10);
  return Number.isInteger(idx) && idx >= 0 ? idx : null;
}

export function isSpecialOptionQuestion(question: Pick<QuizQuestionOptionLike, 'options'>): boolean {
  if (!question || !Array.isArray(question.options) || question.options.length < 2) {
    return true;
  }
  return question.options.some((opt) => SPECIAL_OPTION_PATTERN.test(String(opt || '')));
}

export function createIdentityOrder(optionCount: number): number[] {
  return Array.from({ length: Math.max(0, optionCount) }, (_, idx) => idx);
}

export function sanitizeOptionOrder(order: unknown, optionCount: number): number[] | null {
  if (!Array.isArray(order) || order.length !== optionCount || optionCount <= 0) {
    return null;
  }
  const seen = new Set<number>();
  const cleaned: number[] = [];
  for (const raw of order) {
    const num = typeof raw === 'number' ? raw : Number(raw);
    if (!Number.isInteger(num) || num < 0 || num >= optionCount || seen.has(num)) {
      return null;
    }
    seen.add(num);
    cleaned.push(num);
  }
  return cleaned;
}

export function createAttemptSeed(userId: string, chapterId: string, salt?: string): string {
  seedCounter = (seedCounter + 1) % 100000;
  const entropy =
    typeof globalThis !== 'undefined' &&
    globalThis.crypto &&
    typeof globalThis.crypto.randomUUID === 'function'
      ? globalThis.crypto.randomUUID()
      : `${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
  const safeUser = String(userId || 'anon').trim().toLowerCase() || 'anon';
  const safeChapter = String(chapterId || 'chapter').trim().toLowerCase() || 'chapter';
  return [safeUser, safeChapter, entropy, String(seedCounter), salt || ''].filter(Boolean).join(':');
}

function breaksAdjacentStreakOrCycle(slots: number[]): boolean {
  for (let i = 2; i < slots.length; i += 1) {
    if (slots[i] === slots[i - 1] && slots[i - 1] === slots[i - 2]) {
      return true;
    }
  }
  // Reject 4-step repeating staircase (e.g. A, B, C, D, A, B, C, D) over >= 8 items
  if (slots.length >= 8) {
    let staircaseCount = 0;
    for (let i = 1; i < slots.length; i += 1) {
      if ((slots[i - 1] + 1) % 4 === slots[i]) {
        staircaseCount += 1;
      }
    }
    if (staircaseCount >= slots.length - 2) {
      return true;
    }
  }
  return false;
}

function buildBalancedCorrectDisplaySlots(count: number, nextRand: () => number): number[] {
  if (count <= 0) return [];
  const startOffset = Math.floor(nextRand() * 4);
  const pool: number[] = [];
  for (let i = 0; i < count; i += 1) {
    pool.push((i + startOffset) % 4);
  }
  shuffleInPlace(pool, nextRand);

  if (count >= 4) {
    // Greedy pass to eliminate >2 consecutive identical display slots while preserving counts
    for (let attempt = 0; attempt < 24 && breaksAdjacentStreakOrCycle(pool); attempt += 1) {
      let fixedAny = false;
      for (let i = 2; i < pool.length; i += 1) {
        if (pool[i] === pool[i - 1] && pool[i - 1] === pool[i - 2]) {
          const swapCandidates: number[] = [];
          for (let j = 0; j < pool.length; j += 1) {
            if (pool[j] !== pool[i]) swapCandidates.push(j);
          }
          if (swapCandidates.length > 0) {
            const pick = swapCandidates[Math.floor(nextRand() * swapCandidates.length)];
            const tmp = pool[i];
            pool[i] = pool[pick];
            pool[pick] = tmp;
            fixedAny = true;
          }
        }
      }
      if (!fixedAny) {
        shuffleInPlace(pool, nextRand);
      }
    }
  }
  return pool;
}

/**
 * Generates an attempt-scoped map of `questionId -> canonicalIndex[]` where
 * index `displayIdx` holds which canonical option (`0..n-1`) should be shown
 * at display position `displayIdx`.
 */
export function buildAttemptOptionPlan(
  questions: readonly QuizQuestionOptionLike[],
  attemptSeed: string,
  existingOrders?: Record<string, number[]> | null,
): AttemptOptionPlan {
  const nextRand = createMulberry32(fnv1a32(attemptSeed));
  const ordersByQuestionId: Record<string, number[]> = {};

  const shuffleableQuestions = questions.filter((q) => {
    if (!q || !q.id || !Array.isArray(q.options) || q.options.length < 2) return false;
    if (isSpecialOptionQuestion(q)) return false;
    const validCorrect =
      typeof q.correctAnswerIndex === 'number' &&
      Number.isInteger(q.correctAnswerIndex) &&
      q.correctAnswerIndex >= 0 &&
      q.correctAnswerIndex < q.options.length;
    return validCorrect;
  });

  const balancedSlots = buildBalancedCorrectDisplaySlots(shuffleableQuestions.length, nextRand);
  const targetSlotByQuestionId = new Map<string, number>();
  shuffleableQuestions.forEach((q, idx) => {
    targetSlotByQuestionId.set(q.id, balancedSlots[idx] % q.options.length);
  });

  for (const question of questions) {
    if (!question || !question.id || !Array.isArray(question.options)) continue;
    const optCount = question.options.length;
    const preserved = existingOrders ? sanitizeOptionOrder(existingOrders[question.id], optCount) : null;
    if (preserved) {
      ordersByQuestionId[question.id] = preserved;
      continue;
    }

    if (isSpecialOptionQuestion(question) || !targetSlotByQuestionId.has(question.id)) {
      ordersByQuestionId[question.id] = createIdentityOrder(optCount);
      continue;
    }

    const correctIdx = question.correctAnswerIndex as number;
    const targetDisplaySlot = targetSlotByQuestionId.get(question.id) ?? 0;
    const distractors = createIdentityOrder(optCount).filter((idx) => idx !== correctIdx);
    shuffleInPlace(distractors, nextRand);

    const order = new Array<number>(optCount);
    order[targetDisplaySlot] = correctIdx;
    let distractorPtr = 0;
    for (let displayIdx = 0; displayIdx < optCount; displayIdx += 1) {
      if (displayIdx === targetDisplaySlot) continue;
      order[displayIdx] = distractors[distractorPtr];
      distractorPtr += 1;
    }
    ordersByQuestionId[question.id] = order;
  }

  return { attemptSeed, ordersByQuestionId };
}

export function toCanonicalIndex(
  order: readonly number[] | undefined,
  displayIndex: number,
  optionCount: number,
): number | null {
  if (!Number.isInteger(displayIndex) || displayIndex < 0 || displayIndex >= optionCount) {
    return null;
  }
  const clean = sanitizeOptionOrder(order, optionCount);
  if (!clean) return displayIndex;
  return clean[displayIndex];
}

export function toDisplayIndex(
  order: readonly number[] | undefined,
  canonicalIndex: number,
  optionCount: number,
): number | null {
  if (!Number.isInteger(canonicalIndex) || canonicalIndex < 0 || canonicalIndex >= optionCount) {
    return null;
  }
  const clean = sanitizeOptionOrder(order, optionCount);
  if (!clean) return canonicalIndex;
  const idx = clean.indexOf(canonicalIndex);
  return idx >= 0 ? idx : canonicalIndex;
}

export function getQuestionDisplayEntries(
  question: Pick<QuizQuestionOptionLike, 'id' | 'options'>,
  order?: readonly number[],
): QuizQuestionOptionEntry[] {
  const options = Array.isArray(question?.options) ? question.options : [];
  const cleanOrder = sanitizeOptionOrder(order, options.length) ?? createIdentityOrder(options.length);
  return cleanOrder.map((canonicalIndex, displayIndex) => ({
    displayIndex,
    canonicalIndex,
    optionId: getOptionId(question.id, canonicalIndex),
    text: String(options[canonicalIndex] ?? ''),
    label: getOptionLabel(displayIndex),
  }));
}
