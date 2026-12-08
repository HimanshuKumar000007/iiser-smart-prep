import { AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard, SolvedExampleData } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { DeterminantEvaluationStudio } from './DeterminantEvaluationStudio';

interface Module08DetailedReadProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onSelectConcept: (index: number) => void;
}

const MODULE_08_EXAMPLE: SolvedExampleData = {
  id: 'EX-M08-01',
  title: 'Evaluating a 3 × 3 Determinant via First-Row Expansion',
  difficulty: 'Medium',
  problem:
    'Evaluate the determinant $\\Delta = \\begin{vmatrix} 1 & 2 & 3 \\\\ 0 & 1 & 4 \\\\ 5 & 6 & 0 \\end{vmatrix}$.',
  concept:
    'Expand along Row 1 using alternating signs (+, −, +) paired with their corresponding 2 × 2 subdeterminants.',
  steps: [
    {
      stepNumber: 1,
      explanation: 'Write the three 2 × 2 subdeterminant terms with alternating signs:',
      math: '\\Delta = +1\\begin{vmatrix} 1 & 4 \\\\ 6 & 0 \\end{vmatrix} - 2\\begin{vmatrix} 0 & 4 \\\\ 5 & 0 \\end{vmatrix} + 3\\begin{vmatrix} 0 & 1 \\\\ 5 & 6 \\end{vmatrix}',
    },
    {
      stepNumber: 2,
      explanation: 'Evaluate each 2 × 2 subdeterminant via ad - bc:',
      math: '= 1(0 - 24) - 2(0 - 20) + 3(0 - 5)',
    },
    {
      stepNumber: 3,
      explanation: 'Combine the scalar terms carefully:',
      math: '= -24 + 40 - 15 = 1',
    },
  ],
  finalAnswer: '\\Delta = 1',
  verification: 'Expanding along Column 1 instead gives 1(0 - 24) - 0 + 5(8 - 3) = -24 + 25 = 1, matching identically.',
  trap: 'Forgetting the minus sign on the middle term -2(...) is the single most frequent error in 3 × 3 expansions.',
};

