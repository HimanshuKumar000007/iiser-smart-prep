import React from 'react';
import { BookOpen, Sparkles, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { InlineMath, BlockMath, FormattedMathText } from '../../MathView';
import { SolvedExampleCard, SolvedExampleProps } from '../../SolvedExampleCard';
import { ComplexGeometryStudio } from './ComplexGeometryStudio';

export function Module06DetailedRead() {
  const examples: SolvedExampleProps[] = [
    {
      id: 'm6-ex-1',
      number: 1,
      title: '90° Counterclockwise Rotation via Multiplication by i',
      difficulty: 'Easy',
      problem: 'Let $z = 2 + i$. Multiply $z$ by $i$ and verify that the resulting vector represents a $90^\\circ$ counterclockwise rotation with invariant length.',
      conceptUsed: 'Multiplication by $i$ yields $iz = i(a + ib) = -b + ia$. In Cartesian coordinates, $(a, b) \\to (-b, a)$. The dot product $(a)(-b) + (b)(a) = 0$, confirming orthogonality, and $|iz| = |i||z| = 1 \\cdot |z| = |z|$.',
      stepByStepSolution: [
        {
          stepNumber: 1,
          explanation: 'Compute the product $iz$:',
          math: 'iz = i(2 + i) = 2i + i^2 = -1 + 2i'
        },
        {
          stepNumber: 2,
          explanation: 'Verify the preservation of length (modulus):',
          math: '|z| = \\sqrt{2^2 + 1^2} = \\sqrt{5}, \\quad |iz| = \\sqrt{(-1)^2 + 2^2} = \\sqrt{5}'
        },
        {
          stepNumber: 3,
          explanation: 'Verify perpendicularity via slopes or dot product:',
          math: 'm_1 = \\frac{1}{2}, \\quad m_2 = \\frac{2}{-1} = -2 \\implies m_1 \\cdot m_2 = \\frac{1}{2} \\times (-2) = -1'
        }
      ],
      finalAnswer: 'iz = -1 + 2i \\; (m_1 m_2 = -1, \\; |iz| = |z|)',
      verification: 'Slopes multiply to $-1$, proving exact $90^\\circ$ orthogonality.',
      conceptualTakeaway: 'Multiplication by $i$ is identical to a pure $90^\\circ$ counterclockwise rotation on the plane.'
    },
    {
      id: 'm6-ex-2',
      number: 2,
      title: 'Identifying Circle Locus in Complex Plane',
      difficulty: 'Easy',
      problem: 'Determine the geometric locus described by the complex equation: $|z - (3 + 4i)| = 5$.',
      conceptUsed: '$|z - z_0| = r$ represents a circle with center $z_0$ and radius $r$. Substituting $z = x + iy$ yields $(x - x_0)^2 + (y - y_0)^2 = r^2$.',
      stepByStepSolution: [
        {
          stepNumber: 1,
          explanation: 'Identify the center point $z_0$ and radius $r$ directly from the equation:',
          math: 'z_0 = 3 + 4i \\implies \\text{Center } C = (3, 4), \\quad r = 5'
        },
        {
          stepNumber: 2,
          explanation: 'Convert to Cartesian equation by substituting $z = x + iy$:',
          math: '|(x - 3) + i(y - 4)| = 5 \\implies \\sqrt{(x - 3)^2 + (y - 4)^2} = 5'
        },
        {
          stepNumber: 3,
          explanation: 'Square both sides:',
          math: '(x - 3)^2 + (y - 4)^2 = 25'
        }
      ],
      finalAnswer: '\\text{A circle with center } (3, 4) \\text{ and radius } 5 \\text{ units.}',
      verification: 'Notice that the distance of the origin $(0,0)$ from the center is $\\sqrt{3^2+4^2} = 5 = r$, so this circle passes through the origin!',
      conceptualTakeaway: '$|z - z_0| = r$ is the standard circle equation in complex geometry.'
    },
    {
      id: 'm6-ex-3',
      number: 3,
      title: 'Perpendicular Bisector Locus',
      difficulty: 'Medium',
      problem: 'Find the Cartesian equation of the locus of points $z$ satisfying $|z - 1| = |z - i|$.',
      conceptUsed: '$|z - z_1| = |z - z_2|$ represents the perpendicular bisector of the line segment joining $z_1$ and $z_2$.',
      stepByStepSolution: [
        {
          stepNumber: 1,
          explanation: 'Substitute $z = x + iy$ into both modulus expressions:',
          math: '|(x - 1) + iy| = |x + i(y - 1)|'
        },
        {
          stepNumber: 2,
          explanation: 'Square both sides to eliminate the radicals:',
          math: '(x - 1)^2 + y^2 = x^2 + (y - 1)^2'
        },
        {
          stepNumber: 3,
          explanation: 'Expand and simplify:',
          math: 'x^2 - 2x + 1 + y^2 = x^2 + y^2 - 2y + 1 \\implies -2x = -2y \\implies y = x'
        }
      ],
      finalAnswer: 'y = x \\; \\text{(Straight line bisecting the first and third quadrants)}',
      verification: '$z_1 = (1, 0)$ and $z_2 = (0, 1)$. The midpoint is $(1/2, 1/2)$, and the segment has slope $-1$. The perpendicular line has slope $+1$ passing through $(1/2, 1/2)$, giving $y = x$. Matches.',
      conceptualTakeaway: '$|z - z_1| = |z - z_2|$ is the equidistant locus equation in complex coordinates.'
    },
    {
      id: 'm6-ex-4',
      number: 4,
      title: 'Geometrical Interpretation of Complex Multiplication',
      difficulty: 'Hard',
      problem: 'Show that if $z_1 = 3 + 3i$ is multiplied by $z_2 = 1 + \\sqrt{3}i$, the resulting vector undergoes both dilation and rotation.',
      conceptUsed: 'In polar form, $z_1 z_2 = (r_1 r_2) e^{i(\\theta_1 + \\theta_2)}$. Moduli multiply (dilation by factor $r_2$) and arguments add (rotation by angle $\\theta_2$).',
      stepByStepSolution: [
        {
          stepNumber: 1,
          explanation: 'Find modulus and argument of $z_1$:',
          math: 'r_1 = \\sqrt{3^2 + 3^2} = 3\\sqrt{2}, \\quad \\theta_1 = \\arctan(3/3) = \\frac{\\pi}{4} \\; (45^\\circ)'
        },
        {
          stepNumber: 2,
          explanation: 'Find modulus and argument of $z_2$:',
          math: 'r_2 = \\sqrt{1^2 + (\\sqrt{3})^2} = 2, \\quad \\theta_2 = \\arctan(\\sqrt{3}/1) = \\frac{\\pi}{3} \\; (60^\\circ)'
        },
        {
          stepNumber: 3,
          explanation: 'Evaluate the product modulus and argument:',
          math: 'r_{\\text{new}} = r_1 r_2 = 6\\sqrt{2} \\; \\text{(Dilation factor 2)}, \\quad \\theta_{\\text{new}} = \\frac{\\pi}{4} + \\frac{\\pi}{3} = \\frac{7\\pi}{12} \\; (105^\\circ)'
        }
      ],
      finalAnswer: '\\text{Length dilated from } 3\\sqrt{2} \\to 6\\sqrt{2}, \\; \\text{direction rotated by } +60^\\circ \\text{ to } 105^\\circ',
      verification: 'Expanding $(3+3i)(1+\\sqrt{3}i) = (3 - 3\\sqrt{3}) + i(3 + 3\\sqrt{3})$. Modulus squared: $(3-3\\sqrt{3})^2 + (3+3\\sqrt{3})^2 = 2(9 + 27) = 72 = (6\\sqrt{2})^2$. Verified.',
      conceptualTakeaway: 'Multiplying by any complex number $w = re^{i\\phi}$ simultaneously dilates by $r$ and rotates by $\\phi$.'
    }
  ];

  return (
    <div className="space-y-8 sm:space-y-10 text-white font-sans">
      {/* Module Title Banner */}
      <div className="space-y-2 border-b border-white/10 pb-6">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30">
            Module 06 • Complex Geometry
          </span>
          <span className="text-xs font-mono text-white/40">25 Mins Read</span>
        </div>
        <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white font-heading">
          Complex Geometry — Rotation, Scaling, Reflection and Distance
        </h2>
        <p className="text-xs sm:text-sm text-white/60 max-w-3xl leading-relaxed">
          Experience complex numbers as dynamic geometric operators: discover why multiplying by <InlineMath math="i" /> rotates vectors by <InlineMath math="90^\circ" />, how conjugation creates reflection, and how to formulate geometric loci such as circles and bisectors.
        </p>
      </div>

      {/* Section 01: Vector Nature */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">01</span>
          <h3>Complex Numbers as 2D Vectors</h3>
        </div>
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          A complex number <InlineMath math="z = a + ib" /> behaves identically to a 2D position vector <InlineMath math="\vec{z} = (a, b)" />. Vector addition obeys the parallelogram law, and the displacement vector pointing from <InlineMath math="z_1" /> to <InlineMath math="z_2" /> is <InlineMath math="z_2 - z_1" />.
        </p>
      </section>

      {/* Section 02: Rotation by i */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">02</span>
          <h3>Multiplication by i as a 90° Rotation</h3>
        </div>
        <BlockMath math="i(a + ib) = -b + ia \iff \\begin{pmatrix} 0 & -1 \\ 1 & 0 \\end{pmatrix} \\begin{pmatrix} a \\ b \\end{pmatrix} = \\begin{pmatrix} -b \\ a \\end{pmatrix}" />
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          The transformation <InlineMath math="(a, b) \to (-b, a)" /> preserves length (<InlineMath math="|iz| = |z|" />) and rotates the position vector exactly <InlineMath math="90^\circ" /> counterclockwise.
        </p>
      </section>

      {/* Section 03: Standard Loci in the Complex Plane */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">03</span>
          <h3>Standard Loci in the Complex Plane</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-white/5 space-y-1">
            <span className="text-amber-400 font-bold block">Circle of Radius r:</span>
            <InlineMath math="|z - z_0| = r" />
            <p className="text-white/60 font-sans text-[11px]">Center at <InlineMath math="z_0" />, radius <InlineMath math="r" />.</p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-white/5 space-y-1">
            <span className="text-cyan-400 font-bold block">Perpendicular Bisector:</span>
            <InlineMath math="|z - z_1| = |z - z_2|" />
            <p className="text-white/60 font-sans text-[11px]">Equidistant from <InlineMath math="z_1" /> and <InlineMath math="z_2" />.</p>
          </div>
        </div>
      </section>

      {/* Section 04: Interactive Laboratory */}
      <section className="space-y-4 pt-2">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">04</span>
          <h3>Interactive Laboratory: Complex Geometry &amp; Rotation Studio</h3>
        </div>
        <ComplexGeometryStudio />
      </section>

      {/* Section 05: Solved Examples */}
      <section className="space-y-4 pt-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">05</span>
          <h3>Fully Solved Teaching Examples</h3>
        </div>
        <div className="space-y-4">
          {examples.map((ex) => (
            <SolvedExampleCard key={ex.id} example={ex} />
          ))}
        </div>
      </section>

      {/* Section 06: Summary */}
      <section className="p-4 sm:p-5 rounded-2xl bg-[#090D22] border border-white/10 space-y-3">
        <div className="flex items-center gap-2 text-emerald-400 font-heading font-bold text-sm">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>Module 06 Synthesis: Essential Takeaways</span>
        </div>
        <ul className="text-xs sm:text-[13px] text-white/75 space-y-1.5 list-disc pl-5">
          <li>Multiplication by <InlineMath math="i" /> rotates vectors by <InlineMath math="+90^\circ" /> without changing length.</li>
          <li>Multiplying by <InlineMath math="re^{i\phi}" /> combines dilation by <InlineMath math="r" /> and rotation by <InlineMath math="\phi" />.</li>
          <li><InlineMath math="|z - z_0| = r" /> is a circle; <InlineMath math="|z - z_1| = |z - z_2|" /> is a perpendicular bisector line.</li>
        </ul>
      </section>
    </div>
  );
}
