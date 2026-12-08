import React from 'react';
import { BookOpen, Sparkles, AlertTriangle, CheckCircle2, ArrowRight, Lightbulb, Compass, Zap, Undo2 } from 'lucide-react';
import { InlineMath, BlockMath, FormattedMathText } from '../../MathView';
import { SolvedExampleCard, SolvedExampleData } from '../../SolvedExampleCard';
import { InverseTrigExplorer } from './InverseTrigExplorer';

export function Module10DetailedRead() {
  const examples: SolvedExampleData[] = [
    {
      id: 'm10-ex-1',
      title: 'Principal Value Evaluation of Arcsine with Negative Argument',
      problem: 'Find the exact principal value of $\\arcsin\\left(-\\frac{1}{2}\\right)$ in radians and degrees.',
      given: ['$\\theta = \\arcsin(-1/2)$'],
      concept: 'Principal value branch for $\\arcsin x$ is strictly $[-\\pi/2, \\pi/2]$. Parity identity: $\\arcsin(-x) = -\\arcsin x$.',
      steps: [
        {
          stepNumber: 1,
          explanation: 'Identify the angle in $[0, \\pi/2]$ whose sine is $1/2$:',
          math: '\\sin\\left(\\frac{\\pi}{6}\\right) = \\frac{1}{2} \\implies \\arcsin\\left(\\frac{1}{2}\\right) = \\frac{\\pi}{6}'
        },
        {
          stepNumber: 2,
          explanation: 'Apply the odd function parity rule for arcsine:',
          math: '\\arcsin\\left(-\\frac{1}{2}\\right) = -\\arcsin\\left(\\frac{1}{2}\\right) = -\\frac{\\pi}{6}'
        },
        {
          stepNumber: 3,
          explanation: 'Convert to degrees and verify inclusion in the principal branch $[-\\pi/2, \\pi/2]$:',
          math: '-\\frac{\\pi}{6} = -30^\\circ \\in [-90^\\circ, 90^\\circ] \\quad \\checkmark'
        }
      ],
      finalAnswer: '\\arcsin\\left(-\\frac{1}{2}\\right) = -\\frac{\\pi}{6} = -30^\\circ',
      verification: '$\\sin(-\\pi/6) = -\\sin(\\pi/6) = -1/2$. $-\\pi/6$ lies inside the closed principal branch $[-\\pi/2, \\pi/2]$. Accurate.',
      trap: 'Do not write $11\\pi/6$ ($330^\\circ$) or $7\\pi/6$ ($210^\\circ$). Even though $\\sin(11\\pi/6) = -1/2$, these values lie outside the principal range $[-\\pi/2, \\pi/2]$.'
    },
    {
      id: 'm10-ex-2',
      title: 'Principal Value Evaluation of Arccosine with Negative Argument',
      problem: 'Find the exact principal value of $\\arccos\\left(-\\frac{\\sqrt{3}}{2}\\right)$.',
      given: ['$\\theta = \\arccos(-\\sqrt{3}/2)$'],
      concept: 'Principal value branch for $\\arccos x$ is strictly $[0, \\pi]$. Identity: $\\arccos(-x) = \\pi - \\arccos x$.',
      steps: [
        {
          stepNumber: 1,
          explanation: 'Find the reference angle in $[0, \\pi/2]$ whose cosine is $\\sqrt{3}/2$:',
          math: '\\cos\\left(\\frac{\\pi}{6}\\right) = \\frac{\\sqrt{3}}{2} \\implies \\arccos\\left(\\frac{\\sqrt{3}}{2}\\right) = \\frac{\\pi}{6}'
        },
        {
          stepNumber: 2,
          explanation: 'Apply the arccosine negative argument identity:',
          math: '\\arccos\\left(-\\frac{\\sqrt{3}}{2}\\right) = \\pi - \\arccos\\left(\\frac{\\sqrt{3}}{2}\\right) = \\pi - \\frac{\\pi}{6} = \\frac{5\\pi}{6}'
        },
        {
          stepNumber: 3,
          explanation: 'Verify that the angle lies within the principal branch $[0, \\pi]$:',
          math: '\\frac{5\\pi}{6} = 150^\\circ \\in [0^\\circ, 180^\\circ] \\quad \\checkmark'
        }
      ],
      finalAnswer: '\\arccos\\left(-\\frac{\\sqrt{3}}{2}\\right) = \\frac{5\\pi}{6} = 150^\\circ',
      verification: '$\\cos(5\\pi/6) = \\cos(\\pi - \\pi/6) = -\\cos(\\pi/6) = -\\sqrt{3}/2$. Lies inside $[0, \\pi]$. Exact match.',
      trap: '$\\arccos(-x) \\ne -\\arccos x$! Writing $-\\pi/6$ is completely wrong because the range of $\\arccos x$ is strictly non-negative: $[0, \\pi]$.'
    },
    {
      id: 'm10-ex-3',
      title: 'Evaluating $\\sin^{-1}(\\sin x)$ Outside the Principal Range',
      problem: 'Evaluate the exact value of $\\arcsin\\left(\\sin\\frac{3\\pi}{5}\\right)$.',
      given: ['Expression $\\arcsin(\\sin(3\\pi/5))$'],
      concept: '$\\arcsin(\\sin x) = x$ ONLY when $x \\in [-\\pi/2, \\pi/2]$. Here $3\\pi/5 = 108^\\circ > 90^\\circ$. Use $\\sin x = \\sin(\\pi - x)$ to bring the angle into the principal branch.',
      steps: [
        {
          stepNumber: 1,
          explanation: 'Observe that $3\\pi/5 = 108^\\circ$ lies in Quadrant II, outside the principal branch $[-\\pi/2, \\pi/2]$:',
          math: '\\frac{3\\pi}{5} \\notin \\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right] \\implies \\arcsin\\left(\\sin\\frac{3\\pi}{5}\\right) \\ne \\frac{3\\pi}{5}'
        },
        {
          stepNumber: 2,
          explanation: 'Apply the allied angle identity $\\sin\\theta = \\sin(\\pi - \\theta)$:',
          math: '\\sin\\left(\\frac{3\\pi}{5}\\right) = \\sin\\left(\\pi - \\frac{3\\pi}{5}\\right) = \\sin\\left(\\frac{2\\pi}{5}\\right)'
        },
        {
          stepNumber: 3,
          explanation: 'Check if $2\\pi/5 = 72^\\circ$ lies within the principal range $[-\\pi/2, \\pi/2]$:',
          math: '\\frac{2\\pi}{5} = 72^\\circ \\in \\left[-90^\\circ, 90^\\circ\\right] \\quad \\checkmark'
        },
        {
          stepNumber: 4,
          explanation: 'Apply the inverse cancellation property within the valid branch:',
          math: '\\arcsin\\left(\\sin\\frac{2\\pi}{5}\\right) = \\frac{2\\pi}{5}'
        }
      ],
      finalAnswer: '\\arcsin\\left(\\sin\\frac{3\\pi}{5}\\right) = \\frac{2\\pi}{5}',
      verification: '$\\sin(3\\pi/5) = \\sin 108^\\circ = \\sin 72^\\circ = \\sin(2\\pi/5) \\approx 0.9511$. $\\arcsin(0.9511) = 72^\\circ = 2\\pi/5$. Completely verified.',
      trap: 'Blindly canceling $\\arcsin(\\sin x) = x$ to get $3\\pi/5$ is the single most tested trap in IISER IAT and JEE.'
    },
    {
      id: 'm10-ex-4',
      title: 'Evaluating $\\cos^{-1}(\\cos x)$ Outside the Principal Range',
      problem: 'Evaluate the exact value of $\\arccos\\left(\\cos\\frac{7\\pi}{6}\\right)$.',
      given: ['Expression $\\arccos(\\cos(7\\pi/6))$'],
      concept: '$\\arccos(\\cos x) = x$ ONLY when $x \\in [0, \\pi]$. Here $7\\pi/6 = 210^\\circ > 180^\\circ$. Use $\\cos x = \\cos(2\\pi - x)$ to reflect into $[0, \\pi]$.',
      steps: [
        {
          stepNumber: 1,
          explanation: 'Check principal branch constraint: $7\\pi/6 \\notin [0, \\pi]$:',
          math: '\\frac{7\\pi}{6} = 210^\\circ > 180^\\circ \\implies \\arccos\\left(\\cos\\frac{7\\pi}{6}\\right) \\ne \\frac{7\\pi}{6}'
        },
        {
          stepNumber: 2,
          explanation: 'Apply circular reflection identity $\\cos\\theta = \\cos(2\\pi - \\theta)$:',
          math: '\\cos\\left(\\frac{7\\pi}{6}\\right) = \\cos\\left(2\\pi - \\frac{7\\pi}{6}\\right) = \\cos\\left(\\frac{5\\pi}{6}\\right)'
        },
        {
          stepNumber: 3,
          explanation: 'Check if $5\\pi/6 = 150^\\circ$ lies within $[0, \\pi]$:',
          math: '\\frac{5\\pi}{6} = 150^\\circ \\in [0, \\pi] \\quad \\checkmark'
        },
        {
          stepNumber: 4,
          explanation: 'Apply inverse cancellation:',
          math: '\\arccos\\left(\\cos\\frac{5\\pi}{6}\\right) = \\frac{5\\pi}{6}'
        }
      ],
      finalAnswer: '\\arccos\\left(\\cos\\frac{7\\pi}{6}\\right) = \\frac{5\\pi}{6}',
      verification: '$\\cos(7\\pi/6) = -\\sqrt{3}/2$. $\\arccos(-\\sqrt{3}/2) = 5\\pi/6$. Exact match.',
      trap: 'Do not use $\\pi - 7\\pi/6 = -\\pi/6$; that is outside the range $[0, \\pi]$. Always reflect cosine via $2\\pi - x$.'
    },
    {
      id: 'm10-ex-5',
      title: 'Algebraic Evaluation of Nested Trigonometric Expressions',
      problem: 'Find the exact algebraic value of $\\tan\\left(\\arcsin\\frac{3}{5} + \\arccos\\frac{5}{13}\\right)$.',
      given: ['Let $\\alpha = \\arcsin(3/5)$ and $\\beta = \\arccos(5/13)$'],
      concept: 'Convert inverse trigonometric arguments into tangent values: $\\tan\\alpha = \\frac{3}{4}$, $\\tan\\beta = \\frac{12}{5}$. Use compound tangent identity.',
      steps: [
        {
          stepNumber: 1,
          explanation: 'From $\\sin\\alpha = 3/5$ (where $\\alpha \\in (0, \\pi/2)$), find $\\cos\\alpha$ and $\\tan\\alpha$:',
          math: '\\cos\\alpha = \\sqrt{1 - (3/5)^2} = \\frac{4}{5} \\implies \\tan\\alpha = \\frac{3/5}{4/5} = \\frac{3}{4}'
        },
        {
          stepNumber: 2,
          explanation: 'From $\\cos\\beta = 5/13$ (where $\\beta \\in (0, \\pi/2)$), find $\\sin\\beta$ and $\\tan\\beta$:',
          math: '\\sin\\beta = \\sqrt{1 - (5/13)^2} = \\frac{12}{13} \\implies \\tan\\beta = \\frac{12/13}{5/13} = \\frac{12}{5}'
        },
        {
          stepNumber: 3,
          explanation: 'Apply the compound tangent addition formula $\\tan(\\alpha + \\beta)$:',
          math: '\\tan(\\alpha + \\beta) = \\frac{\\tan\\alpha + \\tan\\beta}{1 - \\tan\\alpha\\tan\\beta} = \\frac{\\frac{3}{4} + \\frac{12}{5}}{1 - \\left(\\frac{3}{4}\\right)\\left(\\frac{12}{5}\\right)}'
        },
        {
          stepNumber: 4,
          explanation: 'Simplify numerator and denominator:',
          math: '\\text{Numerator} = \\frac{15 + 48}{20} = \\frac{63}{20}, \\quad \\text{Denominator} = 1 - \\frac{36}{20} = -\\frac{16}{20}'
        },
        {
          stepNumber: 5,
          explanation: 'Divide to find the final value:',
          math: '\\tan(\\alpha + \\beta) = \\frac{63 / 20}{-16 / 20} = -\\frac{63}{16}'
        }
      ],
      finalAnswer: '\\tan\\left(\\arcsin\\frac{3}{5} + \\arccos\\frac{5}{13}\\right) = -\\frac{63}{16}',
      verification: '$\\alpha \\approx 36.87^\\circ$, $\\beta \\approx 67.38^\\circ$. $\\alpha + \\beta \\approx 104.25^\\circ$ (Quadrant II, where tangent is negative). $\\tan(104.25^\\circ) \\approx -3.9375$. $-63/16 = -3.9375$. Exact match.',
      trap: 'The negative sign is correct because the sum of the angles exceeds $90^\\circ$ and enters Quadrant II.'
    }
  ];

  return (
    <div className="space-y-8 sm:space-y-10 text-white font-sans">
      <div className="space-y-2 border-b border-white/10 pb-6">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30">
            Module 10 • Inverse Trigonometric Functions
          </span>
          <span className="text-xs font-mono text-white/40">25 Mins Read</span>
        </div>
        <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white font-heading">
          Inverse Trigonometric Functions
        </h2>
        <p className="text-xs sm:text-sm text-white/60 max-w-3xl leading-relaxed">
          Master the foundational theory of inverse circular functions: restricted domains, bijectivity criteria, the 6 principal value branches, and safe non-principal argument reduction.
        </p>
      </div>

      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">01</span>
          <h3>Why Domain Restriction is Mathematically Mandatory</h3>
        </div>
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          Trigonometric functions are periodic and hence <strong className="text-white">many-to-one</strong> across their natural domain <InlineMath math="\\mathbb{R}" />. A function possesses an inverse if and only if it is <strong className="text-amber-300">bijective (one-to-one and onto)</strong>. Therefore, mathematicians restrict the domains to standard <strong className="text-white">principal value branches</strong>:
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-xs font-mono text-left border-collapse border border-white/10 rounded-xl overflow-hidden">
            <thead className="bg-white/5 text-amber-400 uppercase">
              <tr>
                <th className="p-2.5 border-b border-white/10">Inverse Function</th>
                <th className="p-2.5 border-b border-white/10">Domain</th>
                <th className="p-2.5 border-b border-white/10">Principal Range (Branch)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-white/80">
              <tr>
                <td className="p-2 font-bold text-white"><InlineMath math="\\arcsin x" /> (<InlineMath math="\\sin^{-1} x" />)</td>
                <td className="p-2"><InlineMath math="[-1, 1]" /></td>
                <td className="p-2 text-emerald-300"><InlineMath math="[-\\pi/2, \\pi/2]" /></td>
              </tr>
              <tr>
                <td className="p-2 font-bold text-white"><InlineMath math="\\arccos x" /> (<InlineMath math="\\cos^{-1} x" />)</td>
                <td className="p-2"><InlineMath math="[-1, 1]" /></td>
                <td className="p-2 text-cyan-300"><InlineMath math="[0, \\pi]" /></td>
              </tr>
              <tr>
                <td className="p-2 font-bold text-white"><InlineMath math="\\arctan x" /> (<InlineMath math="\\tan^{-1} x" />)</td>
                <td className="p-2"><InlineMath math="\\mathbb{R}" /></td>
                <td className="p-2 text-purple-300"><InlineMath math="(-\\pi/2, \\pi/2)" /></td>
              </tr>
              <tr>
                <td className="p-2 font-bold text-white"><InlineMath math="\\operatorname{arccot} x" /></td>
                <td className="p-2"><InlineMath math="\\mathbb{R}" /></td>
                <td className="p-2 text-cyan-300"><InlineMath math="(0, \\pi)" /></td>
              </tr>
              <tr>
                <td className="p-2 font-bold text-white"><InlineMath math="\\operatorname{arcsec} x" /></td>
                <td className="p-2"><InlineMath math="(-\\infty, -1] \\cup [1, \\infty)" /></td>
                <td className="p-2 text-amber-300"><InlineMath math="[0, \\pi] \\setminus \\{\\pi/2\\}" /></td>
              </tr>
              <tr>
                <td className="p-2 font-bold text-white"><InlineMath math="\\operatorname{arccsc} x" /></td>
                <td className="p-2"><InlineMath math="(-\\infty, -1] \\cup [1, \\infty)" /></td>
                <td className="p-2 text-amber-300"><InlineMath math="[-\\pi/2, \\pi/2] \\setminus \\{0\\}" /></td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">02</span>
          <h3>The Two Families of Negative Arguments</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-purple-950/20 border border-purple-500/20 space-y-2">
            <span className="text-xs font-mono font-bold text-purple-400 uppercase">Odd Family (Centered at 0)</span>
            <p className="text-xs text-white/70">Reflects symmetrically across origin:</p>
            <BlockMath math="\\arcsin(-x) = -\\arcsin x" />
            <BlockMath math="\\arctan(-x) = -\\arctan x, \\quad \\operatorname{arccsc}(-x) = -\\operatorname{arccsc} x" />
          </div>
          <div className="p-4 rounded-xl bg-cyan-950/20 border border-cyan-500/20 space-y-2">
            <span className="text-xs font-mono font-bold text-cyan-400 uppercase">Shifted Family (Centered at <InlineMath math="\\pi/2" />)</span>
            <p className="text-xs text-white/70">Reflects across <InlineMath math="\\pi/2" /> via <InlineMath math="\\pi - f(x)" />:</p>
            <BlockMath math="\\arccos(-x) = \\pi - \\arccos x" />
            <BlockMath math="\\operatorname{arccot}(-x) = \\pi - \\operatorname{arccot} x, \\quad \\operatorname{arcsec}(-x) = \\pi - \\operatorname{arcsec} x" />
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2 text-cyan-400 font-heading font-bold text-sm sm:text-base">
          <Sparkles className="w-5 h-5 text-cyan-400" />
          <h3>Interactive Laboratory: Inverse Trigonometric Function Explorer</h3>
        </div>
        <InverseTrigExplorer />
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
            <strong className="text-rose-300 block">Trap 1: Blind Cancellation <InlineMath math="\sin^{-1}(\sin x) = x" /></strong>
            <p className="text-white/60">
              <InlineMath math="\\sin^{-1}(\\sin x) = x" /> ONLY if <InlineMath math="x \\in [-\\pi/2, \\pi/2]" />. For <InlineMath math="x = 2\\pi/3" />, <InlineMath math="\\sin^{-1}(\\sin(2\\pi/3)) = \\pi/3" />, NOT <InlineMath math="2\\pi/3" />.
            </p>
          </div>
          <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
            <strong className="text-rose-300 block">Trap 2: Confusing <InlineMath math="\arccos(-x)" /> with <InlineMath math="-\arccos x" /></strong>
            <p className="text-white/60">
              The range of <InlineMath math="\\arccos x" /> is <InlineMath math="[0, \\pi]" />. It can NEVER output a negative number. Always use <InlineMath math="\\arccos(-x) = \\pi - \\arccos x" />.
            </p>
          </div>
        </div>
      </section>

      <section className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-amber-500/10 via-[#090D22] to-cyan-500/10 border border-white/10 space-y-3">
        <div className="flex items-center gap-2 text-amber-400 font-bold text-xs sm:text-sm font-heading">
          <Lightbulb className="w-4 h-4 text-amber-400" />
          <h4>Module 10 Summary &amp; Essential Formulas</h4>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] font-mono text-center">
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-amber-400 block font-bold">Arcsine Range</span>
            <span><InlineMath math="[-\\pi/2, \\pi/2]" /></span>
          </div>
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-amber-400 block font-bold">Arccosine Range</span>
            <span><InlineMath math="[0, \\pi]" /></span>
          </div>
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-amber-400 block font-bold">Arctangent Range</span>
            <span><InlineMath math="(-\\pi/2, \\pi/2)" /></span>
          </div>
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-amber-400 block font-bold">Negative Cos</span>
            <span><InlineMath math="\\pi - \\arccos x" /></span>
          </div>
        </div>
      </section>
    </div>
  );
}
