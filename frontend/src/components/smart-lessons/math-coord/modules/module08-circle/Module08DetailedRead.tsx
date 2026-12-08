import React from 'react';
import { Clock, Circle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { CircleExplorerLab } from './CircleExplorerLab';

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
            <Circle className="w-3.5 h-3.5" />
            Module 08 · Isotropic Second-Degree Locus
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            11 min read
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          Circle — Standard Form and General Equation
        </h2>
        <p className="mt-3 text-[15px] sm:text-[15.5px] text-[#B7C6DE] leading-relaxed">
          A circle is the simplest conic (<InlineMath math="e = 0" />): the locus of every point staying at fixed positive distance <InlineMath math="r" /> from a center <InlineMath math="(h, k)" />.
        </p>
      </div>

      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 · Standard Equation, General Equation, and Completing the Square
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Applying Module 01&apos;s distance formula to <InlineMath math="CP = r" /> with center{' '}
            <InlineMath math="C(h, k)" /> gives the <strong className="text-white">Standard (Center-Radius) Form</strong>:
          </p>
          <BlockMath math={String.raw`(x - h)^2 + (y - k)^2 = r^2`} />
          <p>
            Expanding yields <InlineMath math="x^2 + y^2 - 2hx - 2ky + (h^2 + k^2 - r^2) = 0" />. Writing{' '}
            <InlineMath math={String.raw`g = -h,\; f = -k,\; c = h^2 + k^2 - r^2`} /> gives the{' '}
            <strong className="text-white">General Equation of a Circle</strong> (notice equal coefficients on{' '}
            <InlineMath math="x^2" /> and <InlineMath math="y^2" />, and zero <InlineMath math="xy" /> term):
          </p>
          <BlockMath math={String.raw`x^2 + y^2 + 2gx + 2fy + c = 0 \iff (x + g)^2 + (y + f)^2 = g^2 + f^2 - c`} />
          <ul className="list-disc pl-6 space-y-1.5">
            <li><strong className="text-white"><InlineMath math="g^2 + f^2 - c > 0" />:</strong> Real circle centered at <InlineMath math="(-g, -f)" /> with radius <InlineMath math={String.raw`r = \sqrt{g^2 + f^2 - c}`} />.</li>
            <li><strong className="text-white"><InlineMath math="g^2 + f^2 - c = 0" />:</strong> Degenerate <strong className="text-white">point circle</strong> consisting solely of <InlineMath math="(-g, -f)" />.</li>
            <li><strong className="text-white"><InlineMath math="g^2 + f^2 - c < 0" />:</strong> Empty real locus (no real points satisfy a sum of squares equal to a negative number).</li>
          </ul>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 · Diameter Form &amp; Point-Position Test
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            By Thales&apos; theorem, the angle in a semicircle is <InlineMath math={String.raw`90^\circ`} />, so for diameter endpoints{' '}
            <InlineMath math="A(x_1, y_1)" /> and <InlineMath math="B(x_2, y_2)" />, a point <InlineMath math="P(x, y)" /> lies on the circle iff{' '}
            <InlineMath math={String.raw`\overrightarrow{PA} \cdot \overrightarrow{PB} = 0`} />:
          </p>
          <BlockMath math={String.raw`(x - x_1)(x - x_2) + (y - y_1)(y - y_2) = 0`} />
          <p>
            And for any point <InlineMath math="P(x_0, y_0)" />, the power expression{' '}
            <InlineMath math="S_1 = x_0^2 + y_0^2 + 2gx_0 + 2fy_0 + c = |CP|^2 - r^2" /> classifies <InlineMath math="P" /> instantly as interior (<InlineMath math="S_1 < 0" />), on (<InlineMath math="S_1 = 0" />), or exterior (<InlineMath math="S_1 > 0" />).
          </p>
        </div>
      </section>

      <CircleExplorerLab />

      <SolvedExampleCard
        title="General Form to Center-Radius Reduction"
        problem={String.raw`Find the center and radius of $2x^2 + 2y^2 - 12x + 8y - 6 = 0$, and express it in standard form.`}
        steps={[
          {
            label: 'Normalize Leading Coefficients to 1',
            content: String.raw`Divide the entire equation by $2$: $x^2 + y^2 - 6x + 4y - 3 = 0$.`,
          },
          {
            label: 'Complete Both Squares',
            content: String.raw`Here $2g = -6 \implies g = -3$ and $2f = 4 \implies f = 2$, $c = -3$. Equivalently, $(x - 3)^2 + (y + 2)^2 = 3 + 9 + 4 = 16$.`,
          },
        ]}
        answer={String.raw`Center $(3, -2)$, radius $r = 4$, standard form $(x - 3)^2 + (y + 2)^2 = 16$.`}
        insight="Never read g and f before dividing out any common coefficient on x² and y²!"
      />

      <ModuleFooter
        currentIndex={7}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Completing the square turns any equal-coefficient quadratic x² + y² + 2gx + 2fy + c = 0 into (x - h)² + (y - k)² = r², immediately revealing whether the locus is a real circle, a single point, or empty."
      />
    </div>
  );
};
