import React from 'react';
import { Clock, CheckSquare, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { ModuleFooter } from '../../ModuleFooter';
import { MethodAndAppsExplorerLab } from './MethodAndAppsExplorerLab';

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
            <CheckSquare className="w-3.5 h-3.5" />
            Module 08 • Synthesis &amp; Applications
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            13 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Method Recognition, Special Cases and Applications
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          In exam problems, differential equations rarely carry labels telling you which method to run. Rapid structural recognition, picking the simplest valid technique, modeling exponential physics, and verifying residuals complete the chapter.
        </p>
      </div>

      {/* Section 01: Diagnostic Method Matrix & Method Overlaps */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Decision Framework &amp; Method Overlaps
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Follow the unified sequence: <strong className="text-white">Identify variables → Order &amp; Degree → Domain → Direct Integration → Separation → Homogeneous → Linear in y → Linear in x → Verify</strong>.
          </p>
          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#070B18]">
            <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[540px]">
              <thead>
                <tr className="border-b border-white/10 text-cyan-300 font-heading">
                  <th className="p-3">Equation Structure</th>
                  <th className="p-3">Recommended Method</th>
                  <th className="p-3">Key Guard</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-[#CAD4E5]">
                <tr><td className="p-3"><InlineMath math="y' = f(x)" /></td><td className="p-3">Direct Integration</td><td className="p-3">Preserve connected intervals</td></tr>
                <tr><td className="p-3"><InlineMath math="y' = f(x)g(y)" /></td><td className="p-3">Separation of Variables</td><td className="p-3">Check zeros <InlineMath math="g(c)=0" /> first</td></tr>
                <tr><td className="p-3"><InlineMath math="y' = F(y/x)" /></td><td className="p-3">Homogeneous <InlineMath math="y = vx" /></td><td className="p-3">Check <InlineMath math="F(v)=v" />; keep <InlineMath math={String.raw`x \neq 0`} /></td></tr>
                <tr><td className="p-3"><InlineMath math="y' + P(x)y = Q(x)" /></td><td className="p-3">Linear I.F. <InlineMath math={String.raw`e^{\int P\,dx}`} /></td><td className="p-3">Normalize coeff of <InlineMath math="y'" /> to <InlineMath math="1" /></td></tr>
                <tr><td className="p-3"><InlineMath math="x' + P(y)x = Q(y)" /></td><td className="p-3">Linear I.F. <InlineMath math={String.raw`e^{\int P\,dy}`} /></td><td className="p-3">Integrate wrt <InlineMath math="y" />; plot <InlineMath math="(g(y), y)" /></td></tr>
              </tbody>
            </table>
          </div>
          <p>
            Some equations respond to multiple valid methods: <InlineMath math="y' = ky" /> is both separable and linear in <InlineMath math="y" /> (<InlineMath math="y = Ce^{kx}" />), while <InlineMath math="y' = 1 + y/x" /> from Module 05 is both homogeneous (<InlineMath math="y = vx" />) and linear in <InlineMath math="y" /> (<InlineMath math="y' - y/x = 1" />), giving <InlineMath math={String.raw`y = x(\ln|x| + C)`} />. Conversely, never force every first-order ODE into these four boxes — some equations (like <InlineMath math="y' + y = e^{-x^2}" />) yield valid non-elementary integral expressions rather than closed formulas.
          </p>
        </div>
      </section>

      {/* Section 02: Exponential Growth/Decay, Newton Cooling, Equilibria & Residuals */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Growth, Decay, Newton Cooling, Equilibria &amp; Verification
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Connecting directly to Physics (Nuclei &amp; Thermal Properties): separating <InlineMath math="dN/dt = kN" /> (<InlineMath math={String.raw`N_0 \ge 0`} />) gives <InlineMath math={String.raw`\boxed{N(t) = N_0 e^{kt}}`} />. For <strong className="text-white">radioactive decay</strong> (<InlineMath math={String.raw`dN/dt = -\lambda N,\; \lambda &gt; 0`} />), setting <InlineMath math="N(T_{1/2}) = N_0/2" /> derives the half-life <InlineMath math={String.raw`\boxed{T_{1/2} = \frac{\ln 2}{\lambda}}`} />. Similarly, <strong className="text-white">Newton&apos;s Law of Cooling/Warming</strong> <InlineMath math="dT/dt = -k(T - T_s)" /> separates into:
          </p>
          <BlockMath math={String.raw`\frac{dT}{T - T_s} = -k\,dt \implies \boxed{T(t) = T_s + (T_0 - T_s)e^{-kt}} \xrightarrow{t \to \infty} T_s.`} />
          <p>
            Notice that for autonomous equations <InlineMath math="y' = f(y)" /> like <InlineMath math="y' = y(1 - y)" />, equilibrium lines <InlineMath math="y = 0" /> and <InlineMath math="y = 1" /> act as horizontal barriers where <InlineMath math="f(y)=0" />, while slopes point toward <InlineMath math="y=1" /> and away from <InlineMath math="y=0" />. Finally, always verify any candidate solution by substituting into the equation and checking the residual <InlineMath math={String.raw`\boxed{R(x) = y' + P(x)y - Q(x) = 0}`} /> identically on the interval (plus IVP and domain conditions).
          </p>
        </div>
      </section>

      <MethodAndAppsExplorerLab />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1.5">
          <li>Blindly choosing a long linear-in-<InlineMath math="y" /> route on a separable equation, or failing to recognize when reversing variables into <InlineMath math="dx/dy + P(y)x = Q(y)" /> solves an otherwise intractable ODE.</li>
          <li>Allowing physically invalid negative populations (<InlineMath math="N_0 &lt; 0" />) or forgetting ambient offset <InlineMath math="T_s" /> in cooling equations.</li>
          <li>Confusing a nonzero numerical residual caused by truncation vs. a genuine non-solution with <InlineMath math={String.raw`R(x) \not\equiv 0`} />.</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={7}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Chapter Complete: Differentiation → ODE Order & Degree → Solution Families → Constant Elimination → Separation → Homogeneous Ratio Substitution → Linear in y & x → Method Selection → Growth/Cooling Models → Residual Verification."
      />
    </div>
  );
};
