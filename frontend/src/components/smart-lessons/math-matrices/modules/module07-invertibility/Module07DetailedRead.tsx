import { AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard, SolvedExampleData } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { InvertibilityExplorer } from './InvertibilityExplorer';

interface Module07DetailedReadProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onSelectConcept: (index: number) => void;
}

const MODULE_07_EXAMPLE: SolvedExampleData = {
  id: 'EX-M07-01',
  title: 'Finding the Inverse of a 2 × 2 Matrix via Elementary Row Operations',
  difficulty: 'Medium',
  problem:
    'Using elementary row transformations, find the inverse of $A = \\begin{bmatrix} 1 & 2 \\\\ 2 & -1 \\end{bmatrix}$ if it exists.',
  concept:
    'Set up $A = IA$, i.e. $[A \\mid I]$, and apply identical elementary row operations to both sides until the left block transforms into $I$; the right block becomes $A^{-1}$.',
  steps: [
    {
      stepNumber: 1,
      explanation: 'Write the augmented setup [A | I]:',
      math: '\\left[\\begin{array}{cc|cc} 1 & 2 & 1 & 0 \\\\ 2 & -1 & 0 & 1 \\end{array}\\right]',
    },
    {
      stepNumber: 2,
      explanation: 'Eliminate the (2,1) entry via R_2 -> R_2 - 2R_1:',
      math: '\\left[\\begin{array}{cc|cc} 1 & 2 & 1 & 0 \\\\ 0 & -5 & -2 & 1 \\end{array}\\right]',
    },
    {
      stepNumber: 3,
      explanation: 'Scale row 2 to create a unit pivot via R_2 -> (-1/5)R_2:',
      math: '\\left[\\begin{array}{cc|cc} 1 & 2 & 1 & 0 \\\\ 0 & 1 & 2/5 & -1/5 \\end{array}\\right]',
    },
    {
      stepNumber: 4,
      explanation: 'Eliminate the (1,2) entry via R_1 -> R_1 - 2R_2:',
      math: '\\left[\\begin{array}{cc|cc} 1 & 0 & 1/5 & 2/5 \\\\ 0 & 1 & 2/5 & -1/5 \\end{array}\\right]',
    },
  ],
  finalAnswer: 'A^{-1} = \\frac{1}{5} \\begin{bmatrix} 1 & 2 \\\\ 2 & -1 \\end{bmatrix}',
  verification: 'Check A * A^{-1} = (1/5)[[1+4, 2-2], [2-2, 4+1]] = (1/5)[[5, 0], [0, 5]] = I_2.',
  trap: 'Never mix row operations and column operations in the same inverse calculation! Pick row-only ([A | I]) or column-only.',
};

