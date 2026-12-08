import React from 'react';
import { Clock, TrendingUp } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { APBuilderLab } from './APBuilderLab';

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
            <TrendingUp className="w-3.5 h-3.5" />
            Module 02 · Constant Differences
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            11 min read
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          Arithmetic Progressions and General Terms
        </h2>
        <p className="mt-3 text-[15px] sm:text-[15.5px] text-[#B7C6DE] leading-relaxed">
          An arithmetic progression (AP) grows or shrinks by adding the exact same signed step <InlineMath math="d" /> at every transition — placing its discrete terms cleanly along a straight line of slope <InlineMath math="d" />.
        </p>
      </div>

      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 · Definition, General Term &amp; Term Spacing
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            A sequence <InlineMath math={String.raw`a_1, a_2, a_3, \dots`} /> is an <strong className="text-white">arithmetic progression</strong> with first term{' '}
            <InlineMath math="a_1 = a" /> and <strong className="text-white">common difference</strong> <InlineMath math="d" /> whenever consecutive terms satisfy{' '}
            <InlineMath math="a_{n+1} - a_n = d" /> (<InlineMath math="d &gt; 0" /> increasing, <InlineMath math="d &lt; 0" /> decreasing, <InlineMath math="d = 0" /> constant). Because reaching index{' '}
            <InlineMath math="n" /> from index <InlineMath math="1" /> takes <InlineMath math="n - 1" /> steps (not <InlineMath math="n" /> steps!):
          </p>
          <BlockMath math={String.raw`\boxed{a_n = a + (n - 1)d}, \qquad \boxed{a_n - a_m = (n - m)d \implies d = \frac{a_n - a_m}{n - m}} \quad (m \neq n)`} />
          <p>
            Checking by induction: base <InlineMath math="n=1" /> gives <InlineMath math={String.raw`a + 0\cdot d = a`} />; if <InlineMath math="a_k = a + (k-1)d" />, then{' '}
            <InlineMath math="a_{k+1} = a_k + d = a + kd" />. And when testing whether a target value <InlineMath math="L" /> appears in a non-constant AP (<InlineMath math={String.raw`d \neq 0`} />),{' '}
            <InlineMath math={String.raw`n = \frac{L - a}{d} + 1`} /> must evaluate to a <strong className="text-white">positive integer</strong>!
          </p>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 · Symmetric Term Templates &amp; Inserting Arithmetic Means
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            When the sum of consecutive AP terms is given, choosing a <strong className="text-white">symmetric representation</strong> cancels <InlineMath math="d" /> immediately:
          </p>
          <ul className="list-disc pl-6 space-y-1">
            <li><strong className="text-white">3 terms:</strong> <InlineMath math={String.raw`a-d,\; a,\; a+d`} /> (and for any three AP terms <InlineMath math="x,y,z" />, <InlineMath math="2y = x + z" />).</li>
            <li><strong className="text-white">4 terms:</strong> <InlineMath math={String.raw`a-3d,\; a-d,\; a+d,\; a+3d`} /> (note step size is <InlineMath math="2d" />!).</li>
            <li><strong className="text-white">5 terms:</strong> <InlineMath math={String.raw`a-2d,\; a-d,\; a,\; a+d,\; a+2d`} />.</li>
          </ul>
          <p>
            Meanwhile, inserting <InlineMath math="m" /> arithmetic means <InlineMath math={String.raw`A_1, \dots, A_m`} /> between <InlineMath math="A" /> and{' '}
            <InlineMath math="B" /> forms an <InlineMath math="(m+2)" />-term AP with <InlineMath math="m+1" /> equal gaps, giving common difference:
          </p>
          <BlockMath math={String.raw`B = A + (m + 1)d \implies \boxed{d = \frac{B - A}{m + 1}}, \qquad A_k = A + k d \quad (1 \le k \le m)`} />
        </div>
      </section>

      <APBuilderLab />

      <SolvedExampleCard
        title="Recovering an AP from Two Known Terms"
        problem={String.raw`In an arithmetic progression, $a_4 = 14$ and $a_9 = 34$. Find the first term $a$, common difference $d$, general term $a_n$, and check whether $50$ belongs to the progression.`}
        steps={[
          {
            label: 'Find Common Difference via Index Separation',
            content: String.raw`Using $d = \frac{a_9 - a_4}{9 - 4} = \frac{34 - 14}{5} = \frac{20}{5} = 4$.`,
          },
          {
            label: 'Recover First Term & Test 50',
            content: String.raw`$a_4 = a + 3d \implies 14 = a + 12 \implies a = 2$, so $a_n = 2 + (n - 1)4 = 4n - 2$. For $L = 50$, $n = \frac{50 - 2}{4} + 1 = 13 \in \mathbb{N}$.`,
          },
        ]}
        answer={String.raw`$a = 2,\; d = 4,\; a_n = 4n - 2$, and $50 = a_{13}$ is the 13th term.`}
      />

      <ModuleFooter
        currentIndex={1}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Every AP is a linear function of index n (slope = d) anchored at n=1: aₙ = a + (n-1)d, and inserting m means divides the span (B - A) across (m + 1) equal gaps."
      />
    </div>
  );
};
