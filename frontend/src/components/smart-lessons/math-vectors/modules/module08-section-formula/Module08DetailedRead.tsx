import { BookOpen, AlertTriangle, Lightbulb, CheckCircle2 } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard, SolvedExampleData } from '../../SolvedExampleCard';
import { SectionFormulaStudio } from './SectionFormulaStudio';

const MODULE_08_EXAMPLES: SolvedExampleData[] = [
  {
    id: 'EX-08-01',
    title: 'Internal Division of a Spatial Line Segment in Given Ratio',
    difficulty: 'Easy',
    problem: 'Find the position vector and Cartesian coordinates of the point P that divides the line segment joining A(1, 2, 3) and B(6, 7, 8) internally in the ratio 2 : 3.',
    given: [
      'Point A(1, 2, 3) with position vector \\vec a = \\hat i + 2\\hat j + 3\\hat k',
      'Point B(6, 7, 8) with position vector \\vec b = 6\\hat i + 7\\hat j + 8\\hat k',
      'Internal ratio m : n = 2 : 3'
    ],
    required: 'Find position vector p and Cartesian coordinates (x, y, z) of point P.',
    concept: 'The internal section formula is $\\vec p = \\frac{m\\vec b + n\\vec a}{m + n}$. In components, $x = \\frac{mx_2 + nx_1}{m+n}, y = \\frac{my_2 + ny_1}{m+n}, z = \\frac{mz_2 + nz_1}{m+n}$.',
    steps: [
      {
        stepNumber: 1,
        explanation: 'Apply the internal division vector formula with m = 2, n = 3:',
        math: '\\vec p = \\frac{2(6\\hat i + 7\\hat j + 8\\hat k) + 3(\\hat i + 2\\hat j + 3\\hat k)}{2 + 3}'
      },
      {
        stepNumber: 2,
        explanation: 'Expand the scalar multiples in the numerator:',
        math: '\\vec p = \\frac{(12\\hat i + 14\\hat j + 16\\hat k) + (3\\hat i + 6\\hat j + 9\\hat k)}{5}'
      },
      {
        stepNumber: 3,
        explanation: 'Combine corresponding components:',
        math: '\\vec p = \\frac{(12 + 3)\\hat i + (14 + 6)\\hat j + (16 + 9)\\hat k}{5} = \\frac{15\\hat i + 20\\hat j + 25\\hat k}{5}'
      },
      {
        stepNumber: 4,
        explanation: 'Divide each component by denominator 5:',
        math: '\\vec p = 3\\hat i + 4\\hat j + 5\\hat k \\implies P(3, 4, 5)'
      }
    ],
    finalAnswer: '\\vec p = 3\\hat i + 4\\hat j + 5\\hat k, \\quad P(3, 4, 5).',
    verification: 'Matches Benchmark Check 14 directly: $AP = \\sqrt{(3-1)^2 + (4-2)^2 + (5-3)^2} = \\sqrt{4+4+4} = \\sqrt{12} = 2\\sqrt{3}$. $PB = \\sqrt{(6-3)^2 + (7-4)^2 + (8-5)^2} = \\sqrt{9+9+9} = 3\\sqrt{3}$. Ratio $AP/PB = 2\\sqrt{3}/(3\\sqrt{3}) = 2/3$. Perfect match.',
    trap: 'Notice the crossover in coefficients: ratio $m$ scales vector $\\vec b$ (the second point), while ratio $n$ scales vector $\\vec a$ (the first point). Never write $\\frac{m\\vec a + n\\vec b}{m+n}$!'
  },
  {
    id: 'EX-08-02',
    title: 'External Division of a Line Segment in Space',
    difficulty: 'Easy',
    problem: 'Find the position vector of the point P dividing the line segment joining A(0, 0, 0) and B(6, 0, 0) externally in the ratio 2 : 1.',
    given: [
      'Point A(0, 0, 0) with position vector \\vec a = \\vec 0',
      'Point B(6, 0, 0) with position vector \\vec b = 6\\hat i',
      'External ratio m : n = 2 : 1'
    ],
    required: 'Calculate position vector p of external point P.',
    concept: 'The external section formula is $\\vec p = \\frac{m\\vec b - n\\vec a}{m - n}$ for $m \\ne n$.',
    steps: [
      {
        stepNumber: 1,
        explanation: 'Substitute m = 2, n = 1 into the external section formula:',
        math: '\\vec p = \\frac{2(6\\hat i) - 1(0\\hat i)}{2 - 1}'
      },
      {
        stepNumber: 2,
        explanation: 'Simplify numerator and denominator:',
        math: '\\vec p = \\frac{12\\hat i - \\vec 0}{1} = 12\\hat i'
      },
      {
        stepNumber: 3,
        explanation: 'Write out the Cartesian coordinates of point P:',
        math: 'P(12, 0, 0)'
      }
    ],
    finalAnswer: '\\vec p = 12\\hat i, \\quad P(12, 0, 0).',
    verification: 'Matches Benchmark Check 15. Check distances: $AP = |12 - 0| = 12$, $PB = |12 - 6| = 6$. Ratio $AP : PB = 12 : 6 = 2 : 1$. Exact match.',
    trap: 'External division subtracts in the denominator: $m - n$, NOT $m + n$. If $m = n$, the denominator vanishes, indicating that no finite point divides a segment externally in the ratio 1:1.'
  },
  {
    id: 'EX-08-03',
    title: 'Midpoint of a Spatial Line Segment',
    difficulty: 'Easy',
    problem: 'Find the midpoint M of the line segment joining point A(2, 4, 6) and point B(4, 8, 10).',
    given: [
      'A(2, 4, 6) with \\vec a = 2\\hat i + 4\\hat j + 6\\hat k',
      'B(4, 8, 10) with \\vec b = 4\\hat i + 8\\hat j + 10\\hat k'
    ],
    required: 'Find position vector and coordinates of midpoint M.',
    concept: 'The midpoint corresponds to equal internal division $m = n = 1$, giving $\\vec m = \\frac{\\vec a + \\vec b}{2}$.',
    steps: [
      {
        stepNumber: 1,
        explanation: 'Add the two position vectors:',
        math: '\\vec a + \\vec b = (2 + 4)\\hat i + (4 + 8)\\hat j + (6 + 10)\\hat k = 6\\hat i + 12\\hat j + 16\\hat k'
      },
      {
        stepNumber: 2,
        explanation: 'Divide by 2:',
        math: '\\vec m = \\frac{6\\hat i + 12\\hat j + 16\\hat k}{2} = 3\\hat i + 6\\hat j + 8\\hat k'
      }
    ],
    finalAnswer: '\\vec m = 3\\hat i + 6\\hat j + 8\\hat k, \\quad M(3, 6, 8).',
    verification: 'Matches Benchmark Check 16. $(2+4)/2 = 3$, $(4+8)/2 = 6$, $(6+10)/2 = 8$. Distances $AM = BM = \\sqrt{1^2 + 2^2 + 2^2} = 3$.',
    trap: 'Midpoint is simply the average of coordinates. Do not accidentally subtract coordinates.'
  },
  {
    id: 'EX-08-04',
    title: 'Determining the Ratio in Which a Point Divides a Segment',
    difficulty: 'Medium',
    problem: 'Determine the ratio in which the point P(5, 4, -6) divides the line segment joining the points A(3, 2, -4) and B(9, 8, -10). State whether the division is internal or external.',
    given: [
      'A(3, 2, -4)',
      'B(9, 8, -10)',
      'Dividing point P(5, 4, -6)'
    ],
    required: 'Find division ratio k = m/n and determine if internal or external.',
    concept: 'Let P divide AB in the ratio $k : 1$. Using the x-coordinate: $x_P = \\frac{k x_B + x_A}{k + 1}$. If $k > 0$, the division is internal; if $k < 0$, it is external.',
    steps: [
      {
        stepNumber: 1,
        explanation: 'Set up the section formula for the x-coordinate with ratio k : 1:',
        math: '5 = \\frac{k(9) + 1(3)}{k + 1} = \\frac{9k + 3}{k + 1}'
      },
      {
        stepNumber: 2,
        explanation: 'Cross-multiply and solve for k:',
        math: '5(k + 1) = 9k + 3 \\implies 5k + 5 = 9k + 3 \\implies 4k = 2 \\implies k = \\frac{1}{2}'
      },
      {
        stepNumber: 3,
        explanation: 'Verify that k = 1/2 satisfies the y-coordinate:',
        math: 'y = \\frac{(1/2)(8) + 2}{(1/2) + 1} = \\frac{4 + 2}{3/2} = \\frac{6}{1.5} = 4 \\quad (\\text{Matches } y_P = 4)'
      },
      {
        stepNumber: 4,
        explanation: 'Verify that k = 1/2 satisfies the z-coordinate:',
        math: 'z = \\frac{(1/2)(-10) + (-4)}{(1/2) + 1} = \\frac{-5 - 4}{3/2} = \\frac{-9}{1.5} = -6 \\quad (\\text{Matches } z_P = -6)'
      }
    ],
    finalAnswer: 'Point P divides segment AB internally in the ratio 1 : 2.',
    verification: 'Since $k = +1/2 > 0$, the division is internal. Ratio $m : n = 1 : 2$.',
    trap: 'Always verify the calculated ratio $k$ against ALL THREE coordinates ($x, y, z$). If the ratio $k$ fails to match on $y$ or $z$, point P does not lie on the line AB at all!'
  },
  {
    id: 'EX-08-05',
    title: 'Centroid of a Triangle Using Position Vectors',
    difficulty: 'Medium',
    problem: 'The vertices of a triangle ABC in space are A(0, 0, 0), B(3, 0, 0), and C(0, 6, 0). Using vector methods: (i) Find the midpoint D of side BC, (ii) Use the 2 : 1 median division property to determine the centroid G.',
    given: [
      'A(0, 0, 0) with \\vec a = \\vec 0',
      'B(3, 0, 0) with \\vec b = 3\\hat i',
      'C(0, 6, 0) with \\vec c = 6\\hat j'
    ],
    required: 'Calculate centroid position vector g and Cartesian coordinates.',
    concept: 'The medians of a triangle concur at the centroid G, which divides every median AD in the ratio $AG : GD = 2 : 1$. The universal centroid formula is $\\vec g = \\frac{\\vec a + \\vec b + \\vec c}{3}$.',
    steps: [
      {
        stepNumber: 1,
        explanation: 'Find position vector of midpoint D of base BC:',
        math: '\\vec d = \\frac{\\vec b + \\vec c}{2} = \\frac{3\\hat i + 6\\hat j}{2} = \\frac{3}{2}\\hat i + 3\\hat j'
      },
      {
        stepNumber: 2,
        explanation: 'Apply the internal section formula to median AD in the ratio 2 : 1:',
        math: '\\vec g = \\frac{2\\vec d + 1\\vec a}{2 + 1} = \\frac{2\\left(\\frac{3}{2}\\hat i + 3\\hat j\\right) + \\vec 0}{3}'
      },
      {
        stepNumber: 3,
        explanation: 'Simplify the numerator:',
        math: '\\vec g = \\frac{3\\hat i + 6\\hat j}{3} = 1\\hat i + 2\\hat j + 0\\hat k'
      },
      {
        stepNumber: 4,
        explanation: 'Verify using the direct centroid formula $(\\vec a + \\vec b + \\vec c)/3$:',
        math: '\\vec g = \\frac{\\vec 0 + 3\\hat i + 6\\hat j}{3} = \\hat i + 2\\hat j'
      }
    ],
    finalAnswer: '\\vec g = \\hat i + 2\\hat j, \\quad G(1, 2, 0).',
    verification: 'Matches Benchmark Check 17 directly: $G = (1, 2, 0)$. Average of x: $(0+3+0)/3 = 1$; average of y: $(0+0+6)/3 = 2$; average of z: 0.',
    trap: 'Remember that the median ratio is 2 : 1 measured from the VERTEX to the midpoint of the opposite side ($AG : GD = 2 : 1$), NOT $1 : 2$.'
  }
];

