import { AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard, SolvedExampleData } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { TransposeSymmetryExplorer } from './TransposeSymmetryExplorer';

interface Module05DetailedReadProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onSelectConcept: (index: number) => void;
}

const MODULE_05_EXAMPLE: SolvedExampleData = {
  id: 'EX-M05-01',
  title: 'Expressing a Square Matrix as the Sum of Symmetric and Skew-Symmetric Parts',
  difficulty: 'Medium',
  problem:
    'Express $A = \\begin{bmatrix} 3 & 5 \\\\ 1 & -1 \\end{bmatrix}$ as the sum of a symmetric matrix $S$ and a skew-symmetric matrix $K$.',
  concept:
    'Every real square matrix uniquely decomposes as $A = S + K$, where $S = \\frac{1}{2}(A + A^T)$ is symmetric and $K = \\frac{1}{2}(A - A^T)$ is skew-symmetric.',
  steps: [
    {
      stepNumber: 1,
      explanation: 'Compute the transpose A^T by interchanging rows and columns:',
      math: 'A^T = \\begin{bmatrix} 3 & 1 \\\\ 5 & -1 \\end{bmatrix}',
    },
    {
      stepNumber: 2,
      explanation: 'Compute the symmetric part S = (1/2)(A + A^T):',
      math: 'S = \\frac{1}{2}\\begin{bmatrix} 3+3 & 5+1 \\\\ 1+5 & -1+(-1) \\end{bmatrix} = \\begin{bmatrix} 3 & 3 \\\\ 3 & -1 \\end{bmatrix}',
    },
    {
      stepNumber: 3,
      explanation: 'Compute the skew-symmetric part K = (1/2)(A - A^T):',
      math: 'K = \\frac{1}{2}\\begin{bmatrix} 3-3 & 5-1 \\\\ 1-5 & -1-(-1) \\end{bmatrix} = \\begin{bmatrix} 0 & 2 \\\\ -2 & 0 \\end{bmatrix}',
    },
  ],
  finalAnswer:
    'A = \\begin{bmatrix} 3 & 3 \\\\ 3 & -1 \\end{bmatrix} + \\begin{bmatrix} 0 & 2 \\\\ -2 & 0 \\end{bmatrix}',
  verification: 'S^T = S, K^T = -K (notice K has zeros on the diagonal), and S + K = A.',
  trap: 'Do not forget the factor 1/2! A + A^T alone is symmetric, and A - A^T alone is skew-symmetric, but their sum equals 2A, not A.',
};

