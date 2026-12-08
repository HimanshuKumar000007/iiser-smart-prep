import { AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard, SolvedExampleData } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { MatrixOperationsStudio } from './MatrixOperationsStudio';

interface Module03DetailedReadProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onSelectConcept: (index: number) => void;
}

const MODULE_03_EXAMPLE: SolvedExampleData = {
  id: 'EX-M03-01',
  title: 'Evaluating a Combined Scalar-Linear Matrix Expression (2A − 3B)',
  difficulty: 'Easy',
  problem:
    'Given $A = \\begin{bmatrix} 1 & 2 & -3 \\\\ 5 & 0 & 2 \\end{bmatrix}$ and $B = \\begin{bmatrix} 3 & -1 & 2 \\\\ 4 & 2 & 5 \\end{bmatrix}$, compute the matrix $2A - 3B$.',
  concept:
    'Both matrices share order $2 \\times 3$, so scalar multiplication scales every entry individually and subtraction operates entry-wise: $(2A - 3B)_{ij} = 2a_{ij} - 3b_{ij}$.',
  steps: [
    {
      stepNumber: 1,
      explanation: 'Multiply every entry of A by 2 and every entry of B by 3:',
      math: '2A = \\begin{bmatrix} 2 & 4 & -6 \\\\ 10 & 0 & 4 \\end{bmatrix}, \\quad 3B = \\begin{bmatrix} 9 & -3 & 6 \\\\ 12 & 6 & 15 \\end{bmatrix}',
    },
    {
      stepNumber: 2,
      explanation: 'Subtract corresponding entries (2a_ij - 3b_ij):',
      math: '2A - 3B = \\begin{bmatrix} 2-9 & 4-(-3) & -6-6 \\\\ 10-12 & 0-6 & 4-15 \\end{bmatrix}',
    },
  ],
  finalAnswer: '2A - 3B = \\begin{bmatrix} -7 & 7 & -12 \\\\ -2 & -6 & -11 \\end{bmatrix}',
  verification: 'Check (1, 2) entry: 2(2) - 3(-1) = 4 + 3 = 7. All six positions have order 2 × 3.',
  trap: 'Watch double negatives when subtracting negative scaled entries: 4 - (-3) = +7.',
};

