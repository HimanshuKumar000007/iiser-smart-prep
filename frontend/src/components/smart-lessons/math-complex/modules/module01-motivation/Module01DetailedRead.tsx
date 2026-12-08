import React from 'react';
import { BookOpen, Sparkles, AlertTriangle, CheckCircle2, ArrowRight, Lightbulb, Compass, Zap } from 'lucide-react';
import { InlineMath, BlockMath, FormattedMathText } from '../../MathView';
import { SolvedExampleCard, SolvedExampleProps } from '../../SolvedExampleCard';
import { PowersOfIExplorer } from './PowersOfIExplorer';

export function Module01DetailedRead() {
  const examples: SolvedExampleProps[] = [
    {
      id: 'm1-ex-1',
      number: 1,
      title: 'Simplifying Higher Positive Power of i',
      difficulty: 'Easy',
      problem: 'Evaluate and express in simplest form: $i^{37}$.',
      conceptUsed: 'Powers of $i$ exhibit a 4-step repeating cycle: $i^1 = i, i^2 = -1, i^3 = -i, i^4 = 1$. For any positive integer $n$, $i^n = i^{4q+r} = (i^4)^q \\cdot i^r = (1)^q \\cdot i^r = i^r$, where $r = n \\pmod 4$.',
      stepByStepSolution: [
        {
          stepNumber: 1,
          explanation: 'Divide the exponent 37 by 4 to determine the quotient and integer remainder:',
          math: '37 = 4 \\times 9 + 1 \\implies q = 9, \\; r = 1'
        },
        {
          stepNumber: 2,
          explanation: 'Apply the laws of exponents to rewrite the power in terms of $i^4$ and the remainder:',
          math: 'i^{37} = i^{4 \\times 9 + 1} = (i^4)^9 \\times i^1'
        },
        {
          stepNumber: 3,
          explanation: 'Substitute $i^4 = 1$:',
          math: '(1)^9 \\times i = 1 \\times i = i'
        }
      ],
      finalAnswer: 'i^{37} = i',
      verification: '37 is 1 more than 36 (a multiple of 4). Thus $i^{37} = i^{36} \\cdot i = 1 \\cdot i = i$. Correct.',
      conceptualTakeaway: 'Always reduce the exponent modulo 4. $i^{4k} = 1, \\; i^{4k+1} = i, \\; i^{4k+2} = -1, \\; i^{4k+3} = -i$.'
    },
    {
      id: 'm1-ex-2',
      number: 2,
      title: 'Multi-Term Expression with Powers of i',
      difficulty: 'Medium',
      problem: 'Evaluate the complex algebraic expression: $\\frac{i^{41} + i^{73}}{i^{102} - 1}$.',
      conceptUsed: 'Simplify each power of $i$ individually using modulo 4 arithmetic before performing rational arithmetic.',
      stepByStepSolution: [
        {
          stepNumber: 1,
          explanation: 'Compute the modulo 4 remainders for each exponent in the numerator and denominator:',
          math: '41 = 4(10) + 1 \\implies i^{41} = i^1 = i \\\\ 73 = 4(18) + 1 \\implies i^{73} = i^1 = i \\\\ 102 = 4(25) + 2 \\implies i^{102} = i^2 = -1'
        },
        {
          stepNumber: 2,
          explanation: 'Substitute these simplified values back into the numerator and denominator:',
          math: '\\text{Numerator} = i^{41} + i^{73} = i + i = 2i \\\\ \\text{Denominator} = i^{102} - 1 = -1 - 1 = -2'
        },
        {
          stepNumber: 3,
          explanation: 'Compute the quotient:',
          math: '\\frac{2i}{-2} = -i'
        }
      ],
      finalAnswer: '\\frac{i^{41} + i^{73}}{i^{102} - 1} = -i',
      verification: 'Denominator is $-2$ (real). Numerator is $2i$ (purely imaginary). The ratio is $-i$.',
      conceptualTakeaway: 'Never leave unsimplified powers of $i$. Always reduce each term to $\\pm 1$ or $\\pm i$ first.'
    },
    {
      id: 'm1-ex-3',
      number: 3,
      title: 'Solving Quadratic Equation with No Real Roots',
      difficulty: 'Easy',
      problem: 'Find all complex solutions to the quadratic equation: $x^2 + 16 = 0$.',
      conceptUsed: 'Transposing yields $x^2 = -16$. Over the real domain $\\mathbb{R}$, this has no solution. Over $\\mathbb{C}$, negative numbers have imaginary square roots: $\\sqrt{-a} = \\pm i\\sqrt{a}$.',
      stepByStepSolution: [
        {
          stepNumber: 1,
          explanation: 'Isolate the squared variable by subtracting 16 from both sides:',
          math: 'x^2 = -16'
        },
        {
          stepNumber: 2,
          explanation: 'Take the square root of both sides, accounting for both positive and negative branches:',
          math: 'x = \\pm \\sqrt{-16} = \\pm \\sqrt{16 \\times (-1)} = \\pm \\sqrt{16} \\cdot \\sqrt{-1}'
        },
        {
          stepNumber: 3,
          explanation: 'Substitute $\\sqrt{16} = 4$ and $\\sqrt{-1} = i$:',
          math: 'x = \\pm 4i'
        }
      ],
      finalAnswer: 'x = 4i \\quad \\text{or} \\quad x = -4i',
      verification: 'Substitute $x = 4i$: $(4i)^2 + 16 = 16i^2 + 16 = 16(-1) + 16 = 0$. Substitute $x = -4i$: $(-4i)^2 + 16 = 16(-1) + 16 = 0$.',
      conceptualTakeaway: 'Every pure negative square equation $x^2 = -a$ ($a > 0$) has exactly two purely imaginary solutions: $x = \\pm i\\sqrt{a}$.'
    },
    {
      id: 'm1-ex-4',
      number: 4,
      title: 'Isolating Real and Imaginary Components',
      difficulty: 'Medium',
      problem: 'Given $z = (3 + 2i) - 2(1 - 4i) + i^3$, express $z$ in standard form $a + ib$ and state $\\operatorname{Re}(z)$ and $\\operatorname{Im}(z)$.',
      conceptUsed: 'Standard form requires expanding, substituting $i^3 = -i$, grouping real terms together, and factoring $i$ from imaginary terms.',
      stepByStepSolution: [
        {
          stepNumber: 1,
          explanation: 'Expand the parentheses and simplify the power of $i$ ($i^3 = -i$):',
          math: 'z = 3 + 2i - 2 + 8i + (-i)'
        },
        {
          stepNumber: 2,
          explanation: 'Group the real numbers together and the imaginary coefficients together:',
          math: 'z = (3 - 2) + i(2 + 8 - 1)'
        },
        {
          stepNumber: 3,
          explanation: 'Perform arithmetic in both groups:',
          math: 'z = 1 + 9i'
        }
      ],
      finalAnswer: 'z = 1 + 9i, \\quad \\operatorname{Re}(z) = 1, \\quad \\operatorname{Im}(z) = 9',
      verification: '$\\operatorname{Re}(z) = 1 \\in \\mathbb{R}$, $\\operatorname{Im}(z) = 9 \\in \\mathbb{R}$. Notice that $\\operatorname{Im}(z)$ does NOT include $i$.',
      conceptualTakeaway: '$\\operatorname{Im}(z)$ is strictly the real coefficient multiplying $i$, never $9i$.'
    }
  ];

  return (
    <div className="space-y-8 sm:space-y-10 text-white font-sans">
      {/* Module Title Banner */}
      <div className="space-y-2 border-b border-white/10 pb-6">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30">
            Module 01 • Complex Foundations
          </span>
          <span className="text-xs font-mono text-white/40">20 Mins Read</span>
        </div>
        <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white font-heading">
          Beyond Real Numbers — Understanding the Need for Complex Numbers
        </h2>
        <p className="text-xs sm:text-sm text-white/60 max-w-3xl leading-relaxed">
          Explore the profound historical and algebraic necessity of complex numbers, master the imaginary unit <InlineMath math="i" />, understand the standard form <InlineMath math="z = a + ib" />, and unlock the 4-step periodicity of powers of <InlineMath math="i" />.
        </p>
      </div>

      {/* Section 01: The Historical & Algebraic Motivation */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">01</span>
          <h3>The Evolution of Number Systems: Why Real Numbers Are Incomplete</h3>
        </div>
        
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          Throughout the history of mathematics, number systems expanded whenever an algebraic equation could not be solved within existing boundaries:
        </p>

        {/* Number Hierarchy Pipeline */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 text-center text-xs font-mono">
          <div className="p-3 rounded-xl bg-[#090D22] border border-white/5">
            <span className="text-amber-400 font-bold block text-sm"><InlineMath math="\mathbb{N}" /></span>
            <span className="text-white/60 text-[10px]">Natural</span>
            <span className="text-white/30 text-[9px] block"><InlineMath math="x - 2 = 0" /></span>
          </div>
          <div className="p-3 rounded-xl bg-[#090D22] border border-white/5">
            <span className="text-amber-400 font-bold block text-sm"><InlineMath math="\mathbb{Z}" /></span>
            <span className="text-white/60 text-[10px]">Integers</span>
            <span className="text-white/30 text-[9px] block"><InlineMath math="x + 5 = 2" /></span>
          </div>
          <div className="p-3 rounded-xl bg-[#090D22] border border-white/5">
            <span className="text-amber-400 font-bold block text-sm"><InlineMath math="\mathbb{Q}" /></span>
            <span className="text-white/60 text-[10px]">Rationals</span>
            <span className="text-white/30 text-[9px] block"><InlineMath math="3x = 7" /></span>
          </div>
          <div className="p-3 rounded-xl bg-[#090D22] border border-white/5">
            <span className="text-amber-400 font-bold block text-sm"><InlineMath math="\mathbb{R}" /></span>
            <span className="text-white/60 text-[10px]">Real</span>
            <span className="text-white/30 text-[9px] block"><InlineMath math="x^2 = 2" /></span>
          </div>
          <div className="p-3 rounded-xl bg-gradient-to-b from-amber-500/20 to-[#090D22] border border-amber-500/30 col-span-2 sm:col-span-2 lg:col-span-2">
            <span className="text-amber-300 font-bold block text-sm"><InlineMath math="\mathbb{C}" /> (Complex)</span>
            <span className="text-amber-200/80 text-[10px]">Algebraic Closure</span>
            <span className="text-amber-300/50 text-[9px] block"><InlineMath math="x^2 + 1 = 0" /></span>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          Within the set of real numbers <InlineMath math="\mathbb{R}" />, the square of every non-zero number is strictly positive: for all <InlineMath math="x \in \mathbb{R}" />, <InlineMath math="x^2 \ge 0" />. Consequently, simple polynomial equations such as:
        </p>

        <BlockMath math="x^2 + 1 = 0 \iff x^2 = -1" />

        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          possess <strong className="text-white">no real solutions</strong>. Rather than declaring such fundamental equations insoluble, mathematicians introduced a new number symbol <InlineMath math="i" />, termed the <strong className="text-amber-300">imaginary unit</strong>, defined by:
        </p>

        <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-center font-mono">
          <span className="text-xs text-amber-200/60 uppercase block mb-1">Axiomatic Definition of the Imaginary Unit</span>
          <span className="text-lg sm:text-xl font-bold text-amber-300">
            <InlineMath math="i = \sqrt{-1} \quad \iff \quad i^2 = -1" />
          </span>
        </div>
      </section>

      {/* Section 02: Standard Form of a Complex Number */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">02</span>
          <h3>Standard Cartesian Form: <InlineMath math="z = a + ib" /></h3>
        </div>

        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          Combining real numbers with multiples of <InlineMath math="i" /> yields the set of all <strong className="text-white">complex numbers</strong>, denoted by <InlineMath math="\mathbb{C}" />:
        </p>

        <BlockMath math="\mathbb{C} = \{ z = a + ib \;|\; a \in \mathbb{R}, \; b \in \mathbb{R}, \; i^2 = -1 \}" />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-[#090D22] border border-white/5 space-y-1.5">
            <h4 className="text-xs font-mono font-bold text-amber-400 uppercase">Real Part of z</h4>
            <p className="text-xs text-white/70">
              The real quantity <InlineMath math="a" /> is denoted by <strong className="text-white"><InlineMath math="\operatorname{Re}(z)" /></strong>.
            </p>
            <BlockMath math="\operatorname{Re}(a + ib) = a \in \mathbb{R}" />
          </div>

          <div className="p-4 rounded-xl bg-[#090D22] border border-white/5 space-y-1.5">
            <h4 className="text-xs font-mono font-bold text-amber-400 uppercase">Imaginary Part of z</h4>
            <p className="text-xs text-white/70">
              The real coefficient <InlineMath math="b" /> is denoted by <strong className="text-white"><InlineMath math="\operatorname{Im}(z)" /></strong>.
            </p>
            <BlockMath math="\operatorname{Im}(a + ib) = b \in \mathbb{R}" />
          </div>
        </div>

        <div className="p-3.5 rounded-xl bg-purple-950/20 border border-purple-500/20 text-xs text-purple-200">
          <strong className="text-purple-300 font-heading">Classification of Complex Numbers:</strong>
          <ul className="list-disc pl-5 mt-1.5 space-y-1 text-white/70">
            <li>If <InlineMath math="b = 0" />, then <InlineMath math="z = a" /> is a <strong className="text-white">purely real number</strong>. Hence, <InlineMath math="\mathbb{R} \subset \mathbb{C}" />.</li>
            <li>If <InlineMath math="a = 0" /> and <InlineMath math="b \ne 0" />, then <InlineMath math="z = ib" /> is a <strong className="text-white">purely imaginary number</strong>.</li>
            <li>If <InlineMath math="a = 0" /> and <InlineMath math="b = 0" />, then <InlineMath math="z = 0 + 0i = 0" /> is the <strong className="text-white">zero complex number</strong> (both real and imaginary).</li>
          </ul>
        </div>
      </section>

      {/* Section 03: Cyclic Powers of i */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">03</span>
          <h3>Integral Powers of i and the Cycle of Four</h3>
        </div>

        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          Successive powers of <InlineMath math="i" /> exhibit an exact 4-period cyclic rotation. By direct multiplication:
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center font-mono text-xs">
          <div className="p-3 rounded-xl bg-[#090D22] border border-amber-500/20">
            <span className="text-white/40 block text-[10px]">Power 1</span>
            <span className="text-base font-bold text-amber-300"><InlineMath math="i^1 = i" /></span>
          </div>
          <div className="p-3 rounded-xl bg-[#090D22] border border-amber-500/20">
            <span className="text-white/40 block text-[10px]">Power 2</span>
            <span className="text-base font-bold text-amber-300"><InlineMath math="i^2 = -1" /></span>
          </div>
          <div className="p-3 rounded-xl bg-[#090D22] border border-amber-500/20">
            <span className="text-white/40 block text-[10px]">Power 3</span>
            <span className="text-base font-bold text-amber-300"><InlineMath math="i^3 = -i" /></span>
          </div>
          <div className="p-3 rounded-xl bg-[#090D22] border border-amber-500/20">
            <span className="text-white/40 block text-[10px]">Power 4</span>
            <span className="text-base font-bold text-amber-300"><InlineMath math="i^4 = 1" /></span>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          Continuing forward: <InlineMath math="i^5 = i^4 \cdot i = 1 \cdot i = i" />, <InlineMath math="i^6 = -1" />, and so forth. By Euclid&apos;s Division Lemma, any integer <InlineMath math="n \in \mathbb{Z}" /> can be uniquely written as <InlineMath math="n = 4q + r" />, where <InlineMath math="r \in \{0, 1, 2, 3\}" />. Therefore:
        </p>

        <BlockMath math="i^n = i^{4q+r} = (i^4)^q \cdot i^r = (1)^q \cdot i^r = i^r" />

        <div className="p-3.5 rounded-xl bg-[#090D22] border border-white/10 text-xs text-white/80 space-y-1">
          <span className="text-amber-400 font-mono font-bold">Negative Integral Powers:</span>
          <p className="text-white/70">
            Using <InlineMath math="i^{-1} = \frac{1}{i} = \frac{1 \cdot i}{i \cdot i} = \frac{i}{-1} = -i" />:
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center font-mono text-[11px] pt-1">
            <span className="bg-[#060916] p-1.5 rounded"><InlineMath math="i^{-1} = -i" /></span>
            <span className="bg-[#060916] p-1.5 rounded"><InlineMath math="i^{-2} = -1" /></span>
            <span className="bg-[#060916] p-1.5 rounded"><InlineMath math="i^{-3} = i" /></span>
            <span className="bg-[#060916] p-1.5 rounded"><InlineMath math="i^{-4} = 1" /></span>
          </div>
        </div>
      </section>

      {/* Section 04: Square Roots of Negative Real Numbers */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">04</span>
          <h3>Square Roots of Negative Real Numbers &amp; The Fallacy of <InlineMath math="\sqrt{a}\sqrt{b}" /></h3>
        </div>

        <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
          For any positive real number <InlineMath math="a > 0" />, the principal square root of <InlineMath math="-a" /> is defined as:
        </p>

        <BlockMath math="\sqrt{-a} = \sqrt{(-1) \cdot a} = i\sqrt{a}" />

        <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/25 space-y-2">
          <div className="flex items-center gap-2 text-rose-300 font-bold text-xs sm:text-sm font-heading">
            <AlertTriangle className="w-4 h-4 text-rose-400" />
            <span>The Classical Fallacy of Complex Radicals</span>
          </div>
          <p className="text-xs text-white/80 leading-relaxed">
            In elementary real algebra, <InlineMath math="\sqrt{a} \cdot \sqrt{b} = \sqrt{ab}" /> is valid <strong className="text-white">if and only if at least one of <InlineMath math="a" /> or <InlineMath math="b" /> is non-negative</strong> (<InlineMath math="a \ge 0" /> or <InlineMath math="b \ge 0" />). When both <InlineMath math="a < 0" /> and <InlineMath math="b < 0" />, applying this identity leads to a famous mathematical contradiction:
          </p>
          <div className="p-2.5 rounded-lg bg-black/40 font-mono text-center text-xs text-rose-300">
            <InlineMath math="-1 = i \cdot i = \sqrt{-1} \cdot \sqrt{-1} \neq \sqrt{(-1)(-1)} = \sqrt{1} = 1 \quad \text{(FALSE!)}" />
          </div>
          <p className="text-[11px] text-white/60">
            <strong>Rule:</strong> Always convert negative radicands into the form <InlineMath math="i\sqrt{a}" /> before performing multiplication!
          </p>
        </div>
      </section>

      {/* Section 05: Interactive Laboratory */}
      <section className="space-y-4 pt-2">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">05</span>
          <h3>Interactive Laboratory: Powers of i &amp; Radical Explorer</h3>
        </div>
        <p className="text-xs sm:text-sm text-white/70">
          Rotate through the 4-phase cycle on the complex Argand plane, test positive and negative exponents, and evaluate negative radicands:
        </p>
        <PowersOfIExplorer />
      </section>

      {/* Section 06: Fully Solved Examples */}
      <section className="space-y-4 pt-4">
        <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-sm sm:text-base">
          <span className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono">06</span>
          <h3>Fully Solved Teaching Examples</h3>
        </div>
        <p className="text-xs sm:text-sm text-white/70">
          Study these 4 canonical IISER IAT problems illustrating powers of <InlineMath math="i" />, imaginary radical arithmetic, and standard form:
        </p>
        <div className="space-y-4">
          {examples.map((ex) => (
            <SolvedExampleCard key={ex.id} example={ex} />
          ))}
        </div>
      </section>

      {/* Section 07: Common Conceptual Traps */}
      <section className="space-y-4 pt-2">
        <div className="flex items-center gap-2 text-rose-400 font-heading font-bold text-sm sm:text-base">
          <AlertTriangle className="w-5 h-5 text-rose-400" />
          <h3>Common Conceptual Traps in Complex Foundations</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 space-y-1.5">
            <h4 className="font-bold text-rose-300 font-mono">Trap 1: Including i in Im(z)</h4>
            <p className="text-white/70 leading-relaxed">
              For <InlineMath math="z = 3 + 7i" />, <InlineMath math="\operatorname{Im}(z) = 7" />, NOT <InlineMath math="7i" />. The imaginary part is always a real number!
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 space-y-1.5">
            <h4 className="font-bold text-rose-300 font-mono">Trap 2: Ordering Complex Numbers</h4>
            <p className="text-white/70 leading-relaxed">
              Complex numbers cannot be ordered. Statements like <InlineMath math="2 + 3i > 1 + 4i" /> are mathematically meaningless.
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 space-y-1.5">
            <h4 className="font-bold text-rose-300 font-mono">Trap 3: Square Root vs Equation</h4>
            <p className="text-white/70 leading-relaxed">
              The principal root <InlineMath math="\sqrt{-9} = 3i" /> is unique, whereas the equation <InlineMath math="z^2 = -9" /> has two roots: <InlineMath math="z = \pm 3i" />.
            </p>
          </div>
        </div>
      </section>

      {/* Section 08: Module Summary */}
      <section className="p-4 sm:p-5 rounded-2xl bg-[#090D22] border border-white/10 space-y-3">
        <div className="flex items-center gap-2 text-emerald-400 font-heading font-bold text-sm">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>Module 01 Synthesis: Essential Takeaways</span>
        </div>
        <ul className="text-xs sm:text-[13px] text-white/75 space-y-1.5 list-disc pl-5">
          <li><InlineMath math="i" /> is the imaginary unit satisfying <InlineMath math="i^2 = -1" /> and <InlineMath math="i = \sqrt{-1}" />.</li>
          <li>Every complex number is written uniquely as <InlineMath math="z = a + ib" /> with <InlineMath math="a, b \in \mathbb{R}" />.</li>
          <li>Powers of <InlineMath math="i" /> repeat every 4 steps: <InlineMath math="i^{4k} = 1, \; i^{4k+1} = i, \; i^{4k+2} = -1, \; i^{4k+3} = -i" />.</li>
          <li>For positive <InlineMath math="a" />, <InlineMath math="\sqrt{-a} = i\sqrt{a}" />. Never multiply negative radicals inside a single radical.</li>
        </ul>
      </section>
    </div>
  );
}
