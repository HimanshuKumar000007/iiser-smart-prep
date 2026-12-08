import React from 'react';
import { Clock, Layers } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { CompositionContinuityLab } from './CompositionContinuityLab';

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
    <div className="space-y-8">
      <div className="rounded-2xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 p-6 sm:p-8 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <Layers className="w-3.5 h-3.5" />
            Module 08 · Algebra of Continuity &amp; IVT
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            11 min read
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          Algebraic Properties of Continuous Functions &amp; Intermediate Values
        </h2>
        <p className="mt-3 text-[15px] sm:text-[15.5px] text-[#B7C6DE] leading-relaxed">
          Once elementary building blocks are known to be continuous, sums, products, safe quotients, compositions, and monotonic inverses automatically inherit continuity — giving rise to powerful root-existence guarantees.
        </p>
      </div>

      {/* Section 1: Sum, Difference, Product, Quotient */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 · Algebraic Combinations Preserving Continuity
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Suppose <InlineMath math="f" /> and <InlineMath math="g" /> are real functions continuous at <InlineMath math="x = a" />, and <InlineMath math={String.raw`c \in \mathbb{R}`} />. Because the limit of each combination passes cleanly inside by the Algebraic Limit Laws:
          </p>
          <BlockMath
            math={String.raw`\begin{aligned}
\text{1. Sum \& Difference:} \quad & (f \pm g)\text{ is continuous at } a \text{ since } \lim_{x \to a}(f(x)\pm g(x)) = f(a)\pm g(a). \\
\text{2. Scalar \& Product:} \quad & c f \text{ and } (f \cdot g) \text{ are continuous at } a. \\
\text{3. Quotient:} \quad & \frac{f}{g} \text{ is continuous at } a \text{ provided } \boxed{g(a) \neq 0}.
\end{aligned}`}
          />
          <div className="rounded-xl bg-amber-500/10 border border-amber-400/25 p-4 text-sm text-amber-100 leading-relaxed">
            <strong className="text-amber-300">Critical Warning — Sum of Two Discontinuous Functions:</strong>{' '}
            Even if both <InlineMath math="f" /> and <InlineMath math="g" /> are discontinuous at <InlineMath math="a" />, their sum <InlineMath math="f + g" /> or product <InlineMath math="fg" /> can still be continuous! For example, taking <InlineMath math={String.raw`g(x) = -f(x)`} /> yields <InlineMath math="(f+g)(x) = 0" />, which is continuous everywhere.
          </div>
        </div>
      </section>

      {/* Section 2: Composition & Absolute Value */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 · Continuity of Composite Functions &amp; Absolute Value
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            If <InlineMath math="g" /> is continuous at <InlineMath math="a" /> and <InlineMath math="f" /> is continuous at <InlineMath math="g(a)" />, then the composite function <InlineMath math={String.raw`(f \circ g)(x) = f(g(x))`} /> is continuous at <InlineMath math="a" />:
          </p>
          <BlockMath math={String.raw`\lim_{x \to a} f(g(x)) = f\!\left(\lim_{x \to a} g(x)\right) = f(g(a)).`} />
          <p>
            An immediate corollary uses <InlineMath math={String.raw`u \mapsto |u|`} />, which is continuous on all of <InlineMath math={String.raw`\mathbb{R}`} />:
          </p>
          <ul className="list-disc pl-6 space-y-1.5">
            <li>If <InlineMath math="f" /> is continuous at <InlineMath math="a" />, then <InlineMath math="|f|" /> is continuous at <InlineMath math="a" /> (e.g., <InlineMath math={String.raw`|\sin x|`} />, <InlineMath math={String.raw`|\ln x|`} /> on <InlineMath math={String.raw`(0,\infty)`} />).</li>
            <li>
              <strong className="text-white">False Converse:</strong> Continuity of <InlineMath math="|f|" /> does <strong className="text-rose-300">not</strong> imply continuity of <InlineMath math="f" />. Taking <InlineMath math="f(x) = -1" /> for <InlineMath math="x < 0" /> and <InlineMath math="+1" /> for <InlineMath math={String.raw`x \ge 0`} /> leaves <InlineMath math={String.raw`|f(x)| \equiv 1`} /> continuous everywhere despite <InlineMath math="f" /> jumping at <InlineMath math="0" />.
            </li>
          </ul>
        </div>
      </section>

      {/* Section 3: Inverses & IVT */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 03 · Inverse Continuity &amp; Intermediate Value Theorem (IVT)
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            If <InlineMath math="f" /> is strictly monotonic and continuous on an interval <InlineMath math="I" />, its image <InlineMath math="J = f(I)" /> is also an interval and its inverse <InlineMath math={String.raw`f^{-1}: J \to I`} /> is continuous on <InlineMath math="J" /> (reflection across <InlineMath math="y = x" /> preserves unbroken curves).
          </p>
          <div className="rounded-xl bg-[#0B1225] border border-cyan-500/25 p-5 space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-cyan-300">
              Intermediate Value Theorem (IVT)
            </div>
            <p className="text-[14.5px] text-[#DCE6F7]">
              If <InlineMath math="f" /> is continuous on the closed interval <InlineMath math="[a, b]" /> and <InlineMath math="C" /> is any number strictly between <InlineMath math="f(a)" /> and <InlineMath math="f(b)" />, then there exists <strong className="text-white">at least one</strong> point <InlineMath math={String.raw`c \in (a, b)`} /> such that <InlineMath math="f(c) = C" />.
            </p>
            <BlockMath math={String.raw`\text{Bolzano Root Corollary: } f \in C([a,b]) \text{ and } f(a)\cdot f(b) < 0 \implies \exists\, c \in (a,b) \text{ with } f(c) = 0.`} />
          </div>
          <p>
            Notice what IVT does <em>not</em> guarantee: it guarantees <em>existence</em> of a root, not uniqueness. Uniqueness requires an extra monotonic condition (or Rolle-type derivative sign later in calculus).
          </p>
        </div>
      </section>

      <CompositionContinuityLab />

      <SolvedExampleCard
        title="Establishing Domain-Wide Continuity of a Composite Radical Quotient"
        problem={String.raw`Determine the exact set of real numbers where $h(x) = \frac{\sin\sqrt{x}}{\,x - 4\,}$ is continuous, stating the theorem justifying each domain point.`}
        steps={[
          {
            label: 'Analyse the inner radical',
            content: String.raw`The domain of $\sqrt{x}$ is $[0, \infty)$, and $x \mapsto \sqrt{x}$ is continuous everywhere on $[0, \infty)$ (right-continuous at $x = 0$).`,
          },
          {
            label: 'Compose with the outer sine function',
            content: String.raw`Since $u \mapsto \sin u$ is continuous on all of $\mathbb{R}$, the composite numerator $N(x) = \sin\sqrt{x}$ is continuous on all of $[0, \infty)$.`,
          },
          {
            label: 'Inspect the quotient condition',
            content: String.raw`The denominator $D(x) = x - 4$ is a polynomial (continuous everywhere) and vanishes solely at $x = 4$. By the quotient continuity law, $h = N/D$ is continuous whenever both numerator and denominator are continuous and $D(x) \neq 0$.`,
          },
        ]}
        answer={String.raw`$h(x)$ is continuous on $[0, 4) \cup (4, \infty)$ (and has an infinite/asymptotic discontinuity at $x = 4$ since $\sin 2 \neq 0$).`}
        insight={String.raw`Evaluating $\sin\sqrt{4} = \sin 2 \approx 0.9093 \neq 0$ confirms $x = 4$ is a non-zero over zero vertical asymptote rather than a removable hole.`}
      />

      <ModuleFooter
        currentIndex={7}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Continuous functions remain continuous under arithmetic operations (excluding denominator zeros), safe compositions, and monotonic inversion. Continuity on closed intervals forbids skipping intermediate values — yet beware false converses for |f| and f + g."
      />
    </div>
  );
};
