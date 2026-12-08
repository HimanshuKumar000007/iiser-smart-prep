import React from 'react';
import { Clock, Compass, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { ModuleFooter } from '../../ModuleFooter';
import { DifferentiabilityExplorerLab } from './DifferentiabilityExplorerLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module02DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-10">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold font-mono uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <Compass className="w-3.5 h-3.5" />
            Module 02 • Differentiability
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            12 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Understanding Tangent Slopes, Continuity and Differentiability
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          Geometrically, <InlineMath math="f'(a)" /> is the slope of the unique non-vertical tangent at <InlineMath math="(a, f(a))" />. Differentiability demands not only an unbroken curve (continuity) but also matching finite left- and right-hand slopes.
        </p>
      </div>

      {/* Section 01: Tangent Slope & One-Sided Derivatives */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Tangent Equation &amp; One-Sided Derivatives
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            When <InlineMath math="f'(a)" /> exists finitely, the tangent line slope is <InlineMath math={String.raw`m_{\mathrm{tangent}} = f'(a)`} /> and its equation is <InlineMath math="y - f(a) = f'(a)(x - a)" /> (developed fully in Module 15). To test differentiability at an interior point <InlineMath math="a" />, compare the <strong className="text-white">left-hand derivative (LHD)</strong> and <strong className="text-white">right-hand derivative (RHD)</strong>:
          </p>
          <BlockMath
            math={String.raw`f'_-(a) = \lim_{h \to 0^-} \frac{f(a+h) - f(a)}{h}, \qquad f'_+(a) = \lim_{h \to 0^+} \frac{f(a+h) - f(a)}{h}, \qquad \boxed{f'_-(a) = f'_+(a) \in \mathbb{R}}.`}
          />
        </div>
      </section>

      {/* Section 02: Theorem: Differentiability Implies Continuity */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Proof That Differentiability Implies Continuity (Converse Fails)
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Suppose <InlineMath math="f" /> is differentiable at <InlineMath math="a" /> so <InlineMath math="f'(a)" /> is a finite real number. For <InlineMath math={String.raw`h \neq 0`} /> inside the domain, write:
          </p>
          <BlockMath
            math={String.raw`f(a+h) - f(a) = h \cdot \frac{f(a+h) - f(a)}{h} \implies \lim_{h\to 0}\bigl[f(a+h) - f(a)\bigr] = 0 \cdot f'(a) = 0 \implies \boxed{\lim_{h\to 0} f(a+h) = f(a)}.`}
          />
          <p>
            Thus differentiability always forces continuity (and contrapositively, every discontinuous point is automatically non-differentiable). However, <strong className="text-rose-300">continuity does NOT imply differentiability</strong>: for <InlineMath math="f(x) = |x|" /> at <InlineMath math="x = 0" />, <InlineMath math="f" /> is continuous, yet <InlineMath math={String.raw`f'_-(0) = -1 \neq +1 = f'_+(0)`} />.
          </p>
        </div>
      </section>

      {/* Section 03: Taxonomy of Non-Differentiability */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 03 • Five Ways a Function Fails Differentiability
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-sm">
          <div className="rounded-xl bg-[#090D22] border border-white/10 p-4 space-y-1">
            <div className="font-bold text-amber-300">1. Corner</div>
            <p className="text-slate-300">Finite but unequal one-sided derivatives, e.g. <InlineMath math="|x|" /> at <InlineMath math="0" />.</p>
          </div>
          <div className="rounded-xl bg-[#090D22] border border-white/10 p-4 space-y-1">
            <div className="font-bold text-amber-300">2. Cusp</div>
            <p className="text-slate-300">One-sided derivatives blow up to opposite infinities, e.g. <InlineMath math="x^{2/3}" /> at <InlineMath math="0" />.</p>
          </div>
          <div className="rounded-xl bg-[#090D22] border border-white/10 p-4 space-y-1">
            <div className="font-bold text-amber-300">3. Vertical Tangent</div>
            <p className="text-slate-300">Both one-sided slopes diverge to the same <InlineMath math={String.raw`+\infty`} /> (or <InlineMath math={String.raw`-\infty`} />), e.g. <InlineMath math="x^{1/3}" /> at <InlineMath math="0" /> — geometric vertical line exists without a finite derivative.</p>
          </div>
          <div className="rounded-xl bg-[#090D22] border border-white/10 p-4 space-y-1">
            <div className="font-bold text-rose-300">4. Discontinuity</div>
            <p className="text-slate-300">Hole, jump, or asymptote forces at least one difference quotient to diverge.</p>
          </div>
          <div className="rounded-xl bg-[#090D22] border border-white/10 p-4 space-y-1 sm:col-span-2 lg:col-span-2">
            <div className="font-bold text-rose-300">5. Oscillatory Difference Quotient</div>
            <p className="text-slate-300">Example: <InlineMath math={String.raw`f(x) = x\sin(1/x)`} /> (<InlineMath math="f(0)=0" />) is continuous at <InlineMath math="0" />, yet <InlineMath math={String.raw`\frac{f(h)-0}{h} = \sin(1/h)`} /> oscillates between <InlineMath math="-1" /> and <InlineMath math="+1" /> without settling.</p>
          </div>
        </div>
      </section>

      <DifferentiabilityExplorerLab />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1">
          <li>A central symmetric quotient <InlineMath math={String.raw`\frac{f(a+h)-f(a-h)}{2h}`} /> gives <InlineMath math="0" /> for <InlineMath math="|x|" /> at <InlineMath math="x=0" /> even though <InlineMath math="|x|" /> is NOT differentiable there! Always check LHD and RHD separately.</li>
          <li>A horizontal tangent (<InlineMath math="f'(a)=0" />) does not guarantee a max or min (think of <InlineMath math="x^3" /> at <InlineMath math="0" />).</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={1}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Differentiability at an interior point means matching finite left- and right-hand derivatives. Differentiability always implies continuity, whereas continuity can break differentiability at corners, cusps, vertical tangents, or rapid oscillations."
      />
    </div>
  );
};
