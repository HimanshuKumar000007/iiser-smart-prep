import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard, SolvedExampleData } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { LinearSystemStudio } from './LinearSystemStudio';

interface Module12DetailedReadProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onSelectConcept: (index: number) => void;
}

const MODULE_12_EXAMPLE: SolvedExampleData = {
  id: 'EX-M12-01',
  title: 'Solving a Linear System by Both the Matrix Inverse Method and Cramer’s Rule',
  difficulty: 'Medium',
  problem:
    'Solve the system $2x + y = 5$ and $x - y = 1$ using (a) the Matrix Inverse Method $X = A^{-1}B$, and (b) Cramer’s Rule.',
  concept:
    'Write $AX = B$ with $A = \\begin{bmatrix} 2 & 1 \\\\ 1 & -1 \\end{bmatrix}$ and $B = \\begin{bmatrix} 5 \\\\ 1 \\end{bmatrix}$. Since $\\det(A) \\neq 0$, both methods guarantee the same unique solution.',
  steps: [
    {
      stepNumber: 1,
      explanation: 'Compute the determinant D = det(A):',
      math: 'D = \\begin{vmatrix} 2 & 1 \\\\ 1 & -1 \\end{vmatrix} = (2)(-1) - (1)(1) = -3 \\neq 0',
    },
    {
      stepNumber: 2,
      explanation: 'Method (a) Matrix Inverse: compute A^{-1} and left-multiply B:',
      math: 'A^{-1} = \\frac{1}{-3}\\begin{bmatrix} -1 & -1 \\\\ -1 & 2 \\end{bmatrix}, \\quad X = A^{-1}B = -\\frac{1}{3}\\begin{bmatrix} -1 & -1 \\\\ -1 & 2 \\end{bmatrix}\\begin{bmatrix} 5 \\\\ 1 \\end{bmatrix} = -\\frac{1}{3}\\begin{bmatrix} -6 \\\\ -3 \\end{bmatrix} = \\begin{bmatrix} 2 \\\\ 1 \\end{bmatrix}',
    },
    {
      stepNumber: 3,
      explanation: 'Method (b) Cramer’s Rule: replace Column 1 for D_x and Column 2 for D_y:',
      math: 'D_x = \\begin{vmatrix} 5 & 1 \\\\ 1 & -1 \\end{vmatrix} = -6, \\quad D_y = \\begin{vmatrix} 2 & 5 \\\\ 1 & 1 \\end{vmatrix} = -3 \\implies x = \\frac{-6}{-3} = 2, \\; y = \\frac{-3}{-3} = 1',
    },
  ],
  finalAnswer: 'x = 2, \\quad y = 1',
  verification: 'Substitute back: 2(2) + 1 = 5 and 2 - 1 = 1. Both equations hold identically.',
  trap: 'For AX = B, always compute A^{-1}B (left multiplication), NEVER BA^{-1} (which may not even be defined!).',
};

