import React from 'react';
import { Clock, TrendingUp, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { ModuleFooter } from '../../ModuleFooter';
import { ExpLogIntegStudioLab } from './ExpLogIntegStudioLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module04DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-10">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold font-mono uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <TrendingUp className="w-3.5 h-3.5" />
            Module 04 • Exponential &amp; Logarithmic Integrals
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            11 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Exponential and Logarithmic Integration — Growth, Reciprocal Functions and Logarithms
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          Integrating exponentials rescales by <InlineMath math={String.raw`\ln a`} />, whereas integrating logarithms produces <InlineMath math={String.raw`x\ln x - x + C`} /> — never confuse the integral of <InlineMath math={String.raw`\ln x`} /> with its derivative <InlineMath math="1/x" />!
        </p>
      </div>

      {/* Section 01: Exponentials & Scaled Linear Exponents */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Natural &amp; General Exponential Integrals
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <BlockMath
            math={String.raw`\int e^x\,dx = \boxed{e^x + C}, \qquad \int a^x\,dx = \boxed{\frac{a^x}{\ln a} + C}\;(a > 0, a \neq 1), \qquad \int 1^x\,dx = \boxed{x + C}.`}
          />
          <p>For linear exponents <InlineMath math="kx + b" /> with <InlineMath math={String.raw`k \neq 0`} />:</p>
          <BlockMath
            math={String.raw`\int e^{kx+b}\,dx = \boxed{\frac{e^{kx+b}}{k} + C}, \qquad\qquad \int a^{kx+b}\,dx = \boxed{\frac{a^{kx+b}}{k\ln a} + C}\;(a > 0, a\neq 1, k\neq 0).`}
          />
        </div>
      </section>

      {/* Section 02: Log-Derivative Pattern & Integral of ln x */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Logarithmic Derivative Pattern &amp; Antiderivatives of Logarithms
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Two high-frequency reverse Chain Rule patterns arise constantly:
          </p>
          <BlockMath
            math={String.raw`\boxed{\int \frac{f'(x)}{f(x)}\,dx = \ln|f(x)| + C}\;(f\neq 0), \qquad\qquad \boxed{\int f'(x)e^{f(x)}\,dx = e^{f(x)} + C}.`}
          />
          <p>
            Notice how <InlineMath math={String.raw`(x\ln x - x)' = (1\cdot\ln x + x\cdot\frac{1}{x}) - 1 = \ln x`} /> for <InlineMath math="x &gt; 0" /> (derived constructively via integration by parts in Module 08!). Adding change of base for <InlineMath math={String.raw`\log_a x = \ln x / \ln a`} /> gives:
          </p>
          <BlockMath
            math={String.raw`\boxed{\int \ln x\,dx = x\ln x - x + C}\;(x > 0), \qquad \int \ln|x|\,dx = x\ln|x| - x + C\;(x\neq 0), \qquad \int \log_a x\,dx = \frac{x\ln x - x}{\ln a} + C.`}
          />
        </div>
      </section>

      <ExpLogIntegStudioLab />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1">
          <li><InlineMath math={String.raw`\int \ln x\,dx \neq \frac{1}{x}`} /> (<InlineMath math="1/x" /> is the <em>derivative</em> of <InlineMath math={String.raw`\ln x`} />, whereas its integral is <InlineMath math={String.raw`x\ln x - x + C`} />).</li>
          <li>Always divide by <InlineMath math={String.raw`\ln a`} /> in <InlineMath math={String.raw`\int a^x\,dx`} />, and handle <InlineMath math="a = 1" /> directly as <InlineMath math="x + C" />.</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={3}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Exponential integrals invert e^x and a^x via 1/ln(a), while the f'/f pattern produces ln|f(x)| + C and ln x integrates to x ln x - x + C."
      />
    </div>
  );
};
