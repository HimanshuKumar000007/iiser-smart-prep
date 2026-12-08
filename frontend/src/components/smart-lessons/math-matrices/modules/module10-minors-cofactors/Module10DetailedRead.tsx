import { AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard, SolvedExampleData } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { MinorCofactorTriangleLab } from './MinorCofactorTriangleLab';

interface Module10DetailedReadProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onSelectConcept: (index: number) => void;
}

const MODULE_10_EXAMPLE: SolvedExampleData = {
  id: 'EX-M10-01',
  title: 'Calculating the Area of a Triangle via Determinants',
  difficulty: 'Easy',
  problem:
    'Find the area of the triangle whose vertices are $A(3, 8)$, $B(-4, 2)$, and $C(5, 1)$.',
  concept:
    'Area equals $\\frac{1}{2} |\\det|$, where the determinant packs $(x_i, y_i, 1)$ in its three rows.',
  steps: [
    {
      stepNumber: 1,
      explanation: 'Set up the determinant formula with vertices as rows:',
      math: '\\text{Area} = \\frac{1}{2} \\left| \\begin{vmatrix} 3 & 8 & 1 \\\\ -4 & 2 & 1 \\\\ 5 & 1 & 1 \\end{vmatrix} \\right|',
    },
    {
      stepNumber: 2,
      explanation: 'Expand along Row 1:',
      math: '\\Delta = 3(2 - 1) - 8(-4 - 5) + 1(-4 - 10) = 3(1) - 8(-9) - 14 = 3 + 72 - 14 = 61',
    },
  ],
  finalAnswer: '\\text{Area} = \\frac{61}{2} = 30.5 \\text{ sq. units}',
  verification: 'Counterclockwise cross-product magnitude |(AB x AC)_z|/2 = |(-7)(-7) - (-6)(2)|/2 = |49 + 12|/2 = 61/2.',
  trap: 'Always take the absolute value at the end if the determinant turns out negative—and never omit the factor 1/2!',
};

