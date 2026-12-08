import React from 'react';
import { BookOpen, Sparkles, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { InlineMath, BlockMath, FormattedMathText } from '../../MathView';
import { SolvedExampleCard, SolvedExampleProps } from '../../SolvedExampleCard';
import { CartesianPolarConverter } from './CartesianPolarConverter';

export function Module05DetailedRead() {
  const examples: SolvedExampleProps[] = [
    {
      id: 'm5-ex-1',
      number: 1,
      title: 'Polar Representation of (1 + i)',
      difficulty: 'Easy',
      problem: 'Convert the complex number $z = 1 + i$ into polar form.',
      conceptUsed: 'Compute modulus $r = \\sqrt{a^2 + b^2}$ and principal argument $\\theta = \\operatorname{Arg}(z) \\in (-\\pi, \\pi]$. In Quadrant I ($a > 0, b > 0$), $\\theta = \\arctan(b/a)$.',
      stepByStepSolution: [
        {
          stepNumber: 1,
          explanation: 'Compute the modulus $r$:',
          math: 'r = |z| = \\sqrt{1^2 + 1^2} = \\sqrt{2}'
        },
        {
          stepNumber: 2,
          explanation: 'Identify the quadrant and compute the argument $\\theta$:',
          math: 'a = 1 > 0, \\; b = 1 > 0 \\implies \\text{Quadrant I} \\implies \\theta = \\arctan\\left(\\frac{1}{1}\\right) = \\frac{\\pi}{4}'
        },
        {
          stepNumber: 3,
          explanation: 'Write in standard polar form $z = r(\\cos\\theta + i\\sin\\theta)$:',
          math: 'z = \\sqrt{2}\\left(\\cos\\frac{\\pi}{4} + i\\sin\\frac{\\pi}{4}\\right)'
        }
      ],
      finalAnswer: 'z = \\sqrt{2}\\left(\\cos\\frac{\\pi}{4} + i\\sin\\frac{\\pi}{4}\\right)',
      verification: 'Expanding: $\\sqrt{2}(1/\\sqrt{2} + i/\\sqrt{2}) = 1 + i$. Matches original.',
      conceptualTakeaway: '$1+i$ has magnitude $\\sqrt{2}$ and makes an angle of $45^\\circ$ ($\\pi/4$ rad) with the positive real axis.'
    },
    {
      id: 'm5-ex-2',
      number: 2,
      title: 'Principal Argument with Quadrant Correction',
      difficulty: 'Medium',
      problem: 'Find the principal argument $\\operatorname{Arg}(z)$ and polar form for $z = -1 + \\sqrt{3}i$.',
      conceptUsed: 'Point $(-1, \\sqrt{3})$ lies in Quadrant II ($a < 0, b > 0$). The reference angle is $\\alpha = \\arctan|\\sqrt{3}/(-1)| = \\pi/3$. The principal argument is $\\theta = \\pi - \\alpha = \\pi - \\pi/3 = 2\\pi/3$.',
      stepByStepSolution: [
        {
          stepNumber: 1,
          explanation: 'Compute the modulus $r$:',
          math: 'r = \\sqrt{(-1)^2 + (\\sqrt{3})^2} = \\sqrt{1 + 3} = \\sqrt{4} = 2'
        },
        {
          stepNumber: 2,
          explanation: 'Determine the principal argument for Quadrant II:',
          math: '\\alpha = \\arctan|\\sqrt{3}/(-1)| = \\frac{\\pi}{3} \\implies \\theta = \\pi - \\frac{\\pi}{3} = \\frac{2\\pi}{3}'
        },
        {
          stepNumber: 3,
          explanation: 'Express in polar form:',
          math: 'z = 2\\left(\\cos\\frac{2\\pi}{3} + i\\sin\\frac{2\\pi}{3}\\right)'
        }
      ],
      finalAnswer: '\\operatorname{Arg}(z) = \\frac{2\\pi}{3}, \\quad z = 2\\left(\\cos\\frac{2\\pi}{3} + i\\sin\\frac{2\\pi}{3}\\right)',
      verification: '$2\\cos(2\\pi/3) = 2(-1/2) = -1$, $2\\sin(2\\pi/3) = 2(\\sqrt{3}/2) = \\sqrt{3}$. Matches $z = -1 + \\sqrt{3}i$.',
      conceptualTakeaway: 'Blindly calculating $\\arctan(\\sqrt{3}/-1) = -\\pi/3$ would place the point erroneously in Quadrant IV! Quadrant adjustment is mandatory.'
    },
    {
      id: 'm5-ex-3',
      number: 3,
      title: 'Polar Form of Negative Real Number',
      difficulty: 'Easy',
      problem: 'Express $z = -3$ in polar representation.',
      conceptUsed: 'For any negative real number $z = -a$ ($a > 0$), the point lies on the negative real axis. Its distance from the origin is $a$ and its argument is $\\pi$.',
      stepByStepSolution: [
        {
          stepNumber: 1,
          explanation: 'Find modulus $r$:',
          math: 'r = |-3| = 3'
        },
        {
          stepNumber: 2,
          explanation: 'Find the direction angle $\\theta$:',
          math: 'a = -3 < 0, \\; b = 0 \\implies \\theta = \\pi'
        },
        {
          stepNumber: 3,
          explanation: 'Write in polar form:',
          math: 'z = 3(\\cos\\pi + i\\sin\\pi)'
        }
      ],
      finalAnswer: 'z = 3(\\cos\\pi + i\\sin\\pi)',
      verification: '$\\cos\\pi = -1, \\sin\\pi = 0 \\implies 3(-1 + 0) = -3$.',
      conceptualTakeaway: 'Positive reals have argument $0$, negative reals have argument $\\pi$, purely imaginary positive numbers have $\\pi/2$, and negative imaginary have $-\\pi/2$.'
    },
    {
      id: 'm5-ex-4',
      number: 4,
      title: 'Product of Complex Numbers in Polar Form',
      difficulty: 'Medium',
      problem: 'Given $z_1 = 2(\\cos(\\pi/6) + i\\sin(\\pi/6))$ and $z_2 = 3(\\cos(\\pi/3) + i\\sin(\\pi/3))$, evaluate $z_1 z_2$ and express in Cartesian form.',
      conceptUsed: 'In polar form, moduli multiply and arguments add: $z_1 z_2 = r_1 r_2 (\\cos(\\theta_1 + \\theta_2) + i\\sin(\\theta_1 + \\theta_2))$.',
      stepByStepSolution: [
        {
          stepNumber: 1,
          explanation: 'Multiply the moduli and add the arguments:',
          math: 'r = r_1 r_2 = 2 \\times 3 = 6 \\\\ \\theta = \\theta_1 + \\theta_2 = \\frac{\\pi}{6} + \\frac{\\pi}{3} = \\frac{\\pi + 2\\pi}{6} = \\frac{3\\pi}{6} = \\frac{\\pi}{2}'
        },
        {
          stepNumber: 2,
          explanation: 'Write the product in polar form:',
          math: 'z_1 z_2 = 6\\left(\\cos\\frac{\\pi}{2} + i\\sin\\frac{\\pi}{2}\\right)'
        },
        {
          stepNumber: 3,
          explanation: 'Evaluate trigonometric values to convert to Cartesian form:',
          math: '\\cos\\frac{\\pi}{2} = 0, \\quad \\sin\\frac{\\pi}{2} = 1 \\implies z_1 z_2 = 6(0 + 1i) = 6i'
        }
      ],
      finalAnswer: 'z_1 z_2 = 6i',
      verification: '$z_1 = 2(\\sqrt{3}/2 + i/2) = \\sqrt{3} + i$. $z_2 = 3(1/2 + i\\sqrt{3}/2) = \\frac{3}{2} + \\frac{3\\sqrt{3}}{2}i$. Product: $(\\sqrt{3}+i)(\\frac{3}{2} + \\frac{3\\sqrt{3}}{2}i) = \\frac{3\\sqrt{3}}{2} + \\frac{9}{2}i + \\frac{3}{2}i - \\frac{3\\sqrt{3}}{2} = 6i$. Matches perfectly.',
      conceptualTakeaway: 'Multiplication in polar form turns laborious algebraic FOIL into instant angle addition.'
    }
  ];

  return (
    <div className="space-y-8 sm:space-y-10 text-white font-sans">
      {/* Module Title Banner */}
      <div className="space-y-2 border-b border-white/10 pb-6">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30">
            Module 05 • Complex Geometry
          </span>
          <span className="text-xs font-mono text-white/40">26 Mins Read</span>
        </div>
        <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white font-heading">
          Polar Representation and Argument — Magnitude &amp; Angle
        </h2>
        <p className="text-xs sm:text-sm text-white/60 max-w-3xl leading-relaxed">
          Master the polar coordinates of complex numbers <InlineMath math="z = r(\cos\theta + i\sin\theta)" />, the conventions of the principal argument <InlineMath math="\operatorname{Arg}(z) \in (-\pi, \pi]" />, and the elegant theorems of polar multiplication and division.
        </p>
      </div>

      {/* Section 01: Modulus-Argument Form */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">01</span>
          <h3>From Cartesian to Polar Coordinates</h3>
        </div>
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          Instead of specifying horizontal and vertical components <InlineMath math="(a, b)" />, a complex number can be described by its distance <InlineMath math="r" /> from the origin and the counterclockwise angle <InlineMath math="\theta" /> it makes with the positive real axis:
        </p>
        <BlockMath math="a = r\cos\theta, \quad b = r\sin\theta \implies z = r(\cos\theta + i\sin\theta)" />
      </section>

      {/* Section 02: Principal Argument Conventions */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">02</span>
          <h3>Principal Argument <InlineMath math="\operatorname{Arg}(z) \in (-\pi, \pi]" /></h3>
        </div>
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          While <InlineMath math="\theta + 2k\pi" /> (<InlineMath math="k \in \mathbb{Z}" />) gives all general arguments, the <strong className="text-amber-300">principal argument</strong> is restricted to the interval:
        </p>
        <BlockMath math="-\pi < \operatorname{Arg}(z) \le \pi" />
        <div className="p-3.5 rounded-xl bg-[#090D22] border border-white/10 text-xs space-y-2">
          <strong className="text-amber-400 font-mono">Quadrant Rules (<InlineMath math="\alpha = \arctan|b/a|" />):</strong>
          <ul className="list-disc pl-5 space-y-1 text-white/70">
            <li><strong>Quadrant I (<InlineMath math="a > 0, b > 0" />):</strong> <InlineMath math="\theta = \alpha" /></li>
            <li><strong>Quadrant II (<InlineMath math="a < 0, b > 0" />):</strong> <InlineMath math="\theta = \pi - \alpha" /></li>
            <li><strong>Quadrant III (<InlineMath math="a < 0, b < 0" />):</strong> <InlineMath math="\theta = -(\pi - \alpha) = -\pi + \alpha" /></li>
            <li><strong>Quadrant IV (<InlineMath math="a > 0, b < 0" />):</strong> <InlineMath math="\theta = -\alpha" /></li>
          </ul>
        </div>
      </section>

      {/* Section 03: Interactive Laboratory */}
      <section className="space-y-4 pt-2">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">03</span>
          <h3>Interactive Laboratory: Cartesian–Polar Converter</h3>
        </div>
        <CartesianPolarConverter />
      </section>

      {/* Section 04: Solved Examples */}
      <section className="space-y-4 pt-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">04</span>
          <h3>Fully Solved Teaching Examples</h3>
        </div>
        <div className="space-y-4">
          {examples.map((ex) => (
            <SolvedExampleCard key={ex.id} example={ex} />
          ))}
        </div>
      </section>

      {/* Section 05: Summary */}
      <section className="p-4 sm:p-5 rounded-2xl bg-[#090D22] border border-white/10 space-y-3">
        <div className="flex items-center gap-2 text-emerald-400 font-heading font-bold text-sm">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>Module 05 Synthesis: Essential Takeaways</span>
        </div>
        <ul className="text-xs sm:text-[13px] text-white/75 space-y-1.5 list-disc pl-5">
          <li><InlineMath math="z = r(\cos\theta + i\sin\theta)" />, where <InlineMath math="r = |z|" /> and <InlineMath math="\theta = \operatorname{Arg}(z) \in (-\pi, \pi]" />.</li>
          <li>For <InlineMath math="z = 0" />, the modulus is 0, but the argument is completely undefined.</li>
          <li>Multiplication: <InlineMath math="|z_1 z_2| = |z_1||z_2|" /> and <InlineMath math="\arg(z_1 z_2) = \arg z_1 + \arg z_2" />.</li>
        </ul>
      </section>
    </div>
  );
}
