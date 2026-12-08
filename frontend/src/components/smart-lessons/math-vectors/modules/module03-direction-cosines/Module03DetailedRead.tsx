import { BookOpen, AlertTriangle, Lightbulb, CheckCircle2 } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard, SolvedExampleData } from '../../SolvedExampleCard';
import { DirectionCosinesStudio } from './DirectionCosinesStudio';

const MODULE_03_EXAMPLES: SolvedExampleData[] = [
  {
    id: 'EX-03-01',
    title: 'Finding Direction Cosines of a 3D Vector',
    difficulty: 'Easy',
    problem: 'Find the direction cosines and direction angles of the vector v = 2i - 3j + 6k.',
    given: [
      'Vector \\vec v = 2\\hat i - 3\\hat j + 6\\hat k',
      'Cartesian components: a_x = 2, a_y = -3, a_z = 6'
    ],
    required: 'Calculate l, m, n and direction angles alpha, beta, gamma.',
    concept: 'Direction cosines are defined as $l = \\cos\\alpha = a_x/|\\vec a|$, $m = \\cos\\beta = a_y/|\\vec a|$, $n = \\cos\\gamma = a_z/|\\vec a|$.',
    steps: [
      {
        stepNumber: 1,
        explanation: 'Compute the magnitude of vector v:',
        math: '|\\vec v| = \\sqrt{2^2 + (-3)^2 + 6^2} = \\sqrt{4 + 9 + 36} = \\sqrt{49} = 7'
      },
      {
        stepNumber: 2,
        explanation: 'Calculate the three direction cosines:',
        math: 'l = \\frac{a_x}{|\\vec v|} = \\frac{2}{7}, \\quad m = \\frac{a_y}{|\\vec v|} = -\\frac{3}{7}, \\quad n = \\frac{a_z}{|\\vec v|} = \\frac{6}{7}'
      },
      {
        stepNumber: 3,
        explanation: 'Verify the fundamental sum-of-squares identity:',
        math: 'l^2 + m^2 + n^2 = \\left(\\frac{2}{7}\\right)^2 + \\left(-\\frac{3}{7}\\right)^2 + \\left(\\frac{6}{7}\\right)^2 = \\frac{4 + 9 + 36}{49} = 1'
      },
      {
        stepNumber: 4,
        explanation: 'Determine the direction angles by taking the inverse cosine (all in [0, pi]):',
        math: '\\alpha = \\arccos(2/7) \\approx 73.4^\\circ, \\quad \\beta = \\arccos(-3/7) \\approx 115.4^\\circ, \\quad \\gamma = \\arccos(6/7) \\approx 31.0^\\circ'
      }
    ],
    finalAnswer: 'l = 2/7, \\; m = -3/7, \\; n = 6/7. \\quad \\alpha \\approx 73.4^\\circ, \\; \\beta \\approx 115.4^\\circ, \\; \\gamma \\approx 31.0^\\circ.',
    verification: 'Sum of squares $l^2 + m^2 + n^2 = (4 + 9 + 36)/49 = 1$. Since $m < 0$, the angle $\\beta > 90^\\circ$ is obtuse, which is consistent with $a_y < 0$.',
    trap: 'Since $m = -3/7 < 0$, $\\beta$ is an obtuse angle ($115.4^\\circ$). Never ignore the negative sign when computing inverse cosines: $\\arccos(-x) = \\pi - \\arccos(x)$.'
  },
  {
    id: 'EX-03-02',
    title: 'Converting Direction Ratios into Direction Cosines',
    difficulty: 'Easy',
    problem: 'A directed line segment has direction ratios proportional to 1 : 2 : 2. Determine: (i) The direction cosines of the vector pointing in this direction, (ii) The direction cosines of the geometric line (both orientations).',
    given: [
      'Direction ratios a : b : c = 1 : 2 : 2'
    ],
    required: 'Find normalized direction cosines for the directed vector and the unoriented line.',
    concept: 'Direction ratios $p : q : r$ are converted to direction cosines via $l = \\pm p/\\sqrt{p^2+q^2+r^2}, m = \\pm q/\\sqrt{p^2+q^2+r^2}, n = \\pm r/\\sqrt{p^2+q^2+r^2}$.',
    steps: [
      {
        stepNumber: 1,
        explanation: 'Calculate the normalization constant:',
        math: 'K = \\sqrt{p^2 + q^2 + r^2} = \\sqrt{1^2 + 2^2 + 2^2} = \\sqrt{1 + 4 + 4} = \\sqrt{9} = 3'
      },
      {
        stepNumber: 2,
        explanation: 'For an oriented vector with direction ratios 1, 2, 2, divide by +3:',
        math: 'l = \\frac{1}{3}, \\quad m = \\frac{2}{3}, \\quad n = \\frac{2}{3}'
      },
      {
        stepNumber: 3,
        explanation: 'A geometric line extends infinitely in two opposite directions, giving two sets of direction cosines:',
        math: '(l, m, n) = \\pm \\left(\\frac{1}{3}, \\frac{2}{3}, \\frac{2}{3}\\right)'
      }
    ],
    finalAnswer: '(i) Vector: (1/3, 2/3, 2/3). (ii) Line: \\pm (1/3, 2/3, 2/3).',
    verification: 'Check $l^2 + m^2 + n^2 = (1/9) + (4/9) + (4/9) = 9/9 = 1$. The ratios $1/3 : 2/3 : 2/3 = 1 : 2 : 2$ are preserved.',
    trap: 'Direction ratios are not unique (e.g. 1:2:2 is identical to 2:4:4 or 5:10:10). But direction cosines are strictly normalized such that the sum of their squares is exactly 1.'
  },
  {
    id: 'EX-03-03',
    title: 'Finding an Unknown Direction Cosine',
    difficulty: 'Medium',
    problem: 'A vector makes an angle of 60° with the positive x-axis and an angle of 45° with the positive y-axis. Find the angle it makes with the positive z-axis, given that this angle is acute.',
    given: [
      'Angle with x-axis: \\alpha = 60^\\circ',
      'Angle with y-axis: \\beta = 45^\\circ',
      'Angle with z-axis \\gamma is acute (0 \\le \\gamma < 90^\\circ)'
    ],
    required: 'Compute gamma and write down the direction cosines of the vector.',
    concept: 'Direction cosines must satisfy the fundamental identity $\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1$.',
    steps: [
      {
        stepNumber: 1,
        explanation: 'Compute direction cosines l and m from given angles:',
        math: 'l = \\cos 60^\\circ = \\frac{1}{2}, \\quad m = \\cos 45^\\circ = \\frac{1}{\\sqrt{2}}'
      },
      {
        stepNumber: 2,
        explanation: 'Substitute into the fundamental sum-of-squares identity:',
        math: 'l^2 + m^2 + n^2 = 1 \\implies \\left(\\frac{1}{2}\\right)^2 + \\left(\\frac{1}{\\sqrt{2}}\\right)^2 + \\cos^2\\gamma = 1'
      },
      {
        stepNumber: 3,
        explanation: 'Evaluate the fractional constants:',
        math: '\\frac{1}{4} + \\frac{1}{2} + \\cos^2\\gamma = 1 \\implies \\frac{3}{4} + \\cos^2\\gamma = 1'
      },
      {
        stepNumber: 4,
        explanation: 'Solve for cos(gamma):',
        math: '\\cos^2\\gamma = 1 - \\frac{3}{4} = \\frac{1}{4} \\implies \\cos\\gamma = \\pm \\frac{1}{2}'
      },
      {
        stepNumber: 5,
        explanation: 'Since gamma is given as acute, choose the positive branch:',
        math: '\\cos\\gamma = +\\frac{1}{2} \\implies \\gamma = \\arccos(1/2) = 60^\\circ'
      }
    ],
    finalAnswer: '\\gamma = 60^\\circ \\; (\\pi/3 \\text{ rad}). \\text{ Direction cosines: } (1/2, 1/\\sqrt{2}, 1/2).',
    verification: 'Check $(1/2)^2 + (1/\\sqrt{2})^2 + (1/2)^2 = 1/4 + 2/4 + 1/4 = 4/4 = 1$. Perfectly consistent.',
    trap: 'If the problem did not specify that gamma is acute, there would be two valid solutions: $\\gamma = 60^\\circ$ or $\\gamma = 180^\\circ - 60^\\circ = 120^\\circ$.'
  },
  {
    id: 'EX-03-04',
    title: 'Constructing a Vector from Magnitude and Direction Angles',
    difficulty: 'Medium',
    problem: 'Find the vector r of magnitude 14 units that is equally inclined to the coordinate axes OX, OY, and OZ in the positive octant.',
    given: [
      'Magnitude |\\vec r| = 14 units',
      'Equally inclined: \\alpha = \\beta = \\gamma',
      'Positive octant: \\alpha, \\beta, \\gamma < 90^\\circ'
    ],
    required: 'Determine vector r in component form.',
    concept: 'When a vector is equally inclined to the three axes, $\\cos\\alpha = \\cos\\beta = \\cos\\gamma = l$. Then $l^2 + l^2 + l^2 = 1 \\implies 3l^2 = 1$. The vector is $\\vec r = |\\vec r|(l\\hat i + m\\hat j + n\\hat k)$.',
    steps: [
      {
        stepNumber: 1,
        explanation: 'Use the equality of inclination to write the identity with a single variable:',
        math: '\\cos^2\\alpha + \\cos^2\\alpha + \\cos^2\\alpha = 1 \\implies 3\\cos^2\\alpha = 1'
      },
      {
        stepNumber: 2,
        explanation: 'Solve for l = cos(alpha) in the positive octant:',
        math: '\\cos^2\\alpha = \\frac{1}{3} \\implies l = m = n = +\\frac{1}{\\sqrt{3}}'
      },
      {
        stepNumber: 3,
        explanation: 'Construct the vector by multiplying magnitude with the direction cosines:',
        math: '\\vec r = 14\\left(\\frac{1}{\\sqrt{3}}\\hat i + \\frac{1}{\\sqrt{3}}\\hat j + \\frac{1}{\\sqrt{3}}\\hat k\\right) = \\frac{14}{\\sqrt{3}}(\\hat i + \\hat j + \\hat k)'
      },
      {
        stepNumber: 4,
        explanation: 'Optionally rationalize the denominator:',
        math: '\\vec r = \\frac{14\\sqrt{3}}{3}(\\hat i + \\hat j + \\hat k)'
      }
    ],
    finalAnswer: '\\vec r = \\frac{14}{\\sqrt{3}}(\\hat i + \\hat j + \\hat k)',
    verification: 'Magnitude: $\\sqrt{(14/\\sqrt{3})^2 \\times 3} = \\sqrt{(196/3) \\times 3} = \\sqrt{196} = 14$. Equal components ensure equal angles: $\\alpha = \\arccos(1/\\sqrt{3}) \\approx 54.74^\\circ$.',
    trap: 'Do not assume that being equally inclined means $\\alpha = 45^\\circ$! In three dimensions, three mutually perpendicular axes require $\\alpha = \\arccos(1/\\sqrt{3}) \\approx 54.74^\\circ$, not $45^\\circ$ (which would give $3\\cos^2 45^\\circ = 3(1/2) = 1.5 \\ne 1$).'
  },
  {
    id: 'EX-03-05',
    title: 'Verification of Non-Existent Direction Angles',
    difficulty: 'Hard',
    problem: 'Can a vector in three-dimensional space make angles of 45°, 60°, and 120° with the positive x, y, and z axes respectively? Explain with rigorous mathematical justification.',
    given: [
      'Proposed angles: \\alpha = 45^\\circ, \\; \\beta = 60^\\circ, \\; \\gamma = 120^\\circ'
    ],
    required: 'Prove whether such a spatial direction can physically and mathematically exist.',
    concept: 'A set of angles $\\alpha, \\beta, \\gamma$ can be the direction angles of a real vector if and only if $\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1$.',
    steps: [
      {
        stepNumber: 1,
        explanation: 'Evaluate the cosine of each proposed angle:',
        math: '\\cos\\alpha = \\cos 45^\\circ = \\frac{1}{\\sqrt{2}}'
      },
      {
        stepNumber: 2,
        explanation: 'Evaluate beta and gamma cosines:',
        math: '\\cos\\beta = \\cos 60^\\circ = \\frac{1}{2}, \\quad \\cos\\gamma = \\cos 120^\\circ = -\\frac{1}{2}'
      },
      {
        stepNumber: 3,
        explanation: 'Compute the sum of their squares:',
        math: '\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = \\left(\\frac{1}{\\sqrt{2}}\\right)^2 + \\left(\\frac{1}{2}\\right)^2 + \\left(-\\frac{1}{2}\\right)^2'
      },
      {
        stepNumber: 4,
        explanation: 'Simplify the numerical sum:',
        math: '= \\frac{1}{2} + \\frac{1}{4} + \\frac{1}{4} = \\frac{2}{4} + \\frac{1}{4} + \\frac{1}{4} = \\frac{4}{4} = 1'
      }
    ],
    finalAnswer: 'Yes, such a vector CAN exist because $\\cos^2 45^\\circ + \\cos^2 60^\\circ + \\cos^2 120^\\circ = 1$. Its unit vector is $\\frac{1}{\\sqrt{2}}\\hat i + \\frac{1}{2}\\hat j - \\frac{1}{2}\\hat k$.',
    verification: 'Sum of squares is strictly 1.0. Vector points in Quadrant with positive x, positive y, and negative z.',
    trap: 'Never sum the angles directly! Direction angles do NOT sum to $180^\circ$ or $360^\circ$ ($45^\circ + 60^\circ + 120^\circ = 225^\circ$). The identity applies strictly to the SUM OF SQUARED COSINES.'
  }
];

