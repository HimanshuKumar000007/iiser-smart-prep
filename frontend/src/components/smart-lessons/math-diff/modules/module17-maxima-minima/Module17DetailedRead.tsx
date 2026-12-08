import React from 'react';
import { Clock, Activity, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { ModuleFooter } from '../../ModuleFooter';
import { SecondDerivativeTestLab } from './SecondDerivativeTestLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module17DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-10">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold font-mono uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <Activity className="w-3.5 h-3.5" />
            Module 17 • Maxima, Minima &amp; Second Derivative Test
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            13 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Second Derivative Test, Concavity and Classification of Extrema
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          When a stationary point satisfies <InlineMath math="f'(c) = 0" />, the sign of <InlineMath math="f''(c)" /> measures local bending (concavity) — instantly separating valleys from peaks whenever <InlineMath math={String.raw`f''(c) \neq 0`} />.
        </p>
      </div>

      {/* Section 01: Concavity & Second Derivative Test Derivation */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Concavity, Second Derivative Test &amp; Rigorous Derivation
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Where <InlineMath math="f''(x) &gt; 0" />, tangent slopes rise and the curve bends upward (<strong className="text-emerald-300">concave up</strong>, sitting above its tangents); where <InlineMath math="f''(x) &lt; 0" />, slopes fall and the curve bends downward (<strong className="text-rose-300">concave down</strong>). Suppose <InlineMath math="f'(c) = 0" /> and <InlineMath math="f''(c)" /> exists finitely. Since <InlineMath math="f'(c) = 0" />:
          </p>
          <BlockMath math={String.raw`f''(c) = \lim_{h\to 0}\frac{f'(c+h) - f'(c)}{h} = \lim_{h\to 0}\frac{f'(c+h)}{h}.`} />
          <p>
            If <InlineMath math="f''(c) &gt; 0" />, the quotient stays positive for sufficiently small nonzero <InlineMath math="h" /> — forcing <InlineMath math="f'(c+h) &lt; 0" /> for <InlineMath math="h &lt; 0" /> and <InlineMath math="f'(c+h) &gt; 0" /> for <InlineMath math="h &gt; 0" />. By the First Derivative Test, <InlineMath math="c" /> is a strict local minimum! An identical sign argument holds for <InlineMath math="f''(c) &lt; 0" />:
          </p>
          <BlockMath
            math={String.raw`f'(c) = 0 \text{ and } \boxed{f''(c) > 0 \implies \text{Local Minimum}}, \qquad f'(c) = 0 \text{ and } \boxed{f''(c) < 0 \implies \text{Local Maximum}}, \qquad f''(c) = 0 \implies \boxed{\text{Inconclusive}}.`}
          />
          <p>
            Reusing <InlineMath math="f(x) = x^3 - 3x" /> (<InlineMath math="f''(x) = 6x" />): <InlineMath math="f''(-1) = -6 &lt; 0" /> instantly confirms local maximum <InlineMath math="(-1, 2)" />, and <InlineMath math="f''(1) = +6 &gt; 0" /> confirms local minimum <InlineMath math="(1, -2)" />.
          </p>
        </div>
      </section>

      {/* Section 02: Three Inconclusive Cases & Inflection Clarification */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Why f&apos;&apos;(c) = 0 Is Inconclusive &amp; Inflection Points
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm text-[#CAD4E5]">
          <div className="rounded-xl bg-[#090D22] border border-emerald-500/25 p-4 space-y-1">
            <div className="font-bold text-emerald-300"><InlineMath math="f(x) = x^4" /> at <InlineMath math="0" /></div>
            <p><InlineMath math="f'(0)=0, f''(0)=0" />, yet FDT switches <InlineMath math={String.raw`- \to +`} /> ⇒ <strong className="text-white">Strict Minimum</strong> (NO inflection!).</p>
          </div>
          <div className="rounded-xl bg-[#090D22] border border-rose-500/25 p-4 space-y-1">
            <div className="font-bold text-rose-300"><InlineMath math="f(x) = -x^4" /> at <InlineMath math="0" /></div>
            <p><InlineMath math="f'(0)=0, f''(0)=0" />, yet FDT switches <InlineMath math={String.raw`+ \to -`} /> ⇒ <strong className="text-white">Strict Maximum</strong> (NO inflection!).</p>
          </div>
          <div className="rounded-xl bg-[#090D22] border border-amber-500/25 p-4 space-y-1">
            <div className="font-bold text-amber-300"><InlineMath math="f(x) = x^3" /> at <InlineMath math="0" /></div>
            <p><InlineMath math="f'(0)=0, f''(0)=0" />, and concavity flips <InlineMath math={String.raw`- \to +`} /> ⇒ <strong className="text-white">Inflection Point</strong>, no extremum.</p>
          </div>
        </div>

        {/* Comparison Table */}
        <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#080E1E]">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-white/10 bg-white/[0.03] text-cyan-300 uppercase text-[11px]">
                <th className="py-2.5 px-4">Feature</th>
                <th className="py-2.5 px-4">First Derivative Test</th>
                <th className="py-2.5 px-4">Second Derivative Test</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10 text-slate-300">
              <tr><td className="py-2.5 px-4 font-semibold text-white">Main Quantity</td><td className="py-2.5 px-4">Sign change of <InlineMath math="f'(x)" /></td><td className="py-2.5 px-4">Sign of <InlineMath math="f''(c)" /> when <InlineMath math="f'(c)=0" /></td></tr>
              <tr><td className="py-2.5 px-4 font-semibold text-white">Nondifferentiable Corners</td><td className="py-2.5 px-4 text-emerald-300">Yes (handles <InlineMath math="|x|" />)</td><td className="py-2.5 px-4 text-rose-300">No</td></tr>
              <tr><td className="py-2.5 px-4 font-semibold text-white">Local Max / Min</td><td className="py-2.5 px-4"><InlineMath math={String.raw`+\to -`} /> / <InlineMath math={String.raw`-\to +`} /></td><td className="py-2.5 px-4"><InlineMath math="f''(c) &lt; 0" /> / <InlineMath math="f''(c) &gt; 0" /></td></tr>
              <tr><td className="py-2.5 px-4 font-semibold text-white">Inconclusive Case</td><td className="py-2.5 px-4">Pathological oscillations</td><td className="py-2.5 px-4"><InlineMath math="f''(c) = 0" /> (fall back to FDT!)</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <SecondDerivativeTestLab />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1">
          <li>Never assume <InlineMath math="f''(c) = 0" /> implies an inflection point (<InlineMath math="x^4" /> has <InlineMath math="f''(0)=0" /> with zero concavity change!).</li>
          <li>An inflection point requires concavity to actually reverse sign across that point.</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={16}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="At stationary points, f''(c) > 0 signals concave-up strict minima and f''(c) < 0 signals concave-down strict maxima — while f''(c) = 0 demands returning to the First Derivative Test."
      />
    </div>
  );
};
