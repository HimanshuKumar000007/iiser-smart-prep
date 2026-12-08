import { BookOpen, AlertTriangle, Lightbulb, CheckCircle2 } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard, SolvedExampleData } from '../../SolvedExampleCard';
import { ScalarMultiplicationExplorer } from './ScalarMultiplicationExplorer';

const MODULE_07_EXAMPLES: SolvedExampleData[] = [
  {
    id: 'EX-07-01',
    title: 'Multiplication by a Negative Scalar Multiplier',
    difficulty: 'Easy',
    problem: 'Let a = i - 2j + 3k. Calculate the scaled vector -2a. Compare the magnitudes and directions of a and -2a.',
    given: [
      'Vector \\vec a = \\hat i - 2\\hat j + 3\\hat k',
      'Scalar multiplier \\lambda = -2'
    ],
    required: 'Compute -2a and compare magnitude and direction.',
    concept: 'Multiplying a vector by a scalar multiplies each component by that scalar: $\\lambda\\vec a = (\\lambda a_x)\\hat i + (\\lambda a_y)\\hat j + (\\lambda a_z)\\hat k$. Magnitude scales by $|\\lambda|$. Since $\\lambda < 0$, direction reverses.',
    steps: [
      {
        stepNumber: 1,
        explanation: 'Multiply each Cartesian component by scalar lambda = -2:',
        math: '-2\\vec a = -2(\\hat i - 2\\hat j + 3\\hat k) = -2(1)\\hat i - 2(-2)\\hat j - 2(3)\\hat k = -2\\hat i + 4\\hat j - 6\\hat k'
      },
      {
        stepNumber: 2,
        explanation: 'Calculate the magnitude of original vector a:',
        math: '|\\vec a| = \\sqrt{1^2 + (-2)^2 + 3^2} = \\sqrt{1 + 4 + 9} = \\sqrt{14}'
      },
      {
        stepNumber: 3,
        explanation: 'Calculate the magnitude of scaled vector -2a:',
        math: '|-2\\vec a| = \\sqrt{(-2)^2 + 4^2 + (-6)^2} = \\sqrt{4 + 16 + 36} = \\sqrt{56} = \\sqrt{4 \\times 14} = 2\\sqrt{14}'
      },
      {
        stepNumber: 4,
        explanation: 'Verify the magnitude scaling theorem $|\\lambda\\vec a| = |\\lambda| |\\vec a|$:',
        math: '|-2\\vec a| = |-2| \\cdot |\\vec a| = 2\\sqrt{14}'
      }
    ],
    finalAnswer: '-2\\vec a = -2\\hat i + 4\\hat j - 6\\hat k. \\quad |-2\\vec a| = 2\\sqrt{14} = 2|\\vec a|. \\quad \\text{Direction is diametrically opposite to } \\vec a.',
    verification: 'Matches Benchmark Check 13 directly: $-2(1, -2, 3) = (-2, 4, -6)$. Length doubled, direction inverted.',
    trap: 'Never output a negative magnitude! $|-2\\vec a| = |-2| |\\vec a| = +2\\sqrt{14}$, NOT $-2\\sqrt{14}$.'
  },
  {
    id: 'EX-07-02',
    title: 'Linear Combination of Two Spatial Vectors',
    difficulty: 'Easy',
    problem: 'Given u = 3i - 2j + k and v = -i + 4j - 2k, calculate the linear combination vector w = 3u + 2v and find its unit vector.',
    given: [
      '\\vec u = 3\\hat i - 2\\hat j + \\hat k',
      '\\vec v = -\\hat i + 4\\hat j - 2\\hat k',
      'Scalars \\lambda = 3, \\; \\mu = 2'
    ],
    required: 'Calculate w = 3u + 2v and find w_hat.',
    concept: 'A linear combination scales each vector and adds the results component-wise: $\\lambda\\vec u + \\mu\\vec v = (\\lambda u_x + \\mu v_x)\\hat i + (\\lambda u_y + \\mu v_y)\\hat j + (\\lambda u_z + \\mu v_z)\\hat k$.',
    steps: [
      {
        stepNumber: 1,
        explanation: 'Compute 3u by scalar multiplication:',
        math: '3\\vec u = 3(3\\hat i - 2\\hat j + \\hat k) = 9\\hat i - 6\\hat j + 3\\hat k'
      },
      {
        stepNumber: 2,
        explanation: 'Compute 2v by scalar multiplication:',
        math: '2\\vec v = 2(-\\hat i + 4\\hat j - 2\\hat k) = -2\\hat i + 8\\hat j - 4\\hat k'
      },
      {
        stepNumber: 3,
        explanation: 'Add the two scaled vectors together to form w:',
        math: '\\vec w = 3\\vec u + 2\\vec v = (9 - 2)\\hat i + (-6 + 8)\\hat j + (3 - 4)\\hat k = 7\\hat i + 2\\hat j - \\hat k'
      },
      {
        stepNumber: 4,
        explanation: 'Calculate the magnitude of w:',
        math: '|\\vec w| = \\sqrt{7^2 + 2^2 + (-1)^2} = \\sqrt{49 + 4 + 1} = \\sqrt{54} = 3\\sqrt{6}'
      },
      {
        stepNumber: 5,
        explanation: 'Divide by magnitude to find the unit vector:',
        math: '\\hat w = \\frac{7\\hat i + 2\\hat j - \\hat k}{3\\sqrt{6}} = \\frac{7}{3\\sqrt{6}}\\hat i + \\frac{2}{3\\sqrt{6}}\\hat j - \\frac{1}{3\\sqrt{6}}\\hat k'
      }
    ],
    finalAnswer: '\\vec w = 7\\hat i + 2\\hat j - \\hat k, \\quad \\hat w = \\frac{7}{3\\sqrt{6}}\\hat i + \\frac{2}{3\\sqrt{6}}\\hat j - \\frac{1}{3\\sqrt{6}}\\hat k.',
    verification: 'Check unit length: $(49 + 4 + 1)/54 = 54/54 = 1$. The linear combination is uniquely determined.',
    trap: 'Do not multiply vectors by each other! This is scalar multiplication, not dot or cross product.'
  },
  {
    id: 'EX-07-03',
    title: 'Determining the Scalar for Collinearity',
    difficulty: 'Medium',
    problem: 'Find the values of real scalars p and q such that the vectors a = 2i + pj + 4k and b = qi - 6j - 8k are collinear.',
    given: [
      '\\vec a = 2\\hat i + p\\hat j + 4\\hat k',
      '\\vec b = q\\hat i - 6\\hat j - 8\\hat k',
      'Collinearity condition: \\vec b = \\lambda \\vec a'
    ],
    required: 'Solve for p, q, and find the scalar ratio lambda.',
    concept: 'Two vectors are collinear if their corresponding components are proportional: $\\frac{q}{2} = \\frac{-6}{p} = \\frac{-8}{4} = \\lambda$.',
    steps: [
      {
        stepNumber: 1,
        explanation: 'Compute the scalar factor lambda from the known z-components:',
        math: '\\lambda = \\frac{b_z}{a_z} = \\frac{-8}{4} = -2'
      },
      {
        stepNumber: 2,
        explanation: 'Equate the x-component ratio to lambda = -2:',
        math: '\\frac{q}{2} = -2 \\implies q = 2(-2) = -4'
      },
      {
        stepNumber: 3,
        explanation: 'Equate the y-component ratio to lambda = -2:',
        math: '\\frac{-6}{p} = -2 \\implies p = \\frac{-6}{-2} = 3'
      }
    ],
    finalAnswer: 'p = 3, \\quad q = -4, \\quad \\lambda = -2.',
    verification: 'Substitute into vectors: $\\vec a = 2\\hat i + 3\\hat j + 4\\hat k$, $\\vec b = -4\\hat i - 6\\hat j - 8\\hat k$. Clearly $\\vec b = -2\\vec a$, confirming antiparallel collinearity.',
    trap: 'Make sure the component ordering is consistent across ratios: $b_x/a_x = b_y/a_y = b_z/a_z$. Inverting one ratio destroys the proportionality.'
  },
  {
    id: 'EX-07-04',
    title: 'Unit Vector in Given Direction Scaled to Desired Magnitude',
    difficulty: 'Medium',
    problem: 'Find a vector in the direction of the vector a = i - 2j that has a magnitude of 7 units.',
    given: [
      'Direction vector \\vec a = \\hat i - 2\\hat j',
      'Target magnitude M = 7'
    ],
    required: 'Construct vector v such that |v| = 7 and v points in the direction of a.',
    concept: 'First find the unit vector $\\hat a = \\vec a / |\\vec a|$, then scale it by the target scalar magnitude: $\\vec v = M \\hat a$.',
    steps: [
      {
        stepNumber: 1,
        explanation: 'Calculate the magnitude of vector a:',
        math: '|\\vec a| = \\sqrt{1^2 + (-2)^2} = \\sqrt{1 + 4} = \\sqrt{5}'
      },
      {
        stepNumber: 2,
        explanation: 'Construct the unit vector a_hat pointing in the same direction:',
        math: '\\hat a = \\frac{\\vec a}{|\\vec a|} = \\frac{\\hat i - 2\\hat j}{\\sqrt{5}} = \\frac{1}{\\sqrt{5}}\\hat i - \\frac{2}{\\sqrt{5}}\\hat j'
      },
      {
        stepNumber: 3,
        explanation: 'Multiply the unit vector by the target magnitude M = 7:',
        math: '\\vec v = 7\\hat a = 7\\left(\\frac{1}{\\sqrt{5}}\\hat i - \\frac{2}{\\sqrt{5}}\\hat j\right) = \\frac{7}{\\sqrt{5}}\\hat i - \\frac{14}{\\sqrt{5}}\\hat j'
      },
      {
        stepNumber: 4,
        explanation: 'Verify that the new vector has length exactly 7:',
        math: '|\\vec v| = \\sqrt{\\left(\\frac{7}{\\sqrt{5}}\\right)^2 + \\left(-\\frac{14}{\\sqrt{5}}\\right)^2} = \\sqrt{\\frac{49 + 196}{5}} = \\sqrt{\\frac{245}{5}} = \\sqrt{49} = 7'
      }
    ],
    finalAnswer: '\\vec v = \\frac{7}{\\sqrt{5}}\\hat i - \\frac{14}{\\sqrt{5}}\\hat j \\; \\left(\\text{or } \\frac{7\\sqrt{5}}{5}\\hat i - \\frac{14\\sqrt{5}}{5}\\hat j\\right).',
    verification: 'Direction ratio $7/\\sqrt{5} : -14/\\sqrt{5} = 1 : -2$ matches $\\vec a$. Length is identically 7.',
    trap: 'Do not simply multiply $\\vec a$ by 7! $7\\vec a = 7\\hat i - 14\\hat j$ has magnitude $7\\sqrt{5} \\approx 15.65$, not 7. Normalizing to unit length first is essential.'
  }
];

