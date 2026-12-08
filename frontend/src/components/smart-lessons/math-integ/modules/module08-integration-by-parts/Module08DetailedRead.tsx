import React from 'react';
import { Clock, Layers, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { IntegrationByPartsLab } from './IntegrationByPartsLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module08DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-10">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold font-mono uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <Layers className="w-3.5 h-3.5" />
            Module 08 • Integration by Parts
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            13 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Integration by Parts — Reversing the Product Rule
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          Reversing the differentiation Product Rule transfers a derivative from one factor onto the other — turning products like <InlineMath math="xe^x" />, <InlineMath math={String.raw`\ln x`} />, and <InlineMath math={String.raw`\arctan x`} /> into elementary integrals.
        </p>
      </div>

      {/* Section 01: Derivation from Product Rule + ILATE */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Product-Rule Derivation &amp; Selecting u, dv (ILATE)
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Starting from <InlineMath math="(uv)' = u'v + uv'" />, isolate <InlineMath math="uv' = (uv)' - vu'" /> and integrate both sides:
          </p>
          <BlockMath math={String.raw`\int u(x)v'(x)\,dx = u(x)v(x) - \int v(x)u'(x)\,dx \qquad \Longleftrightarrow \qquad \boxed{\int u\,dv = uv - \int v\,du}.`} />
          <p>
            Here <InlineMath math="u" /> is chosen to differentiate (<InlineMath math="du = u'dx" />) and <InlineMath math="dv" /> to integrate (<InlineMath math={String.raw`v = \int dv`} />). The mnemonic <strong className="text-white">ILATE / LIATE</strong> (Inverse trig, Logarithmic, Algebraic, Trigonometric, Exponential) gives a reliable priority rule of thumb for picking <InlineMath math="u" />, though it is a heuristic — always check whether <InlineMath math="dv" /> integrates easily and whether <InlineMath math={String.raw`\int v\,du`} /> becomes genuinely simpler!
          </p>
        </div>
      </section>

      {/* Section 02: Logarithmic, Inverse Trig & Cyclic Cases */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Logarithmic, Inverse Trig &amp; Cyclic Integrations
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <BlockMath
            math={String.raw`\begin{aligned}
\int 1\cdot\ln x\,dx &= x\ln x - \int x\cdot\frac{1}{x}\,dx = \boxed{x\ln x - x + C}\quad (x > 0), \\
\int 1\cdot\arctan x\,dx &= x\arctan x - \int \frac{x}{1+x^2}\,dx = \boxed{x\arctan x - \frac{1}{2}\ln(1+x^2) + C}, \\
\int 1\cdot\arcsin x\,dx &= \boxed{x\arcsin x + \sqrt{1-x^2} + C}\quad (|x| < 1).
\end{aligned}`}
          />
          <p>
            For <InlineMath math={String.raw`I = \int e^{ax}\cos bx\,dx`} /> (<InlineMath math="a^2+b^2 > 0" />), applying integration by parts twice reproduces <InlineMath math="-I" />; solving algebraically yields the classic cyclic formulas:
          </p>
          <BlockMath
            math={String.raw`\int e^{ax}\cos bx\,dx = \boxed{\frac{e^{ax}(a\cos bx + b\sin bx)}{a^2 + b^2} + C}, \qquad \int e^{ax}\sin bx\,dx = \boxed{\frac{e^{ax}(a\sin bx - b\cos bx)}{a^2 + b^2} + C}.`}
          />
        </div>
      </section>

      <IntegrationByPartsLab />

      <SolvedExampleCard
        title="Standard Product Integral via Integration by Parts"
        principle={String.raw`Apply $\int u\,dv = uv - \int v\,du$, selecting $u = x$ so $du = dx$ lowers algebraic degree to zero.`}
        problem={String.raw`Evaluate $\int x e^x\,dx$.`}
        steps={[
          { label: 'Select u and dv', content: String.raw`Take $u = x$ (Algebraic) and $dv = e^x\,dx$ (Exponential). Then $du = dx$ and $v = e^x$.` },
          { label: 'Substitute into IBP formula', content: String.raw`$\int x e^x\,dx = x e^x - \int e^x\,dx = x e^x - e^x + C$.` },
        ]}
        answer={String.raw`$e^x(x - 1) + C$.`}
        insight={String.raw`Differentiating $e^x(x-1)$ yields $e^x(x-1) + e^x(1) = x e^x$.`}
      />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1">
          <li>Subtracting <InlineMath math={String.raw`\int v\,du`} /> rather than adding it — and distributing negative signs across repeated applications!</li>
          <li>In cyclic integrals like <InlineMath math={String.raw`\int e^x\cos x\,dx`} />, switching which factor plays <InlineMath math="u" /> in the second step collapses back to <InlineMath math="0 = 0" /> instead of <InlineMath math="2I" />.</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={7}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Integration by parts inverts the Product Rule via uv − ∫v du — handling algebraic-transcendental products, ln x, inverse trig functions, and two-step cyclic exponentials."
      />
    </div>
  );
};
