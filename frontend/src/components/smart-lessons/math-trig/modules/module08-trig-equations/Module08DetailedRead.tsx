import React from 'react';
import { BookOpen, Sparkles, AlertTriangle, CheckCircle2, ArrowRight, Lightbulb, Compass, Zap, Target } from 'lucide-react';
import { InlineMath, BlockMath, FormattedMathText } from '../../MathView';
import { SolvedExampleCard, SolvedExampleData } from '../../SolvedExampleCard';
import { TrigEquationSolver } from './TrigEquationSolver';

export function Module08DetailedRead() {
  const examples: SolvedExampleData[] = [
    {
      id: 'm8-ex-1',
      title: 'General Solution of Linear Sine Equation',
      problem: 'Find the general solution of the trigonometric equation: $\\sin 2x = -\\frac{\\sqrt{3}}{2}$, and state all principal solutions in $[0, 2\\pi)$.',
      given: ['$\\sin 2x = -\\frac{\\sqrt{3}}{2}$'],
      concept: 'Standard form $\\sin\\theta = \\sin\\alpha \\implies \\theta = n\\pi + (-1)^n \\alpha$ where $\\alpha$ is the principal value in $[-\\pi/2, \\pi/2]$.',
      steps: [
        {
          stepNumber: 1,
          explanation: 'Identify the principal value $\\alpha$ in $[-\\pi/2, \\pi/2]$:',
          math: '\\sin\\alpha = -\\frac{\\sqrt{3}}{2} \\implies \\alpha = -\\frac{\\pi}{3}'
        },
        {
          stepNumber: 2,
          explanation: 'Apply the general solution formula for sine:',
          math: '2x = n\\pi + (-1)^n \\left(-\\frac{\\pi}{3}\\right) = n\\pi - (-1)^n \\frac{\\pi}{3}, \\quad n \\in \\mathbb{Z}'
        },
        {
          stepNumber: 3,
          explanation: 'Divide both sides by 2 to isolate $x$:',
          math: 'x = \\frac{n\\pi}{2} - (-1)^n \\frac{\\pi}{6}, \\quad n \\in \\mathbb{Z}'
        },
        {
          stepNumber: 4,
          explanation: 'Generate all principal solutions in the interval $[0, 2\\pi)$ by testing integer values of $n$:',
          math: 'n = 1: x = \\frac{\\pi}{2} + \\frac{\\pi}{6} = \\frac{2\\pi}{3} \\\\ n = 2: x = \\pi - \\frac{\\pi}{6} = \\frac{5\\pi}{6} \\\\ n = 3: x = \\frac{3\\pi}{2} + \\frac{\\pi}{6} = \\frac{5\\pi}{3} \\\\ n = 4: x = 2\\pi - \\frac{\\pi}{6} = \\frac{11\\pi}{6}'
        }
      ],
      finalAnswer: 'x = \\frac{n\\pi}{2} - (-1)^n \\frac{\\pi}{6} \\; (n \\in \\mathbb{Z}); \\quad \\text{In } [0, 2\\pi): x \\in \\left\\{\\frac{2\\pi}{3}, \\frac{5\\pi}{6}, \\frac{5\\pi}{3}, \\frac{11\\pi}{6}\\right\\}',
      verification: 'For $x = 2\\pi/3$: $\\sin(4\\pi/3) = -\\sqrt{3}/2$. For $x = 5\\pi/6$: $\\sin(5\\pi/3) = -\\sqrt{3}/2$. Exactly 4 roots in $[0, 2\\pi)$. Consistent.',
      trap: 'Do not forget that $2x$ doubles the number of solutions in $[0, 2\\pi)$. There are 4 solutions, not 2.'
    },
    {
      id: 'm8-ex-2',
      title: 'Factoring Quadratic Form without Root Loss',
      problem: 'Solve for $x \\in [0, 2\\pi)$: $2\\cos^2 x + 3\\sin x = 0$.',
      given: ['$2\\cos^2 x + 3\\sin x = 0$'],
      concept: 'Convert all terms to a single trigonometric function using $\\cos^2 x = 1 - \\sin^2 x$ to obtain a quadratic in $\\sin x$. Verify roots lie in $[-1, 1]$.',
      steps: [
        {
          stepNumber: 1,
          explanation: 'Substitute $\\cos^2 x = 1 - \\sin^2 x$ into the equation:',
          math: '2(1 - \\sin^2 x) + 3\\sin x = 0 \\implies 2 - 2\\sin^2 x + 3\\sin x = 0'
        },
        {
          stepNumber: 2,
          explanation: 'Multiply by $-1$ to establish standard quadratic form:',
          math: '2\\sin^2 x - 3\\sin x - 2 = 0'
        },
        {
          stepNumber: 3,
          explanation: 'Factor the quadratic in $\\sin x$:',
          math: '(2\\sin x + 1)(\\sin x - 2) = 0'
        },
        {
          stepNumber: 4,
          explanation: 'Analyze each factor independently:',
          math: '\\sin x - 2 = 0 \\implies \\sin x = 2 \\quad (\\text{Impossible as } |\\sin x| \\le 1) \\\\ 2\\sin x + 1 = 0 \\implies \\sin x = -\\frac{1}{2}'
        },
        {
          stepNumber: 5,
          explanation: 'Find roots for $\\sin x = -1/2$ in $[0, 2\\pi)$ (Quadrants III and IV):',
          math: 'x = \\pi + \\frac{\\pi}{6} = \\frac{7\\pi}{6}, \\quad x = 2\\pi - \\frac{\\pi}{6} = \\frac{11\\pi}{6}'
        }
      ],
      finalAnswer: 'x = \\frac{7\\pi}{6}, \\quad x = \\frac{11\\pi}{6}',
      verification: 'Substitute $x = 7\\pi/6$: $2(- \\sqrt{3}/2)^2 + 3(-1/2) = 2(3/4) - 3/2 = 3/2 - 3/2 = 0$. Holds identically.',
      trap: 'Never forget to discard $\\sin x = 2$. Sine can never exceed 1.'
    },
    {
      id: 'm8-ex-3',
      title: 'Solving Linear Combination via Auxiliary Angle',
      problem: 'Find the general solution of the equation: $\\sqrt{3}\\cos x + \\sin x = \\sqrt{2}$.',
      given: ['$\\sqrt{3}\\cos x + \\sin x = \\sqrt{2}$'],
      concept: 'Divide by $R = \\sqrt{(\\sqrt{3})^2 + 1^2} = 2$ to collapse into $\\cos(x - \\pi/6) = \\cos\\alpha$.',
      steps: [
        {
          stepNumber: 1,
          explanation: 'Calculate amplitude $R = \\sqrt{3 + 1} = 2$ and divide the entire equation by 2:',
          math: '\\frac{\\sqrt{3}}{2}\\cos x + \\frac{1}{2}\\sin x = \\frac{\\sqrt{2}}{2} = \\frac{1}{\\sqrt{2}}'
        },
        {
          stepNumber: 2,
          explanation: 'Recognize $\\cos(\\pi/6) = \\sqrt{3}/2$ and $\\sin(\\pi/6) = 1/2$:',
          math: '\\cos x \\cos\\left(\\frac{\\pi}{6}\\right) + \\sin x \\sin\\left(\\frac{\\pi}{6}\\right) = \\frac{1}{\\sqrt{2}}'
        },
        {
          stepNumber: 3,
          explanation: 'Apply compound cosine identity $\\cos(x - \\pi/6)$:',
          math: '\\cos\\left(x - \\frac{\\pi}{6}\\right) = \\cos\\left(\\frac{\\pi}{4}\\right)'
        },
        {
          stepNumber: 4,
          explanation: 'Apply general solution formula for cosine: $\\theta = 2n\\pi \\pm \\alpha$:',
          math: 'x - \\frac{\\pi}{6} = 2n\\pi \\pm \\frac{\\pi}{4} \\implies x = 2n\\pi + \\frac{\\pi}{6} \\pm \\frac{\\pi}{4}, \\quad n \\in \\mathbb{Z}'
        }
      ],
      finalAnswer: 'x = 2n\\pi + \\frac{5\\pi}{12} \\quad \\text{or} \\quad x = 2n\\pi - \\frac{\\pi}{12}, \\quad n \\in \\mathbb{Z}',
      verification: 'For $n = 0$: $x_1 = 5\\pi/12 = 75^\\circ$. $\\sqrt{3}\\cos 75^\\circ + \\sin 75^\\circ = \\sqrt{3}(\\frac{\\sqrt{6}-\\sqrt{2}}{4}) + \\frac{\\sqrt{6}+\\sqrt{2}}{4} = \\frac{3\\sqrt{2}-\\sqrt{6}+\\sqrt{6}+\\sqrt{2}}{4} = \\frac{4\\sqrt{2}}{4} = \\sqrt{2}$. Exact match.',
      trap: 'Do not square both sides initially; squaring introduces false extraneous solutions.'
    },
    {
      id: 'm8-ex-4',
      title: 'Common Factor Root Loss Prevention',
      problem: 'Find all solutions in $[0, 2\\pi)$ to: $\\sin 2x = \\cos x$.',
      given: ['$\\sin 2x = \\cos x$'],
      concept: 'Expand $\\sin 2x = 2\\sin x \\cos x$, transpose to one side, and factor. NEVER cancel $\\cos x$ without checking $\\cos x = 0$!',
      steps: [
        {
          stepNumber: 1,
          explanation: 'Expand double angle and transpose to LHS:',
          math: '2\\sin x \\cos x - \\cos x = 0'
        },
        {
          stepNumber: 2,
          explanation: 'Factor out the common term $\\cos x$:',
          math: '\\cos x (2\\sin x - 1) = 0'
        },
        {
          stepNumber: 3,
          explanation: 'Set each factor to zero:',
          math: '\\text{Case 1: } \\cos x = 0 \\implies x = \\frac{\\pi}{2}, \\; \\frac{3\\pi}{2} \\\\ \\text{Case 2: } 2\\sin x - 1 = 0 \\implies \\sin x = \\frac{1}{2} \\implies x = \\frac{\\pi}{6}, \\; \\frac{5\\pi}{6}'
        }
      ],
      finalAnswer: 'x \\in \\left\\{\\frac{\\pi}{6}, \\frac{\\pi}{2}, \\frac{5\\pi}{6}, \\frac{3\\pi}{2}\\right\\}',
      verification: 'At $x = \\pi/2$: $\\sin(\\pi) = 0, \\cos(\\pi/2) = 0$. Valid. At $x = 3\\pi/2$: $\\sin(3\\pi) = 0, \\cos(3\\pi/2) = 0$. Valid. 4 distinct roots.',
      trap: 'Dividing both sides by $\\cos x$ immediately loses the roots $x = \\pi/2$ and $3\\pi/2$! Always factor instead of dividing.'
    },
    {
      id: 'm8-ex-5',
      title: 'Simultaneous Trigonometric System',
      problem: 'Find the general values of $\\theta$ satisfying simultaneously: $\\sin\\theta = -\\frac{1}{2}$ and $\\tan\\theta = \\frac{1}{\\sqrt{3}}$.',
      given: ['$\\sin\\theta = -1/2$', '$\\tan\\theta = 1/\\sqrt{3}$'],
      concept: 'Determine the unique quadrant where both signs match. $\\sin < 0$ and $\\tan > 0$ restricts $\\theta$ strictly to Quadrant III. General solution is $2n\\pi + \\alpha$.',
      steps: [
        {
          stepNumber: 1,
          explanation: 'Identify the common quadrant from signs:',
          math: '\\sin\\theta &lt; 0 \\implies \\text{Q-III or Q-IV}, \\quad \\tan\\theta &gt; 0 \\implies \\text{Q-I or Q-III} \\implies \\theta \\in \\text{Quadrant III}'
        },
        {
          stepNumber: 2,
          explanation: 'Find the smallest positive common angle in Quadrant III:',
          math: '\\alpha = \\pi + \\frac{\\pi}{6} = \\frac{7\\pi}{6}'
        },
        {
          stepNumber: 3,
          explanation: 'Because both functions must match simultaneously, period is $2\\pi$ (not $\\pi$):',
          math: '\\theta = 2n\\pi + \\frac{7\\pi}{6}, \\quad n \\in \\mathbb{Z}'
        }
      ],
      finalAnswer: '\\theta = 2n\\pi + \\frac{7\\pi}{6}, \\quad n \\in \\mathbb{Z}',
      verification: 'For $\\theta = 7\\pi/6$: $\\sin(7\\pi/6) = -1/2$, $\\tan(7\\pi/6) = 1/\\sqrt{3}$. Both conditions satisfied simultaneously.',
      trap: 'Do not use $n\\pi + 7\\pi/6$. For odd $n$, the angle lands in Quadrant I where $\\sin\\theta = +1/2 \\ne -1/2$. Simultaneous solutions require period $2n\\pi$.'
    },
    {
      id: 'm8-ex-6',
      title: 'Sum-to-Product Equation with Multiple Frequencies',
      problem: 'Solve in $[0, \\pi]$: $\\cos x + \\cos 2x + \\cos 3x = 0$.',
      given: ['$\\cos x + \\cos 2x + \\cos 3x = 0$'],
      concept: 'Pair $\\cos 3x + \\cos x = 2\\cos 2x \\cos x$ to factor out $\\cos 2x$.',
      steps: [
        {
          stepNumber: 1,
          explanation: 'Group the outer terms and transform to product:',
          math: '(\\cos 3x + \\cos x) + \\cos 2x = 0 \\implies 2\\cos 2x \\cos x + \\cos 2x = 0'
        },
        {
          stepNumber: 2,
          explanation: 'Factor out the common term $\\cos 2x$:',
          math: '\\cos 2x (2\\cos x + 1) = 0'
        },
        {
          stepNumber: 3,
          explanation: 'Solve Case 1 ($\\cos 2x = 0$) in $[0, \\pi]$:',
          math: '2x = \\frac{\\pi}{2}, \\; \\frac{3\\pi}{2} \\implies x = \\frac{\\pi}{4}, \\; \\frac{3\\pi}{4}'
        },
        {
          stepNumber: 4,
          explanation: 'Solve Case 2 ($2\\cos x + 1 = 0 \\implies \\cos x = -1/2$) in $[0, \\pi]$:',
          math: 'x = \\pi - \\frac{\\pi}{3} = \\frac{2\\pi}{3}'
        }
      ],
      finalAnswer: 'x \\in \\left\\{\\frac{\\pi}{4}, \\frac{2\\pi}{3}, \\frac{3\\pi}{4}\\right\\}',
      verification: 'At $\\pi/4$: $\\cos(\\pi/4) + \\cos(\\pi/2) + \\cos(3\\pi/4) = \\sqrt{2}/2 + 0 - \\sqrt{2}/2 = 0$. At $2\\pi/3$: $-1/2 - 1/2 + 1 = 0$. All 3 roots verified.',
      trap: 'Pairing $\\cos x + \\cos 2x$ produces fractional angles like $3x/2$, which makes factoring impossible. Always pair $x$ and $3x$ to create $2x$.'
    }
  ];

  return (
    <div className="space-y-8 sm:space-y-10 text-white font-sans">
      <div className="space-y-2 border-b border-white/10 pb-6">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30">
            Module 08 • Trigonometric Equations &amp; General Solutions
          </span>
          <span className="text-xs font-mono text-white/40">30 Mins Read</span>
        </div>
        <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white font-heading">
          Trigonometric Equations and General Solutions
        </h2>
        <p className="text-xs sm:text-sm text-white/60 max-w-3xl leading-relaxed">
          Master the complete theory of trigonometric equations: principal vs. general solutions, periodicity, the <InlineMath math="(-1)^n" /> parity factor for sine, quadratic factorizations, root-loss prevention, and simultaneous systems.
        </p>
      </div>

      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">01</span>
          <h3>Foundational General Solution Formulas</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="p-4 rounded-xl bg-[#090D22] border border-amber-500/20 space-y-2">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase">Sine Family</span>
            <BlockMath math="\\sin\\theta = \\sin\\alpha" />
            <BlockMath math="\\theta = n\\pi + (-1)^n \\alpha" />
            <p className="text-[11px] text-white/50"><InlineMath math="\\alpha \\in [-\\pi/2, \\pi/2], \\; n \\in \\mathbb{Z}" /></p>
          </div>
          <div className="p-4 rounded-xl bg-[#090D22] border border-cyan-500/20 space-y-2">
            <span className="text-xs font-mono font-bold text-cyan-400 uppercase">Cosine Family</span>
            <BlockMath math="\\cos\\theta = \\cos\\alpha" />
            <BlockMath math="\\theta = 2n\\pi \\pm \\alpha" />
            <p className="text-[11px] text-white/50"><InlineMath math="\\alpha \\in [0, \\pi], \\; n \\in \\mathbb{Z}" /></p>
          </div>
          <div className="p-4 rounded-xl bg-[#090D22] border border-purple-500/20 space-y-2">
            <span className="text-xs font-mono font-bold text-purple-400 uppercase">Tangent Family</span>
            <BlockMath math="\\tan\\theta = \\tan\\alpha" />
            <BlockMath math="\\theta = n\\pi + \\alpha" />
            <p className="text-[11px] text-white/50"><InlineMath math="\\alpha \\in (-\\pi/2, \\pi/2), \\; n \\in \\mathbb{Z}" /></p>
          </div>
        </div>
        <div className="p-4 rounded-xl bg-gradient-to-r from-amber-500/10 via-[#0D0B1C] to-cyan-500/10 border border-white/10 space-y-2 text-center">
          <span className="text-xs font-mono font-bold text-amber-300 uppercase block">Square Forms Identity</span>
          <BlockMath math="\\sin^2\\theta = \\sin^2\\alpha \\iff \\cos^2\\theta = \\cos^2\\alpha \\iff \\tan^2\\theta = \\tan^2\\alpha \\implies \\theta = n\\pi \\pm \\alpha" />
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2 text-cyan-400 font-heading font-bold text-sm sm:text-base">
          <Sparkles className="w-5 h-5 text-cyan-400" />
          <h3>Interactive Laboratory: Trigonometric Equation Solver</h3>
        </div>
        <TrigEquationSolver />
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
            <strong className="text-rose-300 block">Trap 1: Dividing by Variable Trigonometric Factors</strong>
            <p className="text-white/60">
              In <InlineMath math="\\sin 2x = \\cos x" />, dividing by <InlineMath math="\\cos x" /> to get <InlineMath math="2\\sin x = 1" /> permanently loses the roots where <InlineMath math="\\cos x = 0" />. <strong className="text-white">Never divide by a term that can equal zero</strong>; always factor.
            </p>
          </div>
          <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
            <strong className="text-rose-300 block">Trap 2: Ignoring Existence Bounds <InlineMath math="|k| \le 1" /></strong>
            <p className="text-white/60">
              Equations like <InlineMath math="\\sin x = 1.4" /> or <InlineMath math="\\cos x = -2" /> have NO real solutions. Always verify that target values for sine and cosine lie strictly in <InlineMath math="[-1, 1]" />.
            </p>
          </div>
        </div>
      </section>

      <section className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-amber-500/10 via-[#090D22] to-cyan-500/10 border border-white/10 space-y-3">
        <div className="flex items-center gap-2 text-amber-400 font-bold text-xs sm:text-sm font-heading">
          <Lightbulb className="w-4 h-4 text-amber-400" />
          <h4>Module 08 Summary &amp; Essential Formulas</h4>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] font-mono text-center">
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-amber-400 block font-bold"><InlineMath math="\\sin\\theta = \\sin\\alpha" /></span>
            <span><InlineMath math="n\\pi + (-1)^n\\alpha" /></span>
          </div>
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-amber-400 block font-bold"><InlineMath math="\\cos\\theta = \\cos\\alpha" /></span>
            <span><InlineMath math="2n\\pi \\pm \\alpha" /></span>
          </div>
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-amber-400 block font-bold"><InlineMath math="\\tan\\theta = \\tan\\alpha" /></span>
            <span><InlineMath math="n\\pi + \\alpha" /></span>
          </div>
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-amber-400 block font-bold">Square Form</span>
            <span><InlineMath math="n\\pi \\pm \\alpha" /></span>
          </div>
        </div>
      </section>
    </div>
  );
}
