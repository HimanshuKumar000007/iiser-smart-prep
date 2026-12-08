import { AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard, SolvedExampleData } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { AdjointInverseStudio } from './AdjointInverseStudio';

interface Module11DetailedReadProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onSelectConcept: (index: number) => void;
}

const MODULE_11_EXAMPLE: SolvedExampleData = {
  id: 'EX-M11-01',
  title: 'Computing the Inverse of a 3 × 3 Matrix via the Adjoint Method',
  difficulty: 'Medium',
  problem:
    'Find the inverse of $A = \\begin{bmatrix} 1 & 2 & 3 \\\\ 0 & 1 & 4 \\\\ 5 & 6 & 0 \\end{bmatrix}$ using the adjoint formula $A^{-1} = \\frac{\\operatorname{adj}(A)}{\\det(A)}$.',
  concept:
    'First check $\\det(A) \\neq 0$, then compute all 9 signed cofactors $C_{ij}$, transpose the cofactor matrix to obtain $\\operatorname{adj}(A) = C^T$, and divide by $\\det(A)$.',
  steps: [
    {
      stepNumber: 1,
      explanation: 'Verify invertibility by evaluating det(A) along Row 1:',
      math: '\\det(A) = 1(0 - 24) - 2(0 - 20) + 3(0 - 5) = -24 + 40 - 15 = 1 \\neq 0',
    },
    {
      stepNumber: 2,
      explanation: 'Compute all 9 signed cofactors C_ij = (-1)^(i+j) M_ij:',
      math: 'C = \\begin{bmatrix} +(0-24) & -(0-20) & +(0-5) \\\\ -(0-18) & +(0-15) & -(6-10) \\\\ +(8-3) & -(4-0) & +(1-0) \\end{bmatrix} = \\begin{bmatrix} -24 & 20 & -5 \\\\ 18 & -15 & 4 \\\\ 5 & -4 & 1 \\end{bmatrix}',
    },
    {
      stepNumber: 3,
      explanation: 'Transpose the cofactor matrix C to obtain adj(A) = C^T:',
      math: '\\operatorname{adj}(A) = C^T = \\begin{bmatrix} -24 & 18 & 5 \\\\ 20 & -15 & -4 \\\\ -5 & 4 & 1 \\end{bmatrix}',
    },
    {
      stepNumber: 4,
      explanation: 'Divide adj(A) by det(A) = 1:',
      math: 'A^{-1} = \\frac{1}{1}\\operatorname{adj}(A) = \\begin{bmatrix} -24 & 18 & 5 \\\\ 20 & -15 & -4 \\\\ -5 & 4 & 1 \\end{bmatrix}',
    },
  ],
  finalAnswer: 'A^{-1} = \\begin{bmatrix} -24 & 18 & 5 \\\\ 20 & -15 & -4 \\\\ -5 & 4 & 1 \\end{bmatrix}',
  verification: 'First row of A * A^{-1}: [1(-24)+2(20)+3(-5), 1(18)+2(-15)+3(4), 1(5)+2(-4)+3(1)] = [1, 0, 0]. Matches I_3.',
  trap: 'Do not forget to transpose C! Writing A^{-1} = C / det(A) instead of C^T / det(A) is a classic error.',
};

