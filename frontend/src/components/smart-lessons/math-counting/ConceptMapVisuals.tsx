import React, { useState } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import {
  Sparkles,
  Layers,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  Sliders,
  Check,
  X
} from 'lucide-react';

export function InlineMath({ math, className = '' }: { math: string; className?: string }) {
  try {
    const html = katex.renderToString(math, {
      displayMode: false,
      throwOnError: false,
      output: 'html'
    });
    return (
      <span
        className={`inline-block text-amber-300 font-sans mx-0.5 ${className}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  } catch {
    return <code className={`font-mono text-amber-300 ${className}`}>{math}</code>;
  }
}

export function MathExpression({
  latex,
  display = true,
  className = ''
}: {
  latex: string;
  display?: boolean;
  className?: string;
}) {
  try {
    const html = katex.renderToString(latex, {
      displayMode: display,
      throwOnError: false,
      output: 'html'
    });
    return (
      <div
        className={`${display ? 'w-full overflow-x-auto py-1 text-center' : 'inline-block'} ${className}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  } catch {
    return (
      <code className={`font-mono text-amber-300 text-xs sm:text-sm ${className}`}>
        {latex}
      </code>
    );
  }
}

// --------------------------------------------------------------------------
// 1. Pascal's Triangle & Binomial Coefficient Visualizer
// --------------------------------------------------------------------------
export function PascalTriangleBinomialVisualizer() {
  const [selectedRow, setSelectedRow] = useState<number>(4);

  // Combinations generator
  const getCombination = (n: number, r: number): number => {
    if (r < 0 || r > n) return 0;
    if (r === 0 || r === n) return 1;
    let res = 1;
    for (let i = 1; i <= r; i++) {
      res = (res * (n - i + 1)) / i;
    }
    return Math.round(res);
  };

  const rows = [0, 1, 2, 3, 4, 5, 6];

  return (
    <div className="bg-[#050816] border border-amber-500/20 rounded-2xl p-5 sm:p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold">
            Interactive Pascal Triangle Lab
          </span>
          <h4 className="text-base font-bold text-white font-heading">
            Binomial Lattice &amp; Recursive Identities
          </h4>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-white/50 font-mono">Row (n):</span>
          <div className="flex gap-1 text-xs">
            {rows.map((r) => (
              <button
                key={r}
                onClick={() => setSelectedRow(r)}
                className={`w-7 h-7 rounded-lg font-mono text-xs font-bold transition cursor-pointer ${
                  selectedRow === r
                    ? 'bg-amber-500 text-black shadow-md'
                    : 'bg-white/5 border border-white/10 text-white/60 hover:text-white'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* Pascal Visual Triangle */}
        <div className="md:col-span-7 bg-[#080C1F] p-5 rounded-xl border border-white/5 flex flex-col items-center space-y-2 overflow-x-auto">
          {rows.map((n) => {
            const isRowSelected = n === selectedRow;
            return (
              <div
                key={n}
                className={`flex items-center gap-2 px-3 py-1 rounded-xl transition ${
                  isRowSelected ? 'bg-amber-500/15 border border-amber-400/40' : ''
                }`}
              >
                <span className="text-[10px] font-mono text-white/30 w-8 text-right mr-1">
                  n={n}
                </span>
                {Array.from({ length: n + 1 }).map((_, r) => {
                  const val = getCombination(n, r);
                  return (
                    <span
                      key={r}
                      className={`w-8 h-8 rounded-lg flex items-center justify-center font-mono text-xs font-bold transition ${
                        isRowSelected
                          ? 'bg-amber-500/30 text-amber-300 border border-amber-400/50 shadow-sm'
                          : 'bg-white/5 text-white/70'
                      }`}
                    >
                      {val}
                    </span>
                  );
                })}
              </div>
            );
          })}
        </div>

        {/* Mathematical Invariants Card */}
        <div className="md:col-span-5 space-y-3 text-xs">
          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-1.5">
            <span className="text-[10px] font-mono text-amber-400 font-bold uppercase">
              Row n = {selectedRow} Sum Invariant
            </span>
            <div className="font-mono text-sm text-white">
              <InlineMath
                math={`\\sum_{r=0}^{${selectedRow}} \\binom{${selectedRow}}{r} = 2^{${selectedRow}} = ${Math.pow(2, selectedRow)}`}
              />
            </div>
            <p className="text-[11px] text-white/60">
              Corresponds to substituting x = 1 and a = 1 into (x + a)ⁿ = 2ⁿ.
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-[#080C1F] border border-amber-500/20 text-xs text-white/70 space-y-2">
            <div className="flex items-center gap-1.5 text-amber-300 font-bold font-mono text-[11px]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Pascal's Recurrence Relation</span>
            </div>
            <div className="text-amber-200 font-mono text-[11px]">
              <InlineMath math="\\binom{n}{r} + \\binom{n}{r-1} = \\binom{n+1}{r}" />
            </div>
            <p className="text-[11px] text-white/60 leading-relaxed">
              Every interior number in the triangle is the exact sum of the two numbers directly above it.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// --------------------------------------------------------------------------
// 2. Permutation vs Combination Comparison Visualizer
// --------------------------------------------------------------------------
export function PermutationCombinationComparisonVisualizer() {
  const [mode, setMode] = useState<'combination' | 'permutation'>('combination');

  const combinations = [
    '{A, B}',
    '{A, C}',
    '{A, D}',
    '{B, C}',
    '{B, D}',
    '{C, D}'
  ];

  const permutations = [
    '(A, B)', '(B, A)',
    '(A, C)', '(C, A)',
    '(A, D)', '(D, A)',
    '(B, C)', '(C, B)',
    '(B, D)', '(D, B)',
    '(C, D)', '(D, C)'
  ];

  return (
    <div className="bg-[#050816] border border-amber-500/20 rounded-2xl p-5 sm:p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-400 font-bold">
            Combinatorial Duality
          </span>
          <h4 className="text-base font-bold text-white font-heading">
            Selection (ⁿCᵣ) vs Arrangement (ⁿPᵣ) for Set {'{A, B, C, D}'}
          </h4>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setMode('combination')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition cursor-pointer ${
              mode === 'combination'
                ? 'bg-cyan-500/20 border border-cyan-400 text-cyan-300'
                : 'bg-white/5 border border-white/10 text-white/60 hover:text-white'
            }`}
          >
            Combination ⁴C₂ (6)
          </button>
          <button
            onClick={() => setMode('permutation')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition cursor-pointer ${
              mode === 'permutation'
                ? 'bg-amber-500/20 border border-amber-400 text-amber-300'
                : 'bg-white/5 border border-white/10 text-white/60 hover:text-white'
            }`}
          >
            Permutation ⁴P₂ (12)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* Visual Tiles */}
        <div className="md:col-span-7 bg-[#080C1F] p-5 rounded-xl border border-white/5">
          <div className="flex items-center justify-between mb-3 text-xs font-mono">
            <span className="text-white/50">
              {mode === 'combination' ? 'Unordered Groups (Order Irrelevant)' : 'Ordered Sequences (Order Matters)'}
            </span>
            <span className="text-amber-400 font-bold">
              Total Count = {mode === 'combination' ? combinations.length : permutations.length}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-center font-mono text-xs">
            {(mode === 'combination' ? combinations : permutations).map((item, idx) => (
              <div
                key={idx}
                className={`p-2.5 rounded-lg border font-bold transition ${
                  mode === 'combination'
                    ? 'bg-cyan-500/10 border-cyan-500/30 text-cyan-200'
                    : 'bg-amber-500/10 border-amber-500/30 text-amber-200'
                }`}
              >
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* Fundamental Connection Law */}
        <div className="md:col-span-5 space-y-3 text-xs">
          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-2">
            <span className="text-[10px] font-mono text-emerald-400 font-bold uppercase block">
              The Canonical Bridge Formula
            </span>
            <div className="text-sm font-mono text-amber-300">
              <InlineMath math="{}^nP_r = r! \\cdot {}^nC_r \\iff {}^nC_r = \\frac{{}^nP_r}{r!}" />
            </div>
            <p className="text-[11px] text-white/70 leading-relaxed">
              Every combination of r items spawns r! distinct permutations upon arranging them linearly. Dividing by r! eliminates order sensitivity.
            </p>
          </div>

          <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-200 text-xs flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
            <div>
              <strong className="text-rose-300 block">Exam Trap:</strong>
              Use Combinations when forming teams, picking committee members, or drawing geometric chords; use Permutations when assigning specific ranks (President/Secretary) or word letter orders.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// --------------------------------------------------------------------------
// 3. Stars and Bars Partition Visualizer
// --------------------------------------------------------------------------
export function StarsAndBarsPartitionVisualizer() {
  const [solutionType, setSolutionType] = useState<'nonNegative' | 'positive'>('nonNegative');

  // Equation: x1 + x2 + x3 = 5 (n = 5 identical items into k = 3 distinct bins)
  const n = 5;
  const k = 3;

  const count =
    solutionType === 'nonNegative'
      ? Math.round((7 * 6) / 2) // n+k-1 C k-1 = 7C2 = 21
      : Math.round((4 * 3) / 2); // n-1 C k-1 = 4C2 = 6

  return (
    <div className="bg-[#050816] border border-amber-500/20 rounded-2xl p-5 sm:p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-purple-400 font-bold">
            Integer Solutions Partition Lab
          </span>
          <h4 className="text-base font-bold text-white font-heading">
            Stars &amp; Bars for: x₁ + x₂ + x₃ = 5
          </h4>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setSolutionType('nonNegative')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition cursor-pointer ${
              solutionType === 'nonNegative'
                ? 'bg-purple-500/20 border border-purple-400 text-purple-300'
                : 'bg-white/5 border border-white/10 text-white/60 hover:text-white'
            }`}
          >
            Non-Negative (xᵢ ≥ 0)
          </button>
          <button
            onClick={() => setSolutionType('positive')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition cursor-pointer ${
              solutionType === 'positive'
                ? 'bg-emerald-500/20 border border-emerald-400 text-emerald-300'
                : 'bg-white/5 border border-white/10 text-white/60 hover:text-white'
            }`}
          >
            Strictly Positive (xᵢ ≥ 1)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* Native SVG Stars & Bars Diagram */}
        <div className="md:col-span-7 bg-[#080C1F] p-5 rounded-xl border border-white/5 flex flex-col items-center">
          <p className="text-xs text-white/50 mb-3 font-mono">
            Sample Partition: x₁ = 2, x₂ = 1, x₃ = 2
          </p>

          <svg viewBox="0 0 320 80" className="w-full max-w-[300px] h-auto select-none">
            {/* Box 1 (2 stars) */}
            <circle cx="30" cy="40" r="10" fill="#F59E0B" />
            <circle cx="60" cy="40" r="10" fill="#F59E0B" />

            {/* Divider 1 */}
            <line x1="85" y1="15" x2="85" y2="65" stroke="#A855F7" strokeWidth="3" strokeDasharray="3 2" />

            {/* Box 2 (1 star) */}
            <circle cx="110" cy="40" r="10" fill="#F59E0B" />

            {/* Divider 2 */}
            <line x1="135" y1="15" x2="135" y2="65" stroke="#A855F7" strokeWidth="3" strokeDasharray="3 2" />

            {/* Box 3 (2 stars) */}
            <circle cx="160" cy="40" r="10" fill="#F59E0B" />
            <circle cx="190" cy="40" r="10" fill="#F59E0B" />

            {/* Labels */}
            <text x="45" y="75" fill="#94A3B8" fontSize="10" textAnchor="middle" fontFamily="monospace">x₁=2</text>
            <text x="110" y="75" fill="#94A3B8" fontSize="10" textAnchor="middle" fontFamily="monospace">x₂=1</text>
            <text x="175" y="75" fill="#94A3B8" fontSize="10" textAnchor="middle" fontFamily="monospace">x₃=2</text>
          </svg>

          <div className="mt-3 text-xs text-white/60 font-mono text-center">
            {solutionType === 'nonNegative'
              ? 'Arrange 5 stars (★) and 2 dividers (|): Total places = 7'
              : 'Place 2 dividers in 4 gaps between 5 stars: Gaps = 4'}
          </div>
        </div>

        {/* Partition Formula Card */}
        <div className="md:col-span-5 space-y-3 text-xs">
          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-2">
            <span className="text-[10px] font-mono text-purple-400 font-bold uppercase block">
              Combinatorial Partition Formula
            </span>
            <div className="text-sm font-mono text-amber-300">
              {solutionType === 'nonNegative' ? (
                <InlineMath math="N = \\binom{n + k - 1}{k - 1} = \\binom{5 + 3 - 1}{3 - 1} = \\binom{7}{2} = 21" />
              ) : (
                <InlineMath math="N = \\binom{n - 1}{k - 1} = \\binom{5 - 1}{3 - 1} = \\binom{4}{2} = 6" />
              )}
            </div>
            <p className="text-[11px] text-white/70 leading-relaxed">
              {solutionType === 'nonNegative'
                ? 'Allows zero allocations (some boxes can be empty).'
                : 'Guarantees each variable receives at least 1 unit.'}
            </p>
          </div>

          <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-200 text-xs">
            <span className="font-bold block text-[11px] uppercase tracking-wide text-purple-300">
              Total Valid Solutions
            </span>
            <span className="text-lg font-bold text-white font-mono">{count} integer solutions</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// --------------------------------------------------------------------------
// 4. General Term & Middle Term Visualizer
// --------------------------------------------------------------------------
export function GeneralTermMiddleTermVisualizer() {
  const [powerN, setPowerN] = useState<number>(4);

  const isEven = powerN % 2 === 0;
  const middleTermIndices = isEven
    ? [powerN / 2]
    : [(powerN - 1) / 2, (powerN + 1) / 2];

  const getCombination = (n: number, r: number): number => {
    let res = 1;
    for (let i = 1; i <= r; i++) {
      res = (res * (n - i + 1)) / i;
    }
    return Math.round(res);
  };

  return (
    <div className="bg-[#050816] border border-amber-500/20 rounded-2xl p-5 sm:p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-rose-400 font-bold">
            Binomial Term Analyzer
          </span>
          <h4 className="text-base font-bold text-white font-heading">
            Expansion of (x + a)ⁿ with Middle Term Detection
          </h4>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-white/50 font-mono">Index n:</span>
          <div className="flex gap-1 text-xs">
            {[2, 3, 4, 5, 6, 7].map((val) => (
              <button
                key={val}
                onClick={() => setPowerN(val)}
                className={`w-7 h-7 rounded-lg font-mono text-xs font-bold transition cursor-pointer ${
                  powerN === val
                    ? 'bg-rose-500 text-white shadow-md'
                    : 'bg-white/5 border border-white/10 text-white/60 hover:text-white'
                }`}
              >
                {val}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* Terms Grid */}
        <div className="md:col-span-7 bg-[#080C1F] p-4 rounded-xl border border-white/5 space-y-2">
          <div className="flex items-center justify-between text-xs font-mono text-white/50 pb-1 border-b border-white/5">
            <span>Total Terms: n + 1 = {powerN + 1}</span>
            <span className="text-rose-400 font-bold">
              {isEven ? '1 Central Middle Term' : '2 Equal Middle Terms'}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {Array.from({ length: powerN + 1 }).map((_, r) => {
              const isMiddle = middleTermIndices.includes(r);
              const coeff = getCombination(powerN, r);
              return (
                <div
                  key={r}
                  className={`p-2.5 rounded-lg border font-mono text-xs text-center transition ${
                    isMiddle
                      ? 'bg-rose-500/20 border-rose-400 text-rose-200 font-bold shadow-md'
                      : 'bg-white/5 border-white/10 text-white/70'
                  }`}
                >
                  <div className="text-[10px] text-white/40">T_{r + 1} (r={r})</div>
                  <div className="text-sm font-bold mt-0.5">
                    {coeff} x^{powerN - r} a^{r}
                  </div>
                  {isMiddle && (
                    <span className="text-[9px] uppercase tracking-wide text-rose-300 font-bold block mt-1">
                      ★ MIDDLE TERM
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* General Formula Card */}
        <div className="md:col-span-5 space-y-3 text-xs">
          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-2">
            <span className="text-[10px] font-mono text-rose-400 font-bold uppercase block">
              General Term Formula
            </span>
            <div className="text-sm font-mono text-amber-300">
              <InlineMath math="T_{r+1} = \\binom{n}{r} x^{n-r} a^r" />
            </div>
            <p className="text-[11px] text-white/70 leading-relaxed">
              Notice that the (r+1)-th term involves index r in the binomial coefficient <InlineMath math="\\binom{n}{r}" />.
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-black/20 border border-white/10 space-y-1.5 text-[11px]">
            <span className="font-bold text-white block">Middle Term Rule:</span>
            {isEven ? (
              <p className="text-white/80">
                When n is EVEN (n={powerN}): exactly 1 middle term at position{' '}
                <strong className="text-rose-300">T_{powerN / 2 + 1}</strong> (r={powerN / 2}).
              </p>
            ) : (
              <p className="text-white/80">
                When n is ODD (n={powerN}): exactly 2 middle terms at positions{' '}
                <strong className="text-rose-300">T_{(powerN + 1) / 2}</strong> and{' '}
                <strong className="text-rose-300">T_{(powerN + 3) / 2}</strong>.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
