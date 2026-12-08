import React from 'react';
import { BookOpen, Sparkles, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { InlineMath, BlockMath, FormattedMathText } from '../../MathView';
import { SolvedExampleCard, SolvedExampleProps } from '../../SolvedExampleCard';
import { LinearInequalitySolver } from './LinearInequalitySolver';

export function Module11DetailedRead() {
  const examples: SolvedExampleProps[] = [
    {
      id: 'm11-ex-1',
      number: 1,
      title: 'Solving Linear Inequality with Positive Coefficient',
      difficulty: 'Easy',
      problem: 'Solve the linear inequality $3x - 5 > 7$ over the real numbers and state the solution in interval notation.',
      conceptUsed: 'Add 5 to both sides (inequality direction unchanged), then divide by positive 3 (direction unchanged).',
      stepByStepSolution: [
        {
          stepNumber: 1,
          explanation: 'Add 5 to both sides of the inequality:',
          math: '3x - 5 + 5 > 7 + 5 \\implies 3x > 12'
        },
        {
          stepNumber: 2,
          explanation: 'Divide both sides by positive 3:',
          math: 'x > \\frac{12}{3} \\implies x > 4'
        },
        {
          stepNumber: 3,
          explanation: 'Express in interval notation:',
          math: 'x \\in (4, \\infty)'
        }
      ],
      finalAnswer: 'x > 4 \\quad \\iff \\quad x \\in (4, \\infty)',
      verification: 'For $x = 5 > 4$: $3(5) - 5 = 10 > 7$ (True). For $x = 4$: $3(4) - 5 = 7 > 7$ (False, strict inequality). Verified.',
      conceptualTakeaway: 'Strict inequality ($>$) produces an open parenthesis at the boundary.'
    },
    {
      id: 'm11-ex-2',
      number: 2,
      title: 'Reversing Direction on Division by Negative Number',
      difficulty: 'Easy',
      problem: 'Solve $-2x + 3 \\le 9$ over $\\mathbb{R}$.',
      conceptUsed: 'Subtract 3 from both sides. Dividing by negative $-2$ requires reversing the inequality sign from $\\le$ to $\\ge$.',
      stepByStepSolution: [
        {
          stepNumber: 1,
          explanation: 'Subtract 3 from both sides:',
          math: '-2x + 3 - 3 \\le 9 - 3 \\implies -2x \\le 6'
        },
        {
          stepNumber: 2,
          explanation: 'Divide by $-2$ and reverse the inequality operator:',
          math: 'x \\ge \\frac{6}{-2} \\implies x \\ge -3'
        },
        {
          stepNumber: 3,
          explanation: 'Express in interval notation:',
          math: 'x \\in [-3, \\infty)'
        }
      ],
      finalAnswer: 'x \\ge -3 \\quad \\iff \\quad x \\in [-3, \\infty)',
      verification: 'Test $x = -3$: $-2(-3) + 3 = 6 + 3 = 9 \\le 9$ (True). Test $x = 0 > -3$: $3 \\le 9$ (True). Test $x = -4 < -3$: $8 + 3 = 11 \\le 9$ (False). Verified.',
      conceptualTakeaway: 'Dividing or multiplying by any negative number strictly reverses the inequality direction.'
    },
    {
      id: 'm11-ex-3',
      number: 3,
      title: 'Solving Fractional Linear Inequality',
      difficulty: 'Medium',
      problem: 'Solve the fractional linear inequality: $\\frac{2x - 1}{3} \\ge \\frac{3x - 2}{4} - \\frac{2 - x}{5}$.',
      conceptUsed: 'Multiply all terms by the positive LCM of denominators $\\text{LCM}(3, 4, 5) = 60$. Because 60 is positive, the inequality sign is unchanged.',
      stepByStepSolution: [
        {
          stepNumber: 1,
          explanation: 'Multiply the entire inequality by $60$:',
          math: '60 \\cdot \\frac{2x - 1}{3} \\ge 60 \\cdot \\frac{3x - 2}{4} - 60 \\cdot \\frac{2 - x}{5}'
        },
        {
          stepNumber: 2,
          explanation: 'Simplify the coefficients:',
          math: '20(2x - 1) \\ge 15(3x - 2) - 12(2 - x)'
        },
        {
          stepNumber: 3,
          explanation: 'Expand parentheses on both sides:',
          math: '40x - 20 \\ge 45x - 30 - 24 + 12x \\implies 40x - 20 \\ge 57x - 54'
        },
        {
          stepNumber: 4,
          explanation: 'Transpose variable terms to the left and constants to the right:',
          math: '40x - 57x \\ge -54 + 20 \\implies -17x \\ge -34'
        },
        {
          stepNumber: 5,
          explanation: 'Divide by $-17$ and reverse the inequality sign:',
          math: 'x \\le \\frac{-34}{-17} \\implies x \\le 2'
        }
      ],
      finalAnswer: 'x \\le 2 \\quad \\iff \\quad x \\in (-\\infty, 2]',
      verification: 'For $x = 2$: LHS $= 3/3 = 1$. RHS $= 4/4 - 0/5 = 1$. $1 \\ge 1$ holds with equality. Verified.',
      conceptualTakeaway: 'Always multiply by positive common multiples to clear denominators safely.'
    },
    {
      id: 'm11-ex-4',
      number: 4,
      title: 'Solving Compound Double Linear Inequality',
      difficulty: 'Medium',
      problem: 'Solve the compound inequality: $-1 < 2x + 3 \\le 7$.',
      conceptUsed: 'Perform simultaneous operations across all three parts: subtract 3, then divide by positive 2.',
      stepByStepSolution: [
        {
          stepNumber: 1,
          explanation: 'Subtract 3 from all three parts:',
          math: '-1 - 3 < 2x \\le 7 - 3 \\implies -4 < 2x \\le 4'
        },
        {
          stepNumber: 2,
          explanation: 'Divide all three parts by 2:',
          math: '\\frac{-4}{2} < x \\le \\frac{4}{2} \\implies -2 < x \\le 2'
        },
        {
          stepNumber: 3,
          explanation: 'Write in interval notation:',
          math: 'x \\in (-2, 2]'
        }
      ],
      finalAnswer: 'x \\in (-2, 2]',
      verification: 'The interval is open at $-2$ (strict $<$) and closed at $+2$ (non-strict $\\le$). Satisfies both boundaries.',
      conceptualTakeaway: 'Compound inequalities $A < f(x) \\le B$ represent simultaneous intersections.'
    },
    {
      id: 'm11-ex-5',
      number: 5,
      title: 'Inequality Solution Restricted to Positive Integers',
      difficulty: 'Hard',
      problem: 'Find all positive integer solutions of the inequality $5x - 3 < 3x + 1$.',
      conceptUsed: 'First solve over $\\mathbb{R}$, then find the intersection with positive integers $\\mathbb{Z}^+ = \\{1, 2, 3, \\dots\\}$.',
      stepByStepSolution: [
        {
          stepNumber: 1,
          explanation: 'Collect variable terms on the left and constants on the right:',
          math: '5x - 3x < 1 + 3 \\implies 2x < 4'
        },
        {
          stepNumber: 2,
          explanation: 'Divide by 2:',
          math: 'x < 2'
        },
        {
          stepNumber: 3,
          explanation: 'Find positive integers $x \\in \\mathbb{Z}^+$ such that $x < 2$:',
          math: 'x \\in \\{1, 2, 3, \\dots\\} \\cap (-\\infty, 2) \\implies x = 1'
        }
      ],
      finalAnswer: 'x \\in \\{1\\} \\quad \\text{(Only one positive integer solution: } x = 1\\text{)}',
      verification: 'For $x = 1$: $5(1) - 3 = 2 < 3(1) + 1 = 4$ (True). For $x = 2$: $10 - 3 = 7 < 6 + 1 = 7$ (False). Only $x=1$ works.',
      conceptualTakeaway: 'Always read the domain specification carefully in IISER IAT (Real, Integer, or Whole number).'
    }
  ];

  return (
    <div className="space-y-8 sm:space-y-10 text-white font-sans">
      {/* Module Title Banner */}
      <div className="space-y-2 border-b border-white/10 pb-6">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30">
            Module 11 • Inequalities &amp; Solutions
          </span>
          <span className="text-xs font-mono text-white/40">24 Mins Read</span>
        </div>
        <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white font-heading">
          Linear Inequalities and Algebraic Solutions — Rules &amp; Methods
        </h2>
        <p className="text-xs sm:text-sm text-white/60 max-w-3xl leading-relaxed">
          Master the algebraic properties of inequalities on the real number line, uncover the geometric reasoning behind sign reversal under negative multiplication, and solve one-variable inequalities with fractional and compound bounds.
        </p>
      </div>

      {/* Section 01: Order Axioms */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">01</span>
          <h3>Inequality Operators and Real Order Axioms</h3>
        </div>
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          An inequality is a statement relating two mathematical expressions with one of the four inequality symbols:
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center text-xs font-mono">
          <div className="p-3 rounded-xl bg-[#090D22] border border-white/5">
            <span className="text-amber-400 font-bold block text-sm">&lt;</span>
            <span className="text-white/60">Strictly less than</span>
          </div>
          <div className="p-3 rounded-xl bg-[#090D22] border border-white/5">
            <span className="text-amber-400 font-bold block text-sm">&le;</span>
            <span className="text-white/60">Less than or equal</span>
          </div>
          <div className="p-3 rounded-xl bg-[#090D22] border border-white/5">
            <span className="text-amber-400 font-bold block text-sm">&gt;</span>
            <span className="text-white/60">Strictly greater than</span>
          </div>
          <div className="p-3 rounded-xl bg-[#090D22] border border-white/5">
            <span className="text-amber-400 font-bold block text-sm">&ge;</span>
            <span className="text-white/60">Greater than or equal</span>
          </div>
        </div>
      </section>

      {/* Section 02: The Sign Reversal Rule */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">02</span>
          <h3>The Law of Sign Reversal</h3>
        </div>
        <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 space-y-2">
          <div className="flex items-center gap-2 text-rose-300 font-bold text-xs sm:text-sm font-heading">
            <AlertTriangle className="w-4 h-4 text-rose-400" />
            <span>Multiplication / Division by a Negative Number</span>
          </div>
          <p className="text-xs text-white/80 leading-relaxed font-sans">
            If <InlineMath math="a < b" /> and <InlineMath math="c < 0" />, then multiplying or dividing by <InlineMath math="c" /> <strong className="text-white">strictly reverses the inequality operator</strong>:
          </p>
          <div className="p-2.5 rounded-lg bg-black/40 text-center font-mono text-xs sm:text-sm text-rose-300">
            <InlineMath math="a < b \quad \text{and} \quad c < 0 \implies ac > bc" />
          </div>
          <p className="text-[11px] text-white/60">
            Geometric explanation: Multiplying by <InlineMath math="-1" /> reflects the number line across the origin, which reverses relative spatial order (<InlineMath math="2 < 5" />, but <InlineMath math="-2 > -5" />).
          </p>
        </div>
      </section>

      {/* Section 03: Interactive Laboratory */}
      <section className="space-y-4 pt-2">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">03</span>
          <h3>Interactive Laboratory: Step-by-Step Inequality Solver</h3>
        </div>
        <LinearInequalitySolver />
      </section>

      {/* Section 04: Solved Examples */}
      <section className="space-y-4 pt-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">04</span>
          <h3>Fully Solved Teaching Examples</h3>
        </div>
        <div className="space-y-4">
          {examples.map((ex) => (
            <SolvedExampleCard key={ex.id} example={ex} />
          ))}
        </div>
      </section>

      {/* Section 05: Summary */}
      <section className="p-4 sm:p-5 rounded-2xl bg-[#090D22] border border-white/10 space-y-3">
        <div className="flex items-center gap-2 text-emerald-400 font-heading font-bold text-sm">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>Module 11 Synthesis: Essential Takeaways</span>
        </div>
        <ul className="text-xs sm:text-[13px] text-white/75 space-y-1.5 list-disc pl-5">
          <li>Adding or subtracting real numbers preserves inequality direction.</li>
          <li>Multiplying or dividing by negative numbers strictly reverses the inequality operator.</li>
          <li>Never cross-multiply variable expressions without guaranteed positive sign.</li>
        </ul>
      </section>
    </div>
  );
}
