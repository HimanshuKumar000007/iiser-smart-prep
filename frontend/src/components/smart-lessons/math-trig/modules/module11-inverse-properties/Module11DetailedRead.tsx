import React from 'react';
import { BookOpen, Sparkles, AlertTriangle, CheckCircle2, ArrowRight, Lightbulb, Compass, Zap, Link } from 'lucide-react';
import { InlineMath, BlockMath, FormattedMathText } from '../../MathView';
import { SolvedExampleCard, SolvedExampleData } from '../../SolvedExampleCard';
import { InversePropertiesExplorer } from './InversePropertiesExplorer';

export function Module11DetailedRead() {
  const examples: SolvedExampleData[] = [
    {
      id: 'm11-ex-1',
      title: 'Applying Complementary Pair Identities',
      problem: 'If $\\arcsin x + \\arcsin y = \\frac{2\\pi}{3}$, find the value of $\\arccos x + \\arccos y$.',
      given: ['$\\arcsin x + \\arcsin y = \\frac{2\\pi}{3}$'],
      concept: 'Complementary pair identities: $\\arcsin t + \\arccos t = \\frac{\\pi}{2}$ for all $t \\in [-1, 1]$.',
      steps: [
        {
          stepNumber: 1,
          explanation: 'Express $\\arccos x$ and $\\arccos y$ in terms of their complementary arcsines:',
          math: '\\arccos x = \\frac{\\pi}{2} - \\arcsin x, \\quad \\arccos y = \\frac{\\pi}{2} - \\arcsin y'
        },
        {
          stepNumber: 2,
          explanation: 'Sum the two arccosine expressions:',
          math: '\\arccos x + \\arccos y = \\left(\\frac{\\pi}{2} - \\arcsin x\\right) + \\left(\\frac{\\pi}{2} - \\arcsin y\\right) = \\pi - (\\arcsin x + \\arcsin y)'
        },
        {
          stepNumber: 3,
          explanation: 'Substitute the given value $\\frac{2\\pi}{3}$:',
          math: '\\arccos x + \\arccos y = \\pi - \\frac{2\\pi}{3} = \\frac{\\pi}{3}'
        }
      ],
      finalAnswer: '\\arccos x + \\arccos y = \\frac{\\pi}{3}',
      verification: 'If $x = y = \\sqrt{3}/2$: $\\arcsin(\\sqrt{3}/2) = \\pi/3 \\implies \\pi/3 + \\pi/3 = 2\\pi/3$. Then $\\arccos(\\sqrt{3}/2) = \\pi/6 \\implies \\pi/6 + \\pi/6 = \\pi/3$. Matches perfectly.',
      trap: 'Do not attempt to solve for individual variables $x$ and $y$. The complementary identity provides an immediate global substitution.'
    },
    {
      id: 'm11-ex-2',
      title: 'Sum of Arctangents with $xy > 1$ Branch Correction',
      problem: 'Evaluate the exact value of $\\arctan 2 + \\arctan 3$.',
      given: ['$x = 2$, $y = 3$'],
      concept: 'Since $x > 0, y > 0,$ and $xy = 2 \\times 3 = 6 > 1$, the sum exceeds $\\pi/2$, so the branch correction formula is $\\pi + \\arctan\\frac{x+y}{1-xy}$.',
      steps: [
        {
          stepNumber: 1,
          explanation: 'Check the branch condition for $x = 2, y = 3$:',
          math: 'x > 0, \\; y > 0, \\quad xy = 2 \\times 3 = 6 > 1'
        },
        {
          stepNumber: 2,
          explanation: 'Since $xy > 1$, apply the corrected addition formula:',
          math: '\\arctan x + \\arctan y = \\pi + \\arctan\\left(\\frac{x + y}{1 - xy}\\right)'
        },
        {
          stepNumber: 3,
          explanation: 'Substitute $x = 2$ and $y = 3$:',
          math: '\\pi + \\arctan\\left(\\frac{2 + 3}{1 - 2 \\times 3}\\right) = \\pi + \\arctan\\left(\\frac{5}{-5}\\right) = \\pi + \\arctan(-1)'
        },
        {
          stepNumber: 4,
          explanation: 'Evaluate $\\arctan(-1) = -\\frac{\\pi}{4}$:',
          math: '\\pi + \\left(-\\frac{\\pi}{4}\\right) = \\frac{3\\pi}{4}'
        }
      ],
      finalAnswer: '\\arctan 2 + \\arctan 3 = \\frac{3\\pi}{4}',
      verification: 'Since $2 > 1$ and $3 > 1$, $\\arctan 2 > \\pi/4$ and $\\arctan 3 > \\pi/4$. Thus the sum must be greater than $\\pi/2$. $\\frac{3\\pi}{4} = 135^\\circ > 90^\\circ$. If we forgot $\\pi$, we would get $-\\pi/4$, which is absurd for the sum of two positive acute angles!',
      trap: 'Omitting $\\pi$ when $xy > 1$ leads to $-\\pi/4$, which is impossible because adding two positive angles cannot yield a negative result.'
    },
    {
      id: 'm11-ex-3',
      title: 'Piecewise Evaluation of $\\cos^{-1}(\\cos x)$ for Large Argument',
      problem: 'Evaluate the exact value of $\\arccos(\\cos 10)$ where 10 is measured in radians.',
      given: ['Argument $x = 10$ radians'],
      concept: 'Identify the multiple of $\\pi$ close to 10. $3\\pi \\approx 9.42$ and $4\\pi \\approx 12.57$. $10 \\in [3\\pi, 4\\pi]$. In this branch, $\\arccos(\\cos x) = 4\\pi - x$.',
      steps: [
        {
          stepNumber: 1,
          explanation: 'Estimate the numerical value of 10 relative to multiples of $\\pi$ ($3.14159$):',
          math: '3\\pi \\approx 9.4248, \\quad 4\\pi \\approx 12.5664 \\implies 3\\pi < 10 < 4\\pi'
        },
        {
          stepNumber: 2,
          explanation: 'Rewrite 10 in terms of the nearest even multiple of $\\pi$ ($4\\pi$):',
          math: '\\cos(10) = \\cos(4\\pi - 10)'
        },
        {
          stepNumber: 3,
          explanation: 'Check if $4\\pi - 10$ lies within the principal range $[0, \\pi]$:',
          math: '4\\pi - 10 \\approx 12.5664 - 10 = 2.5664 \\in [0, \\pi] \\quad \\checkmark'
        },
        {
          stepNumber: 4,
          explanation: 'Conclude the value from the principal definition:',
          math: '\\arccos(\\cos 10) = 4\\pi - 10'
        }
      ],
      finalAnswer: '\\arccos(\\cos 10) = 4\\pi - 10 \\approx 2.5664 \\text{ rad}',
      verification: '$\\cos(4\\pi - 10) = \\cos(10) \\approx -0.83907$. $\\arccos(-0.83907) \\approx 2.5664$ rad. Exact match.',
      trap: 'Do not write $10 - 3\\pi$ or $10$. Both values lie outside $[0, \\pi]$. Cosine reflection is always centered at even multiples of $\\pi$.'
    },
    {
      id: 'm11-ex-4',
      title: 'Solving an Inverse Trigonometric Equation',
      problem: 'Solve for $x$: $\\arctan(x - 1) + \\arctan(x) + \\arctan(x + 1) = \\arctan(3x)$.',
      given: ['$\\arctan(x - 1) + \\arctan(x) + \\arctan(x + 1) = \\arctan(3x)$'],
      concept: 'Group symmetric terms $\\arctan(x - 1) + \\arctan(x + 1)$ and apply sum formula.',
      steps: [
        {
          stepNumber: 1,
          explanation: 'Combine $\\arctan(x - 1) + \\arctan(x + 1)$ on the LHS and transpose $\\arctan(x)$ to the RHS:',
          math: '\\arctan(x - 1) + \\arctan(x + 1) = \\arctan(3x) - \\arctan(x)'
        },
        {
          stepNumber: 2,
          explanation: 'Apply arctangent addition and subtraction formulas to both sides:',
          math: '\\arctan\\left(\\frac{(x-1) + (x+1)}{1 - (x-1)(x+1)}\\right) = \\arctan\\left(\\frac{3x - x}{1 + (3x)(x)}\\right)'
        },
        {
          stepNumber: 3,
          explanation: 'Simplify inside both arctangent operators:',
          math: '\\frac{2x}{1 - (x^2 - 1)} = \\frac{2x}{1 + 3x^2} \\implies \\frac{2x}{2 - x^2} = \\frac{2x}{1 + 3x^2}'
        },
        {
          stepNumber: 4,
          explanation: 'Factor out $2x$ to avoid losing the root $x = 0$:',
          math: '2x \\left[ \\frac{1}{2 - x^2} - \\frac{1}{1 + 3x^2} \\right] = 0'
        },
        {
          stepNumber: 5,
          explanation: 'Find all roots:',
          math: 'x = 0 \\quad \\text{or} \\quad 2 - x^2 = 1 + 3x^2 \\implies 4x^2 = 1 \\implies x = \\pm \\frac{1}{2}'
        }
      ],
      finalAnswer: 'x = 0, \\quad x = \\frac{1}{2}, \\quad x = -\\frac{1}{2}',
      verification: 'For $x = 0$: $\\arctan(-1) + 0 + \\arctan(1) = -\\pi/4 + \\pi/4 = 0 = \\arctan(0)$. For $x = 1/2$: verified numerically. All 3 roots are valid.',
      trap: 'Canceling $2x$ directly without setting $x = 0$ loses the trivial solution.'
    },
    {
      id: 'm11-ex-5',
      title: 'Telescoping Series of Arctangents',
      problem: 'Find the sum of the infinite series: $S = \\sum_{n=1}^{\\infty} \\arctan\\left(\\frac{1}{n^2 + n + 1}\\right)$.',
      given: ['General term $T_n = \\arctan\\left(\\frac{1}{1 + n(n+1)}\\right)$'],
      concept: 'Express numerator as difference: $1 = (n+1) - n$. Then $T_n = \\arctan(n+1) - \\arctan(n)$, which telescopes.',
      steps: [
        {
          stepNumber: 1,
          explanation: 'Rewrite the argument in the form $\\frac{x - y}{1 + xy}$ with $x = n+1$ and $y = n$:',
          math: '\\frac{1}{n^2 + n + 1} = \\frac{(n + 1) - n}{1 + (n + 1)n}'
        },
        {
          stepNumber: 2,
          explanation: 'Apply the arctangent subtraction identity:',
          math: 'T_n = \\arctan(n + 1) - \\arctan(n)'
        },
        {
          stepNumber: 3,
          explanation: 'Write out the partial sum $S_N = \\sum_{n=1}^N T_n$ and observe telescoping cancellation:',
          math: 'S_N = (\\arctan 2 - \\arctan 1) + (\\arctan 3 - \\arctan 2) + \\dots + (\\arctan(N+1) - \\arctan N)'
        },
        {
          stepNumber: 4,
          explanation: 'Collapse the sum to first and last terms:',
          math: 'S_N = \\arctan(N + 1) - \\arctan(1)'
        },
        {
          stepNumber: 5,
          explanation: 'Take the limit as $N \\to \\infty$:',
          math: 'S = \\lim_{N \\to \\infty} [\\arctan(N + 1) - \\arctan(1)] = \\frac{\\pi}{2} - \\frac{\\pi}{4} = \\frac{\\pi}{4}'
        }
      ],
      finalAnswer: 'S = \\frac{\\pi}{4}',
      verification: 'For $N = 1$: $T_1 = \\arctan(1/3) = \\arctan 2 - \\pi/4$. For $N = 2$: $T_1 + T_2 = \\arctan(1/3) + \\arctan(1/7) = \\arctan(\\frac{10/21}{20/21}) = \\arctan(1/2) = \\arctan 3 - \\pi/4$. Exact agreement with limit $\\pi/4$.',
      trap: 'Do not forget that $\\lim_{N\\to\\infty} \\arctan(N+1) = \\pi/2$.'
    },
    {
      id: 'm11-ex-6',
      title: 'Double Arctangent Conversion to Arcsine',
      problem: 'Prove that $2\\arctan\\frac{1}{3} + \\arctan\\frac{1}{7} = \\frac{\\pi}{4}$.',
      given: ['Expression $2\\arctan(1/3) + \\arctan(1/7)$'],
      concept: '$2\\arctan x = \\arctan\\frac{2x}{1-x^2}$ for $|x| < 1$. Then apply standard arctangent sum formula.',
      steps: [
        {
          stepNumber: 1,
          explanation: 'Evaluate $2\\arctan(1/3)$ since $|1/3| < 1$:',
          math: '2\\arctan\\left(\\frac{1}{3}\\right) = \\arctan\\left(\\frac{2(1/3)}{1 - (1/3)^2}\\right) = \\arctan\\left(\\frac{2/3}{8/9}\\right) = \\arctan\\left(\\frac{3}{4}\\right)'
        },
        {
          stepNumber: 2,
          explanation: 'Add $\\arctan(1/7)$ using the sum formula (check $xy = (3/4)(1/7) = 3/28 < 1$):',
          math: '\\arctan\\left(\\frac{3}{4}\\right) + \\arctan\\left(\\frac{1}{7}\\right) = \\arctan\\left(\\frac{\\frac{3}{4} + \\frac{1}{7}}{1 - \\frac{3}{4} \\times \\frac{1}{7}}\\right)'
        },
        {
          stepNumber: 3,
          explanation: 'Simplify numerator and denominator:',
          math: '\\text{Numerator} = \\frac{21 + 4}{28} = \\frac{25}{28}, \\quad \\text{Denominator} = 1 - \\frac{3}{28} = \\frac{25}{28}'
        },
        {
          stepNumber: 4,
          explanation: 'Compute the arctangent:',
          math: '\\arctan\\left(\\frac{25/28}{25/28}\\right) = \\arctan(1) = \\frac{\\pi}{4}'
        }
      ],
      finalAnswer: '\\frac{\\pi}{4} \\quad \\text{(Identity Proved)}',
      verification: '$2(18.435^\\circ) + 8.130^\\circ = 36.87^\\circ + 8.13^\\circ = 45.00^\\circ = \\pi/4$. Exact match.',
      trap: 'Check that $x^2 < 1$ before applying $2\\arctan x = \\arctan\\frac{2x}{1-x^2}$. Here $1/9 < 1$, so it holds directly.'
    }
  ];

  return (
    <div className="space-y-8 sm:space-y-10 text-white font-sans">
      <div className="space-y-2 border-b border-white/10 pb-6">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30">
            Module 11 • Inverse Properties &amp; Branch Corrections
          </span>
          <span className="text-xs font-mono text-white/40">30 Mins Read</span>
        </div>
        <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white font-heading">
          Properties of Inverse Trigonometric Functions
        </h2>
        <p className="text-xs sm:text-sm text-white/60 max-w-3xl leading-relaxed">
          Master advanced inverse identities: complementary pairs, the critical <InlineMath math="\arctan x + \arctan y" /> branch correction for <InlineMath math="xy > 1" />, sawtooth periodic compositions, and telescoping series.
        </p>
      </div>

      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">01</span>
          <h3>Complementary Pair Identities</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="p-4 rounded-xl bg-[#090D22] border border-amber-500/20 space-y-1">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase">Sine &amp; Cosine</span>
            <BlockMath math="\\arcsin x + \\arccos x = \\frac{\\pi}{2}" />
            <p className="text-[11px] text-white/50"><InlineMath math="\\forall x \\in [-1, 1]" /></p>
          </div>
          <div className="p-4 rounded-xl bg-[#090D22] border border-cyan-500/20 space-y-1">
            <span className="text-xs font-mono font-bold text-cyan-400 uppercase">Tangent &amp; Cotangent</span>
            <BlockMath math="\\arctan x + \\operatorname{arccot} x = \\frac{\\pi}{2}" />
            <p className="text-[11px] text-white/50"><InlineMath math="\\forall x \\in \\mathbb{R}" /></p>
          </div>
          <div className="p-4 rounded-xl bg-[#090D22] border border-purple-500/20 space-y-1">
            <span className="text-xs font-mono font-bold text-purple-400 uppercase">Secant &amp; Cosecant</span>
            <BlockMath math="\\operatorname{arcsec} x + \\operatorname{arccsc} x = \\frac{\\pi}{2}" />
            <p className="text-[11px] text-white/50"><InlineMath math="|x| \\ge 1" /></p>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">02</span>
          <h3>The Complete <InlineMath math="\arctan x + \\arctan y" /> Piecewise Definition</h3>
        </div>
        <div className="p-4 rounded-2xl bg-[#090D22] border border-amber-500/30 space-y-3">
          <BlockMath math="\arctan x + \arctan y = \begin{cases} \arctan\left(\frac{x+y}{1-xy}\right) & \text{if } xy < 1 \\ \pi + \arctan\left(\frac{x+y}{1-xy}\right) & \text{if } x > 0, y > 0, xy > 1 \\ -\pi + \arctan\left(\frac{x+y}{1-xy}\right) & \text{if } x < 0, y < 0, xy > 1 \end{cases}" />
          <p className="text-xs text-white/70 leading-relaxed">
            The branch correction by <InlineMath math="\pm\\pi" /> is necessary because if <InlineMath math="x, y > 0" /> and <InlineMath math="xy > 1" />, the sum of the angles exceeds <InlineMath math="\pi/2" /> (entering Quadrant II), but the single arctangent function can only output angles in <InlineMath math="(-\\pi/2, \\pi/2)" />.
          </p>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2 text-cyan-400 font-heading font-bold text-sm sm:text-base">
          <Sparkles className="w-5 h-5 text-cyan-400" />
          <h3>Interactive Laboratory: Inverse Properties &amp; Branch Visualizer</h3>
        </div>
        <InversePropertiesExplorer />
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
            <strong className="text-rose-300 block">Trap 1: Forgetting Branch Correction <InlineMath math="\pi" /> for <InlineMath math="xy > 1" /></strong>
            <p className="text-white/60">
              For <InlineMath math="\\arctan 2 + \\arctan 3" />, using the formula without <InlineMath math="\\pi" /> yields <InlineMath math="-\\pi/4" />, which is negative. Adding two positive acute angles cannot produce a negative angle! The true answer is <InlineMath math="\\pi - \\pi/4 = 3\\pi/4" />.
            </p>
          </div>
          <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
            <strong className="text-rose-300 block">Trap 2: Sawtooth Wave in <InlineMath math="\sin^{-1}(\sin x)" /></strong>
            <p className="text-white/60">
              The graph of <InlineMath math="y = \\sin^{-1}(\\sin x)" /> is a periodic triangular sawtooth wave of period <InlineMath math="2\\pi" />. It equals <InlineMath math="x" /> on <InlineMath math="[-\\pi/2, \\pi/2]" />, <InlineMath math="\\pi - x" /> on <InlineMath math="[\\pi/2, 3\\pi/2]" />, and <InlineMath math="x - 2\\pi" /> on <InlineMath math="[3\\pi/2, 5\\pi/2]" />. Never treat it as a constant line <InlineMath math="y = x" />.
            </p>
          </div>
        </div>
      </section>

      <section className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-amber-500/10 via-[#090D22] to-cyan-500/10 border border-white/10 space-y-3">
        <div className="flex items-center gap-2 text-amber-400 font-bold text-xs sm:text-sm font-heading">
          <Lightbulb className="w-4 h-4 text-amber-400" />
          <h4>Module 11 Summary &amp; Essential Formulas</h4>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] font-mono text-center">
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-amber-400 block font-bold">Complementary</span>
            <span><InlineMath math="\\arcsin + \\arccos = \\frac{\\pi}{2}" /></span>
          </div>
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-amber-400 block font-bold">Arctan (<InlineMath math="xy>1" />)</span>
            <span><InlineMath math="\\pi + \\arctan" /></span>
          </div>
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-amber-400 block font-bold"><InlineMath math="2\\arctan x" /></span>
            <span><InlineMath math="\\arctan\\frac{2x}{1-x^2}" /></span>
          </div>
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-amber-400 block font-bold">Telescoping</span>
            <span><InlineMath math="\\arctan(n+1)-\\arctan n" /></span>
          </div>
        </div>
      </section>
    </div>
  );
}