export function Module08DetailedRead({
  isCompleted,
  onToggleComplete,
  onSelectConcept,
}: Module08DetailedReadProps) {
  return (
    <div className="w-full mx-auto box-border space-y-12 sm:space-y-14 animate-in fade-in duration-300">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3 py-1 rounded-full text-[11px] font-bold font-mono tracking-wider uppercase bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
              Module 08 • Introduction to Determinants
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-medium bg-white/5 text-white/60 border border-white/10">
              Est. Study Time: 22 mins
            </span>
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-heading tracking-tight leading-tight">
              Determinants — Definition, Evaluation and Geometrical Meaning
            </h1>
            <p className="text-[14.5px] sm:text-[15.5px] text-[#A6B4D0] leading-relaxed max-w-3xl">
              Distinguish matrices from scalar determinants, evaluate orders 1, 2, and 3 via row/column expansions and Sarrus rule, and interpret <InlineMath math="|\det(A)|" /> geometrically as signed area and volume scaling.
            </p>
          </div>
        </div>
      </div>

      {/* SECTION 01: Matrix vs Determinant */}
      <section className="space-y-5">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 01 • Matrix Array vs Scalar Determinant
          </h2>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Why Brackets <InlineMath math="[ \;\; ]" /> and Vertical Bars <InlineMath math="| \;\; |" /> Mean Different Things
        </h3>
        <div className="space-y-4 text-[15px] text-[#CAD4E5] leading-[1.8]">
          <p>
            A <strong>matrix</strong> is a rectangular array of numbers (which can have any order <InlineMath math="m \times n" /> and has <em>no</em> numerical value). By contrast, a <strong>determinant</strong> is a function that assigns a <strong>single scalar number</strong> (<InlineMath math="\det(A)" /> or <InlineMath math="|A|" />) exclusively to every <em>square</em> matrix <InlineMath math="A" />.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <BlockMath math="\text{Order 1: } \det([a]) = |a| = a" />
            <BlockMath math="\boxed{\text{Order 2: } \det\begin{bmatrix} a & b \\ c & d \end{bmatrix} = \begin{vmatrix} a & b \\ c & d \end{vmatrix} = ad - bc}" />
          </div>
          <p className="text-xs text-rose-300/90">
            Caution: In order 1, <InlineMath math="|a|" /> denotes the determinant of <InlineMath math="[a]" />, which equals <InlineMath math="a" /> itself (including negative sign, e.g., <InlineMath math="\det([-5]) = -5" />), NOT the absolute value!
          </p>
        </div>
      </section>

      {/* SECTION 02: Order 3 & Sarrus Rule */}
      <section className="space-y-5">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 02 • Determinant of Order 3 &amp; Sarrus Rule
          </h2>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Expanding Along Rows/Columns &amp; Alternating Signs
        </h3>
        <div className="space-y-4 text-[15px] text-[#CAD4E5] leading-[1.8]">
          <p>
            For a <InlineMath math="3 \times 3" /> matrix, expanding along the first row multiplies each entry by its <InlineMath math="2 \times 2" /> subdeterminant (obtained by deleting its row and column) with alternating signs <InlineMath math="+,-,+"/>:
          </p>
          <BlockMath math="\boxed{\det\begin{bmatrix} a & b & c \\ d & e & f \\ g & h & i \end{bmatrix} = a(ei - fh) - b(di - fg) + c(dh - eg)}" />
          <p>
            Remarkably, expanding along <em>any</em> row or <em>any</em> column yields the exact same scalar value (proved systematically via cofactor expansions in Module 10).
          </p>
          <div className="p-4 rounded-xl bg-cyan-950/20 border border-cyan-500/20 text-[13.5px] text-cyan-100">
            <strong className="text-cyan-300 font-heading block mb-1">Sarrus Rule (Order 3 Shortcut Only):</strong>
            Repeating the first two columns to the right and summing the 3 downward-right diagonals minus the 3 upward-right diagonals reproduces <InlineMath math="(aei + bfg + cdh) - (gec + hfa + idb)" />. <strong>Important Limitation:</strong> Sarrus rule works <em>only</em> for <InlineMath math="3 \times 3" /> determinants and fails completely for orders <InlineMath math="4 \times 4" /> or higher!
          </div>
        </div>
      </section>

      {/* SECTION 03: Geometrical Meaning */}
      <section className="space-y-5">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 03 • Geometrical Meaning of the Determinant
          </h2>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Area &amp; Volume Scale Factor and Orientation
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-[13.5px] text-[#CAD4E5]">
          <div className="p-4 rounded-2xl bg-[#0A1024] border border-emerald-500/25 space-y-1">
            <strong className="text-emerald-300 font-heading block"><InlineMath math="\det(A) > 0" /></strong>
            <p className="text-white/75">Scales 2D area (or 3D volume) by <InlineMath math="|\det(A)|" /> while <strong>preserving orientation</strong>.</p>
          </div>
          <div className="p-4 rounded-2xl bg-[#0A1024] border border-amber-500/25 space-y-1">
            <strong className="text-amber-300 font-heading block"><InlineMath math="\det(A) < 0" /></strong>
            <p className="text-white/75">Scales area/volume by <InlineMath math="|\det(A)|" /> while <strong>reversing orientation</strong> (mirror reflection).</p>
          </div>
          <div className="p-4 rounded-2xl bg-[#0A1024] border border-rose-500/25 space-y-1">
            <strong className="text-rose-300 font-heading block"><InlineMath math="\det(A) = 0" /></strong>
            <p className="text-white/75"><strong>Collapses 2D area (or 3D volume) to zero</strong> — flattening space onto a line or plane.</p>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <DeterminantEvaluationStudio />
      </section>

      <section className="space-y-4">
        <SolvedExampleCard example={MODULE_08_EXAMPLE} />
      </section>

      <section className="p-4 sm:p-6 rounded-2xl bg-rose-500/5 border border-rose-500/20 space-y-3">
        <div className="flex items-center gap-2 text-rose-400 font-heading font-bold text-sm uppercase tracking-wider">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>Common Conceptual Traps</span>
        </div>
        <ul className="space-y-2 text-[13.5px] text-rose-100/85 list-disc pl-5">
          <li>
            <strong>Confusing <InlineMath math="|-5|" /> Determinant vs Absolute Value:</strong> For a <InlineMath math="1 \times 1" /> matrix <InlineMath math="[-5]" />, its determinant is <InlineMath math="-5" />, NOT <InlineMath math="+5" />.
          </li>
          <li>
            <strong>Using Sarrus Rule on Higher Orders:</strong> Sarrus diagonal method is invalid for <InlineMath math="4 \times 4" /> or larger determinants; cofactor expansion or row reduction must be used.
          </li>
        </ul>
      </section>

      <ModuleFooter
        moduleIndex={7}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onSelectConcept={onSelectConcept}
        summaryPoints={[
          { title: 'Square Scalar Function', detail: 'Determinants map only square matrices to a single scalar number.' },
          { title: 'Order 2 & Order 3', detail: 'det_2 = ad - bc; det_3 = a(ei - fh) - b(di - fg) + c(dh - eg).' },
          { title: 'Sarrus Scope', detail: 'Diagonal shortcut holds strictly for 3 x 3 determinants.' },
          { title: 'Area/Volume Factor', detail: '|det(A)| scales area (2D) or volume (3D); sign tracks orientation.' },
        ]}
      />
    </div>
  );
}