export function Module03DetailedRead() {
  return (
    <article className="space-y-8 text-white/80 leading-relaxed font-sans">
      {/* Section 01: Direction Angles */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">01</span>
          <h3>Direction Angles in Three-Dimensional Space</h3>
        </div>
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          In two dimensions, a single angle <InlineMath math="\theta" /> measured from the positive x-axis completely specifies orientation. In three dimensions, a vector <InlineMath math="\vec a \ne \vec 0" /> makes three distinct spatial angles with the positive coordinate axes:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-center">
            <span className="text-rose-400 font-mono font-bold block text-sm">Angle α</span>
            <span className="text-white/70">Angle between <InlineMath math="\vec a" /> and positive x-axis (<InlineMath math="0 \le \alpha \le \pi" />)</span>
          </div>
          <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-center">
            <span className="text-emerald-400 font-mono font-bold block text-sm">Angle β</span>
            <span className="text-white/70">Angle between <InlineMath math="\vec a" /> and positive y-axis (<InlineMath math="0 \le \beta \le \pi" />)</span>
          </div>
          <div className="p-3.5 rounded-xl bg-blue-500/10 border border-blue-500/20 text-center">
            <span className="text-blue-400 font-mono font-bold block text-sm">Angle γ</span>
            <span className="text-white/70">Angle between <InlineMath math="\vec a" /> and positive z-axis (<InlineMath math="0 \le \gamma \le \pi" />)</span>
          </div>
        </div>
      </section>

      {/* Section 02: Direction Cosines */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">02</span>
          <h3>Direction Cosines — Definition and Derivation</h3>
        </div>
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          The cosines of these direction angles are called the <strong className="text-amber-300">direction cosines</strong> of the vector, traditionally denoted by <InlineMath math="l, m, n" />:
        </p>
        <BlockMath math="l = \cos\alpha, \quad m = \cos\beta, \quad n = \cos\gamma" />
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          From the right-angled triangle formed by projecting vector <InlineMath math="\vec a = a_x\hat i + a_y\hat j + a_z\hat k" /> onto each coordinate axis:
        </p>
        <div className="p-4 rounded-xl bg-[#090D22] border border-white/5 space-y-2 text-xs sm:text-sm font-mono text-center">
          <BlockMath math="\boxed{l = \frac{a_x}{|\vec a|}, \quad m = \frac{a_y}{|\vec a|}, \quad n = \frac{a_z}{|\vec a|}}" />
        </div>
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          Notice that the direction cosines of <InlineMath math="\vec a" /> are precisely the components of the <strong className="text-cyan-300">unit vector</strong> <InlineMath math="\hat a" />:
        </p>
        <BlockMath math="\hat a = \frac{\vec a}{|\vec a|} = l\hat i + m\hat j + n\hat k" />
      </section>

      {/* Section 03: Fundamental Identity */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">03</span>
          <h3>Derivation of the Fundamental Sum-of-Squares Identity</h3>
        </div>
        <div className="p-4 rounded-xl bg-[#090D22] border border-white/5 space-y-3 text-xs sm:text-sm">
          <p className="text-white/80">
            Squaring and summing the three direction cosines:
          </p>
          <BlockMath math="l^2 + m^2 + n^2 = \left(\frac{a_x}{|\vec a|}\right)^2 + \left(\frac{a_y}{|\vec a|}\right)^2 + \left(\frac{a_z}{|\vec a|}\right)^2 = \frac{a_x^2 + a_y^2 + a_z^2}{|\vec a|^2}" />
          <p className="text-white/80">
            By the 3D magnitude formula, the numerator is identical to <InlineMath math="|\vec a|^2" />:
          </p>
          <BlockMath math="l^2 + m^2 + n^2 = \frac{|\vec a|^2}{|\vec a|^2} = 1" />
          <p className="text-amber-300 font-bold font-mono text-center text-sm sm:text-base">
            <BlockMath math="\boxed{l^2 + m^2 + n^2 = 1 \iff \cos^2\alpha + \cos^2\beta + \cos^2\gamma = 1}" />
          </p>
        </div>
      </section>

      {/* Section 04: Direction Ratios */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">04</span>
          <h3>Direction Ratios and Their Normalization</h3>
        </div>
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          Any three real numbers <InlineMath math="p, q, r" /> that are proportional to the direction cosines <InlineMath math="l, m, n" /> are called <strong className="text-white">direction ratios</strong> (or direction numbers). Thus:
        </p>
        <BlockMath math="\frac{l}{p} = \frac{m}{q} = \frac{n}{r} = k" />
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          Because <InlineMath math="l^2 + m^2 + n^2 = 1" />, we have <InlineMath math="k^2(p^2 + q^2 + r^2) = 1 \implies k = \pm \frac{1}{\sqrt{p^2 + q^2 + r^2}}" />. Hence, given direction ratios <InlineMath math="p : q : r" />, the normalized direction cosines are:
        </p>
        <BlockMath math="\boxed{l = \frac{p}{\sqrt{p^2 + q^2 + r^2}}, \quad m = \frac{q}{\sqrt{p^2 + q^2 + r^2}}, \quad n = \frac{r}{\sqrt{p^2 + q^2 + r^2}}}" />
      </section>

      {/* Section 05: Interactive Laboratory */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">05</span>
          <h3>Interactive Laboratory: 3D Direction Cosines Studio</h3>
        </div>
        <DirectionCosinesStudio />
      </section>

      {/* Section 06: Fully Solved Teaching Examples */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">06</span>
          <h3>Fully Solved Teaching Examples (IISER IAT Focus)</h3>
        </div>
        <div className="space-y-4">
          {MODULE_03_EXAMPLES.map((ex) => (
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
            <h4 className="font-bold text-rose-300 font-mono">Trap 1: Assuming l + m + n = 1</h4>
            <p className="text-white/70 leading-relaxed">
              Direction cosines satisfy the sum of <strong className="text-white">squares</strong> identity <InlineMath math="l^2 + m^2 + n^2 = 1" />, NOT <InlineMath math="l + m + n = 1" />! For example, for <InlineMath math="\vec v = (1, 1, 1)" />, <InlineMath math="l = m = n = 1/\sqrt{3}" />, whose sum is <InlineMath math="3/\sqrt{3} = \sqrt{3} \approx 1.732 \ne 1" />.
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 space-y-1.5">
            <h4 className="font-bold text-rose-300 font-mono">Trap 2: Assuming Direction Angles Sum to 180°</h4>
            <p className="text-white/70 leading-relaxed">
              Direction angles <InlineMath math="\alpha, \beta, \gamma" /> do NOT sum to <InlineMath math="180^\circ" /> or <InlineMath math="360^\circ" />. The relationship is quadratic in their trigonometric cosines (<InlineMath math="\cos^2\alpha + \cos^2\beta + \cos^2\gamma = 1" />).
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 space-y-1.5">
            <h4 className="font-bold text-rose-300 font-mono">Trap 3: Believing Direction Ratios Must Lie in [-1, 1]</h4>
            <p className="text-white/70 leading-relaxed">
              Direction cosines must strictly satisfy <InlineMath math="-1 \le l, m, n \le 1" />. In contrast, direction ratios can be ANY real numbers (e.g. <InlineMath math="10 : 20 : 20" /> or <InlineMath math="100 : -200 : 300" />).
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 space-y-1.5">
            <h4 className="font-bold text-rose-300 font-mono">Trap 4: Direction Cosines of the Zero Vector</h4>
            <p className="text-white/70 leading-relaxed">
              The zero vector has length 0, so <InlineMath math="l = 0/0" /> is undefined. The zero vector has <strong className="text-white">no defined direction cosines and no direction angles</strong>.
            </p>
          </div>
        </div>
      </section>

      {/* Section 08: Module Summary */}
      <section className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-amber-500/10 via-[#090D22] to-cyan-500/10 border border-white/10 space-y-3">
        <div className="flex items-center gap-2 text-amber-400 font-bold text-xs sm:text-sm font-heading">
          <Lightbulb className="w-4 h-4 text-amber-400" />
          <h4>Module 03 Summary &amp; Essential Formulas</h4>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] font-mono text-center">
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-white/40 block">Direction Cosines</span>
            <span className="text-amber-300 font-bold"><InlineMath math="l = a_x/|\vec a|" /></span>
          </div>
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-white/40 block">Invariant Identity</span>
            <span className="text-cyan-300 font-bold"><InlineMath math="l^2 + m^2 + n^2 = 1" /></span>
          </div>
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-white/40 block">Vector Construction</span>
            <span className="text-emerald-300 font-bold"><InlineMath math="\vec a = |\vec a|(l\hat i + m\hat j + n\hat k)" /></span>
          </div>
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-white/40 block">Direction Ratios</span>
            <span className="text-purple-300 font-bold"><InlineMath math="p : q : r \propto l : m : n" /></span>
          </div>
        </div>
      </section>
    </article>
  );
}
