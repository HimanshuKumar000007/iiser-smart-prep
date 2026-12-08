import { AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard, SolvedExampleData } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { DeterminantPropertiesExplorer } from './DeterminantPropertiesExplorer';

interface Module09DetailedReadProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onSelectConcept: (index: number) => void;
}

const MODULE_09_EXAMPLE: SolvedExampleData = {
  id: 'EX-M09-01',
  title: 'Simplifying a Determinant via Row/Column Replacement Properties',
  difficulty: 'Medium',
  problem:
    'Without direct brute-force expansion, evaluate $\\Delta = \\begin{vmatrix} 1 & a & b+c \\\\ 1 & b & c+a \\\\ 1 & c & a+b \\end{vmatrix}$.',
  concept:
    'Column replacement $C_3 \\to C_3 + C_2$ creates identical/proportional columns while preserving the determinant value.',
  steps: [
    {
      stepNumber: 1,
      explanation: 'Apply the replacement C_3 -> C_3 + C_2 (determinant stays unchanged):',
      math: '\\Delta = \\begin{vmatrix} 1 & a & a+b+c \\\\ 1 & b & a+b+c \\\\ 1 & c & a+b+c \\end{vmatrix}',
    },
    {
      stepNumber: 2,
      explanation: 'Factor out the common factor (a + b + c) from Column 3:',
      math: '\\Delta = (a + b + c)\\begin{vmatrix} 1 & a & 1 \\\\ 1 & b & 1 \\\\ 1 & c & 1 \\end{vmatrix}',
    },
    {
      stepNumber: 3,
      explanation: 'Observe that Column 1 and Column 3 are now identical (1, 1, 1)^T:',
      math: '\\Delta = (a + b + c)(0) = 0',
    },
  ],
  finalAnswer: '\\Delta = 0',
  verification: 'True for all real numbers a, b, c regardless of their values.',
  trap: 'Avoid expanding algebraically right away—always inspect row/column sums first to extract common factors or create zeros.',
};

