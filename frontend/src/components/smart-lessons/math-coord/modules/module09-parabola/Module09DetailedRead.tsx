import React from 'react';
import { Clock, Spline } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { ParabolaFocusDirectrixLab } from './ParabolaFocusDirectrixLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module09DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-8">
      <div className="rounded-2xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 p-6 sm:p-8 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <Spline className="w-3.5 h-3.5" />
            Module 09 · Eccentricity e = 1
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            11 min read
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          Parabola — Standard Forms, Focus, Directrix and Latus Rectum
        </h2>
        <p className="mt-3 text-[15px] sm:text-[15.5px] text-[#B7C6DE] leading-relaxed">
          A parabola is the exact balance point among conics (<InlineMath math="e = 1" />): every point stays equally distant from a fixed focus <InlineMath math="F" /> and a straight directrix <InlineMath math="D" />.
        </p>
      </div>

      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 · Derivation of <InlineMath math="y^2 = 4ax" />
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Place the vertex halfway between the focus and directrix at the origin <InlineMath math="(0,0)" /> so the focus lies at{' '}
            <InlineMath math="F(a, 0)" /> (<InlineMath math="a > 0" />) and the directrix is the vertical line{' '}
            <InlineMath math="x + a = 0" />. For any point <InlineMath math="P(x, y)" /> on the locus, impose{' '}
            <InlineMath math="PF = PD" />:
          </p>
          <BlockMath math={String.raw`\sqrt{(x - a)^2 + y^2} = |x + a| \implies (x - a)^2 + y^2 = (x + a)^2 \implies y^2 = 4ax`} />
          <p>
            Setting <InlineMath math="x = a" /> locates the <strong className="text-white">latus rectum</strong> (the focal chord perpendicular to the axis), giving{' '}
            <InlineMath math={String.raw`y = \pm 2a`} /> and a total length of <InlineMath math="4a" />. Conveniently, every point on{' '}
            <InlineMath math="y^2 = 4ax" /> admits the rational <strong className="text-white">parametric representation</strong>{' '}
            <InlineMath math="(at^2, 2at)" /> (<InlineMath math={String.raw`t \in \mathbb{R}`} />).
          </p>
        </div>
      </section>

      <div className="overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.02]">
        <table className="w-full text-left text-xs sm:text-sm text-[#CAD4E5]">
          <thead className="bg-white/[0.04] text-cyan-300 uppercase text-[11px] tracking-wider">
            <tr>
              <th className="px-4 py-3">Canonical Equation</th>
              <th className="px-4 py-3">Opens</th>
              <th className="px-4 py-3">Focus</th>
              <th className="px-4 py-3">Directrix</th>
              <th className="px-4 py-3">Axis / Latus Rectum</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            <tr>
              <td className="px-4 py-2.5"><InlineMath math="y^2 = 4ax" /></td>
              <td className="px-4 py-2.5">Right</td>
              <td className="px-4 py-2.5"><InlineMath math="(a, 0)" /></td>
              <td className="px-4 py-2.5"><InlineMath math="x = -a" /></td>
              <td className="px-4 py-2.5"><InlineMath math={String.raw`y = 0,\; 4a`} /></td>
            </tr>
            <tr>
              <td className="px-4 py-2.5"><InlineMath math="y^2 = -4ax" /></td>
              <td className="px-4 py-2.5">Left</td>
              <td className="px-4 py-2.5"><InlineMath math="(-a, 0)" /></td>
              <td className="px-4 py-2.5"><InlineMath math="x = a" /></td>
              <td className="px-4 py-2.5"><InlineMath math={String.raw`y = 0,\; 4a`} /></td>
            </tr>
            <tr>
              <td className="px-4 py-2.5"><InlineMath math="x^2 = 4ay" /></td>
              <td className="px-4 py-2.5">Up</td>
              <td className="px-4 py-2.5"><InlineMath math="(0, a)" /></td>
              <td className="px-4 py-2.5"><InlineMath math="y = -a" /></td>
              <td className="px-4 py-2.5"><InlineMath math={String.raw`x = 0,\; 4a`} /></td>
            </tr>
            <tr>
              <td className="px-4 py-2.5"><InlineMath math="x^2 = -4ay" /></td>
              <td className="px-4 py-2.5">Down</td>
              <td className="px-4 py-2.5"><InlineMath math="(0, -a)" /></td>
              <td className="px-4 py-2.5"><InlineMath math="y = a" /></td>
              <td className="px-4 py-2.5"><InlineMath math={String.raw`x = 0,\; 4a`} /></td>
            </tr>
          </tbody>
        </table>
      </div>

      <p className="text-[14.5px] text-[#CAD4E5]">
        By Module 02&apos;s origin shift, moving the vertex from <InlineMath math="(0,0)" /> to{' '}
        <InlineMath math="(h, k)" /> simply replaces <InlineMath math={String.raw`x \to x - h`} /> and <InlineMath math={String.raw`y \to y - k`} />, e.g.{' '}
        <InlineMath math="(y - k)^2 = 4a(x - h)" />.
      </p>

      <ParabolaFocusDirectrixLab />

      <SolvedExampleCard
        title="Extracting All Elements of a Left-Opening Parabola"
        problem={String.raw`Find the vertex, focus, directrix, axis, and latus rectum length of the parabola $3y^2 = -16x$.`}
        steps={[
          {
            label: 'Match Standard Form',
            content: String.raw`Divide by $3$: $y^2 = -\frac{16}{3}x$. Compare with $y^2 = -4ax$: $4a = \frac{16}{3} \implies a = \frac{4}{3} > 0$.`,
          },
          {
            label: 'Read Geometric Elements',
            content: String.raw`Because of the negative coefficient on $x$, it opens left with vertex $(0, 0)$, axis $y = 0$, focus $(-a, 0) = \left(-\frac{4}{3}, 0\right)$, directrix $x = a = \frac{4}{3}$, and latus rectum $4a = \frac{16}{3}$.`,
          },
        ]}
        answer={String.raw`Vertex $(0,0)$, Focus $\left(-\frac{4}{3}, 0\right)$, Directrix $x = \frac{4}{3}$, Axis $y = 0$, Latus rectum $\frac{16}{3}$.`}
      />

      <ModuleFooter
        currentIndex={8}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Every parabola satisfies PF = PD (e = 1), opens toward the linear variable's positive or negative direction, and has latus rectum length 4a equal to the magnitude of the linear coefficient once the squared variable is normalized."
      />
    </div>
  );
};
