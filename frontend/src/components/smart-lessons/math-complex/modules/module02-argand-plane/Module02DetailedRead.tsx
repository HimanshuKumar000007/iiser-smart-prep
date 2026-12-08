import React from 'react';
import { BookOpen, Sparkles, AlertTriangle, CheckCircle2, Crosshair, MapPin } from 'lucide-react';
import { InlineMath, BlockMath, FormattedMathText } from '../../MathView';
import { SolvedExampleCard, SolvedExampleProps } from '../../SolvedExampleCard';
import { ArgandPlaneExplorer } from './ArgandPlaneExplorer';

export function Module02DetailedRead() {
  const examples: SolvedExampleProps[] = [
    {
      id: 'm2-ex-1',
      number: 1,
      title: 'Plotting and Quadrant Identification',
      difficulty: 'Easy',
      problem: 'Represent the following complex numbers as ordered pairs and determine their geometrical location on the Argand plane: (a) $z_1 = 3 + 4i$, (b) $z_2 = -2 + 5i$, (c) $z_3 = -4 - 3i$, (d) $z_4 = 5 - i$, (e) $z_5 = -6i$.',
      conceptUsed: 'Every complex number $z = a + ib$ maps bijectively to the Cartesian point $(a, b)$ on the Argand plane, with $\\operatorname{Re}(z)$ on the horizontal axis and $\\operatorname{Im}(z)$ on the vertical axis.',
      stepByStepSolution: [
        {
          stepNumber: 1,
          explanation: 'Convert each complex number to its unique ordered pair $(a, b)$:',
          math: 'z_1 = (3, 4), \\quad z_2 = (-2, 5), \\quad z_3 = (-4, -3), \\quad z_4 = (5, -1), \\quad z_5 = (0, -6)'
        },
        {
          stepNumber: 2,
          explanation: 'Inspect the signs of $a = \\operatorname{Re}(z)$ and $b = \\operatorname{Im}(z)$ to identify the region:',
          math: '\\begin{aligned} z_1(3, 4): &\\; a > 0, b > 0 \\implies \\text{Quadrant I} \\\\ z_2(-2, 5): &\\; a < 0, b > 0 \\implies \\text{Quadrant II} \\\\ z_3(-4, -3): &\\; a < 0, b < 0 \\implies \\text{Quadrant III} \\\\ z_4(5, -1): &\\; a > 0, b < 0 \\implies \\text{Quadrant IV} \\\\ z_5(0, -6): &\\; a = 0, b < 0 \\implies \\text{Negative Imaginary Axis} \\end{aligned}'
        }
      ],
      finalAnswer: 'z_1 \\in \\text{Q I}, \\; z_2 \\in \\text{Q II}, \\; z_3 \\in \\text{Q III}, \\; z_4 \\in \\text{Q IV}, \\; z_5 \\in \\text{Negative Im Axis}',
      verification: '$z_5$ has real part 0, so it lies strictly on the vertical imaginary axis and does NOT belong to any quadrant.',
      conceptualTakeaway: 'Points lying on either coordinate axis have zero for one coordinate and do not belong to any quadrant.'
    },
    {
      id: 'm2-ex-2',
      number: 2,
      title: 'Determining Unknowns from Equality of Complex Numbers',
      difficulty: 'Medium',
      problem: 'Find the real values of $x$ and $y$ satisfying the equation: $(2x - 3y) + i(x + y) = 5 + 5i$.',
      conceptUsed: 'Two complex numbers $a + ib$ and $c + id$ are equal if and only if their real parts are equal ($a = c$) AND their imaginary parts are equal ($b = d$).',
      stepByStepSolution: [
        {
          stepNumber: 1,
          explanation: 'Equate the respective real and imaginary parts from both sides of the equation:',
          math: '\\begin{cases} 2x - 3y = 5 & \\text{(Equation 1: Real parts)} \\\\ x + y = 5 & \\text{(Equation 2: Imaginary parts)} \\end{cases}'
        },
        {
          stepNumber: 2,
          explanation: 'From Equation 2, express $x$ in terms of $y$: $x = 5 - y$. Substitute into Equation 1:',
          math: '2(5 - y) - 3y = 5 \\implies 10 - 2y - 3y = 5 \\implies 10 - 5y = 5 \\implies -5y = -5 \\implies y = 1'
        },
        {
          stepNumber: 3,
          explanation: 'Substitute $y = 1$ back to find $x$:',
          math: 'x = 5 - 1 = 4'
        }
      ],
      finalAnswer: 'x = 4, \\quad y = 1',
      verification: 'LHS $= (2(4) - 3(1)) + i(4 + 1) = (8 - 3) + 5i = 5 + 5i = \\text{RHS}$. Verified.',
      conceptualTakeaway: 'A single complex equation $z_1 = z_2$ always yields two simultaneous real linear equations.'
    },
    {
      id: 'm2-ex-3',
      number: 3,
      title: 'Distance Between Two Complex Points',
      difficulty: 'Easy',
      problem: 'Find the Euclidean distance between the points represented by $z_1 = 3 + 4i$ and $z_2 = -1 + i$ on the Argand plane.',
      conceptUsed: 'The distance between two complex numbers $z_1 = a + ib$ and $z_2 = c + id$ is given by $d(z_1, z_2) = |z_1 - z_2| = \\sqrt{(a - c)^2 + (b - d)^2}$.',
      stepByStepSolution: [
        {
          stepNumber: 1,
          explanation: 'Compute the difference $z_1 - z_2$:',
          math: 'z_1 - z_2 = (3 + 4i) - (-1 + i) = (3 - (-1)) + i(4 - 1) = 4 + 3i'
        },
        {
          stepNumber: 2,
          explanation: 'Evaluate the modulus of the difference vector:',
          math: '|z_1 - z_2| = |4 + 3i| = \\sqrt{4^2 + 3^2} = \\sqrt{16 + 9} = \\sqrt{25} = 5'
        }
      ],
      finalAnswer: 'd(z_1, z_2) = 5 \\text{ units}',
      verification: 'Using Cartesian coordinate geometry: $\\sqrt{(3 - (-1))^2 + (4 - 1)^2} = \\sqrt{4^2 + 3^2} = 5$. Matches perfectly.',
      conceptualTakeaway: '$|z_1 - z_2|$ is the direct algebraic formula for the geometric distance between two points in the complex plane.'
    },
    {
      id: 'm2-ex-4',
      number: 4,
      title: 'Collinearity of Complex Numbers on the Plane',
      difficulty: 'Hard',
      problem: 'Show that the complex numbers $z_1 = 1 + 2i$, $z_2 = 2 + 4i$, and $z_3 = 4 + 8i$ are collinear on the Argand plane.',
      conceptUsed: 'Three points $A(z_1), B(z_2), C(z_3)$ are collinear if the slope between $A$ and $B$ equals the slope between $B$ and $C$, or if $|z_1 - z_3| = |z_1 - z_2| + |z_2 - z_3|$.',
      stepByStepSolution: [
        {
          stepNumber: 1,
          explanation: 'Express the points as Cartesian coordinates on the Argand plane:',
          math: 'A = (1, 2), \\quad B = (2, 4), \\quad C = (4, 8)'
        },
        {
          stepNumber: 2,
          explanation: 'Calculate the distances $|z_2 - z_1|$, $|z_3 - z_2|$, and $|z_3 - z_1|$:',
          math: '\\begin{aligned} |z_2 - z_1| &= |(2-1) + i(4-2)| = |1 + 2i| = \\sqrt{1 + 4} = \\sqrt{5} \\\\ |z_3 - z_2| &= |(4-2) + i(8-4)| = |2 + 4i| = \\sqrt{4 + 16} = \\sqrt{20} = 2\\sqrt{5} \\\\ |z_3 - z_1| &= |(4-1) + i(8-2)| = |3 + 6i| = \\sqrt{9 + 36} = \\sqrt{45} = 3\\sqrt{5} \\end{aligned}'
        },
        {
          stepNumber: 3,
          explanation: 'Compare the sum of the segments:',
          math: '|z_1 - z_2| + |z_2 - z_3| = \\sqrt{5} + 2\\sqrt{5} = 3\\sqrt{5} = |z_1 - z_3|'
        }
      ],
      finalAnswer: '\\text{The points } z_1, z_2, z_3 \\text{ are collinear, with } z_2 \\text{ lying between } z_1 \\text{ and } z_3.',
      verification: 'Notice that $z_2 = 2z_1$ and $z_3 = 4z_1$. All three points lie on the straight ray $\\arg(z) = \\arctan(2)$.',
      conceptualTakeaway: 'When $|z_1 - z_3| = |z_1 - z_2| + |z_2 - z_3|$, the points are collinear, demonstrating the equality case of the triangle inequality.'
    }
  ];

  return (
    <div className="space-y-8 sm:space-y-10 text-white font-sans">
      {/* Module Title Banner */}
      <div className="space-y-2 border-b border-white/10 pb-6">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30">
            Module 02 • Complex Foundations
          </span>
          <span className="text-xs font-mono text-white/40">22 Mins Read</span>
        </div>
        <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white font-heading">
          Complex Numbers as Ordered Pairs — Understanding the Argand Plane
        </h2>
        <p className="text-xs sm:text-sm text-white/60 max-w-3xl leading-relaxed">
          Discover how Jean-Robert Argand and Carl Friedrich Gauss geometrized complex numbers into ordered pairs on a two-dimensional coordinate plane, establishing the equality theorem and Euclidean distance.
        </p>
      </div>

      {/* Section 01: Bijective Mapping to Ordered Pairs */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">01</span>
          <h3>The Bijective Mapping: <InlineMath math="(a, b) \longleftrightarrow a + ib" /></h3>
        </div>
        
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          While real numbers correspond one-to-one with points on a one-dimensional real line, every complex number <InlineMath math="z = a + ib" /> is determined by an ordered pair of real numbers <InlineMath math="(a, b) \in \mathbb{R} \times \mathbb{R}" />. This creates a natural bijection:
        </p>

        <BlockMath math="(a, b) \longleftrightarrow a + ib" />

        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          The coordinate plane used to visualize this mapping is called the <strong className="text-amber-300">Argand Plane</strong> (or the <strong className="text-white">Complex Plane</strong>).
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-[#090D22] border border-white/5 space-y-1.5">
            <h4 className="text-xs font-mono font-bold text-amber-400 uppercase">Real Axis (Abscissa)</h4>
            <p className="text-xs text-white/70">
              The horizontal axis corresponds to purely real numbers <InlineMath math="a + 0i" />. It represents <InlineMath math="\operatorname{Re}(z)" />.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#090D22] border border-white/5 space-y-1.5">
            <h4 className="text-xs font-mono font-bold text-amber-400 uppercase">Imaginary Axis (Ordinate)</h4>
            <p className="text-xs text-white/70">
              The vertical axis corresponds to purely imaginary numbers <InlineMath math="0 + ib" />. It represents <InlineMath math="\operatorname{Im}(z)" />.
            </p>
          </div>
        </div>
      </section>

      {/* Section 02: Equality of Complex Numbers */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">02</span>
          <h3>Equality of Complex Numbers</h3>
        </div>

        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          Two complex numbers <InlineMath math="z_1 = a + ib" /> and <InlineMath math="z_2 = c + id" /> are identical if and only if they map to the exact same point on the Argand plane:
        </p>

        <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-center font-mono">
          <span className="text-xs text-amber-200/60 uppercase block mb-1">Fundamental Equality Axiom</span>
          <span className="text-base sm:text-lg font-bold text-amber-300">
            <InlineMath math="a + ib = c + id \iff a = c \quad \text{AND} \quad b = d" />
          </span>
        </div>

        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          This means equating two complex quantities is algebraically equivalent to generating <strong className="text-white">two independent real equations</strong>.
        </p>
      </section>

      {/* Section 03: Euclidean Distance on Argand Plane */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">03</span>
          <h3>Distance Between Two Complex Numbers</h3>
        </div>

        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          Let <InlineMath math="z_1 = a + ib" /> and <InlineMath math="z_2 = c + id" /> represent two points <InlineMath math="P(a, b)" /> and <InlineMath math="Q(c, d)" /> on the Argand plane. By the Pythagorean theorem, the straight-line Euclidean distance between them is:
        </p>

        <BlockMath math="d(z_1, z_2) = |z_1 - z_2| = \sqrt{(a - c)^2 + (b - d)^2}" />

        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          As a special case, the distance from the origin <InlineMath math="O(0, 0)" /> to point <InlineMath math="z = a + ib" /> is the <strong className="text-amber-300">modulus</strong>:
        </p>

        <BlockMath math="|z| = d(z, 0) = \sqrt{a^2 + b^2}" />
      </section>

      {/* Section 04: Interactive Laboratory */}
      <section className="space-y-4 pt-2">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">04</span>
          <h3>Interactive Laboratory: Argand Plane &amp; Distance Explorer</h3>
        </div>
        <p className="text-xs sm:text-sm text-white/70">
          Manipulate complex coordinates, observe real and imaginary projections, and verify the Euclidean distance formula:
        </p>
        <ArgandPlaneExplorer />
      </section>

      {/* Section 05: Fully Solved Teaching Examples */}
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

      {/* Section 06: Conceptual Traps */}
      <section className="space-y-4 pt-2">
        <div className="flex items-center gap-2 text-rose-400 font-heading font-bold text-sm sm:text-base">
          <AlertTriangle className="w-5 h-5 text-rose-400" />
          <h3>Common Conceptual Traps</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 space-y-1.5">
            <h4 className="font-bold text-rose-300 font-mono">Trap 1: Coordinate Order</h4>
            <p className="text-white/70 leading-relaxed">
              <InlineMath math="(2, 3) \leftrightarrow 2 + 3i" />, while <InlineMath math="(3, 2) \leftrightarrow 3 + 2i" />. The real coordinate is strictly horizontal, and imaginary is strictly vertical.
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 space-y-1.5">
            <h4 className="font-bold text-rose-300 font-mono">Trap 2: Axis Points &amp; Quadrants</h4>
            <p className="text-white/70 leading-relaxed">
              The point <InlineMath math="z = 4" /> lies on the real axis, NOT in Quadrant I or IV. Axis boundaries do not belong to any quadrant.
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 space-y-1.5">
            <h4 className="font-bold text-rose-300 font-mono">Trap 3: Inequality Confusion</h4>
            <p className="text-white/70 leading-relaxed">
              <InlineMath math="|z_1| > |z_2|" /> is valid because moduli are real numbers, but <InlineMath math="z_1 > z_2" /> is undefined in <InlineMath math="\mathbb{C}" />.
            </p>
          </div>
        </div>
      </section>

      {/* Section 07: Module Summary */}
      <section className="p-4 sm:p-5 rounded-2xl bg-[#090D22] border border-white/10 space-y-3">
        <div className="flex items-center gap-2 text-emerald-400 font-heading font-bold text-sm">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>Module 02 Synthesis: Essential Takeaways</span>
        </div>
        <ul className="text-xs sm:text-[13px] text-white/75 space-y-1.5 list-disc pl-5">
          <li><InlineMath math="z = a + ib" /> is represented by the unique geometric point <InlineMath math="(a, b)" /> on the Argand plane.</li>
          <li>Two complex numbers are equal if and only if their real and imaginary parts are independently equal.</li>
          <li>The straight-line distance between two complex points <InlineMath math="z_1" /> and <InlineMath math="z_2" /> is <InlineMath math="|z_1 - z_2|" />.</li>
        </ul>
      </section>
    </div>
  );
}
