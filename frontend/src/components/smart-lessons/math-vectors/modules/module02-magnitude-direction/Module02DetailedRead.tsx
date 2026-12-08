import { BookOpen, AlertTriangle, Lightbulb, CheckCircle2 } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard, SolvedExampleData } from '../../SolvedExampleCard';
import { MagnitudeDirectionExplorer } from './MagnitudeDirectionExplorer';

const MODULE_02_EXAMPLES: SolvedExampleData[] = [
  {
    id: 'EX-02-01',
    title: 'Magnitude and Direction Angle of a 2D Vector',
    difficulty: 'Easy',
    problem: 'Find the magnitude and direction angle (measured counterclockwise from the positive x-axis) of the vector a = -3i + 4j.',
    given: [
      'Vector \\vec a = -3\\hat i + 4\\hat j',
      'Horizontal component a_x = -3, Vertical component a_y = 4'
    ],
    required: 'Calculate magnitude |a| and orientation angle theta in degrees.',
    concept: 'Magnitude in 2D is given by the Pythagorean theorem: $|\\vec a| = \\sqrt{a_x^2 + a_y^2}$. The direction angle satisfies $\\tan\\theta = a_y / a_x$, with quadrant adjustment using atan2.',
    steps: [
      {
        stepNumber: 1,
        explanation: 'Compute magnitude using the sum of squares of components:',
        math: '|\\vec a| = \\sqrt{(-3)^2 + 4^2} = \\sqrt{9 + 16} = \\sqrt{25} = 5'
      },
      {
        stepNumber: 2,
        explanation: 'Identify the quadrant of vector a: since a_x = -3 < 0 and a_y = 4 > 0, the vector lies in Quadrant II.',
        math: 'a_x < 0, \\; a_y > 0 \\implies \\text{Quadrant II}'
      },
      {
        stepNumber: 3,
        explanation: 'Calculate the reference acute angle alpha:',
        math: '\\alpha = \\arctan\\left(\\frac{|a_y|}{|a_x|}\\right) = \\arctan\\left(\\frac{4}{3}\\right) \\approx 53.13^\\circ'
      },
      {
        stepNumber: 4,
        explanation: 'In Quadrant II, the direction angle theta measured from the positive x-axis is:',
        math: '\\theta = 180^\\circ - \\alpha = 180^\\circ - 53.13^\\circ = 126.87^\\circ'
      }
    ],
    finalAnswer: '|\\vec a| = 5 \\text{ units}, \\quad \\theta \\approx 126.87^\\circ \\; (\\text{or } \\pi - \\arctan(4/3) \\text{ radians})',
    verification: 'Check Cartesian reconstruction: $a_x = 5\\cos(126.87^\\circ) = 5(-0.6) = -3$, $a_y = 5\\sin(126.87^\\circ) = 5(0.8) = 4$. Perfect match.',
    trap: 'Never calculate $\\theta = \\arctan(4/(-3)) = -53.13^\\circ$ blindly without quadrant correction! A negative angle corresponds to Quadrant IV, exactly opposite to the true direction in Quadrant II.'
  },
  {
    id: 'EX-02-02',
    title: 'Three-Dimensional Magnitude via Space Diagonal',
    difficulty: 'Easy',
    problem: 'Calculate the magnitude of the three-dimensional vector v = 2i - 3j + 6k. Also write down its corresponding unit vector.',
    given: [
      'Vector \\vec v = 2\\hat i - 3\\hat j + 6\\hat k',
      'Components: v_x = 2, v_y = -3, v_z = 6'
    ],
    required: 'Find length |v| and normalized unit vector v_hat.',
    concept: 'In three dimensions, magnitude is the length of the space diagonal of a rectangular prism: $|\\vec v| = \\sqrt{v_x^2 + v_y^2 + v_z^2}$. The unit vector is $\\hat v = \\vec v / |\\vec v|$.',
    steps: [
      {
        stepNumber: 1,
        explanation: 'Square each individual component:',
        math: 'v_x^2 = 2^2 = 4, \\quad v_y^2 = (-3)^2 = 9, \\quad v_z^2 = 6^2 = 36'
      },
      {
        stepNumber: 2,
        explanation: 'Sum the squared components and take the square root:',
        math: '|\\vec v| = \\sqrt{4 + 9 + 36} = \\sqrt{49} = 7'
      },
      {
        stepNumber: 3,
        explanation: 'Divide the original vector by its scalar magnitude 7 to obtain the unit vector:',
        math: '\\hat v = \\frac{\\vec v}{|\\vec v|} = \\frac{2\\hat i - 3\\hat j + 6\\hat k}{7} = \\frac{2}{7}\\hat i - \\frac{3}{7}\\hat j + \\frac{6}{7}\\hat k'
      },
      {
        stepNumber: 4,
        explanation: 'Verify that the unit vector has length identically equal to 1:',
        math: '|\\hat v| = \\sqrt{\\left(\\frac{2}{7}\\right)^2 + \\left(-\\frac{3}{7}\\right)^2 + \\left(\\frac{6}{7}\\right)^2} = \\sqrt{\\frac{4 + 9 + 36}{49}} = \\sqrt{\\frac{49}{49}} = 1'
      }
    ],
    finalAnswer: '|\\vec v| = 7 \\text{ units}, \\quad \\hat v = \\frac{2}{7}\\hat i - \\frac{3}{7}\\hat j + \\frac{6}{7}\\hat k',
    verification: 'Sum of squares of unit components equals $(4 + 9 + 36)/49 = 1$. The unit vector preserves original direction with unit length.',
    trap: 'Remember that $(-3)^2 = +9$, not $-9$. Squaring real components always yields non-negative terms in the magnitude formula.'
  },
  {
    id: 'EX-02-03',
    title: 'Finding an Unknown Component from a Specified Magnitude',
    difficulty: 'Medium',
    problem: 'A vector in three dimensions is given by u = xi + 2j - 4k. If the magnitude of vector u is 6, determine all possible real values of x, and construct the resulting vectors.',
    given: [
      'Vector \\vec u = x\\hat i + 2\\hat j - 4\\hat k',
      'Target magnitude |\\vec u| = 6'
    ],
    required: 'Solve for real parameter x and write the valid vectors.',
    concept: 'Set up the quadratic algebraic relation $|\\vec u|^2 = u_x^2 + u_y^2 + u_z^2 = 6^2 = 36$.',
    steps: [
      {
        stepNumber: 1,
        explanation: 'Apply the 3D magnitude formula to set up the equation:',
        math: '|\\vec u|^2 = x^2 + 2^2 + (-4)^2 = 6^2'
      },
      {
        stepNumber: 2,
        explanation: 'Simplify the numerical constants on both sides:',
        math: 'x^2 + 4 + 16 = 36 \\implies x^2 + 20 = 36'
      },
      {
        stepNumber: 3,
        explanation: 'Isolate x^2 and solve for real roots:',
        math: 'x^2 = 36 - 20 = 16 \\implies x = \\pm \\sqrt{16} = \\pm 4'
      },
      {
        stepNumber: 4,
        explanation: 'Substitute the two solutions back into vector u:',
        math: '\\vec u_1 = 4\\hat i + 2\\hat j - 4\\hat k, \\quad \\vec u_2 = -4\\hat i + 2\\hat j - 4\\hat k'
      }
    ],
    finalAnswer: 'x = 4 \\text{ or } x = -4. \\text{ Valid vectors: } 4\\hat i + 2\\hat j - 4\\hat k \\text{ and } -4\\hat i + 2\\hat j - 4\\hat k.',
    verification: 'For $x = 4$: $\\sqrt{16 + 4 + 16} = \\sqrt{36} = 6$. For $x = -4$: $\\sqrt{(-4)^2 + 4 + 16} = \\sqrt{36} = 6$. Both values satisfy the constraint.',
    trap: 'Do not omit the negative root $x = -4$. Both $x = +4$ and $x = -4$ produce a space diagonal of length exactly 6.'
  },
  {
    id: 'EX-02-04',
    title: 'Unit Vector Parallel to a Linear Combination',
    difficulty: 'Medium',
    problem: 'Given two vectors a = 2i - j + 2k and b = -i + 3j - k, find a unit vector in the direction of the vector 2a - b.',
    given: [
      '\\vec a = 2\\hat i - \\hat j + 2\\hat k',
      '\\vec b = -\\hat i + 3\\hat j - \\hat k'
    ],
    required: 'Calculate the resultant vector c = 2a - b and find its unit vector c_hat.',
    concept: 'First form the vector linear combination $\\vec c = 2\\vec a - \\vec b$. Then normalize by computing $\\hat c = \\vec c / |\\vec c|$.',
    steps: [
      {
        stepNumber: 1,
        explanation: 'Calculate 2a by scalar multiplication of each component:',
        math: '2\\vec a = 2(2\\hat i - \\hat j + 2\\hat k) = 4\\hat i - 2\\hat j + 4\\hat k'
      },
      {
        stepNumber: 2,
        explanation: 'Subtract vector b from 2a component-wise:',
        math: '\\vec c = 2\\vec a - \\vec b = (4 - (-1))\\hat i + (-2 - 3)\\hat j + (4 - (-1))\\hat k = 5\\hat i - 5\\hat j + 5\\hat k'
      },
      {
        stepNumber: 3,
        explanation: 'Calculate the magnitude of vector c:',
        math: '|\\vec c| = \\sqrt{5^2 + (-5)^2 + 5^2} = \\sqrt{25 + 25 + 25} = \\sqrt{75} = 5\\sqrt{3}'
      },
      {
        stepNumber: 4,
        explanation: 'Divide vector c by its magnitude to find the unit vector in the same direction:',
        math: '\\hat c = \\frac{5\\hat i - 5\\hat j + 5\\hat k}{5\\sqrt{3}} = \\frac{1}{\\sqrt{3}}\\hat i - \\frac{1}{\\sqrt{3}}\\hat j + \\frac{1}{\\sqrt{3}}\\hat k'
      }
    ],
    finalAnswer: '\\hat c = \\frac{1}{\\sqrt{3}}\\hat i - \\frac{1}{\\sqrt{3}}\\hat j + \\frac{1}{\\sqrt{3}}\\hat k',
    verification: 'Check unit length: $|\\hat c| = \\sqrt{(1/3) + (1/3) + (1/3)} = \\sqrt{1} = 1$. Direction ratio matches $5 : -5 : 5 = 1 : -1 : 1$.',
    trap: 'If the question asked for a unit vector "parallel" to $2\\vec a - \\vec b$, the answer would be $\\pm \\hat c$. But because it specifically requests "in the direction of", only the positive scalar multiple $+ \\hat c$ is correct.'
  }
];

