import React from 'react';
import { BookOpen, Sparkles, AlertTriangle, CheckCircle2, ArrowRight, Lightbulb, Compass, Zap, Layers } from 'lucide-react';
import { InlineMath, BlockMath, FormattedMathText } from '../../MathView';
import { SolvedExampleCard, SolvedExampleData } from '../../SolvedExampleCard';
import { MultipleAngleExplorer } from './MultipleAngleExplorer';

export function Module06DetailedRead() {
  const examples: SolvedExampleData[] = [
    {
      id: 'm6-ex-1',
      title: 'Double Angle Evaluation in Terms of Tangent',
      problem: 'If $\\tan\\theta = \\frac{1}{3}$, evaluate the exact values of $\\sin 2\\theta, \\cos 2\\theta,$ and $\\tan 2\\theta$.',
      given: ['$\\tan\\theta = \\frac{1}{3}$'],
      concept: 'Rational parametric formulas: $\\sin 2\\theta = \\frac{2\\tan\\theta}{1+\\tan^2\\theta}$, $\\cos 2\\theta = \\frac{1-\\tan^2\\theta}{1+\\tan^2\\theta}$, $\\tan 2\\theta = \\frac{2\\tan\\theta}{1-\\tan^2\\theta}$.',
      steps: [
        {
          stepNumber: 1,
          explanation: 'Compute the common denominator $1 + \\tan^2\\theta$:',
          math: '1 + \\tan^2\\theta = 1 + \\left(\\frac{1}{3}\\right)^2 = 1 + \\frac{1}{9} = \\frac{10}{9}'
        },
        {
          stepNumber: 2,
          explanation: 'Evaluate $\\sin 2\\theta$ using the rational tangent identity:',
          math: '\\sin 2\\theta = \\frac{2(1/3)}{10/9} = \\frac{2/3}{10/9} = \\frac{2}{3} \\times \\frac{9}{10} = \\frac{3}{5}'
        },
        {
          stepNumber: 3,
          explanation: 'Evaluate $\\cos 2\\theta$:',
          math: '\\cos 2\\theta = \\frac{1 - (1/3)^2}{1 + (1/3)^2} = \\frac{8/9}{10/9} = \\frac{4}{5}'
        },
        {
          stepNumber: 4,
          explanation: 'Evaluate $\\tan 2\\theta$:',
          math: '\\tan 2\\theta = \\frac{2(1/3)}{1 - (1/3)^2} = \\frac{2/3}{8/9} = \\frac{2}{3} \\times \\frac{9}{8} = \\frac{3}{4}'
        }
      ],
      finalAnswer: '\\sin 2\\theta = \\frac{3}{5}, \\quad \\cos 2\\theta = \\frac{4}{5}, \\quad \\tan 2\\theta = \\frac{3}{4}',
      verification: '$\\sin^2 2\\theta + \\cos^2 2\\theta = (3/5)^2 + (4/5)^2 = 9/25 + 16/25 = 1$. Also $\\tan 2\\theta = \\frac{\\sin 2\\theta}{\\cos 2\\theta} = \\frac{3/5}{4/5} = 3/4$. Exact agreement.',
      trap: 'Do not forget that $\\tan 2\\theta$ has a minus in the denominator ($1-\\tan^2\\theta$), whereas $\\sin 2\\theta$ has a plus in the denominator ($1+\\tan^2\\theta$).'
    },
    {
      id: 'm6-ex-2',
      title: 'Half-Angle Evaluation with Quadrant Sign Selection',
      problem: 'If $\\cos\\theta = -\\frac{7}{25}$ and $\\pi < \\theta < \\frac{3\\pi}{2}$ (Quadrant III), find the exact values of $\\sin\\frac{\\theta}{2}, \\cos\\frac{\\theta}{2},$ and $\\tan\\frac{\\theta}{2}$.',
      given: ['$\\cos\\theta = -\\frac{7}{25}$', '$\\pi < \\theta < \\frac{3\\pi}{2}$'],
      concept: 'Divide interval by 2: $\\frac{\\pi}{2} < \\frac{\\theta}{2} < \\frac{3\\pi}{4}$ (Quadrant II). In Q-II, sine is positive, cosine is negative, tangent is negative.',
      steps: [
        {
          stepNumber: 1,
          explanation: 'Determine the quadrant for the half-angle $\\theta/2$:',
          math: '\\pi < \\theta < \\frac{3\\pi}{2} \\implies \\frac{\\pi}{2} < \\frac{\\theta}{2} < \\frac{3\\pi}{4} \\implies \\frac{\\theta}{2} \\in \\text{Quadrant II}'
        },
        {
          stepNumber: 2,
          explanation: 'Evaluate $\\sin\\frac{\\theta}{2}$ taking the positive root (since $\\sin > 0$ in Q-II):',
          math: '\\sin\\frac{\\theta}{2} = +\\sqrt{\\frac{1 - \\cos\\theta}{2}} = \\sqrt{\\frac{1 - (-7/25)}{2}} = \\sqrt{\\frac{32/25}{2}} = \\sqrt{\\frac{16}{25}} = \\frac{4}{5}'
        },
        {
          stepNumber: 3,
          explanation: 'Evaluate $\\cos\\frac{\\theta}{2}$ taking the negative root (since $\\cos < 0$ in Q-II):',
          math: '\\cos\\frac{\\theta}{2} = -\\sqrt{\\frac{1 + \\cos\\theta}{2}} = -\\sqrt{\\frac{1 + (-7/25)}{2}} = -\\sqrt{\\frac{18/25}{2}} = -\\sqrt{\\frac{9}{25}} = -\\frac{3}{5}'
        },
        {
          stepNumber: 4,
          explanation: 'Compute $\\tan\\frac{\\theta}{2}$ as the ratio of sine to cosine:',
          math: '\\tan\\frac{\\theta}{2} = \\frac{\\sin(\\theta/2)}{\\cos(\\theta/2)} = \\frac{4/5}{-3/5} = -\\frac{4}{3}'
        }
      ],
      finalAnswer: '\\sin\\frac{\\theta}{2} = \\frac{4}{5}, \\quad \\cos\\frac{\\theta}{2} = -\\frac{3}{5}, \\quad \\tan\\frac{\\theta}{2} = -\\frac{4}{3}',
      verification: 'Double angle check: $\\cos(2 \\times \\theta/2) = \\cos^2(\\theta/2) - \\sin^2(\\theta/2) = (9/25) - (16/25) = -7/25 = \\cos\\theta$. Perfectly consistent.',
      trap: 'Taking the positive root for $\\cos\\frac{\\theta}{2}$ is a fatal mistake. Even though $\\theta$ is in Q-III, $\\theta/2$ is in Q-II where cosine is negative.'
    },
    {
      id: 'm6-ex-3',
      title: 'Derivation of Exact Value of $\\sin 18^\\circ$ and $\\cos 36^\\circ$',
      problem: 'Derive the exact radical expression for $\\sin 18^\\circ$ using multiple-angle identities, and deduce the value of $\\cos 36^\\circ$.',
      given: ['$\\theta = 18^\\circ \\implies 5\\theta = 90^\\circ$'],
      concept: 'Split $5\\theta = 2\\theta + 3\\theta = 90^\\circ \\implies 2\\theta = 90^\\circ - 3\\theta$. Take sine of both sides and use double/triple angle identities.',
      steps: [
        {
          stepNumber: 1,
          explanation: 'Equate $\\sin 2\\theta = \\sin(90^\\circ - 3\\theta) = \\cos 3\\theta$:',
          math: '2\\sin\\theta \\cos\\theta = 4\\cos^3\\theta - 3\\cos\\theta'
        },
        {
          stepNumber: 2,
          explanation: 'Since $\\theta = 18^\\circ$, $\\cos 18^\\circ \\ne 0$. Divide both sides by $\\cos\\theta$:',
          math: '2\\sin\\theta = 4\\cos^2\\theta - 3 = 4(1 - \\sin^2\\theta) - 3 = 1 - 4\\sin^2\\theta'
        },
        {
          stepNumber: 3,
          explanation: 'Form a quadratic equation in $x = \\sin\\theta$:',
          math: '4x^2 + 2x - 1 = 0 \\implies x = \\frac{-2 \\pm \\sqrt{4 - 4(4)(-1)}}{8} = \\frac{-2 \\pm \\sqrt{20}}{8} = \\frac{-1 \\pm \\sqrt{5}}{4}'
        },
        {
          stepNumber: 4,
          explanation: 'Since $18^\\circ$ is in Quadrant I, $\\sin 18^\\circ > 0$, so select the positive root:',
          math: '\\sin 18^\\circ = \\frac{\\sqrt{5} - 1}{4}'
        },
        {
          stepNumber: 5,
          explanation: 'Compute $\\cos 36^\\circ = 1 - 2\\sin^2 18^\\circ$:',
          math: '\\cos 36^\\circ = 1 - 2\\left(\\frac{\\sqrt{5}-1}{4}\\right)^2 = 1 - 2\\left(\\frac{6 - 2\\sqrt{5}}{16}\\right) = 1 - \\frac{3 - \\sqrt{5}}{4} = \\frac{\\sqrt{5} + 1}{4}'
        }
      ],
      finalAnswer: '\\sin 18^\\circ = \\frac{\\sqrt{5} - 1}{4}, \\quad \\cos 36^\\circ = \\frac{\\sqrt{5} + 1}{4}',
      verification: 'Numerical values: $(\\sqrt{5}-1)/4 \\approx 1.236/4 = 0.3090$. $\\sin 18^\\circ \\approx 0.309017$. $(\\sqrt{5}+1)/4 \\approx 3.236/4 = 0.8090$. $\\cos 36^\\circ \\approx 0.809017$. Exact match.',
      trap: 'Never select the negative root $\\frac{-\\sqrt{5}-1}{4}$; $18^\\circ$ is an acute angle so its sine must be strictly positive.'
    },
    {
      id: 'm6-ex-4',
      title: 'Simplification Using Triple-Angle Identities',
      problem: 'Prove the identity: $\\frac{\\sin 3\\theta}{\\sin\\theta} - \\frac{\\cos 3\\theta}{\\cos\\theta} = 2$.',
      given: ['LHS $= \\frac{\\sin 3\\theta}{\\sin\\theta} - \\frac{\\cos 3\\theta}{\\cos\\theta}$'],
      concept: 'Find common denominator $\\sin\\theta\\cos\\theta$, subtract numerators, and recognize $\\sin(A - B)$.',
      steps: [
        {
          stepNumber: 1,
          explanation: 'Combine fractions over the common denominator $\\sin\\theta\\cos\\theta$:',
          math: '\\text{LHS} = \\frac{\\sin 3\\theta \\cos\\theta - \\cos 3\\theta \\sin\\theta}{\\sin\\theta \\cos\\theta}'
        },
        {
          stepNumber: 2,
          explanation: 'Recognize the compound angle identity $\\sin(A - B)$ in the numerator with $A = 3\\theta, B = \\theta$:',
          math: '\\text{Numerator} = \\sin(3\\theta - \\theta) = \\sin 2\\theta'
        },
        {
          stepNumber: 3,
          explanation: 'Rewrite the denominator using the double-angle identity $\\sin\\theta\\cos\\theta = \\frac{1}{2}\\sin 2\\theta$:',
          math: '\\text{LHS} = \\frac{\\sin 2\\theta}{\\frac{1}{2}\\sin 2\\theta} = 2'
        }
      ],
      finalAnswer: '\\text{LHS} = 2 \\quad \\text{(Identity Proved)}',
      verification: 'For $\\theta = \\pi/6$ ($30^\\circ$): $\\sin 90^\\circ / \\sin 30^\\circ - \\cos 90^\\circ / \\cos 30^\\circ = 1 / (1/2) - 0 = 2$. Holds universally.',
      trap: 'Do not expand into cubic polynomials $\\sin 3\\theta = 3\\sin\\theta - 4\\sin^3\\theta$; cross-multiplication with compound angle identity is 4 times faster.'
    },
    {
      id: 'm6-ex-5',
      title: 'Telescoping Product of Cosines in Geometric Progression',
      problem: 'Evaluate the exact value of the product: $P = \\cos\\frac{\\pi}{7} \\cos\\frac{2\\pi}{7} \\cos\\frac{4\\pi}{7}$.',
      given: ['Product of cosines with doubled arguments: $\\theta, 2\\theta, 4\\theta$ where $\\theta = \\pi/7$'],
      concept: 'Multiply and divide by $2\\sin\\theta$ repeatedly to telescope using $2\\sin x \\cos x = \\sin 2x$. General formula: $\\prod_{k=0}^{n-1} \\cos(2^k\\theta) = \\frac{\\sin(2^n\\theta)}{2^n \\sin\\theta}$.',
      steps: [
        {
          stepNumber: 1,
          explanation: 'Multiply and divide the product by $2\\sin(\\pi/7)$:',
          math: 'P = \\frac{2\\sin(\\pi/7)\\cos(\\pi/7) \\cos(2\\pi/7) \\cos(4\\pi/7)}{2\\sin(\\pi/7)} = \\frac{\\sin(2\\pi/7) \\cos(2\\pi/7) \\cos(4\\pi/7)}{2\\sin(\\pi/7)}'
        },
        {
          stepNumber: 2,
          explanation: 'Multiply and divide by 2 again to collapse the next pair:',
          math: 'P = \\frac{2\\sin(2\\pi/7)\\cos(2\\pi/7) \\cos(4\\pi/7)}{4\\sin(\\pi/7)} = \\frac{\\sin(4\\pi/7) \\cos(4\\pi/7)}{4\\sin(\\pi/7)}'
        },
        {
          stepNumber: 3,
          explanation: 'Multiply and divide by 2 a final time:',
          math: 'P = \\frac{2\\sin(4\\pi/7)\\cos(4\\pi/7)}{8\\sin(\\pi/7)} = \\frac{\\sin(8\\pi/7)}{8\\sin(\\pi/7)}'
        },
        {
          stepNumber: 4,
          explanation: 'Use allied angles on the numerator $\\sin(8\\pi/7) = \\sin(\\pi + \\pi/7) = -\\sin(\\pi/7)$:',
          math: 'P = \\frac{-\\sin(\\pi/7)}{8\\sin(\\pi/7)} = -\\frac{1}{8}'
        }
      ],
      finalAnswer: 'P = -\\frac{1}{8}',
      verification: 'Formula check: $\\frac{\\sin(2^3 \\pi/7)}{2^3 \\sin(\\pi/7)} = \\frac{\\sin(8\\pi/7)}{8\\sin(\\pi/7)} = -\\frac{1}{8}$. Matches universally.',
      trap: 'Watch the allied angle: $8\\pi/7$ is in Quadrant III, so $\\sin(8\\pi/7) = -\\sin(\\pi/7)$. Forgetting the negative sign is the standard error.'
    }
  ];

  return (
    <div className="space-y-8 sm:space-y-10 text-white font-sans">
      <div className="space-y-2 border-b border-white/10 pb-6">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30">
            Module 06 • Multiple &amp; Submultiple Angles
          </span>
          <span className="text-xs font-mono text-white/40">25 Mins Read</span>
        </div>
        <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white font-heading">
          Multiple and Submultiple Angle Identities
        </h2>
        <p className="text-xs sm:text-sm text-white/60 max-w-3xl leading-relaxed">
          Master the complete algebraic theory of double, triple, and half angles: rational tangent parametrizations, power reduction, quadrant sign selection for half angles, and golden ratio surds (<InlineMath math="18^\circ, 36^\circ" />).
        </p>
      </div>

      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">01</span>
          <h3>Double-Angle Identities &amp; Three Forms of <InlineMath math="\cos 2\theta" /></h3>
        </div>
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          Setting <InlineMath math="A = B = \\theta" /> in the compound angle formulas yields the double-angle formulas:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="p-4 rounded-xl bg-[#090D22] border border-amber-500/20 space-y-1">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase">Double Sine</span>
            <BlockMath math="\\sin 2\\theta = 2\\sin\\theta\\cos\\theta" />
            <BlockMath math="\\sin 2\\theta = \\frac{2\\tan\\theta}{1 + \\tan^2\\theta}" />
          </div>
          <div className="p-4 rounded-xl bg-[#090D22] border border-cyan-500/20 space-y-1">
            <span className="text-xs font-mono font-bold text-cyan-400 uppercase">Double Cosine</span>
            <BlockMath math="\\cos 2\\theta = \\cos^2\\theta - \\sin^2\\theta" />
            <BlockMath math="= 2\\cos^2\\theta - 1 = 1 - 2\\sin^2\\theta" />
            <BlockMath math="= \\frac{1 - \\tan^2\\theta}{1 + \\tan^2\\theta}" />
          </div>
          <div className="p-4 rounded-xl bg-[#090D22] border border-purple-500/20 space-y-1">
            <span className="text-xs font-mono font-bold text-purple-400 uppercase">Double Tangent</span>
            <BlockMath math="\\tan 2\\theta = \\frac{2\\tan\\theta}{1 - \\tan^2\\theta}" />
            <p className="text-[11px] text-white/50">Minus in denominator!</p>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">02</span>
          <h3>Power Reduction &amp; Half-Angle Formulas</h3>
        </div>
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          Inverting the double cosine identity expresses squared trigonometric functions in terms of linear cosines:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-white/5 space-y-1">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase">Half-Angle Sine</span>
            <BlockMath math="\\sin^2\\frac{\\theta}{2} = \\frac{1 - \\cos\\theta}{2}" />
            <BlockMath math="\\sin\\frac{\\theta}{2} = \\pm\\sqrt{\\frac{1 - \\cos\\theta}{2}}" />
          </div>
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-white/5 space-y-1">
            <span className="text-xs font-mono font-bold text-cyan-400 uppercase">Half-Angle Cosine</span>
            <BlockMath math="\\cos^2\\frac{\\theta}{2} = \\frac{1 + \\cos\\theta}{2}" />
            <BlockMath math="\\cos\\frac{\\theta}{2} = \\pm\\sqrt{\\frac{1 + \\cos\\theta}{2}}" />
          </div>
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-white/5 space-y-1">
            <span className="text-xs font-mono font-bold text-purple-400 uppercase">Half-Angle Tangent</span>
            <BlockMath math="\\tan\\frac{\\theta}{2} = \\frac{1 - \\cos\\theta}{\\sin\\theta}" />
            <BlockMath math="= \\frac{\\sin\\theta}{1 + \\cos\\theta}" />
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">03</span>
          <h3>Triple-Angle Identities</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-white/5 space-y-1">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase"><InlineMath math="\\sin 3\\theta" /></span>
            <BlockMath math="\\sin 3\\theta = 3\\sin\\theta - 4\\sin^3\\theta" />
          </div>
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-white/5 space-y-1">
            <span className="text-xs font-mono font-bold text-cyan-400 uppercase"><InlineMath math="\\cos 3\\theta" /></span>
            <BlockMath math="\\cos 3\\theta = 4\\cos^3\\theta - 3\\cos\\theta" />
          </div>
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-white/5 space-y-1">
            <span className="text-xs font-mono font-bold text-purple-400 uppercase"><InlineMath math="\\tan 3\\theta" /></span>
            <BlockMath math="\\tan 3\\theta = \\frac{3\\tan\\theta - \\tan^3\\theta}{1 - 3\\tan^2\\theta}" />
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2 text-cyan-400 font-heading font-bold text-sm sm:text-base">
          <Sparkles className="w-5 h-5 text-cyan-400" />
          <h3>Interactive Laboratory: Multiple &amp; Half-Angle Explorer</h3>
        </div>
        <MultipleAngleExplorer />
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
            <strong className="text-rose-300 block">Trap 1: Half-Angle Quadrant Sign Error</strong>
            <p className="text-white/60">
              When applying <InlineMath math="\\sin\\frac{\\theta}{2} = \\pm\\sqrt{\\frac{1-\\cos\\theta}{2}}" />, the <InlineMath math="\\pm" /> sign is NOT determined by the quadrant of <InlineMath math="\\theta" />, but by the quadrant of <strong className="text-white"><InlineMath math="\\theta/2" /></strong>! If <InlineMath math="\\theta \\in (180^\\circ, 270^\\circ)" />, <InlineMath math="\\theta/2 \\in (90^\\circ, 135^\\circ)" /> (Quadrant II), so <InlineMath math="\\sin(\\theta/2) > 0" /> while <InlineMath math="\\cos(\\theta/2) < 0" />.
            </p>
          </div>
          <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
            <strong className="text-rose-300 block">Trap 2: Swapping <InlineMath math="\\sin 3\\theta" /> and <InlineMath math="\\cos 3\\theta" /> Coefficients</strong>
            <p className="text-white/60">
              Notice that <InlineMath math="\\sin 3\\theta = 3\\sin\\theta - 4\\sin^3\\theta" /> begins with the linear term <InlineMath math="3\\sin\\theta" />, whereas <InlineMath math="\\cos 3\\theta = 4\\cos^3\\theta - 3\\cos\\theta" /> begins with the cubic term <InlineMath math="4\\cos^3\\theta" />.
            </p>
          </div>
        </div>
      </section>

      <section className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-amber-500/10 via-[#090D22] to-cyan-500/10 border border-white/10 space-y-3">
        <div className="flex items-center gap-2 text-amber-400 font-bold text-xs sm:text-sm font-heading">
          <Lightbulb className="w-4 h-4 text-amber-400" />
          <h4>Module 06 Summary &amp; Essential Formulas</h4>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] font-mono text-center">
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-amber-400 block font-bold"><InlineMath math="\\sin 2\\theta" /></span>
            <span><InlineMath math="2\\sin\\theta\\cos\\theta" /></span>
          </div>
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-amber-400 block font-bold"><InlineMath math="\\cos 2\\theta" /></span>
            <span><InlineMath math="2\\cos^2\\theta - 1" /></span>
          </div>
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-amber-400 block font-bold"><InlineMath math="\\sin 18^\\circ" /></span>
            <span><InlineMath math="\\frac{\\sqrt{5}-1}{4}" /></span>
          </div>
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-amber-400 block font-bold"><InlineMath math="\\cos 36^\\circ" /></span>
            <span><InlineMath math="\\frac{\\sqrt{5}+1}{4}" /></span>
          </div>
        </div>
      </section>
    </div>
  );
}
