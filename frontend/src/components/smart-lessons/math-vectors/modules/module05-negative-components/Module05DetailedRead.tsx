import { BookOpen, AlertTriangle, Lightbulb, CheckCircle2 } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard, SolvedExampleData } from '../../SolvedExampleCard';
import { VectorResolutionStudio } from './VectorResolutionStudio';

const MODULE_05_EXAMPLES: SolvedExampleData[] = [
  {
    id: 'EX-05-01',
    title: 'Resolving a 2D Vector with Known Magnitude and Angle',
    difficulty: 'Easy',
    problem: 'A force vector of magnitude 10 N is inclined at an angle of 30° to the positive x-axis. Find its horizontal and vertical rectangular components. Also write down its negative vector.',
    given: [
      'Magnitude A = 10 N',
      'Inclination angle \\theta = 30^\\circ to positive x-axis'
    ],
    required: 'Calculate rectangular components a_x, a_y and write -a.',
    concept: 'A vector of magnitude A making angle theta with the positive x-axis has rectangular components $a_x = A\\cos\\theta$ and $a_y = A\\sin\\theta$. Its negative vector is $-\\vec a = -a_x\\hat i - a_y\\hat j$.',
    steps: [
      {
        stepNumber: 1,
        explanation: 'Compute the horizontal component a_x:',
        math: 'a_x = A\\cos 30^\\circ = 10 \\cdot \\frac{\\sqrt{3}}{2} = 5\\sqrt{3} \\approx 8.66 \\text{ N}'
      },
      {
        stepNumber: 2,
        explanation: 'Compute the vertical component a_y:',
        math: 'a_y = A\\sin 30^\\circ = 10 \\cdot \\frac{1}{2} = 5 \\text{ N}'
      },
      {
        stepNumber: 3,
        explanation: 'Express the resolved vector in Cartesian form:',
        math: '\\vec a = a_x\\hat i + a_y\\hat j = 5\\sqrt{3}\\hat i + 5\\hat j'
      },
      {
        stepNumber: 4,
        explanation: 'Construct the negative vector by inverting the signs of both components:',
        math: '-\\vec a = -5\\sqrt{3}\\hat i - 5\\hat j'
      }
    ],
    finalAnswer: 'a_x = 5\\sqrt{3} \\text{ N}, \\; a_y = 5 \\text{ N}. \\quad \\vec a = 5\\sqrt{3}\\hat i + 5\\hat j, \\; -\\vec a = -5\\sqrt{3}\\hat i - 5\\hat j.',
    verification: 'Check magnitude: $\\sqrt{(5\\sqrt{3})^2 + 5^2} = \\sqrt{75 + 25} = \\sqrt{100} = 10$. Matches Benchmark Check 09 exactly.',
    trap: 'Check which axis the angle is measured from! If the angle was 30° to the VERTICAL y-axis, the components would swap: $a_x = 10\\sin 30^\\circ = 5$ and $a_y = 10\\cos 30^\\circ = 5\\sqrt{3}$.'
  },
  {
    id: 'EX-05-02',
    title: 'Resolving a Vector in the Second Quadrant',
    difficulty: 'Easy',
    problem: 'A displacement vector d of magnitude 20 m makes an angle of 120° with the positive x-axis. Find its scalar and vector components along the coordinate axes.',
    given: [
      'Magnitude d = 20 m',
      'Direction angle \\theta = 120^\\circ'
    ],
    required: 'Find scalar components d_x, d_y and vector components d_x*i, d_y*j.',
    concept: 'For any orientation angle theta in $[0, 2\\pi)$, the components are given directly by $d_x = d\\cos\\theta$ and $d_y = d\\sin\\theta$. Signs are handled automatically by cosine and sine.',
    steps: [
      {
        stepNumber: 1,
        explanation: 'Evaluate the horizontal scalar component d_x:',
        math: 'd_x = 20\\cos 120^\\circ = 20\\left(-\\frac{1}{2}\\right) = -10 \\text{ m}'
      },
      {
        stepNumber: 2,
        explanation: 'Evaluate the vertical scalar component d_y:',
        math: 'd_y = 20\\sin 120^\\circ = 20\\left(\\frac{\\sqrt{3}}{2}\\right) = 10\\sqrt{3} \\approx 17.32 \\text{ m}'
      },
      {
        stepNumber: 3,
        explanation: 'Distinguish scalar components from vector components:',
        math: '\\text{Scalar components: } d_x = -10, \\; d_y = 10\\sqrt{3}'
      },
      {
        stepNumber: 4,
        explanation: 'Form the vector components by attaching unit vectors:',
        math: '\\text{Vector components: } -10\\hat i \\text{ and } 10\\sqrt{3}\\hat j'
      }
    ],
    finalAnswer: '\\text{Scalar: } (-10, 10\\sqrt{3}). \\quad \\text{Vector components: } -10\\hat i \\text{ and } 10\\sqrt{3}\\hat j. \\quad \\vec d = -10\\hat i + 10\\sqrt{3}\\hat j.',
    verification: 'Magnitude: $\\sqrt{(-10)^2 + (10\\sqrt{3})^2} = \\sqrt{100 + 300} = \\sqrt{400} = 20$ m. Direction: $\\arctan(10\\sqrt{3}/(-10)) = 180^\\circ - 60^\\circ = 120^\\circ$. Consistent.',
    trap: 'Scalar components can be negative ($d_x = -10$). Do not drop the negative sign when reporting scalar components!'
  },
  {
    id: 'EX-05-03',
    title: 'Negative of a Three-Dimensional Vector and Additive Inverse',
    difficulty: 'Medium',
    problem: 'Given the spatial vector a = 2i - 3j + k: (i) Find its negative vector -a, (ii) Verify that a + (-a) = 0, (iii) Find the magnitude of both a and -a.',
    given: [
      'Vector \\vec a = 2\\hat i - 3\\hat j + \\hat k'
    ],
    required: 'Construct -a, verify the additive inverse property, and compare magnitudes.',
    concept: 'The negative of $\\vec a = a_x\\hat i + a_y\\hat j + a_z\\hat k$ is $-\\vec a = (-a_x)\\hat i + (-a_y)\\hat j + (-a_z)\\hat k$. It has identical magnitude and opposite direction.',
    steps: [
      {
        stepNumber: 1,
        explanation: 'Negate every individual Cartesian component:',
        math: '-\\vec a = -(2\\hat i - 3\\hat j + \\hat k) = -2\\hat i + 3\\hat j - \\hat k'
      },
      {
        stepNumber: 2,
        explanation: 'Verify the additive inverse property by summing a and -a:',
        math: '\\vec a + (-\\vec a) = (2 - 2)\\hat i + (-3 + 3)\\hat j + (1 - 1)\\hat k = 0\\hat i + 0\\hat j + 0\\hat k = \\vec 0'
      },
      {
        stepNumber: 3,
        explanation: 'Compute magnitude of original vector a:',
        math: '|\\vec a| = \\sqrt{2^2 + (-3)^2 + 1^2} = \\sqrt{4 + 9 + 1} = \\sqrt{14}'
      },
      {
        stepNumber: 4,
        explanation: 'Compute magnitude of negative vector -a:',
        math: '|-\\vec a| = \\sqrt{(-2)^2 + 3^2 + (-1)^2} = \\sqrt{4 + 9 + 1} = \\sqrt{14}'
      }
    ],
    finalAnswer: '-\\vec a = -2\\hat i + 3\\hat j - \\hat k. \\quad |\\vec a| = |-\\vec a| = \\sqrt{14}. \\quad \\vec a + (-\\vec a) = \\vec 0.',
    verification: 'Matches Benchmark Check 08 exactly. Both vectors have length $\\sqrt{14}$ and point in diametrically opposite spatial directions.',
    trap: 'Never think that $|-\\vec a| = -|\\vec a|$. Magnitude is ALWAYS non-negative: $|-\\vec a| = |\\vec a| = +\\sqrt{14}$.'
  },
  {
    id: 'EX-05-04',
    title: 'Vector Reconstruction from Components and Direction Cosines',
    difficulty: 'Medium',
    problem: 'A vector v in three-dimensional space has magnitude 12. Its scalar component along the x-axis is 6 and its scalar component along the y-axis is -6. If its z-component is positive, find: (i) The z-component, (ii) The complete vector in component form, (iii) Its direction cosines.',
    given: [
      'Magnitude |\\vec v| = 12',
      'Components: v_x = 6, v_y = -6, v_z > 0'
    ],
    required: 'Determine v_z, vector v, and direction cosines l, m, n.',
    concept: 'Apply the 3D magnitude relation $|\\vec v|^2 = v_x^2 + v_y^2 + v_z^2 = 144$ and isolate $v_z$. Then direction cosines are $l = v_x/|\\vec v|, m = v_y/|\\vec v|, n = v_z/|\\vec v|$.',
    steps: [
      {
        stepNumber: 1,
        explanation: 'Set up the squared magnitude equation:',
        math: '6^2 + (-6)^2 + v_z^2 = 12^2 \\implies 36 + 36 + v_z^2 = 144'
      },
      {
        stepNumber: 2,
        explanation: 'Solve for v_z given the condition v_z > 0:',
        math: '72 + v_z^2 = 144 \\implies v_z^2 = 72 \\implies v_z = +\\sqrt{72} = 6\\sqrt{2}'
      },
      {
        stepNumber: 3,
        explanation: 'Construct the vector in Cartesian component form:',
        math: '\\vec v = 6\\hat i - 6\\hat j + 6\\sqrt{2}\\hat k'
      },
      {
        stepNumber: 4,
        explanation: 'Calculate the direction cosines by dividing each component by magnitude 12:',
        math: 'l = \\frac{6}{12} = \\frac{1}{2}, \\quad m = \\frac{-6}{12} = -\\frac{1}{2}, \\quad n = \\frac{6\\sqrt{2}}{12} = \\frac{\\sqrt{2}}{2} = \\frac{1}{\\sqrt{2}}'
      }
    ],
    finalAnswer: 'v_z = 6\\sqrt{2}. \\quad \\vec v = 6\\hat i - 6\\hat j + 6\\sqrt{2}\\hat k. \\quad (l, m, n) = (1/2, -1/2, 1/\\sqrt{2}).',
    verification: 'Check $l^2 + m^2 + n^2 = (1/4) + (1/4) + (2/4) = 4/4 = 1$. Reconstructed length: $\\sqrt{36 + 36 + 72} = \\sqrt{144} = 12$.',
    trap: 'Do not forget the negative sign on $m = -1/2$. The direction cosine for the y-axis reflects the negative scalar component $v_y = -6$.'
  }
];

