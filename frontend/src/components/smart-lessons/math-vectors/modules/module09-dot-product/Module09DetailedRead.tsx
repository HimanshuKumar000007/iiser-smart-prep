import { BookOpen, AlertTriangle, Lightbulb, CheckCircle2 } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard, SolvedExampleData } from '../../SolvedExampleCard';
import { DotProductStudio } from './DotProductStudio';

const MODULE_09_EXAMPLES: SolvedExampleData[] = [
  {
    id: 'EX-09-01',
    title: 'Dot Product of Two Cartesian 3D Vectors',
    difficulty: 'Easy',
    problem: 'Given the vectors a = i + 2j + 3k and b = 4i - j + 2k, compute the scalar (dot) product a . b.',
    given: [
      '\\vec a = \\hat i + 2\\hat j + 3\\hat k',
      '\\vec b = 4\\hat i - \\hat j + 2\\hat k'
    ],
    required: 'Calculate the scalar product a . b.',
    concept: 'In Cartesian components, the scalar product is evaluated by multiplying corresponding components and summing them: $\\vec a \\cdot \\vec b = a_x b_x + a_y b_y + a_z b_z$.',
    steps: [
      {
        stepNumber: 1,
        explanation: 'Identify the Cartesian components of both vectors:',
        math: 'a_x = 1, a_y = 2, a_z = 3 \\quad \\text{and} \\quad b_x = 4, b_y = -1, b_z = 2'
      },
      {
        stepNumber: 2,
        explanation: 'Apply the algebraic dot product formula:',
        math: '\\vec a \\cdot \\vec b = (1)(4) + (2)(-1) + (3)(2)'
      },
      {
        stepNumber: 3,
        explanation: 'Evaluate the scalar arithmetic:',
        math: '\\vec a \\cdot \\vec b = 4 - 2 + 6 = 8'
      }
    ],
    finalAnswer: '\\vec a \\cdot \\vec b = 8',
    verification: 'Matches Benchmark Check 18 exactly. Since the dot product is positive (8 > 0), the angle between the two vectors is acute.',
    trap: 'Never attach basis vectors i, j, k to the final answer. The dot product is a pure scalar real number, not a vector!'
  },
  {
    id: 'EX-09-02',
    title: 'Angle Between Two 3D Spatial Vectors',
    difficulty: 'Medium',
    problem: 'Find the cosine of the angle theta, and the angle itself, between the vectors a = i + 2j + 3k and b = 4i - j + 2k.',
    given: [
      '\\vec a = \\hat i + 2\\hat j + 3\\hat k',
      '\\vec b = 4\\hat i - \\hat j + 2\\hat k',
      '\\vec a \\cdot \\vec b = 8 \\quad \\text{(from EX-09-01)}'
    ],
    required: 'Find cos(theta) and the angle theta in exact radical form.',
    concept: 'From the geometric definition $\\vec a \\cdot \\vec b = |\\vec a||\\vec b|\\cos\\theta$, the cosine of the included angle is $\\cos\\theta = \\frac{\\vec a \\cdot \\vec b}{|\\vec a||\\vec b|}$.',
    steps: [
      {
        stepNumber: 1,
        explanation: 'Calculate the magnitude of vector a:',
        math: '|\\vec a| = \\sqrt{1^2 + 2^2 + 3^2} = \\sqrt{1 + 4 + 9} = \\sqrt{14}'
      },
      {
        stepNumber: 2,
        explanation: 'Calculate the magnitude of vector b:',
        math: '|\\vec b| = \\sqrt{4^2 + (-1)^2 + 2^2} = \\sqrt{16 + 1 + 4} = \\sqrt{21}'
      },
      {
        stepNumber: 3,
        explanation: 'Substitute into the angle formula and simplify the denominator radicals:',
        math: '\\cos\\theta = \\frac{8}{\\sqrt{14}\\sqrt{21}} = \\frac{8}{\\sqrt{2 \\cdot 7}\\sqrt{3 \\cdot 7}} = \\frac{8}{7\\sqrt{6}}'
      },
      {
        stepNumber: 4,
        explanation: 'Express the angle theta:',
        math: '\\theta = \\arccos\\left(\\frac{8}{7\\sqrt{6}}\\right) \\approx \\arccos(0.4666) \\approx 62.19^\\circ'
      }
    ],
    finalAnswer: '\\cos\\theta = \\frac{8}{7\\sqrt{6}} = \\frac{4\\sqrt{6}}{21}, \\quad \\theta = \\arccos\\left(\\frac{8}{7\\sqrt{6}}\\right)',
    verification: 'Matches Benchmark Check 19 exactly: |a| = sqrt(14), |b| = sqrt(21), dot product = 8, cos(theta) = 8/(7*sqrt(6)).',
    trap: 'Check that |cos(theta)| <= 1. Since 8 / (7*sqrt(6)) approx 8 / 17.146 approx 0.4666 < 1, Cauchy-Schwarz holds.'
  },
  {
    id: 'EX-09-03',
    title: 'Finding an Unknown Parameter for Orthogonality',
    difficulty: 'Easy',
    problem: 'Find the scalar value of lambda such that the vectors a = 2i + 3j - k and b = 4i - lambda*j + 2k are perpendicular to each other.',
    given: [
      '\\vec a = 2\\hat i + 3\\hat j - \\hat k',
      '\\vec b = 4\\hat i - \\lambda\\hat j + 2\\hat k',
      '\\vec a \\perp \\vec b'
    ],
    required: 'Find the scalar parameter lambda.',
    concept: 'Two non-zero vectors are perpendicular (orthogonal) if and only if their scalar product equals zero: $\\vec a \\cdot \\vec b = 0$.',
    steps: [
      {
        stepNumber: 1,
        explanation: 'Set up the orthogonality equation a . b = 0:',
        math: '(2)(4) + (3)(-\\lambda) + (-1)(2) = 0'
      },
      {
        stepNumber: 2,
        explanation: 'Simplify the linear algebraic equation:',
        math: '8 - 3\\lambda - 2 = 0 \\implies 6 - 3\\lambda = 0'
      },
      {
        stepNumber: 3,
        explanation: 'Solve for lambda:',
        math: '3\\lambda = 6 \\implies \\lambda = 2'
      }
    ],
    finalAnswer: '\\lambda = 2',
    verification: 'Substitute lambda = 2 back: a . b = (2)(4) + (3)(-2) + (-1)(2) = 8 - 6 - 2 = 0. The vectors are strictly orthogonal.',
    trap: 'Do not confuse the orthogonality condition (dot product = 0) with the collinearity condition (cross product = 0 or proportional components).'
  },
  {
    id: 'EX-09-04',
    title: 'Angle Between Space Diagonals of a Unit Cube',
    difficulty: 'Medium',
    problem: 'Find the acute angle between any two body (main space) diagonals of a cube of side length 1.',
    given: [
      'A cube with vertices at (x, y, z) where each coordinate is 0 or 1.',
      'Main space diagonals joining opposite vertices, e.g., (0,0,0) to (1,1,1) and (1,0,0) to (0,1,1).'
    ],
    required: 'Compute the acute angle between the two space diagonals.',
    concept: 'Vector representation of diagonals from vertex coordinates, followed by the dot product angle formula: $\\cos\\theta = \\frac{|\\vec d_1 \\cdot \\vec d_2|}{|\\vec d_1||\\vec d_2|}$.',
    steps: [
      {
        stepNumber: 1,
        explanation: 'Form the vector along the first main diagonal from (0,0,0) to (1,1,1):',
        math: '\\vec d_1 = (1-0)\\hat i + (1-0)\\hat j + (1-0)\\hat k = \\hat i + \\hat j + \\hat k'
      },
      {
        stepNumber: 2,
        explanation: 'Form the vector along the second main diagonal from (1,0,0) to (0,1,1):',
        math: '\\vec d_2 = (0-1)\\hat i + (1-0)\\hat j + (1-0)\\hat k = -\\hat i + \\hat j + \\hat k'
      },
      {
        stepNumber: 3,
        explanation: 'Compute the scalar dot product d1 . d2:',
        math: '\\vec d_1 \\cdot \\vec d_2 = (1)(-1) + (1)(1) + (1)(1) = -1 + 1 + 1 = 1'
      },
      {
        stepNumber: 4,
        explanation: 'Compute the magnitudes |d1| and |d2|:',
        math: '|\\vec d_1| = \\sqrt{1^2+1^2+1^2} = \\sqrt{3}, \\quad |\\vec d_2| = \\sqrt{(-1)^2+1^2+1^2} = \\sqrt{3}'
      },
      {
        stepNumber: 5,
        explanation: 'Calculate the cosine of the included angle:',
        math: '\\cos\\theta = \\frac{\\vec d_1 \\cdot \\vec d_2}{|\\vec d_1||\\vec d_2|} = \\frac{1}{\\sqrt{3}\\sqrt{3}} = \\frac{1}{3}'
      }
    ],
    finalAnswer: '\\theta = \\arccos\\left(\\frac{1}{3}\\right) \\approx 70.53^\\circ',
    verification: 'The dot product is 1, and the magnitude product is 3, yielding cos(theta) = 1/3. For all 4 space diagonals of any cube, the acute angle between any pair is identically arccos(1/3).',
    trap: 'If you choose opposite orientations, the dot product might be -1, giving arccos(-1/3) approx 109.47°. When asked for the acute angle between the geometric lines, take the absolute value |cos(theta)| = 1/3.'
  },
  {
    id: 'EX-09-05',
    title: 'Vector Proof of the Law of Cosines via Self-Product',
    difficulty: 'IISER IAT Focus',
    problem: 'Using the vector self-product property |c|^2 = c . c, prove the trigonometric Law of Cosines for any triangle with sides a, b, c and included angle C: c^2 = a^2 + b^2 - 2ab cos(C).',
    given: [
      'Triangle formed by vectors \\vec a, \\vec b with included angle \\theta, such that the third side vector is \\vec c = \\vec a - \\vec b.',
      'Magnitudes |\\vec a| = a, |\\vec b| = b, |\\vec c| = c.'
    ],
    required: 'Prove c^2 = a^2 + b^2 - 2ab cos(theta).',
    concept: 'The square of the magnitude of any vector equals its self dot product: $|\\vec v|^2 = \\vec v \\cdot \\vec v$. By distributive expansion of $(\\vec a - \\vec b) \\cdot (\\vec a - \\vec b)$, the cosine law emerges directly.',
    steps: [
      {
        stepNumber: 1,
        explanation: 'Express the third side vector c as the vector difference a - b:',
        math: '\\vec c = \\vec a - \\vec b'
      },
      {
        stepNumber: 2,
        explanation: 'Take the self dot product on both sides:',
        math: '|\\vec c|^2 = \\vec c \\cdot \\vec c = (\\vec a - \\vec b) \\cdot (\\vec a - \\vec b)'
      },
      {
        stepNumber: 3,
        explanation: 'Expand the dot product using distributivity and commutativity:',
        math: '(\\vec a - \\vec b) \\cdot (\\vec a - \\vec b) = \\vec a \\cdot \\vec a - \\vec a \\cdot \\vec b - \\vec b \\cdot \\vec a + \\vec b \\cdot \\vec b'
      },
      {
        stepNumber: 4,
        explanation: 'Apply commutativity a . b = b . a and self-product rules a . a = a^2, b . b = b^2:',
        math: '|\\vec c|^2 = |\\vec a|^2 + |\\vec b|^2 - 2(\\vec a \\cdot \\vec b)'
      },
      {
        stepNumber: 5,
        explanation: 'Substitute the geometric definition a . b = ab cos(theta):',
        math: 'c^2 = a^2 + b^2 - 2ab\\cos\\theta'
      }
    ],
    finalAnswer: 'c^2 = a^2 + b^2 - 2ab\\cos\\theta \\quad \\text{(Law of Cosines rigorously established)}',
    verification: 'When theta = 90°, cos(90°) = 0, reducing immediately to Pythagoras theorem c^2 = a^2 + b^2.',
    trap: 'Be mindful of the angle convention. If vectors are drawn coinitial (both pointing away from vertex C), the angle between the vectors is exactly angle C.'
  }
];

