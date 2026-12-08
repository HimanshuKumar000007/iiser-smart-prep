import React from 'react';
import { BookOpen, Sparkles, AlertTriangle, CheckCircle2, ArrowRight, Lightbulb, Compass, Zap, Circle } from 'lucide-react';
import { InlineMath, BlockMath, FormattedMathText } from '../../MathView';
import { SolvedExampleCard, SolvedExampleData } from '../../SolvedExampleCard';
import { UnitCircleStudio } from './UnitCircleStudio';

export function Module02DetailedRead() {
  const examples: SolvedExampleData[] = [
    {
      id: 'm2-ex-1',
      title: 'Determining Circular Coordinates on the Unit Circle',
      problem: 'Find the Cartesian coordinates of the terminal point $P(x, y)$ on the unit circle corresponding to the angle $\\theta = \\frac{5\\pi}{6}$ radians, and compute all six trigonometric ratios.',
      given: ['Angle $\\theta = \\frac{5\\pi}{6} = 150^\\circ$', 'Unit circle equation: $x^2 + y^2 = 1$'],
      concept: 'On the unit circle, $x = \\cos\\theta$ and $y = \\sin\\theta$. In Quadrant II, cosine is negative and sine is positive.',
      steps: [
        {
          stepNumber: 1,
          explanation: 'Identify the reference angle in Quadrant II:',
          math: '\\theta_r = \\pi - \\frac{5\\pi}{6} = \\frac{\\pi}{6} = 30^\\circ'
        },
        {
          stepNumber: 2,
          explanation: 'Compute the Cartesian coordinates $x = \\cos\\theta$ and $y = \\sin\\theta$:',
          math: 'x = \\cos\\left(\\frac{5\\pi}{6}\\right) = -\\cos\\left(\\frac{\\pi}{6}\\right) = -\\frac{\\sqrt{3}}{2} \\quad \\text{and} \\quad y = \\sin\\left(\\frac{5\\pi}{6}\\right) = \\sin\\left(\\frac{\\pi}{6}\\right) = \\frac{1}{2}'
        },
        {
          stepNumber: 3,
          explanation: 'Verify that point $P$ lies on the unit circle $x^2 + y^2 = 1$:',
          math: 'x^2 + y^2 = \\left(-\\frac{\\sqrt{3}}{2}\\right)^2 + \\left(\\frac{1}{2}\\right)^2 = \\frac{3}{4} + \\frac{1}{4} = 1 \\quad \\checkmark'
        },
        {
          stepNumber: 4,
          explanation: 'Evaluate the remaining four circular ratios:',
          math: '\\tan\\theta = \\frac{y}{x} = \\frac{1/2}{-\\sqrt{3}/2} = -\\frac{1}{\\sqrt{3}}, \\quad \\cot\\theta = -\\sqrt{3}, \\quad \\sec\\theta = \\frac{1}{x} = -\\frac{2}{\\sqrt{3}}, \\quad \\csc\\theta = \\frac{1}{y} = 2'
        }
      ],
      finalAnswer: 'P\\left(-\\frac{\\sqrt{3}}{2}, \\frac{1}{2}\\right), \; \\sin\\theta = \\frac{1}{2}, \; \\cos\\theta = -\\frac{\\sqrt{3}}{2}, \; \\tan\\theta = -\\frac{1}{\\sqrt{3}}, \; \\csc\\theta = 2, \; \\sec\\theta = -\\frac{2}{\\sqrt{3}}, \; \\cot\\theta = -\\sqrt{3}',
      verification: '$\\sin^2\\theta + \\cos^2\\theta = (1/2)^2 + (-\\sqrt{3}/2)^2 = 1/4 + 3/4 = 1$. Ratio definitions are consistent.',
      trap: 'Do not forget the negative sign on cosine in Quadrant II. $x$-coordinate is strictly negative.'
    },
    {
      id: 'm2-ex-2',
      title: 'Trigonometric Ratios from a Terminal Point on Any Circle',
      problem: 'The terminal side of an angle $\\theta$ in standard position passes through the point $(-5, -12)$. Find the values of all six trigonometric functions of $\\theta$.',
      given: ['Terminal point $P(x, y) = (-5, -12)$'],
      concept: 'Radius vector $r = \\sqrt{x^2 + y^2}$. Then $\\sin\\theta = y/r, \\cos\\theta = x/r, \\tan\\theta = y/x$. Both $x, y &lt; 0$ means Quadrant III.',
      steps: [
        {
          stepNumber: 1,
          explanation: 'Calculate the radial distance $r$ from the origin:',
          math: 'r = \\sqrt{(-5)^2 + (-12)^2} = \\sqrt{25 + 144} = \\sqrt{169} = 13'
        },
        {
          stepNumber: 2,
          explanation: 'Evaluate primary ratios $\\sin\\theta, \\cos\\theta, \\tan\\theta$:',
          math: '\\sin\\theta = \\frac{y}{r} = -\\frac{12}{13}, \\quad \\cos\\theta = \\frac{x}{r} = -\\frac{5}{13}, \\quad \\tan\\theta = \\frac{y}{x} = \\frac{-12}{-5} = \\frac{12}{5}'
        },
        {
          stepNumber: 3,
          explanation: 'Evaluate reciprocal ratios $\\csc\\theta, \\sec\\theta, \\cot\\theta$:',
          math: '\\csc\\theta = -\\frac{13}{12}, \\quad \\sec\\theta = -\\frac{13}{5}, \\quad \\cot\\theta = \\frac{5}{12}'
        }
      ],
      finalAnswer: '\\sin\\theta = -\\frac{12}{13}, \; \\cos\\theta = -\\frac{5}{13}, \; \\tan\\theta = \\frac{12}{5}, \; \\csc\\theta = -\\frac{13}{12}, \; \\sec\\theta = -\\frac{13}{5}, \; \\cot\\theta = \\frac{5}{12}',
      verification: 'In Quadrant III, tangent and cotangent are positive while sine, cosine, secant, and cosecant are negative. $\\sin^2\\theta + \\cos^2\\theta = \\frac{144}{169} + \\frac{25}{169} = 1$. Accurate.',
      trap: 'The distance $r = \\sqrt{x^2+y^2}$ is always strictly positive ($r &gt; 0$). Never write $r = -13$.'
    },
    {
      id: 'm2-ex-3',
      title: 'Evaluating Negative and Coterminal Arguments',
      problem: 'Evaluate the exact value of $\\sin(-765^\\circ)$ and $\\cos\\left(-\\frac{11\\pi}{3}\\right)$ using periodicity and parity identities.',
      given: ['Angle 1: $\\theta_1 = -765^\\circ$', 'Angle 2: $\\theta_2 = -\\frac{11\\pi}{3}$'],
      concept: 'Parity: $\\sin(-x) = -\\sin x$, $\\cos(-x) = \\cos x$. Periodicity: $f(x + 2k\\pi) = f(x)$ for all $k \\in \\mathbb{Z}$.',
      steps: [
        {
          stepNumber: 1,
          explanation: 'Apply parity to $\\sin(-765^\\circ)$:',
          math: '\\sin(-765^\\circ) = -\\sin(765^\\circ)'
        },
        {
          stepNumber: 2,
          explanation: 'Decompose $765^\\circ$ into revolutions of $360^\\circ$:',
          math: '765^\\circ = 2 \\times 360^\\circ + 45^\\circ = 720^\\circ + 45^\\circ'
        },
        {
          stepNumber: 3,
          explanation: 'Use periodicity $\\sin(360^\\circ k + \\alpha) = \\sin\\alpha$:',
          math: '-\\sin(765^\\circ) = -\\sin(45^\\circ) = -\\frac{1}{\\sqrt{2}} = -\\frac{\\sqrt{2}}{2}'
        },
        {
          stepNumber: 4,
          explanation: 'Evaluate $\\cos\\left(-\\frac{11\\pi}{3}\\right)$ using parity and periodicity:',
          math: '\\cos\\left(-\\frac{11\\pi}{3}\\right) = \\cos\\left(\\frac{11\\pi}{3}\\right) = \\cos\\left(4\\pi - \\frac{\\pi}{3}\\right) = \\cos\\left(-\\frac{\\pi}{3}\\right) = \\cos\\left(\\frac{\\pi}{3}\\right) = \\frac{1}{2}'
        }
      ],
      finalAnswer: '\\sin(-765^\\circ) = -\\frac{\\sqrt{2}}{2}, \quad \\cos\\left(-\\frac{11\\pi}{3}\\right) = \\frac{1}{2}',
      verification: '$-765^\\circ + 3 \\times 360^\\circ = -765^\\circ + 1080^\\circ = 315^\\circ$. $\\sin(315^\\circ) = -\\frac{\\sqrt{2}}{2}$. Consistent.',
      trap: 'Cosine absorbs minus sign ($\\cos(-x) = \\cos x$), while sine expels it ($\\sin(-x) = -\\sin x$). Do not confuse parity.'
    },
    {
      id: 'm2-ex-4',
      title: 'Values at Quadrantal Boundaries',
      problem: 'Determine the exact values of all six trigonometric functions at the quadrantal angle $\\theta = \\frac{3\\pi}{2}$ ($270^\\circ$), noting any undefined ratios.',
      given: ['Angle $\\theta = \\frac{3\\pi}{2}$'],
      concept: 'Terminal point on unit circle at $270^\\circ$ is $P(0, -1)$. A ratio whose denominator is zero is undefined.',
      steps: [
        {
          stepNumber: 1,
          explanation: 'State unit circle coordinates for $\\theta = \\frac{3\\pi}{2}$:',
          math: 'x = \\cos\\left(\\frac{3\\pi}{2}\\right) = 0, \\quad y = \\sin\\left(\\frac{3\\pi}{2}\\right) = -1'
        },
        {
          stepNumber: 2,
          explanation: 'Evaluate primary ratios:',
          math: '\\sin\\left(\\frac{3\\pi}{2}\\right) = -1, \\quad \\cos\\left(\\frac{3\\pi}{2}\\right) = 0, \\quad \\tan\\left(\\frac{3\\pi}{2}\\right) = \\frac{y}{x} = \\frac{-1}{0} \\implies \\text{Undefined}'
        },
        {
          stepNumber: 3,
          explanation: 'Evaluate reciprocal ratios:',
          math: '\\csc\\left(\\frac{3\\pi}{2}\\right) = \\frac{1}{y} = -1, \\quad \\sec\\left(\\frac{3\\pi}{2}\\right) = \\frac{1}{x} = \\frac{1}{0} \\implies \\text{Undefined}, \\quad \\cot\\left(\\frac{3\\pi}{2}\\right) = \\frac{x}{y} = \\frac{0}{-1} = 0'
        }
      ],
      finalAnswer: '\\sin\\theta = -1, \; \\cos\\theta = 0, \; \\tan\\theta = \\text{undefined}, \; \\csc\\theta = -1, \; \\sec\\theta = \\text{undefined}, \; \\cot\\theta = 0',
      verification: 'Notice that $\\cot\\left(\\frac{3\\pi}{2}\\right) = 0$ is well-defined even though $\\tan\\left(\\frac{3\\pi}{2}\\right)$ is undefined, because $\\cot = x/y = 0/(-1) = 0$.',
      trap: 'Do not assume that if $\\tan\\theta$ is undefined, $\\cot\\theta$ is also undefined. $\\cot\\theta = \\frac{\\cos\\theta}{\\sin\\theta} = \\frac{0}{-1} = 0$.'
    }
  ];

  return (
    <div className="space-y-8 sm:space-y-10 text-white font-sans">
      <div className="space-y-2 border-b border-white/10 pb-6">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30">
            Module 02 • Circular Functions &amp; Unit Circle
          </span>
          <span className="text-xs font-mono text-white/40">25 Mins Read</span>
        </div>
        <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white font-heading">
          Trigonometric Functions and the Unit Circle
        </h2>
        <p className="text-xs sm:text-sm text-white/60 max-w-3xl leading-relaxed">
          Transcend right-triangle geometry. Define all 6 trigonometric ratios as circular functions on the unit circle <InlineMath math="x^2 + y^2 = 1" />, master coordinates <InlineMath math="P(\cos	heta, \sin	heta)" />, parity, and quadrantal boundary values.
        </p>
      </div>

      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">01</span>
          <h3>Definition of Circular Functions on <InlineMath math="x^2 + y^2 = 1" /></h3>
        </div>
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          Elementary trigonometry defines ratios only for acute angles (<InlineMath math="0 < \\theta < 90^\\circ" />) inside right-angled triangles. The <strong className="text-white">unit circle</strong> (circle of radius 1 centered at origin <InlineMath math="(0,0)" />) generalizes trigonometry to all real numbers <InlineMath math="\\theta \\in \\mathbb{R}" />:
        </p>
        <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-center font-mono">
          <span className="text-xs text-amber-200/60 uppercase block mb-1">Fundamental Unit Circle Coordinate Identity</span>
          <span className="text-lg sm:text-xl font-bold text-amber-300">
            <InlineMath math="P(x, y) = (\\cos\\theta, \\; \\sin\\theta)" />
          </span>
        </div>
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          Because every point on the unit circle satisfies <InlineMath math="x^2 + y^2 = 1" />, substituting <InlineMath math="x = \\cos\\theta" /> and <InlineMath math="y = \\sin\\theta" /> immediately yields the fundamental Pythagorean identity:
        </p>
        <BlockMath math="\\cos^2\\theta + \\sin^2\\theta = 1 \quad \\forall \\theta \\in \\mathbb{R}" />
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">02</span>
          <h3>The Six Circular Ratios &amp; Reciprocal Relations</h3>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-white/5 space-y-1">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase">Cosine</span>
            <BlockMath math="\\cos\\theta = x" />
            <p className="text-[11px] text-white/50">Horizontal abscissa</p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-white/5 space-y-1">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase">Sine</span>
            <BlockMath math="\\sin\\theta = y" />
            <p className="text-[11px] text-white/50">Vertical ordinate</p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-white/5 space-y-1">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase">Tangent</span>
            <BlockMath math="\\tan\\theta = \\frac{y}{x} = \\frac{\\sin\\theta}{\\cos\\theta}" />
            <p className="text-[11px] text-white/50">Slope of radial ray (<InlineMath math="x \\ne 0" />)</p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-white/5 space-y-1">
            <span className="text-xs font-mono font-bold text-cyan-400 uppercase">Secant</span>
            <BlockMath math="\\sec\\theta = \\frac{1}{x} = \\frac{1}{\\cos\\theta}" />
            <p className="text-[11px] text-white/50">Defined for <InlineMath math="\\cos\\theta \\ne 0" /></p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-white/5 space-y-1">
            <span className="text-xs font-mono font-bold text-cyan-400 uppercase">Cosecant</span>
            <BlockMath math="\\csc\\theta = \\frac{1}{y} = \\frac{1}{\\sin\\theta}" />
            <p className="text-[11px] text-white/50">Defined for <InlineMath math="\\sin\\theta \\ne 0" /></p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-white/5 space-y-1">
            <span className="text-xs font-mono font-bold text-cyan-400 uppercase">Cotangent</span>
            <BlockMath math="\\cot\\theta = \\frac{x}{y} = \\frac{\\cos\\theta}{\\sin\\theta}" />
            <p className="text-[11px] text-white/50">Defined for <InlineMath math="\\sin\\theta \\ne 0" /></p>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">03</span>
          <h3>Parity: Even and Odd Trigonometric Functions</h3>
        </div>
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          Reflecting a point <InlineMath math="P(x, y)" /> across the <InlineMath math="x" />-axis produces <InlineMath math="P'(x, -y)" /> corresponding to the negative angle <InlineMath math="-\theta" />:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-cyan-950/20 border border-cyan-500/20 space-y-1.5">
            <strong className="text-cyan-300 font-bold text-xs uppercase font-mono">Even Functions (<InlineMath math="f(-x) = f(x)" />)</strong>
            <p className="text-xs text-white/70">Symmetric about the <InlineMath math="y" />-axis:</p>
            <BlockMath math="\\cos(-\\theta) = \\cos\\theta, \quad \\sec(-\\theta) = \\sec\\theta" />
          </div>
          <div className="p-4 rounded-xl bg-purple-950/20 border border-purple-500/20 space-y-1.5">
            <strong className="text-purple-300 font-bold text-xs uppercase font-mono">Odd Functions (<InlineMath math="f(-x) = -f(x)" />)</strong>
            <p className="text-xs text-white/70">Symmetric about the origin:</p>
            <BlockMath math="\\sin(-\\theta) = -\\sin\\theta, \quad \\tan(-\\theta) = -\\tan\\theta \\quad (\\text{also } \\csc, \\cot)" />
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2 text-cyan-400 font-heading font-bold text-sm sm:text-base">
          <Sparkles className="w-5 h-5 text-cyan-400" />
          <h3>Interactive Laboratory: Unit Circle &amp; Projection Studio</h3>
        </div>
        <UnitCircleStudio />
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <BookOpen className="w-5 h-5 text-amber-400" />
          <h3>Worked Examples &amp; Exam Problems</h3>
        </div>
        <div className="space-y-3">
          {examples.map((ex) => (
            <SolvedExampleCard key={ex.id} example={ex} />
          ))}
        </div>
      </section>

      <section className="p-4 sm:p-5 rounded-2xl bg-[#0F0D1E] border border-amber-500/20 space-y-3">
        <div className="flex items-center gap-2 text-amber-400 font-bold text-xs sm:text-sm font-heading">
          <AlertTriangle className="w-4 h-4 text-amber-400" />
          <h4>Conceptual Traps &amp; Common Exam Pitfalls</h4>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-white/80">
          <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
            <strong className="text-rose-300 block">Trap 1: Confusing Parity of Tangent &amp; Cosine</strong>
            <p className="text-white/60">
              Cosine absorbs the negative sign (<InlineMath math="\\cos(-\\theta) = \\cos\\theta" />), but tangent does not (<InlineMath math="\\tan(-\\theta) = -\\tan\\theta" />). Many students mistakenly write <InlineMath math="\\tan(-\\theta) = \\tan\\theta" />.
            </p>
          </div>
          <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
            <strong className="text-rose-300 block">Trap 2: Boundary Value Undefined Status</strong>
            <p className="text-white/60">
              At <InlineMath math="\\theta = \\pi/2" /> (<InlineMath math="90^\\circ" />), <InlineMath math="\\tan\\theta" /> is undefined, but <InlineMath math="\\cot(90^\\circ) = \\frac{\\cos 90^\\circ}{\\sin 90^\\circ} = \\frac{0}{1} = 0" />. <InlineMath math="\\cot(90^\\circ)" /> is NOT undefined!
            </p>
          </div>
        </div>
      </section>

      <section className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-amber-500/10 via-[#090D22] to-cyan-500/10 border border-white/10 space-y-3">
        <div className="flex items-center gap-2 text-amber-400 font-bold text-xs sm:text-sm font-heading">
          <Lightbulb className="w-4 h-4 text-amber-400" />
          <h4>Module 02 Summary &amp; Essential Formulas</h4>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] font-mono text-center">
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-amber-400 block font-bold">Circle Point</span>
            <InlineMath math="P(\\cos\\theta, \\sin\\theta)" />
          </div>
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-amber-400 block font-bold">Pythagorean</span>
            <InlineMath math="\\cos^2\\theta + \\sin^2\\theta = 1" />
          </div>
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-amber-400 block font-bold">Parity</span>
            <InlineMath math="\\cos(-\\theta) = \\cos\\theta" />
          </div>
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-amber-400 block font-bold">Tangent</span>
            <InlineMath math="\\tan\\theta = y / x" />
          </div>
        </div>
      </section>
    </div>
  );
}
