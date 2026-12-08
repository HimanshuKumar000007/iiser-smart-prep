import React, { useState } from 'react';
import { InlineMath, BlockMath } from '../../MathView';

interface WordCase {
  word: string;
  n: number;
  breakdown: Record<string, number>;
  formulaLatex: string;
  totalWays: number;
  explanation: string;
}

const WORDS: WordCase[] = [
  {
    word: 'BANANA',
    n: 6,
    breakdown: { B: 1, A: 3, N: 2 },
    formulaLatex: '\\frac{6!}{1! \\cdot 3! \\cdot 2!} = \\frac{720}{1 \\times 6 \\times 2} = 60',
    totalWays: 60,
    explanation: '3 As are identical and 2 Ns are identical. If they were distinct (A₁, A₂, A₃), each valid arrangement would be counted 3! × 2! = 12 times.',
  },
  {
    word: 'MISSISSIPPI',
    n: 11,
    breakdown: { M: 1, I: 4, S: 4, P: 2 },
    formulaLatex: '\\frac{11!}{1! \\cdot 4! \\cdot 4! \\cdot 2!} = \\frac{39916800}{1 \\times 24 \\times 24 \\times 2} = 34650',
    totalWays: 34650,
    explanation: '4 Is, 4 Ss, and 2 Ps generate massive overcounting. Dividing by factorials of multiplicities restores exact distinctness.',
  },
  {
    word: 'SUCCESS',
    n: 7,
    breakdown: { S: 3, U: 1, C: 2, E: 1 },
    formulaLatex: '\\frac{7!}{3! \\cdot 1! \\cdot 2! \\cdot 1!} = \\frac{5040}{6 \\times 1 \\times 2 \\times 1} = 420',
    totalWays: 420,
    explanation: '3 Ss and 2 Cs divide out. Anagram problems with repeated letters are direct multinomial applications.',
  },
];

export const MultinomialAnagramsVisual: React.FC = () => {
  const [selectedWord, setSelectedWord] = useState<string>('BANANA');
  const active = WORDS.find((w) => w.word === selectedWord) || WORDS[0];

  return (
    <div className="p-4 rounded-xl bg-[#050814] border border-white/10 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
            Multinomial Overcounting Simulator (Identical Objects)
          </span>
          <span className="text-[11px] text-white/60">
            Why do we divide by <InlineMath math="p! q! r!" />? Temporarily subscripting identical items exposes the duplicate permutations.
          </span>
        </div>

        <div className="flex gap-1.5">
          {WORDS.map((item) => (
            <button
              key={item.word}
              onClick={() => setSelectedWord(item.word)}
              className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition cursor-pointer ${
                selectedWord === item.word
                  ? 'bg-amber-500 text-black'
                  : 'bg-white/5 text-white/70 hover:text-white border border-white/10'
              }`}
            >
              {item.word}
            </button>
          ))}
        </div>
      </div>

      {/* Letter Badges & Multiplicities */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-mono text-white/50">Letters &amp; Counts:</span>
        {Object.entries(active.breakdown).map(([letter, count]) => (
          <div
            key={letter}
            className={`px-3 py-1.5 rounded-lg border font-mono text-xs flex items-center gap-1.5 ${
              count > 1
                ? 'bg-amber-500/15 border-amber-500/30 text-amber-200'
                : 'bg-white/5 border-white/10 text-white/80'
            }`}
          >
            <strong className="text-sm">{letter}</strong>
            <span className="text-[10.5px] opacity-75">× {count}</span>
            {count > 1 && <span className="text-[9px] text-rose-300 font-bold">({count}! overcount)</span>}
          </div>
        ))}
        <span className="text-xs font-mono text-emerald-300 ml-auto">
          Sum of counts = {active.n}
        </span>
      </div>

      {/* Formula Computation Box */}
      <div className="p-4 rounded-xl bg-[#090D22] border border-white/10 space-y-2 text-center">
        <span className="text-[10px] font-mono uppercase text-white/50 block">Distinct Permutations Formula:</span>
        <div className="overflow-x-auto py-1">
          <BlockMath math={active.formulaLatex} />
        </div>
        <p className="text-xs text-white/75 max-w-xl mx-auto leading-relaxed font-sans">
          {active.explanation}
        </p>
      </div>

      {/* Contrast Box: Repetition Allowed vs Identical Objects */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
        <div className="p-3 rounded-lg bg-[#050814] border border-cyan-500/25 space-y-1">
          <span className="text-[10px] uppercase text-cyan-300 block font-bold">Case A: Available Pool with Free Repetition</span>
          <p className="text-white/70 font-sans">
            Choosing <InlineMath math="r" /> positions where each position can be any of <InlineMath math="n" /> symbols freely <InlineMath math="\implies n^r" /> (e.g. 4-digit PIN using digits 0–9 <InlineMath math="\implies 10^4" />).
          </p>
        </div>
        <div className="p-3 rounded-lg bg-[#050814] border border-amber-500/25 space-y-1">
          <span className="text-[10px] uppercase text-amber-300 block font-bold">Case B: Fixed Collection of Identical Items</span>
          <p className="text-white/70 font-sans">
            Fixed multi-set of <InlineMath math="n" /> objects with fixed multiplicities <InlineMath math="p, q, r \dots \implies \frac{n!}{p!q!r!}" /> (cannot repeat beyond given counts).
          </p>
        </div>
      </div>
    </div>
  );
};