export function Module09DetailedRead({
  isCompleted,
  onToggleComplete,
  onSelectConcept,
}: Module09DetailedReadProps) {
  return (
    <div className="w-full mx-auto box-border space-y-12 sm:space-y-14 animate-in fade-in duration-300">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3 py-1 rounded-full text-[11px] font-bold font-mono tracking-wider uppercase bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
              Module 09 • Determinant Laws
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-medium bg-white/5 text-white/60 border border-white/10">
              Est. Study Time: 26 mins
            </span>
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-heading tracking-tight leading-tight">
              Determinant Laws — Mathematical Properties and Efficient Evaluation
            </h1>
            <p className="text-[14.5px] sm:text-[15.5px] text-[#A6B4D0] leading-relaxed max-w-3xl">
              Master all 10 fundamental properties of determinants, proofs of identical-row vanishing, <InlineMath math="\det(kA) = k^n \det(A)" />, replacement invariance, product/inverse laws, and simplification strategies.
            </p>
          </div>
        </div>
      </div>

      {/* SECTION 01: Core Symmetry & Row-Operation Laws */}
      <section className="space-y-5">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 01 • Core Determinant Properties (1–7)
          </h2>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          How Operations Transform or Preserve Determinants
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[14px] text-[#CAD4E5]">
          <div className="p-4 rounded-2xl bg-[#0A1024] border border-white/10 space-y-1.5">
            <strong className="text-cyan-300 font-heading block">1. Transpose Invariance</strong>
            <BlockMath math="\boxed{\det(A^T) = \det(A)}" />
            <p className="text-xs text-white/75">Every row property has an identical column counterpart because transposing swaps rows and columns without altering the determinant.</p>
          </div>

          <div className="p-4 rounded-2xl bg-[#0A1024] border border-white/10 space-y-1.5">
            <strong className="text-cyan-300 font-heading block">2. Interchange Sign Flip</strong>
            <BlockMath math="\boxed{R_i \leftrightarrow R_j \implies \det(B) = -\det(A)}" />
            <p className="text-xs text-white/75">Swapping any two distinct rows (or two columns) reverses the sign of the determinant.</p>
          </div>

          <div className="p-4 rounded-2xl bg-[#0A1024] border border-cyan-500/20 space-y-1.5">
            <strong className="text-cyan-300 font-heading block">3. Identical Rows/Cols (With Proof)</strong>
            <BlockMath math="\boxed{\text{Two identical rows/cols} \implies \det(A) = 0}" />
            <p className="text-xs text-white/75">
              <strong>Proof:</strong> Swapping the two identical rows yields the exact same matrix <InlineMath math="A" />, yet Property 2 flips the sign: <InlineMath math="\det(A) = -\det(A) \implies 2\det(A) = 0 \implies \det(A) = 0" />.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#0A1024] border border-white/10 space-y-1.5">
            <strong className="text-cyan-300 font-heading block">4. Proportional Rows/Cols</strong>
            <BlockMath math="R_i = k R_j \implies \det(A) = k \det(A') = k(0) = 0" />
            <p className="text-xs text-white/75">Factoring out <InlineMath math="k" /> leaves two identical rows, immediately forcing the determinant to zero.</p>
          </div>
        </div>

        {/* Property 5 & 6 */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#0A1024] border border-cyan-500/20 space-y-3 text-[14.5px] text-[#CAD4E5]">
          <strong className="text-cyan-300 font-heading block">
            5. Common-Factor Property &amp; Matrix Scaling (<InlineMath math="\boxed{\det(kA) = k^n\det(A)}" />)
          </strong>
          <p className="text-white/85">
            Multiplying <strong>one single row</strong> (or column) of <InlineMath math="A" /> by <InlineMath math="k" /> multiplies the determinant by <InlineMath math="k" />. Conversely, multiplying an entire <InlineMath math="n \times n" /> matrix <InlineMath math="A" /> by <InlineMath math="k" /> multiplies all <InlineMath math="n" /> rows by <InlineMath math="k" />. Extracting one factor of <InlineMath math="k" /> from each of the <InlineMath math="n" /> rows yields:
          </p>
          <BlockMath math="\det(kA) = \underbrace{k \cdot k \cdots k}_{n \text{ times}} \det(A) = k^n \det(A)" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[14px] text-[#CAD4E5]">
          <div className="p-4 rounded-2xl bg-[#0A1024] border border-white/10 space-y-2">
            <strong className="text-cyan-300 font-heading block">6. Row-Wise Linearity</strong>
            <p className="text-xs text-white/80">
              If every entry of a single row (e.g. Row 1) is a sum of two terms <InlineMath math="a_{1j} + b_{1j}" />, the determinant splits into the sum of two determinants holding all other rows fixed.
            </p>
            <p className="text-xs text-rose-300 font-mono">
              Warning: In general, det(A + B) ≠ det(A) + det(B)!
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#0A1024] border border-cyan-500/20 space-y-2">
            <strong className="text-cyan-300 font-heading block">7. Replacement Invariance (With Proof)</strong>
            <BlockMath math="\boxed{R_i \to R_i + kR_j \;(i \neq j) \implies \det(B) = \det(A)}" />
            <p className="text-xs text-white/80">
              <strong>Proof:</strong> By linearity in row <InlineMath math="i" />, <InlineMath math="\det(B) = \det(A) + k\det(A_{\text{repeated row } j}) = \det(A) + k(0) = \det(A)" />. The same holds for column replacement <InlineMath math="C_i \to C_i + kC_j" />.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 02: Triangular, Product & Inverse Laws */}
      <section className="space-y-5">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 02 • Triangular, Product &amp; Inverse Determinant Laws (8–11)
          </h2>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Diagonal Products, Multiplicativity, and Simplification Strategy
        </h3>

        <div className="space-y-4 text-[15px] text-[#CAD4E5] leading-[1.8]">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="p-4 rounded-2xl bg-[#0A1024] border border-white/10 space-y-1.5">
              <strong className="text-cyan-300 font-heading block">8. Triangular &amp; Diagonal</strong>
              <BlockMath math="\det(A) = a_{11}a_{22}\cdots a_{nn}" />
              <p className="text-xs text-white/75">Expanding along the zero-rich first column/row repeatedly leaves only the diagonal product; hence <InlineMath math="\det(I_n) = 1" />.</p>
            </div>
            <div className="p-4 rounded-2xl bg-[#0A1024] border border-white/10 space-y-1.5">
              <strong className="text-cyan-300 font-heading block">9. Product Law</strong>
              <BlockMath math="\det(AB) = \det(A)\det(B)" />
              <p className="text-xs text-white/75">Geometrically, composing linear maps multiplies their volume scale factors (<InlineMath math="\det(AB) = \det(BA)" /> even when <InlineMath math="AB \neq BA" />).</p>
            </div>
            <div className="p-4 rounded-2xl bg-[#0A1024] border border-cyan-500/20 space-y-1.5">
              <strong className="text-cyan-300 font-heading block">10. Inverse Law (Derived)</strong>
              <BlockMath math="\det(A^{-1}) = \frac{1}{\det(A)}" />
              <p className="text-xs text-white/75">
                Since <InlineMath math="AA^{-1} = I" />, applying Property 9 gives <InlineMath math="\det(A)\det(A^{-1}) = \det(I) = 1 \implies \det(A^{-1}) = \frac{1}{\det(A)}" />.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-cyan-950/20 border border-cyan-500/20 text-[13.5px] text-cyan-100">
            <strong className="text-cyan-300 font-heading block mb-1">11. High-Speed Simplification Strategy:</strong>
            (1) Check for identical or proportional rows/cols; (2) Extract common factors from single rows/cols; (3) Use <InlineMath math="R_i \to R_i + kR_j" /> or <InlineMath math="C_i \to C_i + kC_j" /> to create multiple zeros in one row/col (or reduce to triangular form); (4) Expand along the row or column containing the most zeros, tracking any swaps or factors.
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <DeterminantPropertiesExplorer />
      </section>

      <section className="space-y-4">
        <SolvedExampleCard example={MODULE_09_EXAMPLE} />
      </section>

      <section className="p-4 sm:p-6 rounded-2xl bg-rose-500/5 border border-rose-500/20 space-y-3">
        <div className="flex items-center gap-2 text-rose-400 font-heading font-bold text-sm uppercase tracking-wider">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>Common Conceptual Traps</span>
        </div>
        <ul className="space-y-2 text-[13.5px] text-rose-100/85 list-disc pl-5">
          <li>
            <strong>Forgetting the Power <InlineMath math="n" /> in <InlineMath math="\det(kA) = k^n\det(A)" />:</strong> Writing <InlineMath math="\det(2A) = 2\det(A)" /> for a <InlineMath math="3 \times 3" /> matrix is wrong; the true factor is <InlineMath math="2^3 = 8" />.
          </li>
          <li>
            <strong>Assuming <InlineMath math="\det(A + B) = \det(A) + \det(B)" />:</strong> Determinants are linear one row at a time, <em>not</em> over matrix addition as a whole.
          </li>
        </ul>
      </section>

      <ModuleFooter
        moduleIndex={8}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onSelectConcept={onSelectConcept}
        summaryPoints={[
          { title: 'Transpose & Replacement', detail: 'det(A^T) = det(A), and R_i -> R_i + kR_j leaves the determinant invariant.' },
          { title: 'Sign & Factor Rules', detail: 'Swaps negate det; scaling one row multiplies by k; det(kA) = k^n det(A).' },
          { title: 'Product & Inverse', detail: 'det(AB) = det(A)det(B) and det(A^(-1)) = 1 / det(A).' },
          { title: 'Zero Shortcuts', detail: 'Any two identical or proportional rows/columns force det = 0.' },
        ]}
      />
    </div>
  );
}