export function Module12DetailedRead({
  isCompleted,
  onToggleComplete,
  onSelectConcept,
}: Module12DetailedReadProps) {
  return (
    <div className="w-full mx-auto box-border space-y-12 sm:space-y-14 animate-in fade-in duration-300">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3 py-1 rounded-full text-[11px] font-bold font-mono tracking-wider uppercase bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
              Module 12 • Applied Matrix Algebra
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-medium bg-white/5 text-white/60 border border-white/10">
              Est. Study Time: 24 mins
            </span>
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-heading tracking-tight leading-tight">
              Applied Matrix Algebra — Linear Systems and Mathematical Applications
            </h1>
            <p className="text-[14.5px] sm:text-[15.5px] text-[#A6B4D0] leading-relaxed max-w-3xl">
              Translate simultaneous equations into <InlineMath math="AX = B" />, derive the inverse solution <InlineMath math="X = A^{-1}B" />, classify system consistency, apply Cramer’s rule, and solve matrix equations.
            </p>
          </div>
        </div>
      </div>

      {/* SECTION 01: AX = B & Matrix Inverse Derivation */}
      <section className="space-y-5">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 01 • Matrix Representation &amp; Inverse Method
          </h2>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          From Linear Equations to <InlineMath math="AX = B" /> and <InlineMath math="X = A^{-1}B" />
        </h3>
        <div className="space-y-4 text-[15px] text-[#CAD4E5] leading-[1.8]">
          <p>
            A system of linear equations (<InlineMath math="2 \times 2" /> or <InlineMath math="3 \times 3" />) packs cleanly into a single matrix equation <InlineMath math="AX = B" />:
          </p>
          <BlockMath math="\begin{cases} a_1 x + b_1 y = c_1 \\ a_2 x + b_2 y = c_2 \end{cases} \iff \underbrace{\begin{bmatrix} a_1 & b_1 \\ a_2 & b_2 \end{bmatrix}}_{A} \underbrace{\begin{bmatrix} x \\ y \end{bmatrix}}_{X} = \underbrace{\begin{bmatrix} c_1 \\ c_2 \end{bmatrix}}_{B}" />

          <div className="p-4 sm:p-5 rounded-2xl bg-[#0A1024] border border-cyan-500/20 space-y-2 text-[14px]">
            <strong className="text-cyan-300 font-heading block">Derivation of <InlineMath math="\boxed{X = A^{-1}B}" /> &amp; General Matrix Equations:</strong>
            <p className="text-white/85">
              When <InlineMath math="\det(A) \neq 0" />, <InlineMath math="A^{-1}" /> exists. Multiply both sides of <InlineMath math="AX = B" /> on the <strong>left</strong> by <InlineMath math="A^{-1}" />:
            </p>
            <BlockMath math="A^{-1}(AX) = A^{-1}B \implies (A^{-1}A)X = A^{-1}B \implies IX = A^{-1}B \implies \boxed{X = A^{-1}B}" />
            <p className="text-xs text-cyan-200/85">
              Watch multiplication order carefully: for <InlineMath math="AX = B" />, left-multiplication yields <InlineMath math="X = A^{-1}B" />; whereas for <InlineMath math="XA = B" />, right-multiplication yields <InlineMath math="X = BA^{-1}" />!
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 02: Consistency & Cramer's Rule */}
      <section className="space-y-5">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 02 • Consistency Classification &amp; Cramer’s Rule
          </h2>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          What Happens When <InlineMath math="\det(A) \neq 0" /> vs <InlineMath math="\det(A) = 0" />?
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-[13.5px] text-[#CAD4E5]">
          <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 space-y-1.5">
            <strong className="text-emerald-300 font-heading block">1. Unique Solution (Consistent)</strong>
            <p className="text-white/80"><InlineMath math="\det(A) \neq 0" />. Two lines intersect at 1 point; 3 planes meet at 1 point.</p>
          </div>
          <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/25 space-y-1.5">
            <strong className="text-rose-300 font-heading block">2. No Solution (Inconsistent)</strong>
            <p className="text-white/80"><InlineMath math="\det(A) = 0" /> and <InlineMath math="\operatorname{adj}(A)B \neq O" /> (or row elimination hits <InlineMath math="0 = c \neq 0" />). Distinct parallel lines.</p>
          </div>
          <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/25 space-y-1.5">
            <strong className="text-amber-300 font-heading block">3. Infinitely Many (Consistent)</strong>
            <p className="text-white/80"><InlineMath math="\det(A) = 0" /> and equations are dependent (for 2×2: coincident lines). Elimination yields free parameters.</p>
          </div>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-[#0A1024] border border-cyan-500/20 space-y-2 text-[14px] text-[#CAD4E5]">
          <strong className="text-cyan-300 font-heading block">Cramer’s Rule (Strictly for Nonsingular Systems <InlineMath math="D = \det(A) \neq 0" />):</strong>
          <p className="text-white/85">
            Replacing Column <InlineMath math="k" /> of <InlineMath math="A" /> with the constants vector <InlineMath math="B" /> forms determinants <InlineMath math="D_x, D_y, D_z" />:
          </p>
          <BlockMath math="\boxed{x = \frac{D_x}{D}, \qquad y = \frac{D_y}{D}, \qquad z = \frac{D_z}{D}} \quad (D \neq 0)" />
        </div>
      </section>

      <section className="space-y-4">
        <LinearSystemStudio />
      </section>

      <section className="space-y-4">
        <SolvedExampleCard example={MODULE_12_EXAMPLE} />
      </section>

      <section className="p-4 sm:p-6 rounded-2xl bg-rose-500/5 border border-rose-500/20 space-y-3">
        <div className="flex items-center gap-2 text-rose-400 font-heading font-bold text-sm uppercase tracking-wider">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>Common Conceptual Traps</span>
        </div>
        <ul className="space-y-2 text-[13.5px] text-rose-100/85 list-disc pl-5">
          <li>
            <strong>Assuming <InlineMath math="\det(A) = 0" /> Always Means &ldquo;No Solution&rdquo;:</strong> False! When <InlineMath math="\det(A) = 0" />, a system can have <em>either</em> no solution (parallel lines) <em>or</em> infinitely many solutions (coincident lines). Furthermore, even <InlineMath math="D = D_x = D_y = D_z = 0" /> in 3×3 systems can correspond to parallel planes (<InlineMath math="x+y+z=1, 2x+2y+2z=3, 3x+3y+3z=4" />), so elementary elimination should always be used to verify consistency!
          </li>
          <li>
            <strong>Using Cramer’s Rule When <InlineMath math="D = 0" />:</strong> Division by <InlineMath math="D = 0" /> is undefined; use Gaussian elimination instead.
          </li>
        </ul>
      </section>

      {/* Chapter Synthesis Path */}
      <section className="p-4 sm:p-5 rounded-2xl bg-[#0A1024] border border-emerald-500/25 space-y-3">
        <div className="flex items-center gap-2 text-emerald-300 font-heading font-bold text-sm uppercase tracking-wider">
          <CheckCircle2 className="w-4 h-4" />
          <span>Complete Chapter 06 Conceptual Chain</span>
        </div>
        <p className="text-xs sm:text-sm font-mono text-white/80 leading-relaxed text-center">
          Matrix Basics → Classification → Basic Operations → Multiplication → Transpose &amp; Symmetry → Elementary Transformations → Invertibility &amp; Uniqueness → Determinants → Determinant Laws → Minors &amp; Cofactors → Adjoint &amp; Inverse → Linear Systems
        </p>
      </section>

      <ModuleFooter
        moduleIndex={11}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onSelectConcept={onSelectConcept}
        summaryPoints={[
          { title: 'Matrix Form AX = B', detail: 'When det(A) != 0, the unique solution is X = A^(-1) B.' },
          { title: 'Cramer’s Rule', detail: 'x_i = D_i / D applies strictly when D = det(A) != 0.' },
          { title: 'Singular Nuance', detail: 'det(A) = 0 permits either zero solutions (inconsistent) or infinitely many.' },
          { title: 'Order Discipline', detail: 'AX = B -> X = A^(-1)B, whereas XA = B -> X = BA^(-1).' },
        ]}
      />
    </div>
  );
}