export function Module02DetailedRead() {
  return (
    <article className="space-y-8 text-white/80 leading-relaxed font-sans">
      {/* Section 01: Magnitude of a Vector in Two Dimensions */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">01</span>
          <h3>Magnitude of a Vector in Two Dimensions — Pythagorean Derivation</h3>
        </div>
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          Consider a vector <InlineMath math="\vec a = a_x\hat i + a_y\hat j" /> originating at the origin <InlineMath math="O(0, 0)" /> and terminating at point <InlineMath math="P(a_x, a_y)" /> in the Cartesian plane. Dropping a perpendicular from <InlineMath math="P" /> to the x-axis at <InlineMath math="M(a_x, 0)" /> creates a right-angled triangle <InlineMath math="\triangle OMP" />.
        </p>
        <div className="p-4 rounded-xl bg-[#090D22] border border-white/5 space-y-2 text-xs sm:text-sm font-mono text-white/85">
          <div>Base leg: <InlineMath math="OM = |a_x|" /></div>
          <div>Perpendicular leg: <InlineMath math="MP = |a_y|" /></div>
          <div>Hypotenuse: <InlineMath math="OP = |\vec a|" /></div>
          <div className="pt-2 text-amber-300 font-bold text-sm sm:text-base">
            By the Pythagorean Theorem: <InlineMath math="|\vec a|^2 = OM^2 + MP^2 = a_x^2 + a_y^2 \implies \boxed{|\vec a| = \sqrt{a_x^2 + a_y^2}}" />
          </div>
        </div>
      </section>

      {/* Section 02: Three-Dimensional Magnitude via Space Diagonal */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">02</span>
          <h3>Three-Dimensional Magnitude — The Rectangular Box Space Diagonal</h3>
        </div>
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          Now let <InlineMath math="\vec a = a_x\hat i + a_y\hat j + a_z\hat k" /> represent a vector in three-dimensional space with initial point <InlineMath math="O(0, 0, 0)" /> and terminal point <InlineMath math="P(a_x, a_y, a_z)" />. This vector forms the <strong className="text-amber-300">main space diagonal</strong> of a rectangular box with edge lengths <InlineMath math="|a_x|, |a_y|, |a_z|" />.
        </p>
        <div className="p-4 rounded-xl bg-[#090D22] border border-white/5 space-y-2 text-xs sm:text-sm">
          <p className="text-white/80">
            <strong>Step 1:</strong> In the horizontal <InlineMath math="xy" />-plane, the face diagonal from origin <InlineMath math="O" /> to <InlineMath math="P'(a_x, a_y, 0)" /> has length:
          </p>
          <BlockMath math="d_{xy}^2 = a_x^2 + a_y^2" />
          <p className="text-white/80">
            <strong>Step 2:</strong> The vertical segment from <InlineMath math="P'" /> to <InlineMath math="P(a_x, a_y, a_z)" /> is perpendicular to the <InlineMath math="xy" />-plane and has length <InlineMath math="|a_z|" />. The triangle <InlineMath math="\triangle OP'P" /> is a right triangle with right angle at <InlineMath math="P'" />:
          </p>
          <BlockMath math="|\vec a|^2 = OP^2 = d_{xy}^2 + a_z^2 = (a_x^2 + a_y^2) + a_z^2" />
          <p className="text-amber-300 font-bold font-mono text-center text-sm sm:text-base">
            <BlockMath math="\boxed{|\vec a| = \sqrt{a_x^2 + a_y^2 + a_z^2}}" />
          </p>
        </div>
      </section>

      {/* Section 03: Direction Angle & Quadrant Correction */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">03</span>
          <h3>Direction Angle in 2D &amp; Quadrant Correction</h3>
        </div>
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          For a two-dimensional vector <InlineMath math="\vec a = a_x\hat i + a_y\hat j" />, the components satisfy <InlineMath math="a_x = |\vec a|\cos\theta" /> and <InlineMath math="a_y = |\vec a|\sin\theta" />. Dividing these relations yields:
        </p>
        <BlockMath math="\tan\theta = \frac{a_y}{a_x} \quad (a_x \ne 0)" />
        <div className="p-3.5 rounded-xl bg-cyan-950/20 border border-cyan-500/20 text-xs text-cyan-200 space-y-1">
          <strong className="text-cyan-300 font-mono block">Quadrant Adjustment Rule:</strong>
          <ul className="list-disc pl-5 space-y-0.5 text-white/80">
            <li><strong>Quadrant I (<InlineMath math="a_x > 0, a_y \ge 0" />):</strong> <InlineMath math="\theta = \arctan(a_y/a_x)" /></li>
            <li><strong>Quadrant II (<InlineMath math="a_x < 0, a_y \ge 0" />):</strong> <InlineMath math="\theta = 180^\circ - \arctan(|a_y|/|a_x|)" /></li>
            <li><strong>Quadrant III (<InlineMath math="a_x < 0, a_y < 0" />):</strong> <InlineMath math="\theta = 180^\circ + \arctan(|a_y|/|a_x|)" /></li>
            <li><strong>Quadrant IV (<InlineMath math="a_x > 0, a_y < 0" />):</strong> <InlineMath math="\theta = 360^\circ - \arctan(|a_y|/|a_x|)" /></li>
          </ul>
        </div>
      </section>

      {/* Section 04: Unit Vectors & Cartesian Normalization */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">04</span>
          <h3>Unit Vectors &amp; Cartesian Normalization</h3>
        </div>
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          A <strong className="text-white">unit vector</strong> is a dimensionless vector having a magnitude of exactly one unit: <InlineMath math="|\hat a| = 1" />. For any non-zero vector <InlineMath math="\vec a \ne \vec 0" />, the unit vector in the direction of <InlineMath math="\vec a" /> is obtained by dividing the vector by its scalar magnitude:
        </p>
        <BlockMath math="\boxed{\hat a = \frac{\vec a}{|\vec a|} = \frac{a_x}{|\vec a|}\hat i + \frac{a_y}{|\vec a|}\hat j + \frac{a_z}{|\vec a|}\hat k}" />
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          The standard Cartesian unit vectors <InlineMath math="\hat i, \hat j, \hat k" /> point along the positive <InlineMath math="x, y, z" /> axes respectively. Each has length <InlineMath math="|\hat i| = |\hat j| = |\hat k| = 1" /> and they are mutually orthogonal.
        </p>
      </section>

      {/* Section 05: Interactive Laboratory */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">05</span>
          <h3>Interactive Laboratory: 2D &amp; 3D Vector Magnitude Studio</h3>
        </div>
        <MagnitudeDirectionExplorer />
      </section>

      {/* Section 06: Fully Solved Teaching Examples */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">06</span>
          <h3>Fully Solved Teaching Examples (IISER IAT Focus)</h3>
        </div>
        <div className="space-y-4">
          {MODULE_02_EXAMPLES.map((ex) => (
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
            <h4 className="font-bold text-rose-300 font-mono">Trap 1: Summing Components Instead of Squares</h4>
            <p className="text-white/70 leading-relaxed">
              Never write <InlineMath math="|\vec a| = a_x + a_y + a_z" />. For <InlineMath math="\vec a = 3\hat i + 4\hat j" />, <InlineMath math="3 + 4 = 7" />, whereas the true magnitude is <InlineMath math="\sqrt{3^2 + 4^2} = 5" />.
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 space-y-1.5">
            <h4 className="font-bold text-rose-300 font-mono">Trap 2: Normalizing the Zero Vector</h4>
            <p className="text-white/70 leading-relaxed">
              The zero vector <InlineMath math="\vec 0 = 0\hat i + 0\hat j + 0\hat k" /> has magnitude <InlineMath math="|\vec 0| = 0" />. Because division by zero is undefined, <strong className="text-white">the zero vector possesses NO unit vector and NO defined direction</strong>.
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 space-y-1.5">
            <h4 className="font-bold text-rose-300 font-mono">Trap 3: Blind Inverse Tangent Without Quadrant Check</h4>
            <p className="text-white/70 leading-relaxed">
              Both <InlineMath math="\vec a = 3\hat i + 4\hat j" /> and <InlineMath math="\vec b = -3\hat i - 4\hat j" /> have ratio <InlineMath math="a_y/a_x = 4/3" />. But <InlineMath math="\vec a" /> is at <InlineMath math="53.13^\circ" /> (Quadrant I) while <InlineMath math="\vec b" /> is at <InlineMath math="233.13^\circ" /> (Quadrant III, opposite direction).
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 space-y-1.5">
            <h4 className="font-bold text-rose-300 font-mono">Trap 4: Unit Vector Direction Reversal</h4>
            <p className="text-white/70 leading-relaxed">
              If asked for a unit vector <strong className="text-white">parallel</strong> to <InlineMath math="\vec v" />, the answer is <InlineMath math="\pm \hat v" />. If asked for a unit vector <strong className="text-amber-300">in the direction of</strong> <InlineMath math="\vec v" />, only <InlineMath math="+\hat v" /> is acceptable.
            </p>
          </div>
        </div>
      </section>

      {/* Section 08: Module Summary */}
      <section className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-amber-500/10 via-[#090D22] to-cyan-500/10 border border-white/10 space-y-3">
        <div className="flex items-center gap-2 text-amber-400 font-bold text-xs sm:text-sm font-heading">
          <Lightbulb className="w-4 h-4 text-amber-400" />
          <h4>Module 02 Summary &amp; Essential Formulas</h4>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] font-mono text-center">
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-white/40 block">2D Magnitude</span>
            <span className="text-amber-300 font-bold"><InlineMath math="|\vec a| = \sqrt{a_x^2 + a_y^2}" /></span>
          </div>
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-white/40 block">3D Space Diagonal</span>
            <span className="text-cyan-300 font-bold"><InlineMath math="|\vec a| = \sqrt{a_x^2 + a_y^2 + a_z^2}" /></span>
          </div>
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-white/40 block">Unit Vector</span>
            <span className="text-emerald-300 font-bold"><InlineMath math="\hat a = \vec a / |\vec a|" /></span>
          </div>
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-white/40 block">Normalization</span>
            <span className="text-purple-300 font-bold"><InlineMath math="|\hat a| = 1 \quad (\vec a \ne \vec 0)" /></span>
          </div>
        </div>
      </section>
    </article>
  );
}
