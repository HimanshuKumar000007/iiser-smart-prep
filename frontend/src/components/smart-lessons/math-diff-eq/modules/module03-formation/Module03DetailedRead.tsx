import React from 'react';
import { Clock, GitMerge, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { DiffEqFormationStudioLab } from './DiffEqFormationStudioLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module03DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-10">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold font-mono uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <GitMerge className="w-3.5 h-3.5" />
            Module 03 • Formation
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            12 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Formation of Differential Equations — Eliminating Arbitrary Constants
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          To characterize an entire geometrical or physical curve family without citing arbitrary constants, we differentiate repeatedly and eliminate the free parameters algebraically.
        </p>
      </div>

      {/* Section 01: Core Principle & General Procedure */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • One-Constant, Two-Constant &amp; Fixed-Parameter Families
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            In a nondegenerate family carrying <InlineMath math="n" /> <strong className="text-white">independent arbitrary constants</strong>, differentiating <InlineMath math="n" /> times yields <InlineMath math="n+1" /> equations (the original relation plus <InlineMath math="n" /> derivative equations), which typically suffice to eliminate all <InlineMath math="n" /> constants and yield an <InlineMath math="n" />th-order ODE:
          </p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li><strong className="text-white">Single arbitrary constant (with fixed parameter):</strong> For <InlineMath math="y = mx + C" /> where <InlineMath math="m" /> is fixed and only <InlineMath math="C" /> is arbitrary, differentiating once gives <InlineMath math={String.raw`\boxed{\frac{dy}{dx} = m}`} />. Fixed constants stay in the ODE!</li>
            <li><strong className="text-white">Direct substitution:</strong> For <InlineMath math="y = Ce^x" />, differentiating gives <InlineMath math="y' = Ce^x" />; substituting <InlineMath math="Ce^x = y" /> gives <InlineMath math={String.raw`\boxed{y' = y}`} />.</li>
            <li><strong className="text-white">Two independent arbitrary constants:</strong> For <InlineMath math="y = C_1 x + C_2" />, <InlineMath math="y' = C_1" /> and differentiating again eliminates <InlineMath math="C_1" /> to yield <InlineMath math={String.raw`\boxed{\frac{d^2y}{dx^2} = 0}`} /> (the ODE satisfied by every non-vertical straight line).</li>
          </ul>
        </div>
      </section>

      {/* Section 02: Trigonometric & Geometrical Families */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Trigonometric Harmonics &amp; Concentric Circles
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            For the two-parameter sinusoidal family <InlineMath math={String.raw`y = A\cos x + B\sin x`} />, two derivatives reproduce the original negative expression:
          </p>
          <BlockMath math={String.raw`y' = -A\sin x + B\cos x \implies y'' = -A\cos x - B\sin x = -y \implies \boxed{\frac{d^2y}{dx^2} + y = 0}.`} />
          <p>
            For concentric circles centred at the origin, <InlineMath math="x^2 + y^2 = C" /> (<InlineMath math="C &gt; 0" />), implicit differentiation with respect to <InlineMath math="x" /> eliminates the squared radius <InlineMath math="C" /> directly:
          </p>
          <BlockMath math={String.raw`2x + 2y\frac{dy}{dx} = 0 \implies \boxed{x + y\frac{dy}{dx} = 0}.`} />
          <p>
            At <InlineMath math="y = 0" /> (<InlineMath math={String.raw`x = \pm\sqrt{C}`} />), the circle has vertical tangents where <InlineMath math="dy/dx" /> blows up, whereas the symmetric differential form <InlineMath math={String.raw`x\,dx + y\,dy = 0`} /> remains smooth around the entire circle.
          </p>
        </div>
      </section>

      <DiffEqFormationStudioLab />

      <SolvedExampleCard
        title="Forming the ODE of y = C₁eˣ + C₂e⁻ˣ"
        principle="Count independent arbitrary constants (2), differentiate twice, and use linear combinations or direct substitution of the original relation to eliminate both constants."
        problem="Form the differential equation representing the family of curves $y = C_1 e^x + C_2 e^{-x}$, where $C_1, C_2 \in \mathbb{R}$ are arbitrary constants, and verify the result."
        steps={[
          {
            label: 'Differentiate once',
            content: 'Differentiate with respect to $x$: $y\' = C_1 e^x - C_2 e^{-x}$. Both constants still remain.',
          },
          {
            label: 'Differentiate a second time',
            content: 'Differentiate again: $y\'\' = C_1 e^x + C_2 e^{-x}$. Notice the right-hand side exactly reproduces the original expression for $y$.',
          },
          {
            label: 'Eliminate C₁ and C₂',
            content: 'Substitute $C_1 e^x + C_2 e^{-x} = y$ directly into the second derivative: $y\'\' = y$, giving $y\'\' - y = 0$.',
          },
        ]}
        answer="$\boxed{\frac{d^2y}{dx^2} - y = 0}$"
        insight="Verification: Neither $C_1$ nor $C_2$ remains, order is $2$ matching the $2$ essential constants, and substituting $y = C_1 e^x + C_2 e^{-x}$ yields $(C_1 e^x + C_2 e^{-x}) - (C_1 e^x + C_2 e^{-x}) \equiv 0$."
      />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1.5">
          <li>Stopping after differentiating once when an arbitrary constant still sits inside the equation (e.g., leaving <InlineMath math="C_1" /> in <InlineMath math="y' = C_1" />).</li>
          <li>Trying to eliminate a <em>fixed</em> problem constant (like <InlineMath math="m" /> in <InlineMath math="y = mx + C" /> or <InlineMath math="k" /> in <InlineMath math="y = Ce^{kx}" />), which artificially inflates the order.</li>
          <li>Ignoring constant collapse: <InlineMath math="y = C_1 + C_2 x + C_3 e^x + C_4 e^{x+1}" /> really has only <InlineMath math="3" /> essential constants because <InlineMath math="C_3 + C_4 e" /> merges into one coefficient.</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={2}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Every curve family with n independent arbitrary constants compresses via differentiation and elimination into an nth-order differential equation free of those constants. Now we reverse direction permanently in Modules 04–07, solving first-order differential equations step by step."
      />
    </div>
  );
};
