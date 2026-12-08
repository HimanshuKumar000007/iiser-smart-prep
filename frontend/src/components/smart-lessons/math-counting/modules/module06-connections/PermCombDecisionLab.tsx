import React, { useState } from 'react';
import { GitPullRequest, RefreshCw, Sparkles, HelpCircle, ArrowRight, CheckCircle2, Star, Zap } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';

// Helper for combinations nCr
function computeNCr(n: number, r: number): number {
  if (r < 0 || r > n) return 0;
  if (r === 0 || r === n) return 1;
  const k = Math.min(r, n - r);
  let c = 1;
  for (let i = 1; i <= k; i++) c = (c * (n - i + 1)) / i;
  return Math.round(c);
}

// Factorial helper
function factorialNum(n: number): number {
  if (n <= 1) return 1;
  let res = 1;
  for (let i = 2; i <= n; i++) res *= i;
  return res;
}

// Derangements Dn
function computeDerangement(n: number): number {
  if (n === 0) return 1;
  if (n === 1) return 0;
  if (n === 2) return 1;
  let dPrev2 = 0;
  let dPrev1 = 1;
  let current = 1;
  for (let i = 3; i <= n; i++) {
    current = (i - 1) * (dPrev1 + dPrev2);
    dPrev2 = dPrev1;
    dPrev1 = current;
  }
  return current;
}

interface Scenario {
  title: string;
  orderMatters: boolean;
  repetitionAllowed: boolean;
  allDistinct: boolean;
  explanation: string;
  formula: string;
}

const PRESET_SCENARIOS: Scenario[] = [
  {
    title: 'Selecting a 3-person delegation from 10 students',
    orderMatters: false,
    repetitionAllowed: false,
    allDistinct: true,
    explanation: 'Order does not matter (a team is an unordered set), no student can be chosen twice. Use combinations ⁿCᵣ.',
    formula: '{}^{10}C_3 = \\frac{10 \\times 9 \\times 8}{6} = 120',
  },
  {
    title: 'Awarding Gold, Silver, and Bronze medals among 8 runners',
    orderMatters: true,
    repetitionAllowed: false,
    allDistinct: true,
    explanation: 'Order matters (Gold ≠ Silver), and one runner cannot win two medals. Use permutations ⁿPᵣ.',
    formula: '{}^{8}P_3 = 8 \\times 7 \\times 6 = 336',
  },
  {
    title: 'Creating a 4-digit ATM PIN from digits 0-9',
    orderMatters: true,
    repetitionAllowed: true,
    allDistinct: true,
    explanation: 'Order matters (1234 ≠ 4321), and digits can be repeated. Use nʳ.',
    formula: '10^4 = 10,000',
  },
  {
    title: 'Distributing 10 identical candies among 3 children (each child gets ≥ 0)',
    orderMatters: false,
    repetitionAllowed: true,
    allDistinct: false,
    explanation: 'Candies are identical. This is a non-negative integer solution: x₁ + x₂ + x₃ = 10. Use Stars & Bars ⁿ⁺ʳ⁻¹Cᵣ₋₁.',
    formula: '{}^{10 + 3 - 1}C_{3 - 1} = {}^{12}C_2 = 66',
  },
  {
    title: 'Arranging the letters of the word SUCCESS',
    orderMatters: true,
    repetitionAllowed: false,
    allDistinct: false,
    explanation: 'Order matters, but the 3 S\'s and 2 C\'s are identical letters. Use Multinomial n! / (p₁! p₂!).',
    formula: '\\frac{7!}{3! \\times 2!} = \\frac{5040}{12} = 420',
  },
  {
    title: '4 people picking up their hats in the dark (no one gets their own)',
    orderMatters: true,
    repetitionAllowed: false,
    allDistinct: true,
    explanation: 'Complete mismatch of all elements to their original positions. Use Derangements D₄.',
    formula: 'D_4 = 4! \\left(1 - 1 + \\frac{1}{2} - \\frac{1}{6} + \\frac{1}{24}\\right) = 9',
  },
];