export function Module10DetailedRead({
  isCompleted,
  onToggleComplete,
  onSelectConcept,
}: Module10DetailedReadProps) {
  return (
    <div className="w-full mx-auto box-border space-y-12 sm:space-y-14 animate-in fade-in duration-300">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3 py-1 rounded-full text-[11px] font-bold font-mono tracking-wider uppercase bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
              Module 10 • Minors, Cofactors &amp; Triangle Area
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-medium bg-white/5 text-white/60 border border-white/10">
              Est. Study Time: 24 mins
            </span>
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-heading tracking-tight leading-tight">
              Minors and Cofactors — Determinant Expansion and Coordinate Geometry
            </h1>
            <p className="text-[14.5px] sm:text-[15.5px] text-[#A6B4D0] leading-relaxed max-w-3xl">
              Master submatrix Minors <InlineMath math="M_{ij}" />, signed Cofactors <InlineMath math="C_{ij}" />, the crucial false-row zero identity, and the determinant formula for triangle area and collinearity.
            </p>
          </div>
        </div>
      </div>

      {/* SECTION 01: Minors & Cofactors */}
      <section className="space-y-5">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 01 • Minors, Cofactors &amp; Sign Pattern
          </h2>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Separating Unsigned Subdeterminants from Signed Cofactors
        </h3>

        <div className="space-y-4 text-[15px] text-[#CAD4E5] leading-[1.8]">
          <p>
            <strong>Minor (<InlineMath math="M_{ij}" />):</strong> Given a square matrix <InlineMath math="A" /> of order <InlineMath math="n \ge 2" />, the minor <InlineMath math="M_{ij}" /> of entry <InlineMath math="a_{ij}" /> is the determinant of the <InlineMath math="(n-1)\times(n-1)" /> submatrix obtained by deleting the <InlineMath math="i" />-th row and <InlineMath math="j" />-th column. (For a <InlineMath math="1 \times 1" /> matrix <InlineMath math="[a_{11}]" />, by empty-determinant convention <InlineMath math="M_{11} = 1" />.)
          </p>
          <p>
            <strong>Cofactor (<InlineMath math="C_{ij}" />):</strong> Attaches the checkerboard position sign <InlineMath math="(-1)^{i+j}" /> to the minor:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
            <BlockMath math="\boxed{C_{ij} = (-1)^{i+j} M_{ij}}" />
            <BlockMath math="\text{Sign Matrix: } \begin{bmatrix} + & - & + \\ - & + & - \\ + & - & + \end{bmatrix}" />
          </div>
        </div>
      </section>

      {/* SECTION 02: Cofactor Expansion & Fundamental Zero Identity */}
      <section className="space-y-5">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 02 • Cofactor Expansion &amp; False-Row Zero Identity
          </h2>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Why Matching Rows Give <InlineMath math="\det(A)" /> and Mismatched Rows Give <InlineMath math="0" />
        </h3>

        <div className="space-y-4 text-[15px] text-[#CAD4E5] leading-[1.8]">
          <p>
            The determinant of any square matrix equals the sum of products of entries in any single row (or column) with their <em>own</em> cofactors:
          </p>
          <BlockMath math="\boxed{\det(A) = \sum_{j=1}^n a_{ij} C_{ij} \quad (\text{Row } i)} \qquad \boxed{\det(A) = \sum_{i=1}^n a_{ij} C_{ij} \quad (\text{Column } j)}" />

          <div className="p-4 sm:p-5 rounded-2xl bg-[#0A1024] border border-cyan-500/20 space-y-2 text-[14px]">
            <strong className="text-cyan-300 font-heading block">
              Derivation of the Crucial Cofactor Identity (Preparing for Adjoint!)
            </strong>
            <BlockMath math="\boxed{\sum_{j=1}^n a_{ij} C_{kj} = \begin{cases} \det(A), & i = k \\ 0, & i \neq k \end{cases}}" />
            <p className="text-white/85">
              <strong>Proof for <InlineMath math="i \neq k" />:</strong> Construct a matrix <InlineMath math="B" /> identical to <InlineMath math="A" /> except that Row <InlineMath math="k" /> is replaced by a copy of Row <InlineMath math="i" />. Expanding <InlineMath math="\det(B)" /> along Row <InlineMath math="k" /> uses the entries <InlineMath math="a_{ij}" /> multiplied by the cofactors of Row <InlineMath math="k" /> (which depend only on the other untouched rows, so they are still <InlineMath math="C_{kj}" />!). Therefore <InlineMath math="\sum_j a_{ij} C_{kj} = \det(B)" />. Since <InlineMath math="B" /> has two identical rows (Rows <InlineMath math="i" /> and <InlineMath math="k" />), <InlineMath math="\det(B) = 0" />!
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 03: Triangle Area & Collinearity */}
      <section className="space-y-5">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 03 • Area of a Triangle &amp; Collinearity
          </h2>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Connecting Coordinate Determinants with Vector Cross Products
        </h3>

        <div className="space-y-4 text-[15px] text-[#CAD4E5] leading-[1.8]">
          <p>
            For three points <InlineMath math="A(x_1, y_1)" />, <InlineMath math="B(x_2, y_2)" />, and <InlineMath math="C(x_3, y_3)" /> in the <InlineMath math="xy" />-plane, form the edge vectors <InlineMath math="\overrightarrow{AB} = (x_2 - x_1)\hat i + (y_2 - y_1)\hat j" /> and <InlineMath math="\overrightarrow{AC} = (x_3 - x_1)\hat i + (y_3 - y_1)\hat j" />. From the previous chapter, the area is <InlineMath math="\frac{1}{2}|\overrightarrow{AB} \times \overrightarrow{AC}|" />:
          </p>
          <BlockMath math="\text{Area} = \frac{1}{2}\big|(x_2 - x_1)(y_3 - y_1) - (x_3 - x_1)(y_2 - y_1)\big| = \frac{1}{2}\big|x_1(y_2 - y_3) + x_2(y_3 - y_1) + x_3(y_1 - y_2)\big|" />
          <p>
            Notice that expanding the <InlineMath math="3 \times 3" /> determinant below via <InlineMath math="R_2 \to R_2 - R_1,\; R_3 \to R_3 - R_1" /> yields this exact expression:
          </p>
          <BlockMath math="\boxed{\text{Area} = \frac{1}{2} \left| \begin{vmatrix} x_1 & y_1 & 1 \\ x_2 & y_2 & 1 \\ x_3 & y_3 & 1 \end{vmatrix} \right|}" />
          <p>
            <strong>Collinearity Condition:</strong> Three points are collinear (including when two points coincide) if and only if they enclose zero triangle area: <InlineMath math="\begin{vmatrix} x_1 & y_1 & 1 \\ x_2 & y_2 & 1 \\ x_3 & y_3 & 1 \end{vmatrix} = 0" />.
          </p>
        </div>
      </section>

      <section className="space-y-4">
        <MinorCofactorTriangleLab />
      </section>

      <section className="space-y-4">
        <SolvedExampleCard example={MODULE_10_EXAMPLE} />
      </section>

      <section className="p-4 sm:p-6 rounded-2xl bg-rose-500/5 border border-rose-500/20 space-y-3">
        <div className="flex items-center gap-2 text-rose-400 font-heading font-bold text-sm uppercase tracking-wider">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>Common Conceptual Traps</span>
        </div>
        <ul className="space-y-2 text-[13.5px] text-rose-100/85 list-disc pl-5">
          <li>
            <strong>Given Triangle Area Has Two Algebraic Equations:</strong> If a problem gives <InlineMath math="\text{Area} = 4" /> and asks for an unknown coordinate, you must set <InlineMath math="\frac{1}{2}\Delta = \pm 4" /> (both positive and negative signed areas!).
          </li>
          <li>
            <strong>Minor vs Cofactor:</strong> Always multiply <InlineMath math="M_{ij}" /> by <InlineMath math="(-1)^{i+j}" /> to get the cofactor <InlineMath math="C_{ij}" />.
          </li>
        </ul>
      </section>

      <ModuleFooter
        moduleIndex={9}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onSelectConcept={onSelectConcept}
        summaryPoints={[
          { title: 'Minor vs Cofactor', detail: 'C_ij = (-1)^(i+j) M_ij adds checkerboard signs to deleted-row/col subdeterminants.' },
          { title: 'False-Row Identity', detail: 'Sum of a_ij * C_kj equals det(A) when i = k, and strictly 0 when i != k.' },
          { title: 'Triangle Area Formula', detail: 'Area = 1/2 |det([x1 y1 1; x2 y2 1; x3 y3 1])| connects directly to AB x AC.' },
          { title: 'Collinearity', detail: 'Three points lie on one line iff the coordinate determinant vanishes.' },
        ]}
      />
    </div>
  );
}
