import React from 'react';
import { Clock, RotateCcw, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { ModuleFooter } from '../../ModuleFooter';
import { AntiderivativeFamilyLab } from './AntiderivativeFamilyLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module01DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-10">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold font-mono uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <RotateCcw className="w-3.5 h-3.5" />
            Module 01 • Integration Foundations
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            12 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Understanding Integration — Antiderivatives, Accumulation and the Constant of Integration
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          Differentiation calculates instantaneous velocity <InlineMath math="v(t) = ds/dt" /> from position; integration solves the exact inverse problem — reconstructing an accumulated function from its known rate of change.
        </p>
      </div>

      {/* Section 01: Antiderivative Definition & Constant C */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Antiderivatives, Notation &amp; Families of Curves
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            A differentiable function <InlineMath math="F" /> is an <strong className="text-white">antiderivative</strong> (primitive) of <InlineMath math="f" /> on an interval <InlineMath math="I" /> if <InlineMath math="F'(x) = f(x)" /> for all <InlineMath math={String.raw`x \in I`} />. Since <InlineMath math="(x^2+1)' = (x^2-3)' = (x^2+10)' = 2x" />, reversing differentiation yields an entire vertical-translation family rather than a single curve:
          </p>
          <BlockMath math={String.raw`\boxed{\int f(x)\,dx = F(x) + C} \qquad \text{and specifically} \qquad \boxed{\int 3x^2\,dx = x^3 + C}, \qquad \boxed{\int 2x\,dx = x^2 + C}.`} />
          <p>
            Here <InlineMath math={String.raw`\int`} /> is the integral sign, <InlineMath math="f(x)" /> is the integrand, <InlineMath math="dx" /> identifies <InlineMath math="x" /> as the variable of integration, and <InlineMath math={String.raw`C \in \mathbb{R}`} /> is the arbitrary <strong className="text-white">constant of integration</strong>.
          </p>
        </div>
      </section>

      {/* Section 02: Proof of Constant Difference & Initial Conditions */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Proof That Antiderivatives Differ by a Constant &amp; Initial Conditions
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Suppose <InlineMath math="F'(x) = G'(x) = f(x)" /> throughout a <strong className="text-white">connected interval</strong> <InlineMath math="I" />. By linearity, <InlineMath math="(F - G)'(x) = F'(x) - G'(x) = 0" /> everywhere on <InlineMath math="I" />. Applying the Mean Value Theorem from Chapter 11 on <InlineMath math="I" /> forces <InlineMath math="F - G" /> to be constant on <InlineMath math="I" />:
          </p>
          <BlockMath math={String.raw`(F - G)'(x) = 0 \text{ on connected interval } I \implies \boxed{F(x) = G(x) + C}.`} />
          <p>
            Careful: if a domain is disconnected (like <InlineMath math={String.raw`\mathbb{R}\setminus\{0\}`} /> for <InlineMath math="1/x" />), separate connected branches <InlineMath math={String.raw`(-\infty, 0)`} /> and <InlineMath math={String.raw`(0, \infty)`} /> can carry independent additive constants! Specifying an initial condition <InlineMath math="F(a) = b" /> pins down the unique constant <InlineMath math="C" /> on that connected component. Always differentiate your proposed antiderivative to verify <InlineMath math="F'(x) = f(x)" />, and distinguish the family <InlineMath math={String.raw`\int f(x)\,dx`} /> from a definite accumulated number <InlineMath math={String.raw`\int_a^b f(x)\,dx`} /> (Modules 11–14).
          </p>
        </div>
      </section>

      <AntiderivativeFamilyLab />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1">
          <li>Omitting <InlineMath math="+ C" /> discards infinitely many valid solutions and prevents matching initial conditions <InlineMath math="F(a)=b" />.</li>
          <li>On disconnected domains like <InlineMath math="1/x" />, two antiderivatives can differ by different constants on <InlineMath math="x &lt; 0" /> vs. <InlineMath math="x &gt; 0" />.</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={0}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Indefinite integration recovers the entire vertically translated family F(x) + C whose derivative equals f(x), justified up to a constant on connected intervals by the Mean Value Theorem."
      />
    </div>
  );
};