export function PermCombDecisionLab() {
  const [activeTab, setActiveTab] = useState<'wizard' | 'stars_bars' | 'derangements'>('wizard');

  // Wizard States
  const [orderMatters, setOrderMatters] = useState<boolean>(false);
  const [repetitionAllowed, setRepetitionAllowed] = useState<boolean>(false);
  const [allDistinct, setAllDistinct] = useState<boolean>(true);
  const [selectedScenarioIdx, setSelectedScenarioIdx] = useState<number | null>(0);

  // Stars and Bars States
  const [candiesN, setCandiesN] = useState<number>(6);
  const [recipientsR, setRecipientsR] = useState<number>(3);
  const [isPositiveOnly, setIsPositiveOnly] = useState<boolean>(false);

  // Derangements State
  const [derangeN, setDerangeN] = useState<number>(4);

  const handleApplyScenario = (idx: number) => {
    setSelectedScenarioIdx(idx);
    const sc = PRESET_SCENARIOS[idx];
    setOrderMatters(sc.orderMatters);
    setRepetitionAllowed(sc.repetitionAllowed);
    setAllDistinct(sc.allDistinct);
  };

  const handleReset = () => {
    setActiveTab('wizard');
    handleApplyScenario(0);
    setCandiesN(6);
    setRecipientsR(3);
    setIsPositiveOnly(false);
    setDerangeN(4);
  };

  // Determine Recommended Formula
  const getRecommendation = () => {
    if (orderMatters) {
      if (repetitionAllowed) {
        return {
          name: 'Permutations with Repetition',
          formula: 'n^r',
          desc: 'Order matters, and items can be reused indefinitely. Each of the r slots independently has n choices.',
        };
      }
      if (!allDistinct) {
        return {
          name: 'Multinomial Permutations (Identical Items)',
          formula: '\\frac{n!}{p_1! \\, p_2! \\, \\dots \\, p_k!}',
          desc: 'Linear arrangement of n items where some are identical to each other.',
        };
      }
      return {
        name: 'Standard Permutations',
        formula: '{}^n P_r = \\frac{n!}{(n - r)!}',
        desc: 'Arranging r distinct objects from n in a specific linear sequence.',
      };
    } else {
      if (repetitionAllowed || !allDistinct) {
        return {
          name: "Stars & Bars (Beggar's Method / Combinations with Repetition)",
          formula: '{}^{n + r - 1}C_{r - 1} \\text{ (for } x_i \\ge 0 \\text{)} \\quad \\text{or} \\quad {}^{n - 1}C_{r - 1} \\text{ (for } x_i \\ge 1 \\text{)}',
          desc: 'Distributing n identical items among r distinct bins or non-negative integer partitions.',
        };
      }
      return {
        name: 'Standard Combinations',
        formula: '{}^n C_r = \\frac{n!}{r! \\, (n - r)!}',
        desc: 'Unordered selection of r distinct objects from a collection of n.',
      };
    }
  };

  const rec = getRecommendation();

  // Stars and Bars Calculation
  const totalStars = candiesN;
  const totalBars = recipientsR - 1;
  const starsBarsSolutions = isPositiveOnly
    ? (candiesN >= recipientsR ? computeNCr(candiesN - 1, recipientsR - 1) : 0)
    : computeNCr(candiesN + recipientsR - 1, recipientsR - 1);

  // Derangements Calculation
  const derangeWays = computeDerangement(derangeN);
  const derangeTotalPerms = factorialNum(derangeN);
  const derangeProb = (derangeWays / derangeTotalPerms).toFixed(5);

  return (
    <div className="my-6 rounded-2xl bg-[#090D22] border border-amber-500/20 overflow-hidden shadow-2xl">
      {/* Header */}
      <div className="p-4 sm:p-5 bg-gradient-to-r from-amber-500/15 via-cyan-500/10 to-transparent border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center justify-center">
            <GitPullRequest className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold block">
              High-Yield Priority Laboratory
            </span>
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Permutation vs Combination Master Decision Wizard
            </h4>
          </div>
        </div>

        <button
          onClick={handleReset}
          className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 hover:text-white transition-colors cursor-pointer"
          title="Reset"
        >
          <RefreshCw className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="p-4 sm:p-6 space-y-5">
        {/* Sub-Tabs */}
        <div className="flex flex-wrap items-center gap-2 p-1 rounded-xl bg-[#060918] border border-white/10">
          <button
            onClick={() => setActiveTab('wizard')}
            className={`px-3 py-1.5 rounded-lg text-xs font-heading font-bold transition-all cursor-pointer ${
              activeTab === 'wizard'
                ? 'bg-amber-500 text-black shadow-md'
                : 'text-white/60 hover:text-white'
            }`}
          >
            1. Master Decision Wizard
          </button>
          <button
            onClick={() => setActiveTab('stars_bars')}
            className={`px-3 py-1.5 rounded-lg text-xs font-heading font-bold transition-all cursor-pointer ${
              activeTab === 'stars_bars'
                ? 'bg-cyan-500 text-black shadow-md'
                : 'text-white/60 hover:text-white'
            }`}
          >
            2. Stars & Bars (Beggar&apos;s Method)
          </button>
          <button
            onClick={() => setActiveTab('derangements')}
            className={`px-3 py-1.5 rounded-lg text-xs font-heading font-bold transition-all cursor-pointer ${
              activeTab === 'derangements'
                ? 'bg-emerald-500 text-black shadow-md'
                : 'text-white/60 hover:text-white'
            }`}
          >
            3. Derangements Simulator (Dₙ)
          </button>
        </div>

        {/* Tab 1: Master Decision Wizard */}
        {activeTab === 'wizard' && (
          <div className="space-y-5">
            {/* Real Exam Scenario Presets */}
            <div className="space-y-2">
              <span className="text-xs font-mono uppercase text-white/50 block font-bold">
                Test with Real Exam Scenarios:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                {PRESET_SCENARIOS.map((sc, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleApplyScenario(idx)}
                    className={`p-2.5 rounded-xl text-left border text-xs transition-all cursor-pointer ${
                      selectedScenarioIdx === idx
                        ? 'bg-amber-500/20 border-amber-500/50 text-amber-200 shadow-sm'
                        : 'bg-[#060918] border-white/5 text-white/70 hover:text-white hover:border-white/15'
                    }`}
                  >
                    <span className="font-bold line-clamp-1">{sc.title}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Guided Decision Questions */}
            <div className="p-4 rounded-xl bg-[#060918] border border-white/5 space-y-4">
              <span className="text-xs font-mono uppercase text-amber-400 font-bold block">
                Answer the 3 Cardinal Combinatorial Questions:
              </span>

              <div className="space-y-3">
                {/* Question 1: Order */}
                <div className="p-3 rounded-lg bg-black/40 border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="space-y-0.5">
                    <span className="text-xs font-bold text-white">Q1: Does the order of items matter?</span>
                    <p className="text-[11px] text-white/50">Does (A, B) generate a different result than (B, A)?</p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      onClick={() => { setOrderMatters(true); setSelectedScenarioIdx(null); }}
                      className={`px-3 py-1 rounded text-xs font-mono font-bold cursor-pointer transition-colors ${
                        orderMatters
                          ? 'bg-amber-500 text-black'
                          : 'bg-white/5 text-white/60 hover:text-white'
                      }`}
                    >
                      YES (Permutation)
                    </button>
                    <button
                      onClick={() => { setOrderMatters(false); setSelectedScenarioIdx(null); }}
                      className={`px-3 py-1 rounded text-xs font-mono font-bold cursor-pointer transition-colors ${
                        !orderMatters
                          ? 'bg-cyan-500 text-black'
                          : 'bg-white/5 text-white/60 hover:text-white'
                      }`}
                    >
                      NO (Combination)
                    </button>
                  </div>
                </div>

                {/* Question 2: Repetition */}
                <div className="p-3 rounded-lg bg-black/40 border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="space-y-0.5">
                    <span className="text-xs font-bold text-white">Q2: Is repetition allowed?</span>
                    <p className="text-[11px] text-white/50">Can the same item or digit be chosen multiple times?</p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      onClick={() => { setRepetitionAllowed(true); setSelectedScenarioIdx(null); }}
                      className={`px-3 py-1 rounded text-xs font-mono font-bold cursor-pointer transition-colors ${
                        repetitionAllowed
                          ? 'bg-amber-500 text-black'
                          : 'bg-white/5 text-white/60 hover:text-white'
                      }`}
                    >
                      YES (With Repetition)
                    </button>
                    <button
                      onClick={() => { setRepetitionAllowed(false); setSelectedScenarioIdx(null); }}
                      className={`px-3 py-1 rounded text-xs font-mono font-bold cursor-pointer transition-colors ${
                        !repetitionAllowed
                          ? 'bg-cyan-500 text-black'
                          : 'bg-white/5 text-white/60 hover:text-white'
                      }`}
                    >
                      NO (Distinct slots)
                    </button>
                  </div>
                </div>

                {/* Question 3: Distinctness */}
                <div className="p-3 rounded-lg bg-black/40 border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="space-y-0.5">
                    <span className="text-xs font-bold text-white">Q3: Are all source items distinct?</span>
                    <p className="text-[11px] text-white/50">Are all items distinct, or are some items identical (e.g. repeated letters, identical coins)?</p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      onClick={() => { setAllDistinct(true); setSelectedScenarioIdx(null); }}
                      className={`px-3 py-1 rounded text-xs font-mono font-bold cursor-pointer transition-colors ${
                        allDistinct
                          ? 'bg-amber-500 text-black'
                          : 'bg-white/5 text-white/60 hover:text-white'
                      }`}
                    >
                      YES (All Distinct)
                    </button>
                    <button
                      onClick={() => { setAllDistinct(false); setSelectedScenarioIdx(null); }}
                      className={`px-3 py-1 rounded text-xs font-mono font-bold cursor-pointer transition-colors ${
                        !allDistinct
                          ? 'bg-cyan-500 text-black'
                          : 'bg-white/5 text-white/60 hover:text-white'
                      }`}
                    >
                      NO (Some Identical)
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Output Recommendation Card */}
            <div className="p-4 sm:p-5 rounded-xl bg-gradient-to-r from-amber-500/15 via-cyan-500/10 to-transparent border border-amber-500/30 space-y-3">
              <div className="flex items-center gap-2 text-amber-300">
                <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0" />
                <h5 className="font-heading font-bold text-base text-white">
                  Prescribed Method: {rec.name}
                </h5>
              </div>
              <p className="text-xs sm:text-sm text-white/80 font-sans leading-relaxed">{rec.desc}</p>
              <div className="p-3 rounded-lg bg-black/50 border border-white/10 font-mono text-center">
                <span className="text-xs text-white/40 block mb-1">Standard Formula:</span>
                <BlockMath math={rec.formula} />
              </div>
              {selectedScenarioIdx !== null && (
                <div className="p-3 rounded-lg bg-white/[0.03] border border-white/10 text-xs font-sans text-white/80 space-y-1">
                  <span className="font-bold text-amber-300">Scenario Application: </span>
                  <p>{PRESET_SCENARIOS[selectedScenarioIdx].explanation}</p>
                  <div className="font-mono text-xs text-cyan-300 pt-1">
                    <InlineMath math={PRESET_SCENARIOS[selectedScenarioIdx].formula} />
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Tab 2: Stars and Bars (Beggar's Method) */}
        {activeTab === 'stars_bars' && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-[#060918] border border-white/5 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs font-mono">
                    <span className="text-white/70">Identical Candies / Sum (n):</span>
                    <span className="font-bold text-amber-300">{candiesN}</span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={12}
                    value={candiesN}
                    onChange={(e) => setCandiesN(parseInt(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs font-mono">
                    <span className="text-white/70">Recipients / Variables (r):</span>
                    <span className="font-bold text-cyan-300">{recipientsR}</span>
                  </div>
                  <input
                    type="range"
                    min={2}
                    max={5}
                    value={recipientsR}
                    onChange={(e) => setRecipientsR(parseInt(e.target.value))}
                    className="w-full accent-cyan-500 cursor-pointer"
                  />
                </div>
              </div>

              {/* Constraint Toggle */}
              <div className="flex items-center gap-2 pt-1">
                <button
                  onClick={() => setIsPositiveOnly(false)}
                  className={`px-3 py-1 rounded text-xs font-heading font-bold cursor-pointer transition-all ${
                    !isPositiveOnly
                      ? 'bg-amber-500 text-black shadow-md'
                      : 'bg-white/5 text-white/60 hover:text-white'
                  }`}
                >
                  Non-Negative: xᵢ ≥ 0 (ⁿ⁺ʳ⁻¹Cᵣ₋₁)
                </button>
                <button
                  onClick={() => setIsPositiveOnly(true)}
                  className={`px-3 py-1 rounded text-xs font-heading font-bold cursor-pointer transition-all ${
                    isPositiveOnly
                      ? 'bg-cyan-500 text-black shadow-md'
                      : 'bg-white/5 text-white/60 hover:text-white'
                  }`}
                >
                  Strictly Positive: xᵢ ≥ 1 (ⁿ⁻¹Cᵣ₋₁)
                </button>
              </div>
            </div>

            {/* Stars & Bars Visualization */}
            <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-3">
              <div className="flex items-center justify-between text-xs font-mono text-white/40">
                <span>Visual Representation: {totalStars} Stars (★) separated by {totalBars} Bars (|)</span>
                <span className="text-amber-400">Total Positions = {totalStars + totalBars}</span>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2 py-4 bg-black/40 rounded-lg p-3">
                {Array.from({ length: totalStars + totalBars }).map((_, i) => {
                  const isBar = i % Math.max(1, Math.floor((totalStars + totalBars) / Math.max(1, totalBars))) === 0 && i > 0 && i < totalStars + totalBars;
                  return isBar ? (
                    <span key={i} className="w-1.5 h-8 bg-cyan-400 rounded-full mx-1 shadow-[0_0_8px_rgba(6,182,212,0.8)]" title="Separator Bar (|)" />
                  ) : (
                    <span key={i} className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 flex items-center justify-center text-xs">
                      ★
                    </span>
                  );
                })}
              </div>
              <p className="text-[11px] font-mono text-white/50 text-center">
                Choosing positions for the {totalBars} separator bars automatically determines the partition among the {recipientsR} recipients.
              </p>
            </div>

            {/* Solution Formula Banner */}
            <div className="p-4 rounded-xl bg-gradient-to-r from-cyan-500/10 via-transparent to-transparent border border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="text-[10px] font-mono uppercase text-white/50 font-bold block">
                  Integer Solutions Equation
                </span>
                <span className="text-xs sm:text-sm font-mono text-white/90">
                  <InlineMath
                    math={`x_1 + x_2 + \\dots + x_{${recipientsR}} = ${candiesN}, \\quad ${isPositiveOnly ? 'x_i \\ge 1' : 'x_i \\ge 0'}`}
                  />
                </span>
                <div className="font-mono text-xs text-cyan-300 pt-1">
                  Formula:{' '}
                  {isPositiveOnly ? (
                    <InlineMath
                      math={`{}^{${candiesN} - 1}C_{${recipientsR} - 1} = {}^{${candiesN - 1}}C_{${recipientsR - 1}}`}
                    />
                  ) : (
                    <InlineMath
                      math={`{}^{${candiesN} + ${recipientsR} - 1}C_{${recipientsR} - 1} = {}^{${candiesN + recipientsR - 1}}C_{${recipientsR - 1}}`}
                    />
                  )}
                </div>
              </div>

              <div className="text-right shrink-0">
                <span className="text-[10px] font-mono uppercase text-white/40 block">Total Solutions</span>
                <span className="text-2xl sm:text-3xl font-extrabold text-cyan-300 font-mono">
                  {starsBarsSolutions}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Derangements Simulator */}
        {activeTab === 'derangements' && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-[#060918] border border-white/5 space-y-3">
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-white/70">Number of Elements (n):</span>
                <span className="font-bold text-emerald-300 text-sm">n = {derangeN}</span>
              </div>
              <input
                type="range"
                min={2}
                max={7}
                value={derangeN}
                onChange={(e) => setDerangeN(parseInt(e.target.value))}
                className="w-full accent-emerald-500 cursor-pointer"
              />
            </div>

            {/* Derangement Formula Card */}
            <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-3">
              <span className="text-xs font-mono uppercase text-emerald-400 font-bold block">
                Inclusion-Exclusion Derangement Formula
              </span>
              <BlockMath
                math={`D_n = n! \\left( 1 - \\frac{1}{1!} + \\frac{1}{2!} - \\frac{1}{3!} + \\dots + \\frac{(-1)^n}{n!} \\right)`}
              />
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs font-mono">
                <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1">
                  <span className="text-white/40 block">Derangements D_{derangeN}</span>
                  <span className="text-xl font-bold text-emerald-300">{derangeWays}</span>
                </div>
                <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1">
                  <span className="text-white/40 block">Total Permutations {derangeN}!</span>
                  <span className="text-xl font-bold text-white">{derangeTotalPerms}</span>
                </div>
                <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1">
                  <span className="text-white/40 block">Probability D_n / n!</span>
                  <span className="text-xl font-bold text-amber-300">{derangeProb}</span>
                  <span className="text-[10px] text-white/40 block">≈ 1/e = 0.36788</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
