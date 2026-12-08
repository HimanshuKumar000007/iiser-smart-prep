import React from 'react';
import { Clock, Ruler } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { SkewShortestDistanceLab } from './SkewShortestDistanceLab';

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
            <Ruler className="w-3.5 h-3.5" />
            Module 08 · Signature Distance Theorem
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            12 min read
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          Shortest Distance Between Two Lines
        </h2>
        <p className="mt-3 text-[15px] sm:text-[15.5px] text-[#B7C6DE] leading-relaxed">
          Two skew lines admit a single unique segment perpendicular to both lines at once — projecting any bridge vector onto their cross product gives the exact minimum separation without calculus.
        </p>
      </div>

      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 · Derivation for Skew &amp; Parallel Lines
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            <strong className="text-white">Case 1: Skew Lines (<InlineMath math={String.raw`\vec{b}_1 \times \vec{b}_2 \neq \vec{0}`} />).</strong> Let{' '}
            <InlineMath math={String.raw`P^* \in L_1`} /> and <InlineMath math={String.raw`Q^* \in L_2`} /> be the endpoints of the common perpendicular. Because{' '}
            <InlineMath math={String.raw`\overrightarrow{P^*Q^*}`} /> is orthogonal to both <InlineMath math={String.raw`\vec{b}_1`} /> and{' '}
            <InlineMath math={String.raw`\vec{b}_2`} />, it points along the unit normal{' '}
            <InlineMath math={String.raw`\hat{n} = \frac{\vec{b}_1 \times \vec{b}_2}{\|\vec{b}_1 \times \vec{b}_2\|}`} />. Now notice that any vector bridging <InlineMath math="L_1" /> to <InlineMath math="L_2" /> — specifically{' '}
            <InlineMath math={String.raw`\overrightarrow{A_1A_2} = \vec{a}_2 - \vec{a}_1`} /> — equals{' '}
            <InlineMath math={String.raw`\overrightarrow{A_1P^*} + \overrightarrow{P^*Q^*} + \overrightarrow{Q^*A_2}`} />. Dotting with{' '}
            <InlineMath math={String.raw`\hat{n}`} /> annihilates the shifts along <InlineMath math={String.raw`\vec{b}_1`} /> and <InlineMath math={String.raw`\vec{b}_2`} />:
          </p>
          <BlockMath math={String.raw`d_{\text{skew}} = \left|(\vec{a}_2 - \vec{a}_1) \cdot \hat{n}\right| = \frac{\left|(\vec{a}_2 - \vec{a}_1) \cdot (\vec{b}_1 \times \vec{b}_2)\right|}{\|\vec{b}_1 \times \vec{b}_2\|}`} />
          <p>
            <strong className="text-white">Case 2: Parallel Lines (<InlineMath math={String.raw`\vec{b}_1 = \vec{b}_2 = \vec{b}`} />).</strong> Here{' '}
            <InlineMath math={String.raw`\vec{b}_1 \times \vec{b}_2 = \vec{0}`} /> would give <InlineMath math="0/0" />, so use parallelogram area divided by base length instead:
          </p>
          <BlockMath math={String.raw`d_{\parallel} = \frac{\|(\vec{a}_2 - \vec{a}_1) \times \vec{b}\|}{\|\vec{b}\|}`} />
        </div>
      </section>

      <SkewShortestDistanceLab />

      <SolvedExampleCard
        title="Shortest Distance Between Skew Lines"
        problem={String.raw`Find the shortest distance between the skew lines $\vec{r} = (\hat{i} + 2\hat{j} + \hat{k}) + \lambda(\hat{i} - \hat{j} + \hat{k})$ and $\vec{r} = (2\hat{i} - \hat{j} - \hat{k}) + \mu(2\hat{i} + \hat{j} + 2\hat{k})$.`}
        steps={[
          {
            label: 'Compute Difference Vector and Cross Product Normal',
            content: String.raw`$\vec{a}_2 - \vec{a}_1 = (1, -3, -2)$. Next, $\vec{b}_1 \times \vec{b}_2 = \begin{vmatrix}\hat{i}&\hat{j}&\hat{k}\\1&-1&1\\2&1&2\end{vmatrix} = -3\hat{i} + 0\hat{j} + 3\hat{k}$, with $\|\vec{b}_1 \times \vec{b}_2\| = \sqrt{(-3)^2 + 3^2} = 3\sqrt{2}$.`,
          },
          {
            label: 'Project onto Normal',
            content: String.raw`$|(\vec{a}_2 - \vec{a}_1) \cdot (\vec{b}_1 \times \vec{b}_2)| = |1(-3) + (-3)(0) + (-2)(3)| = |-9| = 9$, so $d = \frac{9}{3\sqrt{2}} = \frac{3\sqrt{2}}{2}$.`,
          },
        ]}
        answer={String.raw`$d = \frac{3}{\sqrt{2}} = \frac{3\sqrt{2}}{2}$ units.`}
      />

      <ModuleFooter
        currentIndex={7}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="The cross product b₁ × b₂ captures the unique common perpendicular direction between skew lines; projecting (a₂ - a₁) onto its unit vector yields the global minimum separation immediately."
      />
    </div>
  );
};
