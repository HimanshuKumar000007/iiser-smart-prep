import React from 'react';
import { Clock, Layers } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { GeneralLineExplorer } from './GeneralLineExplorer';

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
            <Layers className="w-3.5 h-3.5" />
            Module 05 · Unified Linear Geometry
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            11 min read
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          General Equation of a Line
        </h2>
        <p className="mt-3 text-[15px] sm:text-[15.5px] text-[#B7C6DE] leading-relaxed">
          Every straight line — horizontal, vertical, or oblique — is the solution set of one universal first-degree equation <InlineMath math="Ax + By + C = 0" /> with <InlineMath math={String.raw`(A, B) \neq (0, 0)`} />.
        </p>
      </div>

      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 · Geometric Meaning of A, B, and C
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Rewrite <InlineMath math="Ax + By + C = 0" /> in vector dot-product form using any fixed point{' '}
            <InlineMath math="(x_0, y_0)" /> on the line: since <InlineMath math="Ax_0 + By_0 + C = 0" />, subtracting gives:
          </p>
          <BlockMath math={String.raw`A(x - x_0) + B(y - y_0) = 0 \iff \vec{n} \cdot (\vec{r} - \vec{r}_0) = 0, \qquad \vec{n} = (A, B)`} />
          <p>
            Hence <InlineMath math={String.raw`\vec{n} = (A, B)`} /> is <strong className="text-white">strictly perpendicular (normal)</strong> to the line, and{' '}
            <InlineMath math={String.raw`\vec{d} = (-B, A)`} /> points along the line! From this single insight come all reductions:
          </p>
          <ul className="list-disc pl-6 space-y-1.5">
            <li>
              <strong className="text-white">Slope-Intercept (when <InlineMath math={String.raw`B \neq 0`} />):</strong>{' '}
              <InlineMath math={String.raw`y = -\frac{A}{B}x - \frac{C}{B}`} />, so <InlineMath math={String.raw`m = -\frac{A}{B}`} /> and{' '}
              <InlineMath math={String.raw`c = -\frac{C}{B}`} />. When <InlineMath math="B = 0" />, <InlineMath math="x = -C/A" /> is vertical.
            </li>
            <li>
              <strong className="text-white">Intercept Form (when <InlineMath math={String.raw`A,B,C \neq 0`} />):</strong>{' '}
              <InlineMath math="x" />-intercept <InlineMath math="a = -C/A" /> and <InlineMath math="y" />-intercept <InlineMath math="b = -C/B" />.
            </li>
            <li>
              <strong className="text-white">Normal Form:</strong> divide by <InlineMath math={String.raw`\pm\sqrt{A^2 + B^2}`} /> chosen so that the right-hand side{' '}
              <InlineMath math={String.raw`p = \frac{|C|}{\sqrt{A^2+B^2}} \ge 0`} />.
            </li>
          </ul>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 · Pair of Lines &amp; Determinant Classification
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Comparing two lines <InlineMath math="L_1: A_1 x + B_1 y + C_1 = 0" /> and <InlineMath math="L_2: A_2 x + B_2 y + C_2 = 0" /> via their normals{' '}
            <InlineMath math={String.raw`\vec{n}_1 = (A_1, B_1)`} /> and <InlineMath math={String.raw`\vec{n}_2 = (A_2, B_2)`} /> handles vertical and oblique lines uniformly without ever dividing by zero slopes:
          </p>
          <BlockMath math={String.raw`\begin{aligned}
\text{Parallel / Coincident:} &\quad A_1 B_2 - A_2 B_1 = 0 \quad \left(\text{coincident if also proportional with } C_1, C_2\right) \\
\text{Perpendicular:} &\quad \vec{n}_1 \cdot \vec{n}_2 = A_1 A_2 + B_1 B_2 = 0
\end{aligned}`} />
          <p>
            When <InlineMath math={String.raw`\Delta = A_1 B_2 - A_2 B_1 \neq 0`} />, Cramer&apos;s rule gives their unique intersection point{' '}
            <InlineMath math={String.raw`\left(\frac{B_1 C_2 - B_2 C_1}{\Delta},\; \frac{C_1 A_2 - C_2 A_1}{\Delta}\right)`} />. Also, any line parallel to{' '}
            <InlineMath math="Ax + By + C = 0" /> has the template <InlineMath math="Ax + By + k = 0" />, and any perpendicular line has the template{' '}
            <InlineMath math="Bx - Ay + k = 0" />.
          </p>
        </div>
      </section>

      <GeneralLineExplorer />

      <SolvedExampleCard
        title="Perpendicular Line Through an Intersection"
        problem={String.raw`Find the equation of the line perpendicular to $3x - 4y + 5 = 0$ passing through the point $(2, -1)$, and convert it to intercept form.`}
        steps={[
          {
            label: 'Write the Perpendicular Template',
            content: String.raw`Swapping coefficients $(3, -4)$ and flipping one sign yields the normal template $4x + 3y + k = 0$ (check dot product: $3(4) + (-4)(3) = 0$).`,
          },
          {
            label: 'Impose Point (2, -1)',
            content: String.raw`Substitute $x = 2, y = -1$: $4(2) + 3(-1) + k = 0 \implies 5 + k = 0 \implies k = -5$, giving $4x + 3y - 5 = 0$.`,
          },
          {
            label: 'Convert to Intercept Form',
            content: String.raw`Rewrite as $4x + 3y = 5$ and divide by $5$: $\frac{x}{5/4} + \frac{y}{5/3} = 1$.`,
          },
        ]}
        answer={String.raw`$4x + 3y - 5 = 0$, or in intercept form $\frac{x}{5/4} + \frac{y}{5/3} = 1$.`}
      />

      <ModuleFooter
        currentIndex={4}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Viewing Ax + By + C = 0 as n·(r - r₀) = 0 with normal (A, B) eliminates vertical-line edge-case exceptions: perpendicularity becomes A₁A₂ + B₁B₂ = 0, and parallel/perpendicular line families become one-step coefficient swaps."
      />
    </div>
  );
};
