import { BookOpen, AlertTriangle, Lightbulb, CheckCircle2 } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard, SolvedExampleData } from '../../SolvedExampleCard';
import { ScalarVectorExplorer } from './ScalarVectorExplorer';

const MODULE_01_EXAMPLES: SolvedExampleData[] = [
  {
    id: 'EX-01-01',
    title: 'Classification of Physical and Mathematical Quantities',
    difficulty: 'Easy',
    problem: 'Classify the following physical quantities as either scalars or vectors: (i) Distance of 25 km, (ii) Velocity of 40 km/h due North-East, (iii) Electric charge of -1.6 x 10^-19 C, (iv) Gravitational acceleration of 9.8 m/s^2 downwards, (v) Temperature of -10 °C, (vi) Electric current of 5 A.',
    given: [
      'Six physical quantities with units, numerical values, and directional specifications.'
    ],
    required: 'Categorize each into Scalar or Vector with appropriate mathematical justification.',
    concept: 'A scalar is specified solely by its numerical magnitude (with unit) and signs (+ or - on a 1D scale). A vector possesses both magnitude and intrinsic spatial direction and obeys the parallelogram law of addition.',
    steps: [
      {
        stepNumber: 1,
        explanation: '(i) Distance = 25 km has only numerical magnitude without directional reference. Hence it is a scalar quantity.'
      },
      {
        stepNumber: 2,
        explanation: '(ii) Velocity = 40 km/h due North-East specifies both magnitude (40 km/h) and a precise spatial direction (45° East of North). Hence it is a vector quantity.'
      },
      {
        stepNumber: 3,
        explanation: '(iii) Electric charge = -1.6 x 10^-19 C possesses magnitude and an algebraic sign indicating type of charge, but no direction in space. Hence it is a scalar quantity.'
      },
      {
        stepNumber: 4,
        explanation: '(iv) Gravitational acceleration = 9.8 m/s^2 downwards has magnitude and points towards Earth center. It obeys vector addition. Hence it is a vector quantity.'
      },
      {
        stepNumber: 5,
        explanation: '(v) Temperature = -10 °C is an intensive scalar state variable with an algebraic sign, lacking spatial orientation. Hence it is a scalar quantity.'
      },
      {
        stepNumber: 6,
        explanation: '(vi) Electric current = 5 A has direction through a wire, but does NOT obey the parallelogram law of vector addition (current at a junction adds algebraically via Kirchhoff current law: I = I_1 + I_2 regardless of wire angle). Hence, current is treated as a scalar in elementary algebra (strictly, a tensor of rank 0 or 1D flux).'
      }
    ],
    finalAnswer: 'Scalars: (i), (iii), (v), (vi). Vectors: (ii), (iv).',
    verification: 'Check whether the sum depends on orientation: two currents of 3 A and 4 A at 90° add to 7 A (scalar addition), not 5 A (vector resultant).',
    trap: 'Do not confuse quantities possessing a flow sign (like current or temperature) with true vectors. A true vector MUST obey the parallelogram law of addition.'
  },
  {
    id: 'EX-01-02',
    title: 'Displacement Vector from Initial and Terminal Coordinates',
    difficulty: 'Easy',
    problem: 'A particle moves from an initial point A(2, -3) to a terminal point B(7, 9) in a Cartesian plane. Find: (i) The directed line segment representation of vector AB, (ii) Its horizontal and vertical components, (iii) The magnitude of the displacement vector.',
    given: [
      'Initial point A(x_1, y_1) = (2, -3)',
      'Terminal point B(x_2, y_2) = (7, 9)'
    ],
    required: 'Express vector AB in Cartesian components and calculate its length |AB|.',
    concept: 'The directed displacement vector from A to B is given by coordinates of terminal point minus coordinates of initial point: $\\overrightarrow{AB} = (x_2 - x_1)\\hat i + (y_2 - y_1)\\hat j$.',
    steps: [
      {
        stepNumber: 1,
        explanation: 'Compute the horizontal scalar component along the x-axis:',
        math: 'a_x = x_2 - x_1 = 7 - 2 = 5'
      },
      {
        stepNumber: 2,
        explanation: 'Compute the vertical scalar component along the y-axis:',
        math: 'a_y = y_2 - y_1 = 9 - (-3) = 9 + 3 = 12'
      },
      {
        stepNumber: 3,
        explanation: 'Write vector AB as a linear combination of Cartesian unit vectors:',
        math: '\\overrightarrow{AB} = 5\\hat i + 12\\hat j'
      },
      {
        stepNumber: 4,
        explanation: 'Compute the magnitude using the Pythagorean distance formula:',
        math: '|\\overrightarrow{AB}| = \\sqrt{a_x^2 + a_y^2} = \\sqrt{5^2 + 12^2} = \\sqrt{25 + 144} = \\sqrt{169} = 13'
      }
    ],
    finalAnswer: '\\overrightarrow{AB} = 5\\hat i + 12\\hat j, \\quad |\\overrightarrow{AB}| = 13 \\text{ units}',
    verification: 'Distance between (2, -3) and (7, 9) by Euclidean distance is $\\sqrt{(7-2)^2 + (9 - (-3))^2} = \\sqrt{25 + 144} = 13$. Exact match.',
    trap: 'Always subtract initial point coordinates from terminal coordinates (Terminal - Initial), never the reverse! Initial minus terminal yields $\\overrightarrow{BA} = -\\overrightarrow{AB}$.'
  },
  {
    id: 'EX-01-03',
    title: 'Free Vector Equivalence Under Parallel Translation',
    difficulty: 'Medium',
    problem: 'Vector u originates at A(1, 2) and terminates at B(4, 6). Vector v originates at C(-2, 3) and terminates at D(1, 7). Show that vectors u and v are strictly equal as free vectors, and determine their shared standard position vector.',
    given: [
      'Vector u: Initial A(1, 2), Terminal B(4, 6)',
      'Vector v: Initial C(-2, 3), Terminal D(1, 7)'
    ],
    required: 'Demonstrate vector equivalence $\\vec u = \\vec v$ and specify their common standard representation.',
    concept: 'Two free vectors are equal if and only if they possess identical magnitudes and identical directions, which corresponds to having identical Cartesian components regardless of their spatial location.',
    steps: [
      {
        stepNumber: 1,
        explanation: 'Compute components of vector u:',
        math: '\\vec u = (4 - 1)\\hat i + (6 - 2)\\hat j = 3\\hat i + 4\\hat j'
      },
      {
        stepNumber: 2,
        explanation: 'Compute components of vector v:',
        math: '\\vec v = (1 - (-2))\\hat i + (7 - 3)\\hat j = 3\\hat i + 4\\hat j'
      },
      {
        stepNumber: 3,
        explanation: 'Calculate magnitudes of both vectors to confirm equality of length:',
        math: '|\\vec u| = \\sqrt{3^2 + 4^2} = 5, \\quad |\\vec v| = \\sqrt{3^2 + 4^2} = 5'
      },
      {
        stepNumber: 4,
        explanation: 'Calculate direction angles with the positive x-axis:',
        math: '\\theta_u = \\arctan(4/3) = \\theta_v = \\arctan(4/3) \\approx 53.13^\\circ'
      }
    ],
    finalAnswer: '\\vec u = \\vec v = 3\\hat i + 4\\hat j. \\text{ Both represent the same free vector originating at } (0, 0) \\text{ and terminating at } (3, 4).',
    verification: 'Vectors u and v are parallel, equal in length, and point in the same direction; segment AB can be translated rigidly onto segment CD without rotation.',
    trap: 'A vector is an equivalence class of directed segments. Do not assume vectors are unequal simply because their initial points differ in space.'
  },
  {
    id: 'EX-01-04',
    title: 'Distance vs Magnitude of Displacement in Closed Polygons',
    difficulty: 'Medium',
    problem: 'A mobile robot moves along the sides of an equilateral triangle of side length 10 m from vertex P to vertex Q, then to vertex R, and finally returns to vertex P. Calculate: (i) The total scalar distance traversed, (ii) The net displacement vector, (iii) The displacement after completing only the first two legs (from P to R).',
    given: [
      'Equilateral triangle PQR with side length s = 10 m',
      'Path 1: P -> Q -> R -> P',
      'Path 2: P -> Q -> R'
    ],
    required: 'Calculate total distance and net displacement for both journey stages.',
    concept: 'Distance is the cumulative scalar path length: $s_{\\text{total}} = \\sum s_i$. Displacement is the vector difference between initial and final positions: $\\Delta\\vec r = \\vec r_{\\text{final}} - \\vec r_{\\text{initial}}$.',
    steps: [
      {
        stepNumber: 1,
        explanation: 'For the complete round trip P -> Q -> R -> P, the total distance is the perimeter:',
        math: 'd_{\\text{round}} = 10 + 10 + 10 = 30 \\text{ m}'
      },
      {
        stepNumber: 2,
        explanation: 'For the round trip, initial position equals final position (P):',
        math: '\\Delta\\vec r_{\\text{net}} = \\overrightarrow{PP} = \\vec 0 \\implies |\\Delta\\vec r| = 0 \\text{ m}'
      },
      {
        stepNumber: 3,
        explanation: 'For the trip P -> Q -> R, the total distance is:',
        math: 'd_{P \\to R} = 10 + 10 = 20 \\text{ m}'
      },
      {
        stepNumber: 4,
        explanation: 'The displacement vector connects the initial point P directly to the final point R. In an equilateral triangle, the distance between any two distinct vertices is exactly the side length:',
        math: '|\\Delta\\vec r_{P \\to R}| = |\\overrightarrow{PR}| = 10 \\text{ m}'
      }
    ],
    finalAnswer: '(i) Round trip distance = 30 m, (ii) Round trip displacement = 0 m, (iii) Leg P->R distance = 20 m, displacement magnitude = 10 m.',
    verification: 'Displacement is a state function depending only on endpoints; distance is path-dependent. $|\\Delta\\vec r| \\le d_{\\text{total}}$ is satisfied in all cases.',
    trap: 'Never add vector displacements as scalars. Distance is 20 m while displacement magnitude is 10 m, because the two 10 m legs are inclined at 120° exterior angle.'
  }
];

