import React from 'react';
import { Clock, GitCommitHorizontal } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { LineEquationBuilderLab } from './LineEquationBuilderLab';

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
    <div className="space-y-8">
      <div className="rounded-2xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 p-6 sm:p-8 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <GitCommitHorizontal className="w-3.5 h-3.5" />
            Module 04 · Standard Line Representations
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            12 min read
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          Various Forms of Equations of Straight Lines
        </h2>
        <p className="mt-3 text-[15px] sm:text-[15.5px] text-[#B7C6DE] leading-relaxed">
          Every straight line can be written in multiple algebraic dialects — each tailored to whatever geometric data (points, slope, intercepts, origin normal, or signed distance) you are given.
        </p>
      </div>

      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 · Axis-Aligned, Point-Slope, and Slope-Intercept Forms
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            A horizontal line through <InlineMath math="(0, k)" /> keeps <InlineMath math="y = k" /> constant, while a vertical line through{' '}
            <InlineMath math="(h, 0)" /> keeps <InlineMath math="x = h" /> constant. For any non-vertical line through{' '}
            <InlineMath math="P_1(x_1, y_1)" /> with slope <InlineMath math="m" />, equating the slope from{' '}
            <InlineMath math="P_1" /> to a moving point <InlineMath math="(x, y)" /> gives the{' '}
            <strong className="text-white">Point-Slope Form</strong>:
          </p>
          <BlockMath math={String.raw`y - y_1 = m(x - x_1)`} />
          <p>
            Replacing <InlineMath math="m" /> by <InlineMath math={String.raw`\frac{y_2-y_1}{x_2-x_1}`} /> yields the{' '}
            <strong className="text-white">Two-Point Form</strong>, while specializing <InlineMath math="(x_1, y_1) = (0, c)" /> yields the{' '}
            <strong className="text-white">Slope-Intercept Form</strong> <InlineMath math="y = mx + c" />.
          </p>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 · Intercept, Normal, and Parametric Forms
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            <strong className="text-white">Double-Intercept Form:</strong> A line cutting non-zero intercepts{' '}
            <InlineMath math="a" /> on the <InlineMath math="x" />-axis and <InlineMath math="b" /> on the <InlineMath math="y" />-axis satisfies:
          </p>
          <BlockMath math={String.raw`\frac{x}{a} + \frac{y}{b} = 1 \qquad (a \neq 0,\; b \neq 0)`} />
          <p>
            <strong className="text-white">Normal Form (Derivation):</strong> Drop the perpendicular <InlineMath math="ON" /> of length{' '}
            <InlineMath math={String.raw`p \ge 0`} /> from the origin to the line, making angle <InlineMath math={String.raw`\alpha`} /> with <InlineMath math="+x" />. The foot is{' '}
            <InlineMath math={String.raw`N(p\cos\alpha, p\sin\alpha)`} /> and the unit normal vector is <InlineMath math={String.raw`\hat{n} = (\cos\alpha, \sin\alpha)`} />. Any point{' '}
            <InlineMath math="P(x,y)" /> lies on the line iff <InlineMath math={String.raw`\overrightarrow{OP} \cdot \hat{n} = p`} />:
          </p>
          <BlockMath math={String.raw`x\cos\alpha + y\sin\alpha = p \qquad (p \ge 0)`} />
          <p>
            <strong className="text-white">Parametric (Symmetric) Form:</strong> Starting at <InlineMath math="(x_1, y_1)" /> and moving signed distance{' '}
            <InlineMath math="r" /> along inclination <InlineMath math={String.raw`\theta`} /> reaches <InlineMath math={String.raw`(x_1 + r\cos\theta,\; y_1 + r\sin\theta)`} />:
          </p>
          <BlockMath math={String.raw`\frac{x - x_1}{\cos\theta} = \frac{y - y_1}{\sin\theta} = r`} />
        </div>
      </section>

      <div className="overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.02]">
        <table className="w-full text-left text-xs sm:text-sm text-[#CAD4E5]">
          <thead className="bg-white/[0.04] text-cyan-300 uppercase text-[11px] tracking-wider">
            <tr>
              <th className="px-4 py-3">Form</th>
              <th className="px-4 py-3">Equation</th>
              <th className="px-4 py-3">When It Fails / Edge Case</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            <tr>
              <td className="px-4 py-2.5 font-medium text-white">Slope-Intercept</td>
              <td className="px-4 py-2.5"><InlineMath math="y = mx + c" /></td>
              <td className="px-4 py-2.5">Vertical lines (<InlineMath math="x = h" />)</td>
            </tr>
            <tr>
              <td className="px-4 py-2.5 font-medium text-white">Intercept</td>
              <td className="px-4 py-2.5"><InlineMath math={String.raw`\frac{x}{a} + \frac{y}{b} = 1`} /></td>
              <td className="px-4 py-2.5">Horizontal, vertical, or origin-passing lines</td>
            </tr>
            <tr>
              <td className="px-4 py-2.5 font-medium text-white">Normal</td>
              <td className="px-4 py-2.5"><InlineMath math={String.raw`x\cos\alpha + y\sin\alpha = p`} /></td>
              <td className="px-4 py-2.5">Always valid (<InlineMath math={String.raw`p \ge 0`} />)</td>
            </tr>
            <tr>
              <td className="px-4 py-2.5 font-medium text-white">Parametric</td>
              <td className="px-4 py-2.5"><InlineMath math={String.raw`(x_1 + r\cos\theta,\; y_1 + r\sin\theta)`} /></td>
              <td className="px-4 py-2.5">Always valid — ideal for distance along a line</td>
            </tr>
          </tbody>
        </table>
      </div>

      <LineEquationBuilderLab />

      <SolvedExampleCard
        title="Converting Between Point-Slope, Intercept, and Normal Forms"
        problem={String.raw`Find the equation of the line passing through $(3, 4)$ with slope $-\frac{3}{4}$, and express it in general, intercept, and normal forms.`}
        steps={[
          {
            label: 'Point-Slope to General Form',
            content: String.raw`Using $y - 4 = -\frac{3}{4}(x - 3)$, multiply by $4$: $4y - 16 = -3x + 9 \implies 3x + 4y - 25 = 0$.`,
          },
          {
            label: 'Intercept Form',
            content: String.raw`Move $25$ right and divide by $25$: $\frac{x}{25/3} + \frac{y}{25/4} = 1$, so $a = \frac{25}{3}$ and $b = \frac{25}{4}$.`,
          },
          {
            label: 'Normal Form (p ≥ 0)',
            content: String.raw`Divide $3x + 4y = 25$ by $\sqrt{3^2 + 4^2} = 5$: $\frac{3}{5}x + \frac{4}{5}y = 5$. Thus $p = 5$ with $\cos\alpha = \frac{3}{5},\; \sin\alpha = \frac{4}{5}$.`,
          },
        ]}
        answer={String.raw`General: $3x + 4y - 25 = 0$; Intercept: $\frac{x}{25/3} + \frac{y}{25/4} = 1$; Normal: $\frac{3}{5}x + \frac{4}{5}y = 5$.`}
      />

      <ModuleFooter
        currentIndex={3}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Selecting the right line form cuts algebra in half: use point-slope for tangents/normals, intercept form for triangle areas with axes, normal form when origin distance p is given, and parametric coordinates (x₁ + r cos θ, y₁ + r sin θ) for intersection distances."
      />
    </div>
  );
};