export function Module03DetailedRead({
  isCompleted,
  onToggleComplete,
  onSelectConcept,
}: Module03DetailedReadProps) {
  return (
    <div className="w-full mx-auto box-border space-y-12 sm:space-y-14 animate-in fade-in duration-300">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3 py-1 rounded-full text-[11px] font-bold font-mono tracking-wider uppercase bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
              Module 03 • Basic Matrix Algebra
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-medium bg-white/5 text-white/60 border border-white/10">
              Est. Study Time: 18 mins
            </span>
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-heading tracking-tight leading-tight">
              Basic Matrix Algebra — Combining and Scaling Matrices
            </h1>
            <p className="text-[14.5px] sm:text-[15.5px] text-[#A6B4D0] leading-relaxed max-w-3xl">
              Master entry-wise matrix addition, subtraction, negative matrices, scalar scaling, and formal proofs of their algebraic laws.
            </p>
          </div>
        </div>
      </div>

      {/* SECTION 01: Addition, Subtraction, Negative & Scalar Multiplication */}
      <section className="space-y-5">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 01 • Core Definitions
          </h2>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Same-Order Compatibility and Entry-Wise Operations
        </h3>

        <div className="space-y-4 text-[15px] text-[#CAD4E5] leading-[1.8]">
          <p>
            Matrix addition and subtraction are defined <strong>exclusively when both matrices have the exact same order</strong> <InlineMath math="m \times n" />. Let <InlineMath math="A = [a_{ij}]_{m \times n}" /> and <InlineMath math="B = [b_{ij}]_{m \times n}" />:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <BlockMath math="\boxed{A + B = [a_{ij} + b_{ij}]_{m \times n}}" />
            <BlockMath math="\boxed{A - B = [a_{ij} - b_{ij}]_{m \times n}}" />
          </div>

          <p>
            <strong>Scalar Multiplication &amp; Negative Matrix:</strong> Multiplying a matrix <InlineMath math="A = [a_{ij}]" /> by a scalar <InlineMath math="k" /> scales <em>every single entry</em> of <InlineMath math="A" /> by <InlineMath math="k" /> (unlike determinants, where a scalar scales only one row or column!):
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <BlockMath math="\boxed{kA = [ka_{ij}]_{m \times n}}" />
            <BlockMath math="\boxed{-A = (-1)A = [-a_{ij}]_{m \times n}}" />
          </div>

          <p>
            Subtraction naturally connects to adding the negative matrix: <InlineMath math="A - B = A + (-B)" />, and <InlineMath math="A + (-A) = O" /> (the zero matrix of order <InlineMath math="m \times n" />).
          </p>
        </div>
      </section>

      {/* SECTION 02: Proofs of Addition & Scalar Properties */}
      <section className="space-y-5">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 02 • Algebraic Properties &amp; Entry-Wise Proofs
          </h2>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Why Matrix Addition Mirrors Real Number Arithmetic
        </h3>

        <div className="space-y-4 text-[15px] text-[#CAD4E5] leading-[1.8]">
          <p>
            Because matrix addition operates independently at each coordinate <InlineMath math="(i, j)" />, every additive property of real numbers lifts directly to matrices of a fixed order <InlineMath math="m \times n" />:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="p-4 rounded-2xl bg-[#0A1024] border border-white/10 space-y-2">
              <strong className="text-cyan-300 font-heading block">1. Commutativity: <InlineMath math="A + B = B + A" /></strong>
              <p className="text-xs text-white/75 leading-relaxed">
                <strong>Proof:</strong> The <InlineMath math="(i,j)" />-th entry of <InlineMath math="A + B" /> is <InlineMath math="a_{ij} + b_{ij}" />. Since real addition is commutative, <InlineMath math="a_{ij} + b_{ij} = b_{ij} + a_{ij}" />, which is the <InlineMath math="(i,j)" />-th entry of <InlineMath math="B + A" />.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-[#0A1024] border border-white/10 space-y-2">
              <strong className="text-cyan-300 font-heading block">2. Associativity: <InlineMath math="(A + B) + C = A + (B + C)" /></strong>
              <p className="text-xs text-white/75 leading-relaxed">
                <strong>Proof:</strong> At position <InlineMath math="(i,j)" />, <InlineMath math="(a_{ij} + b_{ij}) + c_{ij} = a_{ij} + (b_{ij} + c_{ij})" /> by associativity of real numbers.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-[#0A1024] border border-white/10 space-y-2">
              <strong className="text-cyan-300 font-heading block">3. Additive Identity: <InlineMath math="A + O = O + A = A" /></strong>
              <p className="text-xs text-white/75 leading-relaxed">
                <strong>Proof:</strong> Adding <InlineMath math="0" /> to each entry leaves <InlineMath math="a_{ij} + 0 = a_{ij}" /> unchanged.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-[#0A1024] border border-white/10 space-y-2">
              <strong className="text-cyan-300 font-heading block">4. Additive Inverse: <InlineMath math="A + (-A) = O" /></strong>
              <p className="text-xs text-white/75 leading-relaxed">
                <strong>Proof:</strong> At each <InlineMath math="(i,j)" />, <InlineMath math="a_{ij} + (-a_{ij}) = 0" />, producing the zero matrix <InlineMath math="O_{m \times n}" />.
              </p>
            </div>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-cyan-950/20 border border-cyan-500/20 space-y-2">
            <strong className="text-cyan-300 font-heading block">Scalar Multiplication Laws (same order required for <InlineMath math="A, B" />):</strong>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs font-mono text-center pt-1">
              <div className="p-2.5 rounded-lg bg-[#050711] border border-white/10"><InlineMath math="k(A + B) = kA + kB" /></div>
              <div className="p-2.5 rounded-lg bg-[#050711] border border-white/10"><InlineMath math="(k + l)A = kA + lA" /></div>
              <div className="p-2.5 rounded-lg bg-[#050711] border border-white/10"><InlineMath math="k(lA) = (kl)A" /></div>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs font-mono text-center">
              <div className="p-2 rounded-lg bg-[#050711] border border-white/10"><InlineMath math="1A = A" /></div>
              <div className="p-2 rounded-lg bg-[#050711] border border-white/10"><InlineMath math="0A = O" /></div>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <MatrixOperationsStudio />
      </section>

      <section className="space-y-4">
        <SolvedExampleCard example={MODULE_03_EXAMPLE} />
      </section>

      <section className="p-4 sm:p-6 rounded-2xl bg-rose-500/5 border border-rose-500/20 space-y-3">
        <div className="flex items-center gap-2 text-rose-400 font-heading font-bold text-sm uppercase tracking-wider">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>Common Conceptual Traps</span>
        </div>
        <ul className="space-y-2 text-[13.5px] text-rose-100/85 list-disc pl-5">
          <li>
            <strong>Adding Incompatible Orders:</strong> Attempting to add a <InlineMath math="2 \times 3" /> matrix and a <InlineMath math="3 \times 2" /> matrix is strictly undefined.
          </li>
          <li>
            <strong>Matrix vs Determinant Scalar Multiplication:</strong> In a matrix, <InlineMath math="kA" /> multiplies <em>every</em> entry by <InlineMath math="k" />. Never confuse this with determinants, where factoring out <InlineMath math="k" /> from an <InlineMath math="n \times n" /> matrix yields <InlineMath math="k^n\det(A)" />.
          </li>
        </ul>
      </section>

      <ModuleFooter
        moduleIndex={2}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onSelectConcept={onSelectConcept}
        summaryPoints={[
          { title: 'Order Compatibility', detail: 'Addition and subtraction require identical dimensions (m x n).' },
          { title: 'Scalar Scaling', detail: 'kA multiplies all m*n entries of A by k.' },
          { title: 'Additive Group Laws', detail: 'Matrix addition is commutative, associative, with identity O and inverse -A.' },
          { title: 'Distributivity', detail: 'k(A + B) = kA + kB and (k + l)A = kA + lA.' },
        ]}
      />
    </div>
  );
}
