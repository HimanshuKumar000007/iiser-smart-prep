import { BookOpen, AlertTriangle, Lightbulb, CheckCircle2 } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard, SolvedExampleData } from '../../SolvedExampleCard';
import { VectorTypesExplorer } from './VectorTypesExplorer';

const MODULE_04_EXAMPLES: SolvedExampleData[] = [
  {
    id: 'EX-04-01',
    title: 'Testing Equality of Two Free Vectors',
    difficulty: 'Easy',
    problem: 'Find the values of real scalars x, y, and z so that the vectors a = (x + 2)i + 3j + (z - 1)k and b = 5i + (y - 4)j + 7k are strictly equal.',
    given: [
      '\\vec a = (x + 2)\\hat i + 3\\hat j + (z - 1)\\hat k',
      '\\vec b = 5\\hat i + (y - 4)\\hat j + 7\\hat k',
      'Equality condition: \\vec a = \\vec b'
    ],
    required: 'Solve for x, y, and z.',
    concept: 'Two vectors are equal if and only if their corresponding Cartesian components are individually equal: $a_x = b_x, a_y = b_y, a_z = b_z$.',
    steps: [
      {
        stepNumber: 1,
        explanation: 'Equate the x-components:',
        math: 'x + 2 = 5 \\implies x = 5 - 2 = 3'
      },
      {
        stepNumber: 2,
        explanation: 'Equate the y-components:',
        math: '3 = y - 4 \\implies y = 3 + 4 = 7'
      },
      {
        stepNumber: 3,
        explanation: 'Equate the z-components:',
        math: 'z - 1 = 7 \\implies z = 7 + 1 = 8'
      }
    ],
    finalAnswer: 'x = 3, \\quad y = 7, \\quad z = 8.',
    verification: 'Substituting these values gives $\\vec a = 5\\hat i + 3\\hat j + 7\\hat k$ and $\\vec b = 5\\hat i + 3\\hat j + 7\\hat k$. Both vectors are identical.',
    trap: 'Do not just equate magnitudes! Equal magnitudes $|\\vec a| = |\\vec b|$ does NOT imply $\\vec a = \\vec b$ because vectors pointing in different directions can have equal lengths.'
  },
  {
    id: 'EX-04-02',
    title: 'Collinearity and Parallelism of Nonzero Vectors',
    difficulty: 'Easy',
    problem: 'Determine whether the vectors a = 2i - 4j + 6k and b = -3i + 6j - 9k are collinear (parallel). If so, determine the scalar multiplier lambda such that b = lambda * a.',
    given: [
      '\\vec a = 2\\hat i - 4\\hat j + 6\\hat k',
      '\\vec b = -3\\hat i + 6\\hat j - 9\\hat k'
    ],
    required: 'Check collinearity and find scalar lambda.',
    concept: 'Two nonzero vectors are collinear (parallel) if and only if their corresponding components are in constant proportion: $b_x/a_x = b_y/a_y = b_z/a_z = \\lambda$.',
    steps: [
      {
        stepNumber: 1,
        explanation: 'Compute the ratio of x-components:',
        math: '\\lambda_x = \\frac{b_x}{a_x} = \\frac{-3}{2} = -1.5'
      },
      {
        stepNumber: 2,
        explanation: 'Compute the ratio of y-components:',
        math: '\\lambda_y = \\frac{b_y}{a_y} = \\frac{6}{-4} = -\\frac{3}{2} = -1.5'
      },
      {
        stepNumber: 3,
        explanation: 'Compute the ratio of z-components:',
        math: '\\lambda_z = \\frac{b_z}{a_z} = \\frac{-9}{6} = -\\frac{3}{2} = -1.5'
      },
      {
        stepNumber: 4,
        explanation: 'Since all three ratios are identically equal to -3/2, the vectors are collinear with opposite directions (antiparallel):',
        math: '\\vec b = -\\frac{3}{2}\\vec a'
      }
    ],
    finalAnswer: 'Yes, the vectors are collinear (antiparallel) with scalar factor \\lambda = -3/2.',
    verification: '$(-3/2)(2\\hat i - 4\\hat j + 6\\hat k) = -3\\hat i + 6\\hat j - 9\\hat k = \\vec b$. Exact match.',
    trap: 'Collinear vectors do NOT need to lie on the same line in space! Because vectors are free vectors, any two vectors that have parallel lines of action are collinear.'
  },
  {
    id: 'EX-04-03',
    title: 'Displacement Vector Between Two 3D Points and Distance',
    difficulty: 'Medium',
    problem: 'Let A(1, 2, 3) and B(4, 6, 3) be two points in three-dimensional space. Find: (i) The position vectors of points A and B, (ii) The displacement vector AB, (iii) The Euclidean distance between A and B.',
    given: [
      'Point A(1, 2, 3)',
      'Point B(4, 6, 3)'
    ],
    required: 'Find rA, rB, vector AB, and scalar length AB.',
    concept: 'The position vector of a point $P(x, y, z)$ relative to origin $O(0, 0, 0)$ is $\\vec r_P = x\\hat i + y\\hat j + z\\hat k$. The displacement vector is $\\overrightarrow{AB} = \\vec r_B - \\vec r_A$. Distance is $|\\overrightarrow{AB}|$.',
    steps: [
      {
        stepNumber: 1,
        explanation: 'Write position vectors of A and B relative to origin O:',
        math: '\\vec r_A = 1\\hat i + 2\\hat j + 3\\hat k, \\quad \\vec r_B = 4\\hat i + 6\\hat j + 3\\hat k'
      },
      {
        stepNumber: 2,
        explanation: 'Compute the displacement vector AB = rB - rA:',
        math: '\\overrightarrow{AB} = (4 - 1)\\hat i + (6 - 2)\\hat j + (3 - 3)\\hat k = 3\\hat i + 4\\hat j + 0\\hat k = 3\\hat i + 4\\hat j'
      },
      {
        stepNumber: 3,
        explanation: 'Calculate the Euclidean distance by finding the magnitude of vector AB:',
        math: 'AB = |\\overrightarrow{AB}| = \\sqrt{3^2 + 4^2 + 0^2} = \\sqrt{9 + 16} = \\sqrt{25} = 5'
      }
    ],
    finalAnswer: '\\vec r_A = \\hat i + 2\\hat j + 3\\hat k, \\; \\vec r_B = 4\\hat i + 6\\hat j + 3\\hat k, \\; \\overrightarrow{AB} = 3\\hat i + 4\\hat j, \\; AB = 5 \\text{ units}.',
    verification: 'Using the 3D distance formula: $\\sqrt{(4-1)^2 + (6-2)^2 + (3-3)^2} = \\sqrt{9 + 16 + 0} = 5$. Matches Benchmark Check 07 exactly.',
    trap: 'Always subtract initial point coordinates from terminal coordinates: $\\overrightarrow{AB} = \\vec r_B - \\vec r_A$, NOT $\\vec r_A - \\vec r_B$.'
  },
  {
    id: 'EX-04-04',
    title: 'Determining Collinearity of Three Spatial Points',
    difficulty: 'Medium',
    problem: 'Show that the three points P(1, -2, 3), Q(2, 3, -4), and R(0, -7, 10) are collinear using vector methods.',
    given: [
      'Points P(1, -2, 3), Q(2, 3, -4), R(0, -7, 10)'
    ],
    required: 'Prove that points P, Q, and R lie on a single straight line.',
    concept: 'Three distinct points P, Q, R are collinear if and only if displacement vectors $\\overrightarrow{PQ}$ and $\\overrightarrow{PR}$ are scalar multiples of each other: $\\overrightarrow{PR} = \\lambda \\overrightarrow{PQ}$.',
    steps: [
      {
        stepNumber: 1,
        explanation: 'Compute vector PQ = rQ - rP:',
        math: '\\overrightarrow{PQ} = (2 - 1)\\hat i + (3 - (-2))\\hat j + (-4 - 3)\\hat k = 1\\hat i + 5\\hat j - 7\\hat k'
      },
      {
        stepNumber: 2,
        explanation: 'Compute vector PR = rR - rP:',
        math: '\\overrightarrow{PR} = (0 - 1)\\hat i + (-7 - (-2))\\hat j + (10 - 3)\\hat k = -1\\hat i - 5\\hat j + 7\\hat k'
      },
      {
        stepNumber: 3,
        explanation: 'Compare the components of PR and PQ:',
        math: '\\overrightarrow{PR} = -(\\hat i + 5\\hat j - 7\\hat k) = -1 \\cdot \\overrightarrow{PQ}'
      },
      {
        stepNumber: 4,
        explanation: 'Since vectors PQ and PR are parallel and share the common initial point P, points P, Q, and R must lie on a single geometric line. In fact, P lies midway between Q and R.'
      }
    ],
    finalAnswer: '\\overrightarrow{PR} = -\\overrightarrow{PQ} \\implies \\text{Points P, Q, and R are collinear, with P as the midpoint of QR.}',
    verification: 'Check QR: $\\overrightarrow{QR} = (0-2)\\hat i + (-7-3)\\hat j + (10-(-4))\\hat k = -2\\hat i - 10\\hat j + 14\\hat k = 2\\overrightarrow{PR}$. Consistent.',
    trap: 'Two vectors being parallel only guarantees parallel directions. To conclude that three POINTS are collinear, the parallel vectors MUST share at least one common vertex (here, point P).'
  },
  {
    id: 'EX-04-05',
    title: 'Position Vector of Fourth Vertex of a Parallelogram',
    difficulty: 'Hard',
    problem: 'Three consecutive vertices of a parallelogram ABCD have position vectors a = i + j + k, b = 2i + 5j, and c = 3i + 2j - 3k. Find the position vector of the fourth vertex D.',
    given: [
      'Consecutive vertices of parallelogram ABCD:',
      '\\vec a = \\hat i + \\hat j + \\hat k',
      '\\vec b = 2\\hat i + 5\\hat j',
      '\\vec c = 3\\hat i + 2\\hat j - 3\\hat k'
    ],
    required: 'Find position vector d of vertex D.',
    concept: 'In a parallelogram ABCD, opposite sides are equal and parallel as directed vectors: $\\overrightarrow{AB} = \\overrightarrow{DC} \\iff \\vec b - \\vec a = \\vec c - \\vec d$. Equivalently, the diagonals AC and BD bisect each other at a common midpoint.',
    steps: [
      {
        stepNumber: 1,
        explanation: 'Use the vector equality of opposite sides AB and DC:',
        math: '\\overrightarrow{AB} = \\overrightarrow{DC} \\implies \\vec b - \\vec a = \\vec c - \\vec d'
      },
      {
        stepNumber: 2,
        explanation: 'Rearrange to isolate the unknown position vector d:',
        math: '\\vec d = \\vec a - \\vec b + \\vec c'
      },
      {
        stepNumber: 3,
        explanation: 'Substitute the given position vectors into the equation:',
        math: '\\vec d = (\\hat i + \\hat j + \\hat k) - (2\\hat i + 5\\hat j + 0\\hat k) + (3\\hat i + 2\\hat j - 3\\hat k)'
      },
      {
        stepNumber: 4,
        explanation: 'Group and simplify components along each axis:',
        math: 'd_x = 1 - 2 + 3 = 2, \\quad d_y = 1 - 5 + 2 = -2, \\quad d_z = 1 - 0 - 3 = -2'
      },
      {
        stepNumber: 5,
        explanation: 'Write out the complete vector d:',
        math: '\\vec d = 2\\hat i - 2\\hat j - 2\\hat k'
      }
    ],
    finalAnswer: '\\vec d = 2\\hat i - 2\\hat j - 2\\hat k',
    verification: 'Check midpoints of diagonals: Midpoint of AC = $(\\vec a + \\vec c)/2 = (4\\hat i + 3\\hat j - 2\\hat k)/2 = 2\\hat i + 1.5\\hat j - \\hat k$. Midpoint of BD = $(\\vec b + \\vec d)/2 = (4\\hat i + 3\\hat j - 2\\hat k)/2$. Both midpoints coincide, confirming ABCD is a valid parallelogram.',
    trap: 'Pay close attention to vertex ordering! A parallelogram named ABCD has sides AB, BC, CD, DA. Thus $\\overrightarrow{AB} = \\overrightarrow{DC}$ (NOT $\\overrightarrow{CD}$). Writing $\\overrightarrow{AB} = \\overrightarrow{CD}$ produces a self-intersecting bow-tie polygon.'
  }
];

