import React from 'react';
import { Clock, GitBranch, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { ChainRuleStudioLab } from './ChainRuleStudioLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module09DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-10">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold font-mono uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <GitBranch className="w-3.5 h-3.5" />
            Module 09 • Composite Functions &amp; Chain Rule
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            13 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Functions Within Functions — Understanding the Chain Rule
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          Composite functions chain transformations one stage after another: <strong>Input x → Inner u = g(x) → Outer y = f(u)</strong>. The Chain Rule multiplies the instantaneous rates of every stage along that dependency tree.
        </p>
      </div>

      {/* Section 01: Chain Rule & Rigorous Remainder Proof */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Statement &amp; Rigorous Remainder Proof (Handling Δu = 0)
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <BlockMath
            math={String.raw`\boxed{(f \circ g)'(x) = f'(g(x)) \cdot g'(x)} \qquad \Longleftrightarrow \qquad \boxed{\frac{dy}{dx} = \frac{dy}{du} \cdot \frac{du}{dx}}`}
          />
          <p>
            <strong className="text-white">Why naive cancellation is incomplete:</strong> Writing <InlineMath math={String.raw`\frac{\Delta y}{\Delta x} = \frac{\Delta y}{\Delta u}\cdot \frac{\Delta u}{\Delta x}`} /> breaks down if <InlineMath math={String.raw`\Delta u = g(x+h) - g(x) = 0`} /> for arbitrarily small nonzero <InlineMath math="h" />! Instead, use the differentiability remainder of <InlineMath math="f" /> at <InlineMath math="u = g(x)" />: define <InlineMath math={String.raw`\varepsilon(\Delta u) = \frac{f(u+\Delta u) - f(u)}{\Delta u} - f'(u)`} /> for <InlineMath math={String.raw`\Delta u \neq 0`} /> and <InlineMath math={String.raw`\varepsilon(0) = 0`} />. Then <InlineMath math={String.raw`\varepsilon(\Delta u) \to 0`} /> as <InlineMath math={String.raw`\Delta u \to 0`} />, and for <em>every</em> <InlineMath math={String.raw`\Delta u`} /> (including <InlineMath math={String.raw`\Delta u = 0`} />):
          </p>
          <BlockMath
            math={String.raw`\Delta y = f'(u)\,\Delta u + \varepsilon(\Delta u)\,\Delta u \implies \frac{\Delta y}{\Delta x} = \bigl[f'(u) + \varepsilon(\Delta u)\bigr] \frac{\Delta u}{\Delta x} \xrightarrow{\Delta x \to 0} \boxed{f'(g(x))\,g'(x)}.`}
          />
        </div>
      </section>

      {/* Section 02: Composite Formulas & Multiple Nested Layers */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Composite Rule Library &amp; Nested Expression Trees
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-[#CAD4E5]">
          <div className="rounded-xl bg-[#090D22] border border-white/10 p-4 space-y-1.5">
            <div><InlineMath math={String.raw`(u^n)' = n u^{n-1} u'`} /></div>
            <div><InlineMath math={String.raw`(\sin u)' = \cos u \cdot u'`} /> , <InlineMath math={String.raw`(\cos u)' = -\sin u \cdot u'`} /></div>
            <div><InlineMath math={String.raw`(\tan u)' = \sec^2 u \cdot u'`} /> , <InlineMath math={String.raw`(\sec u)' = \sec u\tan u \cdot u'`} /></div>
            <div><InlineMath math={String.raw`(\cot u)' = -\csc^2 u \cdot u'`} /> , <InlineMath math={String.raw`(\csc u)' = -\csc u\cot u \cdot u'`} /></div>
          </div>
          <div className="rounded-xl bg-[#090D22] border border-white/10 p-4 space-y-1.5">
            <div><InlineMath math={String.raw`(e^u)' = e^u u'`} /> , <InlineMath math={String.raw`(a^u)' = a^u \ln a \cdot u'`} /></div>
            <div><InlineMath math={String.raw`(\ln u)' = \frac{u'}{u}\;(u>0)`} /></div>
            <div><InlineMath math={String.raw`(\arcsin u)' = \frac{u'}{\sqrt{1-u^2}}\;(|u|<1)`} /></div>
            <div><InlineMath math={String.raw`(\arctan u)' = \frac{u'}{1+u^2}`} /> , <InlineMath math={String.raw`(\operatorname{arcsec} u)' = \frac{u'}{|u|\sqrt{u^2-1}}`} /></div>
          </div>
        </div>
        <p className="text-[15px] text-[#CAD4E5]">
          For three nested layers <InlineMath math="y = f(g(h(x)))" />, peel strictly from the outermost operation inward: <InlineMath math={String.raw`\boxed{y' = f'(g(h(x))) \cdot g'(h(x)) \cdot h'(x)}`} />.
        </p>
      </section>

      <ChainRuleStudioLab />

      <SolvedExampleCard
        title="Multilayer Nested Chain Rule"
        principle={String.raw`Peel from outer exponential $e^u$ to middle $\sin v$ to innermost $v = x^2$.`}
        problem={String.raw`Differentiate $y = e^{\sin(x^2)}$.`}
        steps={[
          { label: 'Identify outer layer', content: String.raw`Let $u = \sin(x^2)$. Then $\frac{d}{dx}(e^u) = e^u \cdot \frac{du}{dx} = e^{\sin(x^2)} \cdot \frac{d}{dx}\sin(x^2)$.` },
          { label: 'Differentiate middle & inner layers', content: String.raw`With $v = x^2$, $\frac{d}{dx}\sin(x^2) = \cos(x^2) \cdot (x^2)' = 2x\cos(x^2)$.` },
        ]}
        answer={String.raw`$\frac{dy}{dx} = 2x\, e^{\sin(x^2)}\cos(x^2)$.`}
      />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1">
          <li>Evaluating <InlineMath math="f'(x)" /> instead of <InlineMath math="f'(g(x))" />: the outer derivative must stay evaluated at the <em>inner function</em> <InlineMath math="g(x)" />.</li>
          <li>Forgetting the innermost derivative factor <InlineMath math="h'(x)" /> on 3-layer expressions like <InlineMath math={String.raw`\sin^2(3x)`} />.</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={8}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="The Chain Rule peels composite expression trees outside-in, multiplying outer derivative evaluated at inner argument by the inner derivative — proven rigorously even when Δu = 0."
      />
    </div>
  );
};
