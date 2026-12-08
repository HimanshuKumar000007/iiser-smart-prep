import { AlertTriangle, Layers } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { ModuleFooter } from '../../ModuleFooter';
import { MatrixTypeClassifierLab } from './MatrixTypeClassifierLab';

interface Module02DetailedReadProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onSelectConcept: (index: number) => void;
}

export function Module02DetailedRead({
  isCompleted,
  onToggleComplete,
  onSelectConcept,
}: Module02DetailedReadProps) {
  return (
    <div className="w-full mx-auto box-border space-y-12 sm:space-y-14 animate-in fade-in duration-300">
      {/* Module Hero Header */}
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3 py-1 rounded-full text-[11px] font-bold font-mono tracking-wider uppercase bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
              Module 02 • Matrix Classification
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-medium bg-white/5 text-white/60 border border-white/10">
              Est. Study Time: 20 mins
            </span>
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-heading tracking-tight leading-tight">
              Matrix Classification — Structures and Special Properties
            </h1>
            <p className="text-[14.5px] sm:text-[15.5px] text-[#A6B4D0] leading-relaxed max-w-3xl">
              Explore the complete classification of matrices by dimension and internal zero-entry patterns, from rectangular arrays to diagonal, triangular, identity, symmetric, and skew-symmetric families.
            </p>
          </div>
        </div>
      </div>

      {/* SECTION 01: Dimensional Classifications */}
      <section className="space-y-5">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 01 • Classification by Shape &amp; Order
          </h2>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Row, Column, Rectangular, and Square Matrices
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[14px] text-[#CAD4E5]">
          <div className="p-4 rounded-2xl bg-[#0A1024] border border-white/10 space-y-2">
            <strong className="text-cyan-300 font-heading text-base block">1. Row Matrix (<InlineMath math="1 \times n" />)</strong>
            <p className="text-white/75">Has exactly one row and any number of columns.</p>
            <BlockMath math="R = \begin{bmatrix} 2 & -5 & 0 & 9 \end{bmatrix}_{1 \times 4}" />
          </div>

          <div className="p-4 rounded-2xl bg-[#0A1024] border border-white/10 space-y-2">
            <strong className="text-cyan-300 font-heading text-base block">2. Column Matrix (<InlineMath math="m \times 1" />)</strong>
            <p className="text-white/75">Has exactly one column and any number of rows.</p>
            <BlockMath math="C = \begin{bmatrix} 3 \\ -1 \\ 7 \end{bmatrix}_{3 \times 1}" />
          </div>

          <div className="p-4 rounded-2xl bg-[#0A1024] border border-white/10 space-y-2">
            <strong className="text-cyan-300 font-heading text-base block">3. Rectangular Matrix (<InlineMath math="m \neq n" />)</strong>
            <p className="text-white/75">Number of rows differs from number of columns (note: row and column matrices with size &gt; 1 are rectangular).</p>
            <BlockMath math="B = \begin{bmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \end{bmatrix}_{2 \times 3}" />
          </div>

          <div className="p-4 rounded-2xl bg-[#0A1024] border border-cyan-500/20 space-y-2">
            <strong className="text-cyan-300 font-heading text-base block">4. Square Matrix (<InlineMath math="m = n" />)</strong>
            <p className="text-white/75">
              Equal number of rows and columns, said to have <strong>order <InlineMath math="n" /></strong>. The entries <InlineMath math="a_{11}, a_{22}, \dots, a_{nn}" /> form its <strong>principal (main) diagonal</strong>.
            </p>
            <BlockMath math="A = \begin{bmatrix} \mathbf{a_{11}} & a_{12} & a_{13} \\ a_{21} & \mathbf{a_{22}} & a_{23} \\ a_{31} & a_{32} & \mathbf{a_{33}} \end{bmatrix}_{3 \times 3}" />
          </div>
        </div>
      </section>

      {/* SECTION 02: Zero, Diagonal, Scalar, Identity */}
      <section className="space-y-5">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 02 • Diagonal Family &amp; Zero Matrix
          </h2>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Zero, Diagonal, Scalar, and Identity Matrices
        </h3>

        <div className="space-y-4 text-[15px] text-[#CAD4E5] leading-[1.8]">
          <p>
            <strong>5. Zero (Null) Matrix (<InlineMath math="O" />):</strong> A matrix of <em>any</em> order <InlineMath math="m \times n" /> in which every entry is zero (<InlineMath math="a_{ij} = 0" /> for all <InlineMath math="i, j" />).
          </p>

          <p>
            <strong>6. Diagonal Matrix:</strong> A <em>square</em> matrix <InlineMath math="A = [a_{ij}]_{n \times n}" /> where all non-diagonal entries are zero:
          </p>
          <BlockMath math="a_{ij} = 0 \quad \text{for all } i \neq j" />
          <p className="text-[13.5px] text-white/70">
            Note: The diagonal entries <InlineMath math="a_{ii}" /> themselves <em>may</em> be zero! For example, <InlineMath math="\text{diag}(2, 0, -3)" /> and even the square zero matrix <InlineMath math="O_n" /> are diagonal matrices.
          </p>

          <p>
            <strong>7. Scalar Matrix:</strong> A diagonal matrix in which all principal diagonal entries are equal to a common scalar <InlineMath math="\lambda" />: <InlineMath math="A = \lambda I_n" />, meaning <InlineMath math="a_{ii} = \lambda" /> and <InlineMath math="a_{ij} = 0\;(i \neq j)" />.
          </p>

          <p>
            <strong>8. Identity (Unit) Matrix (<InlineMath math="I_n" />):</strong> A scalar matrix with <InlineMath math="\lambda = 1" /> (every diagonal entry is <InlineMath math="1" /> and all off-diagonal entries are <InlineMath math="0" />). It acts as the multiplicative identity (<InlineMath math="AI = IA = A" />):
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <BlockMath math="I_2 = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}" />
            <BlockMath math="I_3 = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}" />
          </div>
        </div>
      </section>

      {/* SECTION 03: Triangular, Symmetric, Skew-Symmetric */}
      <section className="space-y-5">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 03 • Triangular &amp; Symmetry Classes
          </h2>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Triangular, Symmetric, and Skew-Symmetric Matrices
        </h3>

        <div className="space-y-4 text-[15px] text-[#CAD4E5] leading-[1.8]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-[#0A1024] border border-white/10 space-y-2">
              <strong className="text-cyan-300 font-heading block">9a. Upper Triangular Matrix</strong>
              <p className="text-xs text-white/75">Every entry strictly <em>below</em> the main diagonal is zero (<InlineMath math="a_{ij} = 0" /> whenever <InlineMath math="i > j" />).</p>
              <BlockMath math="\begin{bmatrix} a_{11} & a_{12} & a_{13} \\ \mathbf{0} & a_{22} & a_{23} \\ \mathbf{0} & \mathbf{0} & a_{33} \end{bmatrix}" />
            </div>
            <div className="p-4 rounded-2xl bg-[#0A1024] border border-white/10 space-y-2">
              <strong className="text-cyan-300 font-heading block">9b. Lower Triangular Matrix</strong>
              <p className="text-xs text-white/75">Every entry strictly <em>above</em> the main diagonal is zero (<InlineMath math="a_{ij} = 0" /> whenever <InlineMath math="i < j" />).</p>
              <BlockMath math="\begin{bmatrix} a_{11} & \mathbf{0} & \mathbf{0} \\ a_{21} & a_{22} & \mathbf{0} \\ a_{31} & a_{32} & a_{33} \end{bmatrix}" />
            </div>
          </div>

          <p>
            <strong>10. Symmetric Matrix:</strong> A square matrix satisfying <InlineMath math="A^T = A" />, so entries mirror across the principal diagonal: <InlineMath math="a_{ij} = a_{ji}" /> for all <InlineMath math="i, j" />.
          </p>

          <div className="p-4 sm:p-5 rounded-2xl bg-[#0A1024] border border-cyan-500/20 space-y-2">
            <strong className="text-cyan-300 font-heading block">
              11. Skew-Symmetric Matrix &amp; Proof of Zero Diagonal
            </strong>
            <p className="text-[14px] text-white/85">
              A square matrix satisfying <InlineMath math="A^T = -A" />, meaning <InlineMath math="a_{ji} = -a_{ij}" /> for all <InlineMath math="i, j" />.
            </p>
            <p className="text-[14px] text-white/85">
              <strong>Derivation for diagonal entries (<InlineMath math="i = j" />):</strong> Setting <InlineMath math="j = i" /> gives:
            </p>
            <BlockMath math="a_{ii} = -a_{ii} \implies 2a_{ii} = 0 \implies \boxed{a_{ii} = 0}" />
            <p className="text-xs text-cyan-200/80">
              Therefore, every principal diagonal entry of a real skew-symmetric matrix must be strictly zero.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 04: Matrix Hierarchy */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 04 • Inclusion Hierarchy
          </h2>
        </div>
        <div className="p-4 sm:p-5 rounded-2xl bg-cyan-950/20 border border-cyan-500/20 text-center space-y-2">
          <div className="font-mono font-bold text-sm sm:text-base text-cyan-300">
            Identity Matrix ⊂ Scalar Matrix ⊂ Diagonal Matrix ⊂ Square Matrix
          </div>
          <p className="text-xs sm:text-sm text-white/75 max-w-2xl mx-auto">
            Every Identity matrix is Scalar, every Scalar matrix is Diagonal, and every Diagonal matrix is Square (and simultaneously both Upper and Lower Triangular, as well as Symmetric). The converses are NOT true in general!
          </p>
        </div>
      </section>

      {/* Interactive Laboratory */}
      <section className="space-y-4">
        <MatrixTypeClassifierLab />
      </section>

      {/* Traps */}
      <section className="p-4 sm:p-6 rounded-2xl bg-rose-500/5 border border-rose-500/20 space-y-3">
        <div className="flex items-center gap-2 text-rose-400 font-heading font-bold text-sm uppercase tracking-wider">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>Common Conceptual Traps</span>
        </div>
        <ul className="space-y-2 text-[13.5px] text-rose-100/85 list-disc pl-5">
          <li>
            <strong>Zeros on the Diagonal of a Diagonal Matrix:</strong> A diagonal matrix only constrains <em>off-diagonal</em> entries (<InlineMath math="i \neq j" />) to be zero; its diagonal entries may freely include zeros.
          </li>
          <li>
            <strong>Non-Zero Diagonal in Skew-Symmetric Matrices:</strong> A matrix with non-zero diagonal entries can never be skew-symmetric over <InlineMath math="\mathbb{R}" />.
          </li>
          <li>
            <strong>Triangular Matrices Must Be Square:</strong> Upper and lower triangular definitions apply strictly to square matrices (<InlineMath math="m = n" />).
          </li>
        </ul>
      </section>

      <ModuleFooter
        moduleIndex={1}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onSelectConcept={onSelectConcept}
        summaryPoints={[
          { title: 'Hierarchy Chain', detail: 'Identity -> Scalar -> Diagonal -> Square; classifications frequently overlap.' },
          { title: 'Triangular Zero Rule', detail: 'Upper triangular has 0 below diagonal (i > j); lower triangular has 0 above diagonal (i < j).' },
          { title: 'Symmetric vs Skew', detail: 'Symmetric means a_ij = a_ji; Skew-symmetric means a_ij = -a_ji and forces a_ii = 0.' },
          { title: 'Diagonal Matrix', detail: 'Only requires off-diagonal entries to be zero; diagonal entries can also be zero.' },
        ]}
      />
    </div>
  );
}
