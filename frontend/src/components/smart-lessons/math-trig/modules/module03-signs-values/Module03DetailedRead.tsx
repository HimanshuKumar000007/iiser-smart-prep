import React from 'react';
import { BookOpen, Sparkles, AlertTriangle, CheckCircle2, ArrowRight, Lightbulb, Compass, Zap, Grid } from 'lucide-react';
import { InlineMath, BlockMath, FormattedMathText } from '../../MathView';
import { SolvedExampleCard, SolvedExampleData } from '../../SolvedExampleCard';
import { QuadrantValuesExplorer } from './QuadrantValuesExplorer';

export function Module03DetailedRead() {
  const examples: SolvedExampleData[] = [
    {
      id: 'm3-ex-1',
      title: 'Applying the ASTC Rule to Find Signs of Trig Functions',
      problem: 'If $\\cos\\theta = -\\frac{3}{5}$ and $\\theta$ lies in Quadrant III, find the values of all other five trigonometric functions.',
      given: ['$\\cos\\theta = -\\frac{3}{5}$', '$\\theta \\in \\text{Quadrant III} \\implies \\pi &lt; \\theta &lt; \\frac{3\\pi}{2}$'],
      concept: 'ASTC Rule: In Quadrant III, only Tangent and Cotangent are positive; Sine, Cosine, Secant, Cosecant are negative. $\\sin\\theta = -\\sqrt{1 - \\cos^2\\theta}$.',
      steps: [
        {
          stepNumber: 1,
          explanation: 'Determine the sign and value of $\\sin\\theta$ using Pythagorean identity in Quadrant III:',
          math: '\\sin\\theta = -\\sqrt{1 - \\cos^2\\theta} = -\\sqrt{1 - \\left(-\\frac{3}{5}\\right)^2} = -\\sqrt{1 - \\frac{9}{25}} = -\\sqrt{\\frac{16}{25}} = -\\frac{4}{5}'
        },
        {
          stepNumber: 2,
          explanation: 'Compute tangent and cotangent (both must be strictly positive in Q-III):',
          math: '\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta} = \\frac{-4/5}{-3/5} = \\frac{4}{3}, \\quad \\cot\\theta = \\frac{1}{\\tan\\theta} = \\frac{3}{4}'
        },
        {
          stepNumber: 3,
          explanation: 'Compute the reciprocal functions cosecant and secant (both strictly negative in Q-III):',
          math: '\\sec\\theta = \\frac{1}{\\cos\\theta} = -\\frac{5}{3}, \\quad \\csc\\theta = \\frac{1}{\\sin\\theta} = -\\frac{5}{4}'
        }
      ],
      finalAnswer: '\\sin\\theta = -\\frac{4}{5}, \; \\tan\\theta = \\frac{4}{3}, \; \\cot\\theta = \\frac{3}{4}, \; \\sec\\theta = -\\frac{5}{3}, \; \\csc\\theta = -\\frac{5}{4}',
      verification: '$\\tan\\theta &gt; 0$ and $\\cot\\theta &gt; 0$ in Q-III, while $\\sin, \\cos, \\sec, \\csc &lt; 0$. $\\sin^2\\theta + \\cos^2\\theta = 16/25 + 9/25 = 1$. Completely verified.',
      trap: 'Taking the positive square root for $\\sin\\theta$ ($\\sin\\theta = +4/5$) is the most common error. The quadrant determines the sign of the square root!'
    },
    {
      id: 'm3-ex-2',
      title: 'Reduction of Allied Angles Beyond 360 Degrees',
      problem: 'Evaluate the exact value of the trigonometric expression: $\\cos(1740^\\circ) + \\tan(-1470^\\circ) + \\sin(-1110^\\circ)$.',
      given: ['Expression $E = \\cos(1740^\\circ) + \\tan(-1470^\\circ) + \\sin(-1110^\\circ)$'],
      concept: 'Express each angle in the form $n \\times 360^\\circ + \\theta$ or $n \\times 90^\\circ \\pm \\theta$. Parity: $\\tan(-x) = -\\tan x$, $\\sin(-x) = -\\sin x$.',
      steps: [
        {
          stepNumber: 1,
          explanation: 'Reduce the first term $\\cos(1740^\\circ)$:',
          math: '1740^\\circ = 4 \\times 360^\\circ + 300^\\circ = 1440^\\circ + 300^\\circ \\implies \\cos(1740^\\circ) = \\cos(300^\\circ) = \\cos(360^\\circ - 60^\\circ) = \\cos(60^\\circ) = \\frac{1}{2}'
        },
        {
          stepNumber: 2,
          explanation: 'Reduce the second term $\\tan(-1470^\\circ)$:',
          math: '\\tan(-1470^\\circ) = -\\tan(1470^\\circ) = -\\tan(4 \\times 360^\\circ + 30^\\circ) = -\\tan(30^\\circ) = -\\frac{1}{\\sqrt{3}}'
        },
        {
          stepNumber: 3,
          explanation: 'Reduce the third term $\\sin(-1110^\\circ)$:',
          math: '\\sin(-1110^\\circ) = -\\sin(1110^\\circ) = -\\sin(3 \\times 360^\\circ + 30^\\circ) = -\\sin(30^\\circ) = -\\frac{1}{2}'
        },
        {
          stepNumber: 4,
          explanation: 'Sum the three simplified terms:',
          math: 'E = \\frac{1}{2} - \\frac{1}{\\sqrt{3}} - \\frac{1}{2} = -\\frac{1}{\\sqrt{3}} = -\\frac{\\sqrt{3}}{3}'
        }
      ],
      finalAnswer: 'E = -\\frac{1}{\\sqrt{3}} = -\\frac{\\sqrt{3}}{3}',
      verification: 'First and third terms cancel: $1/2 - 1/2 = 0$. Left with $-\\tan(30^\\circ) = -1/\\sqrt{3}$. Exact result.',
      trap: 'Watch the negative signs: $\\tan(-1470^\\circ) = -\\tan(1470^\\circ)$. Do not omit the leading negative sign.'
    },
    {
      id: 'm3-ex-3',
      title: 'Odd Multiples of $\\pi/2$ Allied Angle Transformation',
      problem: 'Simplify the multi-angle expression: $\\frac{\\sin(\\pi - \\theta) \\cos\\left(\\frac{\\pi}{2} + \\theta\\right) \\tan(2\\pi - \\theta)}{\\cot\\left(\\frac{3\\pi}{2} - \\theta\\right) \\sec(\\pi + \\theta) \\sin(-\\theta)}$.',
      given: ['Expression containing various allied angle transformations'],
      concept: 'Even multiples of $\\pi/2$ retain function names; odd multiples change functions to co-functions ($\\sin \\leftrightarrow \\cos$, $\\tan \\leftrightarrow \\cot$, $\\sec \\leftrightarrow \\csc$). Sign is determined by the quadrant of the original angle.',
      steps: [
        {
          stepNumber: 1,
          explanation: 'Evaluate each term in the numerator:',
          math: '\\sin(\\pi - \\theta) = \\sin\\theta, \\quad \\cos\\left(\\frac{\\pi}{2} + \\theta\\right) = -\\sin\\theta, \\quad \\tan(2\\pi - \\theta) = -\\tan\\theta'
        },
        {
          stepNumber: 2,
          explanation: 'Combine the numerator terms:',
          math: '\\text{Numerator} = (\\sin\\theta)(-\\sin\\theta)(-\\tan\\theta) = \\sin^2\\theta \\tan\\theta'
        },
        {
          stepNumber: 3,
          explanation: 'Evaluate each term in the denominator:',
          math: '\\cot\\left(\\frac{3\\pi}{2} - \\theta\\right) = \\tan\\theta, \\quad \\sec(\\pi + \\theta) = -\\sec\\theta, \\quad \\sin(-\\theta) = -\\sin\\theta'
        },
        {
          stepNumber: 4,
          explanation: 'Combine the denominator terms and divide:',
          math: '\\text{Denominator} = (\\tan\\theta)(-\\sec\\theta)(-\\sin\\theta) = \\tan\\theta \\sec\\theta \\sin\\theta'
        },
        {
          stepNumber: 5,
          explanation: 'Simplify the quotient:',
          math: '\\frac{\\sin^2\\theta \\tan\\theta}{\\tan\\theta \\sec\\theta \\sin\\theta} = \\frac{\\sin\\theta}{\\sec\\theta} = \\sin\\theta \\cos\\theta'
        }
      ],
      finalAnswer: '\\sin\\theta \\cos\\theta = \\frac{1}{2} \\sin(2\\theta)',
      verification: 'Test with $\\theta = 30^\\circ$: Numerator = $(1/2)(-1/2)(-1/\\sqrt{3}) = \\frac{1}{4\\sqrt{3}}$. Denominator = $(1/\\sqrt{3})(-2/\\sqrt{3})(-1/2) = \\frac{1}{3}$. Quotient = $\\frac{\\sqrt{3}}{4} = \\sin 30^\\circ \\cos 30^\\circ$. Exact match.',
      trap: 'Odd multiple of $\\pi/2$: $\\cos(\\pi/2 + \\theta) = -\\sin\\theta$ (negative because in Q-II, cosine is negative).'
    },
    {
      id: 'm3-ex-4',
      title: 'Determining the Domain and Range of a Rational Trig Function',
      problem: 'Find the domain and range of the function $f(x) = \\frac{1}{2 - \\sin 3x}$.',
      given: ['Function $f(x) = \\frac{1}{2 - \\sin 3x}$'],
      concept: 'For all real inputs $x$, $-1 \\le \\sin(3x) \\le 1$. The denominator $2 - \\sin 3x \\ge 2 - 1 = 1 &gt; 0$, so it never vanishes.',
      steps: [
        {
          stepNumber: 1,
          explanation: 'Find the domain by checking where denominator equals zero:',
          math: '2 - \\sin 3x = 0 \\iff \\sin 3x = 2'
        },
        {
          stepNumber: 2,
          explanation: 'Since the range of sine is $[-1, 1]$, $\\sin 3x = 2$ has no real solutions. Thus denominator is always non-zero:',
          math: '\\text{Domain} = \\mathbb{R} = (-\\infty, \\infty)'
        },
        {
          stepNumber: 3,
          explanation: 'Use the bounds $-1 \\le \\sin 3x \\le 1$ to bound the denominator:',
          math: '-1 \\le -\\sin 3x \\le 1 \\implies 2 - 1 \\le 2 - \\sin 3x \\le 2 + 1 \\implies 1 \\le 2 - \\sin 3x \\le 3'
        },
        {
          stepNumber: 4,
          explanation: 'Invert the inequality to obtain the range of $f(x)$:',
          math: '\\frac{1}{3} \\le \\frac{1}{2 - \\sin 3x} \\le \\frac{1}{1} \\implies \\text{Range} = \\left[\\frac{1}{3}, \\; 1\\right]'
        }
      ],
      finalAnswer: '\\text{Domain} = \\mathbb{R}, \quad \\text{Range} = \\left[\\frac{1}{3}, 1\\right]',
      verification: 'When $\\sin 3x = 1$, $f(x) = 1/(2-1) = 1$ (maximum). When $\\sin 3x = -1$, $f(x) = 1/(2-(-1)) = 1/3$ (minimum). Continuous on $[1/3, 1]$.',
      trap: 'Inverting inequalities reverses their direction: $1 \\le D \\le 3 \\implies 1 \\ge 1/D \\ge 1/3$.'
    },
    {
      id: 'm3-ex-5',
      title: 'Sum of Sines of Angles in Arithmetic Progression',
      problem: 'Evaluate the sum: $S = \\sin 10^\\circ + \\sin 20^\\circ + \\sin 30^\\circ + \\dots + \\sin 360^\\circ$.',
      given: ['Series of 36 sines with angles in AP, step $d = 10^\\circ$, from $10^\\circ$ to $360^\\circ$'],
      concept: 'Pairing method: $\\sin(360^\\circ - \\theta) = -\\sin\\theta$. Every term in the upper half cancels with a corresponding term in the lower half.',
      steps: [
        {
          stepNumber: 1,
          explanation: 'Pair terms from opposite ends using allied angle identity $\\sin(360^\\circ - x) = -\\sin x$:',
          math: '\\sin(350^\\circ) = \\sin(360^\\circ - 10^\\circ) = -\\sin 10^\\circ \\implies \\sin 10^\\circ + \\sin 350^\\circ = 0'
        },
        {
          stepNumber: 2,
          explanation: 'Observe that for every $k \\in \\{1, 2, \\dots, 17\\}$:',
          math: '\\sin(k \\times 10^\\circ) + \\sin((36 - k) \\times 10^\\circ) = 0'
        },
        {
          stepNumber: 3,
          explanation: 'Examine the unpaired middle and end terms:',
          math: '\\sin 180^\\circ = 0 \\quad \\text{and} \\quad \\sin 360^\\circ = 0'
        },
        {
          stepNumber: 4,
          explanation: 'Sum all paired and unpaired terms:',
          math: 'S = 0 + 0 + \\dots + 0 = 0'
        }
      ],
      finalAnswer: 'S = 0',
      verification: 'By symmetry around the unit circle, the sum of coordinates of 36 equally spaced points is the centroid of a regular 36-gon centered at the origin, which is $(0,0)$. Thus $S = 0$.',
      trap: 'Do not attempt to use compound angle formulas when circular symmetry provides an immediate zero.'
    }
  ];

  return (
    <div className="space-y-8 sm:space-y-10 text-white font-sans">
      <div className="space-y-2 border-b border-white/10 pb-6">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30">
            Module 03 • Quadrants, ASTC &amp; Allied Angles
          </span>
          <span className="text-xs font-mono text-white/40">25 Mins Read</span>
        </div>
        <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white font-heading">
          Signs, Standard Values, Domain and Range
        </h2>
        <p className="text-xs sm:text-sm text-white/60 max-w-3xl leading-relaxed">
          Master the ASTC quadrant sign rules, allied angle reduction algorithm <InlineMath math="(n\pi/2 \pm 	heta)" />, standard trigonometric tables, and exact domains, ranges, and asymptotes.
        </p>
      </div>

      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">01</span>
          <h3>The ASTC Rule for Quadrant Signs</h3>
        </div>
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          The signs of the trigonometric functions depend entirely on the signs of <InlineMath math="x" /> and <InlineMath math="y" /> coordinates in the Cartesian plane. The mnemonic <strong className="text-amber-300 font-mono">ASTC ("All Silver Tea Cups")</strong> summarizes which ratios are positive in each quadrant:
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-amber-500/30 space-y-1 text-center">
            <span className="text-amber-400 font-bold block text-sm">Quadrant I (A)</span>
            <span className="text-emerald-400 font-bold block">ALL Positive</span>
            <span className="text-white/40 text-[10px]">0 to <InlineMath math="\\pi/2" /> (<InlineMath math="x>0, y>0" />)</span>
          </div>
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-cyan-500/30 space-y-1 text-center">
            <span className="text-cyan-400 font-bold block text-sm">Quadrant II (S)</span>
            <span className="text-emerald-400 font-bold block">SINE &amp; Csc Positive</span>
            <span className="text-white/40 text-[10px]"><InlineMath math="\\pi/2" /> to <InlineMath math="\\pi" /> (<InlineMath math="x<0, y>0" />)</span>
          </div>
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-purple-500/30 space-y-1 text-center">
            <span className="text-purple-400 font-bold block text-sm">Quadrant III (T)</span>
            <span className="text-emerald-400 font-bold block">TAN &amp; Cot Positive</span>
            <span className="text-white/40 text-[10px]"><InlineMath math="\\pi" /> to <InlineMath math="3\\pi/2" /> (<InlineMath math="x<0, y<0" />)</span>
          </div>
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-rose-500/30 space-y-1 text-center">
            <span className="text-rose-400 font-bold block text-sm">Quadrant IV (C)</span>
            <span className="text-emerald-400 font-bold block">COS &amp; Sec Positive</span>
            <span className="text-white/40 text-[10px]"><InlineMath math="3\\pi/2" /> to <InlineMath math="2\\pi" /> (<InlineMath math="x>0, y<0" />)</span>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">02</span>
          <h3>Allied Angles Reduction Algorithm: <InlineMath math="(n \\times \\frac{\\pi}{2} \\pm \\theta)" /></h3>
        </div>
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          Angles of the form <InlineMath math="n \\frac{\\pi}{2} \\pm \\theta" /> (where <InlineMath math="n \\in \\mathbb{Z}" /> and <InlineMath math="\\theta" /> is acute) are called <strong className="text-white">allied angles</strong>. Their trigonometric values are evaluated by a universal two-step rule:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-[#090D22] border border-white/5 space-y-2">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase">Rule 1: Function Conversion</span>
            <ul className="text-xs text-white/70 space-y-1 list-disc pl-5">
              <li>If <strong className="text-white"><InlineMath math="n" /> is EVEN</strong>: The trigonometric function remains <strong className="text-amber-300">UNCHANGED</strong> (<InlineMath math="\\sin \\to \\sin, \\cos \\to \\cos" />).</li>
              <li>If <strong className="text-white"><InlineMath math="n" /> is ODD</strong>: The function flips to its <strong className="text-cyan-300">CO-FUNCTION</strong> (<InlineMath math="\\sin \\leftrightarrow \\cos, \\tan \\leftrightarrow \\cot, \\sec \\leftrightarrow \\csc" />).</li>
            </ul>
          </div>
          <div className="p-4 rounded-xl bg-[#090D22] border border-white/5 space-y-2">
            <span className="text-xs font-mono font-bold text-cyan-400 uppercase">Rule 2: Quadrant Sign</span>
            <p className="text-xs text-white/70 leading-relaxed">
              Determine the quadrant in which the angle <InlineMath math="n \\frac{\\pi}{2} \\pm \\theta" /> lies (assuming <InlineMath math="\\theta" /> is an acute angle). The sign (<InlineMath math="+" /> or <InlineMath math="-" />) is the sign of the <strong className="text-white">ORIGINAL function</strong> in that quadrant.
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">03</span>
          <h3>Domain, Range, and Asymptotic Behavior</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs font-mono text-left border-collapse border border-white/10 rounded-xl overflow-hidden">
            <thead className="bg-white/5 text-amber-400 uppercase">
              <tr>
                <th className="p-2.5 border-b border-white/10">Function</th>
                <th className="p-2.5 border-b border-white/10">Domain</th>
                <th className="p-2.5 border-b border-white/10">Range</th>
                <th className="p-2.5 border-b border-white/10">Period</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-white/80">
              <tr>
                <td className="p-2 font-bold text-white"><InlineMath math="\\sin x" /></td>
                <td className="p-2"><InlineMath math="\\mathbb{R}" /></td>
                <td className="p-2"><InlineMath math="[-1, 1]" /></td>
                <td className="p-2 text-amber-300"><InlineMath math="2\\pi" /></td>
              </tr>
              <tr>
                <td className="p-2 font-bold text-white"><InlineMath math="\\cos x" /></td>
                <td className="p-2"><InlineMath math="\\mathbb{R}" /></td>
                <td className="p-2"><InlineMath math="[-1, 1]" /></td>
                <td className="p-2 text-amber-300"><InlineMath math="2\\pi" /></td>
              </tr>
              <tr>
                <td className="p-2 font-bold text-white"><InlineMath math="\\tan x" /></td>
                <td className="p-2"><InlineMath math="\\mathbb{R} \\setminus \\{(2k+1)\\pi/2\\}" /></td>
                <td className="p-2"><InlineMath math="(-\\infty, \\infty)" /></td>
                <td className="p-2 text-amber-300"><InlineMath math="\\pi" /></td>
              </tr>
              <tr>
                <td className="p-2 font-bold text-white"><InlineMath math="\\csc x" /></td>
                <td className="p-2"><InlineMath math="\\mathbb{R} \\setminus \\{k\\pi\\}" /></td>
                <td className="p-2"><InlineMath math="(-\\infty, -1] \\cup [1, \\infty)" /></td>
                <td className="p-2 text-amber-300"><InlineMath math="2\\pi" /></td>
              </tr>
              <tr>
                <td className="p-2 font-bold text-white"><InlineMath math="\\sec x" /></td>
                <td className="p-2"><InlineMath math="\\mathbb{R} \\setminus \\{(2k+1)\\pi/2\\}" /></td>
                <td className="p-2"><InlineMath math="(-\\infty, -1] \\cup [1, \\infty)" /></td>
                <td className="p-2 text-amber-300"><InlineMath math="2\\pi" /></td>
              </tr>
              <tr>
                <td className="p-2 font-bold text-white"><InlineMath math="\\cot x" /></td>
                <td className="p-2"><InlineMath math="\\mathbb{R} \\setminus \\{k\\pi\\}" /></td>
                <td className="p-2"><InlineMath math="(-\\infty, \\infty)" /></td>
                <td className="p-2 text-amber-300"><InlineMath math="\\pi" /></td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2 text-cyan-400 font-heading font-bold text-sm sm:text-base">
          <Sparkles className="w-5 h-5 text-cyan-400" />
          <h3>Interactive Laboratory: Quadrant Values &amp; ASTC Explorer</h3>
        </div>
        <QuadrantValuesExplorer />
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
            <strong className="text-rose-300 block">Trap 1: Checking the Sign of the Resulting Function</strong>
            <p className="text-white/60">
              In <InlineMath math="\\sin(\\pi/2 + \\theta) = \\cos\\theta" />, the positive sign comes from the <strong className="text-white">SINE</strong> function in Quadrant II, NOT from the cosine function! Always check the sign of the original expression.
            </p>
          </div>
          <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
            <strong className="text-rose-300 block">Trap 2: Range Discontinuity of Secant &amp; Cosecant</strong>
            <p className="text-white/60">
              The range of <InlineMath math="\\sec x" /> and <InlineMath math="\\csc x" /> has an open gap: values strictly between <InlineMath math="-1" /> and <InlineMath math="1" /> (<InlineMath math="(-1, 1)" />) are impossible! Equations like <InlineMath math="\\sec x = 0.5" /> have NO solutions.
            </p>
          </div>
        </div>
      </section>

      <section className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-amber-500/10 via-[#090D22] to-cyan-500/10 border border-white/10 space-y-3">
        <div className="flex items-center gap-2 text-amber-400 font-bold text-xs sm:text-sm font-heading">
          <Lightbulb className="w-4 h-4 text-amber-400" />
          <h4>Module 03 Summary &amp; Essential Formulas</h4>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] font-mono text-center">
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-amber-400 block font-bold">ASTC Mnemonic</span>
            <span>All-Sin-Tan-Cos</span>
          </div>
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-amber-400 block font-bold">Even <InlineMath math="n" /> (<InlineMath math="n\\pi \\pm \\theta" />)</span>
            <span>Retains Function</span>
          </div>
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-amber-400 block font-bold">Odd <InlineMath math="n" /> (<InlineMath math="(2k+1)\\frac{\\pi}{2}" />)</span>
            <span>Co-Function Flip</span>
          </div>
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-amber-400 block font-bold">Tangent Period</span>
            <InlineMath math="T = \\pi" />
          </div>
        </div>
      </section>
    </div>
  );
}
