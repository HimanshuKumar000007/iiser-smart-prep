import { AlertTriangle, Sparkles } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard, SolvedExampleData } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { MatrixMultiplicationStudio } from './MatrixMultiplicationStudio';

interface Module04DetailedReadProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onSelectConcept: (index: number) => void;
}

const MODULE_04_EXAMPLE: SolvedExampleData = {
  id: 'EX-M04-01',
  title: 'Row-by-Column Multiplication and Demonstrating AB ≠ BA',
  difficulty: 'Medium',
  problem:
    'Let $A = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}$ and $B = \\begin{bmatrix} 2 & 1 \\\\ 0 & 3 \\end{bmatrix}$. Compute $AB$ and $BA$ to verify noncommutativity.',
  concept:
    'Entry $c_{ij}$ of $AB$ is the dot product of Row $i$ of $A$ with Column $j$ of $B$: $c_{ij} = \\sum_{k=1}^n a_{ik}b_{kj}$. Changing the order swaps which matrix supplies rows vs columns.',
  steps: [
    {
      stepNumber: 1,
      explanation: 'Compute each entry of AB by pairing rows of A with columns of B:',
      math: '(AB)_{11} = 1(2)+2(0)=2, \\; (AB)_{12} = 1(1)+2(3)=7, \\; (AB)_{21} = 3(2)+4(0)=6, \\; (AB)_{22} = 3(1)+4(3)=15',
    },
    {
      stepNumber: 2,
      explanation: 'Compute BA by pairing rows of B with columns of A:',
      math: '(BA)_{11} = 2(1)+1(3)=5, \\; (BA)_{12} = 2(2)+1(4)=8, \\; (BA)_{21} = 0(1)+3(3)=9, \\; (BA)_{22} = 0(2)+3(4)=12',
    },
  ],
  finalAnswer:
    'AB = \\begin{bmatrix} 2 & 7 \\\\ 6 & 15 \\end{bmatrix}, \\quad BA = \\begin{bmatrix} 5 & 8 \\\\ 9 & 12 \\end{bmatrix} \\implies AB \\neq BA',
  verification: 'Both products are 2 × 2, yet none of their corresponding entries coincide.',
  trap: 'Never multiply matrices entry-by-entry (a_ij * b_ij)! Multiplication always pairs a full row of the left matrix with a full column of the right matrix.',
};

