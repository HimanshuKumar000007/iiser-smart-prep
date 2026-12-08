import React from 'react';
import { Clock, Triangle, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { ModuleFooter } from '../../ModuleFooter';
import { TrigSubTriangleLab } from './TrigSubTriangleLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module10DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-10">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold font-mono uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <Triangle className="w-3.5 h-3.5" />
            Module 10 • Integration Using Trigonometric Substitution
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            12 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Trigonometric Substitution — Simplifying Radical Expressions Through Geometry
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          Supporting the standard radical forms from Module 09, trigonometric substitutions use <InlineMath math={String.raw`1-\sin^2\theta=\cos^2\theta`} />, <InlineMath math={String.raw`1+\tan^2\theta=\sec^2\theta`} />, and <InlineMath math={String.raw`\sec^2\theta-1=\tan^2\theta`} /> to clear stubborn quadratic square roots cleanly.
        </p>
      </div>

      {/* Section 01: Three Pythagorean Substitutions & Sign Discipline */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Choosing the Right Substitution &amp; Principal Angle Intervals
        </div>
        <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#080E1E]">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-white/10 bg-white/[0.03] text-cyan-300 uppercase text-[11px]">
                <th className="py-2.5 px-4">Radical</th>
                <th className="py-2.5 px-4">Substitution (<InlineMath math="a &gt; 0" />)</th>
                <th className="py-2.5 px-4">Principal Domain</th>
                <th className="py-2.5 px-4">Simplified Radical</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10 text-slate-300">
              <tr><td className="py-2.5 px-4"><InlineMath math={String.raw`\sqrt{a^2-x^2}`} /></td><td className="py-2.5 px-4"><InlineMath math={String.raw`x=a\sin\theta,\; dx=a\cos\theta\,d\theta`} /></td><td className="py-2.5 px-4"><InlineMath math={String.raw`[-\frac{\pi}{2}, \frac{\pi}{2}]`} /></td><td className="py-2.5 px-4 text-emerald-300"><InlineMath math={String.raw`a\cos\theta\;(\cos\theta\ge 0)`} /></td></tr>
              <tr><td className="py-2.5 px-4"><InlineMath math={String.raw`\sqrt{x^2+a^2}`} /></td><td className="py-2.5 px-4"><InlineMath math={String.raw`x=a\tan\theta,\; dx=a\sec^2\theta\,d\theta`} /></td><td className="py-2.5 px-4"><InlineMath math={String.raw`(-\frac{\pi}{2}, \frac{\pi}{2})`} /></td><td className="py-2.5 px-4 text-emerald-300"><InlineMath math={String.raw`a\sec\theta\;(\sec\theta &gt; 0)`} /></td></tr>
              <tr><td className="py-2.5 px-4"><InlineMath math={String.raw`\sqrt{x^2-a^2}`} /></td><td className="py-2.5 px-4"><InlineMath math={String.raw`x=a\sec\theta,\; dx=a\sec\theta\tan\theta\,d\theta`} /></td><td className="py-2.5 px-4"><InlineMath math={String.raw`[0,\frac{\pi}{2})`} /> (<InlineMath math={String.raw`x\ge a`} />); <InlineMath math={String.raw`[\pi,\frac{3\pi}{2})`} /> or neg branch</td><td className="py-2.5 px-4 text-emerald-300"><InlineMath math={String.raw`a|\tan\theta|`} /></td></tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 02: Complete Derivation of ∫√(a²-x²)dx */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Full Derivation of <InlineMath math={String.raw`\int \sqrt{a^2 - x^2}\,dx`} />
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Set <InlineMath math={String.raw`x = a\sin\theta`} /> (<InlineMath math={String.raw`-\frac{\pi}{2} \le \theta \le \frac{\pi}{2}`} />, so <InlineMath math={String.raw`\cos\theta \ge 0`} />) and <InlineMath math={String.raw`dx = a\cos\theta\,d\theta`} />:
          </p>
          <BlockMath
            math={String.raw`\begin{aligned}
\int \sqrt{a^2 - x^2}\,dx &= \int (a\cos\theta)(a\cos\theta\,d\theta) = a^2\int \cos^2\theta\,d\theta = a^2\left(\frac{\theta}{2} + \frac{\sin 2\theta}{4}\right) + C \\
&= \frac{a^2}{2}\theta + \frac{a^2}{2}\sin\theta\cos\theta + C = \boxed{\frac{x}{2}\sqrt{a^2 - x^2} + \frac{a^2}{2}\arcsin\frac{x}{a} + C}.
\end{aligned}`}
          />
          <p className="text-sm text-white/80">
            Right-triangle back-substitution: since <InlineMath math={String.raw`\sin\theta = x/a`} /> and <InlineMath math={String.raw`\cos\theta = \sqrt{a^2-x^2}/a \ge 0`} />, <InlineMath math={String.raw`a^2\sin\theta\cos\theta = x\sqrt{a^2-x^2}`} /> and <InlineMath math={String.raw`\theta = \arcsin(x/a)`} />. This exact antiderivative yields circle area <InlineMath math={String.raw`\pi r^2`} /> in Module 15!
          </p>
        </div>
      </section>

      <TrigSubTriangleLab />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1">
          <li>Always keep <InlineMath math={String.raw`\sqrt{u^2} = |u|`} />; only drop absolute values after verifying the chosen principal interval keeps <InlineMath math={String.raw`\cos\theta, \sec\theta`} />, or <InlineMath math={String.raw`\tan\theta`} /> nonnegative!</li>
          <li>Never forget to multiply by <InlineMath math="dx" /> in <InlineMath math={String.raw`\theta`} /> (<InlineMath math={String.raw`a\cos\theta\,d\theta`} />, etc.) and restore <InlineMath math="x" /> in indefinite integrals.</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={9}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Trigonometric substitutions map quadratic radicals onto right triangles with controlled principal intervals, turning √(a²−x²) into power-reduced cos²θ and feeding directly back into algebraic/inverse-trig antiderivatives."
      />
    </div>
  );
};
