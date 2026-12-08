import React from 'react';
import { Clock, Sigma, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { VarianceExplorerLab } from './VarianceExplorerLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module03DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-10">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold font-mono uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <Sigma className="w-3.5 h-3.5" />
            Module 03 • Variance &amp; Standard Deviation
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            13 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Variance and Standard Deviation — Measuring Spread Through Squared Deviations
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          Squaring every deviation from the arithmetic mean prevents cancellation, amplifies large outliers, and yields clean algebraic transformation theorems. Taking its nonnegative square root restores the original data units.
        </p>
      </div>

      {/* Section 01: Definition, Units & Shortcut Formula Derivation */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Variance, Standard Deviation &amp; Derivation of the Shortcut Formula
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            For <InlineMath math={String.raw`x_1, \dots, x_n`} /> with mean <InlineMath math={String.raw`\bar{x}`} />, the elementary syllabus defines <strong className="text-white">variance</strong> <InlineMath math={String.raw`\sigma^2`} /> (using divisor <InlineMath math="n" />, distinct from the inferential sample-variance estimator dividing by <InlineMath math="n-1" />) and nonnegative <strong className="text-white">standard deviation</strong> <InlineMath math={String.raw`\sigma = \sqrt{\sigma^2}`} /> as:
          </p>
          <BlockMath math={String.raw`\boxed{\sigma^2 = \frac{1}{n}\sum_{i=1}^{n}(x_i - \bar{x})^2}, \qquad \boxed{\sigma = \sqrt{\frac{1}{n}\sum_{i=1}^{n}(x_i - \bar{x})^2}}.`} />
          <p>
            If observations are measured in metres, variance carries units of <InlineMath math={String.raw`\text{m}^2`} />, while standard deviation carries units of <InlineMath math={String.raw`\text{m}`} />. Expanding the square derives the <strong className="text-white">shortcut formula (&ldquo;mean of squares minus square of mean&rdquo;)</strong>:
          </p>
          <BlockMath math={String.raw`\begin{aligned} \sigma^2 &= \frac{1}{n}\sum_{i=1}^{n}\left(x_i^2 - 2x_i\bar{x} + \bar{x}^2\right) = \frac{\sum x_i^2}{n} - 2\bar{x}\left(\frac{\sum x_i}{n}\right) + \bar{x}^2 = \frac{\sum x_i^2}{n} - 2\bar{x}^2 + \bar{x}^2 \\ &\implies \boxed{\sigma^2 = \frac{\sum x_i^2}{n} - \bar{x}^2}. \end{aligned}`} />
          <p>
            Because every <InlineMath math={String.raw`(x_i - \bar{x})^2 \ge 0`} />, always <InlineMath math={String.raw`\sigma^2 \ge 0`} />, and <InlineMath math={String.raw`\sigma^2 = 0`} /> holds <strong className="text-white">if and only if</strong> every single observation equals <InlineMath math={String.raw`\bar{x}`} />. Furthermore, by Cauchy–Schwarz on <InlineMath math={String.raw`\sum |x_i - \bar{x}| \cdot 1`} />, we always have <InlineMath math={String.raw`\boxed{MD(\bar{x}) \le \sigma}`} />.
          </p>
        </div>
      </section>

      {/* Section 02: Affine Transformation Proofs */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Proofs of Translation Invariance &amp; Scaling Under yᵢ = axᵢ + b
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Suppose every observation undergoes the linear change <InlineMath math="y_i = ax_i + b" />. By linearity of the arithmetic mean, <InlineMath math={String.raw`\boxed{\bar{y} = a\bar{x} + b}`} />. Subtracting gives <InlineMath math={String.raw`y_i - \bar{y} = (ax_i + b) - (a\bar{x} + b) = a(x_i - \bar{x})`} />: the additive shift <InlineMath math="b" /> <strong className="text-white">cancels completely</strong>! Averaging the squares gives:
          </p>
          <BlockMath math={String.raw`\sigma_y^2 = \frac{1}{n}\sum (y_i - \bar{y})^2 = \frac{1}{n}\sum a^2(x_i - \bar{x})^2 \implies \boxed{\sigma_y^2 = a^2 \sigma_x^2}, \qquad \boxed{\sigma_y = |a|\sigma_x}.`} />
          <p>
            In particular: setting <InlineMath math="a = 1" /> shows adding a constant leaves both <InlineMath math={String.raw`\sigma^2`} /> and <InlineMath math={String.raw`\sigma`} /> invariant; and for negative <InlineMath math="a" /> (such as <InlineMath math="y = -2x + 1" />), the absolute value <InlineMath math="|a|" /> keeps standard deviation positive (<InlineMath math={String.raw`\sigma_y = 2\sigma_x`} />). Mean deviation about the correspondingly transformed mean or median also scales by <InlineMath math="|a|" />.
          </p>
        </div>
      </section>

      <VarianceExplorerLab />

      <SolvedExampleCard
        title="Variance and Standard Deviation of {2, 4, 6, 8, 10}"
        principle="Compute $\bar{x}$, verify via direct squared deviations $\frac{1}{n}\sum (x_i-\bar{x})^2$, and cross-check with the shortcut formula $\frac{1}{n}\sum x_i^2 - \bar{x}^2$."
        problem="Find the arithmetic mean, variance, and standard deviation of the dataset $\{2, 4, 6, 8, 10\}$."
        steps={[
          {
            label: 'Calculate the arithmetic mean',
            content: '$n = 5$, $\\sum x_i = 2+4+6+8+10 = 30 \\implies \\bar{x} = 30/5 = 6$.',
          },
          {
            label: 'Direct method vs. Shortcut check',
            content: 'Direct: $(2-6)^2+(4-6)^2+(6-6)^2+(8-6)^2+(10-6)^2 = 16+4+0+4+16 = 40 \\implies \\sigma^2 = 40/5 = 8$. Shortcut: $\\sum x_i^2 = 4+16+36+64+100 = 220 \\implies \\sigma^2 = 220/5 - 6^2 = 44 - 36 = 8$.',
          },
          {
            label: 'Take the positive square root',
            content: '$\\sigma = \\sqrt{8} = 2\\sqrt{2} \\approx 2.828$.',
          },
        ]}
        answer="$\boxed{\bar{x} = 6,\quad \sigma^2 = 8,\quad \sigma = 2\sqrt{2}}$"
        insight="Applying $y = 3x + 5$ yields $\\bar{y}=23$, $\\sigma_y^2 = 9(8) = 72$, $\\sigma_y = 6\\sqrt{2}$. Applying $y = -2x + 1$ yields $\\bar{y}=-11$, $\\sigma_y^2 = 4(8) = 32$, $\\sigma_y = |-2|\\cdot 2\\sqrt{2} = 4\\sqrt{2}$."
      />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1.5">
          <li>Writing <InlineMath math={String.raw`\sigma_y = a\sigma_x`} /> instead of <InlineMath math={String.raw`|a|\sigma_x`} /> when <InlineMath math="a &lt; 0" />, producing an impossible negative standard deviation.</li>
          <li>Confusing mean of squares <InlineMath math={String.raw`(\sum x_i^2)/n`} /> with square of mean <InlineMath math={String.raw`\bar{x}^2`} /> (remember: <InlineMath math={String.raw`\sigma^2 = \text{mean of squares} - \text{square of mean}`} />).</li>
          <li>Adding the constant <InlineMath math="b" /> to standard deviation or variance — shifts never alter spread.</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={2}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Translation invariance and quadratic scaling make variance algebraically powerful, especially when large numbers can be simplified by shifting and rescaling. Module 04 exploits those exact two properties to build the Assumed Mean and Step-Deviation methods for grouped data."
      />
    </div>
  );
};
