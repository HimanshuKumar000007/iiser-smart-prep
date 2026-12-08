import React from 'react';
import { Clock, ArrowLeftRight, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { OneSidedSimulatorLab } from './OneSidedSimulatorLab';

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
    <div className="space-y-8">
      <div className="rounded-2xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 p-6 sm:p-8 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <ArrowLeftRight className="w-3.5 h-3.5" />
            Module 02 · Directional Limits
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            11 min read
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          Approaching from Both Directions — One-Sided Limits and Existence of Limits
        </h2>
        <p className="mt-3 text-[15px] sm:text-[15.5px] text-[#B7C6DE] leading-relaxed">
          Approaching <InlineMath math="a" /> from the left (<InlineMath math="x &lt; a" />) and from the right (<InlineMath math="x &gt; a" />) need not agree. An ordinary finite two-sided limit exists if and only if both one-sided limits converge to the exact same finite real value.
        </p>
      </div>

      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 · Left-Hand Limit, Right-Hand Limit &amp; Existence Criterion
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Writing <InlineMath math="x = a - h" /> (<InlineMath math={String.raw`h \to 0^+`} />) tracks the{' '}
            <strong className="text-white">left-hand limit (LHL)</strong> from values strictly below <InlineMath math="a" />, while{' '}
            <InlineMath math="x = a + h" /> tracks the <strong className="text-white">right-hand limit (RHL)</strong> from above:
          </p>
          <BlockMath math={String.raw`\text{LHL} = \lim_{x \to a^-} f(x) = \lim_{h \to 0^+} f(a - h), \qquad \text{RHL} = \lim_{x \to a^+} f(x) = \lim_{h \to 0^+} f(a + h)`} />
          <BlockMath math={String.raw`\boxed{\lim_{x \to a} f(x) = L \iff \lim_{x \to a^-} f(x) = \lim_{x \to a^+} f(x) = L \quad (L \in \mathbb{R})}`} />
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 · Archetypes: Absolute Value, Signum, Floor, Infinite &amp; Oscillatory Limits, and Endpoints
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-3">
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong className="text-white">Sharp Corners Exist (<InlineMath math="|x|" />):</strong>{' '}
              <InlineMath math={String.raw`\lim_{x\to 0^-} (-x) = 0 = \lim_{x\to 0^+} x \implies \lim_{x\to 0} |x| = 0`} />. A sharp corner does NOT block a limit!
            </li>
            <li>
              <strong className="text-white">Signum &amp; Floor Jumps:</strong>{' '}
              For <InlineMath math={String.raw`\operatorname{sgn}(x)`} /> at <InlineMath math="0" />, <InlineMath math={String.raw`\text{LHL} = -1 \neq +1 = \text{RHL}`} />. For greatest integer <InlineMath math={String.raw`\lfloor x \rfloor`} /> at any integer <InlineMath math="n" />, <InlineMath math={String.raw`\lim_{x\to n^-} \lfloor x \rfloor = n - 1 \neq n = \lim_{x\to n^+} \lfloor x \rfloor`} /> (while locally constant away from integers).
            </li>
            <li>
              <strong className="text-white">Unbounded Infinity vs. Oscillation:</strong>{' '}
              <InlineMath math={String.raw`\lim_{x\to 0^+} \frac{1}{x} = +\infty`} /> while <InlineMath math={String.raw`\lim_{x\to 0^-} \frac{1}{x} = -\infty`} />, whereas <InlineMath math={String.raw`\lim_{x\to 0} \frac{1}{x^2} = +\infty`} /> grows unboundedly positive on both sides (still not a finite limit). Meanwhile, <InlineMath math={String.raw`\sin(1/x)`} /> oscillates endlessly between <InlineMath math="-1" /> and <InlineMath math="1" /> along sequences <InlineMath math={String.raw`x_k = \frac{1}{2k\pi + \pi/2}`} /> (giving <InlineMath math="1" />) vs. <InlineMath math={String.raw`x_k = \frac{1}{2k\pi}`} /> (giving <InlineMath math="0" />), so no limit exists.
            </li>
            <li>
              <strong className="text-white">Domain Endpoints (<InlineMath math={String.raw`\sqrt{x}`} />):</strong>{' '}
              Since the real domain is <InlineMath math={String.raw`[0, \infty)`} />, <InlineMath math="x &lt; 0" /> is non-real and only the domain-accessible right-hand limit <InlineMath math={String.raw`\lim_{x\to 0^+}\sqrt{x} = 0`} /> is evaluated.
            </li>
          </ul>
        </div>
      </section>

      <OneSidedSimulatorLab />

      <SolvedExampleCard
        title="Testing Existence of a Piecewise Limit"
        problem={String.raw`Check whether $\lim_{x \to 1} f(x)$ exists for $f(x) = \begin{cases} 3x - 1, & x < 1 \\ 10, & x = 1 \\ x^2 + 1, & x > 1 \end{cases}$.`}
        steps={[
          {
            label: 'Evaluate LHL (using branch x < 1) and RHL (using branch x > 1)',
            content: String.raw`$\text{LHL} = \lim_{x \to 1^-} (3x - 1) = 3(1) - 1 = 2$. Meanwhile, $\text{RHL} = \lim_{x \to 1^+} (x^2 + 1) = 1^2 + 1 = 2$.`,
          },
          {
            label: 'Compare LHL and RHL (Ignoring f(1) = 10)',
            content: String.raw`Since $\text{LHL} = \text{RHL} = 2$ (finite), the two-sided limit exists and equals $2$, regardless of $f(1) = 10$.`,
          },
        ]}
        answer={String.raw`$\lim_{x \to 1} f(x) = 2$ (exists, even though $f(1) = 10 \neq 2$).`}
      />

      <ModuleFooter
        currentIndex={1}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="An ordinary finite limit requires LHL = RHL = L ∈ ℝ; jumps (sgn, floor), opposite infinities (1/x), and rapid oscillations (sin 1/x) violate agreement, while endpoint functions like √x use domain-relative one-sided limits."
      />
    </div>
  );
};
