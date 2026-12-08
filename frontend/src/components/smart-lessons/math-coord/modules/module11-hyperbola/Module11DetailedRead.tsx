import React from 'react';
import { Clock, Split } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { HyperbolaAsymptoteStudio } from './HyperbolaAsymptoteStudio';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module11DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-8">
      <div className="rounded-2xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 p-6 sm:p-8 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <Split className="w-3.5 h-3.5" />
            Module 11 · Eccentricity e &gt; 1
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            12 min read
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          Hyperbola — Standard Forms, Asymptotes and Rectangular Hyperbola
        </h2>
        <p className="mt-3 text-[15px] sm:text-[15.5px] text-[#B7C6DE] leading-relaxed">
          Slice both nappes of the double cone (<InlineMath math="e > 1" />) and you get two symmetric unbounded branches guided by intersecting straight-line asymptotes, where the difference of focal distances remains constant: <InlineMath math="|PF_1 - PF_2| = 2a" />.
        </p>
      </div>

      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 · Derivation from <InlineMath math="|PF_1 - PF_2| = 2a" />
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Place the foci at <InlineMath math="F_1(-c, 0)" /> and <InlineMath math="F_2(c, 0)" /> with{' '}
            <InlineMath math="c > a > 0" />. Imposing <InlineMath math={String.raw`|\sqrt{(x+c)^2 + y^2} - \sqrt{(x-c)^2 + y^2}| = 2a`} />, squaring twice, and defining{' '}
            <InlineMath math="b^2 = c^2 - a^2 > 0" /> gives:
          </p>
          <BlockMath math={String.raw`\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1 \qquad (c = \sqrt{a^2 + b^2},\quad e = \frac{c}{a} = \sqrt{1 + \frac{b^2}{a^2}} > 1)`} />
          <p>
            Unlike an ellipse, <InlineMath math="a" /> is NOT necessarily larger than <InlineMath math="b" /> — instead,{' '}
            <InlineMath math="a^2" /> sits beneath whichever term carries the <strong className="text-white">positive sign</strong>! Thus{' '}
            <InlineMath math={String.raw`\frac{y^2}{a^2} - \frac{x^2}{b^2} = 1`} /> opens vertically along the <InlineMath math="y" />-axis (its conjugate hyperbola).
          </p>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 · Asymptotes &amp; Rectangular Hyperbola (<InlineMath math="a = b" />)
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Rewriting <InlineMath math={String.raw`y = \pm \frac{b}{a}\sqrt{x^2 - a^2} = \pm \frac{b}{a}|x|\sqrt{1 - \frac{a^2}{x^2}}`} /> shows that as{' '}
            <InlineMath math={String.raw`|x| \to \infty`} />, the two branches approach the straight lines:
          </p>
          <BlockMath math={String.raw`\frac{x^2}{a^2} - \frac{y^2}{b^2} = 0 \iff y = \pm \frac{b}{a}x`} />
          <p>
            When <InlineMath math="a = b" />, the asymptotes <InlineMath math={String.raw`y = \pm x`} /> meet at <InlineMath math={String.raw`90^\circ`} />, giving a{' '}
            <strong className="text-white">rectangular (equilateral) hyperbola</strong> with universal eccentricity{' '}
            <InlineMath math={String.raw`e = \sqrt{1 + 1} = \sqrt{2}`} /> (or <InlineMath math="xy = c^2" /> in asymptote-aligned axes).
          </p>
        </div>
      </section>

      <HyperbolaAsymptoteStudio />

      <SolvedExampleCard
        title="Analyzing a Vertical Hyperbola"
        problem={String.raw`Find the vertices, foci, eccentricity, latus rectum length, and asymptotes of $\frac{y^2}{16} - \frac{x^2}{9} = 1$.`}
        steps={[
          {
            label: 'Identify Positive Term and Parameters',
            content: String.raw`Since $y^2$ carries the positive sign, the transverse axis is vertical with $a^2 = 16 \implies a = 4$ and $b^2 = 9 \implies b = 3$.`,
          },
          {
            label: 'Compute c, Eccentricity, Latus Rectum, and Asymptotes',
            content: String.raw`$c = \sqrt{a^2 + b^2} = \sqrt{16 + 9} = 5$, so $e = \frac{c}{a} = \frac{5}{4}$. Latus rectum length is $\frac{2b^2}{a} = \frac{18}{4} = \frac{9}{2}$. Setting the right-hand side to $0$ gives $\frac{y^2}{16} = \frac{x^2}{9} \implies y = \pm \frac{4}{3}x$.`,
          },
        ]}
        answer={String.raw`Vertices $(0, \pm 4)$; Foci $(0, \pm 5)$; $e = \frac{5}{4}$; Latus rectum $\frac{9}{2}$; Asymptotes $y = \pm\frac{4}{3}x$.`}
      />

      <ModuleFooter
        currentIndex={10}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="In a hyperbola, c² = a² + b² places c as the hypotenuse (c > a, e > 1), |PF₁ - PF₂| = 2a stays constant, the positive term selects the transverse axis, and setting the RHS to 0 produces the asymptote pair."
      />
    </div>
  );
};
