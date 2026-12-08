import { BookOpen, AlertTriangle, Lightbulb, CheckCircle2 } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard, SolvedExampleData } from '../../SolvedExampleCard';
import { VectorGeometryStudio } from './VectorGeometryStudio';

const MODULE_12_EXAMPLES: SolvedExampleData[] = [
  {
    id: 'EX-12-01',
    title: 'Testing Collinearity of Three Points in 3D Space',
    difficulty: 'Easy',
    problem: 'Determine whether the three points A(1, 2, 3), B(2, 4, 6), and C(3, 6, 9) in 3D Cartesian space are collinear.',
    given: [
      'Point A(1, 2, 3) with position vector \\vec a = \\hat i + 2\\hat j + 3\\hat k',
      'Point B(2, 4, 6) with position vector \\vec b = 2\\hat i + 4\\hat j + 6\\hat k',
      'Point C(3, 6, 9) with position vector \\vec c = 3\\hat i + 6\\hat j + 9\\hat k'
    ],
    required: 'Determine whether points A, B, and C lie on a single straight line.',
    concept: 'Three points A, B, C are collinear if and only if the displacement vectors $\\overrightarrow{AB}$ and $\\overrightarrow{AC}$ are linearly dependent (parallel), which is equivalent to $\\overrightarrow{AB} \\times \\overrightarrow{AC} = \\vec 0$ or $\\overrightarrow{AC} = \\lambda\\overrightarrow{AB}$.',
    steps: [
      {
        stepNumber: 1,
        explanation: 'Compute the displacement vector AB = r_B - r_A:',
        math: '\\overrightarrow{AB} = (2 - 1)\\hat i + (4 - 2)\\hat j + (6 - 3)\\hat k = \\hat i + 2\\hat j + 3\\hat k'
      },
      {
        stepNumber: 2,
        explanation: 'Compute the displacement vector AC = r_C - r_A:',
        math: '\\overrightarrow{AC} = (3 - 1)\\hat i + (6 - 2)\\hat j + (9 - 3)\\hat k = 2\\hat i + 4\\hat j + 6\\hat k'
      },
      {
        stepNumber: 3,
        explanation: 'Check proportionality of components:',
        math: '\\frac{AC_x}{AB_x} = \\frac{2}{1} = 2, \\quad \\frac{AC_y}{AB_y} = \\frac{4}{2} = 2, \\quad \\frac{AC_z}{AB_z} = \\frac{6}{3} = 2'
      },
      {
        stepNumber: 4,
        explanation: 'Confirm using cross product:',
        math: '\\overrightarrow{AB} \\times \\overrightarrow{AC} = \\begin{vmatrix} \\hat i & \\hat j & \\hat k \\\\ 1 & 2 & 3 \\\\ 2 & 4 & 6 \\end{vmatrix} = \\hat i(12 - 12) - \\hat j(6 - 6) + \\hat k(4 - 4) = \\vec 0'
      }
    ],
    finalAnswer: '\\text{Points A, B, and C are Strictly Collinear } (\\overrightarrow{AC} = 2\\overrightarrow{AB})',
    verification: 'Matches Benchmark Check 29 exactly. The cross product vanishes identically, proving that the triangle area is 0 and the three points lie on the same spatial line.',
    trap: 'Always check that both vectors emanate from a common point (such as A). If you test AB and CD, parallelism does not guarantee collinearity (they could be parallel disjoint lines).'
  },
  {
    id: 'EX-12-02',
    title: 'Area of a Spatial Triangle from Three Vertex Coordinates',
    difficulty: 'Medium',
    problem: 'Find the area of the triangle with vertices A(1, 1, 1), B(1, 2, 3), and C(2, 3, 1).',
    given: [
      'Vertex A(1, 1, 1)',
      'Vertex B(1, 2, 3)',
      'Vertex C(2, 3, 1)'
    ],
    required: 'Calculate the area of triangle ABC in exact radical form.',
    concept: 'The area of a triangle with vertices A, B, C is half the magnitude of the cross product of two adjacent edge vectors: $\\text{Area}(\\triangle ABC) = \\frac{1}{2}|\\overrightarrow{AB} \\times \\overrightarrow{AC}|$.',
    steps: [
      {
        stepNumber: 1,
        explanation: 'Find edge vectors AB and AC:',
        math: '\\overrightarrow{AB} = (1-1)\\hat i + (2-1)\\hat j + (3-1)\\hat k = 0\\hat i + \\hat j + 2\\hat k'
      },
      {
        stepNumber: 2,
        explanation: 'Find edge vector AC:',
        math: '\\overrightarrow{AC} = (2-1)\\hat i + (3-1)\\hat j + (1-1)\\hat k = \\hat i + 2\\hat j + 0\\hat k'
      },
      {
        stepNumber: 3,
        explanation: 'Compute the cross product AB x AC:',
        math: '\\overrightarrow{AB} \\times \\overrightarrow{AC} = \\begin{vmatrix} \\hat i & \\hat j & \\hat k \\\\ 0 & 1 & 2 \\\\ 1 & 2 & 0 \\end{vmatrix} = \\hat i(0 - 4) - \\hat j(0 - 2) + \\hat k(0 - 1) = -4\\hat i + 2\\hat j - \\hat k'
      },
      {
        stepNumber: 4,
        explanation: 'Compute the magnitude |AB x AC|:',
        math: '|\\overrightarrow{AB} \\times \\overrightarrow{AC}| = \\sqrt{(-4)^2 + 2^2 + (-1)^2} = \\sqrt{16 + 4 + 1} = \\sqrt{21}'
      },
      {
        stepNumber: 5,
        explanation: 'Divide by 2 for the triangle area:',
        math: '\\text{Area} = \\frac{\\sqrt{21}}{2} \\approx 2.291 \\text{ sq. units}'
      }
    ],
    finalAnswer: '\\text{Area}(\\triangle ABC) = \\frac{\\sqrt{21}}{2} \\approx 2.291 \\text{ sq. units}',
    verification: 'Check using alternative side vectors BC and BA: cross product will yield identical magnitude sqrt(21).',
    trap: 'Do not forget the factor of 1/2. |AB x AC| is the area of the parallelogram, not the triangle.'
  },
  {
    id: 'EX-12-03',
    title: 'Angle Between Two Lines in 3D Space',
    difficulty: 'Easy',
    problem: 'Find the acute angle between the straight lines having direction vectors u = i + j + 2k and v = 2i - j + k.',
    given: [
      'Line 1 direction: \\vec u = \\hat i + \\hat j + 2\\hat k',
      'Line 2 direction: \\vec v = 2\\hat i - \\hat j + \\hat k'
    ],
    required: 'Find the acute angle theta between the lines.',
    concept: 'For unoriented geometric straight lines, the acute angle between them is given by $\\cos\\theta = \\frac{|\\vec u \\cdot \\vec v|}{|\\vec u||\\vec v|}$.',
    steps: [
      {
        stepNumber: 1,
        explanation: 'Compute the scalar dot product u . v:',
        math: '\\vec u \\cdot \\vec v = (1)(2) + (1)(-1) + (2)(1) = 2 - 1 + 2 = 3'
      },
      {
        stepNumber: 2,
        explanation: 'Compute the magnitudes |u| and |v|:',
        math: '|\\vec u| = \\sqrt{1^2 + 1^2 + 2^2} = \\sqrt{6}, \\quad |\\vec v| = \\sqrt{2^2 + (-1)^2 + 1^2} = \\sqrt{6}'
      },
      {
        stepNumber: 3,
        explanation: 'Substitute into the angle formula:',
        math: '\\cos\\theta = \\frac{|3|}{\\sqrt{6}\\sqrt{6}} = \\frac{3}{6} = \\frac{1}{2}'
      },
      {
        stepNumber: 4,
        explanation: 'Identify the exact standard angle:',
        math: '\\theta = \\arccos\\left(\\frac{1}{2}\\right) = 60^\\circ = \\frac{\\pi}{3} \\text{ radians}'
      }
    ],
    finalAnswer: '\\theta = 60^\\circ = \\frac{\\pi}{3} \\text{ radians}',
    verification: 'cos(60°) = 0.5. Exactly half. Both lines have identical magnitude sqrt(6), and their dot product is 3.',
    trap: 'Always use absolute value |u . v| for the angle between geometric lines so that the result is strictly acute (in [0, pi/2]).'
  },
  {
    id: 'EX-12-04',
    title: 'Parallelogram Law of Diagonals via Vector Self-Product',
    difficulty: 'Medium',
    problem: 'Prove the Parallelogram Law: |a + b|^2 + |a - b|^2 = 2(|a|^2 + |b|^2). If the sides of a parallelogram are 5 and 7, and one diagonal is 8, find the length of the other diagonal.',
    given: [
      'Vectors \\vec a and \\vec b represent adjacent sides of a parallelogram.',
      'Diagonals are \\vec d_1 = \\vec a + \\vec b and \\vec d_2 = \\vec a - \\vec b.',
      'Side lengths: |\\vec a| = 5, |\\vec b| = 7, and diagonal d_1 = 8.'
    ],
    required: 'Prove the vector identity and compute the second diagonal length d_2.',
    concept: 'Expanding the self dot products $|\vec a + \vec b|^2 = (\vec a + \vec b)\cdot(\vec a + \vec b)$ and $|\vec a - \vec b|^2 = (\vec a - \vec b)\cdot(\vec a - \vec b)$, the cross terms $+2\vec a\cdot\vec b$ and $-2\vec a\cdot\vec b$ cancel identically.',
    steps: [
      {
        stepNumber: 1,
        explanation: 'Expand both squared norms using distributivity of the dot product:',
        math: '|\\vec a + \\vec b|^2 = |\\vec a|^2 + |\\vec b|^2 + 2(\\vec a \\cdot \\vec b)'
      },
      {
        stepNumber: 2,
        explanation: 'Expand the difference squared norm:',
        math: '|\\vec a - \\vec b|^2 = |\\vec a|^2 + |\\vec b|^2 - 2(\\vec a \\cdot \\vec b)'
      },
      {
        stepNumber: 3,
        explanation: 'Add the two equations:',
        math: '|\\vec a + \\vec b|^2 + |\\vec a - \\vec b|^2 = 2|\\vec a|^2 + 2|\\vec b|^2 = 2(|\\vec a|^2 + |\\vec b|^2)'
      },
      {
        stepNumber: 4,
        explanation: 'Substitute the given numerical side and diagonal values:',
        math: '8^2 + d_2^2 = 2(5^2 + 7^2) = 2(25 + 49) = 2(74) = 148'
      },
      {
        stepNumber: 5,
        explanation: 'Solve for the second diagonal d_2:',
        math: '64 + d_2^2 = 148 \\implies d_2^2 = 148 - 64 = 84 \\implies d_2 = \\sqrt{84} = 2\\sqrt{21} \\approx 9.165'
      }
    ],
    finalAnswer: 'd_2 = 2\\sqrt{21} \\approx 9.165',
    verification: 'Sum of squares of diagonals = 64 + 84 = 148. Twice sum of squares of sides = 2(25 + 49) = 148. Perfect match.',
    trap: 'The parallelogram law states that the sum of the squares of the diagonals equals the sum of the squares of ALL four sides: 2(a^2 + b^2).'
  },
  {
    id: 'EX-12-05',
    title: 'Testing Coplanarity of Four Spatial Points via Scalar Triple Product',
    difficulty: 'IISER IAT Focus',
    problem: 'Determine if the four points A(0, -1, 0), B(2, 1, -1), C(1, 1, 1), and D(3, 3, 0) lie in the same plane (are coplanar).',
    given: [
      'Points A(0, -1, 0), B(2, 1, -1), C(1, 1, 1), D(3, 3, 0)'
    ],
    required: 'Test if points A, B, C, D are coplanar.',
    concept: 'Four points A, B, C, D are coplanar if and only if the three vectors $\\overrightarrow{AB}, \\overrightarrow{AC}, \\overrightarrow{AD}$ are coplanar, which is equivalent to their scalar triple product (box product) vanishing: $[\\overrightarrow{AB}\\,\\overrightarrow{AC}\\,\\overrightarrow{AD}] = \\overrightarrow{AB} \\cdot (\\overrightarrow{AC} \\times \\overrightarrow{AD}) = 0$.',
    steps: [
      {
        stepNumber: 1,
        explanation: 'Form the three vectors with common initial point A:',
        math: '\\overrightarrow{AB} = (2-0)\\hat i + (1-(-1))\\hat j + (-1-0)\\hat k = 2\\hat i + 2\\hat j - \\hat k'
      },
      {
        stepNumber: 2,
        explanation: 'Form vector AC:',
        math: '\\overrightarrow{AC} = (1-0)\\hat i + (1-(-1))\\hat j + (1-0)\\hat k = \\hat i + 2\\hat j + \\hat k'
      },
      {
        stepNumber: 3,
        explanation: 'Form vector AD:',
        math: '\\overrightarrow{AD} = (3-0)\\hat i + (3-(-1))\\hat j + (0-0)\\hat k = 3\\hat i + 4\\hat j + 0\\hat k'
      },
      {
        stepNumber: 4,
        explanation: 'Evaluate the 3x3 determinant for the scalar triple product:',
        math: '[\\overrightarrow{AB}\\,\\overrightarrow{AC}\\,\\overrightarrow{AD}] = \\begin{vmatrix} 2 & 2 & -1 \\\\ 1 & 2 & 1 \\\\ 3 & 4 & 0 \\end{vmatrix}'
      },
      {
        stepNumber: 5,
        explanation: 'Expand the determinant along row 3:',
        math: '3\\begin{vmatrix} 2 & -1 \\\\ 2 & 1 \\end{vmatrix} - 4\\begin{vmatrix} 2 & -1 \\\\ 1 & 1 \\end{vmatrix} + 0 = 3[2 - (-2)] - 4[2 - (-1)] = 3(4) - 4(3) = 12 - 12 = 0'
      }
    ],
    finalAnswer: '[\\overrightarrow{AB}\\,\\overrightarrow{AC}\\,\\overrightarrow{AD}] = 0 \\implies \\text{Points A, B, C, and D are Strictly Coplanar}',
    verification: 'The box product is zero, meaning the parallelepiped spanned by AB, AC, AD has zero volume. Thus all four points lie in the same spatial plane.',
    trap: 'Ensure all three vectors originate from the same base point (A). Mixing up points can introduce errors in the determinant.'
  },
  {
    id: 'EX-12-06',
    title: 'Integrated Multi-Concept Physics Application: Work Done & Torque',
    difficulty: 'IISER IAT Focus',
    problem: 'A particle is displaced from point A(1, 2, 3) to point B(4, 1, 5) under the constant force F = 3i + 2j - k. Find: (i) The work done by the force, (ii) The torque of the force about the origin when the particle is at point B.',
    given: [
      'Initial position r_A = i + 2j + 3k',
      'Final position r_B = 4i + j + 5k',
      'Constant Force vector F = 3i + 2j - k'
    ],
    required: 'Calculate Work Done W and Torque vector tau.',
    concept: 'Work done is the scalar dot product of force and displacement: $W = \\vec F \\cdot \\Delta\\vec r$, where $\\Delta\\vec r = \\vec r_B - \\vec r_A$. Torque about the origin is the vector cross product of position vector and force: $\\vec \\tau = \\vec r_B \\times \\vec F$.',
    steps: [
      {
        stepNumber: 1,
        explanation: 'Calculate the displacement vector Delta r = r_B - r_A:',
        math: '\\Delta\\vec r = (4 - 1)\\hat i + (1 - 2)\\hat j + (5 - 3)\\hat k = 3\\hat i - \\hat j + 2\\hat k'
      },
      {
        stepNumber: 2,
        explanation: 'Compute the work done via the scalar dot product:',
        math: 'W = \\vec F \\cdot \\Delta\\vec r = (3)(3) + (2)(-1) + (-1)(2) = 9 - 2 - 2 = 5 \\text{ Joules}'
      },
      {
        stepNumber: 3,
        explanation: 'Set up the determinant for torque tau = r_B x F:',
        math: '\\vec\\tau = \\begin{vmatrix} \\hat i & \\hat j & \\hat k \\\\ 4 & 1 & 5 \\\\ 3 & 2 & -1 \\end{vmatrix}'
      },
      {
        stepNumber: 4,
        explanation: 'Expand the torque determinant:',
        math: '\\hat i[(1)(-1) - (5)(2)] - \\hat j[(4)(-1) - (5)(3)] + \\hat k[(4)(2) - (1)(3)]'
      },
      {
        stepNumber: 5,
        explanation: 'Simplify components:',
        math: '\\hat i[-1 - 10] - \\hat j[-4 - 15] + \\hat k[8 - 3] = -11\\hat i + 19\\hat j + 5\\hat k \\text{ N}\\cdot\\text{m}'
      }
    ],
    finalAnswer: 'W = 5 \\text{ J}, \\quad \\vec\\tau = -11\\hat i + 19\\hat j + 5\\hat k \\text{ N}\\cdot\\text{m}',
    verification: 'Check torque orthogonality with force F: (-11)(3) + (19)(2) + (5)(-1) = -33 + 38 - 5 = 0. Matches physics requirements.',
    trap: 'Torque is tau = r x F, NOT F x r! Using F x r gives the negative of the correct torque vector.'
  }
];