export function Module08DetailedRead() {
  return (
    <article className="space-y-8 text-white/80 leading-relaxed font-sans">
      {/* Section 01: Mathematical Motivation */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">01</span>
          <h3>Mathematical Motivation — Locating Line Division Points</h3>
        </div>
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          In Euclidean geometry and mechanical statics (such as finding centers of mass), one frequently needs to locate a point <InlineMath math="P" /> that partitions a line segment connecting two points <InlineMath math="A" /> and <InlineMath math="B" /> in a prescribed numerical ratio <InlineMath math="m : n" />. Vector algebra provides a direct algebraic derivation of this position vector.
        </p>
      </section>

      {/* Section 02: Internal Division Derivation */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">02</span>
          <h3>Step-by-Step Derivation of the Internal Section Formula</h3>
        </div>
        <div className="p-4 rounded-xl bg-[#090D22] border border-white/5 space-y-3 text-xs sm:text-sm">
          <p className="text-white/80">
            Let <InlineMath math="A" /> and <InlineMath math="B" /> have position vectors <InlineMath math="\vec a" /> and <InlineMath math="\vec b" /> relative to origin <InlineMath math="O" />. Let point <InlineMath math="P" /> with position vector <InlineMath math="\vec p" /> divide segment <InlineMath math="AB" /> internally such that:
          </p>
          <BlockMath math="\frac{AP}{PB} = \frac{m}{n} \implies n(AP) = m(PB)" />
          <p className="text-white/80">
            Since <InlineMath math="P" /> lies between <InlineMath math="A" /> and <InlineMath math="B" />, vectors <InlineMath math="\overrightarrow{AP}" /> and <InlineMath math="\overrightarrow{PB}" /> point in the same direction:
          </p>
          <BlockMath math="n\overrightarrow{AP} = m\overrightarrow{PB}" />
          <p className="text-white/80">
            Expressing each displacement vector in terms of position vectors (<InlineMath math="\text{Terminal} - \text{Initial}" />):
          </p>
          <BlockMath math="n(\vec p - \vec a) = m(\vec b - \vec p)" />
          <p className="text-white/80">
            Expand both sides and collect terms involving <InlineMath math="\vec p" />:
          </p>
          <BlockMath math="n\vec p - n\vec a = m\vec b - m\vec p \implies (m + n)\vec p = m\vec b + n\vec a" />
          <div className="pt-2 text-amber-300 font-bold font-mono text-center text-sm sm:text-base">
            <BlockMath math="\boxed{\vec p = \frac{m\vec b + n\vec a}{m + n}}" />
          </div>
        </div>
      </section>

      {/* Section 03: External Division Derivation */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">03</span>
          <h3>External Section Formula — Point Outside Segment AB</h3>
        </div>
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          When point <InlineMath math="P" /> lies on the extended line outside segment <InlineMath math="AB" />, the directed segments <InlineMath math="\overrightarrow{AP}" /> and <InlineMath math="\overrightarrow{PB}" /> point in opposite directions. Solving <InlineMath math="n(\vec p - \vec a) = -m(\vec b - \vec p)" /> yields:
        </p>
        <div className="p-4 rounded-xl bg-[#090D22] border border-white/5 space-y-2 text-xs sm:text-sm text-center font-mono">
          <BlockMath math="\boxed{\vec p = \frac{m\vec b - n\vec a}{m - n}} \quad (m \ne n)" />
          <p className="text-white/60 font-sans text-xs">
            If <InlineMath math="m > n" />, point <InlineMath math="P" /> lies past <InlineMath math="B" />. If <InlineMath math="m < n" />, point <InlineMath math="P" /> lies before <InlineMath math="A" />. If <InlineMath math="m = n" />, division by zero occurs because no finite point can have equal distances to two distinct endpoints while lying outside the segment.
          </p>
        </div>
      </section>

      {/* Section 04: Centroid of a Triangle */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">04</span>
          <h3>Derivation: Centroid of a Triangle</h3>
        </div>
        <div className="p-4 rounded-xl bg-[#090D22] border border-white/5 space-y-3 text-xs sm:text-sm">
          <p className="text-white/80">
            Let <InlineMath math="A, B, C" /> have position vectors <InlineMath math="\vec a, \vec b, \vec c" />. The midpoint <InlineMath math="D" /> of side <InlineMath math="BC" /> has position vector:
          </p>
          <BlockMath math="\vec d = \frac{\vec b + \vec c}{2}" />
          <p className="text-white/80">
            The centroid <InlineMath math="G" /> divides median <InlineMath math="AD" /> internally in the ratio <InlineMath math="2 : 1" />. Applying the section formula:
          </p>
          <BlockMath math="\vec g = \frac{2\vec d + 1\vec a}{2 + 1} = \frac{2\left(\frac{\vec b + \vec c}{2}\right) + \vec a}{3} = \frac{(\vec b + \vec c) + \vec a}{3}" />
          <div className="pt-2 text-amber-300 font-bold font-mono text-center text-sm sm:text-base">
            <BlockMath math="\boxed{\vec g = \frac{\vec a + \vec b + \vec c}{3}}" />
          </div>
        </div>
      </section>

      {/* Section 05: Interactive Laboratory */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">05</span>
          <h3>Interactive Laboratory: Section Formula &amp; Line Division Studio</h3>
        </div>
        <SectionFormulaStudio />
      </section>

      {/* Section 06: Fully Solved Teaching Examples */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">06</span>
          <h3>Fully Solved Teaching Examples (IISER IAT Focus)</h3>
        </div>
        <div className="space-y-4">
          {MODULE_08_EXAMPLES.map((ex) => (
            <SolvedExampleCard key={ex.id} example={ex} />
          ))}
        </div>
      </section>

      {/* Section 07: Common Conceptual Traps */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">07</span>
          <h3>Common Conceptual Traps &amp; Exam Pitfalls</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 space-y-1.5">
            <h4 className="font-bold text-rose-300 font-mono">Trap 1: Reversing the Multiplier Weights</h4>
            <p className="text-white/70 leading-relaxed">
              If <InlineMath math="P" /> divides <InlineMath math="AB" /> in ratio <InlineMath math="m : n" />, then <InlineMath math="m" /> scales <InlineMath math="\vec b" /> (the second point) and <InlineMath math="n" /> scales <InlineMath math="\vec a" /> (the first point). Writing <InlineMath math="\frac{m\vec a + n\vec b}{m+n}" /> places <InlineMath math="P" /> on the wrong side of the midpoint!
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 space-y-1.5">
            <h4 className="font-bold text-rose-300 font-mono">Trap 2: Equal External Division Ratio</h4>
            <p className="text-white/70 leading-relaxed">
              No point can divide a segment externally in the ratio <InlineMath math="1 : 1" />. The formula gives <InlineMath math="m - n = 1 - 1 = 0" /> in the denominator. Geometrically, a point cannot be equidistant from two distinct endpoints unless it is the midpoint (internal division).
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 space-y-1.5">
            <h4 className="font-bold text-rose-300 font-mono">Trap 3: Centroid Median Ratio Order</h4>
            <p className="text-white/70 leading-relaxed">
              The centroid divides each median in the ratio <InlineMath math="2 : 1" /> measured <strong className="text-white">from vertex to base</strong> (<InlineMath math="AG : GD = 2 : 1" />), NOT from base to vertex!
            </p>
          </div>
        </div>
      </section>

      {/* Section 08: Module Summary */}
      <section className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-amber-500/10 via-[#090D22] to-cyan-500/10 border border-white/10 space-y-3">
        <div className="flex items-center gap-2 text-amber-400 font-bold text-xs sm:text-sm font-heading">
          <Lightbulb className="w-4 h-4 text-amber-400" />
          <h4>Module 08 Summary &amp; Essential Formulas</h4>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] font-mono text-center">
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-white/40 block">Internal Division</span>
            <span className="text-amber-300 font-bold"><InlineMath math="\vec p = \frac{m\vec b + n\vec a}{m + n}" /></span>
          </div>
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-white/40 block">External Division</span>
            <span className="text-rose-300 font-bold"><InlineMath math="\vec p = \frac{m\vec b - n\vec a}{m - n}" /></span>
          </div>
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-white/40 block">Midpoint</span>
            <span className="text-cyan-300 font-bold"><InlineMath math="\vec m = \frac{\vec a + \vec b}{2}" /></span>
          </div>
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-white/40 block">Triangle Centroid</span>
            <span className="text-emerald-300 font-bold"><InlineMath math="\vec g = \frac{\vec a + \vec b + \vec c}{3}" /></span>
          </div>
        </div>
      </section>
    </article>
  );
}
