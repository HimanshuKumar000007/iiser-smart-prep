import React from 'react';
import { Clock, BarChart2, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { ModuleFooter } from '../../ModuleFooter';
import { DispersionExplorerLab } from './DispersionExplorerLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module01DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-10">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold font-mono uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <BarChart2 className="w-3.5 h-3.5" />
            Module 01 • Statistics Foundations
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            11 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Understanding Statistical Variability — Why Averages Are Not Enough
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          Measures of central tendency condense a dataset into a single typical center, but two distributions with identical averages can differ dramatically in spread, reliability, and risk.
        </p>
      </div>

      {/* Section 01: Central Tendency vs Dispersion */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Central Tendency, Arithmetic Mean, Median &amp; Why Spread Matters
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Consider two datasets: <InlineMath math={String.raw`A = \{4, 5, 6\}`} /> and <InlineMath math={String.raw`B = \{0, 5, 10\}`} />. Both share the exact arithmetic mean <InlineMath math={String.raw`\bar{x} = 5`} /> and median <InlineMath math="M = 5" />, yet <InlineMath math="B" /> spreads five times wider around that center! Knowing the center never tells us how tightly observations cluster.
          </p>
          <p>
            Recall the core measures of center used as reference points throughout dispersion:
          </p>
          <BlockMath math={String.raw`\boxed{\bar{x} = \frac{\sum_{i=1}^{n} x_i}{n}} \qquad\text{or weighted:}\qquad \boxed{\bar{x} = \frac{\sum f_i x_i}{\sum f_i}}, \qquad \text{grouped median estimate: } \boxed{M = l + \left(\frac{N/2 - F}{f}\right)h},`} />
          <p>
            where for ungrouped data the <strong className="text-white">median</strong> <InlineMath math="M" /> is the middle ordered value (for odd <InlineMath math="n" />) or average of the two central ordered values (for even <InlineMath math="n" />), and in the grouped interpolation formula <InlineMath math="l" /> is the lower class boundary of the median class, <InlineMath math="N" /> is total frequency, <InlineMath math="F" /> is cumulative frequency strictly before the median class, <InlineMath math="f" /> is the median-class frequency, and <InlineMath math="h" /> is its class width.
          </p>
        </div>
      </section>

      {/* Section 02: Range & Signed Deviations Theorem */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Range &amp; Why Signed Deviations from the Mean Cancel
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            The simplest measure of dispersion is the <strong className="text-white">range</strong>, <InlineMath math={String.raw`\boxed{R = x_{\max} - x_{\min}}`} />. While nonnegative (<InlineMath math="R = 0" /> when all values coincide) and immediate to compute, range ignores every intermediate observation and reacts violently to a single extreme outlier.
          </p>
          <p>
            To incorporate every observation, measure individual signed deviations <InlineMath math="d_i = x_i - a" /> from a central reference <InlineMath math="a" />. However, summing signed deviations from the arithmetic mean <InlineMath math={String.raw`\bar{x}`} /> always vanishes identically:
          </p>
          <BlockMath math={String.raw`\sum_{i=1}^{n}(x_i - \bar{x}) = \sum_{i=1}^{n} x_i - n\bar{x} = n\bar{x} - n\bar{x} = \boxed{0}.`} />
          <p>
            Because positive and negative deviations cancel to zero, their average conveys nothing about spread. To capture dispersion faithfully, we must strip out signs using either <strong className="text-white">absolute values</strong> <InlineMath math="|x_i - a|" /> (Mean Deviation, Module 02) or <strong className="text-white">squares</strong> <InlineMath math={String.raw`(x_i - \bar{x})^2`} /> (Variance and Standard Deviation, Module 03).
          </p>
        </div>
      </section>

      <DispersionExplorerLab />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1.5">
          <li>Assuming equal means (or equal medians) imply identical variability across two groups.</li>
          <li>Trying to use the average signed deviation <InlineMath math={String.raw`\frac{1}{n}\sum(x_i - \bar{x})`} /> as a dispersion measure — it is identically <InlineMath math="0" /> for every finite dataset.</li>
          <li>Confusing negative values inside observations with negative dispersion: all dispersion measures satisfy <InlineMath math={String.raw`\ge 0`} />.</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={0}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Dispersion captures variability invisible to averages alone, and because signed deviations around the mean always sum to zero, we need nonnegative summaries. Next, Module 02 eliminates signs with absolute distances via Mean Deviation."
      />
    </div>
  );
};
