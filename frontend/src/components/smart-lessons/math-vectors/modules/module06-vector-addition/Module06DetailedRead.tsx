import { BookOpen, AlertTriangle, Lightbulb, CheckCircle2 } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard, SolvedExampleData } from '../../SolvedExampleCard';
import { VectorAdditionStudio } from './VectorAdditionStudio';

const MODULE_06_EXAMPLES: SolvedExampleData[] = [
  {
    id: 'EX-06-01',
    title: 'Adding Two Cartesian Vectors in 3D Space',
    difficulty: 'Easy',
    problem: 'Given a = i + 2j + 3k and b = 4i - j + 2k, find: (i) The sum vector a + b, (ii) The difference vector a - b, (iii) The magnitude of the sum vector.',
    given: [
      '\\vec a = \\hat i + 2\\hat j + 3\\hat k',
      '\\vec b = 4\\hat i - \\hat j + 2\\hat k'
    ],
    required: 'Calculate a + b, a - b, and |a + b|.',
    concept: 'In Cartesian form, vectors add and subtract component-wise: $\\vec a \\pm \\vec b = (a_x \\pm b_x)\\hat i + (a_y \\pm b_y)\\hat j + (a_z \\pm b_z)\\hat k$.',
    steps: [
      {
        stepNumber: 1,
        explanation: 'Add corresponding components for vector sum:',
        math: '\\vec a + \\vec b = (1 + 4)\\hat i + (2 + (-1))\\hat j + (3 + 2)\\hat k = 5\\hat i + 1\\hat j + 5\\hat k'
      },
      {
        stepNumber: 2,
        explanation: 'Subtract corresponding components for vector difference:',
        math: '\\vec a - \\vec b = (1 - 4)\\hat i + (2 - (-1))\\hat j + (3 - 2)\\hat k = -3\\hat i + 3\\hat j + 1\\hat k'
      },
      {
        stepNumber: 3,
        explanation: 'Calculate the magnitude of the sum vector:',
        math: '|\\vec a + \\vec b| = \\sqrt{5^2 + 1^2 + 5^2} = \\sqrt{25 + 1 + 25} = \\sqrt{51}'
      }
    ],
    finalAnswer: '\\vec a + \\vec b = 5\\hat i + \\hat j + 5\\hat k, \\quad \\vec a - \\vec b = -3\\hat i + 3\\hat j + \\hat k, \\quad |\\vec a + \\vec b| = \\sqrt{51}.',
    verification: 'Matches Benchmark Checks 10 and 11 directly: $\\vec a + \\vec b = (5, 1, 5)$ and $\\vec a - \\vec b = (-3, 3, 1)$. Exact match.',
    trap: 'Remember that vector addition is commutative ($\\vec a + \\vec b = \\vec b + \\vec a$), but vector subtraction is anti-commutative: $\\vec b - \\vec a = -(\\vec a - \\vec b) = 3\\hat i - 3\\hat j - \\hat k$.'
  },
  {
    id: 'EX-06-02',
    title: 'Resultant of Perpendicular Vectors',
    difficulty: 'Easy',
    problem: 'Two vectors of magnitudes 3 and 4 act at a point at a right angle (theta = 90°). Find the magnitude of their resultant and its angle relative to the vector of magnitude 3.',
    given: [
      'Magnitude A = 3, Magnitude B = 4',
      'Included angle \\theta = 90^\\circ'
    ],
    required: 'Find resultant magnitude R and direction angle phi.',
    concept: 'When $\\theta = 90^\\circ$, $\\cos 90^\\circ = 0$. The parallelogram formula reduces to the standard Pythagorean theorem: $R = \\sqrt{A^2 + B^2}$. The angle is $\\tan\\phi = B/A$.',
    steps: [
      {
        stepNumber: 1,
        explanation: 'Substitute A = 3, B = 4, and theta = 90° into the resultant magnitude formula:',
        math: 'R = \\sqrt{3^2 + 4^2 + 2(3)(4)\\cos 90^\\circ} = \\sqrt{9 + 16 + 0} = \\sqrt{25} = 5'
      },
      {
        stepNumber: 2,
        explanation: 'Calculate the orientation angle phi relative to vector A:',
        math: '\\tan\\phi = \\frac{B\\sin 90^\\circ}{A + B\\cos 90^\\circ} = \\frac{4(1)}{3 + 4(0)} = \\frac{4}{3}'
      },
      {
        stepNumber: 3,
        explanation: 'Take the inverse tangent:',
        math: '\\phi = \\arctan\\left(\\frac{4}{3}\\right) \\approx 53.13^\\circ'
      }
    ],
    finalAnswer: 'R = 5 \\text{ units}, \\quad \\phi = \\arctan(4/3) \\approx 53.13^\\circ \\text{ relative to vector of magnitude 3}.',
    verification: 'Matches Benchmark Check 12. $3^2 + 4^2 = 5^2$ confirms Pythagorean orthogonality.',
    trap: 'Do not state the angle without specifying the reference vector! Here $\\phi \\approx 53.13^\\circ$ relative to the vector of length 3, and $90^\\circ - 53.13^\\circ = 36.87^\\circ$ relative to the vector of length 4.'
  },
  {
    id: 'EX-06-03',
    title: 'Resultant of Vectors Inclined at 60° and Equal Magnitude',
    difficulty: 'Medium',
    problem: 'Two vectors of equal magnitude P are inclined at an angle of 60°. Find the magnitude of their resultant and the angle it makes with each vector.',
    given: [
      'Magnitudes A = B = P',
      'Included angle \\theta = 60^\\circ'
    ],
    required: 'Determine resultant magnitude R and angle phi.',
    concept: 'Use the identity $R = \\sqrt{P^2 + P^2 + 2P^2\\cos\\theta} = \\sqrt{2P^2(1 + \\cos\\theta)} = 2P\\cos(\\theta/2)$. For equal magnitudes, the resultant bisects the angle between the vectors.',
    steps: [
      {
        stepNumber: 1,
        explanation: 'Apply the general resultant formula with A = B = P:',
        math: 'R = \\sqrt{P^2 + P^2 + 2P^2\\cos 60^\\circ}'
      },
      {
        stepNumber: 2,
        explanation: 'Substitute cos(60°) = 1/2:',
        math: 'R = \\sqrt{2P^2 + 2P^2(1/2)} = \\sqrt{2P^2 + P^2} = \\sqrt{3P^2} = \\sqrt{3}P'
      },
      {
        stepNumber: 3,
        explanation: 'Using the half-angle formula $R = 2P\\cos(60^\\circ/2) = 2P\\cos 30^\\circ = 2P(\\sqrt{3}/2) = \\sqrt{3}P$.',
        math: 'R = \\sqrt{3}P \\approx 1.732 P'
      },
      {
        stepNumber: 4,
        explanation: 'Determine the direction angle phi:',
        math: '\\tan\\phi = \\frac{P\\sin 60^\\circ}{P + P\\cos 60^\\circ} = \\frac{\\sqrt{3}/2}{1 + 1/2} = \\frac{\\sqrt{3}/2}{3/2} = \\frac{1}{\\sqrt{3}} \\implies \\phi = 30^\\circ'
      }
    ],
    finalAnswer: 'R = \\sqrt{3}P, \\quad \\phi = 30^\\circ \\; (\\text{exact angle bisector of } 60^\\circ).',
    verification: 'Check angle: $30^\\circ$ is exactly half of the included $60^\\circ$ angle, which is a universal theorem for any two vectors of equal magnitude.',
    trap: 'Students often guess $R = 2P$ (which occurs only when $\\theta = 0^\\circ$) or $R = P$ (which occurs when $\\theta = 120^\\circ$). At $60^\\circ$, the magnitude is strictly $\\sqrt{3}P$.'
  },
  {
    id: 'EX-06-04',
    title: 'Condition for Equal Addition and Subtraction Magnitudes',
    difficulty: 'Medium',
    problem: 'Prove that the magnitude of the sum of two nonzero vectors is equal to the magnitude of their difference, |a + b| = |a - b|, if and only if the vectors a and b are perpendicular.',
    given: [
      'Two nonzero vectors \\vec a \\ne \\vec 0, \\; \\vec b \\ne \\vec 0',
      'Equation: |\\vec a + \\vec b| = |\\vec a - \\vec b|'
    ],
    required: 'Prove \\vec a \\perp \\vec b.',
    concept: 'Square both sides and expand the magnitudes in terms of scalar dot products: $|\\vec a \\pm \\vec b|^2 = |\\vec a|^2 + |\\vec b|^2 \\pm 2\\vec a \\cdot \\vec b$.',
    steps: [
      {
        stepNumber: 1,
        explanation: 'Square both sides of the given magnitude equality:',
        math: '|\\vec a + \\vec b|^2 = |\\vec a - \\vec b|^2'
      },
      {
        stepNumber: 2,
        explanation: 'Express squared magnitudes via the cosine rule (or dot products):',
        math: 'A^2 + B^2 + 2AB\\cos\\theta = A^2 + B^2 - 2AB\\cos\\theta'
      },
      {
        stepNumber: 3,
        explanation: 'Cancel A^2 + B^2 from both sides:',
        math: '2AB\\cos\\theta = -2AB\\cos\\theta \\implies 4AB\\cos\\theta = 0'
      },
      {
        stepNumber: 4,
        explanation: 'Since vectors a and b are nonzero, A > 0 and B > 0. Divide by 4AB:',
        math: '\\cos\\theta = 0 \\implies \\theta = 90^\\circ \\iff \\vec a \\perp \\vec b'
      }
    ],
    finalAnswer: '|\\vec a + \\vec b| = |\\vec a - \\vec b| \\iff \\vec a \\perp \\vec b. \\text{ Geometrically, a parallelogram with equal diagonals is a rectangle.}',
    verification: 'For $\\vec a = (3, 0)$ and $\\vec b = (0, 4)$: $|\\vec a + \\vec b| = \\sqrt{9 + 16} = 5$, and $|\\vec a - \\vec b| = \\sqrt{9 + 16} = 5$. Equal.',
    trap: 'Do not drop the vector notation when squaring. Squaring a vector equation requires dot products: $(\\vec a + \\vec b) \\cdot (\\vec a + \\vec b)$.'
  },
  {
    id: 'EX-06-05',
    title: 'Zero Resultant in a Closed Polygon of Vectors',
    difficulty: 'Hard',
    problem: 'Four coplanar vectors represent the sides of a quadrilateral taken in order: a = 2i + 3j, b = 4i - j, c = -3i - 5j, and d. If the four vectors form a closed polygon, find vector d and its magnitude.',
    given: [
      '\\vec a = 2\\hat i + 3\\hat j',
      '\\vec b = 4\\hat i - \\hat j',
      '\\vec c = -3\\hat i - 5\\hat j',
      'Closed polygon condition: \\vec a + \\vec b + \\vec c + \\vec d = \\vec 0'
    ],
    required: 'Solve for vector d and calculate |d|.',
    concept: 'By the polygon law of vector addition, a set of directed segments forming a closed perimeter has a net resultant of zero: $\\sum_{k=1}^n \\vec v_k = \\vec 0$.',
    steps: [
      {
        stepNumber: 1,
        explanation: 'Compute the sum of the first three vectors:',
        math: '\\vec a + \\vec b + \\vec c = (2 + 4 - 3)\\hat i + (3 - 1 - 5)\\hat j = 3\\hat i - 3\\hat j'
      },
      {
        stepNumber: 2,
        explanation: 'Apply the closed-polygon condition:',
        math: '(\\vec a + \\vec b + \\vec c) + \\vec d = \\vec 0 \\implies \\vec d = -(\\vec a + \\vec b + \\vec c)'
      },
      {
        stepNumber: 3,
        explanation: 'Negate the partial sum to find vector d:',
        math: '\\vec d = -(3\\hat i - 3\\hat j) = -3\\hat i + 3\\hat j'
      },
      {
        stepNumber: 4,
        explanation: 'Compute the magnitude of vector d:',
        math: '|\\vec d| = \\sqrt{(-3)^2 + 3^2} = \\sqrt{9 + 9} = \\sqrt{18} = 3\\sqrt{2} \\approx 4.24 \\text{ units}'
      }
    ],
    finalAnswer: '\\vec d = -3\\hat i + 3\\hat j, \\quad |\\vec d| = 3\\sqrt{2} \\text{ units}.',
    verification: 'Check total sum: $(2 + 4 - 3 - 3)\\hat i + (3 - 1 - 5 + 3)\\hat j = 0\\hat i + 0\\hat j = \\vec 0$. The polygon closes perfectly.',
    trap: 'Do not set $\\vec d = \\vec a + \\vec b + \\vec c$. That would represent the resultant of the three vectors. To CLOSE the polygon back to the origin, $\\vec d$ must be the OPPOSITE (the equilibrant).'
  }
];