export function Module07DetailedRead() {
  return (
    <article className="space-y-8 text-white/80 leading-relaxed font-sans">
      {/* Section 01: Definition of Scalar Multiplication */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">01</span>
          <h3>Multiplication of a Vector by a Real Scalar</h3>
        </div>
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          Let <InlineMath math="\vec a" /> be a given vector and <InlineMath math="\lambda" /> be a real scalar. The <strong className="text-white">scalar multiple</strong> <InlineMath math="\lambda\vec a" /> is defined as a vector whose magnitude is:
        </p>
        <BlockMath math="\boxed{|\lambda\vec a| = |\lambda| |\vec a|}" />
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          The direction of <InlineMath math="\lambda\vec a" /> is determined by the algebraic sign of <InlineMath math="\lambda" />:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="p-3.5 rounded-xl bg-emerald-950/20 border border-emerald-500/20 text-center">
            <span className="text-emerald-400 font-bold block mb-1">λ &gt; 0 (Positive Scalar)</span>
            <span className="text-white/70">Direction is <strong className="text-white">identical</strong> to <InlineMath math="\vec a" />. Stretches if <InlineMath math="\lambda > 1" />, compresses if <InlineMath math="\lambda < 1" />.</span>
          </div>
          <div className="p-3.5 rounded-xl bg-rose-950/20 border border-rose-500/20 text-center">
            <span className="text-rose-400 font-bold block mb-1">λ &lt; 0 (Negative Scalar)</span>
            <span className="text-white/70">Direction is <strong className="text-rose-300">reversed by 180°</strong>. Magnitude is scaled by <InlineMath math="|\lambda|" />.</span>
          </div>
          <div className="p-3.5 rounded-xl bg-purple-950/20 border border-purple-500/20 text-center">
            <span className="text-purple-400 font-bold block mb-1">λ = 0 (Zero Scalar)</span>
            <span className="text-white/70">Yields the <strong className="text-white">zero vector</strong> <InlineMath math="0\vec a = \vec 0" />. Direction becomes undefined.</span>
          </div>
        </div>
      </section>

      {/* Section 02: Component Representation */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">02</span>
          <h3>Cartesian Component Representation</h3>
        </div>
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          In terms of standard Cartesian unit vectors <InlineMath math="\hat i, \hat j, \hat k" />, scalar multiplication distributes over each individual coordinate:
        </p>
        <BlockMath math="\lambda\vec a = \lambda(a_x\hat i + a_y\hat j + a_z\hat k) = (\lambda a_x)\hat i + (\lambda a_y)\hat j + (\lambda a_z)\hat k" />
      </section>

      {/* Section 03: Algebraic Properties */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">03</span>
          <h3>Fundamental Algebraic Properties</h3>
        </div>
        <div className="p-4 rounded-xl bg-[#090D22] border border-white/5 space-y-2 text-xs sm:text-sm font-mono">
          <div className="flex justify-between border-b border-white/5 pb-1">
            <span className="text-white/60">Distributive over Vector Addition:</span>
            <span className="text-amber-300 font-bold"><InlineMath math="\lambda(\vec a + \vec b) = \lambda\vec a + \lambda\vec b" /></span>
          </div>
          <div className="flex justify-between border-b border-white/5 pb-1">
            <span className="text-white/60">Distributive over Scalar Addition:</span>
            <span className="text-cyan-300 font-bold"><InlineMath math="(\lambda + \mu)\vec a = \lambda\vec a + \mu\vec a" /></span>
          </div>
          <div className="flex justify-between border-b border-white/5 pb-1">
            <span className="text-white/60">Associative Property of Scalars:</span>
            <span className="text-emerald-300 font-bold"><InlineMath math="\lambda(\mu\vec a) = (\lambda\mu)\vec a" /></span>
          </div>
          <div className="flex justify-between pt-1">
            <span className="text-white/60">Unit Scalar Multiplier:</span>
            <span className="text-purple-300 font-bold"><InlineMath math="1\vec a = \vec a, \quad (-1)\vec a = -\vec a" /></span>
          </div>
        </div>
      </section>

      {/* Section 04: Interactive Laboratory */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">04</span>
          <h3>Interactive Laboratory: Vector Scaling &amp; Linear Combination Explorer</h3>
        </div>
        <ScalarMultiplicationExplorer />
      </section>

      {/* Section 05: Fully Solved Teaching Examples */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">05</span>
          <h3>Fully Solved Teaching Examples (IISER IAT Focus)</h3>
        </div>
        <div className="space-y-4">
          {MODULE_07_EXAMPLES.map((ex) => (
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
            <h4 className="font-bold text-rose-300 font-mono">Trap 1: Dropping Absolute Value on Scalars</h4>
            <p className="text-white/70 leading-relaxed">
              Writing <InlineMath math="|\lambda\vec a| = \lambda|\vec a|" /> is invalid whenever <InlineMath math="\lambda < 0" />. The correct formula is <InlineMath math="|\lambda\vec a| = |\lambda| |\vec a|" />.
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 space-y-1.5">
            <h4 className="font-bold text-rose-300 font-mono">Trap 2: Multiplying Without Prior Normalization</h4>
            <p className="text-white/70 leading-relaxed">
              If asked for a vector of magnitude 5 in the direction of <InlineMath math="\vec a" />, doing <InlineMath math="5\vec a" /> is wrong unless <InlineMath math="|\vec a| = 1" />. You must compute <InlineMath math="5\hat a = 5\vec a / |\vec a|" />.
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 space-y-1.5">
            <h4 className="font-bold text-rose-300 font-mono">Trap 3: Confusing Scalar Multiple with Dot Product</h4>
            <p className="text-white/70 leading-relaxed">
              <InlineMath math="\lambda\vec a" /> multiplies a <strong className="text-white">real number by a vector</strong>, producing a vector. The dot product <InlineMath math="\vec a \cdot \vec b" /> multiplies <strong className="text-white">two vectors</strong> to produce a scalar.
            </p>
          </div>
        </div>
      </section>

      {/* Section 07: Module Summary */}
      <section className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-amber-500/10 via-[#090D22] to-cyan-500/10 border border-white/10 space-y-3">
        <div className="flex items-center gap-2 text-amber-400 font-bold text-xs sm:text-sm font-heading">
          <Lightbulb className="w-4 h-4 text-amber-400" />
          <h4>Module 07 Summary &amp; Essential Formulas</h4>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] font-mono text-center">
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-white/40 block">Magnitude Scaling</span>
            <span className="text-amber-300 font-bold"><InlineMath math="|\lambda\vec a| = |\lambda||\vec a|" /></span>
          </div>
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-white/40 block">Component Form</span>
            <span className="text-cyan-300 font-bold"><InlineMath math="\lambda(a_x, a_y, a_z)" /></span>
          </div>
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-white/40 block">Collinearity Test</span>
            <span className="text-emerald-300 font-bold"><InlineMath math="\vec b = \lambda\vec a" /></span>
          </div>
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-white/40 block">Specified Mag M</span>
            <span className="text-purple-300 font-bold"><InlineMath math="\vec v = M\hat a" /></span>
          </div>
        </div>
      </section>
    </article>
  );
}
