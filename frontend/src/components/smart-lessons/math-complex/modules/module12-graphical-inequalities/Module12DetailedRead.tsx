import React from 'react';
import { BookOpen, Sparkles, AlertTriangle, CheckCircle2, Award, Compass, Network } from 'lucide-react';
import { InlineMath, BlockMath, FormattedMathText } from '../../MathView';
import { SolvedExampleCard, SolvedExampleProps } from '../../SolvedExampleCard';
import { InequalityNumberLineStudio } from './InequalityNumberLineStudio';

export function Module12DetailedRead() {
  const examples: SolvedExampleProps[] = [
    {
      id: 'm12-ex-1',
      number: 1,
      title: 'Graphing Bounded Half-Open Interval',
      difficulty: 'Easy',
      problem: 'Represent the solution set $x \\in (-3, 4]$ on the real number line and write in set-builder notation.',
      conceptUsed: '$(-3, 4]$ represents all real numbers strictly greater than $-3$ (open parenthesis, hollow dot) and less than or equal to $4$ (closed bracket, solid dot).',
      stepByStepSolution: [
        {
          stepNumber: 1,
          explanation: 'Identify the left boundary and endpoint type:',
          math: 'x > -3 \\implies \\text{Hollow open circle at } -3'
        },
        {
          stepNumber: 2,
          explanation: 'Identify the right boundary and endpoint type:',
          math: 'x \\le 4 \\implies \\text{Solid filled circle at } +4'
        },
        {
          stepNumber: 3,
          explanation: 'Shade the continuous line segment between $-3$ and $4$ and write in set-builder form:',
          math: '\\{ x \\in \\mathbb{R} \\; | \\; -3 < x \\le 4 \\}'
        }
      ],
      finalAnswer: '\\{x \\in \\mathbb{R} : -3 < x \\le 4\\}',
      verification: 'Test point $0 \\in (-3, 4]$ is included; test point $-3$ is excluded; test point $4$ is included. Verified.',
      conceptualTakeaway: 'Hollow circles exclude boundary values ($<, >$), while solid filled dots include boundary values ($\\le, \\ge$).'
    },
    {
      id: 'm12-ex-2',
      number: 2,
      title: 'Intersection of Two Linear Inequalities (AND Condition)',
      difficulty: 'Medium',
      problem: 'Find the simultaneous solution set of the system: $2x - 1 > 3$ and $3x - 2 \\le 13$.',
      conceptUsed: 'Solve each inequality independently and take the intersection (overlap) of both solution intervals on the number line.',
      stepByStepSolution: [
        {
          stepNumber: 1,
          explanation: 'Solve the first inequality:',
          math: '2x - 1 > 3 \\implies 2x > 4 \\implies x > 2 \\iff x \\in (2, \\infty)'
        },
        {
          stepNumber: 2,
          explanation: 'Solve the second inequality:',
          math: '3x - 2 \\le 13 \\implies 3x \\le 15 \\implies x \\le 5 \\iff x \\in (-\\infty, 5]'
        },
        {
          stepNumber: 3,
          explanation: 'Compute the intersection of both sets:',
          math: '(2, \\infty) \\cap (-\\infty, 5] = (2, 5]'
        }
      ],
      finalAnswer: 'x \\in (2, 5]',
      verification: 'For $x = 3 \\in (2, 5]$: $2(3)-1 = 5 > 3$ (True) and $3(3)-2 = 7 \\le 13$ (True). Both hold. Verified.',
      conceptualTakeaway: 'The word "AND" signifies intersection $\\cap$, finding the region where both intervals overlap.'
    },
    {
      id: 'm12-ex-3',
      number: 3,
      title: 'Union of Disjoint Linear Inequalities (OR Condition)',
      difficulty: 'Medium',
      problem: 'Find the solution set of the alternative condition: $x \\le -2$ or $x > 4$.',
      conceptUsed: 'The word "OR" signifies set union $\\cup$. The solution is the combination of both disjoint rays on the number line.',
      stepByStepSolution: [
        {
          stepNumber: 1,
          explanation: 'Convert the first condition to interval notation:',
          math: 'x \\le -2 \\iff x \\in (-\\infty, -2]'
        },
        {
          stepNumber: 2,
          explanation: 'Convert the second condition to interval notation:',
          math: 'x > 4 \\iff x \\in (4, \\infty)'
        },
        {
          stepNumber: 3,
          explanation: 'Combine using the union operator:',
          math: 'x \\in (-\\infty, -2] \\cup (4, \\infty)'
        }
      ],
      finalAnswer: 'x \\in (-\\infty, -2] \\cup (4, \\infty)',
      verification: 'On the number line, the region between $-2$ and $4$ remains unshaded, while both outer rays are shaded.',
      conceptualTakeaway: 'Disjoint solution sets cannot be simplified into a single interval and must be joined with $\\cup$.'
    },
    {
      id: 'm12-ex-4',
      number: 4,
      title: 'Empty Intersection Set (Inconsistent System)',
      difficulty: 'Easy',
      problem: 'Solve the simultaneous conditions: $x > 5$ and $x < 2$.',
      conceptUsed: 'Determine if there exists any real number simultaneously satisfying both requirements.',
      stepByStepSolution: [
        {
          stepNumber: 1,
          explanation: 'Graph the two intervals on the number line:',
          math: 'A = (5, \\infty), \\quad B = (-\\infty, 2)'
        },
        {
          stepNumber: 2,
          explanation: 'Inspect for overlap:',
          math: 'A \\cap B = (5, \\infty) \\cap (-\\infty, 2) = \\varnothing'
        }
      ],
      finalAnswer: '\\varnothing \\; \\text{(Empty Set — No Solution)}',
      verification: 'No number can be simultaneously strictly greater than 5 and strictly less than 2.',
      conceptualTakeaway: 'An empty intersection $\\varnothing$ indicates an inconsistent or contradictory system.'
    },
    {
      id: 'm12-ex-5',
      number: 5,
      title: 'Degenerate Single Point Solution',
      difficulty: 'Hard',
      problem: 'Find the solution set of the system: $x \\le 3$ and $x \\ge 3$.',
      conceptUsed: 'By the antisymmetry axiom of real numbers, $x \\le a$ and $x \\ge a$ implies $x = a$.',
      stepByStepSolution: [
        {
          stepNumber: 1,
          explanation: 'Find the intersection of the two closed intervals:',
          math: '(-\\infty, 3] \\cap [3, \\infty)'
        },
        {
          stepNumber: 2,
          explanation: 'The only point common to both intervals is the boundary point 3:',
          math: '(-\\infty, 3] \\cap [3, \\infty) = \\{3\\}'
        }
      ],
      finalAnswer: 'x = 3 \\quad \\iff \\quad x \\in \\{3\\}',
      verification: '$3 \\le 3$ is True, and $3 \\ge 3$ is True. For any $x \\ne 3$, at least one condition fails. Verified.',
      conceptualTakeaway: 'Inequality systems can degenerate into discrete single-point sets when closed boundaries coincide.'
    }
  ];

  return (
    <div className="space-y-8 sm:space-y-10 text-white font-sans">
      {/* Module Title Banner */}
      <div className="space-y-2 border-b border-white/10 pb-6">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30">
            Module 12 • Inequalities &amp; Solutions
          </span>
          <span className="text-xs font-mono text-white/40">25 Mins Read</span>
        </div>
        <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white font-heading">
          Graphical Representation of Linear Inequalities &amp; Chapter Synthesis
        </h2>
        <p className="text-xs sm:text-sm text-white/60 max-w-3xl leading-relaxed">
          Master the translation between algebraic inequalities, interval notation, and number-line geometry, understand intersections (AND) and unions (OR), and review the complete conceptual pipeline of Mathematics Chapter 3.
        </p>
      </div>

      {/* Section 01: Number Line Endpoints */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">01</span>
          <h3>Open and Closed Endpoints on the Real Line</h3>
        </div>
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          Every linear inequality describes a contiguous region of the real line. The boundary point is visually encoded by hollow vs solid dots:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
          <div className="p-4 rounded-xl bg-[#090D22] border border-white/5 space-y-1.5">
            <span className="text-amber-400 font-bold block">Open Endpoints: <InlineMath math="(, )" /></span>
            <p className="text-white/70 font-sans">Used for strict inequalities (<InlineMath math="<, >" />). Represented by a <strong className="text-white">hollow circle (○)</strong> indicating that the boundary point is NOT included.</p>
          </div>
          <div className="p-4 rounded-xl bg-[#090D22] border border-white/5 space-y-1.5">
            <span className="text-cyan-400 font-bold block">Closed Endpoints: <InlineMath math="[, ]" /></span>
            <p className="text-white/70 font-sans">Used for non-strict inequalities (<InlineMath math="\le, \ge" />). Represented by a <strong className="text-white">solid filled circle (•)</strong> indicating that the boundary point IS included.</p>
          </div>
        </div>
      </section>

      {/* Section 02: Interactive Laboratory */}
      <section className="space-y-4 pt-2">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">02</span>
          <h3>Interactive Laboratory: Inequality Number-Line Studio</h3>
        </div>
        <InequalityNumberLineStudio />
      </section>

      {/* Section 03: Solved Examples */}
      <section className="space-y-4 pt-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">03</span>
          <h3>Fully Solved Teaching Examples</h3>
        </div>
        <div className="space-y-4">
          {examples.map((ex) => (
            <SolvedExampleCard key={ex.id} example={ex} />
          ))}
        </div>
      </section>

      {/* Section 04: Grand Chapter Master Map & Synthesis */}
      <section className="p-5 sm:p-6 rounded-2xl bg-gradient-to-b from-[#0D0F20] via-[#090B14] to-[#0D0F20] border border-amber-500/30 space-y-4 shadow-xl">
        <div className="flex items-center gap-2 text-amber-300 font-heading font-bold text-base sm:text-lg">
          <Award className="w-5 h-5 text-amber-400" />
          <span>Grand Chapter Synthesis: Complete Mathematics Chapter 3 Pipeline</span>
        </div>

        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          You have mastered the foundational triumvirate of algebra: Complex Numbers, Quadratic Equations, and Linear Inequalities:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs font-mono">
          <div className="p-3.5 rounded-xl bg-[#060916] border border-amber-500/20 space-y-1">
            <span className="text-amber-400 font-bold block">Part A: Complex Numbers</span>
            <p className="text-white/60 font-sans text-[11px]">
              Number system expansion, <InlineMath math="i = \sqrt{-1}" />, Cartesian <InlineMath math="z = a+ib" />, Argand plane vectors, modulus <InlineMath math="|z|" />, conjugate <InlineMath math="\bar{z}" />, polar form <InlineMath math="r(\cos\theta + i\sin\theta)" />, and FTA closure.
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#060916] border border-cyan-500/20 space-y-1">
            <span className="text-cyan-400 font-bold block">Part B: Quadratic Theory</span>
            <p className="text-white/60 font-sans text-[11px]">
              Standard form <InlineMath math="ax^2 + bx + c = 0" />, quadratic formula over <InlineMath math="\mathbb{C}" />, discriminant <InlineMath math="D = b^2 - 4ac" /> classification, parabola geometry, and Vieta&apos;s root relations <InlineMath math="S = -b/a, P = c/a" />.
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#060916] border border-emerald-500/20 space-y-1">
            <span className="text-emerald-400 font-bold block">Part C: Linear Inequalities</span>
            <p className="text-white/60 font-sans text-[11px]">
              Order axioms, negative multiplication sign reversal, fractional solving, simultaneous compound systems, interval notation, and number line geometry.
            </p>
          </div>
        </div>

        <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-200 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>Chapter 3 Detailed Read complete! You are now prepared for advanced calculus, coordinate geometry, and polynomials.</span>
        </div>
      </section>
    </div>
  );
}
