import React from 'react';
import { BookOpen, Sparkles, AlertTriangle, CheckCircle2, ArrowRight, Lightbulb, Compass, Zap, LineChart } from 'lucide-react';
import { InlineMath, BlockMath, FormattedMathText } from '../../MathView';
import { SolvedExampleCard, SolvedExampleData } from '../../SolvedExampleCard';
import { AdvancedGraphingStudio } from './AdvancedGraphingStudio';

export function Module12DetailedRead() {
  const examples: SolvedExampleData[] = [
    {
      id: 'm12-ex-1',
      title: 'Determining Amplitude, Period, Phase Shift, and Vertical Shift',
      problem: 'Analyze the curve $y = -3\\sin\\left(2x - \\frac{\\pi}{3}\\right) + 4$. Find its amplitude, fundamental period, phase shift, vertical shift, and range.',
      given: ['Function $y = -3\\sin\\left(2x - \\frac{\\pi}{3}\\right) + 4$'],
      concept: 'Standard form $y = A\\sin(B(x - C)) + D$. Amplitude $= |A|$, Period $T = \\frac{2\\pi}{|B|}$, Phase shift $= C$, Vertical shift $= D$, Range $= [D - |A|, D + |A|]$.',
      steps: [
        {
          stepNumber: 1,
          explanation: 'Factor out the frequency coefficient $B = 2$ from the sinusoidal argument:',
          math: 'y = -3\\sin\\left(2\\left(x - \\frac{\\pi}{6}\\right)\\right) + 4'
        },
        {
          stepNumber: 2,
          explanation: 'Read off the core transformation parameters:',
          math: 'A = -3, \\quad B = 2, \\quad C = \\frac{\\pi}{6}, \\quad D = 4'
        },
        {
          stepNumber: 3,
          explanation: 'Compute Amplitude and Fundamental Period:',
          math: '\\text{Amplitude} = |-3| = 3, \\quad \\text{Period } T = \\frac{2\\pi}{2} = \\pi'
        },
        {
          stepNumber: 4,
          explanation: 'State the Phase Shift and Vertical Shift:',
          math: '\\text{Phase Shift} = +\\frac{\\pi}{6} \\text{ (shifted right by } \\frac{\\pi}{6}\\text{)}, \\quad \\text{Vertical Shift} = +4'
        },
        {
          stepNumber: 5,
          explanation: 'Compute the exact Range of the function:',
          math: '\\text{Range} = [D - |A|, D + |A|] = [4 - 3, 4 + 3] = [1, 7]'
        }
      ],
      finalAnswer: '\\text{Amplitude} = 3, \\; \\text{Period} = \\pi, \\; \\text{Phase Shift} = \\frac{\\pi}{6} \\text{ right}, \\; \\text{Vertical Shift} = 4, \\; \\text{Range} = [1, 7]',
      verification: 'When sine takes value $+1$: $y = -3(1) + 4 = 1$ (minimum). When sine takes value $-1$: $y = -3(-1) + 4 = 7$ (maximum). Range is strictly $[1, 7]$. Consistent.',
      trap: 'The phase shift is $\\frac{\\pi}{6}$, NOT $\\frac{\\pi}{3}$. You must factor out $B = 2$ from the entire argument before reading the phase shift.'
    },
    {
      id: 'm12-ex-2',
      title: 'Counting Real Roots via Graphical Intersection',
      problem: 'Find the total number of real solutions to the transcendental equation: $\\sin x = \\frac{x}{10}$.',
      given: ['Equation $\\sin x = \\frac{x}{10}$'],
      concept: 'The roots correspond to the points of intersection between $y_1 = \\sin x$ and the straight line $y_2 = \\frac{x}{10}$. Since $|\\sin x| \\le 1$, intersections can occur ONLY when $|x| \\le 10$.',
      steps: [
        {
          stepNumber: 1,
          explanation: 'Bound the search domain using the range of sine:',
          math: '|\\sin x| \\le 1 \\implies \\left|\\frac{x}{10}\\right| \\le 1 \\implies -10 \\le x \\le 10'
        },
        {
          stepNumber: 2,
          explanation: 'Locate $x = 10$ relative to multiples of $\\pi$ ($3.14159$):',
          math: '3\\pi \\approx 9.42, \\quad \\frac{7\\pi}{2} \\approx 11.00 \\implies 3\\pi < 10 < \\frac{7\\pi}{2}'
        },
        {
          stepNumber: 3,
          explanation: 'Count intersections for $x > 0$ across each wave half-period:',
          math: '[0, \\pi]: \\text{ 1 intersection (at some } x_1 \\in (0, \\pi)) \\\\ [\\pi, 2\\pi]: \\text{ 0 intersections (line is positive, sine is negative)} \\\\ [2\\pi, 3\\pi]: \\text{ 2 intersections (sine rises above the line and falls back)}'
        },
        {
          stepNumber: 4,
          explanation: 'Check the interval $[3\\pi, 10]$:',
          math: '\\text{At } x = 3\\pi, y_2 = 3\\pi/10 \\approx 0.942. \\text{ On } [3\\pi, 10], \\sin x < 0 \\text{ while line } > 0 \\implies 0 \\text{ intersections.}'
        },
        {
          stepNumber: 5,
          explanation: 'Sum positive roots, the origin root, and negative roots by odd symmetry:',
          math: 'x > 0: 1 + 2 = 3 \\text{ roots} \\\\ x = 0: 1 \\text{ root (at origin)} \\\\ x < 0: 3 \\text{ roots (by symmetry)} \\\\ \\text{Total} = 3 + 1 + 3 = 7 \\text{ solutions}'
        }
      ],
      finalAnswer: '7 \\text{ real solutions}',
      verification: 'Roots occur at $x = 0, \\approx \\pm 2.85, \\pm 7.07, \\pm 7.98$. Exactly 7 roots.',
      trap: 'Do not forget the origin $(0, 0)$ as a solution. Also, remember that a sinusoidal crest that exceeds a line intersects it twice.'
    },
    {
      id: 'm12-ex-3',
      title: 'Graphing the Absolute Value Transformation $y = |\\cos x|$',
      problem: 'Determine the fundamental period, range, and sketch characteristics of the rectified function $f(x) = |\\cos x|$.',
      given: ['$f(x) = |\\cos x|$'],
      concept: 'The absolute value reflects all negative lobes ($y < 0$) across the $x$-axis. This halves the fundamental period: $T = \\frac{2\\pi}{2} = \\pi$.',
      steps: [
        {
          stepNumber: 1,
          explanation: 'Analyze the effect of the absolute value on the cosine wave:',
          math: '\\cos(x + \\pi) = -\\cos x \\implies |\\cos(x + \\pi)| = |-\\cos x| = |\\cos x|'
        },
        {
          stepNumber: 2,
          explanation: 'Determine the new fundamental period:',
          math: 'T = \\pi'
        },
        {
          stepNumber: 3,
          explanation: 'Determine the range of the rectified function:',
          math: '0 \\le |\\cos x| \\le 1 \\implies \\text{Range} = [0, 1]'
        },
        {
          stepNumber: 4,
          explanation: 'Identify the cusp (non-differentiable) sharp points where $\\cos x = 0$:',
          math: 'x = (2k + 1)\\frac{\\pi}{2}, \\quad k \\in \\mathbb{Z}'
        }
      ],
      finalAnswer: '\\text{Period} = \\pi, \\quad \\text{Range} = [0, 1], \\quad \\text{Sharp cusps at } x = (2k+1)\\frac{\\pi}{2}',
      verification: '$\\cos 0 = 1 \\implies |1| = 1$. $\\cos(\\pi/2) = 0 \\implies |0| = 0$. $\\cos\\pi = -1 \\implies |-1| = 1$. The wave bounces off the $x$-axis every $\\pi$ radians.',
      trap: 'The period of $|\\sin x|$ and $|\\cos x|$ is $\\pi$, NOT $2\\pi$. Rectification halves the period.'
    },
    {
      id: 'm12-ex-4',
      title: 'Locating Vertical Asymptotes of Tangent and Secant',
      problem: 'Find the general equations for all vertical asymptotes of the function $f(x) = 2\\tan\\left(3x - \\frac{\\pi}{4}\\right)$.',
      given: ['$f(x) = 2\\tan\\left(3x - \\frac{\\pi}{4}\\right)$'],
      concept: 'Vertical asymptotes of $\\tan\\theta$ occur wherever $\\cos\\theta = 0$, which is at $\\theta = (2n + 1)\\frac{\\pi}{2}$ for $n \\in \\mathbb{Z}$.',
      steps: [
        {
          stepNumber: 1,
          explanation: 'Set the argument equal to odd multiples of $\\pi/2$:',
          math: '3x - \\frac{\\pi}{4} = (2n + 1)\\frac{\\pi}{2} = n\\pi + \\frac{\\pi}{2}, \\quad n \\in \\mathbb{Z}'
        },
        {
          stepNumber: 2,
          explanation: 'Add $\\frac{\\pi}{4}$ to both sides:',
          math: '3x = n\\pi + \\frac{\\pi}{2} + \\frac{\\pi}{4} = n\\pi + \\frac{3\\pi}{4}'
        },
        {
          stepNumber: 3,
          explanation: 'Divide by 3 to isolate $x$:',
          math: 'x = \\frac{n\\pi}{3} + \\frac{\\pi}{4}, \\quad n \\in \\mathbb{Z}'
        }
      ],
      finalAnswer: 'x = \\frac{n\\pi}{3} + \\frac{\\pi}{4}, \\quad n \\in \\mathbb{Z}',
      verification: 'For $n = 0$: $x = \\pi/4$. Argument $= 3(\\pi/4) - \\pi/4 = 2\\pi/4 = \\pi/2$. $\\tan(\\pi/2)$ is infinite. For $n = 1$: $x = \\pi/3 + \\pi/4 = 7\\pi/12$. Argument $= 3(7\\pi/12) - \\pi/4 = 7\\pi/4 - \\pi/4 = 6\\pi/4 = 3\\pi/2$. $\\tan(3\\pi/2)$ is infinite. Exact match.',
      trap: 'Do not forget the phase shift $-\\pi/4$. Asymptotes shift along with the function.'
    },
    {
      id: 'm12-ex-5',
      title: 'Graph of $y = \\sin x + \\cos x$',
      problem: 'Analyze the graph of $y = \\sin x + \\cos x$. Find its amplitude, maximum, minimum, roots, and symmetry.',
      given: ['$y = \\sin x + \\cos x$'],
      concept: 'Use auxiliary angle transformation: $\\sin x + \\cos x = \\sqrt{2}\\sin(x + \\pi/4)$.',
      steps: [
        {
          stepNumber: 1,
          explanation: 'Transform into a single phase-shifted sinusoid:',
          math: 'y = \\sqrt{2}\\left(\\frac{1}{\\sqrt{2}}\\sin x + \\frac{1}{\\sqrt{2}}\\cos x\\right) = \\sqrt{2}\\sin\\left(x + \\frac{\\pi}{4}\\right)'
        },
        {
          stepNumber: 2,
          explanation: 'Identify amplitude, period, and range:',
          math: '\\text{Amplitude} = \\sqrt{2}, \\quad \\text{Period} = 2\\pi, \\quad \\text{Range} = [-\\sqrt{2}, \\sqrt{2}]'
        },
        {
          stepNumber: 3,
          explanation: 'Find the maximum value and location of crests:',
          math: 'y_{\\text{max}} = \\sqrt{2} \\quad \\text{at } x + \\frac{\\pi}{4} = \\frac{\\pi}{2} + 2k\\pi \\implies x = \\frac{\\pi}{4} + 2k\\pi'
        },
        {
          stepNumber: 4,
          explanation: 'Find the roots ($x$-intercepts):',
          math: 'y = 0 \\implies x + \\frac{\\pi}{4} = n\\pi \\implies x = n\\pi - \\frac{\\pi}{4}, \\quad n \\in \\mathbb{Z}'
        }
      ],
      finalAnswer: 'y = \\sqrt{2}\\sin\\left(x + \\frac{\\pi}{4}\\right), \\quad \\text{Extrema: } [-\\sqrt{2}, \\sqrt{2}], \\quad x\\text{-intercepts: } n\\pi - \\frac{\\pi}{4}',
      verification: 'At $x = \\pi/4$: $\\sin(\\pi/4) + \\cos(\\pi/4) = \\sqrt{2}/2 + \\sqrt{2}/2 = \\sqrt{2}$. At $x = 3\\pi/4$: $\\sin(3\\pi/4) + \\cos(3\\pi/4) = \\sqrt{2}/2 - \\sqrt{2}/2 = 0$. Completely consistent.',
      trap: 'The amplitude is $\\sqrt{2} \\approx 1.414$, not $1 + 1 = 2$.'
    }
  ];

  return (
    <div className="space-y-8 sm:space-y-10 text-white font-sans">
      <div className="space-y-2 border-b border-white/10 pb-6">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30">
            Module 12 • Graphical Analysis &amp; Transformations
          </span>
          <span className="text-xs font-mono text-white/40">30 Mins Read</span>
        </div>
        <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white font-heading">
          Graphs of Trigonometric and Inverse Trigonometric Functions
        </h2>
        <p className="text-xs sm:text-sm text-white/60 max-w-3xl leading-relaxed">
          Master the complete visual architecture of circular and inverse circular functions: amplitude scaling, horizontal frequency dilation, phase shifts, vertical translations, asymptotes, and modulus rectifications.
        </p>
      </div>

      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">01</span>
          <h3>The Universal Wave Transformation Form</h3>
        </div>
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          Every generalized sinusoid can be analyzed by factoring into the standard transformation model:
        </p>
        <div className="p-4 rounded-2xl bg-[#090D22] border border-amber-500/30 text-center space-y-2">
          <BlockMath math="y = A\sin(B(x - C)) + D \quad \text{or} \quad y = A\cos(B(x - C)) + D" />
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 text-xs font-mono text-center">
            <div className="p-2 rounded bg-black/40 border border-white/5">
              <span className="text-amber-400 block font-bold">Amplitude</span>
              <span><InlineMath math="|A|" /></span>
            </div>
            <div className="p-2 rounded bg-black/40 border border-white/5">
              <span className="text-cyan-400 block font-bold">Period</span>
              <span><InlineMath math="T = \\frac{2\\pi}{|B|}" /></span>
            </div>
            <div className="p-2 rounded bg-black/40 border border-white/5">
              <span className="text-purple-400 block font-bold">Phase Shift</span>
              <span><InlineMath math="C" /> (<InlineMath math="+" /> right, <InlineMath math="-" /> left)</span>
            </div>
            <div className="p-2 rounded bg-black/40 border border-white/5">
              <span className="text-emerald-400 block font-bold">Vertical Shift</span>
              <span><InlineMath math="D" /> (<InlineMath math="+" /> up, <InlineMath math="-" /> down)</span>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">02</span>
          <h3>Modulus &amp; Piecewise Transformations</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-[#090D22] border border-white/5 space-y-2">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase">Rectification: <InlineMath math="y = |f(x)|" /></span>
            <p className="text-xs text-white/70 leading-relaxed">
              Reflects all regions below the <InlineMath math="x" />-axis (<InlineMath math="y < 0" />) upward across the <InlineMath math="x" />-axis. Halves the period of standard sines and cosines to <InlineMath math="\pi" />:
            </p>
            <BlockMath math="\\text{Period of } |\\sin x|, \\; |\\cos x| = \\pi" />
          </div>
          <div className="p-4 rounded-xl bg-[#090D22] border border-white/5 space-y-2">
            <span className="text-xs font-mono font-bold text-cyan-400 uppercase">Even Fold: <InlineMath math="y = f(|x|)" /></span>
            <p className="text-xs text-white/70 leading-relaxed">
              Discards the left-hand graph (<InlineMath math="x < 0" />) and mirrors the right-hand graph (<InlineMath math="x \\ge 0" />) across the <InlineMath math="y" />-axis to produce an even function.
            </p>
            <BlockMath math="f(|-x|) = f(|x|)" />
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2 text-cyan-400 font-heading font-bold text-sm sm:text-base">
          <Sparkles className="w-5 h-5 text-cyan-400" />
          <h3>Interactive Laboratory: Advanced Trigonometric Graphing Studio</h3>
        </div>
        <AdvancedGraphingStudio />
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
            <strong className="text-rose-300 block">Trap 1: Reading Phase Shift without Factoring <InlineMath math="B" /></strong>
            <p className="text-white/60">
              In <InlineMath math="\sin(2x - \pi/3)" />, the phase shift is NOT <InlineMath math="\pi/3" />. Factoring gives <InlineMath math="\sin(2(x - \pi/6))" />, so the true horizontal shift is <InlineMath math="\pi/6" />.
            </p>
          </div>
          <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
            <strong className="text-rose-300 block">Trap 2: Forgetting Tangent Period is <InlineMath math="\pi" /></strong>
            <p className="text-white/60">
              For <InlineMath math="y = \tan(Bx)" />, the period is <InlineMath math="T = \frac{\pi}{|B|}" />, NOT <InlineMath math="\frac{2\pi}{|B|}" />. Sine and cosine have period <InlineMath math="2\pi" />, but tangent repeats every <InlineMath math="\pi" />.
            </p>
          </div>
        </div>
      </section>

      <section className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-amber-500/10 via-[#090D22] to-cyan-500/10 border border-white/10 space-y-3">
        <div className="flex items-center gap-2 text-amber-400 font-bold text-xs sm:text-sm font-heading">
          <Lightbulb className="w-4 h-4 text-amber-400" />
          <h4>Module 12 Summary &amp; Essential Formulas</h4>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] font-mono text-center">
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-amber-400 block font-bold">Sine Period</span>
            <span><InlineMath math="T = \\frac{2\\pi}{B}" /></span>
          </div>
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-amber-400 block font-bold">Tangent Period</span>
            <span><InlineMath math="T = \\frac{\\pi}{B}" /></span>
          </div>
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-amber-400 block font-bold">Rectified Period</span>
            <span>Period of <InlineMath math="|\\sin| = \\pi" /></span>
          </div>
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-amber-400 block font-bold">Range</span>
            <span><InlineMath math="[D - |A|, D + |A|]" /></span>
          </div>
        </div>
      </section>
    </div>
  );
}