export function Module05DetailedRead() {
  return (
    <article className="space-y-8 text-white/80 leading-relaxed font-sans">
      {/* Section 01: Negative of a Vector */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">01</span>
          <h3>Negative of a Vector — Additive Inverse &amp; Geometric Inversion</h3>
        </div>
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          The <strong className="text-white">negative of a vector</strong> <InlineMath math="\vec a" />, denoted by <InlineMath math="-\vec a" />, is defined as a vector that possesses the <strong className="text-white">exact same magnitude</strong> as <InlineMath math="\vec a" /> but points in the <strong className="text-rose-400">diametrically opposite direction</strong>.
        </p>
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          If <InlineMath math="\vec a = \overrightarrow{AB}" />, then its negative is the vector obtained by reversing the initial and terminal points:
        </p>
        <BlockMath math="-\vec a = -\overrightarrow{AB} = \overrightarrow{BA}" />
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          In Cartesian coordinates, negating a vector flips the algebraic signs of all its components:
        </p>
        <div className="p-4 rounded-xl bg-[#090D22] border border-white/5 space-y-2 text-xs sm:text-sm text-center font-mono">
          <BlockMath math="\boxed{-\vec a = -a_x\hat i - a_y\hat j - a_z\hat k}" />
          <p className="text-amber-300 font-bold">
            Additive Inverse Identity: <InlineMath math="\vec a + (-\vec a) = \vec 0" />
          </p>
        </div>
      </section>

      {/* Section 02: Resolving a Vector in Two Dimensions */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">02</span>
          <h3>Resolving a Vector into Rectangular Components in 2D</h3>
        </div>
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          Resolution is the inverse of vector addition: breaking a single vector into two or more mutually perpendicular vectors whose vector sum equals the original vector.
        </p>
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          If a vector <InlineMath math="\vec a" /> of magnitude <InlineMath math="A = |\vec a|" /> makes an angle <InlineMath math="\theta" /> with the positive x-axis, its rectangular projections onto the coordinate axes are:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono text-center">
          <div className="p-3.5 rounded-xl bg-cyan-950/20 border border-cyan-500/20">
            <span className="text-cyan-300 font-bold block">Horizontal Component (x-axis)</span>
            <InlineMath math="\boxed{a_x = A\cos\theta}" />
          </div>
          <div className="p-3.5 rounded-xl bg-emerald-950/20 border border-emerald-500/20">
            <span className="text-emerald-300 font-bold block">Vertical Component (y-axis)</span>
            <InlineMath math="\boxed{a_y = A\sin\theta}" />
          </div>
        </div>
      </section>

      {/* Section 03: Scalar Components vs Vector Components */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">03</span>
          <h3>Critical Distinction: Scalar Components vs Vector Components</h3>
        </div>
        <div className="p-4 rounded-xl bg-[#090D22] border border-white/5 space-y-3 text-xs sm:text-sm">
          <ul className="list-disc pl-5 space-y-2 text-white/80">
            <li>
              <strong className="text-cyan-300">Scalar Components:</strong> The signed real numbers <InlineMath math="a_x, a_y, a_z" /> representing projections on the axes. They can be positive, zero, or negative.
            </li>
            <li>
              <strong className="text-amber-300">Vector Components:</strong> The vectors <InlineMath math="a_x\hat i, a_y\hat j, a_z\hat k" /> pointing along the coordinate axes. Their vector sum reconstructs the original vector:
              <BlockMath math="\vec a = a_x\hat i + a_y\hat j + a_z\hat k" />
            </li>
            <li>
              <strong className="text-emerald-300">Component Magnitudes:</strong> The absolute lengths <InlineMath math="|a_x|, |a_y|, |a_z|" /> of the projections (always non-negative).
            </li>
          </ul>
        </div>
      </section>

      {/* Section 04: Three-Dimensional Resolution & Direction Cosines */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">04</span>
          <h3>Three-Dimensional Resolution via Direction Cosines</h3>
        </div>
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          In three-dimensional space, the rectangular components are directly linked to the vector magnitude <InlineMath math="A = |\vec a|" /> and its direction angles <InlineMath math="\alpha, \beta, \gamma" />:
        </p>
        <BlockMath math="\boxed{a_x = A\cos\alpha = Al, \quad a_y = A\cos\beta = Am, \quad a_z = A\cos\gamma = An}" />
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          This connects Cartesian decomposition seamlessly with Module 03 direction cosines:
        </p>
        <BlockMath math="\vec a = Al\hat i + Am\hat j + An\hat k = A(l\hat i + m\hat j + n\hat k)" />
      </section>

      {/* Section 05: Interactive Laboratory */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">05</span>
          <h3>Interactive Laboratory: Vector Resolution Studio</h3>
        </div>
        <VectorResolutionStudio />
      </section>

      {/* Section 06: Fully Solved Teaching Examples */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">06</span>
          <h3>Fully Solved Teaching Examples (IISER IAT Focus)</h3>
        </div>
        <div className="space-y-4">
          {MODULE_05_EXAMPLES.map((ex) => (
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
            <h4 className="font-bold text-rose-300 font-mono">Trap 1: Assuming Negative Vector Means Negative Magnitude</h4>
            <p className="text-white/70 leading-relaxed">
              The negative vector <InlineMath math="-\vec a" /> has the <strong className="text-white">same magnitude</strong> as <InlineMath math="\vec a" />: <InlineMath math="|{-\vec a}| = |\vec a|" />. Magnitude is always positive. The minus sign in <InlineMath math="-\vec a" /> reflects a <InlineMath math="180^\circ" /> spatial direction flip, not a negative length.
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 space-y-1.5">
            <h4 className="font-bold text-rose-300 font-mono">Trap 2: Auto-Associating x with Cosine</h4>
            <p className="text-white/70 leading-relaxed">
              <InlineMath math="a_x = A\cos\theta" /> is valid ONLY when <InlineMath math="\theta" /> is the angle made with the <strong className="text-white">x-axis</strong>. If the problem specifies that the vector makes angle <InlineMath math="\phi" /> with the vertical y-axis, then <InlineMath math="a_x = A\sin\phi" /> and <InlineMath math="a_y = A\cos\phi" />.
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 space-y-1.5">
            <h4 className="font-bold text-rose-300 font-mono">Trap 3: Confusing Scalar and Vector Components</h4>
            <p className="text-white/70 leading-relaxed">
              If asked for the <strong className="text-white">scalar component</strong> of <InlineMath math="3\hat i + 4\hat j" /> along the x-axis, the answer is the number <InlineMath math="3" />. If asked for the <strong className="text-amber-300">vector component</strong>, the answer is <InlineMath math="3\hat i" />.
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 space-y-1.5">
            <h4 className="font-bold text-rose-300 font-mono">Trap 4: Negating Only One Component</h4>
            <p className="text-white/70 leading-relaxed">
              To form <InlineMath math="-\vec a" />, ALL coordinates must be negated. Negating only one component (e.g. <InlineMath math="-a_x\hat i + a_y\hat j" />) produces a reflection across an axis, not the additive inverse!
            </p>
          </div>
        </div>
      </section>

      {/* Section 08: Module Summary */}
      <section className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-amber-500/10 via-[#090D22] to-cyan-500/10 border border-white/10 space-y-3">
        <div className="flex items-center gap-2 text-amber-400 font-bold text-xs sm:text-sm font-heading">
          <Lightbulb className="w-4 h-4 text-amber-400" />
          <h4>Module 05 Summary &amp; Essential Formulas</h4>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] font-mono text-center">
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-white/40 block">Negative Vector</span>
            <span className="text-amber-300 font-bold"><InlineMath math="-\vec a = -a_x\hat i - a_y\hat j - a_z\hat k" /></span>
          </div>
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-white/40 block">Additive Inverse</span>
            <span className="text-cyan-300 font-bold"><InlineMath math="\vec a + (-\vec a) = \vec 0" /></span>
          </div>
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-white/40 block">2D Resolution</span>
            <span className="text-emerald-300 font-bold"><InlineMath math="a_x = A\cos\theta, \; a_y = A\sin\theta" /></span>
          </div>
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-white/40 block">3D Cosine Form</span>
            <span className="text-purple-300 font-bold"><InlineMath math="a_x = Al, \; a_y = Am, \; a_z = An" /></span>
          </div>
        </div>
      </section>
    </article>
  );
}