export function Module11DetailedRead({
  isCompleted,
  onToggleComplete,
  onSelectConcept,
}: Module11DetailedReadProps) {
  return (
    <div className="w-full mx-auto box-border space-y-12 sm:space-y-14 animate-in fade-in duration-300">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3 py-1 rounded-full text-[11px] font-bold font-mono tracking-wider uppercase bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
              Module 11 • Adjoint &amp; Inverse
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-medium bg-white/5 text-white/60 border border-white/10">
              Est. Study Time: 26 mins
            </span>
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-heading tracking-tight leading-tight">
              Adjoint and Inverse — Cofactor Construction and Fundamental Matrix Identities
            </h1>
            <p className="text-[14.5px] sm:text-[15.5px] text-[#A6B4D0] leading-relaxed max-w-3xl">
              Define the classical adjoint <InlineMath math="\operatorname{adj}(A) = C^T" />, prove the fundamental identity <InlineMath math="A\operatorname{adj}(A) = \det(A)I" />, derive <InlineMath math="A^{-1} = \frac{\operatorname{adj}(A)}{\det(A)}" />, and establish the criterion <InlineMath math="\det(A) \neq 0" />.
            </p>
          </div>
        </div>
      </div>

      {/* SECTION 01: Cofactor Matrix & Classical Adjoint */}
      <section className="space-y-5">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 01 • Cofactor Matrix &amp; Classical Adjoint
          </h2>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Why the Cofactor Matrix Must Be Transposed
        </h3>
        <div className="space-y-4 text-[15px] text-[#CAD4E5] leading-[1.8]">
          <p>
            Given an <InlineMath math="n \times n" /> matrix <InlineMath math="A" />, form its <strong>cofactor matrix</strong> <InlineMath math="C = [C_{ij}]" /> by replacing every entry <InlineMath math="a_{ij}" /> with its signed cofactor <InlineMath math="C_{ij}" />. The <strong>classical adjoint</strong> (also called the <strong>adjugate</strong>) of <InlineMath math="A" /> is the <strong>transpose</strong> of the cofactor matrix:
          </p>
          <BlockMath math="\boxed{\operatorname{adj}(A) = C^T, \quad \text{so that } \big(\operatorname{adj}(A)\big)_{ij} = C_{ji}}" />
          <p className="text-xs text-white/70">
            Note: In introductory matrix algebra, &ldquo;adjoint&rdquo; means this transpose of cofactors (adjugate), not the conjugate transpose used in complex functional analysis.
          </p>

          <div className="p-4 sm:p-5 rounded-2xl bg-[#0A1024] border border-cyan-500/20 space-y-2">
            <strong className="text-cyan-300 font-heading block">Direct 2 × 2 Adjoint Derivation:</strong>
            <p className="text-xs sm:text-sm text-white/80">
              For <InlineMath math="A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}" />, the cofactors are <InlineMath math="C_{11} = d,\; C_{12} = -c,\; C_{21} = -b,\; C_{22} = a" />. Transposing <InlineMath math="C" /> yields the golden 2 × 2 shortcut (swap main diagonal, negate anti-diagonal):
            </p>
            <BlockMath math="\boxed{\operatorname{adj}\begin{bmatrix} a & b \\ c & d \end{bmatrix} = \begin{bmatrix} d & -b \\ -c & a \end{bmatrix}}" />
          </div>
        </div>
      </section>

      {/* SECTION 02: Fundamental Adjoint Identity Proof */}
      <section className="space-y-5">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 02 • Fundamental Adjoint Identity &amp; Proof
          </h2>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Proving <InlineMath math="A\operatorname{adj}(A) = \operatorname{adj}(A)A = \det(A)I" />
        </h3>

        <div className="p-4 sm:p-6 rounded-2xl bg-[#0A1024] border border-cyan-500/25 space-y-3 text-[14.5px] text-[#CAD4E5]">
          <BlockMath math="\boxed{A\operatorname{adj}(A) = \operatorname{adj}(A)A = \det(A)\,I_n}" />
          <p>
            <strong>Proof for <InlineMath math="A\operatorname{adj}(A)" />:</strong> Compute the <InlineMath math="(i, k)" />-th entry of the product <InlineMath math="A\operatorname{adj}(A)" /> by multiplying Row <InlineMath math="i" /> of <InlineMath math="A" /> with Column <InlineMath math="k" /> of <InlineMath math="\operatorname{adj}(A)" /> (remember Column <InlineMath math="k" /> of <InlineMath math="C^T" /> is Row <InlineMath math="k" /> of <InlineMath math="C" />!):
          </p>
          <BlockMath math="\big(A\operatorname{adj}(A)\big)_{ik} = \sum_{j=1}^{n} a_{ij}\big(\operatorname{adj}(A)\big)_{jk} = \sum_{j=1}^{n} a_{ij} C_{kj}" />
          <p>By the cofactor identity proved in Module 10:</p>
          <ul className="list-disc pl-6 text-sm space-y-1 text-white/85">
            <li>On the <strong>main diagonal (<InlineMath math="i = k" />)</strong>: <InlineMath math="\sum_j a_{ij} C_{ij} = \det(A)" />.</li>
            <li>On <strong>all off-diagonal positions (<InlineMath math="i \neq k" />)</strong>: <InlineMath math="\sum_j a_{ij} C_{kj} = 0" />.</li>
          </ul>
          <p className="text-sm text-white/85">
            Hence <InlineMath math="A\operatorname{adj}(A) = \det(A) I_n" />. By the exact same argument pairing Column <InlineMath math="k" /> of <InlineMath math="A" /> with Row <InlineMath math="i" /> of <InlineMath math="\operatorname{adj}(A)" />, <InlineMath math="\big(\operatorname{adj}(A)A\big)_{ik} = \sum_j C_{ji} a_{jk}" /> equals <InlineMath math="\det(A)" /> on the diagonal and <InlineMath math="0" /> off-diagonal, giving <InlineMath math="\operatorname{adj}(A)A = \det(A) I_n" />.
          </p>
        </div>
      </section>

      {/* SECTION 03: Derivation of Inverse & Necessary/Sufficient Condition */}
      <section className="space-y-5">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 03 • Inverse Formula &amp; Invertibility Criterion
          </h2>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Theorem &amp; Proof: <InlineMath math="A" /> is Invertible <InlineMath math="\iff \det(A) \neq 0" />
        </h3>

        <div className="space-y-4 text-[15px] text-[#CAD4E5] leading-[1.8]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[14px]">
            <div className="p-4 rounded-2xl bg-[#0A1024] border border-white/10 space-y-2">
              <strong className="text-cyan-300 font-heading block">Necessity (<InlineMath math="A \text{ invertible} \implies \det(A) \neq 0" />)</strong>
              <p className="text-white/80">
                Suppose <InlineMath math="A" /> is invertible, so <InlineMath math="AA^{-1} = I" />. Taking determinants on both sides gives <InlineMath math="\det(A)\det(A^{-1}) = \det(I) = 1" />. A product of two scalars equals <InlineMath math="1" /> only if neither factor is zero, so <InlineMath math="\det(A) \neq 0" />.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-[#0A1024] border border-cyan-500/20 space-y-2">
              <strong className="text-cyan-300 font-heading block">Sufficiency (<InlineMath math="\det(A) \neq 0 \implies A \text{ invertible}" />)</strong>
              <p className="text-white/80">
                When <InlineMath math="\det(A) \neq 0" />, divide the fundamental adjoint identity by the nonzero scalar <InlineMath math="\det(A)" />:
              </p>
              <BlockMath math="A\left(\frac{\operatorname{adj}(A)}{\det(A)}\right) = \left(\frac{\operatorname{adj}(A)}{\det(A)}\right)A = I" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <BlockMath math="\boxed{A^{-1} = \frac{\operatorname{adj}(A)}{\det(A)}}" />
            <BlockMath math="\boxed{A^{-1}_{2\times 2} = \frac{1}{ad - bc}\begin{bmatrix} d & -b \\ -c & a \end{bmatrix}}" />
          </div>

          <p className="text-sm text-white/75">
            <strong>Comparing Methods:</strong> Both the elementary-operations method (Module 07) and the adjoint formula <InlineMath math="\frac{\operatorname{adj}(A)}{\det(A)}" /> always produce the exact same inverse because the inverse is unique. Elementary row reduction scales better for larger matrices, whereas the adjoint formula excels for <InlineMath math="2 \times 2" /> matrices and symbolic determinants.
          </p>
        </div>
      </section>

      <section className="space-y-4">
        <AdjointInverseStudio />
      </section>

      <section className="space-y-4">
        <SolvedExampleCard example={MODULE_11_EXAMPLE} />
      </section>

      <section className="p-4 sm:p-6 rounded-2xl bg-rose-500/5 border border-rose-500/20 space-y-3">
        <div className="flex items-center gap-2 text-rose-400 font-heading font-bold text-sm uppercase tracking-wider">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>Common Conceptual Traps</span>
        </div>
        <ul className="space-y-2 text-[13.5px] text-rose-100/85 list-disc pl-5">
          <li>
            <strong>Forgetting to Transpose the Cofactor Matrix:</strong> <InlineMath math="\operatorname{adj}(A) = C^T" />, never <InlineMath math="C" /> itself!
          </li>
          <li>
            <strong>Confusing <InlineMath math="\operatorname{adj}(kA)" /> and <InlineMath math="\det(\operatorname{adj}(A))" />:</strong> For an <InlineMath math="n \times n" /> nonsingular matrix, <InlineMath math="\det(\operatorname{adj}(A)) = (\det A)^{n-1}" /> (derived directly by taking <InlineMath math="\det" /> of <InlineMath math="A\operatorname{adj}(A) = (\det A)I_n" />).
          </li>
        </ul>
      </section>

      <ModuleFooter
        moduleIndex={10}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onSelectConcept={onSelectConcept}
        summaryPoints={[
          { title: 'Classical Adjoint', detail: 'adj(A) = C^T transposes the signed cofactor matrix.' },
          { title: 'Fundamental Identity', detail: 'A adj(A) = adj(A) A = det(A) I_n for every square matrix.' },
          { title: 'Invertibility Criterion', detail: 'A is invertible if and only if det(A) != 0.' },
          { title: 'Adjoint Inverse Formula', detail: 'A^(-1) = adj(A) / det(A); for 2x2, swap diagonal and negate off-diagonal.' },
        ]}
      />
    </div>
  );
}