export function Module01DetailedRead() {
  return (
    <article className="space-y-8 text-white/80 leading-relaxed font-sans">
      {/* Section 01: Why Vectors Are Necessary */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">01</span>
          <h3>Why Vectors Are Necessary — Limitations of Scalar Quantities</h3>
        </div>
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          In elementary arithmetic and geometry, many quantities can be described completely by a single real number accompanied by a unit of measurement. For example, a mass of <InlineMath math="5\text{ kg}" />, a time duration of <InlineMath math="12\text{ s}" />, or an area of <InlineMath math="45\text{ m}^2" /> require nothing more than a numerical scale value. Such quantities are called <strong className="text-white">scalars</strong>.
        </p>
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          However, physical space is inherently three-dimensional. If an air-traffic controller knows only that an aircraft is traveling at <InlineMath math="800\text{ km/h}" />, collision avoidance is impossible without knowing its <strong className="text-amber-300">direction of flight</strong>. Similarly, applying a force of <InlineMath math="50\text{ N}" /> to a door handle produces vastly different outcomes depending on whether one pushes, pulls, or twists.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-white/5 space-y-1">
            <span className="text-xs font-mono font-bold text-cyan-400 uppercase">Scalar Quantities</span>
            <p className="text-xs text-white/70">
              Possess <strong className="text-white">magnitude only</strong>. Combined via ordinary rules of elementary real algebra. Example: Distance, Speed, Mass, Energy, Temperature.
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-white/5 space-y-1">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase">Vector Quantities</span>
            <p className="text-xs text-white/70">
              Possess both <strong className="text-white">magnitude and direction</strong>, and crucially, obey the <strong className="text-amber-300">parallelogram law of addition</strong>. Example: Displacement, Velocity, Force, Momentum.
            </p>
          </div>
        </div>
      </section>

      {/* Section 02: Formal Definition of Scalars and Vectors */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">02</span>
          <h3>Formal Definitions &amp; Directed Line Segments</h3>
        </div>
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          Geometrically, a vector is represented by a <strong className="text-white">directed line segment</strong> denoted by <InlineMath math="\overrightarrow{AB}" />.
        </p>
        <div className="p-4 rounded-xl bg-[#090D22] border border-white/5 space-y-3 text-xs sm:text-sm">
          <ul className="list-disc pl-5 space-y-1.5 text-white/80">
            <li>
              <strong className="text-amber-300">Initial Point (Tail):</strong> The starting point <InlineMath math="A" /> where the vector originates.
            </li>
            <li>
              <strong className="text-amber-300">Terminal Point (Tip / Head):</strong> The ending point <InlineMath math="B" /> towards which the arrowhead points.
            </li>
            <li>
              <strong className="text-amber-300">Length (Magnitude):</strong> The Euclidean distance between points <InlineMath math="A" /> and <InlineMath math="B" />, denoted by <InlineMath math="|\overrightarrow{AB}|" /> or simply <InlineMath math="AB" />. Since length is a distance, <InlineMath math="|\overrightarrow{AB}| \ge 0" /> always.
            </li>
            <li>
              <strong className="text-amber-300">Direction:</strong> The orientation in space directed from the initial point towards the terminal point.
            </li>
          </ul>
        </div>
        <BlockMath math="\overrightarrow{AB} \ne \overrightarrow{BA}, \quad \text{in fact, } \overrightarrow{BA} = -\overrightarrow{AB}" />
      </section>

      {/* Section 03: Free Vector Concept */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">03</span>
          <h3>The Principle of Free Vectors (Invariance Under Translation)</h3>
        </div>
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          In pure vector algebra and IISER mathematics, vectors are predominantly treated as <strong className="text-amber-300">free vectors</strong>. A free vector is defined solely by its magnitude and direction, independent of its specific position in space.
        </p>
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          If a directed line segment is translated parallel to itself without rotation or alteration in length, the resulting directed line segment represents the <strong className="text-white">exact same vector</strong>. When its initial point is shifted to the coordinate origin <InlineMath math="O(0, 0, 0)" />, it is said to be in <strong className="text-cyan-300">standard position</strong>.
        </p>
      </section>

      {/* Section 04: Interactive Laboratory */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">04</span>
          <h3>Interactive Laboratory: Scalar vs Free Vector Explorer</h3>
        </div>
        <ScalarVectorExplorer />
      </section>

      {/* Section 05: Comparison Table */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">05</span>
          <h3>Comparative Summary: Scalars vs Vectors</h3>
        </div>
        <div className="overflow-x-auto no-scrollbar rounded-xl border border-white/10">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-white/5 border-b border-white/10 text-white font-mono uppercase tracking-wider">
                <th className="p-3">Characteristic</th>
                <th className="p-3 text-cyan-300">Scalar Quantity</th>
                <th className="p-3 text-amber-300">Vector Quantity</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-white/80">
              <tr>
                <td className="p-3 font-semibold text-white">Specification</td>
                <td className="p-3">Single numerical real value + unit</td>
                <td className="p-3">Magnitude + spatial direction</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-white">Algebraic Signs</td>
                <td className="p-3">Positive, zero, or negative (e.g. -5 °C)</td>
                <td className="p-3">Magnitude is always non-negative (<InlineMath math="|\vec v| \ge 0" />)</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-white">Law of Addition</td>
                <td className="p-3">Ordinary arithmetic (<InlineMath math="3 + 4 = 7" />)</td>
                <td className="p-3">Parallelogram / Triangle Law (<InlineMath math="|\vec a + \vec b| \le |\vec a| + |\vec b|" />)</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-white">Spatial Translation</td>
                <td className="p-3">Not applicable</td>
                <td className="p-3">Free vectors are invariant under parallel translation</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-white">IISER Examples</td>
                <td className="p-3">Distance, Speed, Work, Mass, Electric Current</td>
                <td className="p-3">Displacement, Velocity, Force, Torque, Momentum</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 06: Fully Solved Teaching Examples */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">06</span>
          <h3>Fully Solved Teaching Examples (IISER IAT Focus)</h3>
        </div>
        <div className="space-y-4">
          {MODULE_01_EXAMPLES.map((ex) => (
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
            <h4 className="font-bold text-rose-300 font-mono">Trap 1: "Having Direction Equals Being a Vector"</h4>
            <p className="text-white/70 leading-relaxed">
              Electric current has a specific direction along a conductor, yet it is a <strong className="text-white">scalar</strong> because currents add algebraically at wire junctions (<InlineMath math="I = I_1 + I_2" />) regardless of the geometric angle between the wires. A true vector <strong className="text-amber-300">must obey the parallelogram law of vector addition</strong>.
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 space-y-1.5">
            <h4 className="font-bold text-rose-300 font-mono">Trap 2: Confusing Displacement with Distance</h4>
            <p className="text-white/70 leading-relaxed">
              If an object moves from <InlineMath math="(0, 0)" /> to <InlineMath math="(3, 0)" /> and then to <InlineMath math="(3, 4)" />, total distance is <InlineMath math="3 + 4 = 7" />, but the displacement magnitude is <InlineMath math="|\Delta\vec r| = \sqrt{3^2 + 4^2} = 5" />. In general, <InlineMath math="|\Delta\vec r| \le \text{Distance}" />, with equality holding strictly for unidirectional straight-line motion.
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 space-y-1.5">
            <h4 className="font-bold text-rose-300 font-mono">Trap 3: Believing Vector Magnitude Can Be Negative</h4>
            <p className="text-white/70 leading-relaxed">
              A vector component can be negative (e.g. <InlineMath math="v_x = -5" />), but the magnitude of a vector is the Euclidean length of the directed line segment: <InlineMath math="|\vec v| = \sqrt{v_x^2 + v_y^2 + v_z^2} \ge 0" />. It is mathematically impossible for a vector magnitude to be negative.
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 space-y-1.5">
            <h4 className="font-bold text-rose-300 font-mono">Trap 4: Reversing Initial and Terminal Points</h4>
            <p className="text-white/70 leading-relaxed">
              Writing <InlineMath math="\overrightarrow{AB}" /> implies initial point <InlineMath math="A" /> and terminal point <InlineMath math="B" />. Reversing this gives <InlineMath math="\overrightarrow{BA} = -\overrightarrow{AB}" />. Subtract coordinates strictly as <InlineMath math="\text{Terminal} - \text{Initial}" />.
            </p>
          </div>
        </div>
      </section>

      {/* Section 08: Module Summary */}
      <section className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-amber-500/10 via-[#090D22] to-cyan-500/10 border border-white/10 space-y-3">
        <div className="flex items-center gap-2 text-amber-400 font-bold text-xs sm:text-sm font-heading">
          <Lightbulb className="w-4 h-4 text-amber-400" />
          <h4>Module 01 Summary &amp; Key Takeaways</h4>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] font-mono text-center">
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-white/40 block">Vector Definition</span>
            <span className="text-amber-300 font-bold">Mag + Dir + Addition</span>
          </div>
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-white/40 block">Directed Segment</span>
            <span className="text-cyan-300 font-bold"><InlineMath math="\overrightarrow{AB} = \vec r_B - \vec r_A" /></span>
          </div>
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-white/40 block">Free Vector</span>
            <span className="text-emerald-300 font-bold">Translation Invariant</span>
          </div>
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-white/40 block">Vector Magnitude</span>
            <span className="text-purple-300 font-bold"><InlineMath math="|\vec v| \ge 0" /> Always</span>
          </div>
        </div>
      </section>
    </article>
  );
}
