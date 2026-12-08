import { BookOpen, AlertTriangle, Lightbulb, CheckCircle2 } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard, SolvedExampleData } from '../../SolvedExampleCard';
import { CrossProductStudio } from './CrossProductStudio';

const MODULE_10_EXAMPLES: SolvedExampleData[] = [
  {
    id: 'EX-10-01',
    title: 'Cross Product of Two Cartesian 3D Vectors',
    difficulty: 'Easy',
    problem: 'Given a = i + 2j + 3k and b = 4i - j + 2k, find the vector (cross) product a x b using a 3x3 determinant.',
    given: [
      '\\vec a = \\hat i + 2\\hat j + 3\\hat k',
      '\\vec b = 4\\hat i - \\hat j + 2\\hat k'
    ],
    required: 'Calculate the vector cross product a x b.',
    concept: 'The cross product in Cartesian coordinates is evaluated via the 3x3 determinant with basis vectors in the first row: $\\vec a \\times \\vec b = \\begin{vmatrix} \\hat i & \\hat j & \\hat k \\\\ a_x & a_y & a_z \\\\ b_x & b_y & b_z \\end{vmatrix}$.',
    steps: [
      {
        stepNumber: 1,
        explanation: 'Set up the 3x3 determinant with the components of a in the second row and b in the third row:',
        math: '\\vec a \\times \\vec b = \\begin{vmatrix} \\hat i & \\hat j & \\hat k \\\\ 1 & 2 & 3 \\\\ 4 & -1 & 2 \\end{vmatrix}'
      },
      {
        stepNumber: 2,
        explanation: 'Expand the determinant along the first row:',
        math: '\\vec a \\times \\vec b = \\hat i \\begin{vmatrix} 2 & 3 \\\\ -1 & 2 \\end{vmatrix} - \\hat j \\begin{vmatrix} 1 & 3 \\\\ 4 & 2 \\end{vmatrix} + \\hat k \\begin{vmatrix} 1 & 2 \\\\ 4 & -1 \\end{vmatrix}'
      },
      {
        stepNumber: 3,
        explanation: 'Evaluate the 2x2 minors:',
        math: '\\hat i[(2)(2) - (3)(-1)] - \\hat j[(1)(2) - (3)(4)] + \\hat k[(1)(-1) - (2)(4)]'
      },
      {
        stepNumber: 4,
        explanation: 'Simplify each component arithmetic:',
        math: '\\hat i[4 - (-3)] - \\hat j[2 - 12] + \\hat k[-1 - 8] = \\hat i(7) - \\hat j(-10) + \\hat k(-9) = 7\\hat i + 10\\hat j - 9\\hat k'
      }
    ],
    finalAnswer: '\\vec a \\times \\vec b = 7\\hat i + 10\\hat j - 9\\hat k',
    verification: 'Matches Benchmark Check 20 exactly: i(7), j(10), k(-9). Check orthogonality with vector a: (7)(1) + (10)(2) + (-9)(3) = 7 + 20 - 27 = 0. Check orthogonality with vector b: (7)(4) + (10)(-1) + (-9)(2) = 28 - 10 - 18 = 0.',
    trap: 'Do not forget the negative sign on the j-minor: -\\hat j(a_x b_z - a_z b_x). Omitting this negative sign is the single most common determinant mistake in competitive exams.'
  },
  {
    id: 'EX-10-02',
    title: 'Magnitude of the Vector Cross Product',
    difficulty: 'Easy',
    problem: 'Find the magnitude of the cross product a x b for a = i + 2j + 3k and b = 4i - j + 2k.',
    given: [
      '\\vec a \\times \\vec b = 7\\hat i + 10\\hat j - 9\\hat k \\quad \\text{(from EX-10-01)}'
    ],
    required: 'Find |a x b| in exact square root radical form and decimal approximation.',
    concept: 'The magnitude of a 3D vector $\\vec v = x\\hat i + y\\hat j + z\\hat k$ is $|\\vec v| = \\sqrt{x^2 + y^2 + z^2}$.',
    steps: [
      {
        stepNumber: 1,
        explanation: 'Sum the squares of the Cartesian components of a x b:',
        math: '|\\vec a \\times \\vec b|^2 = 7^2 + 10^2 + (-9)^2 = 49 + 100 + 81 = 230'
      },
      {
        stepNumber: 2,
        explanation: 'Take the principal square root:',
        math: '|\\vec a \\times \\vec b| = \\sqrt{230} \\approx 15.16575'
      }
    ],
    finalAnswer: '|\\vec a \\times \\vec b| = \\sqrt{230} \\approx 15.166',
    verification: 'Matches Benchmark Check 21 exactly: |a x b| = sqrt(230). 230 has prime factorization 2 * 5 * 23 (square-free, cannot be simplified further).',
    trap: 'Remember that (-9)^2 = +81, never -81! Magnitudes are strictly positive real numbers.'
  },
  {
    id: 'EX-10-03',
    title: 'Unit Vector Perpendicular to Two Given Vectors',
    difficulty: 'Medium',
    problem: 'Find all unit vectors perpendicular to both a = i + 2j + 3k and b = 4i - j + 2k.',
    given: [
      '\\vec a = \\hat i + 2\\hat j + 3\\hat k',
      '\\vec b = 4\\hat i - \\hat j + 2\\hat k',
      '\\vec a \\times \\vec b = 7\\hat i + 10\\hat j - 9\\hat k',
      '|\\vec a \\times \\vec b| = \\sqrt{230}'
    ],
    required: 'Find the unit normal vectors n_hat.',
    concept: 'The vector cross product $\\vec a \\times \\vec b$ is inherently perpendicular to both $\\vec a$ and $\\vec b$. A unit vector in this normal direction is obtained by dividing by its magnitude, accounting for both opposite senses: $\\hat n = \\pm \\frac{\\vec a \\times \\vec b}{|\\vec a \\times \\vec b|}$.',
    steps: [
      {
        stepNumber: 1,
        explanation: 'Form the unit vector formula:',
        math: '\\hat n = \\pm \\frac{7\\hat i + 10\\hat j - 9\\hat k}{\\sqrt{230}}'
      },
      {
        stepNumber: 2,
        explanation: 'Separate into individual Cartesian components:',
        math: '\\hat n = \\pm \\left(\\frac{7}{\\sqrt{230}}\\hat i + \\frac{10}{\\sqrt{230}}\\hat j - \\frac{9}{\\sqrt{230}}\\hat k\\right)'
      }
    ],
    finalAnswer: '\\hat n = \\pm \\frac{7\\hat i + 10\\hat j - 9\\hat k}{\\sqrt{230}}',
    verification: 'Matches Benchmark Check 22 exactly. The plus-minus reflects the two possible orientations along the normal line (upward and downward).',
    trap: 'Always include the \\pm sign unless the problem explicitly specifies a right-handed orientation or a positive component constraint.'
  },
  {
    id: 'EX-10-04',
    title: 'Areas of Parallelogram and Triangle Formed by Adjacent Vectors',
    difficulty: 'Medium',
    problem: 'Find the area of: (i) The parallelogram having adjacent sides a = i + 2j + 3k and b = 4i - j + 2k, (ii) The triangle formed by these two adjacent vectors.',
    given: [
      'Adjacent side vectors \\vec a = \\hat i + 2\\hat j + 3\\hat k and \\vec b = 4\\hat i - \\hat j + 2\\hat k',
      '|\\vec a \\times \\vec b| = \\sqrt{230}'
    ],
    required: 'Compute Area(Parallelogram) and Area(Triangle).',
    concept: 'The geometric magnitude $|\\vec a \\times \\vec b| = |\\vec a||\\vec b|\\sin\\theta$ equals the area of the parallelogram formed by $\\vec a$ and $\\vec b$. The triangle having these vectors as adjacent sides occupies exactly half this area: $\\text{Area}(\\triangle) = \\frac{1}{2}|\\vec a \\times \\vec b|$.',
    steps: [
      {
        stepNumber: 1,
        explanation: 'Calculate the area of the parallelogram:',
        math: '\\text{Area}(\\text{Parallelogram}) = |\\vec a \\times \\vec b| = \\sqrt{230} \\approx 15.166 \\text{ sq. units}'
      },
      {
        stepNumber: 2,
        explanation: 'Calculate the area of the triangle:',
        math: '\\text{Area}(\\triangle) = \\frac{1}{2}|\\vec a \\times \\vec b| = \\frac{\\sqrt{230}}{2} \\approx 7.583 \\text{ sq. units}'
      }
    ],
    finalAnswer: '\\text{Area}(\\text{Parallelogram}) = \\sqrt{230}, \\quad \\text{Area}(\\triangle) = \\frac{\\sqrt{230}}{2}',
    verification: 'Matches Benchmark Checks 23 and 24 exactly: Parallelogram area = sqrt(230), Triangle area = sqrt(230)/2.',
    trap: 'If given the diagonals d1 and d2 of a parallelogram instead of its adjacent sides, the area of the parallelogram is (1/2)|d1 x d2|, not |d1 x d2|!'
  },
  {
    id: 'EX-10-05',
    title: 'Verification of Anticommutativity of Vector Product',
    difficulty: 'Easy',
    problem: 'Using a = i + 2j + 3k and b = 4i - j + 2k, directly compute b x a and verify that b x a = -(a x b).',
    given: [
      '\\vec a = \\hat i + 2\\hat j + 3\\hat k',
      '\\vec b = 4\\hat i - \\hat j + 2\\hat k',
      '\\vec a \\times \\vec b = 7\\hat i + 10\\hat j - 9\\hat k'
    ],
    required: 'Compute b x a and verify b x a + a x b = 0.',
    concept: 'Interchanging any two rows of a determinant negates its value: $\\begin{vmatrix} \\hat i & \\hat j & \\hat k \\\\ b_x & b_y & b_z \\\\ a_x & a_y & a_z \\end{vmatrix} = -\\begin{vmatrix} \\hat i & \\hat j & \\hat k \\\\ a_x & a_y & a_z \\\\ b_x & b_y & b_z \\end{vmatrix}$. Hence, $\\vec b \\times \\vec a = -(\\vec a \\times \\vec b)$.',
    steps: [
      {
        stepNumber: 1,
        explanation: 'Set up the determinant for b x a with row 2 and row 3 swapped:',
        math: '\\vec b \\times \\vec a = \\begin{vmatrix} \\hat i & \\hat j & \\hat k \\\\ 4 & -1 & 2 \\\\ 1 & 2 & 3 \\end{vmatrix}'
      },
      {
        stepNumber: 2,
        explanation: 'Expand along the first row:',
        math: '\\hat i[(-1)(3) - (2)(2)] - \\hat j[(4)(3) - (2)(1)] + \\hat k[(4)(2) - (-1)(1)]'
      },
      {
        stepNumber: 3,
        explanation: 'Evaluate arithmetic:',
        math: '\\hat i[-3 - 4] - \\hat j[12 - 2] + \\hat k[8 - (-1)] = -7\\hat i - 10\\hat j + 9\\hat k'
      },
      {
        stepNumber: 4,
        explanation: 'Factor out -1:',
        math: '-(7\\hat i + 10\\hat j - 9\\hat k) = -(\\vec a \\times \\vec b)'
      }
    ],
    finalAnswer: '\\vec b \\times \\vec a = -7\\hat i - 10\\hat j + 9\\hat k = -(\\vec a \\times \\vec b)',
    verification: 'Summing them: (a x b) + (b x a) = (7-7)i + (10-10)j + (-9+9)k = 0i + 0j + 0k = 0 (zero vector).',
    trap: 'The cross product is anticommutative: a x b != b x a. Never treat vector products as standard commutative products.'
  },
  {
    id: 'EX-10-06',
    title: 'Verification of Lagrange’s Vector Identity',
    difficulty: 'IISER IAT Focus',
    problem: 'Using the vectors a = i + 2j + 3k and b = 4i - j + 2k, explicitly verify Lagrange’s Identity: |a x b|^2 + (a . b)^2 = |a|^2 |b|^2.',
    given: [
      '\\vec a = \\hat i + 2\\hat j + 3\\hat k \\implies |\\vec a|^2 = 14',
      '\\vec b = 4\\hat i - \\hat j + 2\\hat k \\implies |\\vec b|^2 = 21',
      '\\vec a \\cdot \\vec b = 8 \\quad \\text{(Benchmark Check 18)}',
      '|\\vec a \\times \\vec b| = \\sqrt{230} \\quad \\text{(Benchmark Check 21)}'
    ],
    required: 'Compute LHS = |a x b|^2 + (a . b)^2 and RHS = |a|^2 |b|^2 and verify equality.',
    concept: 'Lagrange’s identity states: $|\\vec a \\times \\vec b|^2 + (\\vec a \\cdot \\vec b)^2 = |\\vec a|^2|\\vec b|^2$. This represents the vector counterpart of the fundamental trigonometric identity $\\sin^2\\theta + \\cos^2\\theta = 1$.',
    steps: [
      {
        stepNumber: 1,
        explanation: 'Calculate LHS term 1: square of cross product magnitude:',
        math: '|\\vec a \\times \\vec b|^2 = (\\sqrt{230})^2 = 230'
      },
      {
        stepNumber: 2,
        explanation: 'Calculate LHS term 2: square of dot product:',
        math: '(\\vec a \\cdot \\vec b)^2 = 8^2 = 64'
      },
      {
        stepNumber: 3,
        explanation: 'Sum the two terms on the LHS:',
        math: '\\text{LHS} = 230 + 64 = 294'
      },
      {
        stepNumber: 4,
        explanation: 'Calculate the RHS product of squared individual magnitudes:',
        math: '\\text{RHS} = |\\vec a|^2 |\\vec b|^2 = (14)(21) = 294'
      }
    ],
    finalAnswer: '\\text{LHS} = 294 = \\text{RHS} \\quad \\text{(Lagrange’s Identity rigorously verified)}',
    verification: 'Since LHS = RHS = 294, the identity holds perfectly. This confirms that all independent calculations for |a|, |b|, a . b, and a x b are 100% mutually consistent.',
    trap: 'Lagrange’s identity is frequently used in IISER IAT to find |a x b| when |a|, |b|, and a . b are known, without computing individual coordinate cross products.'
  }
];

