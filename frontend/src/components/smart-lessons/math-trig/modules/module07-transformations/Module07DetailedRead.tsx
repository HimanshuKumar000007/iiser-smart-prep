import React from 'react';
import { BookOpen, Sparkles, AlertTriangle, CheckCircle2, ArrowRight, Lightbulb, Compass, Zap, Repeat } from 'lucide-react';
import { InlineMath, BlockMath, FormattedMathText } from '../../MathView';
import { SolvedExampleCard, SolvedExampleData } from '../../SolvedExampleCard';
import { ExpressionTransformationStudio } from './ExpressionTransformationStudio';

export function Module07DetailedRead() {
  const examples: SolvedExampleData[] = [
    {
      id: 'm7-ex-1',
      title: 'Applying Product-to-Sum Transformation to Triple Product',
      problem: 'Evaluate the exact numerical value of the product: $P = \\sin 20^\\circ \\sin 40^\\circ \\sin 60^\\circ \\sin 80^\\circ$.',
      given: ['Product of four sines: $20^\\circ, 40^\\circ, 60^\\circ, 80^\\circ$'],
      concept: 'Substitute standard value $\\sin 60^\\circ = \\frac{\\sqrt{3}}{2}$. Apply $2\\sin A \\sin B = \\cos(A - B) - \\cos(A + B)$ to the remaining terms.',
      steps: [
        {
          stepNumber: 1,
          explanation: 'Extract $\\sin 60^\\circ = \\frac{\\sqrt{3}}{2}$ and group the extreme terms:',
          math: 'P = \\frac{\\sqrt{3}}{2} \\sin 20^\\circ \\cdot \\frac{1}{2} [2\\sin 80^\\circ \\sin 40^\\circ]'
        },
        {
          stepNumber: 2,
          explanation: 'Apply the product-to-sum identity $2\\sin A \\sin B = \\cos(A - B) - \\cos(A + B)$:',
          math: '2\\sin 80^\\circ \\sin 40^\\circ = \\cos(80^\\circ - 40^\\circ) - \\cos(80^\\circ + 40^\\circ) = \\cos 40^\\circ - \\cos 120^\\circ'
        },
        {
          stepNumber: 3,
          explanation: 'Substitute $\\cos 120^\\circ = -\\frac{1}{2}$:',
          math: '\\cos 40^\\circ - \\left(-\\frac{1}{2}\\right) = \\cos 40^\\circ + \\frac{1}{2}'
        },
        {
          stepNumber: 4,
          explanation: 'Multiply through by $\\sin 20^\\circ$:',
          math: 'P = \\frac{\\sqrt{3}}{4} \\sin 20^\\circ \\left[\\cos 40^\\circ + \\frac{1}{2}\\right] = \\frac{\\sqrt{3}}{8} [2\\cos 40^\\circ \\sin 20^\\circ + \\sin 20^\\circ]'
        },
        {
          stepNumber: 5,
          explanation: 'Transform $2\\cos 40^\\circ \\sin 20^\\circ = \\sin(40^\\circ + 20^\\circ) - \\sin(40^\\circ - 20^\\circ) = \\sin 60^\\circ - \\sin 20^\\circ$:',
          math: 'P = \\frac{\\sqrt{3}}{8} [(\\sin 60^\\circ - \\sin 20^\\circ) + \\sin 20^\\circ] = \\frac{\\sqrt{3}}{8} \\sin 60^\\circ = \\frac{\\sqrt{3}}{8} \\left(\\frac{\\sqrt{3}}{2}\\right) = \\frac{3}{16}'
        }
      ],
      finalAnswer: 'P = \\frac{3}{16}',
      verification: 'Using the identity $\\sin\\theta \\sin(60^\\circ-\\theta) \\sin(60^\\circ+\\theta) = \\frac{1}{4}\\sin 3\\theta$ with $\\theta = 20^\\circ$: $\\frac{\\sqrt{3}}{2} \\times \\left(\\frac{1}{4}\\sin 60^\\circ\\right) = \\frac{\\sqrt{3}}{2} \\times \\frac{\\sqrt{3}}{8} = \\frac{3}{16}$. Exact agreement.',
      trap: 'Watch the product-to-sum identity for two sines: $2\\sin A \\sin B = \\cos(A - B) - \\cos(A + B)$. The subtraction order $\\cos(A-B) - \\cos(A+B)$ is critical.'
    },
    {
      id: 'm7-ex-2',
      title: 'Sum-to-Product Ratio Simplification',
      problem: 'Prove the identity: $\\frac{\\sin 5x + \\sin 3x}{\\cos 5x + \\cos 3x} = \\tan 4x$.',
      given: ['LHS $= \\frac{\\sin 5x + \\sin 3x}{\\cos 5x + \\cos 3x}$'],
      concept: 'Sum-to-product identities: $\\sin C + \\sin D = 2\\sin\\frac{C+D}{2}\\cos\\frac{C-D}{2}$ and $\\cos C + \\cos D = 2\\cos\\frac{C+D}{2}\\cos\\frac{C-D}{2}$.',
      steps: [
        {
          stepNumber: 1,
          explanation: 'Transform the numerator using $\\sin C + \\sin D$:',
          math: '\\sin 5x + \\sin 3x = 2\\sin\\left(\\frac{5x + 3x}{2}\\right)\\cos\\left(\\frac{5x - 3x}{2}\\right) = 2\\sin(4x)\\cos(x)'
        },
        {
          stepNumber: 2,
          explanation: 'Transform the denominator using $\\cos C + \\cos D$:',
          math: '\\cos 5x + \\cos 3x = 2\\cos\\left(\\frac{5x + 3x}{2}\\right)\\cos\\left(\\frac{5x - 3x}{2}\\right) = 2\\cos(4x)\\cos(x)'
        },
        {
          stepNumber: 3,
          explanation: 'Form the quotient and cancel the common factor $2\\cos x$:',
          math: '\\frac{2\\sin(4x)\\cos(x)}{2\\cos(4x)\\cos(x)} = \\frac{\\sin 4x}{\\cos 4x} = \\tan 4x'
        }
      ],
      finalAnswer: '\\text{LHS} = \\tan 4x \\quad \\text{(Identity Proved)}',
      verification: 'For $x = \\pi/16$: $\\tan(4x) = \\tan(\\pi/4) = 1$. The LHS evaluated at $\\pi/16$ equals 1 by symmetry. Holds identically.',
      trap: 'Do not cancel individual terms like $\\frac{\\sin 5x}{\\cos 5x}$ across an addition sign. Transformations to products are mandatory before canceling.'
    },
    {
      id: 'm7-ex-3',
      title: 'Auxiliary Angle Transformation: $a\\sin x + b\\cos x$',
      problem: 'Express $f(x) = 3\\sin x - 4\\cos x$ in harmonic auxiliary form $R\\sin(x - \\phi)$, and find its maximum and minimum values.',
      given: ['$f(x) = 3\\sin x - 4\\cos x$'],
      concept: '$a\\sin x + b\\cos x = R\\sin(x + \\phi)$ where $R = \\sqrt{a^2 + b^2}$, $\\cos\\phi = a/R$, $\\sin\\phi = b/R$. Range is $[-R, R]$.',
      steps: [
        {
          stepNumber: 1,
          explanation: 'Compute the resultant amplitude $R$:',
          math: 'R = \\sqrt{a^2 + b^2} = \\sqrt{3^2 + (-4)^2} = \\sqrt{9 + 16} = \\sqrt{25} = 5'
        },
        {
          stepNumber: 2,
          explanation: 'Multiply and divide the expression by $R = 5$:',
          math: 'f(x) = 5 \\left[\\frac{3}{5}\\sin x - \\frac{4}{5}\\cos x\\right]'
        },
        {
          stepNumber: 3,
          explanation: 'Define phase angle $\\phi$ such that $\\cos\\phi = 3/5$ and $\\sin\\phi = 4/5$ (so $\\tan\\phi = 4/3$):',
          math: 'f(x) = 5 [\\sin x \\cos\\phi - \\cos x \\sin\\phi] = 5\\sin(x - \\phi)'
        },
        {
          stepNumber: 4,
          explanation: 'Determine the extrema from the bounds of the sine function $-1 \\le \\sin(x - \\phi) \\le 1$:',
          math: 'f_{\\text{max}} = 5(1) = 5, \\quad f_{\\text{min}} = 5(-1) = -5'
        }
      ],
      finalAnswer: 'f(x) = 5\\sin(x - \\phi) \\text{ where } \\tan\\phi = \\frac{4}{3}, \\quad f_{\\text{max}} = 5, \\quad f_{\\text{min}} = -5',
      verification: 'Range formula: $[-\\sqrt{3^2+(-4)^2}, \\sqrt{3^2+(-4)^2}] = [-5, 5]$. Matches immediately.',
      trap: 'The maximum of $3\\sin x - 4\\cos x$ is NOT $3 - (-4) = 7$. Sine and cosine cannot attain their individual extrema at the same $x$!'
    },
    {
      id: 'm7-ex-4',
      title: 'Extremum of Quadratic Trigonometric Polynomial',
      problem: 'Find the maximum and minimum values of the function $f(x) = \\cos^2 x - 4\\cos x + 7$ for all real $x$.',
      given: ['$f(x) = \\cos^2 x - 4\\cos x + 7$'],
      concept: 'Let $t = \\cos x$ where $t \\in [-1, 1]$. Complete the square to find extrema over the restricted interval.',
      steps: [
        {
          stepNumber: 1,
          explanation: 'Complete the square in terms of $t = \\cos x$:',
          math: 'f(t) = t^2 - 4t + 7 = (t - 2)^2 - 4 + 7 = (t - 2)^2 + 3'
        },
        {
          stepNumber: 2,
          explanation: 'Analyze the domain constraint $t \\in [-1, 1]$:',
          math: '-1 \\le t \\le 1 \\implies -3 \\le t - 2 \\le -1'
        },
        {
          stepNumber: 3,
          explanation: 'Square the restricted range to find extreme values:',
          math: '1 \\le (t - 2)^2 \\le 9 \\implies 1 + 3 \\le (t - 2)^2 + 3 \\le 9 + 3 \\implies 4 \\le f(x) \\le 12'
        }
      ],
      finalAnswer: 'f_{\\text{max}} = 12 \\quad (\\text{at } \\cos x = -1), \\quad f_{\\text{min}} = 4 \\quad (\\text{at } \\cos x = 1)',
      verification: 'At $\\cos x = -1$: $(-1)^2 - 4(-1) + 7 = 1 + 4 + 7 = 12$. At $\\cos x = 1$: $1 - 4 + 7 = 4$. Exact match.',
      trap: 'Do not claim the minimum is 3 at $t = 2$. $t = \\cos x$ can NEVER equal 2! The vertex lies outside the domain $[-1, 1]$.'
    },
    {
      id: 'm7-ex-5',
      title: 'Four-Cosine Summation via Sum-to-Product Pairings',
      problem: 'Simplify the sum: $S = \\cos x + \\cos 3x + \\cos 5x + \\cos 7x$.',
      given: ['Sum of 4 cosines with angles in AP: $x, 3x, 5x, 7x$'],
      concept: 'Pair extreme terms $(x, 7x)$ and inner terms $(3x, 5x)$ using $\\cos C + \\cos D = 2\\cos\\frac{C+D}{2}\\cos\\frac{C-D}{2}$.',
      steps: [
        {
          stepNumber: 1,
          explanation: 'Pair terms symmetrically:',
          math: 'S = (\\cos 7x + \\cos x) + (\\cos 5x + \\cos 3x)'
        },
        {
          stepNumber: 2,
          explanation: 'Apply sum-to-product formula to each pair:',
          math: '\\cos 7x + \\cos x = 2\\cos(4x)\\cos(3x), \\quad \\cos 5x + \\cos 3x = 2\\cos(4x)\\cos(x)'
        },
        {
          stepNumber: 3,
          explanation: 'Factor out the common term $2\\cos 4x$:',
          math: 'S = 2\\cos(4x) [\\cos 3x + \\cos x]'
        },
        {
          stepNumber: 4,
          explanation: 'Apply sum-to-product formula again to the bracketed term:',
          math: '\\cos 3x + \\cos x = 2\\cos(2x)\\cos(x)'
        },
        {
          stepNumber: 5,
          explanation: 'Multiply factors together:',
          math: 'S = 2\\cos(4x) \\cdot [2\\cos(2x)\\cos(x)] = 4\\cos(x)\\cos(2x)\\cos(4x)'
        }
      ],
      finalAnswer: 'S = 4\\cos x \\cos 2x \\cos 4x',
      verification: 'For $x = 0$: $S = 1 + 1 + 1 + 1 = 4$. Product RHS $= 4(1)(1)(1) = 4$. For $x = \\pi/4$: $S = \\cos(\\pi/4) + \\cos(3\\pi/4) + \\cos(5\\pi/4) + \\cos(7\\pi/4) = 0$. $\\cos(4x) = \\cos\\pi = -1$, but $\\cos(2x) = \\cos(\\pi/2) = 0$, so RHS $= 0$. Verified.',
      trap: 'Do not pair adjacent terms $(x, 3x)$ and $(5x, 7x)$; that yields $\\cos 2x$ and $\\cos 6x$, which do not share a common factor.'
    }
  ];

  return (
    <div className="space-y-8 sm:space-y-10 text-white font-sans">
      <div className="space-y-2 border-b border-white/10 pb-6">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30">
            Module 07 • Expression Transformation &amp; Auxiliary Angles
          </span>
          <span className="text-xs font-mono text-white/40">25 Mins Read</span>
        </div>
        <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white font-heading">
          Transformation of Trigonometric Expressions
        </h2>
        <p className="text-xs sm:text-sm text-white/60 max-w-3xl leading-relaxed">
          Master the bilateral transformation highway: Product-to-Sum, Sum-to-Product (C-D formulas), and the harmonic auxiliary angle transformation <InlineMath math="a\sin x + b\cos x = R\sin(x+\phi)" /> with global extremum analysis.
        </p>
      </div>

      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">01</span>
          <h3>Product-to-Sum Formulas</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-[#090D22] border border-white/5 space-y-2">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase">Sine-Cosine Products</span>
            <BlockMath math="2\\sin A \\cos B = \\sin(A + B) + \\sin(A - B)" />
            <BlockMath math="2\\cos A \\sin B = \\sin(A + B) - \\sin(A - B)" />
          </div>
          <div className="p-4 rounded-xl bg-[#090D22] border border-white/5 space-y-2">
            <span className="text-xs font-mono font-bold text-cyan-400 uppercase">Cosine &amp; Sine Products</span>
            <BlockMath math="2\\cos A \\cos B = \\cos(A + B) + \\cos(A - B)" />
            <BlockMath math="2\\sin A \\sin B = \\cos(A - B) - \\cos(A + B)" />
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">02</span>
          <h3>Sum-to-Product (C &amp; D) Formulas</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-[#090D22] border border-white/5 space-y-2">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase">Sine Sum &amp; Difference</span>
            <BlockMath math="\\sin C + \\sin D = 2\\sin\\frac{C+D}{2}\\cos\\frac{C-D}{2}" />
            <BlockMath math="\\sin C - \\sin D = 2\\cos\\frac{C+D}{2}\\sin\\frac{C-D}{2}" />
          </div>
          <div className="p-4 rounded-xl bg-[#090D22] border border-white/5 space-y-2">
            <span className="text-xs font-mono font-bold text-cyan-400 uppercase">Cosine Sum &amp; Difference</span>
            <BlockMath math="\\cos C + \\cos D = 2\\cos\\frac{C+D}{2}\\cos\\frac{C-D}{2}" />
            <BlockMath math="\\cos C - \\cos D = -2\\sin\\frac{C+D}{2}\\sin\\frac{C-D}{2}" />
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">03</span>
          <h3>The Harmonic Auxiliary Transformation: <InlineMath math="a\\sin x + b\\cos x" /></h3>
        </div>
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          Any linear combination of sine and cosine of the same frequency can be collapsed into a single phase-shifted sinusoid:
        </p>
        <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-500/10 via-[#0D0B1C] to-cyan-500/10 border border-white/10 space-y-2 text-center">
          <BlockMath math="a\\sin x + b\\cos x = R\\sin(x + \\phi) \\quad \\text{where } R = \\sqrt{a^2 + b^2}, \\; \\tan\\phi = \\frac{b}{a}" />
          <p className="text-xs text-amber-200/80 font-mono">
            Global Extrema: <InlineMath math="\\quad -\\sqrt{a^2 + b^2} \\le a\\sin x + b\\cos x \\le \\sqrt{a^2 + b^2}" />
          </p>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2 text-cyan-400 font-heading font-bold text-sm sm:text-base">
          <Sparkles className="w-5 h-5 text-cyan-400" />
          <h3>Interactive Laboratory: Expression Transformation Studio</h3>
        </div>
        <ExpressionTransformationStudio />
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
            <strong className="text-rose-300 block">Trap 1: The Negative Sign in <InlineMath math="\cos C - \cos D" /></strong>
            <p className="text-white/60">
              <InlineMath math="\\cos C - \\cos D = -2\\sin\\frac{C+D}{2}\\sin\\frac{C-D}{2} = 2\\sin\\frac{C+D}{2}\\sin\\frac{D-C}{2}" />. Omitting the negative sign or failing to invert <InlineMath math="C-D" /> to <InlineMath math="D-C" /> is the single most common error on tests.
            </p>
          </div>
          <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
            <strong className="text-rose-300 block">Trap 2: Extrema of Sines with Different Frequencies</strong>
            <p className="text-white/60">
              The formula <InlineMath math="\\sqrt{a^2+b^2}" /> applies <strong className="text-white">ONLY</strong> when the angular frequencies match (<InlineMath math="a\\sin\\omega x + b\\cos\\omega x" />). For <InlineMath math="3\\sin x + 4\\cos 2x" />, the frequencies differ, so the formula does NOT apply.
            </p>
          </div>
        </div>
      </section>

      <section className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-amber-500/10 via-[#090D22] to-cyan-500/10 border border-white/10 space-y-3">
        <div className="flex items-center gap-2 text-amber-400 font-bold text-xs sm:text-sm font-heading">
          <Lightbulb className="w-4 h-4 text-amber-400" />
          <h4>Module 07 Summary &amp; Essential Formulas</h4>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] font-mono text-center">
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-amber-400 block font-bold">Sum to Product</span>
            <span><InlineMath math="C, D \\to \\frac{C\\pm D}{2}" /></span>
          </div>
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-amber-400 block font-bold">Auxiliary Amplitude</span>
            <span><InlineMath math="R = \\sqrt{a^2+b^2}" /></span>
          </div>
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-amber-400 block font-bold">Extrema Range</span>
            <span><InlineMath math="[-R, R]" /></span>
          </div>
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-amber-400 block font-bold"><InlineMath math="\\cos C - \\cos D" /></span>
            <span><InlineMath math="-2\\sin\\sin" /></span>
          </div>
        </div>
      </section>
    </div>
  );
}