export function Module04DetailedRead({
  isCompleted,
  onToggleComplete,
  onSelectConcept,
}: Module04DetailedReadProps) {
  return (
    <div className="w-full mx-auto box-border space-y-12 sm:space-y-14 animate-in fade-in duration-300">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3 py-1 rounded-full text-[11px] font-bold font-mono tracking-wider uppercase bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
              Module 04 • High-Priority Algebra
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-medium bg-white/5 text-white/60 border border-white/10">
              Est. Study Time: 28 mins
            </span>
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-heading tracking-tight leading-tight">
              Matrix Multiplication — Row-by-Column Products and Noncommutative Algebra
            </h1>
            <p className="text-[14.5px] sm:text-[15.5px] text-[#A6B4D0] leading-relaxed max-w-3xl">
              Master dimensional compatibility, the row-by-column inner product summation, why <InlineMath math="AB \neq BA" />, formal proof of associativity, zero-divisor behavior, and 2D linear transformations.
            </p>
          </div>
        </div>
      </div>

      {/* SECTION 01: Dimensional Compatibility */}
      <section className="space-y-5">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 01 • Compatibility of Matrix Orders
          </h2>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Matching Inner Dimensions
        </h3>

        <div className="space-y-4 text-[15px] text-[#CAD4E5] leading-[1.8]">
          <p>
            The product <InlineMath math="AB" /> of two matrices <InlineMath math="A" /> and <InlineMath math="B" /> is defined <strong>if and only if the number of columns of <InlineMath math="A" /> equals the number of rows of <InlineMath math="B" /></strong>. Specifically, if <InlineMath math="A" /> has order <InlineMath math="m \times n" /> and <InlineMath math="B" /> has order <InlineMath math="n \times p" />, then the product <InlineMath math="C = AB" /> exists and has order <InlineMath math="m \times p" />:
          </p>

          {/* Visual Dimension Matching Construction */}
          <div className="p-4 sm:p-5 rounded-2xl bg-[#050711] border border-cyan-500/20 flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm font-mono">
            <div className="px-3.5 py-2 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-300">
              A: m × <span className="px-1.5 py-0.5 rounded bg-amber-500/25 text-amber-300 font-bold">n</span>
            </div>
            <span className="text-white/50">×</span>
            <div className="px-3.5 py-2 rounded-xl bg-violet-500/10 border border-violet-500/30 text-violet-300">
              B: <span className="px-1.5 py-0.5 rounded bg-amber-500/25 text-amber-300 font-bold">n</span> × p
            </div>
            <span className="text-white/50">⇒</span>
            <div className="px-3.5 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-bold">
              AB has order m × p
            </div>
          </div>

          <BlockMath math="\boxed{A_{m \times n} B_{n \times p} \implies AB \text{ has order } m \times p}" />
        </div>
      </section>

      {/* SECTION 02: Row-by-Column Definition */}
      <section className="space-y-5">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 02 • Row-by-Column Summation Formula
          </h2>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Computing Each Entry <InlineMath math="c_{ij}" />
        </h3>

        <div className="space-y-4 text-[15px] text-[#CAD4E5] leading-[1.8]">
          <p>
            To compute the entry <InlineMath math="c_{ij}" /> in the <InlineMath math="i" />-th row and <InlineMath math="j" />-th column of <InlineMath math="C = AB" />, perform this five-step sequence:
          </p>
          <ol className="list-decimal pl-6 space-y-1 text-[14px]">
            <li>Select the complete <strong><InlineMath math="i" />-th row</strong> of <InlineMath math="A" />: <InlineMath math="(a_{i1}, a_{i2}, \dots, a_{in})" />.</li>
            <li>Select the complete <strong><InlineMath math="j" />-th column</strong> of <InlineMath math="B" />: <InlineMath math="(b_{1j}, b_{2j}, \dots, b_{nj})^T" />.</li>
            <li>Multiply corresponding entries <InlineMath math="a_{ik}b_{kj}" /> for each <InlineMath math="k = 1, \dots, n" />.</li>
            <li>Sum all <InlineMath math="n" /> products together.</li>
            <li>Place that single scalar total in position <InlineMath math="c_{ij}" />.</li>
          </ol>

          <BlockMath math="\boxed{c_{ij} = \sum_{k=1}^{n} a_{ik} b_{kj} = a_{i1}b_{1j} + a_{i2}b_{2j} + \dots + a_{in}b_{nj}}" />
        </div>
      </section>

      {/* SECTION 03: Noncommutativity & Zero Divisors */}
      <section className="space-y-5">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 03 • Noncommutativity &amp; Zero-Product Behavior
          </h2>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Where Matrix Algebra Breaks Scalar Rules
        </h3>

        <div className="space-y-4 text-[15px] text-[#CAD4E5] leading-[1.8]">
          <div className="p-4 sm:p-5 rounded-2xl bg-[#0A1024] border border-cyan-500/20 space-y-2">
            <strong className="text-cyan-300 font-heading block">1. Noncommutativity (<InlineMath math="AB \neq BA" /> in general)</strong>
            <ul className="list-disc pl-5 text-[13.5px] space-y-1 text-white/80">
              <li><InlineMath math="AB" /> may exist while <InlineMath math="BA" /> is <strong>undefined</strong> (e.g., <InlineMath math="A_{2\times 3}B_{3\times 4}" /> exists, but <InlineMath math="B_{3\times 4}A_{2\times 3}" /> fails because <InlineMath math="4 \neq 2" />).</li>
              <li><InlineMath math="AB" /> and <InlineMath math="BA" /> may both exist with <strong>different orders</strong> (e.g., <InlineMath math="A_{2\times 3}B_{3\times 2}" /> is <InlineMath math="2\times 2" />, while <InlineMath math="BA" /> is <InlineMath math="3\times 3" />).</li>
              <li>Even when both are <InlineMath math="n \times n" />, generally <InlineMath math="AB \neq BA" /> (diagonal matrices are a notable special family that <em>do</em> commute).</li>
            </ul>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-[#0A1024] border border-amber-500/25 space-y-2">
            <strong className="text-amber-300 font-heading block">2. Zero-Product Property Fails (<InlineMath math="AB = O \not\Rightarrow A = O \text{ or } B = O" />)</strong>
            <p className="text-[13.5px] text-white/80">
              The product of two <em>non-zero</em> matrices can be the zero matrix! Counterexample:
            </p>
            <BlockMath math="\begin{bmatrix} 0 & -1 \\ 0 & 2 \end{bmatrix} \begin{bmatrix} 3 & 5 \\ 0 & 0 \end{bmatrix} = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix} = O" />
            <p className="text-xs text-amber-200/80">
              Consequently, matrix cancellation (<InlineMath math="AB = AC \Rightarrow B = C" />) is <strong>invalid</strong> unless <InlineMath math="A" /> is invertible.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 04: Associativity Proof, Distributivity, Identity & Powers */}
      <section className="space-y-5">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 04 • Formal Proof of Associativity &amp; Core Properties
          </h2>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Associative, Distributive, Identity, and Matrix Power Laws
        </h3>

        <div className="space-y-4 text-[15px] text-[#CAD4E5] leading-[1.8]">
          <div className="p-4 sm:p-5 rounded-2xl bg-[#0A1024] border border-cyan-500/20 space-y-2">
            <strong className="text-cyan-300 font-heading block">Proof of Associativity: <InlineMath math="(AB)C = A(BC)" /></strong>
            <p className="text-[13.5px] text-white/85">
              Let <InlineMath math="A = [a_{ik}]_{m\times n}" />, <InlineMath math="B = [b_{kl}]_{n\times p}" />, and <InlineMath math="C = [c_{lj}]_{p\times q}" />. Both <InlineMath math="(AB)C" /> and <InlineMath math="A(BC)" /> have order <InlineMath math="m \times q" />. Inspect the <InlineMath math="(i,j)" />-th entry of each side:
            </p>
            <BlockMath math="\big((AB)C\big)_{ij} = \sum_{l=1}^{p} (AB)_{il} c_{lj} = \sum_{l=1}^{p} \left(\sum_{k=1}^{n} a_{ik} b_{kl}\right) c_{lj} = \sum_{k=1}^{n} \sum_{l=1}^{p} a_{ik} b_{kl} c_{lj}" />
            <BlockMath math="\big(A(BC)\big)_{ij} = \sum_{k=1}^{n} a_{ik} (BC)_{kj} = \sum_{k=1}^{n} a_{ik} \left(\sum_{l=1}^{p} b_{kl} c_{lj}\right) = \sum_{k=1}^{n} \sum_{l=1}^{p} a_{ik} b_{kl} c_{lj}" />
            <p className="text-xs text-cyan-200/85">
              Since finite sums can be reordered, both expressions match at every entry <InlineMath math="(i,j)" />, proving <InlineMath math="\boxed{(AB)C = A(BC)}" />.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm">
            <div className="p-4 rounded-xl bg-[#080D1D] border border-white/10 space-y-1">
              <strong className="text-cyan-300 font-heading block">Distributivity (preserving order!)</strong>
              <p className="text-white/80 font-mono">
                <InlineMath math="A(B + C) = AB + AC" /><br />
                <InlineMath math="(A + B)C = AC + BC" />
              </p>
            </div>
            <div className="p-4 rounded-xl bg-[#080D1D] border border-white/10 space-y-1">
              <strong className="text-cyan-300 font-heading block">Scalar &amp; Identity Compatibility</strong>
              <p className="text-white/80 font-mono">
                <InlineMath math="k(AB) = (kA)B = A(kB)" /><br />
                <InlineMath math="I_m A_{m \times n} = A = A_{m \times n} I_n" />
              </p>
            </div>
          </div>

          <p>
            <strong>Matrix Powers:</strong> For a square matrix <InlineMath math="A" />, positive integer powers are defined recursively via multiplication: <InlineMath math="A^2 = AA" />, <InlineMath math="A^3 = A^2 A" />, and <InlineMath math="A^0 = I" />. Caution: <InlineMath math="A^2" /> is <em>not</em> the entry-wise square <InlineMath math="[a_{ij}^2]" />!
          </p>
        </div>
      </section>

      {/* SECTION 05: Geometrical Interpretation Enrichment */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-amber-300 font-heading">
            Section 05 (Enrichment) • Geometrical 2D Transformations
          </h2>
        </div>
        <div className="p-4 sm:p-5 rounded-2xl bg-[#0A1024] border border-amber-500/20 text-[14px] text-white/80 space-y-2">
          <p>
            A <InlineMath math="2 \times 2" /> matrix <InlineMath math="T" /> acts on a coordinate point <InlineMath math="\vec x = \begin{bmatrix} x \\ y \end{bmatrix}" /> via <InlineMath math="T\vec x" />, geometrically performing <strong>scaling, reflection, rotation, or shearing</strong>.
          </p>
          <p className="text-xs text-amber-200/85">
            When composing two transformations <InlineMath math="T_2(T_1\vec x) = (T_2 T_1)\vec x" />, the <strong>rightmost matrix <InlineMath math="T_1" /> acts first</strong> on <InlineMath math="\vec x" />, followed by <InlineMath math="T_2" />—which visually explains why matrix multiplication is noncommutative (rotating then shearing differs from shearing then rotating)!
          </p>
        </div>
      </section>

      <section className="space-y-4">
        <MatrixMultiplicationStudio />
      </section>

      <section className="space-y-4">
        <SolvedExampleCard example={MODULE_04_EXAMPLE} />
      </section>

      <section className="p-4 sm:p-6 rounded-2xl bg-rose-500/5 border border-rose-500/20 space-y-3">
        <div className="flex items-center gap-2 text-rose-400 font-heading font-bold text-sm uppercase tracking-wider">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>Common Conceptual Traps</span>
        </div>
        <ul className="space-y-2 text-[13.5px] text-rose-100/85 list-disc pl-5">
          <li>
            <strong>Algebraic Identities Assume Commutativity:</strong> <InlineMath math="(A + B)^2 = A^2 + AB + BA + B^2 \neq A^2 + 2AB + B^2" /> unless <InlineMath math="AB = BA" />! Similarly, <InlineMath math="A^2 - B^2 = (A + B)(A - B)" /> holds only when <InlineMath math="A" /> and <InlineMath math="B" /> commute.
          </li>
          <li>
            <strong>Entry-wise Squaring Fallacy:</strong> For a general matrix, <InlineMath math="A^2" /> means <InlineMath math="A \cdot A" />, not <InlineMath math="[a_{ij}^2]" />.
          </li>
        </ul>
      </section>

      <ModuleFooter
        moduleIndex={3}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onSelectConcept={onSelectConcept}
        summaryPoints={[
          { title: 'Compatibility', detail: 'A_(m x n) * B_(n x p) produces an m x p matrix; inner dimensions must match.' },
          { title: 'Noncommutativity', detail: 'AB != BA in general; expand (A + B)^2 as A^2 + AB + BA + B^2.' },
          { title: 'Associative & Distributive', detail: '(AB)C = A(BC) and A(B+C) = AB + AC hold whenever orders match.' },
          { title: 'Zero Divisors', detail: 'AB = O is possible even when neither A nor B is the zero matrix.' },
        ]}
      />
    </div>
  );
}
