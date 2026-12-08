import { AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { ModuleFooter } from '../../ModuleFooter';
import { ElementaryOperationsStudio } from './ElementaryOperationsStudio';

interface Module06DetailedReadProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onSelectConcept: (index: number) => void;
}

export function Module06DetailedRead({
  isCompleted,
  onToggleComplete,
  onSelectConcept,
}: Module06DetailedReadProps) {
  return (
    <div className="w-full mx-auto box-border space-y-12 sm:space-y-14 animate-in fade-in duration-300">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3 py-1 rounded-full text-[11px] font-bold font-mono tracking-wider uppercase bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
              Module 06 • Elementary Transformations
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-medium bg-white/5 text-white/60 border border-white/10">
              Est. Study Time: 22 mins
            </span>
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-heading tracking-tight leading-tight">
              Elementary Transformations — Matrix Simplification and Reversible Operations
            </h1>
            <p className="text-[14.5px] sm:text-[15.5px] text-[#A6B4D0] leading-relaxed max-w-3xl">
              Learn the three reversible elementary row and column operations, why zero scaling is forbidden, how elementary matrices encode transformations, and how row reduction simplifies linear systems.
            </p>
          </div>
        </div>
      </div>

      {/* SECTION 01: Three Elementary Row & Column Operations */}
      <section className="space-y-5">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 01 • The Three Elementary Operations
          </h2>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Row Operations &amp; Analogous Column Operations
        </h3>

        <div className="space-y-4 text-[15px] text-[#CAD4E5] leading-[1.8]">
          <p>
            Elementary transformations simplify matrices while preserving core algebraic equivalence, enabling systematic inverse computation and solving linear equations. There are exactly <strong>three</strong> elementary row operations (and three mirror-image column operations):
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="p-4 rounded-2xl bg-[#0A1024] border border-cyan-500/20 space-y-2">
              <strong className="text-cyan-300 font-heading block">1. Interchange</strong>
              <p className="text-xs text-white/75">Swap any two rows (or two columns):</p>
              <BlockMath math="R_i \leftrightarrow R_j \quad \Big|\quad C_i \leftrightarrow C_j" />
            </div>
            <div className="p-4 rounded-2xl bg-[#0A1024] border border-cyan-500/20 space-y-2">
              <strong className="text-cyan-300 font-heading block">2. Nonzero Scaling</strong>
              <p className="text-xs text-white/75">Multiply one row (or column) by a <strong>nonzero</strong> scalar <InlineMath math="k \neq 0" />:</p>
              <BlockMath math="R_i \to kR_i \quad \Big|\quad C_i \to kC_i" />
            </div>
            <div className="p-4 rounded-2xl bg-[#0A1024] border border-cyan-500/20 space-y-2">
              <strong className="text-cyan-300 font-heading block">3. Replacement</strong>
              <p className="text-xs text-white/75">Add a scalar multiple of another row (<InlineMath math="i \neq j" />) to row <InlineMath math="i" />:</p>
              <BlockMath math="R_i \to R_i + kR_j \quad \Big|\quad C_i \to C_i + kC_j" />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02: Proof of Reversibility & Elementary Matrices */}
      <section className="space-y-5">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 02 • Reversibility Proof &amp; Elementary Matrices
          </h2>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Why Every Elementary Operation Has an Exact Inverse
        </h3>

        <div className="space-y-4 text-[15px] text-[#CAD4E5] leading-[1.8]">
          <div className="p-4 sm:p-5 rounded-2xl bg-[#0A1024] border border-cyan-500/20 space-y-2 text-[14px]">
            <strong className="text-cyan-300 font-heading block">Proof of Reversibility:</strong>
            <ul className="list-disc pl-5 space-y-1.5 text-white/85">
              <li>
                <strong>Interchange:</strong> Swapping rows <InlineMath math="i" /> and <InlineMath math="j" /> again (<InlineMath math="R_i \leftrightarrow R_j" />) restores the exact original matrix. It is self-inverse.
              </li>
              <li>
                <strong>Nonzero Scaling:</strong> Because <InlineMath math="k \neq 0" />, its reciprocal <InlineMath math="\frac{1}{k}" /> exists. Applying <InlineMath math="R_i \to \frac{1}{k}R_i" /> restores <InlineMath math="R_i" />. (Multiplying by <InlineMath math="k = 0" /> wipes out all information in that row and can <em>never</em> be undone, which is why <InlineMath math="k = 0" /> is prohibited!)
              </li>
              <li>
                <strong>Replacement:</strong> Applying <InlineMath math="R_i \to R_i - kR_j" /> immediately cancels <InlineMath math="+kR_j" /> because row <InlineMath math="j" /> (<InlineMath math="j \neq i" />) remained untouched during the first step.
              </li>
            </ul>
          </div>

          <p>
            <strong>Elementary Matrices:</strong> Applying a single elementary operation to the identity matrix <InlineMath math="I_n" /> produces an invertible <strong>elementary matrix</strong> <InlineMath math="E" />. Every elementary row operation on <InlineMath math="A" /> corresponds to <strong>left multiplication</strong> (<InlineMath math="EA" />), whereas every elementary column operation corresponds to <strong>right multiplication</strong> (<InlineMath math="AE" />).
          </p>
        </div>
      </section>

      {/* SECTION 03: Row Reduction & System Applications */}
      <section className="space-y-5">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <h2 className="text-[12px] font-bold uppercase tracking-wider text-cyan-400 font-heading">
            Section 03 • Row-Echelon Reduction &amp; Linear System Invariance
          </h2>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading">
          Pivots, Echelon Form, and Why Row Operations Preserve Equations
        </h3>
        <div className="space-y-4 text-[15px] text-[#CAD4E5] leading-[1.8]">
          <p>
            In systematic elimination, we use the leading nonzero entry in a row—called a <strong>pivot</strong>—via replacement operations <InlineMath math="R_i \to R_i + kR_j" /> to eliminate (zero out) entries below it, producing <strong>row-echelon form</strong>, and continuing upward reduces invertible square matrices completely to the identity matrix <InlineMath math="I" />.
          </p>
          <div className="p-4 rounded-xl bg-cyan-950/20 border border-cyan-500/20 text-[13.5px] text-cyan-100">
            <strong className="text-cyan-300 font-heading block mb-1">Critical Distinction for Linear Systems [A | B]:</strong>
            Valid elementary <strong>row operations</strong> correspond to swapping, scaling, or adding valid equations—hence they strictly preserve the solution set of <InlineMath math="AX = B" />. By contrast, arbitrary <strong>column operations</strong> on an augmented matrix mix coefficients of different variables (or mix variables with constants), destroying the original variable assignments!
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <ElementaryOperationsStudio />
      </section>

      <section className="p-4 sm:p-6 rounded-2xl bg-rose-500/5 border border-rose-500/20 space-y-3">
        <div className="flex items-center gap-2 text-rose-400 font-heading font-bold text-sm uppercase tracking-wider">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>Common Conceptual Traps</span>
        </div>
        <ul className="space-y-2 text-[13.5px] text-rose-100/85 list-disc pl-5">
          <li>
            <strong>Scaling by Zero (<InlineMath math="R_i \to 0R_i" />):</strong> Strictly forbidden as an elementary operation because it destroys information irreversibly.
          </li>
          <li>
            <strong>Self-Replacement Confusion:</strong> Replacement <InlineMath math="R_i \to R_i + kR_j" /> requires <InlineMath math="i \neq j" />. Replacing <InlineMath math="R_i \to 2R_i - R_i" /> would effectively be scaling by <InlineMath math="1" /> or <InlineMath math="0" />.
          </li>
        </ul>
      </section>

      <ModuleFooter
        moduleIndex={5}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onSelectConcept={onSelectConcept}
        summaryPoints={[
          { title: 'Three Elementary Ops', detail: 'Interchange, nonzero scaling (k != 0), and replacement (R_i -> R_i + kR_j).' },
          { title: 'Guaranteed Reversibility', detail: 'Each elementary operation has an exact inverse operation of the same kind.' },
          { title: 'Row vs Column Left/Right', detail: 'Row ops = left multiplication (EA); Column ops = right multiplication (AE).' },
          { title: 'Augmented Matrix Safety', detail: 'Row ops preserve equation solution sets; arbitrary column ops do not.' },
        ]}
      />
    </div>
  );
}
