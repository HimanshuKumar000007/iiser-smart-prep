import React from 'react';
import { Clock, Sparkles, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { ModuleFooter } from '../../ModuleFooter';
import { FTCAccumulationLab } from './FTCAccumulationLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module12DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-10">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold font-mono uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <Sparkles className="w-3.5 h-3.5" />
            Module 12 • Fundamental Theorem of Calculus
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            14 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          The Fundamental Theorem of Calculus — Connecting Differentiation and Integration
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          Before Newton and Leibniz, tangent slopes and curved areas lived in separate worlds. The Fundamental Theorem of Calculus bridges them completely: differentiating accumulation recovers the integrand, and antiderivatives evaluate definite integrals in two endpoints.
        </p>
      </div>

      {/* Section 01: Accumulation Function & Proof of FTC Part I */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • FTC Part I — Derivative of Accumulation &amp; Complete Proof
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            For <InlineMath math="f" /> continuous on <InlineMath math="[a, b]" />, define the accumulation function <InlineMath math={String.raw`\boxed{A(x) = \int_a^x f(t)\,dt}`} />. Notice <InlineMath math="A(a) = 0" />. Computing the difference quotient for nonzero small <InlineMath math="h" /> (positive or negative):
          </p>
          <BlockMath
            math={String.raw`\frac{A(x+h) - A(x)}{h} = \frac{1}{h}\int_x^{x+h} f(t)\,dt.`}
          />
          <p>
            By continuity of <InlineMath math="f" /> on the shrinking interval between <InlineMath math="x" /> and <InlineMath math="x+h" />, <InlineMath math="f" /> attains minimum <InlineMath math="m_h" /> and maximum <InlineMath math="M_h" /> there, bounding the average value <InlineMath math={String.raw`m_h \le \frac{1}{h}\int_x^{x+h} f(t)\,dt \le M_h`} />. Since continuity forces <InlineMath math={String.raw`m_h, M_h \to f(x)`} /> as <InlineMath math={String.raw`h \to 0`} />, the Squeeze Theorem proves:
          </p>
          <BlockMath math={String.raw`\boxed{\frac{d}{dx}\int_a^x f(t)\,dt = f(x)}.`} />
        </div>
      </section>

      {/* Section 02: Proof of FTC Part II & Leibniz Variable Limits */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • FTC Part II Proof, Variable Limits &amp; Motion Accumulation
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Let <InlineMath math="F" /> be any antiderivative of continuous <InlineMath math="f" /> on <InlineMath math="[a, b]" />. By Part I, <InlineMath math="A'(x) = f(x) = F'(x)" />, so <InlineMath math="A(x) = F(x) + C" />. Since <InlineMath math="A(a) = 0" />, <InlineMath math="C = -F(a)" />. Setting <InlineMath math="x = b" /> proves FTC Part II (and explains why <InlineMath math="+C" /> cancels identically):
          </p>
          <BlockMath math={String.raw`\boxed{\int_a^b f(x)\,dx = \bigl[F(x)\bigr]_a^b = F(b) - F(a)}, \qquad [F(x)+C]_a^b = (F(b)+C)-(F(a)+C) = F(b)-F(a).`} />
          <p>Applying the Chain Rule to variable differentiable limits <InlineMath math="u(x)" /> and <InlineMath math="v(x)" />:</p>
          <BlockMath
            math={String.raw`\frac{d}{dx}\int_a^{g(x)} f(t)\,dt = f(g(x))g'(x), \qquad \frac{d}{dx}\int_{g(x)}^b f(t)\,dt = -f(g(x))g'(x), \qquad \boxed{\frac{d}{dx}\int_{u(x)}^{v(x)} f(t)\,dt = f(v(x))v'(x) - f(u(x))u'(x)}.`}
          />
          <p className="text-sm text-white/80">
            Physically, integrating signed velocity <InlineMath math="v(t)" /> gives net <strong className="text-white">displacement</strong> <InlineMath math={String.raw`s(b)-s(a) = \int_a^b v(t)\,dt`} />, whereas integrating speed <InlineMath math="|v(t)|" /> gives total <strong className="text-white">distance travelled</strong> <InlineMath math={String.raw`\int_a^b |v(t)|\,dt`} />.
          </p>
        </div>
      </section>

      <FTCAccumulationLab />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1">
          <li>Forgetting the Chain Rule factor <InlineMath math="g'(x)" /> when differentiating <InlineMath math={String.raw`\int_0^{x^2}\sin t\,dt`} /> (answer is <InlineMath math={String.raw`2x\sin(x^2)`} />, NOT <InlineMath math={String.raw`\sin(x^2)`} />).</li>
          <li>Always evaluate <InlineMath math={String.raw`F(\text{upper}) - F(\text{lower})`} /> with no <InlineMath math="+C" /> remaining.</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={11}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="FTC Part I proves A'(x) = f(x) while FTC Part II turns limits of Riemann sums into F(b) − F(a) — binding differential and integral calculus into one unified engine."
      />
    </div>
  );
};
