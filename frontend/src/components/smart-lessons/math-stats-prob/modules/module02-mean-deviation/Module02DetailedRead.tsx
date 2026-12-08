import React from 'react';
import { Clock, Ruler, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { MeanDeviationStudioLab } from './MeanDeviationStudioLab';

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
    <div className="space-y-10">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold font-mono uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <Ruler className="w-3.5 h-3.5" />
            Module 02 • Mean Deviation
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            12 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Mean Deviation — Measuring Average Absolute Distance from a Central Value
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          Taking the absolute value <InlineMath math="d_i = |x_i - a|" /> turns signed offsets into pure nonnegative number-line distances from reference <InlineMath math="a" />, carrying the exact same physical units as the original data.
        </p>
      </div>

      {/* Section 01: Ungrouped, Discrete, Grouped Formulas */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Ungrouped, Discrete Frequency &amp; Grouped Continuous Mean Deviation
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            For <InlineMath math="n" /> ungrouped observations, the <strong className="text-white">mean deviation about reference value a</strong> (usually <InlineMath math={String.raw`a = \bar{x}`} /> or median <InlineMath math="a = M" />) is the average absolute distance:
          </p>
          <BlockMath math={String.raw`\boxed{MD(a) = \frac{1}{n}\sum_{i=1}^{n}|x_i - a|}, \qquad MD(\bar{x}) = \frac{\sum |x_i - \bar{x}|}{n}, \qquad MD(M) = \frac{\sum |x_i - M|}{n}.`} />
          <p>
            When observation <InlineMath math="x_i" /> occurs <InlineMath math="f_i" /> times with total frequency <InlineMath math={String.raw`N = \sum f_i`} />, repeating each term <InlineMath math="f_i" /> times yields the exact discrete-frequency formula. For continuous grouped intervals <InlineMath math="[l_i, u_i)" />, we replace each interval with its midpoint class mark <InlineMath math={String.raw`\boxed{x_i = (l_i + u_i)/2}`} /> to obtain a grouped estimate:
          </p>
          <BlockMath math={String.raw`\text{Discrete: } \boxed{MD(a) = \frac{\sum f_i|x_i - a|}{N}}, \qquad \text{Continuous grouped: } \boxed{MD(a) \approx \frac{\sum f_i|x_i - a|}{N}}.`} />
        </div>
      </section>

      {/* Section 02: Median Minimization Proof */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Why the Median Minimizes Total Absolute Deviation
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            For any exact raw or discrete-frequency dataset ordered as <InlineMath math={String.raw`x_{(1)} \le x_{(2)} \le \dots \le x_{(n)}`} />, pairing the outermost observations <InlineMath math="(x_{(k)}, x_{(n+1-k)})" /> shows that by the triangle inequality, <InlineMath math={String.raw`|a - x_{(k)}| + |x_{(n+1-k)} - a| \ge x_{(n+1-k)} - x_{(k)}`} />, with equality <em>precisely when</em> <InlineMath math={String.raw`x_{(k)} \le a \le x_{(n+1-k)}`} />. Placing <InlineMath math="a" /> at the median <InlineMath math="M" /> simultaneously lies inside every outer pair! Thus:
          </p>
          <BlockMath math={String.raw`\sum_{i=1}^{n}|x_i - a| \;\;\text{is minimized over all } a \in \mathbb{R} \text{ precisely when } \boxed{a = M \text{ (median)}} \implies MD(M) \le MD(\bar{x}).`} />
          <p>
            For an even count <InlineMath math="n = 2m" />, any <InlineMath math="a" /> across the entire middle interval <InlineMath math="[x_{(m)}, x_{(m+1)}]" /> attains that identical minimum! Keep in mind that for continuous grouped intervals, using class marks vs. interpolated grouped median gives an approximation rather than the exact raw-data minimum.
          </p>
        </div>
      </section>

      <MeanDeviationStudioLab />

      <SolvedExampleCard
        title="Grouped-Data Mean Deviation About the Mean"
        principle="Compute class marks $x_i = (l_i+u_i)/2$, find weighted mean $\bar{x} = \frac{\sum f_i x_i}{N}$, then average weighted absolute deviations $f_i |x_i - \bar{x}|$ over $N$."
        problem="Find the grouped mean deviation estimate about the arithmetic mean for the class intervals $0\text{–}10$, $10\text{–}20$, and $20\text{–}30$ with respective frequencies $2, 3, 5$."
        steps={[
          {
            label: 'Find class marks xᵢ and weighted mean x̄',
            content: 'Class marks are $x_1 = 5, x_2 = 15, x_3 = 25$. Total frequency $N = 2 + 3 + 5 = 10$. Weighted sum $\\sum f_i x_i = 2(5) + 3(15) + 5(25) = 10 + 45 + 125 = 180$, so $\\bar{x} = 180/10 = 18$.',
          },
          {
            label: 'Compute |xᵢ − x̄| and fᵢ|xᵢ − x̄|',
            content: 'Row 1: $f_1|5-18| = 2(13) = 26$. Row 2: $f_2|15-18| = 3(3) = 9$. Row 3: $f_3|25-18| = 5(7) = 35$. Total weighted absolute deviation $= 26 + 9 + 35 = 70$.',
          },
          {
            label: 'Divide by total frequency N',
            content: '$MD(\\bar{x}) \\approx \\frac{\\sum f_i |x_i - \\bar{x}|}{N} = \\frac{70}{10} = 7$.',
          },
        ]}
        answer="$\boxed{MD(\bar{x}) \approx 7}$ (in the original measurement units)."
        insight="Notice $N = 10$ is the sum of frequencies, NOT the number of classes ($3$). Notice also that the same dataset has ungrouped mean $\\bar{x}=18$ and discrete proxy variance $61$ in Module 04!"
      />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1.5">
          <li>Dividing <InlineMath math={String.raw`\sum f_i|x_i - a|`} /> by the number of table rows instead of total frequency <InlineMath math={String.raw`N = \sum f_i`} />.</li>
          <li>Forgetting absolute value bars around <InlineMath math={String.raw`x_i - \bar{x}`} />, which drops the result to zero.</li>
          <li>Claiming <InlineMath math={String.raw`MD(M) = MD(\bar{x})`} /> always holds — <InlineMath math={String.raw`MD(M) \le MD(\bar{x})`} />, with strict inequality whenever <InlineMath math={String.raw`M \neq \bar{x}`} /> in asymmetric distributions.</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={1}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Mean deviation directly averages nonnegative distances in original units and achieves its minimum at the median, though absolute values make algebraic analysis awkward. Next, Module 03 squares deviations instead, unlocking smooth algebraic rules and Standard Deviation."
      />
    </div>
  );
};
