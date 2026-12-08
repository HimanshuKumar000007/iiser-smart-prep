import { BookOpen, AlertTriangle, Lightbulb, CheckCircle2 } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard, SolvedExampleData } from '../../SolvedExampleCard';
import { VectorProjectionStudio } from './VectorProjectionStudio';

const MODULE_11_EXAMPLES: SolvedExampleData[] = [
  {
    id: 'EX-11-01',
    title: 'Scalar Projection of a Vector on Another Vector',
    difficulty: 'Easy',
    problem: 'Find the scalar projection of the vector a = i + 2j + 3k on the vector b = 4i - j + 2k.',
    given: [
      '\\vec a = \\hat i + 2\\hat j + 3\\hat k',
      '\\vec b = 4\\hat i - \\hat j + 2\\hat k',
      '\\vec a \\cdot \\vec b = (1)(4) + (2)(-1) + (3)(2) = 8'
    ],
    required: 'Calculate the scalar projection of a on b.',
    concept: 'The scalar projection of $\\vec a$ on $\\vec b$ represents the signed length of the orthogonal shadow of $\\vec a$ along $\\vec b$: $\\text{proj}_{\\vec b}\\vec a = \\frac{\\vec a \\cdot \\vec b}{|\\vec b|} = \\vec a \\cdot \\hat b$.',
    steps: [
      {
        stepNumber: 1,
        explanation: 'Calculate the magnitude of the target base vector b:',
        math: '|\\vec b| = \\sqrt{4^2 + (-1)^2 + 2^2} = \\sqrt{16 + 1 + 4} = \\sqrt{21}'
      },
      {
        stepNumber: 2,
        explanation: 'Divide the scalar dot product by the base magnitude |b|:',
        math: '\\text{Scalar projection} = \\frac{\\vec a \\cdot \\vec b}{|\\vec b|} = \\frac{8}{\\sqrt{21}}'
      },
      {
        stepNumber: 3,
        explanation: 'Rationalize the denominator:',
        math: '\\frac{8}{\\sqrt{21}} = \\frac{8\\sqrt{21}}{21} \\approx 1.7457'
      }
    ],
    finalAnswer: '\\text{Scalar Projection} = \\frac{8}{\\sqrt{21}} = \\frac{8\\sqrt{21}}{21} \\approx 1.746',
    verification: 'Matches Benchmark Check 25 exactly: 8 / sqrt(21). Since the dot product is positive (8 > 0), the projection points in the positive sense along vector b.',
    trap: 'Always divide by the magnitude of the vector ON WHICH you are projecting (|b|), never by |a|!'
  },
  {
    id: 'EX-11-02',
    title: 'Vector Projection of a on b',
    difficulty: 'Medium',
    problem: 'Find the vector projection (component vector along b) of a = i + 2j + 3k on b = 4i - j + 2k.',
    given: [
      '\\vec a = \\hat i + 2\\hat j + 3\\hat k',
      '\\vec b = 4\\hat i - \\hat j + 2\\hat k',
      '\\vec a \\cdot \\vec b = 8, \\quad |\\vec b|^2 = 21'
    ],
    required: 'Find the vector projection a_parallel.',
    concept: 'The vector projection of $\\vec a$ on $\\vec b$ multiplies the scalar projection by the unit vector $\\hat b$: $\\vec a_\\parallel = \\left(\\frac{\\vec a \\cdot \\vec b}{|\\vec b|}\\right)\\hat b = \\left(\\frac{\\vec a \\cdot \\vec b}{|\\vec b|^2}\\right)\\vec b$.',
    steps: [
      {
        stepNumber: 1,
        explanation: 'Evaluate the scalar scaling factor (a . b) / |b|^2:',
        math: '\\frac{\\vec a \\cdot \\vec b}{|\\vec b|^2} = \\frac{8}{21}'
      },
      {
        stepNumber: 2,
        explanation: 'Multiply the base vector b by this scalar fraction:',
        math: '\\vec a_\\parallel = \\frac{8}{21}(4\\hat i - \\hat j + 2\\hat k)'
      },
      {
        stepNumber: 3,
        explanation: 'Distribute the fraction across each Cartesian component:',
        math: '\\vec a_\\parallel = \\frac{32}{21}\\hat i - \\frac{8}{21}\\hat j + \\frac{16}{21}\\hat k'
      }
    ],
    finalAnswer: '\\vec a_\\parallel = \\frac{8}{21}(4\\hat i - \\hat j + 2\\hat k) = \\frac{32}{21}\\hat i - \\frac{8}{21}\\hat j + \\frac{16}{21}\\hat k',
    verification: 'Matches Benchmark Check 26 exactly. Notice that a_parallel is an exact scalar multiple of vector b (parallel to b), with magnitude equal to |8/sqrt(21)|.',
    trap: 'Do not confuse scalar projection (a single real number) with vector projection (a vector with i, j, k direction).'
  },
  {
    id: 'EX-11-03',
    title: 'Scalar Projection of b on a (Reversed Role)',
    difficulty: 'Easy',
    problem: 'Find the scalar projection of b = 4i - j + 2k on a = i + 2j + 3k.',
    given: [
      '\\vec a = \\hat i + 2\\hat j + 3\\hat k',
      '\\vec b = 4\\hat i - \\hat j + 2\\hat k',
      '\\vec b \\cdot \\vec a = \\vec a \\cdot \\vec b = 8'
    ],
    required: 'Find the scalar projection of b on a.',
    concept: 'To project $\\vec b$ on $\\vec a$, the base vector is now $\\vec a$. The formula divides by $|\\vec a|$: $\\text{proj}_{\\vec a}\\vec b = \\frac{\\vec b \\cdot \\vec a}{|\\vec a|} = \\frac{\\vec a \\cdot \\vec b}{|\\vec a|}$.',
    steps: [
      {
        stepNumber: 1,
        explanation: 'Compute the magnitude of the base vector a:',
        math: '|\\vec a| = \\sqrt{1^2 + 2^2 + 3^2} = \\sqrt{1 + 4 + 9} = \\sqrt{14}'
      },
      {
        stepNumber: 2,
        explanation: 'Divide the dot product by |a|:',
        math: '\\text{Scalar projection of } \\vec b \\text{ on } \\vec a = \\frac{8}{\\sqrt{14}}'
      },
      {
        stepNumber: 3,
        explanation: 'Simplify and rationalize the radical:',
        math: '\\frac{8}{\\sqrt{14}} = \\frac{8\\sqrt{14}}{14} = \\frac{4\\sqrt{14}}{7} \\approx 2.138'
      }
    ],
    finalAnswer: '\\text{Scalar Projection} = \\frac{8}{\\sqrt{14}} = \\frac{4\\sqrt{14}}{7} \\approx 2.138',
    verification: 'Matches Benchmark Check 27 exactly. Even though a . b = b . a, the projections are different because |a| != |b|.',
    trap: 'The projection of a on b is NOT equal to the projection of b on a unless |a| = |b|.'
  },
  {
    id: 'EX-11-04',
    title: 'Perpendicular Vector Component and Orthogonal Verification',
    difficulty: 'IISER IAT Focus',
    problem: 'Decompose the vector a = i + 2j + 3k into two orthogonal components: a = a_parallel + a_perp, where a_parallel is parallel to b = 4i - j + 2k and a_perp is perpendicular to b. Verify that a_perp . b = 0.',
    given: [
      '\\vec a = \\hat i + 2\\hat j + 3\\hat k',
      '\\vec b = 4\\hat i - \\hat j + 2\\hat k',
      '\\vec a_\\parallel = \\frac{32}{21}\\hat i - \\frac{8}{21}\\hat j + \\frac{16}{21}\\hat k \\quad \\text{(Benchmark Check 26)}'
    ],
    required: 'Find a_perp and prove a_perp . b = 0.',
    concept: 'By vector addition, $\\vec a = \\vec a_\\parallel + \\vec a_\\perp \\implies \\vec a_\\perp = \\vec a - \\vec a_\\parallel$. The perpendicular component is orthogonal to $\\vec b$.',
    steps: [
      {
        stepNumber: 1,
        explanation: 'Subtract the parallel component a_parallel from vector a:',
        math: '\\vec a_\\perp = \\left(1 - \\frac{32}{21}\\right)\\hat i + \\left(2 - \\left(-\\frac{8}{21}\\right)\\right)\\hat j + \\left(3 - \\frac{16}{21}\\right)\\hat k'
      },
      {
        stepNumber: 2,
        explanation: 'Compute each component fraction over the common denominator 21:',
        math: '\\vec a_\\perp = \\left(\\frac{21 - 32}{21}\\right)\\hat i + \\left(\\frac{42 + 8}{21}\\right)\\hat j + \\left(\\frac{63 - 16}{21}\\right)\\hat k = -\\frac{11}{21}\\hat i + \\frac{50}{21}\\hat j + \\frac{47}{21}\\hat k'
      },
      {
        stepNumber: 3,
        explanation: 'Verify orthogonality by computing the dot product a_perp . b:',
        math: '\\vec a_\\perp \\cdot \\vec b = \\left(-\\frac{11}{21}\\right)(4) + \\left(\\frac{50}{21}\\right)(-1) + \\left(\\frac{47}{21}\\right)(2)'
      },
      {
        stepNumber: 4,
        explanation: 'Sum the numerators over 21:',
        math: '\\frac{(-44) - 50 + 94}{21} = \\frac{-94 + 94}{21} = \\frac{0}{21} = 0'
      }
    ],
    finalAnswer: '\\vec a_\\perp = -\\frac{11}{21}\\hat i + \\frac{50}{21}\\hat j + \\frac{47}{21}\\hat k, \\quad \\vec a_\\perp \\cdot \\vec b = 0 \\quad \\text{(Strictly Orthogonal)}',
    verification: 'Matches Benchmark Check 28 exactly. The dot product with b is identically zero, establishing complete orthogonality.',
    trap: 'Watch the signs when subtracting negative components: 2 - (-8/21) = 2 + 8/21 = 50/21.'
  },
  {
    id: 'EX-11-05',
    title: 'Projection of a Vector on a Line with Given Direction Cosines',
    difficulty: 'Medium',
    problem: 'Find the projection of the vector r = 2i + 3j - 6k on a straight line whose direction cosines are proportional to 2, 3, 6.',
    given: [
      '\\vec r = 2\\hat i + 3\\hat j - 6\\hat k',
      'Direction ratios of line: a = 2, b = 3, c = 6'
    ],
    required: 'Find the projection of r on the line.',
    concept: 'If a line has direction cosines $l, m, n$, the projection of $\\vec r = x\\hat i + y\\hat j + z\\hat k$ on the line is given by $p = lx + my + nz = \\vec r \\cdot \\hat u$, where $\\hat u = l\\hat i + m\\hat j + n\\hat k$.',
    steps: [
      {
        stepNumber: 1,
        explanation: 'Calculate the normalization factor sqrt(a^2 + b^2 + c^2):',
        math: '\\sqrt{2^2 + 3^2 + 6^2} = \\sqrt{4 + 9 + 36} = \\sqrt{49} = 7'
      },
      {
        stepNumber: 2,
        explanation: 'Form the unit vector u_hat along the line:',
        math: '\\hat u = \\frac{2}{7}\\hat i + \\frac{3}{7}\\hat j + \\frac{6}{7}\\hat k'
      },
      {
        stepNumber: 3,
        explanation: 'Compute the projection as the scalar product r . u_hat:',
        math: 'p = (2)\\left(\\frac{2}{7}\\right) + (3)\\left(\\frac{3}{7}\\right) + (-6)\\left(\\frac{6}{7}\\right) = \\frac{4 + 9 - 36}{7} = \\frac{-23}{7}'
      }
    ],
    finalAnswer: '\\text{Projection} = -\\frac{23}{7} \\quad \\text{(Length of projection } = |p| = \\frac{23}{7}\\text{)}',
    verification: 'The scalar projection is -23/7, meaning the vector projects in the negative direction along the chosen line orientation. Geometric shadow length is 23/7.',
    trap: 'When questions ask for the "length of projection", the answer is always non-negative: |p| = 23/7. If asked for the signed projection, -23/7 is correct.'
  },
  {
    id: 'EX-11-06',
    title: 'Shortest Distance from a Point to a Vector Line',
    difficulty: 'IISER IAT Focus',
    problem: 'Find the shortest distance from the point P with position vector r = i + 2j + 3k to the line passing through the origin along b = 4i - j + 2k.',
    given: [
      'Position vector of point: \\vec r = \\hat i + 2\\hat j + 3\\hat k',
      'Line direction vector: \\vec b = 4\\hat i - \\hat j + 2\\hat k',
      'Perpendicular component: \\vec r_\\perp = -\\frac{11}{21}\\hat i + \\frac{50}{21}\\hat j + \\frac{47}{21}\\hat k \\quad \\text{(from EX-11-04)}'
    ],
    required: 'Find the shortest distance d = |r_perp|.',
    concept: 'The shortest distance from a point to a line through the origin is the magnitude of the perpendicular component: $d = |\\vec r_\\perp| = \\sqrt{|\\vec r|^2 - (\\text{scalar proj})^2} = \\frac{|\\vec r \\times \\vec b|}{|\\vec b|}$.',
    steps: [
      {
        stepNumber: 1,
        explanation: 'Method 1: Use the cross product formula d = |r x b| / |b|:',
        math: 'd = \\frac{|\\vec r \\times \\vec b|}{|\\vec b|} = \\frac{\\sqrt{230}}{\\sqrt{21}} = \\sqrt{\\frac{230}{21}}'
      },
      {
        stepNumber: 2,
        explanation: 'Method 2: Use the Pythagorean relation d^2 = |r|^2 - (scalar proj)^2:',
        math: 'd^2 = 14 - \\left(\\frac{8}{\\sqrt{21}}\\right)^2 = 14 - \\frac{64}{21} = \\frac{294 - 64}{21} = \\frac{230}{21}'
      },
      {
        stepNumber: 3,
        explanation: 'Method 3: Directly compute magnitude of r_perp from components:',
        math: '|\\vec r_\\perp|^2 = \\frac{(-11)^2 + 50^2 + 47^2}{21^2} = \\frac{121 + 2500 + 2209}{441} = \\frac{4830}{441} = \\frac{230}{21}'
      }
    ],
    finalAnswer: 'd = \\sqrt{\\frac{230}{21}} = \\frac{\\sqrt{4830}}{21} \\approx 3.309 \\text{ units}',
    verification: 'All three independent methods (cross product, Pythagoras, and component norm) yield identically sqrt(230/21). Complete mathematical harmony.',
    trap: 'Using the cross product formula d = |r x b| / |b| is far faster in exam conditions than finding r_perp component-wise.'
  }
];

