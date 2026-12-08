import React from 'react';
import { BookOpen, Sparkles, AlertTriangle, CheckCircle2, ArrowRight, Lightbulb, Compass, Zap, GitFork } from 'lucide-react';
import { InlineMath, BlockMath, FormattedMathText } from '../../MathView';
import { SolvedExampleCard, SolvedExampleData } from '../../SolvedExampleCard';
import { CompoundAngleStudio } from './CompoundAngleStudio';

export function Module05DetailedRead() {
  const examples: SolvedExampleData[] = [
    {
      id: 'm5-ex-1',
      title: 'Exact Surd Values for 15 and 75 Degrees',
      problem: 'Evaluate the exact algebraic surd values of $\\sin 15^\\circ, \\cos 15^\\circ,$ and $\\tan 15^\\circ$ using compound angle formulas.',
      given: ['Angle $15^\\circ = 45^\\circ - 30^\\circ$'],
      concept: 'Compound angle identities: $\\sin(A - B) = \\sin A \\cos B - \\cos A \\sin B$ and $\\cos(A - B) = \\cos A \\cos B + \\sin A \\sin B$.',
      steps: [
        {
          stepNumber: 1,
          explanation: 'Express $15^\\circ$ as the difference of standard angles $45^\\circ$ and $30^\\circ$:',
          math: '\\sin 15^\\circ = \\sin(45^\\circ - 30^\\circ) = \\sin 45^\\circ \\cos 30^\\circ - \\cos 45^\\circ \\sin 30^\\circ'
        },
        {
          stepNumber: 2,
          explanation: 'Substitute exact trigonometric values:',
          math: '\\sin 15^\\circ = \\left(\\frac{1}{\\sqrt{2}}\\right)\\left(\\frac{\\sqrt{3}}{2}\\right) - \\left(\\frac{1}{\\sqrt{2}}\\right)\\left(\\frac{1}{2}\\right) = \\frac{\\sqrt{3} - 1}{2\\sqrt{2}} = \\frac{\\sqrt{6} - \\sqrt{2}}{4}'
        },
        {
          stepNumber: 3,
          explanation: 'Compute $\\cos 15^\\circ$ via $\\cos(45^\\circ - 30^\\circ)$:',
          math: '\\cos 15^\\circ = \\cos 45^\\circ \\cos 30^\\circ + \\sin 45^\\circ \\sin 30^\\circ = \\left(\\frac{1}{\\sqrt{2}}\\right)\\left(\\frac{\\sqrt{3}}{2}\\right) + \\left(\\frac{1}{\\sqrt{2}}\\right)\\left(\\frac{1}{2}\\right) = \\frac{\\sqrt{6} + \\sqrt{2}}{4}'
        },
        {
          stepNumber: 4,
          explanation: 'Compute $\\tan 15^\\circ = \\frac{\\sin 15^\\circ}{\\cos 15^\\circ}$ and rationalize:',
          math: '\\tan 15^\\circ = \\frac{\\sqrt{3} - 1}{\\sqrt{3} + 1} = \\frac{(\\sqrt{3} - 1)^2}{3 - 1} = \\frac{4 - 2\\sqrt{3}}{2} = 2 - \\sqrt{3}'
        }
      ],
      finalAnswer: '\\sin 15^\\circ = \\frac{\\sqrt{6} - \\sqrt{2}}{4}, \\quad \\cos 15^\\circ = \\frac{\\sqrt{6} + \\sqrt{2}}{4}, \\quad \\tan 15^\\circ = 2 - \\sqrt{3}',
      verification: 'Using co-function identities, $\\sin 15^\\circ = \\cos 75^\\circ$, $\\cos 15^\\circ = \\sin 75^\\circ$, and $\\cot 15^\\circ = \\tan 75^\\circ = 2 + \\sqrt{3}$. Also $\\sin^2 15^\\circ + \\cos^2 15^\\circ = \\frac{8 - 4\\sqrt{3}}{16} + \\frac{8 + 4\\sqrt{3}}{16} = 1$. Accurate.',
      trap: 'Do not distribute: $\\sin(45^\\circ - 30^\\circ) \\ne \\sin 45^\\circ - \\sin 30^\\circ$. Trigonometric operators are non-linear.'
    },
    {
      id: 'm5-ex-2',
      title: 'Determining the Sum of Two Acute Angles',
      problem: 'If $\\tan A = \\frac{1}{2}$ and $\\tan B = \\frac{1}{3}$, where $A$ and $B$ are acute angles, prove that $A + B = \\frac{\\pi}{4}$ ($45^\\circ$).',
      given: ['$\\tan A = \\frac{1}{2}$', '$\\tan B = \\frac{1}{3}$', '$A, B \\in (0, \\pi/2)$'],
      concept: 'Compound angle formula for tangent: $\\tan(A + B) = \\frac{\\tan A + \\tan B}{1 - \\tan A \\tan B}$.',
      steps: [
        {
          stepNumber: 1,
          explanation: 'Substitute the given values into the addition identity for tangent:',
          math: '\\tan(A + B) = \\frac{\\frac{1}{2} + \\frac{1}{3}}{1 - \\left(\\frac{1}{2}\\right)\\left(\\frac{1}{3}\\right)}'
        },
        {
          stepNumber: 2,
          explanation: 'Simplify numerator and denominator:',
          math: '\\text{Numerator} = \\frac{3 + 2}{6} = \\frac{5}{6}, \\quad \\text{Denominator} = 1 - \\frac{1}{6} = \\frac{5}{6}'
        },
        {
          stepNumber: 3,
          explanation: 'Compute the quotient:',
          math: '\\tan(A + B) = \\frac{5/6}{5/6} = 1'
        },
        {
          stepNumber: 4,
          explanation: 'Determine $A + B$ from the angle bounds. Since $0 < \\tan A, \\tan B < 1$, both $A, B < \\pi/4$, so $0 < A + B < \\pi/2$:',
          math: '\\tan(A + B) = 1 \\implies A + B = \\frac{\\pi}{4}'
        }
      ],
      finalAnswer: 'A + B = \\frac{\\pi}{4} = 45^\\circ',
      verification: '$\\arctan(1/2) \\approx 26.565^\\circ$, $\\arctan(1/3) \\approx 18.435^\\circ$. $26.565^\\circ + 18.435^\\circ = 45.000^\\circ$. Exact match.',
      trap: 'Always verify the range of $A + B$. If $\\tan A \\tan B > 1$, $A + B$ lies in Quadrant II and would be $\\frac{5\\pi}{4}$. Here $\\tan A \\tan B = 1/6 < 1$, so it is in Quadrant I.'
    },
    {
      id: 'm5-ex-3',
      title: 'Conditional Identity in a Triangle ($A + B + C = \\pi$)',
      problem: 'In any triangle $ABC$, prove that $\\tan A + \\tan B + \\tan C = \\tan A \\tan B \\tan C$, provided no angle is a right angle.',
      given: ['$A + B + C = \\pi$ ($180^\\circ$) in triangle $ABC$'],
      concept: '$A + B = \\pi - C$. Taking tangent of both sides: $\\tan(A + B) = \\tan(\\pi - C) = -\\tan C$.',
      steps: [
        {
          stepNumber: 1,
          explanation: 'Express $A + B$ in terms of $C$:',
          math: 'A + B = \\pi - C'
        },
        {
          stepNumber: 2,
          explanation: 'Apply the tangent operator to both sides:',
          math: '\\tan(A + B) = \\tan(\\pi - C) = -\\tan C'
        },
        {
          stepNumber: 3,
          explanation: 'Expand the LHS using the compound angle identity:',
          math: '\\frac{\\tan A + \\tan B}{1 - \\tan A \\tan B} = -\\tan C'
        },
        {
          stepNumber: 4,
          explanation: 'Cross-multiply to clear the denominator:',
          math: '\\tan A + \\tan B = -\\tan C (1 - \\tan A \\tan B) = -\\tan C + \\tan A \\tan B \\tan C'
        },
        {
          stepNumber: 5,
          explanation: 'Transpose $-\\tan C$ to the LHS:',
          math: '\\tan A + \\tan B + \\tan C = \\tan A \\tan B \\tan C'
        }
      ],
      finalAnswer: '\\tan A + \\tan B + \\tan C = \\tan A \\tan B \\tan C \\quad \\text{(Q.E.D.)}',
      verification: 'For equilateral triangle $A = B = C = \\pi/3$: LHS $= 3\\tan(\\pi/3) = 3\\sqrt{3}$. RHS $= (\\sqrt{3})^3 = 3\\sqrt{3}$. Equality holds identically.',
      trap: 'This identity is invalid in a right-angled triangle where one angle is $90^\\circ$, as $\\tan 90^\\circ$ is undefined.'
    },
    {
      id: 'm5-ex-4',
      title: 'Value of $(1 + \\tan A)(1 + \\tan B)$ Given $A + B = 45^\\circ$',
      problem: 'If $A + B = \\frac{\\pi}{4}$ ($45^\\circ$), find the constant value of the product $(1 + \\tan A)(1 + \\tan B)$.',
      given: ['$A + B = \\frac{\\pi}{4}$'],
      concept: 'Expand $(1 + \\tan A)(1 + \\tan B) = 1 + (\\tan A + \\tan B) + \\tan A \\tan B$. Use $\\tan(A+B) = 1$.',
      steps: [
        {
          stepNumber: 1,
          explanation: 'Use the compound angle formula for $A + B = 45^\\circ$:',
          math: '\\tan(A + B) = \\tan 45^\\circ = 1 \\implies \\frac{\\tan A + \\tan B}{1 - \\tan A \\tan B} = 1'
        },
        {
          stepNumber: 2,
          explanation: 'Cross-multiply to express the sum of tangents:',
          math: '\\tan A + \\tan B = 1 - \\tan A \\tan B'
        },
        {
          stepNumber: 3,
          explanation: 'Rearrange terms to group all tangents together:',
          math: '\\tan A + \\tan B + \\tan A \\tan B = 1'
        },
        {
          stepNumber: 4,
          explanation: 'Expand the target expression and substitute:',
          math: '(1 + \\tan A)(1 + \\tan B) = 1 + \\tan A + \\tan B + \\tan A \\tan B = 1 + 1 = 2'
        }
      ],
      finalAnswer: '(1 + \\tan A)(1 + \\tan B) = 2',
      verification: 'Test with $A = 0^\\circ, B = 45^\\circ$: $(1 + 0)(1 + 1) = 2$. Test with $A = B = 22.5^\\circ$: $\\tan 22.5^\\circ = \\sqrt{2}-1$, so $(1 + \\sqrt{2}-1)^2 = (\\sqrt{2})^2 = 2$. Universally constant.',
      trap: 'This famous IISER/JEE benchmark identity appears frequently. Do not expand into numerical angles; use the grouped algebraic constant directly.'
    },
    {
      id: 'm5-ex-5',
      title: 'Evaluating $\\cos(A - B)$ from Separate Quadratic Systems',
      problem: 'If $\\cos A + \\cos B = a$ and $\\sin A + \\sin B = b$, evaluate $\\cos(A - B)$ in terms of $a$ and $b$.',
      given: ['$\\cos A + \\cos B = a$', '$\\sin A + \\sin B = b$'],
      concept: 'Square and add both equations to generate $\\cos^2 + \\sin^2 = 1$ and the cross-term $\\cos A \\cos B + \\sin A \\sin B = \\cos(A - B)$.',
      steps: [
        {
          stepNumber: 1,
          explanation: 'Square both sides of the first equation:',
          math: '(\\cos A + \\cos B)^2 = a^2 \\implies \\cos^2 A + 2\\cos A \\cos B + \\cos^2 B = a^2'
        },
        {
          stepNumber: 2,
          explanation: 'Square both sides of the second equation:',
          math: '(\\sin A + \\sin B)^2 = b^2 \\implies \\sin^2 A + 2\\sin A \\sin B + \\sin^2 B = b^2'
        },
        {
          stepNumber: 3,
          explanation: 'Add the two squared equations together:',
          math: '(\\cos^2 A + \\sin^2 A) + (\\cos^2 B + \\sin^2 B) + 2(\\cos A \\cos B + \\sin A \\sin B) = a^2 + b^2'
        },
        {
          stepNumber: 4,
          explanation: 'Apply Pythagorean identities and recognize the compound cosine identity:',
          math: '1 + 1 + 2\\cos(A - B) = a^2 + b^2 \\implies 2 + 2\\cos(A - B) = a^2 + b^2'
        },
        {
          stepNumber: 5,
          explanation: 'Isolate $\\cos(A - B)$:',
          math: '\\cos(A - B) = \\frac{a^2 + b^2 - 2}{2}'
        }
      ],
      finalAnswer: '\\cos(A - B) = \\frac{a^2 + b^2 - 2}{2}',
      verification: 'If $A = B$, then $a = 2\\cos A, b = 2\\sin A \\implies a^2 + b^2 = 4$. Then $\\frac{4 - 2}{2} = 1 = \\cos(0^\\circ)$. Completely verified.',
      trap: 'Do not forget that cross-multiplication creates $2\\cos(A-B)$, not just $\\cos(A-B)$.'
    }
  ];

  return (
    <div className="space-y-8 sm:space-y-10 text-white font-sans">
      <div className="space-y-2 border-b border-white/10 pb-6">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30">
            Module 05 • Compound Angle Identities
          </span>
          <span className="text-xs font-mono text-white/40">25 Mins Read</span>
        </div>
        <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white font-heading">
          Compound Angle Identities
        </h2>
        <p className="text-xs sm:text-sm text-white/60 max-w-3xl leading-relaxed">
          Master the algebraic and geometric foundations of composite angle additions and subtractions: <InlineMath math="\cos(A \pm B)" />, <InlineMath math="\sin(A \pm B)" />, <InlineMath math="\tan(A \pm B)" />, exact surd evaluations for <InlineMath math="15^\circ" /> and <InlineMath math="75^\circ" />, and triangle conditional identities.
        </p>
      </div>

      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">01</span>
          <h3>The Master Identity: Geometric Derivation of <InlineMath math="\cos(A - B)" /></h3>
        </div>
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          The subtraction formula for cosine is the foundational root from which all of trigonometry springs. On a unit circle centered at the origin, consider two points <InlineMath math="P_1 = (\\cos A, \\sin A)" /> and <InlineMath math="P_2 = (\\cos B, \\sin B)" />. The chord distance squared between them by the distance formula is:
        </p>
        <BlockMath math="d^2 = (\\cos A - \\cos B)^2 + (\\sin A - \\sin B)^2 = 2 - 2(\\cos A \\cos B + \\sin A \\sin B)" />
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          Rotating the entire system so that <InlineMath math="P_2" /> lands at <InlineMath math="(1, 0)" /> places <InlineMath math="P_1" /> at <InlineMath math="(\\cos(A-B), \\sin(A-B))" />. Equating chord distances yields the fundamental identity:
        </p>
        <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-center font-mono">
          <span className="text-lg sm:text-xl font-bold text-amber-300">
            <InlineMath math="\\cos(A - B) = \\cos A \\cos B + \\sin A \\sin B" />
          </span>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">02</span>
          <h3>Complete Suite of Compound Angle Formulas</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-[#090D22] border border-white/5 space-y-2">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase">Cosine Identities</span>
            <BlockMath math="\\cos(A + B) = \\cos A \\cos B - \\sin A \\sin B" />
            <BlockMath math="\\cos(A - B) = \\cos A \\cos B + \\sin A \\sin B" />
            <p className="text-[11px] text-white/50">Notice the sign inversion between operator and terms.</p>
          </div>
          <div className="p-4 rounded-xl bg-[#090D22] border border-white/5 space-y-2">
            <span className="text-xs font-mono font-bold text-cyan-400 uppercase">Sine Identities</span>
            <BlockMath math="\\sin(A + B) = \\sin A \\cos B + \\cos A \\sin B" />
            <BlockMath math="\\sin(A - B) = \\sin A \\cos B - \\cos A \\sin B" />
            <p className="text-[11px] text-white/50">Signs remain identical between operator and terms.</p>
          </div>
          <div className="p-4 rounded-xl bg-[#090D22] border border-white/5 space-y-2 sm:col-span-2">
            <span className="text-xs font-mono font-bold text-purple-400 uppercase">Tangent &amp; Cotangent Identities</span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <BlockMath math="\\tan(A + B) = \\frac{\\tan A + \\tan B}{1 - \\tan A \\tan B}" />
              <BlockMath math="\\tan(A - B) = \\frac{\\tan A - \\tan B}{1 + \\tan A \\tan B}" />
            </div>
            <p className="text-[11px] text-white/50">Requires <InlineMath math="A, B, A \\pm B \\ne (2k+1)\\pi/2" /> and <InlineMath math="\\tan A \\tan B \\ne 1" />.</p>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2 text-cyan-400 font-heading font-bold text-sm sm:text-base">
          <Sparkles className="w-5 h-5 text-cyan-400" />
          <h3>Interactive Laboratory: Compound Angle &amp; Non-Distributivity Studio</h3>
        </div>
        <CompoundAngleStudio />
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
            <strong className="text-rose-300 block">Trap 1: The False Linearity Trap</strong>
            <p className="text-white/60">
              Never write <InlineMath math="\\sin(A + B) = \\sin A + \\sin B" />. For example, <InlineMath math="\\sin(30^\\circ + 60^\\circ) = \\sin 90^\\circ = 1" />, whereas <InlineMath math="\\sin 30^\\circ + \\sin 60^\\circ = 1/2 + \\sqrt{3}/2 \\approx 1.366 \\ne 1" />.
            </p>
          </div>
          <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
            <strong className="text-rose-300 block">Trap 2: Cosine Sign Inversion</strong>
            <p className="text-white/60">
              In <InlineMath math="\\cos(A + B)" />, the middle sign is <strong className="text-white">MINUS</strong>: <InlineMath math="\\cos A \\cos B - \\sin A \\sin B" />. In <InlineMath math="\\cos(A - B)" />, the middle sign is <strong className="text-white">PLUS</strong>. Swapping signs causes catastrophic calculation errors.
            </p>
          </div>
        </div>
      </section>

      <section className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-amber-500/10 via-[#090D22] to-cyan-500/10 border border-white/10 space-y-3">
        <div className="flex items-center gap-2 text-amber-400 font-bold text-xs sm:text-sm font-heading">
          <Lightbulb className="w-4 h-4 text-amber-400" />
          <h4>Module 05 Summary &amp; Essential Formulas</h4>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] font-mono text-center">
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-amber-400 block font-bold"><InlineMath math="\\cos(A \\pm B)" /></span>
            <span><InlineMath math="\\cos\\cos \\mp \\sin\\sin" /></span>
          </div>
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-amber-400 block font-bold"><InlineMath math="\\sin(A \\pm B)" /></span>
            <span><InlineMath math="\\sin\\cos \\pm \\cos\\sin" /></span>
          </div>
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-amber-400 block font-bold"><InlineMath math="\\tan(A+B)" /></span>
            <span><InlineMath math="\\frac{T_A + T_B}{1 - T_A T_B}" /></span>
          </div>
          <div className="p-2 rounded-lg bg-black/40 border border-white/5">
            <span className="text-amber-400 block font-bold"><InlineMath math="\\tan 15^\\circ" /></span>
            <span><InlineMath math="2 - \\sqrt{3}" /></span>
          </div>
        </div>
      </section>
    </div>
  );
}
