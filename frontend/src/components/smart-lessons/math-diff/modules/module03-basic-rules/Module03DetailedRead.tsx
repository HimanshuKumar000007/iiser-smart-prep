import React from 'react';
import { Clock, Sliders } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { ModuleFooter } from '../../ModuleFooter';
import { LinearityStudioLab } from './LinearityStudioLab';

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
            <Sliders className="w-3.5 h-3.5" />
            Module 03 • Linearity of Differentiation
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            10 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Linearity of Differentiation
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          Differentiation acts as a linear operator on differentiable functions: constants pull outside, and derivatives distribute across finite sums and differences without altering constant shifts.
        </p>
      </div>

      {/* Section 01: Constant Multiple & Sum/Difference Derivations */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • First-Principle Proofs of Linearity
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Assume <InlineMath math="f" /> and <InlineMath math="g" /> are differentiable at <InlineMath math="x" />, and <InlineMath math={String.raw`a, b, c \in \mathbb{R}`} />. Using the sum/multiple laws of limits from Chapter 10:
          </p>
          <BlockMath
            math={String.raw`\begin{aligned}
\text{Constant Multiple:} \quad & \lim_{h\to 0} \frac{c f(x+h) - c f(x)}{h} = c \lim_{h\to 0}\frac{f(x+h)-f(x)}{h} \implies \boxed{(cf)' = cf'} \\[6pt]
\text{Sum \& Difference:} \quad & \lim_{h\to 0} \frac{[f(x+h)\pm g(x+h)] - [f(x)\pm g(x)]}{h} = \lim_{h\to 0}\frac{f(x+h)-f(x)}{h} \pm \lim_{h\to 0}\frac{g(x+h)-g(x)}{h} \implies \boxed{(f\pm g)' = f' \pm g'} \\[6pt]
\text{General Combination:} \quad & \boxed{(af + bg)' = af' + bg'}
\end{aligned}`}
          />
        </div>
      </section>

      {/* Section 02: Finite Sums & Vertical Translation */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Finite Term-by-Term Sums &amp; Vertical Shift Invariance
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            By induction, any <strong className="text-white">finite sum</strong> of differentiable functions differentiates term-by-term:
          </p>
          <BlockMath math={String.raw`\left(\sum_{k=1}^{n} f_k(x)\right)' = \sum_{k=1}^{n} f_k'(x).`} />
          <p>
            Careful: term-by-term differentiation is guaranteed for every <em>finite</em> sum, whereas arbitrary infinite series require uniform convergence checks outside this chapter.
          </p>
          <p>
            Setting <InlineMath math="g(x) = f(x) + c" /> shifts the curve rigidly up or down by <InlineMath math="c" /> units without tilting any tangent line:
          </p>
          <BlockMath math={String.raw`g'(x) = f'(x) + (c)' = f'(x) + 0 = \boxed{f'(x)}.`} />
        </div>
      </section>

      <LinearityStudioLab />

      <ModuleFooter
        currentIndex={2}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Linearity guarantees (af + bg)' = af' + bg' for differentiable components, allowing finite combinations to be differentiated piece-by-piece while vertical constant shifts vanish completely."
      />
    </div>
  );
};
