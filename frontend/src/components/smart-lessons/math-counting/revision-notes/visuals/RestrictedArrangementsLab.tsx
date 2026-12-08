import React, { useState } from 'react';
import { InlineMath, BlockMath } from '../../MathView';

type RestrictionMode = 'block' | 'gap' | 'relative' | 'extreme';

export const RestrictedArrangementsLab: React.FC = () => {
  const [mode, setMode] = useState<RestrictionMode>('block');

  // Block method parameters: 6 people total, 2 must stay together
  const totalItems = 6;
  const togetherCount = 2; // e.g. Person A & B
  const effectiveUnits = totalItems - togetherCount + 1; // 5 units
  const blockTotal = 120 * 2; // 5! * 2! = 240

  // Gap method parameters: 4 boys, 3 girls (no two girls together)
  const boys = 4;
  const girls = 3;
  const gaps = boys + 1; // 5 gaps
  // 4! * C(5, 3) * 3! = 24 * 10 * 6 = 1440
  const gapTotal = 24 * 10 * 6;

  // Relative order: 5 runners, runner A must finish before B
  // 5! / 2! = 60
  const relTotal = 120 / 2;

  return (
    <div className="p-4 rounded-xl bg-[#050814] border border-white/10 space-y-4">
      {/* Mode Selector */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300 font-bold block">
            Restricted Arrangements Lab (Block, Gap &amp; Relative Order)
          </span>
          <span className="text-[11px] text-white/60">
            The three cornerstone techniques for solving competitive arrangement constraints.
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(
            [
              ['block', 'Block Method (Together)'],
              ['gap', 'Gap Method (Separated)'],
              ['relative', 'Fixed Relative Order'],
            ] as const
          ).map(([m, lbl]) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold transition cursor-pointer ${
                mode === m
                  ? 'bg-amber-500 text-black font-bold'
                  : 'bg-white/5 text-white/70 hover:text-white border border-white/10'
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>
      </div>

      {mode === 'block' && (
        <div className="space-y-3">
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-amber-500/30 space-y-2">
            <span className="text-xs font-mono uppercase text-amber-300 font-bold block">
              Block Method — Specified Items Must Remain Together
            </span>
            <p className="text-xs text-white/75 font-sans leading-relaxed">
              Suppose $k$ specified items ($A, B$) out of $n = 6$ distinct items must always sit together. Glue them into <strong>1 single super-item</strong>.
            </p>

            {/* Visual Block Representation */}
            <div className="flex flex-wrap items-center gap-2 pt-1 font-mono text-xs">
              <div className="p-2 rounded-lg bg-amber-500/20 border border-amber-400 flex items-center gap-1.5 text-amber-200">
                <span className="text-[10px] text-amber-400 font-bold">[Block:</span>
                <span className="px-1.5 py-0.5 rounded bg-black/40">A</span>
                <span className="px-1.5 py-0.5 rounded bg-black/40">B</span>
                <span className="text-[10px] text-amber-400 font-bold">]</span>
              </div>
              <span className="text-white/40">+</span>
              <div className="px-2 py-1.5 rounded-lg bg-white/5 border border-white/10 text-white/80">C</div>
              <div className="px-2 py-1.5 rounded-lg bg-white/5 border border-white/10 text-white/80">D</div>
              <div className="px-2 py-1.5 rounded-lg bg-white/5 border border-white/10 text-white/80">E</div>
              <div className="px-2 py-1.5 rounded-lg bg-white/5 border border-white/10 text-white/80">F</div>
              <span className="text-cyan-300 font-bold text-[11px] ml-auto">
                = {effectiveUnits} arrangement units
              </span>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-[#050814] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-mono">
            <div>
              <span className="text-white/50 block text-[10px] uppercase">Calculation:</span>
              <InlineMath math={`(n - k + 1)! \\times k! = (${totalItems} - 2 + 1)! \\times 2! = 5! \\times 2! = 120 \\times 2 = ${blockTotal}`} />
            </div>
            <div className="text-[11px] text-amber-300 font-sans">
              Don't forget internal permutations <InlineMath math="k!" /> inside the block!
            </div>
          </div>
        </div>
      )}

      {mode === 'gap' && (
        <div className="space-y-3">
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-cyan-500/30 space-y-2">
            <span className="text-xs font-mono uppercase text-cyan-300 font-bold block">
              Gap Method — Specified Items Must NOT Be Adjacent (Separated)
            </span>
            <p className="text-xs text-white/75 font-sans leading-relaxed">
              To seat 4 Boys ($B$) and 3 Girls ($G$) such that <strong>no two girls are adjacent</strong>: first arrange the unrestricted boys, then insert girls into the resulting gaps.
            </p>

            {/* Visual Gaps Diagram */}
            <div className="flex flex-wrap items-center gap-1.5 pt-1 font-mono text-xs">
              <span className="px-2 py-1 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-400/40">_Gap 1_</span>
              <span className="px-2.5 py-1 rounded bg-white/10 text-white font-bold">B₁</span>
              <span className="px-2 py-1 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-400/40">_Gap 2_</span>
              <span className="px-2.5 py-1 rounded bg-white/10 text-white font-bold">B₂</span>
              <span className="px-2 py-1 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-400/40">_Gap 3_</span>
              <span className="px-2.5 py-1 rounded bg-white/10 text-white font-bold">B₃</span>
              <span className="px-2 py-1 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-400/40">_Gap 4_</span>
              <span className="px-2.5 py-1 rounded bg-white/10 text-white font-bold">B₄</span>
              <span className="px-2 py-1 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-400/40">_Gap 5_</span>
            </div>
            <span className="text-[11px] font-mono text-cyan-300 block">
              4 Boys create 4 + 1 = 5 distinct gaps (including the two outer ends).
            </span>
          </div>

          <div className="p-3.5 rounded-xl bg-[#050814] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-mono">
            <div>
              <span className="text-white/50 block text-[10px] uppercase">Calculation:</span>
              <InlineMath math={`4! \\times {}^5C_3 \\times 3! = 24 \\times 10 \\times 6 = ${gapTotal}`} />
            </div>
            <div className="text-[11px] text-cyan-300 font-sans">
              Condition: restricted items <InlineMath math="m \le n + 1" />.
            </div>
          </div>
        </div>
      )}

      {mode === 'relative' && (
        <div className="space-y-3">
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-emerald-500/30 space-y-2">
            <span className="text-xs font-mono uppercase text-emerald-300 font-bold block">
              Fixed Relative Order — Dividing by Sub-Permutations
            </span>
            <p className="text-xs text-white/75 font-sans leading-relaxed">
              If $k$ specified objects must appear in a <strong>fixed relative order</strong> (e.g. runner A finishes ahead of runner B, not necessarily adjacent) among $n$ total objects:
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-[#050814] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-mono">
            <div>
              <span className="text-white/50 block text-[10px] uppercase">Formula &amp; Example:</span>
              <InlineMath math={`\\text{Total Ways} = \\frac{n!}{k!} = \\frac{5!}{2!} = \\frac{120}{2} = ${relTotal}`} />
            </div>
            <div className="text-[11px] text-emerald-300 font-sans">
              Out of the $k!$ possible relative orders of those $k$ objects, exactly 1 order is favorable.
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