export function Module06DetailedRead() {
  return (
    <article className="space-y-8 text-white/80 leading-relaxed font-sans">
      {/* Section 01: Why Ordinary Addition Is Insufficient */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">01</span>
          <h3>Why Ordinary Scalar Addition Fails for Vectors</h3>
        </div>
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          If a person walks <InlineMath math="3\text{ km}" /> East and then <InlineMath math="4\text{ km}" /> North, the total distance walked is <InlineMath math="3 + 4 = 7\text{ km}" />. However, their net displacement from the starting point is given by the hypotenuse: <InlineMath math="\sqrt{3^2 + 4^2} = 5\text{ km}" />.
        </p>
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          Because vectors possess direction, their sum depends crucially on the <strong className="text-amber-300">included angle</strong> between them. In general:
        </p>
        <BlockMath math="\boxed{|\vec a + \vec b| \le |\vec a| + |\vec b|} \quad (\text{Triangle Inequality})" />
      </section>

      {/* Section 02: Triangle Law of Vector Addition */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">02</span>
          <h3>The Triangle Law of Vector Addition (Head-to-Tail Rule)</h3>
        </div>
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          If two vectors are represented both in magnitude and direction by two sides of a triangle taken in order (head of the first connected to the tail of the second), their <strong className="text-white">resultant</strong> is represented by the third side of the triangle taken in the <strong className="text-amber-300">reverse order</strong> (from the initial tail to the final head):
        </p>
        <div className="p-4 rounded-xl bg-[#090D22] border border-white/5 space-y-2 text-xs sm:text-sm text-center font-mono">
          <BlockMath math="\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}" />
          <p className="text-white/60 font-sans">
            Notice that the intermediate letter <InlineMath math="B" /> connects the two journeys and cancels out in the net displacement.
          </p>
        </div>
      </section>

      {/* Section 03: Parallelogram Law */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">03</span>
          <h3>The Parallelogram Law of Vector Addition</h3>
        </div>
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          If two vectors <InlineMath math="\vec a" /> and <InlineMath math="\vec b" /> are represented in magnitude and direction by two adjacent sides of a parallelogram originating from a <strong className="text-white">common initial point</strong> (coinitial vectors), then their resultant <InlineMath math="\vec R = \vec a + \vec b" /> is represented by the <strong className="text-emerald-300">diagonal of the parallelogram</strong> passing through that common initial point.
        </p>
      </section>

      {/* Section 04: Derivation of Resultant Magnitude & Direction */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">04</span>
          <h3>Derivation: Resultant Magnitude and Direction Formulas</h3>
        </div>
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          Let vector <InlineMath math="\vec a" /> of magnitude <InlineMath math="A" /> lie along the horizontal axis, and vector <InlineMath math="\vec b" /> of magnitude <InlineMath math="B" /> be inclined at angle <InlineMath math="\theta" /> to <InlineMath math="\vec a" />. Resolving <InlineMath math="\vec b" /> horizontally and vertically:
        </p>
        <div className="p-4 rounded-xl bg-[#090D22] border border-white/5 space-y-2 text-xs sm:text-sm">
          <p className="text-white/80">
            Total horizontal component: <InlineMath math="R_x = A + B\cos\theta" />
          </p>
          <p className="text-white/80">
            Total vertical component: <InlineMath math="R_y = B\sin\theta" />
          </p>
          <p className="text-white/80">
            By the Pythagorean theorem:
          </p>
          <BlockMath math="R^2 = R_x^2 + R_y^2 = (A + B\cos\theta)^2 + (B\sin\theta)^2" />
          <BlockMath math="R^2 = A^2 + 2AB\cos\theta + B^2\cos^2\theta + B^2\sin^2\theta = A^2 + B^2 + 2AB\cos\theta" />
          <div className="pt-2 text-amber-300 font-bold font-mono text-center text-sm sm:text-base">
            <BlockMath math="\boxed{R = |\vec a + \vec b| = \sqrt{A^2 + B^2 + 2AB\cos\theta}}" />
          </div>
          <p className="text-white/80 pt-2">
            The orientation angle <InlineMath math="\phi" /> of the resultant relative to vector <InlineMath math="\vec a" /> is given by:
          </p>
          <div className="text-cyan-300 font-bold font-mono text-center text-sm sm:text-base">
            <BlockMath math="\boxed{\tan\phi = \frac{R_y}{R_x} = \frac{B\sin\theta}{A + B\cos\theta}}" />
          </div>
        </div>
      </section>

      {/* Section 05: Vector Subtraction */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">05</span>
          <h3>Vector Subtraction — Addition of the Negative Vector</h3>
        </div>
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          Vector subtraction is fundamentally the addition of the additive inverse:
        </p>
        <BlockMath math="\vec a - \vec b = \vec a + (-\vec b)" />
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          Because the angle between <InlineMath math="\vec a" /> and <InlineMath math="-\vec b" /> is <InlineMath math="180^\circ - \theta" />, and <InlineMath math="\cos(180^\circ - \theta) = -\cos\theta" />, the magnitude of the vector difference is:
        </p>
        <BlockMath math="\boxed{|\vec a - \vec b| = \sqrt{A^2 + B^2 - 2AB\cos\theta}}" />
        <div className="p-3.5 rounded-xl bg-purple-950/20 border border-purple-500/20 text-xs text-purple-200">
          <strong className="text-purple-300 font-bold block mb-1">Geometric Parallelogram Diagonals:</strong>
          In any parallelogram formed by vectors <InlineMath math="\vec a" /> and <InlineMath math="\vec b" />, the main diagonal represents the <strong className="text-emerald-300">sum</strong> <InlineMath math="\vec a + \vec b" />, while the secondary diagonal connecting their tips represents the <strong className="text-rose-300">difference</strong> <InlineMath math="\vec a - \vec b" />.
        </div>
      </section>

      {/* Section 06: Interactive Laboratory */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">06</span>
          <h3>Interactive Laboratory: Vector Addition &amp; Resultant Studio</h3>
        </div>
        <VectorAdditionStudio />
      </section>

      {/* Section 07: Fully Solved Teaching Examples */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">07</span>
          <h3>Fully Solved Teaching Examples (IISER IAT Focus)</h3>
        </div>
        <div className="space-y-4">
          {MODULE_06_EXAMPLES.map((ex) => (
            <SolvedExampleCard key={ex.id} example={ex} />
          ))}
        </div>
      </section>

      {/* Section 08: Common Conceptual Traps */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">08</span>
          <h3>Common Conceptual Traps &amp; Exam Pitfalls</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 space-y-1.5">
            <h4 className="font-bold text-rose-300 font-mono">Trap 1: Assuming |a + b| = |a| + |b|</h4>
            <p className="text-white/70 leading-relaxed">
              <InlineMath math="|\vec a + \vec b| = |\vec a| + |\vec b|" /> holds if and only if <InlineMath math="\theta = 0^\circ" /> (parallel vectors pointing in the exact same direction). For all other angles, <InlineMath math="|\vec a + \vec b| < |\vec a| + |\vec b|" />.
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 space-y-1.5">
            <h4 className="font-bold text-rose-300 font-mono">Trap 2: Anti-Commutativity of Subtraction</h4>
            <p className="text-white/70 leading-relaxed">
              While <InlineMath math="\vec a + \vec b = \vec b + \vec a" />, vector subtraction is NOT commutative: <InlineMath math="\vec a - \vec b = -(\vec b - \vec a)" />. Although they have equal lengths (<InlineMath math="|\vec a - \vec b| = |\vec b - \vec a|" />), they point in opposite directions.
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 space-y-1.5">
            <h4 className="font-bold text-rose-300 font-mono">Trap 3: Sign Error in Difference Formula</h4>
            <p className="text-white/70 leading-relaxed">
              The resultant sum has <InlineMath math="+2AB\cos\theta" />, while the difference has <InlineMath math="-2AB\cos\theta" />: <InlineMath math="|\vec a - \vec b| = \sqrt{A^2 + B^2 - 2AB\cos\theta}" />.
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 space-y-1.5">
            <h4 className="font-bold text-rose-300 font-mono">Trap 4: Direction of Zero Resultant</h4>
            <p className="text-white/70 leading-relaxed">
              If two equal vectors point in opposite directions (<InlineMath math="\vec b = -\vec a" />), their resultant is <InlineMath math="\vec 0" />. The direction of this resultant is undefined.
            </p>
          </div>
        </div>
      </section>

      {/* Section 09: Module Summary */}
      <section className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-amber-500/10 via-[#090D22] to-cyan-500/10 border border-white/10 space-y-3">
        <div className="flex items-center gap-2 text-amber-400 font-bold text-xs sm:text-sm font-heading">
          <Lightbulb className="w-4 h-4 text-amber-400" />
          <h4>Module 06 Summary &amp; Essential Formulas</h4>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] font-mono text-center">
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-white/40 block">Resultant Mag</span>
            <span className="text-amber-300 font-bold"><InlineMath math="R = \sqrt{A^2 + B^2 + 2AB\cos\theta}" /></span>
          </div>
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-white/40 block">Resultant Angle</span>
            <span className="text-cyan-300 font-bold"><InlineMath math="\tan\phi = \frac{B\sin\theta}{A + B\cos\theta}" /></span>
          </div>
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-white/40 block">Difference Mag</span>
            <span className="text-rose-300 font-bold"><InlineMath math="S = \sqrt{A^2 + B^2 - 2AB\cos\theta}" /></span>
          </div>
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-white/40 block">Polygon Law</span>
            <span className="text-purple-300 font-bold"><InlineMath math="\sum_{k=1}^n \vec v_k = \vec 0" /> (Closed)</span>
          </div>
        </div>
      </section>
    </article>
  );
}
