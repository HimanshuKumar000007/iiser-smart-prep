import React from 'react';
import { Clock, Activity } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { TrigLimitUnitCircleLab } from './TrigLimitUnitCircleLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module05DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-8">
      <div className="rounded-2xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 p-6 sm:p-8 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <Activity className="w-3.5 h-3.5" />
            Module 05 · Trigonometric Limits
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            12 min read
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          Standard Trigonometric Limits — Radian Measure, Geometric Proofs and Important Results
        </h2>
        <p className="mt-3 text-[15px] sm:text-[15.5px] text-[#B7C6DE] leading-relaxed">
          Measured strictly in <strong className="text-white">radians</strong>, arc length on the unit circle equals angle <InlineMath math="x" /> — giving a clean geometric area sandwich that proves <InlineMath math={String.raw`\lim_{x\to 0}\frac{\sin x}{x} = 1`} /> without circular differentiation rules.
        </p>
      </div>

      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 · Noncircular Unit-Circle Geometric Proof of <InlineMath math={String.raw`\lim_{x\to 0}\frac{\sin x}{x} = 1`} />
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            From the unit circle definition of coordinates <InlineMath math={String.raw`(\cos x, \sin x)`} />, as <InlineMath math={String.raw`x \to 0`} />, point <InlineMath math="B" /> approaches <InlineMath math="A(1, 0)" />, so <InlineMath math={String.raw`\lim_{x\to 0}\sin x = 0`} /> and <InlineMath math={String.raw`\lim_{x\to 0}\cos x = 1`} />. Now restrict to <InlineMath math={String.raw`0 &lt; x &lt; \frac{\pi}{2}`} /> radians on the unit circle centered at <InlineMath math="O" /> with <InlineMath math="A(1, 0)" />, <InlineMath math={String.raw`B(\cos x, \sin x)`} />, and vertical tangent at <InlineMath math="A" /> meeting ray <InlineMath math="OB" /> at <InlineMath math={String.raw`T(1, \tan x)`} />. Comparing nested areas:
          </p>
          <BlockMath math={String.raw`\text{Area}(\triangle OAB) < \text{Area}(\text{Sector } OAB) < \text{Area}(\triangle OAT) \implies \frac{1}{2}\sin x < \frac{1}{2}x < \frac{1}{2}\tan x`} />
          <p>
            Since <InlineMath math={String.raw`\sin x &gt; 0`} />, divide all three parts by <InlineMath math={String.raw`\frac{1}{2}\sin x`} /> and take reciprocals (flipping inequalities):
          </p>
          <BlockMath math={String.raw`1 < \frac{x}{\sin x} < \frac{1}{\cos x} \implies \cos x < \frac{\sin x}{x} < 1`} />
          <p>
            Because <InlineMath math={String.raw`\lim_{x\to 0^+} \cos x = 1`} />, the <strong className="text-white">Squeeze Theorem</strong> forces <InlineMath math={String.raw`\lim_{x\to 0^+} \frac{\sin x}{x} = 1`} />. Since <InlineMath math={String.raw`\frac{\sin(-x)}{-x} = \frac{\sin x}{x}`} /> is even, the left-hand limit also equals <InlineMath math="1" />:
          </p>
          <BlockMath math={String.raw`\boxed{\lim_{x \to 0} \frac{\sin x}{x} = 1} \qquad \text{(} x \text{ in radians; if in degrees, limit is } \frac{\pi}{180}\text{!)}`} />
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 · Derived Standard Identities &amp; Squeezed Oscillations
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Combining <InlineMath math={String.raw`\tan x = \frac{\sin x}{\cos x}`} /> and the half-angle identity <InlineMath math={String.raw`1 - \cos x = 2\sin^2(x/2)`} /> directly produces the remaining trigonometric workhorses (<InlineMath math={String.raw`b \neq 0`} />):
          </p>
          <BlockMath math={String.raw`\begin{aligned}
\lim_{x\to 0}\frac{\tan x}{x} &= \lim_{x\to 0}\frac{\sin x}{x}\cdot\frac{1}{\cos x} = \boxed{1}, \\
\lim_{x\to 0}\frac{1 - \cos x}{x^2} &= \lim_{x\to 0} \frac{2\sin^2(x/2)}{4(x/2)^2} = \boxed{\frac{1}{2}} \qquad \left(\text{and } \lim_{x\to 0}\frac{1-\cos x}{x} = 0\right), \\
\lim_{x\to 0}\frac{\sin ax}{x} &= a,\qquad \lim_{x\to 0}\frac{\sin ax}{\sin bx} = \boxed{\frac{a}{b}},\qquad \lim_{x\to 0}\frac{1-\cos ax}{x^2} = \boxed{\frac{a^2}{2}}
\end{aligned}`} />
          <p>
            For limits at non-zero <InlineMath math="a" />, substitute <InlineMath math={String.raw`h = x - a \to 0`} />. And when a vanishing factor multiplies a bounded wave, <InlineMath math={String.raw`-|x| \le x\sin(1/x) \le |x|`} /> proves <InlineMath math={String.raw`\boxed{\lim_{x\to 0} x\sin(1/x) = 0}`} /> via Squeeze Theorem!
          </p>
        </div>
      </section>

      <TrigLimitUnitCircleLab />

      <SolvedExampleCard
        title="Combining Sine and Cosine Standard Limits"
        problem={String.raw`Evaluate $\lim_{x \to 0} \frac{1 - \cos 3x}{x \sin 5x}$ without using differentiation or L'Hôpital's rule.`}
        steps={[
          {
            label: 'Insert Matching Standard Powers of x',
            content: String.raw`Divide numerator and denominator by $x^2$: $\frac{\frac{1 - \cos 3x}{x^2}}{\frac{\sin 5x}{x}}$.`,
          },
          {
            label: 'Apply Generalized Limits',
            content: String.raw`Numerator $\to \frac{3^2}{2} = \frac{9}{2}$, and denominator $\to 5 \neq 0$. Dividing gives $\frac{9/2}{5} = \frac{9}{10}$.`,
          },
        ]}
        answer={String.raw`$\frac{9}{10}$.`}
      />

      <ModuleFooter
        currentIndex={4}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Radian geometry on the unit circle traps sin(x)/x cleanly between cos x and 1; tangent, (1 - cos ax)/x² = a²/2, and sin(ax)/sin(bx) = a/b all follow purely algebraically from that single theorem."
      />
    </div>
  );
};