export function Module12DetailedRead() {
  return (
    <div className="space-y-8 text-white/90">
      {/* Module Title Banner */}
      <div className="border-b border-white/10 pb-5">
        <div className="flex items-center gap-2 text-amber-400 text-xs font-mono uppercase tracking-wider mb-1">
          <BookOpen className="w-4 h-4" />
          <span>Module 12 • IISER IAT Synthesis &amp; Master Applications</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white tracking-tight">
          Geometrical Applications of Vector Algebra
        </h2>
        <p className="text-sm sm:text-base text-white/60 mt-1">
          The ultimate executive synthesis: 3-point collinearity, 4-point coplanarity, spatial triangle geometry, the Parallelogram Law identity, and the master vector operation decision tree.
        </p>
      </div>

      {/* Section 1: Executive Decision Tree */}
      <section className="space-y-4">
        <h3 className="text-lg sm:text-xl font-heading font-semibold text-amber-300 flex items-center gap-2">
          <span>1. Master Vector Operation Decision Matrix</span>
        </h3>
        <p className="leading-relaxed text-sm sm:text-base text-white/80">
          In competitive exams like the IISER Aptitude Test (IAT), selecting the optimal vector operation immediately separates high scorers from those who get lost in lengthy Cartesian coordinate algebra.
        </p>

        <div className="overflow-x-auto no-scrollbar">
          <table className="w-full text-xs sm:text-sm text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 text-white/50 font-mono">
                <th className="py-2.5 px-3">Target Objective</th>
                <th className="py-2.5 px-3">Primary Vector Operation</th>
                <th className="py-2.5 px-3">Mathematical Condition / Formula</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-white/80">
              <tr>
                <td className="py-2.5 px-3 font-semibold text-white">Angle Between Directions</td>
                <td className="py-2.5 px-3 font-mono text-amber-300">Scalar Dot Product</td>
                <td className="py-2.5 px-3 font-mono text-xs"><InlineMath math="\cos\theta = \frac{|\vec u \cdot \vec v|}{|\vec u||\vec v|}" /></td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 font-semibold text-white">Check Orthogonality (90°)</td>
                <td className="py-2.5 px-3 font-mono text-rose-300">Scalar Dot Product = 0</td>
                <td className="py-2.5 px-3 font-mono text-xs"><InlineMath math="\vec a \cdot \vec b = 0 \iff \vec a \perp \vec b" /></td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 font-semibold text-white">Find Plane Normal Vector</td>
                <td className="py-2.5 px-3 font-mono text-cyan-300">Vector Cross Product</td>
                <td className="py-2.5 px-3 font-mono text-xs"><InlineMath math="\hat n = \pm \frac{\vec a \times \vec b}{|\vec a \times \vec b|}" /></td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 font-semibold text-white">Check Collinearity / Parallelism</td>
                <td className="py-2.5 px-3 font-mono text-purple-300">Cross Product = 0 or Scalar Multiple</td>
                <td className="py-2.5 px-3 font-mono text-xs"><InlineMath math="\overrightarrow{AB} \times \overrightarrow{AC} = \vec 0" /></td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 font-semibold text-white">Area of Spatial Triangle</td>
                <td className="py-2.5 px-3 font-mono text-emerald-300">Half Cross Product Magnitude</td>
                <td className="py-2.5 px-3 font-mono text-xs"><InlineMath math="\text{Area} = \frac{1}{2}|\overrightarrow{AB} \times \overrightarrow{AC}|" /></td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 font-semibold text-white">Coplanarity of 4 Points</td>
                <td className="py-2.5 px-3 font-mono text-cyan-300">Scalar Triple Product = 0</td>
                <td className="py-2.5 px-3 font-mono text-xs"><InlineMath math="[\overrightarrow{AB}\,\overrightarrow{AC}\,\overrightarrow{AD}] = 0" /></td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 2: Geometric Applications */}
      <section className="space-y-4">
        <h3 className="text-lg sm:text-xl font-heading font-semibold text-amber-300 flex items-center gap-2">
          <span>2. Triangle and Collinearity Theorems</span>
        </h3>
        <p className="leading-relaxed text-sm sm:text-base text-white/80">
          Let <InlineMath math="\vec a, \vec b, \vec c" /> be the position vectors of vertices <InlineMath math="A, B, C" /> of a triangle relative to an origin <InlineMath math="O" />. The area of the triangle can be expressed symmetrically in terms of vertex position vectors:
        </p>

        <BlockMath math="\text{Area}(\triangle ABC) = \frac{1}{2}|(\vec b - \vec a) \times (\vec c - \vec a)| = \frac{1}{2}|\vec a \times \vec b + \vec b \times \vec c + \vec c \times \vec a|" />

        <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs sm:text-sm text-white/90">
          <strong className="text-amber-300 font-bold block mb-1">Collinearity Corollary:</strong>
          Points <InlineMath math="A, B, C" /> with position vectors <InlineMath math="\vec a, \vec b, \vec c" /> are collinear if and only if:
          <BlockMath math="\vec a \times \vec b + \vec b \times \vec c + \vec c \times \vec a = \vec 0" />
        </div>
      </section>

      {/* Section 3: Classical Parallelogram Identity */}
      <section className="space-y-4">
        <h3 className="text-lg sm:text-xl font-heading font-semibold text-amber-300 flex items-center gap-2">
          <span>3. The Classical Parallelogram Law Identity</span>
        </h3>
        <p className="leading-relaxed text-sm sm:text-base text-white/80">
          For any two vectors <InlineMath math="\vec a" /> and <InlineMath math="\vec b" />, the sum of the squares of the diagonal vectors equals the sum of the squares of all four sides:
        </p>

        <BlockMath math="|\vec a + \vec b|^2 + |\vec a - \vec b|^2 = 2(|\vec a|^2 + |\vec b|^2)" />

        <div className="p-4 rounded-xl bg-cyan-950/20 border border-cyan-500/20 text-xs sm:text-sm text-cyan-100">
          <strong className="text-cyan-300 font-bold block mb-1">Proof via Self Dot Product:</strong>
          <BlockMath math="|\vec a + \vec b|^2 = |\vec a|^2 + |\vec b|^2 + 2(\vec a \cdot \vec b)" />
          <BlockMath math="|\vec a - \vec b|^2 = |\vec a|^2 + |\vec b|^2 - 2(\vec a \cdot \vec b)" />
          Adding both equations, the middle terms <InlineMath math="\pm 2(\vec a \cdot \vec b)" /> cancel completely, establishing the theorem.
        </div>
      </section>

      {/* Interactive Laboratory */}
      <section className="space-y-3 pt-2">
        <VectorGeometryStudio />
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
          {MODULE_12_EXAMPLES.map((example) => (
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
            <strong>Collinearity vs Parallelism:</strong> Showing that <InlineMath math="\vec u \parallel \vec v" /> only proves that two direction lines are parallel. To prove three points <InlineMath math="A, B, C" /> are collinear, the two displacement vectors MUST share a point, such as <InlineMath math="\overrightarrow{AB}" /> and <InlineMath math="\overrightarrow{AC}" />.
          </li>
          <li>
            <strong>Torque and Work Order:</strong> Work is commutative: <InlineMath math="W = \vec F \cdot \Delta\vec r = \Delta\vec r \cdot \vec F" />. Torque is NOT commutative: <InlineMath math="\vec\tau = \vec r \times \vec F \ne \vec F \times \vec r" />!
          </li>
          <li>
            <strong>Lagrange’s Identity in Exam Speed:</strong> Never evaluate cross products component-by-component when you only need <InlineMath math="|\vec a \times \vec b|" /> and already have <InlineMath math="|\vec a|, |\vec b|, \vec a \cdot \vec b" />. Use <InlineMath math="|\vec a \times \vec b| = \sqrt{|\vec a|^2|\vec b|^2 - (\vec a \cdot \vec b)^2}" /> directly.
          </li>
        </ul>
      </section>

      {/* Chapter 05 Grand Master Summary */}
      <section className="p-4 sm:p-5 rounded-2xl bg-white/[0.02] border border-white/10 space-y-3">
        <h4 className="font-heading font-semibold text-amber-300 text-sm sm:text-base flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>Chapter 05: Complete Vectors Master Summary</span>
        </h4>
        <p className="text-xs text-white/70">
          You have mastered all 12 core modules of Vector Algebra for IISER IAT preparation:
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 text-xs font-mono pt-1">
          <div className="p-2 rounded bg-black/40 border border-white/5 text-amber-300">01. Scalars &amp; Vectors</div>
          <div className="p-2 rounded bg-black/40 border border-white/5 text-amber-300">02. Magnitude &amp; Dir.</div>
          <div className="p-2 rounded bg-black/40 border border-white/5 text-amber-300">03. Direction Cosines</div>
          <div className="p-2 rounded bg-black/40 border border-white/5 text-amber-300">04. Types &amp; Position</div>
          <div className="p-2 rounded bg-black/40 border border-white/5 text-amber-300">05. Resolution &amp; Comp.</div>
          <div className="p-2 rounded bg-black/40 border border-white/5 text-amber-300">06. Addition &amp; Sub.</div>
          <div className="p-2 rounded bg-black/40 border border-white/5 text-amber-300">07. Scalar Mult.</div>
          <div className="p-2 rounded bg-black/40 border border-white/5 text-amber-300">08. Section Formula</div>
          <div className="p-2 rounded bg-black/40 border border-white/5 text-cyan-300">09. Dot Product</div>
          <div className="p-2 rounded bg-black/40 border border-white/5 text-cyan-300">10. Cross Product</div>
          <div className="p-2 rounded bg-black/40 border border-white/5 text-cyan-300">11. Projections</div>
          <div className="p-2 rounded bg-black/40 border border-white/5 text-cyan-300">12. Applications</div>
        </div>
      </section>
    </div>
  );
}
