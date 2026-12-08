import { AlertTriangle, Grid3X3, Compass } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard, SolvedExampleData } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { MatrixBuilderLab } from './MatrixBuilderLab';

interface Module01DetailedReadProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onSelectConcept: (index: number) => void;
}

const MODULE_01_EXAMPLE: SolvedExampleData = {
  id: 'EX-M01-01',
  title: 'Determining Unknowns via Matrix Equality',
  difficulty: 'Easy',
  problem:
    'Find the real values of $x, y,$ and $z$ if $\\begin{bmatrix} x + y & 2 \\\\ 5 + z & xy \\end{bmatrix} = \\begin{bmatrix} 6 & 2 \\\\ 5 & 8 \\end{bmatrix}$.',
  concept:
    'Two matrices of the same order ($2 \\times 2$) are equal if and only if every pair of corresponding entries is equal: $a_{ij} = b_{ij}$.',
  steps: [
    {
      stepNumber: 1,
      explanation: 'Verify that both matrices have identical order 2 × 2, then equate corresponding entries:',
      math: 'x + y = 6, \\quad 2 = 2, \\quad 5 + z = 5, \\quad xy = 8',
    },
    {
      stepNumber: 2,
      explanation: 'Solve for z directly from the (2, 1) entry:',
      math: '5 + z = 5 \\implies z = 0',
    },
    {
      stepNumber: 3,
      explanation: 'Substitute y = 6 - x into xy = 8 to form a quadratic equation in x:',
      math: 'x(6 - x) = 8 \\implies x^2 - 6x + 8 = 0 \\implies (x - 2)(x - 4) = 0',
    },
    {
      stepNumber: 4,
      explanation: 'Find the matching (x, y) pairs from x = 2 or x = 4:',
      math: '\\text{If } x = 2, y = 4. \\quad \\text{If } x = 4, y = 2.',
    },
  ],
  finalAnswer: '(x, y, z) = (2, 4, 0) \\text{ or } (4, 2, 0)',
  verification: 'Both pairs satisfy x + y = 6, xy = 8, and 5 + z = 5.',
  trap: 'Do not assume a single unique solution just because each matrix entry gives one equation—nonlinear coupled entries like xy = 8 can yield multiple valid solutions.',
};

