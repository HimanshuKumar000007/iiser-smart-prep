import React from 'react';
import { BookOpen, Sparkles, AlertTriangle, CheckCircle2, ArrowRight, Lightbulb, Compass, Zap, Scale } from 'lucide-react';
import { InlineMath, BlockMath, FormattedMathText } from '../../MathView';
import { SolvedExampleCard, SolvedExampleData } from '../../SolvedExampleCard';
import { IdentityProofExplorer } from './IdentityProofExplorer';

export function Module04DetailedRead() {
  const examples: SolvedExampleData[] = [
    {
      id: 'm4-ex-1',
      title: 'Proving Identity Involving Tangents and Secants',
      problem: 'Prove the identity: $\\frac{\\sec\\theta - \\tan\\theta}{\\sec\\theta + \\tan\\theta} = 1 - 2\\sec\\theta\\tan\\theta + 2\\tan^2\\theta$.',
      given: ['LHS $= \\frac{\\sec\\theta - \\tan\\theta}{\\sec\\theta + \\tan\\theta}$'],
      concept: 'Multiply numerator and denominator by $(\\sec\\theta - \\tan\\theta)$ and apply $\\sec^2\\theta - \\tan^2\\theta = 1$.',
      steps: [
        {
          stepNumber: 1,
          explanation: 'Multiply numerator and denominator by the conjugate $(\\sec\\theta - \\tan\\theta)$:',
          math: '\\text{LHS} = \\frac{(\\sec\\theta - \\tan\\theta)(\\sec\\theta - \\tan\\theta)}{(\\sec\\theta + \\tan\\theta)(\\sec\\theta - \\tan\\theta)} = \\frac{(\\sec\\theta - \\tan\\theta)^2}{\\sec^2\\theta - \\tan^2\\theta}'
        },
        {
          stepNumber: 2,
          explanation: 'Apply the Pythagorean identity $\\sec^2\\theta - \\tan^2\\theta = 1$ to the denominator:',
          math: '\\text{Denominator} = 1 \\implies \\text{LHS} = (\\sec\\theta - \\tan\\theta)^2'
        },
        {
          stepNumber: 3,
          explanation: 'Expand the squared binomial:',
          math: '(\\sec\\theta - \\tan\\theta)^2 = \\sec^2\\theta - 2\\sec\\theta\\tan\\theta + \\tan^2\\theta'
        },
        {
          stepNumber: 4,
          explanation: 'Substitute $\\sec^2\\theta = 1 + \\tan^2\\theta$:',
          math: '(1 + \\tan^2\\theta) - 2\\sec\\theta\\tan\\theta + \\tan^2\\theta = 1 - 2\\sec\\theta\\tan\\theta + 2\\tan^2\\theta = \\text{RHS}'
        }
      ],
      finalAnswer: '\\text{LHS} = \\text{RHS} \\quad \\text{(Identity Proved)}',
      verification: 'For $\\theta = 0$: LHS $= (1-0)/(1+0) = 1$. RHS $= 1 - 0 + 0 = 1$. For $\\theta = \\pi/4$: $\\sec = \\sqrt{2}, \\tan = 1$. LHS $= (\\sqrt{2}-1)/(\\sqrt{2}+1) = 3 - 2\\sqrt{2}$. RHS $= 1 - 2(\\sqrt{2})(1) + 2(1) = 3 - 2\\sqrt{2}$. Holds universally.',
      trap: 'Remember that $\\sec\\theta + \\tan\\theta$ and $\\sec\\theta - \\tan\\theta$ are mutual reciprocals. Never expand without checking denominator cancellation.'
    },
    {
      id: 'm4-ex-2',
      title: 'Evaluating Value Given a Linear Combination of Secant and Tangent',
      problem: 'If $\\sec\\theta + \\tan\\theta = 5$, find the exact values of $\\sin\\theta, \\cos\\theta,$ and $\\tan\\theta$.',
      given: ['$\\sec\\theta + \\tan\\theta = 5$'],
      concept: 'The fundamental relation $\\sec^2\\theta - \\tan^2\\theta = 1 \\implies (\\sec\\theta + \\tan\\theta)(\\sec\\theta - \\tan\\theta) = 1$. Thus, $\\sec\\theta - \\tan\\theta = \\frac{1}{\\sec\\theta + \\tan\\theta}$.',
      steps: [
        {
          stepNumber: 1,
          explanation: 'Use reciprocal conjugate relation to find $\\sec\\theta - \\tan\\theta$:',
          math: '\\sec\\theta - \\tan\\theta = \\frac{1}{5}'
        },
        {
          stepNumber: 2,
          explanation: 'Add the two equations to isolate $\\sec\\theta$:',
          math: '(\\sec\\theta + \\tan\\theta) + (\\sec\\theta - \\tan\\theta) = 5 + \\frac{1}{5} \\implies 2\\sec\\theta = \\frac{26}{5} \\implies \\sec\\theta = \\frac{13}{5}'
        },
        {
          stepNumber: 3,
          explanation: 'Invert $\\sec\\theta$ to obtain $\\cos\\theta$:',
          math: '\\cos\\theta = \\frac{5}{13}'
        },
        {
          stepNumber: 4,
          explanation: 'Subtract the two equations to isolate $\\tan\\theta$:',
          math: '2\\tan\\theta = 5 - \\frac{1}{5} = \\frac{24}{5} \\implies \\tan\\theta = \\frac{12}{5}'
        },
        {
          stepNumber: 5,
          explanation: 'Calculate $\\sin\\theta = \\tan\\theta \\times \\cos\\theta$:',
          math: '\\sin\\theta = \\frac{12}{5} \\times \\frac{5}{13} = \\frac{12}{13}'
        }
      ],
      finalAnswer: '\\sin\\theta = \\frac{12}{13}, \quad \\cos\\theta = \\frac{5}{13}, \quad \\tan\\theta = \\frac{12}{5}',
      verification: '$\\sec\\theta + \\tan\\theta = 13/5 + 12/5 = 25/5 = 5$. Also $\\sin^2\\theta + \\cos^2\\theta = (12/13)^2 + (5/13)^2 = 144/169 + 25/169 = 1$. Verified.',
      trap: 'Do not square both sides initially; that creates quadratic cross-terms and extraneous roots. The reciprocal conjugate property solves it linearly.'
    },
    {
      id: 'm4-ex-3',
      title: 'Elimination of Trigonometric Parameter',
      problem: 'Eliminate the parameter $\\theta$ from the parametric equations: $x = a\\sec\\theta + b\\tan\\theta$ and $y = b\\sec\\theta + a\\tan\\theta$.',
      given: ['$x = a\\sec\\theta + b\\tan\\theta$', '$y = b\\sec\\theta + a\\tan\\theta$'],
      concept: 'Compute $x + y$ and $x - y$, factor out common terms, and apply $\\sec^2\\theta - \\tan^2\\theta = 1$.',
      steps: [
        {
          stepNumber: 1,
          explanation: 'Add the two equations:',
          math: 'x + y = (a + b)\\sec\\theta + (a + b)\\tan\\theta = (a + b)(\\sec\\theta + \\tan\\theta)'
        },
        {
          stepNumber: 2,
          explanation: 'Subtract the second equation from the first:',
          math: 'x - y = (a - b)\\sec\\theta - (a - b)\\tan\\theta = (a - b)(\\sec\\theta - \\tan\\theta)'
        },
        {
          stepNumber: 3,
          explanation: 'Multiply $(x + y)$ and $(x - y)$ together:',
          math: '(x + y)(x - y) = (a + b)(a - b)(\\sec\\theta + \\tan\\theta)(\\sec\\theta - \\tan\\theta)'
        },
        {
          stepNumber: 4,
          explanation: 'Apply the difference of squares and the Pythagorean identity $\\sec^2\\theta - \\tan^2\\theta = 1$:',
          math: 'x^2 - y^2 = (a^2 - b^2)(\\sec^2\\theta - \\tan^2\\theta) = (a^2 - b^2)(1)'
        }
      ],
      finalAnswer: 'x^2 - y^2 = a^2 - b^2',
      verification: 'If $a = 1, b = 0$, $x = \\sec\\theta, y = \\tan\\theta \\implies x^2 - y^2 = \\sec^2\\theta - \\tan^2\\theta = 1 = 1^2 - 0^2$. Verified.',
      trap: 'Directly solving for $\\sec\\theta$ and $\\tan\\theta$ by Cramer\'s rule is tedious; adding and subtracting is 5 times faster.'
    },
    {
      id: 'm4-ex-4',
      title: 'Conditional Identity in Terms of Powers of Sines and Cosines',
      problem: 'If $\\cos\\theta + \\cos^2\\theta = 1$, evaluate the value of the polynomial: $P = \\sin^{12}\\theta + 3\\sin^{10}\\theta + 3\\sin^8\\theta + \\sin^6\\theta - 1$.',
      given: ['$\\cos\\theta + \\cos^2\\theta = 1$'],
      concept: 'Rearrange given condition: $\\cos\\theta = 1 - \\cos^2\\theta = \\sin^2\\theta$. Notice that $P$ has binomial expansion coefficients $1, 3, 3, 1$.',
      steps: [
        {
          stepNumber: 1,
          explanation: 'Relate $\\sin^2\\theta$ directly to $\\cos\\theta$:',
          math: '\\cos\\theta = 1 - \\cos^2\\theta \\implies \\sin^2\\theta = \\cos\\theta'
        },
        {
          stepNumber: 2,
          explanation: 'Recognize the binomial cube structure in the first four terms:',
          math: '\\sin^{12}\\theta + 3\\sin^{10}\\theta + 3\\sin^8\\theta + \\sin^6\\theta = (\\sin^4\\theta + \\sin^2\\theta)^3'
        },
        {
          stepNumber: 3,
          explanation: 'Substitute $\\sin^2\\theta = \\cos\\theta$, which implies $\\sin^4\\theta = \\cos^2\\theta$:',
          math: '\\sin^4\\theta + \\sin^2\\theta = \\cos^2\\theta + \\cos\\theta'
        },
        {
          stepNumber: 4,
          explanation: 'Use the original hypothesis $\\cos^2\\theta + \\cos\\theta = 1$:',
          math: '(\\cos^2\\theta + \\cos\\theta)^3 = (1)^3 = 1'
        },
        {
          stepNumber: 5,
          explanation: 'Subtract the final constant 1:',
          math: 'P = 1 - 1 = 0'
        }
      ],
      finalAnswer: 'P = 0',
      verification: 'Every step uses exact algebraic equivalence. $(\\cos^2\\theta + \\cos\\theta)^3 - 1 = 1^3 - 1 = 0$. Completely robust.',
      trap: 'Do not try to find the numerical angle $\\theta = \\arccos((\\sqrt{5}-1)/2)$ and evaluate decimal values. Use algebraic substitution.'
    },
    {
      id: 'm4-ex-5',
      title: 'Fractional Radical Simplification Using Identities',
      problem: 'Simplify the expression for $\\theta \\in \\left(0, \\frac{\\pi}{2}\\right)$: $\\sqrt{\\frac{1 - \\sin\\theta}{1 + \\sin\\theta}} + \\sqrt{\\frac{1 + \\sin\\theta}{1 - \\sin\\theta}}$.',
      given: ['Angle $\\theta$ is acute ($0 &lt; \\theta &lt; \\pi/2$)'],
      concept: 'Rationalize the denominators inside square roots using $1 - \\sin^2\\theta = \\cos^2\\theta$. For acute angles, $\\sqrt{\\cos^2\\theta} = |\\cos\\theta| = \\cos\\theta$.',
      steps: [
        {
          stepNumber: 1,
          explanation: 'Rationalize the first radical:',
          math: '\\sqrt{\\frac{(1 - \\sin\\theta)^2}{1 - \\sin^2\\theta}} = \\frac{|1 - \\sin\\theta|}{\\sqrt{\\cos^2\\theta}} = \\frac{1 - \\sin\\theta}{\\cos\\theta}'
        },
        {
          stepNumber: 2,
          explanation: 'Rationalize the second radical:',
          math: '\\sqrt{\\frac{(1 + \\sin\\theta)^2}{1 - \\sin^2\\theta}} = \\frac{1 + \\sin\\theta}{\\cos\\theta}'
        },
        {
          stepNumber: 3,
          explanation: 'Add the two fractions with common denominator $\\cos\\theta$:',
          math: '\\frac{1 - \\sin\\theta}{\\cos\\theta} + \\frac{1 + \\sin\\theta}{\\cos\\theta} = \\frac{(1 - \\sin\\theta) + (1 + \\sin\\theta)}{\\cos\\theta} = \\frac{2}{\\cos\\theta} = 2\\sec\\theta'
        }
      ],
      finalAnswer: '2\\sec\\theta',
      verification: 'For $\\theta = 30^\\circ$: $\\sin = 1/2$. $\\sqrt{(1/2)/(3/2)} + \\sqrt{(3/2)/(1/2)} = 1/\\sqrt{3} + \\sqrt{3} = 4/\\sqrt{3}$. $2\\sec(30^\\circ) = 2(2/\\sqrt{3}) = 4/\\sqrt{3}$. Holds.',
      trap: '$\\sqrt{x^2} = |x|$, not $x$. If $\\theta$ were in Quadrant II, $\\cos\\theta &lt; 0$, so $\\sqrt{\\cos^2\\theta} = -\\cos\\theta$, resulting in $-2\\sec\\theta$. Always heed the given interval!'
    }
  ];

  return (
    <div className="space-y-8 sm:space-y-10 text-white font-sans">
      <div className="space-y-2 border-b border-white/10 pb-6">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30">
            Module 04 • Pythagorean &amp; Quotient Identities
          </span>
          <span className="text-xs font-mono text-white/40">25 Mins Read</span>
        </div>
        <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white font-heading">
          Fundamental Trigonometric Identities
        </h2>
        <p className="text-xs sm:text-sm text-white/60 max-w-3xl leading-relaxed">
          Master the three Pythagorean identities, reciprocal and quotient structures, algebraic conjugate techniques, domain validity, and elimination of parameters.
        </p>
      </div>

      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">01</span>
          <h3>The Three Pythagorean Pillars</h3>
        </div>
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          Derived from the circle equation <InlineMath math="x^2 + y^2 = r^2" /> by dividing successively by <InlineMath math="r^2" />, <InlineMath math="x^2" />, and <InlineMath math="y^2" />:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="p-4 rounded-xl bg-[#090D22] border border-amber-500/20 space-y-2">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase">Primary Pillar</span>
            <BlockMath math="\\sin^2\\theta + \\cos^2\\theta = 1" />
            <p className="text-[11px] text-white/60">Valid for all <InlineMath math="\\theta \\in \\mathbb{R}" />.</p>
          </div>
          <div className="p-4 rounded-xl bg-[#090D22] border border-cyan-500/20 space-y-2">
            <span className="text-xs font-mono font-bold text-cyan-400 uppercase">Secant-Tangent Pillar</span>
            <BlockMath math="1 + \\tan^2\\theta = \\sec^2\\theta" />
            <p className="text-[11px] text-white/60">Valid for <InlineMath math="\\theta \\ne (2k+1)\\pi/2" />.</p>
          </div>
          <div className="p-4 rounded-xl bg-[#090D22] border border-purple-500/20 space-y-2">
            <span className="text-xs font-mono font-bold text-purple-400 uppercase">Cosecant-Cotangent Pillar</span>
            <BlockMath math="1 + \\cot^2\\theta = \\csc^2\\theta" />
            <p className="text-[11px] text-white/60">Valid for <InlineMath math="\\theta \\ne k\\pi" />.</p>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">02</span>
          <h3>Reciprocal Conjugate Pairs</h3>
        </div>
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          Factoring the difference of squares in the second and third Pythagorean identities reveals powerful reciprocal relationships:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-[#090D22] border border-white/5 space-y-2">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase">Secant-Tangent Conjugates</span>
            <BlockMath math="\\sec^2\\theta - \\tan^2\\theta = 1 \\implies \\sec\\theta - \\tan\\theta = \\frac{1}{\\sec\\theta + \\tan\\theta}" />
            <p className="text-xs text-white/70">Crucial for linearizing non-linear trig systems.</p>
          </div>
          <div className="p-4 rounded-xl bg-[#090D22] border border-white/5 space-y-2">
            <span className="text-xs font-mono font-bold text-cyan-400 uppercase">Cosecant-Cotangent Conjugates</span>
            <BlockMath math="\\csc^2\\theta - \\cot^2\\theta = 1 \\implies \\csc\\theta - \\cot\\theta = \\frac{1}{\\csc\\theta + \\cot\\theta}" />
            <p className="text-xs text-white/70">Enables immediate solution when sum or difference is known.</p>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2 text-cyan-400 font-heading font-bold text-sm sm:text-base">
          <Sparkles className="w-5 h-5 text-cyan-400" />
          <h3>Interactive Laboratory: Identity Proof &amp; Verification Studio</h3>
        </div>
        <IdentityProofExplorer />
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
            <strong className="text-rose-300 block">Trap 1: Forgetting Modulus on <InlineMath math="\\sqrt{\\cos^2\\theta}" /></strong>
            <p className="text-white/60">
              <InlineMath math="\\sqrt{\\cos^2\\theta} = |\\cos\\theta|" />. It equals <InlineMath math="\\cos\\theta" /> ONLY when <InlineMath math="\\cos\\theta \\ge 0" />. If <InlineMath math="\\theta" /> is in Quadrant II or III, <InlineMath math="\\sqrt{\\cos^2\\theta} = -\\cos\\theta" />.
            </p>
          </div>
          <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
            <strong className="text-rose-300 block">Trap 2: Ignoring Domain Exclusions</strong>
            <p className="text-white/60">
              <InlineMath math="1 + \\tan^2\\theta = \\sec^2\\theta" /> is NOT valid when <InlineMath math="\\theta = \\pi/2" /> or <InlineMath math="3\\pi/2" /> because neither <InlineMath math="\\tan" /> nor <InlineMath math="\\sec" /> is defined there. Always note the singular points.
            </p>
          </div>
        </div>
      </section>

      <section className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-amber-500/10 via-[#090D22] to-cyan-500/10 border border-white/10 space-y-3">
        <div className="flex items-center gap-2 text-amber-400 font-bold text-xs sm:text-sm font-heading">
          <Lightbulb className="w-4 h-4 text-amber-400" />
          <h4>Module 04 Summary &amp; Essential Formulas</h4>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] font-mono text-center">
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-amber-400 block font-bold">Sin-Cos</span>
            <InlineMath math="\\sin^2 + \\cos^2 = 1" />
          </div>
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-amber-400 block font-bold">Sec-Tan</span>
            <InlineMath math="\\sec^2 - \\tan^2 = 1" />
          </div>
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-amber-400 block font-bold">Csc-Cot</span>
            <InlineMath math="\\csc^2 - \\cot^2 = 1" />
          </div>
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-amber-400 block font-bold">Conjugate</span>
            <InlineMath math="\\sec - \\tan = 1/(\\sec+\\tan)" />
          </div>
        </div>
      </section>
    </div>
  );
}