export function Module09DetailedRead() {
  return (
    <div className="space-y-8 text-white/90">
      {/* Module Title Banner */}
      <div className="border-b border-white/10 pb-5">
        <div className="flex items-center gap-2 text-amber-400 text-xs font-mono uppercase tracking-wider mb-1">
          <BookOpen className="w-4 h-4" />
          <span>Module 09 • IISER IAT Core Foundation</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white tracking-tight">
          Scalar Product of Two Vectors (Dot Product)
        </h2>
        <p className="text-sm sm:text-base text-white/60 mt-1">
          Rigorous exploration of algebraic and geometric scalar products, Cartesian component formulas, orthogonality criterion, angles between spatial vectors, and the Cauchy-Schwarz inequality.
        </p>
      </div>

      {/* Section 1: Geometric Definition */}
      <section className="space-y-4">
        <h3 className="text-lg sm:text-xl font-heading font-semibold text-amber-300 flex items-center gap-2">
          <span>1. Geometric Definition of Scalar Product</span>
        </h3>
        <p className="leading-relaxed text-sm sm:text-base text-white/80">
          The <strong>scalar product</strong> (also known as the <strong>inner product</strong> or <strong>dot product</strong>) of two non-zero vectors <InlineMath math="\vec a" /> and <InlineMath math="\vec b" /> is defined as the product of their magnitudes and the cosine of the angle between them:
        </p>

        <BlockMath math="\vec a \cdot \vec b = |\vec a||\vec b|\cos\theta" />

        <p className="leading-relaxed text-sm sm:text-base text-white/80">
          where <InlineMath math="\theta" /> is the angle between <InlineMath math="\vec a" /> and <InlineMath math="\vec b" /> such that <InlineMath math="0 \le \theta \le \pi" /> (<InlineMath math="0^\circ \le \theta \le 180^\circ" />).
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
          <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
            <span className="text-xs font-mono text-emerald-400 font-bold block">
              Acute Angle (<InlineMath math="0 \le \theta < \frac{\pi}{2}" />)
            </span>
            <p className="text-xs text-white/70">
              <InlineMath math="\cos\theta > 0 \implies \vec a \cdot \vec b > 0" />. The vectors point generally in the same directional half-space.
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
            <span className="text-xs font-mono text-rose-400 font-bold block">
              Right Angle (<InlineMath math="\theta = \frac{\pi}{2}" />)
            </span>
            <p className="text-xs text-white/70">
              <InlineMath math="\cos\frac{\pi}{2} = 0 \implies \vec a \cdot \vec b = 0" />. The vectors are mutually perpendicular (orthogonal).
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
            <span className="text-xs font-mono text-amber-400 font-bold block">
              Obtuse Angle (<InlineMath math="\frac{\pi}{2} < \theta \le \pi" />)
            </span>
            <p className="text-xs text-white/70">
              <InlineMath math="\cos\theta < 0 \implies \vec a \cdot \vec b < 0" />. The vectors point in opposing directional half-spaces.
            </p>
          </div>
        </div>
      </section>

      {/* Section 2: Algebraic Component Formula */}
      <section className="space-y-4">
        <h3 className="text-lg sm:text-xl font-heading font-semibold text-amber-300 flex items-center gap-2">
          <span>2. Algebraic Cartesian Formula and Basis Orthogonality</span>
        </h3>
        <p className="leading-relaxed text-sm sm:text-base text-white/80">
          The standard Cartesian basis unit vectors <InlineMath math="\hat i, \hat j, \hat k" /> form an <em>orthonormal system</em>, satisfying the fundamental dot product relationships:
        </p>

        <BlockMath math="\hat i \cdot \hat i = \hat j \cdot \hat j = \hat k \cdot \hat k = 1" />
        <BlockMath math="\hat i \cdot \hat j = \hat j \cdot \hat k = \hat k \cdot \hat i = 0" />

        <p className="leading-relaxed text-sm sm:text-base text-white/80">
          Let <InlineMath math="\vec a = a_x\hat i + a_y\hat j + a_z\hat k" /> and <InlineMath math="\vec b = b_x\hat i + b_y\hat j + b_z\hat k" />. Expanding their dot product via distributivity yields 9 terms, of which 6 cross-terms vanish:
        </p>

        <BlockMath math="\vec a \cdot \vec b = (a_x\hat i + a_y\hat j + a_z\hat k) \cdot (b_x\hat i + b_y\hat j + b_z\hat k) = a_x b_x + a_y b_y + a_z b_z" />

        <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs sm:text-sm text-white/85">
          <strong className="text-amber-300 font-bold block mb-1">Fundamental Identity:</strong>
          Equating the geometric and algebraic definitions yields the master formula for the angle between any two vectors in 3-dimensional space:
          <BlockMath math="\cos\theta = \frac{a_x b_x + a_y b_y + a_z b_z}{\sqrt{a_x^2 + a_y^2 + a_z^2}\sqrt{b_x^2 + b_y^2 + b_z^2}}" />
        </div>
      </section>

      {/* Section 3: Fundamental Algebraic Properties */}
      <section className="space-y-4">
        <h3 className="text-lg sm:text-xl font-heading font-semibold text-amber-300 flex items-center gap-2">
          <span>3. Core Algebraic Properties of the Scalar Product</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
          <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
            <span className="font-mono text-cyan-300 font-bold block">1. Commutativity</span>
            <p className="text-white/70">
              <InlineMath math="\vec a \cdot \vec b = \vec b \cdot \vec a" />. Order does not matter because scalar multiplication is commutative.
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
            <span className="font-mono text-cyan-300 font-bold block">2. Distributivity over Addition</span>
            <p className="text-white/70">
              <InlineMath math="\vec a \cdot (\vec b + \vec c) = \vec a \cdot \vec b + \vec a \cdot \vec c" />.
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
            <span className="font-mono text-cyan-300 font-bold block">3. Scalar Compatibility</span>
            <p className="text-white/70">
              <InlineMath math="(\lambda\vec a) \cdot \vec b = \lambda(\vec a \cdot \vec b) = \vec a \cdot (\lambda\vec b)" /> for any real scalar <InlineMath math="\lambda" />.
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
            <span className="font-mono text-cyan-300 font-bold block">4. Self-Product (Square of Magnitude)</span>
            <p className="text-white/70">
              <InlineMath math="\vec a \cdot \vec a = |\vec a|^2 \ge 0" />, with equality to zero if and only if <InlineMath math="\vec a = \vec 0" />.
            </p>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-cyan-950/20 border border-cyan-500/20 text-xs sm:text-sm text-cyan-100">
          <span className="font-mono font-bold text-cyan-300 block mb-1">
            Cauchy-Schwarz Inequality:
          </span>
          For any two vectors <InlineMath math="\vec a" /> and <InlineMath math="\vec b" />:
          <BlockMath math="|\vec a \cdot \vec b| \le |\vec a||\vec b|" />
          Equality holds if and only if <InlineMath math="\vec a" /> and <InlineMath math="\vec b" /> are linearly dependent (collinear or parallel).
        </div>
      </section>

      {/* Interactive Laboratory */}
      <section className="space-y-3 pt-2">
        <DotProductStudio />
      </section>

      {/* Solved Examples */}
      <section className="space-y-4 pt-4">
        <div className="border-b border-white/10 pb-3 flex items-center justify-between">
          <h3 className="text-lg sm:text-xl font-heading font-semibold text-amber-300 flex items-center gap-2">
            <span>Solved Instructional Examples</span>
          </h3>
          <span className="text-xs font-mono text-white/50">
            5 Solved Tasks • Benchmark Validated
          </span>
        </div>

        <div className="space-y-4">
          {MODULE_09_EXAMPLES.map((example) => (
            <SolvedExampleCard key={example.id} example={example} />
          ))}
        </div>
      </section>

      {/* Common Traps */}
      <section className="p-4 sm:p-5 rounded-2xl bg-rose-950/20 border border-rose-500/20 space-y-3">
        <h4 className="font-heading font-semibold text-rose-300 text-sm sm:text-base flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-rose-400" />
          <span>Critical IISER IAT Traps &amp; Common Errors</span>
        </h4>
        <ul className="space-y-2 text-xs sm:text-sm text-rose-100/80 list-disc pl-5">
          <li>
            <strong>Cancelling Vectors in Dot Products:</strong> The dot product does <em>not</em> admit a cancellation law. If <InlineMath math="\vec a \cdot \vec b = \vec a \cdot \vec c" />, it does <em>not</em> imply <InlineMath math="\vec b = \vec c" />. It only implies <InlineMath math="\vec a \cdot (\vec b - \vec c) = 0" />, which means <InlineMath math="\vec a \perp (\vec b - \vec c)" />.
          </li>
          <li>
            <strong>Treating the Dot Product as a Vector:</strong> <InlineMath math="\vec a \cdot \vec b" /> is a pure scalar number. Never write <InlineMath math="(\vec a \cdot \vec b)\hat i" /> or think of it having direction.
          </li>
          <li>
            <strong>Associativity is Meaningless:</strong> The expression <InlineMath math="(\vec a \cdot \vec b) \cdot \vec c" /> is mathematically undefined because <InlineMath math="\vec a \cdot \vec b" /> is a scalar, and you cannot take the dot product of a scalar and a vector.
          </li>
        </ul>
      </section>

      {/* Module Summary */}
      <section className="p-4 sm:p-5 rounded-2xl bg-white/[0.02] border border-white/10 space-y-3">
        <h4 className="font-heading font-semibold text-amber-300 text-sm sm:text-base flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>Module 09 Summary &amp; Key Formulas</span>
        </h4>
        <div className="overflow-x-auto no-scrollbar">
          <table className="w-full text-xs sm:text-sm text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 text-white/50 font-mono">
                <th className="py-2 px-3">Concept / Formula</th>
                <th className="py-2 px-3">Mathematical Expression</th>
                <th className="py-2 px-3">IISER Exam Application</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-white/80">
              <tr>
                <td className="py-2 px-3 font-semibold text-white">Geometric Dot Product</td>
                <td className="py-2 px-3 font-mono text-amber-300"><InlineMath math="\vec a \cdot \vec b = |\vec a||\vec b|\cos\theta" /></td>
                <td className="py-2 px-3">Calculating work done, angles, and projections</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-semibold text-white">Cartesian Formula</td>
                <td className="py-2 px-3 font-mono text-amber-300"><InlineMath math="a_x b_x + a_y b_y + a_z b_z" /></td>
                <td className="py-2 px-3">Direct computation from coordinates</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-semibold text-white">Orthogonality Condition</td>
                <td className="py-2 px-3 font-mono text-rose-300"><InlineMath math="\vec a \cdot \vec b = 0 \iff \vec a \perp \vec b" /></td>
                <td className="py-2 px-3">Solving for unknown parameters perpendicularity</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-semibold text-white">Included Angle</td>
                <td className="py-2 px-3 font-mono text-cyan-300"><InlineMath math="\cos\theta = \frac{\vec a \cdot \vec b}{|\vec a||\vec b|}" /></td>
                <td className="py-2 px-3">Angle between vectors, bonds, or line directions</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