export function Module11DetailedRead() {
  return (
    <div className="space-y-8 text-white/90">
      {/* Module Title Banner */}
      <div className="border-b border-white/10 pb-5">
        <div className="flex items-center gap-2 text-amber-400 text-xs font-mono uppercase tracking-wider mb-1">
          <BookOpen className="w-4 h-4" />
          <span>Module 11 • IISER IAT Core Foundation</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white tracking-tight">
          Projection of a Vector on Another Vector or Line
        </h2>
        <p className="text-sm sm:text-base text-white/60 mt-1">
          Comprehensive study of signed scalar projections, vector projection formulas, orthogonal decomposition into parallel and perpendicular components, and shortest spatial distances.
        </p>
      </div>

      {/* Section 1: Scalar Projection */}
      <section className="space-y-4">
        <h3 className="text-lg sm:text-xl font-heading font-semibold text-amber-300 flex items-center gap-2">
          <span>1. Scalar Projection (Signed Geometric Shadow)</span>
        </h3>
        <p className="leading-relaxed text-sm sm:text-base text-white/80">
          The <strong>scalar projection</strong> of a vector <InlineMath math="\vec a" /> on a non-zero vector <InlineMath math="\vec b" /> is the signed scalar measure of the orthogonal shadow of <InlineMath math="\vec a" /> onto the line containing <InlineMath math="\vec b" />:
        </p>

        <BlockMath math="\text{proj}_{\vec b}\vec a = |\vec a|\cos\theta = \frac{\vec a \cdot \vec b}{|\vec b|} = \vec a \cdot \hat b" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 text-xs sm:text-sm">
          <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
            <span className="font-mono text-emerald-400 font-bold block">Positive Projection (<InlineMath math="\theta < 90^\circ" />)</span>
            <p className="text-white/70">
              The shadow points in the same direction as <InlineMath math="\vec b" />.
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
            <span className="font-mono text-amber-400 font-bold block">Negative Projection (<InlineMath math="\theta > 90^\circ" />)</span>
            <p className="text-white/70">
              The shadow points in the opposite direction along the line of <InlineMath math="\vec b" />.
            </p>
          </div>
        </div>
      </section>

      {/* Section 2: Vector Projection */}
      <section className="space-y-4">
        <h3 className="text-lg sm:text-xl font-heading font-semibold text-amber-300 flex items-center gap-2">
          <span>2. Vector Projection (Parallel Component Vector)</span>
        </h3>
        <p className="leading-relaxed text-sm sm:text-base text-white/80">
          The <strong>vector projection</strong> is a vector that points along the direction of <InlineMath math="\vec b" /> with magnitude equal to the absolute value of the scalar projection:
        </p>

        <BlockMath math="\vec a_\parallel = (\text{proj}_{\vec b}\vec a)\,\hat b = \left(\frac{\vec a \cdot \vec b}{|\vec b|}\right)\frac{\vec b}{|\vec b|} = \left(\frac{\vec a \cdot \vec b}{|\vec b|^2}\right)\vec b" />

        <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs sm:text-sm text-white/85">
          <strong className="text-amber-300 font-bold block mb-1">Important Contrast:</strong>
          Scalar projection is a pure scalar real number: <InlineMath math="\frac{\vec a \cdot \vec b}{|\vec b|}" />.<br />
          Vector projection is an actual vector with physical orientation: <InlineMath math="\left(\frac{\vec a \cdot \vec b}{|\vec b|^2}\right)\vec b" />.
        </div>
      </section>

      {/* Section 3: Orthogonal Decomposition */}
      <section className="space-y-4">
        <h3 className="text-lg sm:text-xl font-heading font-semibold text-amber-300 flex items-center gap-2">
          <span>3. Orthogonal Decomposition: Parallel and Perpendicular Components</span>
        </h3>
        <p className="leading-relaxed text-sm sm:text-base text-white/80">
          Any vector <InlineMath math="\vec a" /> can be uniquely resolved into the sum of two mutually perpendicular vectors relative to a reference vector <InlineMath math="\vec b" />:
        </p>

        <BlockMath math="\vec a = \vec a_\parallel + \vec a_\perp" />

        <p className="leading-relaxed text-sm sm:text-base text-white/80">
          where <InlineMath math="\vec a_\parallel" /> is parallel to <InlineMath math="\vec b" />, and <InlineMath math="\vec a_\perp = \vec a - \vec a_\parallel" /> is perpendicular to <InlineMath math="\vec b" />:
        </p>

        <BlockMath math="\vec a_\perp = \vec a - \left(\frac{\vec a \cdot \vec b}{|\vec b|^2}\right)\vec b" />

        <div className="p-4 rounded-xl bg-cyan-950/20 border border-cyan-500/20 text-xs sm:text-sm text-cyan-100">
          <strong className="text-cyan-300 font-bold block mb-1">Orthogonality Proof:</strong>
          Taking the scalar product of <InlineMath math="\vec a_\perp" /> with <InlineMath math="\vec b" />:
          <BlockMath math="\vec a_\perp \cdot \vec b = \left[\vec a - \left(\frac{\vec a \cdot \vec b}{|\vec b|^2}\right)\vec b\right] \cdot \vec b = \vec a \cdot \vec b - \left(\frac{\vec a \cdot \vec b}{|\vec b|^2}\right)(\vec b \cdot \vec b) = \vec a \cdot \vec b - \vec a \cdot \vec b = 0" />
          Hence, <InlineMath math="\vec a_\perp \perp \vec b" /> is guaranteed.
        </div>
      </section>

      {/* Interactive Laboratory */}
      <section className="space-y-3 pt-2">
        <VectorProjectionStudio />
      </section>

      {/* Solved Examples */}
      <section className="space-y-4 pt-4">
        <div className="border-b border-white/10 pb-3 flex items-center justify-between">
          <h3 className="text-lg sm:text-xl font-heading font-semibold text-amber-300 flex items-center gap-2">
            <span>Solved Instructional Examples</span>
          </h3>
          <span className="text-xs font-mono text-white/50">
            6 Solved Tasks • Benchmark Validated
          </span>
        </div>

        <div className="space-y-4">
          {MODULE_11_EXAMPLES.map((example) => (
            <SolvedExampleCard key={example.id} example={example} />
          ))}
        </div>
      </section>

      {/* Common Traps */}
      <section className="p-4 sm:p-5 rounded-2xl bg-rose-950/20 border border-rose-500/20 space-y-3">
        <h4 className="font-heading font-semibold text-rose-300 text-sm sm:text-base flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-rose-400" />
          <span>Critical IISER IAT Traps &amp; Common Pitfalls</span>
        </h4>
        <ul className="space-y-2 text-xs sm:text-sm text-rose-100/80 list-disc pl-5">
          <li>
            <strong>Denominator Inversion:</strong> For the projection of <InlineMath math="\vec a" /> on <InlineMath math="\vec b" />, divide by <InlineMath math="|\vec b|" /> or <InlineMath math="|\vec b|^2" />. Never divide by <InlineMath math="|\vec a|" />.
          </li>
          <li>
            <strong>Signed Scalar vs Geometric Length:</strong> The scalar projection can be negative (<InlineMath math="\text{proj} < 0" />) when the angle is obtuse. If a question asks for the <em>length</em> or <em>magnitude</em> of the projection, take the absolute value <InlineMath math="|\text{proj}|" />.
          </li>
          <li>
            <strong>Shortest Distance to Line:</strong> The perpendicular distance from a point with position vector <InlineMath math="\vec r" /> to a line along <InlineMath math="\vec b" /> is <InlineMath math="d = \frac{|\vec r \times \vec b|}{|\vec b|}" />. Students often mistakenly use the scalar projection <InlineMath math="\frac{\vec r \cdot \vec b}{|\vec b|}" /> (which is the parallel distance along the line, not the perpendicular distance to the line!).
          </li>
        </ul>
      </section>

      {/* Module Summary */}
      <section className="p-4 sm:p-5 rounded-2xl bg-white/[0.02] border border-white/10 space-y-3">
        <h4 className="font-heading font-semibold text-amber-300 text-sm sm:text-base flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>Module 11 Summary &amp; Key Formulas</span>
        </h4>
        <div className="overflow-x-auto no-scrollbar">
          <table className="w-full text-xs sm:text-sm text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 text-white/50 font-mono">
                <th className="py-2 px-3">Quantity</th>
                <th className="py-2 px-3">Mathematical Formula</th>
                <th className="py-2 px-3">Interpretation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-white/80">
              <tr>
                <td className="py-2 px-3 font-semibold text-white">Scalar Projection</td>
                <td className="py-2 px-3 font-mono text-amber-300"><InlineMath math="\frac{\vec a \cdot \vec b}{|\vec b|}" /></td>
                <td className="py-2 px-3">Signed length of shadow along <InlineMath math="\vec b" /></td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-semibold text-white">Vector Projection</td>
                <td className="py-2 px-3 font-mono text-emerald-300"><InlineMath math="\left(\frac{\vec a \cdot \vec b}{|\vec b|^2}\right)\vec b" /></td>
                <td className="py-2 px-3">Parallel component vector <InlineMath math="\vec a_\parallel" /></td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-semibold text-white">Perpendicular Component</td>
                <td className="py-2 px-3 font-mono text-purple-300"><InlineMath math="\vec a - \vec a_\parallel" /></td>
                <td className="py-2 px-3">Orthogonal residual vector <InlineMath math="\vec a_\perp" /></td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-semibold text-white">Shortest Distance to Line</td>
                <td className="py-2 px-3 font-mono text-cyan-300"><InlineMath math="d = \frac{|\vec a \times \vec b|}{|\vec b|}" /></td>
                <td className="py-2 px-3">Perpendicular distance from point to line</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