export function Module04DetailedRead() {
  return (
    <article className="space-y-8 text-white/80 leading-relaxed font-sans">
      {/* Section 01: Types of Vectors */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">01</span>
          <h3>Classification and Types of Vectors</h3>
        </div>
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          Vector algebra recognizes several distinct classes of vectors based on their magnitude, direction, initial point, and spatial relationships:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-white/5 space-y-1">
            <span className="text-amber-300 font-mono font-bold block">1. Zero Vector (Null Vector)</span>
            <p className="text-white/70">
              A vector whose initial and terminal points coincide. Denoted by <InlineMath math="\vec 0" />. Its magnitude is zero (<InlineMath math="|\vec 0| = 0" />), and its direction is <strong className="text-rose-300">indeterminate / undefined</strong>.
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-white/5 space-y-1">
            <span className="text-cyan-300 font-mono font-bold block">2. Unit Vector</span>
            <p className="text-white/70">
              A vector whose magnitude is exactly unity (<InlineMath math="|\hat a| = 1" />). Used to specify purely directional information without altering scale.
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-white/5 space-y-1">
            <span className="text-emerald-300 font-mono font-bold block">3. Equal Vectors</span>
            <p className="text-white/70">
              Two vectors <InlineMath math="\vec a" /> and <InlineMath math="\vec b" /> are equal (<InlineMath math="\vec a = \vec b" />) if and only if they have the same magnitude and the same direction, regardless of their initial points.
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-white/5 space-y-1">
            <span className="text-purple-300 font-mono font-bold block">4. Collinear / Parallel Vectors</span>
            <p className="text-white/70">
              Two nonzero vectors are collinear if their lines of action are parallel. Mathematically, <InlineMath math="\vec b = \lambda \vec a" /> for some non-zero scalar <InlineMath math="\lambda" />.
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-white/5 space-y-1">
            <span className="text-rose-300 font-mono font-bold block">5. Coinitial Vectors</span>
            <p className="text-white/70">
              Vectors that originate from the <strong className="text-white">same common initial point</strong>. Coinitial vectors are essential for measuring angles and defining dot and cross products.
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-white/5 space-y-1">
            <span className="text-blue-300 font-mono font-bold block">6. Coplanar Vectors</span>
            <p className="text-white/70">
              Vectors whose lines of action lie in or can be translated into a common geometric plane. <strong className="text-amber-300">Any two free vectors are always coplanar</strong>.
            </p>
          </div>
        </div>
      </section>

      {/* Section 02: Position Vectors */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">02</span>
          <h3>Position Vectors Relative to an Origin</h3>
        </div>
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          Consider a fixed point <InlineMath math="O(0, 0, 0)" /> chosen as the coordinate origin. For any point <InlineMath math="P(x, y, z)" /> in space, the directed line segment originating at <InlineMath math="O" /> and terminating at <InlineMath math="P" /> is called the <strong className="text-white">position vector</strong> of <InlineMath math="P" />:
        </p>
        <BlockMath math="\boxed{\vec r_P = \overrightarrow{OP} = x\hat i + y\hat j + z\hat k}" />
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          The length of the position vector equals the distance of <InlineMath math="P" /> from the origin:
        </p>
        <BlockMath math="|\overrightarrow{OP}| = \sqrt{x^2 + y^2 + z^2}" />
      </section>

      {/* Section 03: Vector Joining Two Points */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">03</span>
          <h3>Vector Joining Two Arbitrary Points in Space</h3>
        </div>
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          Let <InlineMath math="A(x_1, y_1, z_1)" /> and <InlineMath math="B(x_2, y_2, z_2)" /> be two distinct points in space with position vectors <InlineMath math="\vec r_A = \overrightarrow{OA}" /> and <InlineMath math="\vec r_B = \overrightarrow{OB}" />. By the triangle law of vector addition applied to <InlineMath math="\triangle OAB" />:
        </p>
        <BlockMath math="\overrightarrow{OA} + \overrightarrow{AB} = \overrightarrow{OB} \implies \overrightarrow{AB} = \overrightarrow{OB} - \overrightarrow{OA} = \vec r_B - \vec r_A" />
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          Substituting the Cartesian components yields the fundamental displacement formula:
        </p>
        <div className="p-4 rounded-xl bg-[#090D22] border border-white/5 space-y-2 text-xs sm:text-sm text-center">
          <BlockMath math="\boxed{\overrightarrow{AB} = (x_2 - x_1)\hat i + (y_2 - y_1)\hat j + (z_2 - z_1)\hat k}" />
          <p className="text-white/70">
            The Euclidean distance between <InlineMath math="A" /> and <InlineMath math="B" /> is simply the magnitude of this displacement vector:
          </p>
          <BlockMath math="AB = |\overrightarrow{AB}| = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}" />
        </div>
      </section>

      {/* Section 04: Interactive Laboratory */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">04</span>
          <h3>Interactive Laboratory: Vector Types &amp; Position Vector Studio</h3>
        </div>
        <VectorTypesExplorer />
      </section>

      {/* Section 05: Fully Solved Teaching Examples */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">05</span>
          <h3>Fully Solved Teaching Examples (IISER IAT Focus)</h3>
        </div>
        <div className="space-y-4">
          {MODULE_04_EXAMPLES.map((ex) => (
            <SolvedExampleCard key={ex.id} example={ex} />
          ))}
        </div>
      </section>

      {/* Section 06: Common Conceptual Traps */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">06</span>
          <h3>Common Conceptual Traps &amp; Exam Pitfalls</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 space-y-1.5">
            <h4 className="font-bold text-rose-300 font-mono">Trap 1: Position Vector Changes with Origin</h4>
            <p className="text-white/70 leading-relaxed">
              Unlike a free displacement vector <InlineMath math="\overrightarrow{AB}" />, a <strong className="text-white">position vector</strong> <InlineMath math="\vec r_P = \overrightarrow{OP}" /> is tied to the choice of reference origin <InlineMath math="O" />. If the origin shifts, all position vectors change while relative displacement vectors remain invariant.
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 space-y-1.5">
            <h4 className="font-bold text-rose-300 font-mono">Trap 2: Collinear Vectors vs Collinear Points</h4>
            <p className="text-white/70 leading-relaxed">
              Vectors <InlineMath math="\vec a" /> and <InlineMath math="\vec b" /> being collinear means they are parallel (<InlineMath math="\vec b = \lambda \vec a" />). To prove that <strong className="text-amber-300">points</strong> <InlineMath math="A, B, C" /> are collinear, the two parallel vectors must share a point (e.g. <InlineMath math="\overrightarrow{AB} = \lambda \overrightarrow{AC}" />).
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 space-y-1.5">
            <h4 className="font-bold text-rose-300 font-mono">Trap 3: Any Two Vectors are Coplanar</h4>
            <p className="text-white/70 leading-relaxed">
              Students often think two vectors in space might not be coplanar. But because free vectors can be translated to a common origin without changing, <strong className="text-white">any two non-zero vectors ALWAYS define a unique plane</strong> (or a line if collinear). Coplanarity becomes non-trivial only for THREE or more vectors.
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 space-y-1.5">
            <h4 className="font-bold text-rose-300 font-mono">Trap 4: Subtracting in Reversed Order</h4>
            <p className="text-white/70 leading-relaxed">
              Writing <InlineMath math="\overrightarrow{AB} = \vec a - \vec b" /> is one of the most common student mistakes. Remember: <strong className="text-white">Displacement is ALWAYS (Terminal Point) minus (Initial Point)</strong>: <InlineMath math="\overrightarrow{AB} = \vec b - \vec a" />.
            </p>
          </div>
        </div>
      </section>

      {/* Section 07: Module Summary */}
      <section className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-amber-500/10 via-[#090D22] to-cyan-500/10 border border-white/10 space-y-3">
        <div className="flex items-center gap-2 text-amber-400 font-bold text-xs sm:text-sm font-heading">
          <Lightbulb className="w-4 h-4 text-amber-400" />
          <h4>Module 04 Summary &amp; Essential Formulas</h4>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] font-mono text-center">
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-white/40 block">Zero Vector</span>
            <span className="text-amber-300 font-bold"><InlineMath math="|\vec 0| = 0" />, Dir Undefined</span>
          </div>
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-white/40 block">Collinear Vectors</span>
            <span className="text-cyan-300 font-bold"><InlineMath math="\vec b = \lambda \vec a" /></span>
          </div>
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-white/40 block">Position Vector</span>
            <span className="text-emerald-300 font-bold"><InlineMath math="\overrightarrow{OP} = x\hat i + y\hat j + z\hat k" /></span>
          </div>
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-white/40 block">Vector Between Points</span>
            <span className="text-purple-300 font-bold"><InlineMath math="\overrightarrow{AB} = \vec r_B - \vec r_A" /></span>
          </div>
        </div>
      </section>
    </article>
  );
}