export function Module05DetailedRead({
  isCompleted,
  onToggleComplete,
  onSelectConcept,
}: Module05DetailedReadProps) {
  return (
    <div className="w-full mx-auto box-border space-y-12 sm:space-y-14 animate-in fade-in duration-300">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3 py-1 rounded-full text-[11px] font-bold font-mono tracking-wider uppercase bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
              Module 05 • Transpose &amp; Symmetry
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-medium bg-white/5 text-white/60 border border-white/10">
              Est. Study Time: 22 mins
            </span>
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-heading tracking-tight leading-tight">
              Transpose — Interchanging Rows and Columns
            </h1>
            <p className="text-[14.5px] sm:text-[15.5px] text-[#A6B4D0] leading-relaxed max-w-3xl">
              Master the transpose operator <InlineMath math="A^T" />, its entry-wise reversal law <InlineMath math="(AB)^T = B^T A^T" />, and the unique decomposition of every square matrix into symmetric and skew-symmetric parts.
            </p>
          </div>
        </div>
      </div>

      {/* SECTION 01: Definition & Order */}
      <section className="space-y-5">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 01 • Definition &amp; Order Transformation
          </h2>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Flipping Rows into Columns
        </h3>
        <div className="space-y-4 text-[15px] text-[#CAD4E5] leading-[1.8]">
          <p>
            Given an <InlineMath math="m \times n" /> matrix <InlineMath math="A = [a_{ij}]_{m \times n}" />, the <strong>transpose</strong> of <InlineMath math="A" />, denoted <InlineMath math="A^T" /> (or <InlineMath math="A'" />), is the <InlineMath math="n \times m" /> matrix formed by turning every row of <InlineMath math="A" /> into the corresponding column:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <BlockMath math="\boxed{(A^T)_{ij} = a_{ji}}" />
            <BlockMath math="\boxed{\text{If } A \text{ is } m \times n, \text{ then } A^T \text{ is } n \times m}" />
          </div>
        </div>
      </section>

      {/* SECTION 02: Properties & Reversal Law Proof */}
      <section className="space-y-5">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 02 • Fundamental Transpose Laws &amp; Reversal Proof
          </h2>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Why <InlineMath math="(AB)^T = B^T A^T" /> Reverses Multiplication Order
        </h3>

        <div className="space-y-4 text-[15px] text-[#CAD4E5] leading-[1.8]">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono text-center">
            <div className="p-3.5 rounded-xl bg-[#0A1024] border border-white/10">
              <strong className="text-cyan-300 block mb-1">Involution</strong>
              <InlineMath math="(A^T)^T = A" />
            </div>
            <div className="p-3.5 rounded-xl bg-[#0A1024] border border-white/10">
              <strong className="text-cyan-300 block mb-1">Additivity</strong>
              <InlineMath math="(A + B)^T = A^T + B^T" />
            </div>
            <div className="p-3.5 rounded-xl bg-[#0A1024] border border-white/10">
              <strong className="text-cyan-300 block mb-1">Scalar Law</strong>
              <InlineMath math="(kA)^T = kA^T" />
            </div>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-[#0A1024] border border-cyan-500/20 space-y-3">
            <strong className="text-cyan-300 font-heading block">
              Complete Entry-Wise Proof of <InlineMath math="\boxed{(AB)^T = B^T A^T}" />
            </strong>
            <p className="text-[14px] text-white/85">
              Let <InlineMath math="A" /> be <InlineMath math="m \times n" /> and <InlineMath math="B" /> be <InlineMath math="n \times p" />. Then <InlineMath math="AB" /> has order <InlineMath math="m \times p" />, so <InlineMath math="(AB)^T" /> has order <InlineMath math="p \times m" />. On the right-hand side, <InlineMath math="B^T" /> is <InlineMath math="p \times n" /> and <InlineMath math="A^T" /> is <InlineMath math="n \times m" />, so <InlineMath math="B^T A^T" /> is defined and also has order <InlineMath math="p \times m" /> (whereas <InlineMath math="A^T B^T" /> is generally not even compatible!).
            </p>
            <p className="text-[14px] text-white/85">
              Now compare the <InlineMath math="(i, j)" />-th entry on both sides (<InlineMath math="1 \le i \le p,\; 1 \le j \le m" />):
            </p>
            <BlockMath math="\big((AB)^T\big)_{ij} = (AB)_{ji} = \sum_{k=1}^{n} a_{jk} b_{ki}" />
            <BlockMath math="\big(B^T A^T\big)_{ij} = \sum_{k=1}^{n} (B^T)_{ik} (A^T)_{kj} = \sum_{k=1}^{n} b_{ki} a_{jk} = \sum_{k=1}^{n} a_{jk} b_{ki}" />
            <p className="text-xs text-cyan-200/85">
              Both sides have identical dimensions and identical entries everywhere, establishing <InlineMath math="(AB)^T = B^T A^T" />.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 03: Symmetric, Skew-Symmetric & Unique Decomposition Theorem */}
      <section className="space-y-5">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 03 • Decomposition Theorem &amp; Uniqueness Proof
          </h2>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Every Square Matrix Splits Uniquely into Symmetric + Skew-Symmetric
        </h3>

        <div className="space-y-4 text-[15px] text-[#CAD4E5] leading-[1.8]">
          <p>
            <strong>Theorem:</strong> Every real square matrix <InlineMath math="A" /> can be expressed <em>uniquely</em> as the sum of a symmetric matrix <InlineMath math="S" /> and a skew-symmetric matrix <InlineMath math="K" />:
          </p>
          <BlockMath math="\boxed{A = \underbrace{\frac{A + A^T}{2}}_{S} + \underbrace{\frac{A - A^T}{2}}_{K}}" />

          <div className="p-4 sm:p-5 rounded-2xl bg-[#0A1024] border border-cyan-500/20 space-y-2 text-[14px]">
            <strong className="text-cyan-300 font-heading block">Existence &amp; Uniqueness Proof:</strong>
            <p className="text-white/85">
              <strong>1. Existence &amp; Verification:</strong> Clearly <InlineMath math="S + K = A" />. Taking transposes:
            </p>
            <BlockMath math="S^T = \left(\frac{A + A^T}{2}\right)^T = \frac{A^T + (A^T)^T}{2} = \frac{A^T + A}{2} = S \quad (\text{Symmetric})" />
            <BlockMath math="K^T = \left(\frac{A - A^T}{2}\right)^T = \frac{A^T - A}{2} = -\left(\frac{A - A^T}{2}\right) = -K \quad (\text{Skew-Symmetric})" />
            <p className="text-white/85">
              <strong>2. Uniqueness:</strong> Suppose <InlineMath math="A = S_1 + K_1" /> for any symmetric <InlineMath math="S_1" /> (<InlineMath math="S_1^T = S_1" />) and skew-symmetric <InlineMath math="K_1" /> (<InlineMath math="K_1^T = -K_1" />). Taking the transpose gives <InlineMath math="A^T = S_1^T + K_1^T = S_1 - K_1" />. Adding and subtracting <InlineMath math="A" /> and <InlineMath math="A^T" /> forces <InlineMath math="S_1 = \frac{A+A^T}{2} = S" /> and <InlineMath math="K_1 = \frac{A-A^T}{2} = K" />.
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <TransposeSymmetryExplorer />
      </section>

      <section className="space-y-4">
        <SolvedExampleCard example={MODULE_05_EXAMPLE} />
      </section>

      <section className="p-4 sm:p-6 rounded-2xl bg-rose-500/5 border border-rose-500/20 space-y-3">
        <div className="flex items-center gap-2 text-rose-400 font-heading font-bold text-sm uppercase tracking-wider">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>Common Conceptual Traps</span>
        </div>
        <ul className="space-y-2 text-[13.5px] text-rose-100/85 list-disc pl-5">
          <li>
            <strong>Forgetting the Order Reversal:</strong> <InlineMath math="(AB)^T" /> equals <InlineMath math="B^T A^T" />, NOT <InlineMath math="A^T B^T" />. Extending to three matrices: <InlineMath math="(ABC)^T = C^T B^T A^T" />.
          </li>
          <li>
            <strong>Product of Symmetric Matrices:</strong> If <InlineMath math="A" /> and <InlineMath math="B" /> are symmetric, <InlineMath math="(AB)^T = B^T A^T = BA" />. Hence <InlineMath math="AB" /> is symmetric <em>if and only if</em> <InlineMath math="AB = BA" />!
          </li>
        </ul>
      </section>

      <ModuleFooter
        moduleIndex={4}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onSelectConcept={onSelectConcept}
        summaryPoints={[
          { title: 'Transpose Operator', detail: '(A^T)_ij = a_ji flips m x n order to n x m.' },
          { title: 'Reversal Law', detail: '(AB)^T = B^T A^T reverses multiplication order.' },
          { title: 'Unique Split Theorem', detail: 'A = 1/2(A + A^T) + 1/2(A - A^T) uniquely decomposes any square matrix.' },
          { title: 'Commutativity Link', detail: 'For symmetric A, B: AB is symmetric iff A and B commute.' },
        ]}
      />
    </div>
  );
}