export function Module07DetailedRead({
  isCompleted,
  onToggleComplete,
  onSelectConcept,
}: Module07DetailedReadProps) {
  return (
    <div className="w-full mx-auto box-border space-y-12 sm:space-y-14 animate-in fade-in duration-300">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3 py-1 rounded-full text-[11px] font-bold font-mono tracking-wider uppercase bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
              Module 07 • Invertibility &amp; Uniqueness
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-medium bg-white/5 text-white/60 border border-white/10">
              Est. Study Time: 24 mins
            </span>
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-heading tracking-tight leading-tight">
              Invertible Matrices — Definition, Mathematical Properties and Uniqueness
            </h1>
            <p className="text-[14.5px] sm:text-[15.5px] text-[#A6B4D0] leading-relaxed max-w-3xl">
              Master invertibility <InlineMath math="AB = BA = I" />, the mandatory syllabus proof that matrix inverses are unique, the reversal law <InlineMath math="(AB)^{-1} = B^{-1}A^{-1}" />, and inverse computation by row or column transformations.
            </p>
          </div>
        </div>
      </div>

      {/* SECTION 01: Definition */}
      <section className="space-y-5">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 01 • Invertible vs Singular Matrices
          </h2>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          What Does <InlineMath math="A^{-1}" /> Mean?
        </h3>
        <div className="space-y-4 text-[15px] text-[#CAD4E5] leading-[1.8]">
          <p>
            A square matrix <InlineMath math="A" /> of order <InlineMath math="n" /> is called <strong>invertible</strong> (or <strong>nonsingular</strong>) if there exists a square matrix <InlineMath math="B" /> of the same order <InlineMath math="n" /> such that:
          </p>
          <BlockMath math="\boxed{AB = BA = I_n}" />
          <p>
            In that case, <InlineMath math="B" /> is called the <strong>inverse</strong> of <InlineMath math="A" /> and denoted <InlineMath math="A^{-1}" />. Square matrices that do <em>not</em> possess an inverse are called <strong>singular</strong> (noninvertible); rectangular matrices never possess a two-sided inverse.
          </p>
        </div>
      </section>

      {/* SECTION 02: Mandatory Proof of Uniqueness */}
      <section className="space-y-5">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 02 • Mandatory Syllabus Theorem
          </h2>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Theorem &amp; Proof: Uniqueness of the Inverse
        </h3>
        <div className="p-4 sm:p-6 rounded-2xl bg-[#0A1024] border border-cyan-500/25 space-y-3 text-[14.5px] text-[#CAD4E5]">
          <p className="text-white font-semibold">
            Theorem: If the inverse of a square matrix <InlineMath math="A" /> exists, it is unique.
          </p>
          <p>
            <strong>Proof:</strong> Suppose <InlineMath math="B" /> and <InlineMath math="C" /> are both inverses of <InlineMath math="A" />. By definition of matrix inverse:
          </p>
          <BlockMath math="AB = BA = I \qquad \text{and} \qquad AC = CA = I" />
          <p>Starting from <InlineMath math="B" /> and using the multiplicative identity and associativity:</p>
          <BlockMath math="B = BI = B(AC) = (BA)C = IC = C" />
          <BlockMath math="\boxed{B = C}" />
          <p className="text-xs text-cyan-200/85">
            Hence any two inverses of <InlineMath math="A" /> must be the exact same matrix. Therefore, an invertible matrix has one and only one inverse.
          </p>
        </div>
      </section>

      {/* SECTION 03: Inverse Properties & Reversal Law */}
      <section className="space-y-5">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 03 • Algebraic Properties of Inverse Matrices
          </h2>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Derivation of <InlineMath math="(AB)^{-1} = B^{-1}A^{-1}" /> and Key Laws
        </h3>
        <div className="space-y-4 text-[15px] text-[#CAD4E5] leading-[1.8]">
          <div className="p-4 sm:p-5 rounded-2xl bg-[#0A1024] border border-cyan-500/20 space-y-2 text-[14px]">
            <strong className="text-cyan-300 font-heading block">Proof of Reversal Law: <InlineMath math="\boxed{(AB)^{-1} = B^{-1}A^{-1}}" /></strong>
            <p className="text-white/85">
              Let <InlineMath math="A" /> and <InlineMath math="B" /> be invertible matrices of order <InlineMath math="n" />. Multiply <InlineMath math="(AB)" /> by <InlineMath math="(B^{-1}A^{-1})" />:
            </p>
            <BlockMath math="(AB)(B^{-1}A^{-1}) = A(BB^{-1})A^{-1} = AIA^{-1} = AA^{-1} = I" />
            <BlockMath math="(B^{-1}A^{-1})(AB) = B^{-1}(A^{-1}A)B = B^{-1}IB = B^{-1}B = I" />
            <p className="text-xs text-cyan-200/80">
              By uniqueness of the inverse, <InlineMath math="(AB)^{-1} = B^{-1}A^{-1}" />. (Notice the socks-and-shoes order reversal!)
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono text-center">
            <div className="p-3.5 rounded-xl bg-[#080D1D] border border-white/10">
              <strong className="text-cyan-300 block mb-1">Double Inverse</strong>
              <InlineMath math="(A^{-1})^{-1} = A" />
            </div>
            <div className="p-3.5 rounded-xl bg-[#080D1D] border border-white/10">
              <strong className="text-cyan-300 block mb-1">Transpose-Inverse</strong>
              <InlineMath math="(A^T)^{-1} = (A^{-1})^T" />
            </div>
            <div className="p-3.5 rounded-xl bg-[#080D1D] border border-white/10">
              <strong className="text-cyan-300 block mb-1">Nonzero Scalar (<InlineMath math="k \neq 0" />)</strong>
              <InlineMath math="(kA)^{-1} = \frac{1}{k}A^{-1}" />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 04: Elementary Row vs Column Inverse */}
      <section className="space-y-5">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 04 • Inverse via Elementary Transformations
          </h2>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Row Method <InlineMath math="[A \mid I]" /> vs Column Method
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[14px] text-[#CAD4E5]">
          <div className="p-4 rounded-2xl bg-[#0A1024] border border-cyan-500/20 space-y-2">
            <strong className="text-cyan-300 font-heading block">Elementary Row Method (<InlineMath math="A = IA" />)</strong>
            <p className="text-xs text-white/75">
              Apply row ops (left multiplication by <InlineMath math="E_k \cdots E_1" />) simultaneously to <InlineMath math="A" /> and <InlineMath math="I" /> in <InlineMath math="[A \mid I]" />:
            </p>
            <BlockMath math="\boxed{[A \mid I] \xrightarrow{\text{row ops}} [I \mid B] \implies B = A^{-1}}" />
          </div>
          <div className="p-4 rounded-2xl bg-[#0A1024] border border-violet-500/20 space-y-2">
            <strong className="text-violet-300 font-heading block">Elementary Column Method (<InlineMath math="A = AI" />)</strong>
            <p className="text-xs text-white/75">
              Apply column ops (right multiplication by <InlineMath math="E_1 \cdots E_k" />) simultaneously to the stacked blocks:
            </p>
            <BlockMath math="\begin{bmatrix} A \\ \hline I \end{bmatrix} \xrightarrow{\text{col ops}} \begin{bmatrix} I \\ \hline A^{-1} \end{bmatrix}" />
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <InvertibilityExplorer />
      </section>

      <section className="space-y-4">
        <SolvedExampleCard example={MODULE_07_EXAMPLE} />
      </section>

      <section className="p-4 sm:p-6 rounded-2xl bg-rose-500/5 border border-rose-500/20 space-y-3">
        <div className="flex items-center gap-2 text-rose-400 font-heading font-bold text-sm uppercase tracking-wider">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>Common Conceptual Traps</span>
        </div>
        <ul className="space-y-2 text-[13.5px] text-rose-100/85 list-disc pl-5">
          <li>
            <strong>Entry-wise Reciprocal Fallacy:</strong> <InlineMath math="A^{-1} \neq [1/a_{ij}]" />!
          </li>
          <li>
            <strong>Mixing Row &amp; Column Operations:</strong> Never switch from row operations to column operations mid-way while reducing <InlineMath math="[A \mid I]" />. Doing so destroys the algebraic equation <InlineMath math="A = IA" />.
          </li>
        </ul>
      </section>

      <ModuleFooter
        moduleIndex={6}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onSelectConcept={onSelectConcept}
        summaryPoints={[
          { title: 'Inverse Definition', detail: 'AB = BA = I_n defines B = A^(-1) uniquely when it exists.' },
          { title: 'Uniqueness Proof', detail: 'B = BI = B(AC) = (BA)C = IC = C proves every inverse is unique.' },
          { title: 'Product Inverse Law', detail: '(AB)^(-1) = B^(-1) A^(-1) reverses multiplication order.' },
          { title: 'Consistent Reduction', detail: 'Use strictly row ops on [A | I] or strictly column ops on stacked [A; I].' },
        ]}
      />
    </div>
  );
}
