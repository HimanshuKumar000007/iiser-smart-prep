import React, { useState } from 'react';
import { HelpCircle, ChevronRight, RotateCcw, CheckCircle2 } from 'lucide-react';
import { InlineMath } from '../../MathView';

interface DecisionStep {
  id: string;
  question: string;
  clarification: string;
  yesNext: string;
  noNext: string;
}

interface StrategyConclusion {
  name: string;
  formulaLatex: string;
  whenToUse: string;
  example: string;
}

const STEPS: Record<string, DecisionStep> = {
  start: {
    id: 'start',
    question: '1. Does the ORDER of objects matter?',
    clarification: 'Positions, ranks, sequence, word letters, digit numbers vs mere groups/teams.',
    yesNext: 'q_rep_perm',
    noNext: 'q_identical_comb',
  },
  q_rep_perm: {
    id: 'q_rep_perm',
    question: '2. Is unrestricted REPETITION allowed for positions?',
    clarification: 'Each slot can independently reuse any of the symbols (e.g. PIN code, telephone digits).',
    yesNext: 'res_power',
    noNext: 'q_identical_perm',
  },
  q_identical_perm: {
    id: 'q_identical_perm',
    question: '3. Are there groups of IDENTICAL objects?',
    clarification: 'Anagrams with repeated letters (e.g. BANANA), coloured flags of identical shades.',
    yesNext: 'res_multinomial',
    noNext: 'q_circular',
  },
  q_circular: {
    id: 'q_circular',
    question: '4. Is the arrangement in a closed CIRCLE / loop?',
    clarification: 'Round dining table, bracelet, necklace without numbered chairs.',
    yesNext: 'res_circular',
    noNext: 'q_restrictions',
  },
  q_restrictions: {
    id: 'q_restrictions',
    question: '5. Are there RESTRICTIONS (Together or Separated)?',
    clarification: 'Must certain items stay glued together, or must no two be adjacent?',
    yesNext: 'res_restricted',
    noNext: 'res_linear_perm',
  },
  q_identical_comb: {
    id: 'q_identical_comb',
    question: '2. Are you distributing IDENTICAL items into distinct buckets?',
    clarification: 'Stars & Bars (Beggar method): distributing coins/candies to children, non-negative integer solutions.',
    yesNext: 'res_stars_bars',
    noNext: 'q_group_sizes',
  },
  q_group_sizes: {
    id: 'q_group_sizes',
    question: '3. Are you dividing distinct items into UNLABELLED equal-sized piles?',
    clarification: 'Dividing 12 students into 3 teams of 4 without team names A, B, C.',
    yesNext: 'res_group_partition',
    noNext: 'res_standard_comb',
  },
};

const CONCLUSIONS: Record<string, StrategyConclusion> = {
  res_power: {
    name: 'Exponential Product Rule',
    formulaLatex: 'n^r',
    whenToUse: 'r ordered positions with free reuse from pool of n choices.',
    example: '4-letter password from {a, b, c} with repetition = 3⁴ = 81.',
  },
  res_multinomial: {
    name: 'Multinomial Anagram Division',
    formulaLatex: '\\frac{n!}{p! q! r! \\dots}',
    whenToUse: 'Arranging all n objects where p are of kind 1, q of kind 2, etc.',
    example: 'BANANA: 6! / (1! 3! 2!) = 60.',
  },
  res_circular: {
    name: 'Circular Permutations',
    formulaLatex: '(n - 1)! \\quad \\left(\\text{or } \\frac{(n-1)!}{2} \\text{ for necklaces}\\right)',
    whenToUse: 'Relative seating where rotation leaves order unchanged.',
    example: '5 people at a round table = (5 − 1)! = 24.',
  },
  res_restricted: {
    name: 'Block Method / Gap Method',
    formulaLatex: '\\text{Together: } (n - k + 1)! \\times k! \\qquad \\text{Separated: } n! \\times {}^{n+1}C_m \\times m!',
    whenToUse: 'Glue together into 1 bundle, or insert into gaps created by unrestricted items.',
    example: 'Boys & girls separated: seat boys first, girls in gaps.',
  },
  res_linear_perm: {
    name: 'Linear Permutation of Distinct Items',
    formulaLatex: '{}^n P_r = \\frac{n!}{(n - r)!}',
    whenToUse: 'Selecting and ordering r items out of n distinct items without repetition.',
    example: 'Assigning 1st, 2nd, 3rd ranks among 10 competitors = ¹⁰P₃ = 720.',
  },
  res_stars_bars: {
    name: 'Stars and Bars (Beggar Method)',
    formulaLatex: 'x_1 + \\dots + x_r = n \\implies {}^{n + r - 1}C_{r - 1} \\; (x_i \\ge 0)',
    whenToUse: 'Distributing n identical items into r distinct groups (empty allowed).',
    example: '10 identical apples to 3 children = C(10+3−1, 3−1) = ¹²C₂ = 66.',
  },
  res_group_partition: {
    name: 'Equal-Sized Group Partitioning',
    formulaLatex: '\\frac{n!}{(r!)^k k!}',
    whenToUse: 'Dividing n = k·r distinct items into k unlabelled groups of size r each.',
    example: 'Divide 6 cards into 3 unlabelled pairs = 6! / ((2!)³ 3!) = 15.',
  },
  res_standard_comb: {
    name: 'Standard Combination',
    formulaLatex: '{}^n C_r = \\frac{n!}{r!(n - r)!}',
    whenToUse: 'Unordered team/committee selection of r distinct items from n.',
    example: 'Choosing 5 players out of 11 = ¹¹C₅ = 462.',
  },
};

