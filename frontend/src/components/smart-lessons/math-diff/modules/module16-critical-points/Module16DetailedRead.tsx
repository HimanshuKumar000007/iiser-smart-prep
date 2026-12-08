import React from 'react';
import { Clock, Crosshair, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { ModuleFooter } from '../../ModuleFooter';
import { FirstDerivativeTestLab } from './FirstDerivativeTestLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module16DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-10">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold font-mono uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <Crosshair className="w-3.5 h-3.5" />
            Module 16 • Critical Points &amp; First Derivative Test
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            13 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Critical Points and Sign Changes — Finding Local Extrema
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          Local peaks and valleys occur inside a domain only where the derivative either flattens to zero or fails to exist — and checking the sign transition of <InlineMath math="f'(x)" /> settles which candidates are true extrema.
        </p>
      </div>

      {/* Section 01: Local Extrema, Stationary vs Critical, Fermat's Necessary Proof */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Extrema Definitions, Critical Numbers &amp; Fermat&apos;s Proof
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            A function has a <strong className="text-white">local maximum</strong> at <InlineMath math="c" /> if <InlineMath math={String.raw`\boxed{f(c) \ge f(x)}`} /> for all nearby domain points <InlineMath math="x" />, and a <strong className="text-white">local minimum</strong> if <InlineMath math={String.raw`\boxed{f(c) \le f(x)}`} /> nearby (strict if <InlineMath math="&gt;" /> or <InlineMath math="&lt;" /> for <InlineMath math={String.raw`x \neq c`} />).
          </p>
          <ul className="list-disc pl-6 space-y-1.5 text-sm">
            <li><strong className="text-white">Stationary number:</strong> Domain point <InlineMath math="c" /> where <InlineMath math={String.raw`\boxed{f'(c) = 0}`} /> finitely.</li>
            <li><strong className="text-white">Critical number:</strong> Domain point <InlineMath math="c" /> where either <InlineMath math="f'(c) = 0" /> OR <InlineMath math="f'(c)" /> does not exist (excluded points outside the domain are never critical numbers; boundary endpoints are checked separately in absolute extrema).</li>
          </ul>
          <p>
            <strong className="text-white">Fermat&apos;s Necessary Condition:</strong> Suppose <InlineMath math="f" /> has a local maximum at an interior point <InlineMath math="c" /> and is differentiable at <InlineMath math="c" />. For all sufficiently small nonzero <InlineMath math="h" />, <InlineMath math={String.raw`f(c+h) - f(c) \le 0`} />. Dividing by <InlineMath math="h &gt; 0" /> gives <InlineMath math={String.raw`\frac{f(c+h)-f(c)}{h} \le 0 \implies f'_+(c) \le 0`} />; dividing by <InlineMath math="h &lt; 0" /> reverses the inequality to <InlineMath math={String.raw`f'_-(c) \ge 0`} />. Because differentiability forces <InlineMath math="f'_-(c) = f'_+(c) = f'(c)" />, we must have <InlineMath math={String.raw`\boxed{f'(c) = 0}`} />!
          </p>
        </div>
      </section>

      {/* Section 02: First Derivative Test + Canonical Examples */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • First Derivative Test (FDT) &amp; Prototype Functions
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Suppose <InlineMath math="f" /> is continuous at an interior critical point <InlineMath math="c" /> and differentiable on punctured left/right neighbourhoods around <InlineMath math="c" />:
          </p>
          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#080E1E]">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-white/10 bg-white/[0.03] text-cyan-300 uppercase text-[11px]">
                  <th className="py-2.5 px-4">Sign of f&apos;(x) left of c</th>
                  <th className="py-2.5 px-4">Sign of f&apos;(x) right of c</th>
                  <th className="py-2.5 px-4">Classification at c</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-slate-300">
                <tr><td className="py-2.5 px-4 text-emerald-300">Positive (+)</td><td className="py-2.5 px-4 text-rose-300">Negative (−)</td><td className="py-2.5 px-4 font-bold text-white">Strict Local Maximum</td></tr>
                <tr><td className="py-2.5 px-4 text-rose-300">Negative (−)</td><td className="py-2.5 px-4 text-emerald-300">Positive (+)</td><td className="py-2.5 px-4 font-bold text-white">Strict Local Minimum</td></tr>
                <tr><td className="py-2.5 px-4 text-emerald-300">Positive (+)</td><td className="py-2.5 px-4 text-emerald-300">Positive (+)</td><td className="py-2.5 px-4">No local extremum (keeps rising)</td></tr>
                <tr><td className="py-2.5 px-4 text-rose-300">Negative (−)</td><td className="py-2.5 px-4 text-rose-300">Negative (−)</td><td className="py-2.5 px-4">No local extremum (keeps falling)</td></tr>
              </tbody>
            </table>
          </div>
          <ul className="list-disc pl-6 space-y-1.5 text-sm">
            <li>
              <strong className="text-white">Reusing <InlineMath math="f(x) = x^3 - 3x" /> (from Module 14):</strong> <InlineMath math="f'(x) = 3(x-1)(x+1)" /> switches <InlineMath math={String.raw`+ \to -`} /> at <InlineMath math="x = -1" /> (<strong className="text-emerald-300">Local Max <InlineMath math="(-1, 2)" /></strong>) and <InlineMath math={String.raw`- \to +`} /> at <InlineMath math="x = 1" /> (<strong className="text-rose-300">Local Min <InlineMath math="(1, -2)" /></strong>).
            </li>
            <li>
              <strong className="text-white">Stationary without extremum (<InlineMath math="f(x) = x^3" />):</strong> <InlineMath math="f'(0) = 0" />, yet <InlineMath math="f'(x) = 3x^2 &gt; 0" /> on both sides ⇒ strictly increasing, no extremum.
            </li>
            <li>
              <strong className="text-white">Nondifferentiable extremum (<InlineMath math="f(x) = |x|" />):</strong> <InlineMath math="f'(0)" /> does not exist, yet <InlineMath math="f'" /> jumps <InlineMath math={String.raw`-1 \to +1`} /> ⇒ <InlineMath math={String.raw`\boxed{f(0)=0}`} /> is a strict local (and absolute) minimum!
            </li>
          </ul>
        </div>
      </section>

      <FirstDerivativeTestLab />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1">
          <li>Distinguish stationary numbers (<InlineMath math="f'(c)=0" />) from critical numbers (<InlineMath math="f'(c)=0" /> or undefined) and critical <em>points</em> <InlineMath math="(c, f(c))" /> from extremum <em>values</em> <InlineMath math="f(c)" />.</li>
          <li>Solving only <InlineMath math="f'(x) = 0" /> misses sharp corner extrema such as <InlineMath math="|x|" /> or <InlineMath math="x^{2/3}" />!</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={15}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Fermat's condition narrows smooth interior extrema to stationary zeros, while critical points include nondifferentiable corners — and the First Derivative Test classifies both uniformly via f'(x) sign changes."
      />
    </div>
  );
};
