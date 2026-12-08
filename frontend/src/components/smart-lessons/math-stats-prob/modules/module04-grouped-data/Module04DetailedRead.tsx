import React from 'react';
import { Clock, Table, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { FrequencyDistributionStudioLab } from './FrequencyDistributionStudioLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module04DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-10">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold font-mono uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <Table className="w-3.5 h-3.5" />
            Module 04 • Grouped Data &amp; Methods
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            14 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Frequency Distributions — Direct, Assumed Mean and Step-Deviation Methods
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          Weighted frequency formulas extend variance seamlessly to large datasets, while translation (<InlineMath math="d_i = x_i - A" />) and scaling (<InlineMath math="u_i = (x_i - A)/h" />) compress arithmetic without changing a single digit of the true variance.
        </p>
      </div>

      {/* Section 01: Weighted Variance & Shortcut Formula */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Direct, Shortcut &amp; Frequency-Density Histograms
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Let <InlineMath math="m" /> distinct values or class marks <InlineMath math="x_i = (l_i + u_i)/2" /> carry frequencies <InlineMath math="f_i" />, with total observation count <InlineMath math={String.raw`N = \sum_{i=1}^m f_i`} />. For continuous grouped intervals, remember two key graphical/conceptual rules: rectangle area represents frequency in a histogram (so unequal class widths require <strong className="text-white">frequency density = fᵢ/wᵢ</strong> as bar height), and class-mark formulas yield grouped estimates of raw-data variance:
          </p>
          <BlockMath math={String.raw`\boxed{\sigma^2 = \frac{1}{N}\sum f_i(x_i - \bar{x})^2} = \boxed{\frac{\sum f_i x_i^2}{N} - \left(\frac{\sum f_i x_i}{N}\right)^2}, \qquad \sigma = \sqrt{\sigma^2}.`} />
        </div>
      </section>

      {/* Section 02: Assumed Mean & Step-Deviation Derivations + CV */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Derivations of Assumed Mean, Step-Deviation &amp; Coefficient of Variation
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Applying Module 03&apos;s affine theorem directly gives both computational shortcuts cleanly:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong className="text-white">Assumed Mean Method (<InlineMath math="d_i = x_i - A" />):</strong> Because shifting by <InlineMath math="-A" /> shifts the mean to <InlineMath math={String.raw`\bar{d} = \bar{x} - A`} /> while leaving variance completely invariant (<InlineMath math={String.raw`\sigma_d^2 = \sigma_x^2`} />), we obtain <InlineMath math={String.raw`\boxed{\bar{x} = A + \frac{\sum f_i d_i}{N}}`} /> and <InlineMath math={String.raw`\boxed{\sigma^2 = \frac{\sum f_i d_i^2}{N} - \left(\frac{\sum f_i d_i}{N}\right)^2}`} />.</li>
            <li><strong className="text-white">Step-Deviation Method (<InlineMath math={String.raw`u_i = (x_i - A)/h,\; h &gt; 0`} />):</strong> Since <InlineMath math="x_i = A + h u_i" />, Module 03&apos;s scaling rule gives <InlineMath math={String.raw`\sigma_x^2 = h^2 \sigma_u^2`} /> and <InlineMath math={String.raw`\sigma_x = h\sigma_u`} />:</li>
          </ul>
          <BlockMath math={String.raw`\boxed{\bar{x} = A + h\frac{\sum f_i u_i}{N}}, \qquad \boxed{\sigma^2 = h^2\left[\frac{\sum f_i u_i^2}{N} - \left(\frac{\sum f_i u_i}{N}\right)^2\right]}, \qquad \boxed{\sigma = h\sqrt{\frac{\sum f_i u_i^2}{N} - \left(\frac{\sum f_i u_i}{N}\right)^2}}.`} />
          <p>
            These are <em>not</em> distinct statistical measures — all three methods agree identically! Finally, when comparing relative variability across datasets measured on different units with strictly positive means (<InlineMath math={String.raw`\bar{x} &gt; 0`} /> on a true ratio scale), use the <strong className="text-white">Coefficient of Variation</strong>: <InlineMath math={String.raw`\boxed{CV = \frac{\sigma}{\bar{x}} \times 100\%}`} /> (undefined when <InlineMath math={String.raw`\bar{x} = 0`} />).
          </p>
        </div>
      </section>

      <FrequencyDistributionStudioLab />

      <SolvedExampleCard
        title="Unified Direct, Assumed Mean & Step-Deviation Calculation"
        principle="Show that Direct, Assumed Mean ($A=15$), and Step-Deviation ($A=15, h=10$) produce the exact same $\bar{x}=18$, $\sigma^2=61$, and $\sigma=\sqrt{61}$."
        problem="Compute the arithmetic mean and variance estimate for classes $0\text{–}10$ ($f=2$), $10\text{–}20$ ($f=3$), and $20\text{–}30$ ($f=5$)."
        steps={[
          {
            label: 'Direct & Class-Mark setup',
            content: '$N=10$, class marks $x_i = 5, 15, 25$. Direct gives $\\sum f_i x_i = 180 \\implies \\bar{x} = 18$, and $\\sum f_i(x_i-18)^2 = 2(-13)^2 + 3(-3)^2 + 5(7)^2 = 338+27+245 = 610 \\implies \\sigma^2 = 610/10 = 61$.',
          },
          {
            label: 'Verify via Step-Deviation (A = 15, h = 10)',
            content: 'Coding $u_i = (x_i - 15)/10$ gives $u_i = -1, 0, +1$. Then $\\sum f_i u_i = 2(-1)+3(0)+5(1) = 3$, $\\sum f_i u_i^2 = 2(1)+3(0)+5(1) = 7$.',
          },
          {
            label: 'Decode mean and variance back from u',
            content: '$\\bar{x} = 15 + 10(3/10) = 18$; $\\sigma^2 = 10^2\\bigl[7/10 - (3/10)^2\\bigr] = 100(0.70 - 0.09) = 61$, and $\\sigma = \\sqrt{61}$.',
          },
        ]}
        answer="$\boxed{\bar{x} = 18,\quad \sigma^2 = 61,\quad \sigma = \sqrt{61} \approx 7.810}$ (all three methods agree identically)."
        insight="Step-deviation reduced $5, 15, 25$ down to tiny integers $-1, 0, +1$ while multiplying the resulting $u$-variance by $h^2 = 100$ recovered $\\sigma^2 = 61$ exactly."
      />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1.5">
          <li>Multiplying <InlineMath math={String.raw`\sigma_u^2`} /> by <InlineMath math="h" /> instead of <InlineMath math="h^2" /> when computing variance from step deviations.</li>
          <li>Drawing bar heights equal to raw frequency instead of frequency density <InlineMath math="f_i/w_i" /> when class widths vary.</li>
          <li>Applying Coefficient of Variation when <InlineMath math={String.raw`\bar{x} \le 0`} /> or on arbitrary-zero scales (like Celsius temperature).</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={3}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Statistics Part A Complete: Observations → Mean & Median → Range → Mean Deviation → Variance & SD → Affine Transformations → Direct, Assumed Mean & Step-Deviation Grouped Methods. Part B begins in Module 05 with Random Experiments and Sample Spaces."
      />
    </div>
  );
};