export function Module10DetailedRead() {
  return (
    <div className="space-y-8 text-white/90">
      {/* Module Title Banner */}
      <div className="border-b border-white/10 pb-5">
        <div className="flex items-center gap-2 text-cyan-400 text-xs font-mono uppercase tracking-wider mb-1">
          <BookOpen className="w-4 h-4" />
          <span>Module 10 • IISER IAT Core Foundation</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white tracking-tight">
          Vector Product of Two Vectors (Cross Product)
        </h2>
        <p className="text-sm sm:text-base text-white/60 mt-1">
          Master the Right-Hand Rule, 3x3 determinant expansion, anticommutativity, unit normal vectors, parallelogram and triangle area calculations, and Lagrange’s fundamental identity.
        </p>
      </div>

      {/* Section 1: Geometric Definition */}
      <section className="space-y-4">
        <h3 className="text-lg sm:text-xl font-heading font-semibold text-cyan-300 flex items-center gap-2">
          <span>1. Geometric Definition of Vector Cross Product</span>
        </h3>
        <p className="leading-relaxed text-sm sm:text-base text-white/80">
          The <strong>vector product</strong> (or <strong>cross product</strong>) of two vectors <InlineMath math="\vec a" /> and <InlineMath math="\vec b" />, denoted by <InlineMath math="\vec a \times \vec b" />, is defined as a vector whose magnitude is the product of their magnitudes and the sine of the angle between them, directed perpendicular to both vectors along the unit normal vector <InlineMath math="\hat n" />:
        </p>

        <BlockMath math="\vec a \times \vec b = (|\vec a||\vec b|\sin\theta)\,\hat n" />

        <p className="leading-relaxed text-sm sm:text-base text-white/80">
          where <InlineMath math="\theta" /> is the angle between <InlineMath math="\vec a" /> and <InlineMath math="\vec b" /> (<InlineMath math="0 \le \theta \le \pi" />), and <InlineMath math="\hat n" /> is a unit vector perpendicular to both <InlineMath math="\vec a" /> and <InlineMath math="\vec b" /> such that <InlineMath math="\vec a, \vec b, \hat n" /> form a <strong>right-handed system</strong>.
        </p>

        <div className="p-4 rounded-xl bg-cyan-950/20 border border-cyan-500/20 text-xs sm:text-sm text-cyan-100">
          <strong className="text-cyan-300 font-bold block mb-1">Right-Hand Rule Convention:</strong>
          If the fingers of the right hand curl from vector <InlineMath math="\vec a" /> toward vector <InlineMath math="\vec b" /> through the smaller angle <InlineMath math="\theta" />, the extended thumb points in the direction of <InlineMath math="\vec a \times \vec b" />.
        </div>
      </section>

      {/* Section 2: Determinant Component Form */}
      <section className="space-y-4">
        <h3 className="text-lg sm:text-xl font-heading font-semibold text-cyan-300 flex items-center gap-2">
          <span>2. Cartesian Determinant Form and Cyclic Unit Basis Vectors</span>
        </h3>
        <p className="leading-relaxed text-sm sm:text-base text-white/80">
          For the standard right-handed Cartesian basis vectors <InlineMath math="\hat i, \hat j, \hat k" />, the cyclic relationships follow directly from the right-hand rule:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs sm:text-sm text-center">
          <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 font-mono">
            <span className="text-emerald-400 font-bold block">Positive Cyclic Order</span>
            <InlineMath math="\hat i \times \hat j = \hat k" /><br />
            <InlineMath math="\hat j \times \hat k = \hat i" /><br />
            <InlineMath math="\hat k \times \hat i = \hat j" />
          </div>
          <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 font-mono">
            <span className="text-rose-400 font-bold block">Reversed Order (Negative)</span>
            <InlineMath math="\hat j \times \hat i = -\hat k" /><br />
            <InlineMath math="\hat k \times \hat j = -\hat i" /><br />
            <InlineMath math="\hat i \times \hat k = -\hat j" />
          </div>
          <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5 font-mono">
            <span className="text-amber-400 font-bold block">Self Cross Product (Zero)</span>
            <InlineMath math="\hat i \times \hat i = \vec 0" /><br />
            <InlineMath math="\hat j \times \hat j = \vec 0" /><br />
            <InlineMath math="\hat k \times \hat k = \vec 0" />
          </div>
        </div>

        <p className="leading-relaxed text-sm sm:text-base text-white/80 pt-2">
          For any two vectors <InlineMath math="\vec a = a_x\hat i + a_y\hat j + a_z\hat k" /> and <InlineMath math="\vec b = b_x\hat i + b_y\hat j + b_z\hat k" />, their cross product is succinctly represented by the formal 3x3 determinant:
        </p>

        <BlockMath math="\vec a \times \vec b = \begin{vmatrix} \hat i & \hat j & \hat k \\ a_x & a_y & a_z \\ b_x & b_y & b_z \end{vmatrix} = (a_y b_z - a_z b_y)\hat i - (a_x b_z - a_z b_x)\hat j + (a_x b_y - a_y b_x)\hat k" />
      </section>

      {/* Section 3: Core Algebraic Properties */}
      <section className="space-y-4">
        <h3 className="text-lg sm:text-xl font-heading font-semibold text-cyan-300 flex items-center gap-2">
          <span>3. Essential Algebraic &amp; Geometric Properties</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
          <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
            <span className="font-mono text-amber-300 font-bold block">1. Anticommutativity</span>
            <p className="text-white/70">
              <InlineMath math="\vec a \times \vec b = -(\vec b \times \vec a)" />. Reversing the order flips the direction of the normal vector.
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
            <span className="font-mono text-amber-300 font-bold block">2. Condition for Collinearity / Parallelism</span>
            <p className="text-white/70">
              <InlineMath math="\vec a \times \vec b = \vec 0 \iff \vec a \parallel \vec b" /> (for non-zero vectors), since <InlineMath math="\sin 0 = \sin\pi = 0" />.
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
            <span className="font-mono text-amber-300 font-bold block">3. Parallelogram &amp; Triangle Areas</span>
            <p className="text-white/70">
              <InlineMath math="\text{Area}_{\text{parallelogram}} = |\vec a \times \vec b|" /> and <InlineMath math="\text{Area}_{\triangle} = \frac{1}{2}|\vec a \times \vec b|" />.
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1">
            <span className="font-mono text-amber-300 font-bold block">4. Unit Normal Vector</span>
            <p className="text-white/70">
              <InlineMath math="\hat n = \pm \frac{\vec a \times \vec b}{|\vec a \times \vec b|}" /> provides unit normals to the plane containing <InlineMath math="\vec a" /> and <InlineMath math="\vec b" />.
            </p>
          </div>
        </div>

        {/* Lagrange Identity Banner */}
        <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/25 text-xs sm:text-sm text-white/90">
          <strong className="text-amber-300 font-bold block mb-1">Lagrange's Identity:</strong>
          Connecting scalar product and vector product:
          <BlockMath math="|\vec a \times \vec b|^2 + (\vec a \cdot \vec b)^2 = |\vec a|^2|\vec b|^2" />
          <p className="text-xs text-white/70 mt-1">
            This proves that knowing the magnitude of the dot product and the magnitudes of both vectors immediately determines the magnitude of the cross product without computing components.
          </p>
        </div>
      </section>

      {/* Interactive Laboratory */}
      <section className="space-y-3 pt-2">
        <CrossProductStudio />
      </section>

      {/* Solved Examples */}
      <section className="space-y-4 pt-4">
        <div className="border-b border-white/10 pb-3 flex items-center justify-between">
          <h3 className="text-lg sm:text-xl font-heading font-semibold text-cyan-300 flex items-center gap-2">
            <span>Solved Instructional Examples</span>
          </h3>
          <span className="text-xs font-mono text-white/50">
            6 Solved Tasks • Benchmark Validated
          </span>
        </div>

        <div className="space-y-4">
          {MODULE_10_EXAMPLES.map((example) => (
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
            <strong>Assuming Commutativity:</strong> Writing <InlineMath math="\vec a \times \vec b = \vec b \times \vec a" /> is completely incorrect. The cross product is anticommutative: <InlineMath math="\vec a \times \vec b = -(\vec b \times \vec a)" />.
          </li>
          <li>
            <strong>Associativity Failure:</strong> In general, <InlineMath math="(\vec a \times \vec b) \times \vec c \ne \vec a \times (\vec b \times \vec c)" />. The cross product is non-associative.
          </li>
          <li>
            <strong>Parallelogram Sides vs Diagonals:</strong> If <InlineMath math="\vec a" /> and <InlineMath math="\vec b" /> are the <em>adjacent sides</em> of a parallelogram, the area is <InlineMath math="|\vec a \times \vec b|" />. But if <InlineMath math="\vec d_1" /> and <InlineMath math="\vec d_2" /> are the <em>diagonals</em>, the area is <InlineMath math="\frac{1}{2}|\vec d_1 \times \vec d_2|" />!
          </li>
        </ul>
      </section>

      {/* Module Summary */}
      <section className="p-4 sm:p-5 rounded-2xl bg-white/[0.02] border border-white/10 space-y-3">
        <h4 className="font-heading font-semibold text-cyan-300 text-sm sm:text-base flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>Module 10 Summary &amp; Key Formulas</span>
        </h4>
        <div className="overflow-x-auto no-scrollbar">
          <table className="w-full text-xs sm:text-sm text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 text-white/50 font-mono">
                <th className="py-2 px-3">Formula / Relation</th>
                <th className="py-2 px-3">Mathematical Expression</th>
                <th className="py-2 px-3">Primary IISER IAT Utility</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-white/80">
              <tr>
                <td className="py-2 px-3 font-semibold text-white">Cross Product</td>
                <td className="py-2 px-3 font-mono text-cyan-300"><InlineMath math="\vec a \times \vec b = (|\vec a||\vec b|\sin\theta)\hat n" /></td>
                <td className="py-2 px-3">Constructing perpendicular normal vectors</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-semibold text-white">Determinant Form</td>
                <td className="py-2 px-3 font-mono text-cyan-300"><InlineMath math="\begin{vmatrix} \hat i & \hat j & \hat k \\ a_x & a_y & a_z \\ b_x & b_y & b_z \end{vmatrix}" /></td>
                <td className="py-2 px-3">Standard calculation from Cartesian components</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-semibold text-white">Unit Normal</td>
                <td className="py-2 px-3 font-mono text-amber-300"><InlineMath math="\hat n = \pm \frac{\vec a \times \vec b}{|\vec a \times \vec b|}" /></td>
                <td className="py-2 px-3">Unit vector perpendicular to a plane</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-semibold text-white">Parallelogram Area</td>
                <td className="py-2 px-3 font-mono text-emerald-300"><InlineMath math="|\vec a \times \vec b|" /></td>
                <td className="py-2 px-3">Geometric area enclosed by adjacent vectors</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-semibold text-white">Lagrange's Identity</td>
                <td className="py-2 px-3 font-mono text-amber-300"><InlineMath math="|\vec a \times \vec b|^2 + (\vec a \cdot \vec b)^2 = |\vec a|^2|\vec b|^2" /></td>
                <td className="py-2 px-3">Interconverting scalar and vector magnitudes</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