export function Module01DetailedRead({
  isCompleted,
  onToggleComplete,
  onSelectConcept,
}: Module01DetailedReadProps) {
  return (
    <div className="w-full mx-auto box-border space-y-12 sm:space-y-14 animate-in fade-in duration-300">
      {/* Module Hero Header matching Physics Ch 2 */}
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl relative overflow-hidden">
        <div className="space-y-4 relative z-10">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3 py-1 rounded-full text-[11px] font-bold font-mono tracking-wider uppercase bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
              Module 01 • Matrix Foundations
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-medium bg-white/5 text-white/60 border border-white/10">
              Est. Study Time: 16 mins
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
              Verified IAT Syllabus
            </span>
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-heading tracking-tight leading-tight">
              Matrix Foundations — Understanding Mathematical Arrays
            </h1>
            <p className="text-[14.5px] sm:text-[15.5px] text-[#A6B4D0] leading-relaxed max-w-3xl">
              From organizing multi-variable information into rectangular arrays to double-index notation{' '}
              <InlineMath math="A = [a_{ij}]_{m \times n}" />, order calculation, and algebraic matrix equality.
            </p>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-4 text-[12.5px] text-white/60 border-t border-white/10">
            <span className="flex items-center gap-1.5">
              <Grid3X3 className="w-4 h-4 text-cyan-400" />
              Rectangular Array Structure
            </span>
            <span className="flex items-center gap-1.5">
              <Compass className="w-4 h-4 text-cyan-400" />
              Row × Column Indexing
            </span>
          </div>
        </div>
      </div>

      {/* SECTION 01: Concept of a Matrix */}
      <section className="space-y-5">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 01 • Mathematical Intuition &amp; Definition
          </h2>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          What is a Matrix and Why Do We Need It?
        </h3>

        <div className="space-y-4 text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8]">
          <p>
            Imagine tracking the coordinates of three vertices in space, or organizing the coefficients of a three-variable system of linear equations. Writing separate labels repeatedly obscures structural patterns. Mathematics solves this by packing related numbers or functions into a single structured two-dimensional object called a <strong>matrix</strong>.
          </p>

          <div className="p-4 sm:p-5 rounded-2xl bg-[#0A1024] border border-cyan-500/20 space-y-2">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-300 block">
              Formal Definition
            </span>
            <p className="text-[14px] sm:text-[15px] text-white/90">
              A <strong>matrix</strong> is an ordered rectangular array of numbers (real or complex) or functions enclosed within square brackets <InlineMath math="[ \;\; ]" /> or parentheses <InlineMath math="( \;\; )" />. Each number or function in the array is called an <strong>element</strong> or <strong>entry</strong> of the matrix.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[13.5px]">
            <div className="p-4 rounded-xl bg-[#080D1D] border border-white/10 space-y-1">
              <strong className="text-cyan-300 block font-heading">Simultaneous Equations</strong>
              <p className="text-white/70">Separates coefficients from variables cleanly into <InlineMath math="AX = B" />, allowing compact algebraic solution methods.</p>
            </div>
            <div className="p-4 rounded-xl bg-[#080D1D] border border-white/10 space-y-1">
              <strong className="text-cyan-300 block font-heading">Coordinate Transformations</strong>
              <p className="text-white/70">Encodes rotations, reflections, and scalings of geometric vectors across physics and computer graphics.</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02: Matrix Notation */}
      <section className="space-y-5">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 02 • Compact Double-Index Notation
          </h2>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Addressing Every Entry: <InlineMath math="A = [a_{ij}]_{m \times n}" />
        </h3>

        <div className="space-y-4 text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8]">
          <p>
            Matrices are conventionally named using uppercase letters (<InlineMath math="A, B, C" />), while their entries are denoted by lowercase letters with two subscripts: <InlineMath math="a_{ij}" />. The <strong>first subscript</strong> <InlineMath math="i" /> always denotes the <strong>row index</strong> (counted top to bottom, <InlineMath math="1 \le i \le m" />), and the <strong>second subscript</strong> <InlineMath math="j" /> always denotes the <strong>column index</strong> (counted left to right, <InlineMath math="1 \le j \le n" />).
          </p>

          <BlockMath math="A = [a_{ij}]_{m \times n} = \begin{bmatrix} a_{11} & a_{12} & \cdots & a_{1n} \\ a_{21} & a_{22} & \cdots & a_{2n} \\ \vdots & \vdots & \ddots & \vdots \\ a_{m1} & a_{m2} & \cdots & a_{mn} \end{bmatrix}" />

          <div className="p-4 rounded-xl bg-cyan-950/20 border border-cyan-500/20 text-[13.5px] text-cyan-100">
            <strong className="text-cyan-300 font-heading block mb-1">Reading an Address:</strong>
            In the matrix above, <InlineMath math="a_{23}" /> sits in the <strong>2nd row</strong> and <strong>3rd column</strong>. Horizontal lines form <em>rows</em>; vertical lines form <em>columns</em>.
          </div>
        </div>
      </section>

      {/* SECTION 03: Order of a Matrix */}
      <section className="space-y-5">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 03 • Order &amp; Total Entry Count
          </h2>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Why <InlineMath math="2 \times 3" /> and <InlineMath math="3 \times 2" /> Are Fundamentally Different
        </h3>

        <div className="space-y-4 text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8]">
          <p>
            A matrix having <InlineMath math="m" /> rows and <InlineMath math="n" /> columns is said to be a matrix of <strong>order</strong> <InlineMath math="m \times n" /> (read as &ldquo;<InlineMath math="m" /> by <InlineMath math="n" />&rdquo;, never multiplied out when stating the shape).
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <BlockMath math="\boxed{\text{Order} = m \times n}" />
            <BlockMath math="\boxed{\text{Number of entries} = mn}" />
          </div>

          <p>
            Since each of the <InlineMath math="m" /> rows contains exactly <InlineMath math="n" /> entries, the total number of entries is the product <InlineMath math="mn" />. However, shape matters: a <InlineMath math="2 \times 3" /> matrix has 2 rows and 3 columns, whereas a <InlineMath math="3 \times 2" /> matrix has 3 rows and 2 columns. Both contain 6 entries, yet they have incompatible layouts.
          </p>
        </div>
      </section>

      {/* SECTION 04: Equality of Matrices */}
      <section className="space-y-5">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 04 • Equality of Matrices
          </h2>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          When Are Two Matrices Identical?
        </h3>

        <div className="space-y-4 text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8]">
          <p>
            Two matrices <InlineMath math="A = [a_{ij}]" /> and <InlineMath math="B = [b_{ij}]" /> are said to be <strong>equal</strong> (written <InlineMath math="A = B" />) if and only if two strict conditions hold simultaneously:
          </p>
          <ul className="list-disc pl-6 space-y-1.5 text-[14.5px]">
            <li>They are of the <strong>exact same order</strong> (<InlineMath math="m_A = m_B" /> and <InlineMath math="n_A = n_B" />).</li>
            <li>Every element of <InlineMath math="A" /> equals the corresponding element of <InlineMath math="B" /> in the exact same position.</li>
          </ul>

          <BlockMath math="\boxed{A = B \iff \text{order}(A) = \text{order}(B) \text{ and } a_{ij} = b_{ij} \;\forall\, i, j}" />
        </div>
      </section>

      {/* Interactive Laboratory */}
      <section className="space-y-4">
        <MatrixBuilderLab />
      </section>

      {/* Representative Worked Example (1 only, as necessary) */}
      <section className="space-y-4">
        <SolvedExampleCard example={MODULE_01_EXAMPLE} />
      </section>

      {/* Common Conceptual Traps */}
      <section className="p-4 sm:p-6 rounded-2xl bg-rose-500/5 border border-rose-500/20 space-y-3">
        <div className="flex items-center gap-2 text-rose-400 font-heading font-bold text-sm uppercase tracking-wider">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>Common Conceptual Traps</span>
        </div>
        <ul className="space-y-2 text-[13.5px] text-rose-100/85 list-disc pl-5">
          <li>
            <strong>Row-First Order Convention:</strong> Order is always <InlineMath math="\text{rows} \times \text{columns}" />. Confusing <InlineMath math="a_{12}" /> with <InlineMath math="a_{21}" /> reverses row and column indices.
          </li>
          <li>
            <strong>Equal Entry Count ≠ Equal Matrices:</strong> A <InlineMath math="2 \times 3" /> matrix and a <InlineMath math="3 \times 2" /> matrix both hold 6 entries, yet they can never be equal because their orders differ.
          </li>
          <li>
            <strong>Matrices Have No Numerical Value:</strong> A matrix is an organized array of entries, not a single number (unlike a determinant).
          </li>
        </ul>
      </section>

      <ModuleFooter
        moduleIndex={0}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onSelectConcept={onSelectConcept}
        summaryPoints={[
          { title: 'Matrix Notation', detail: 'A = [a_ij]_(m x n) puts row index i first and column index j second.' },
          { title: 'Order & Size', detail: 'An m x n matrix has m rows, n columns, and m*n total entries.' },
          { title: 'Equality Criterion', detail: 'A = B requires identical order AND a_ij = b_ij at every matching position.' },
          { title: 'No Single Scalar Value', detail: 'A matrix is a structured array; only square matrices carry an associated scalar determinant.' },
        ]}
      />
    </div>
  );
}