export const CountingDecisionTreeVisual: React.FC = () => {
  const [currentStepId, setCurrentStepId] = useState<string>('start');
  const [path, setPath] = useState<string[]>(['start']);

  const currentStep = STEPS[currentStepId];
  const conclusion = CONCLUSIONS[currentStepId];

  const handleChoice = (nextId: string) => {
    setPath((prev) => [...prev, nextId]);
    setCurrentStepId(nextId);
  };

  const handleReset = () => {
    setCurrentStepId('start');
    setPath(['start']);
  };

  return (
    <div className="p-4 rounded-xl bg-[#050814] border border-amber-500/30 space-y-4 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300 font-bold block">
            Counting Strategy Decision Tree (Master Problem-Solving Guide)
          </span>
          <span className="text-[11px] text-white/60">
            Follow the diagnostic questions to identify the correct counting formula for any IAT problem.
          </span>
        </div>

        <button
          onClick={handleReset}
          className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-white/80 flex items-center gap-1 self-start sm:self-auto cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset tree
        </button>
      </div>

      {/* Breadcrumb Path */}
      <div className="flex flex-wrap items-center gap-1 text-[11px] font-mono text-white/50">
        <span>Path:</span>
        {path.map((nodeId, idx) => (
          <React.Fragment key={idx}>
            <span className="text-cyan-300">{STEPS[nodeId]?.question.split('.')[0] || 'Conclusion'}</span>
            {idx < path.length - 1 && <ChevronRight className="w-3 h-3 text-white/30" />}
          </React.Fragment>
        ))}
      </div>

      {conclusion ? (
        /* Conclusion Card */
        <div className="p-5 rounded-2xl bg-[#090D22] border border-emerald-500/40 space-y-3">
          <div className="flex items-center gap-2 text-emerald-300">
            <CheckCircle2 className="w-5 h-5" />
            <h4 className="text-base font-bold font-heading text-white">{conclusion.name}</h4>
          </div>

          <div className="p-3 rounded-xl bg-[#050814] border border-white/10 text-center">
            <InlineMath math={conclusion.formulaLatex} />
          </div>

          <div className="space-y-1 text-xs text-white/80 font-sans">
            <div>
              <strong className="text-amber-300 font-mono">When to use:</strong> {conclusion.whenToUse}
            </div>
            <div>
              <strong className="text-cyan-300 font-mono">Exam Illustration:</strong> {conclusion.example}
            </div>
          </div>
        </div>
      ) : (
        /* Question Card */
        <div className="p-5 rounded-2xl bg-[#090D22] border border-white/10 space-y-4">
          <div className="space-y-1">
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              {currentStep.question}
            </h4>
            <p className="text-xs text-white/60 font-sans">{currentStep.clarification}</p>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <button
              onClick={() => handleChoice(currentStep.yesNext)}
              className="p-3 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/40 text-emerald-200 font-mono font-bold text-xs sm:text-sm transition cursor-pointer text-center"
            >
              YES →
            </button>
            <button
              onClick={() => handleChoice(currentStep.noNext)}
              className="p-3 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/40 text-rose-200 font-mono font-bold text-xs sm:text-sm transition cursor-pointer text-center"
            >
              NO →
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
