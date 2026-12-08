import React from 'react';
import { Clock, TrendingUp } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { SlopeAngleStudio } from './SlopeAngleStudio';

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
    <div className="space-y-8">
      <div className="rounded-2xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 p-6 sm:p-8 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <TrendingUp className="w-3.5 h-3.5" />
            Module 03 · Direction &amp; Orientation
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            11 min read
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          Slope and Angle Between Two Lines
        </h2>
        <p className="mt-3 text-[15px] sm:text-[15.5px] text-[#B7C6DE] leading-relaxed">
          Slope compresses a line&apos;s geometric orientation into a single real rate of rise per unit run — connecting trigonometry, collinearity, perpendicularity, and vector dot products.
        </p>
      </div>

      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 · Inclination and Slope
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            The <strong className="text-white">inclination</strong> <InlineMath math={String.raw`\theta`} /> of a line is the counterclockwise angle it makes with the positive{' '}
            <InlineMath math="x" />-axis, restricted to <InlineMath math={String.raw`0^\circ \le \theta < 180^\circ`} /> (horizontal lines have{' '}
            <InlineMath math={String.raw`\theta = 0^\circ`} />). Whenever <InlineMath math={String.raw`\theta \neq 90^\circ`} />, the{' '}
            <strong className="text-white">slope</strong> (gradient) is:
          </p>
          <BlockMath math={String.raw`m = \tan\theta = \frac{y_2 - y_1}{x_2 - x_1} \qquad (x_2 \neq x_1)`} />
          <p>
            When a line is vertical (<InlineMath math={String.raw`\theta = 90^\circ,\; x_2 = x_1`} />), <InlineMath math={String.raw`\tan 90^\circ`} /> does not exist as a finite real number — its slope is strictly{' '}
            <strong className="text-white">undefined</strong>. Meanwhile, three distinct points <InlineMath math="A, B, C" /> are collinear if and only if{' '}
            <InlineMath math="m_{AB} = m_{BC}" /> (or all three share the same vertical <InlineMath math="x" />-coordinate).
          </p>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 · Angle Between Two Lines &amp; Vector Bridge
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Let non-vertical lines <InlineMath math="L_1, L_2" /> have inclinations <InlineMath math={String.raw`\theta_1, \theta_2`} /> and slopes{' '}
            <InlineMath math={String.raw`m_1 = \tan\theta_1,\; m_2 = \tan\theta_2`} />. An angle between them is{' '}
            <InlineMath math={String.raw`\phi = \pm(\theta_2 - \theta_1)`} />. Taking the tangent difference identity:
          </p>
          <BlockMath math={String.raw`\tan(\theta_2 - \theta_1) = \frac{\tan\theta_2 - \tan\theta_1}{1 + \tan\theta_2\tan\theta_1} \implies \tan\phi_{\text{acute}} = \left|\frac{m_2 - m_1}{1 + m_1 m_2}\right|`} />
          <ul className="list-disc pl-6 space-y-1.5">
            <li>
              <strong className="text-white">Parallelism:</strong> <InlineMath math={String.raw`\tan\phi = 0 \iff m_1 = m_2`} /> (or both lines are vertical).
            </li>
            <li>
              <strong className="text-white">Perpendicularity:</strong> <InlineMath math={String.raw`1 + m_1 m_2 = 0 \iff m_1 m_2 = -1`} /> (or one horizontal <InlineMath math="m=0" /> and one vertical). Equivalently, their unit direction vectors{' '}
              <InlineMath math={String.raw`\vec{d}_1 = (1, m_1)`} /> and <InlineMath math={String.raw`\vec{d}_2 = (1, m_2)`} /> have dot product{' '}
              <InlineMath math={String.raw`\vec{d}_1 \cdot \vec{d}_2 = 1 + m_1 m_2 = 0`} />!
            </li>
          </ul>
        </div>
      </section>

      <SlopeAngleStudio />

      <SolvedExampleCard
        title="Lines Inclined at 45 Degrees to a Given Line"
        problem={String.raw`Find the slopes of the lines passing through $(1, 2)$ that make an angle of $45^\circ$ with the line $2x - y + 1 = 0$.`}
        steps={[
          {
            label: 'Identify the Reference Slope',
            content: String.raw`Rewriting $2x - y + 1 = 0$ as $y = 2x + 1$ gives $m_1 = 2$.`,
          },
          {
            label: 'Apply the Acute-Angle Formula',
            content: String.raw`Let the required slope be $m$. Setting $\tan 45^\circ = 1 = \left|\frac{m - 2}{1 + 2m}\right|$ splits into two cases: $\frac{m - 2}{1 + 2m} = 1$ or $\frac{m - 2}{1 + 2m} = -1$.`,
          },
          {
            label: 'Solve Both Linear Equations',
            content: String.raw`Case 1: $m - 2 = 1 + 2m \implies m = -3$. Case 2: $m - 2 = -1 - 2m \implies 3m = 1 \implies m = \frac{1}{3}$.`,
          },
        ]}
        answer={String.raw`The two slopes are $m = -3$ and $m = \frac{1}{3}$ (notice $(-3)\cdot\frac{1}{3} = -1$, so the two solution lines are perpendicular to each other!).`}
      />

      <ModuleFooter
        currentIndex={2}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Slope m = tan θ bridges Cartesian geometry and trigonometry; vertical lines require special θ = 90° handling, while parallel (m₁ = m₂) and perpendicular (m₁m₂ = -1) laws fall straight out of tangent addition or vector dot products."
      />
    </div>
  );
};
