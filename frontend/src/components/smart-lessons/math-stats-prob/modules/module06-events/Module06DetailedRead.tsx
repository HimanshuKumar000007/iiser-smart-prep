import React from 'react';
import { Clock, Shapes, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { ModuleFooter } from '../../ModuleFooter';
import { VennOperationsStudioLab } from './VennOperationsStudioLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module06DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-10">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold font-mono uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <Shapes className="w-3.5 h-3.5" />
            Module 06 • Events &amp; Set Operations
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            12 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Probability Through Sets — Events, Complements, Unions and Intersections
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          Reusing the full machinery of Sets &amp; Logic, every event is simply a subset <InlineMath math={String.raw`A \subseteq S`} /> — occurring whenever the observed outcome lands inside <InlineMath math="A" />.
        </p>
      </div>

      {/* Section 01: Events & Set-Theoretic Dictionary */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Types of Events &amp; Logical Event Operations
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Within sample space <InlineMath math="S" />, an <strong className="text-white">elementary event</strong> contains a single outcome, a <strong className="text-white">compound event</strong> contains two or more outcomes, <InlineMath math="S" /> itself is the <strong className="text-white">sure event</strong>, and <InlineMath math={String.raw`\boxed{\varnothing}`} /> is the <strong className="text-white">impossible event</strong>. Every verbal event operation maps one-to-one onto set algebra:
          </p>
          <BlockMath math={String.raw`\begin{aligned}
\text{NOT } A: &\quad \boxed{A^c = S \setminus A} \qquad\qquad \text{Both } A \text{ AND } B: \quad \boxed{A \cap B} \\
A \text{ OR } B \text{ (inclusive)}: &\quad \boxed{A \cup B} \qquad\qquad A \text{ but not } B: \quad \boxed{A \setminus B = A \cap B^c} \\
\text{Exactly one of } A, B: &\quad \boxed{(A \cap B^c) \cup (A^c \cap B)} \qquad\qquad \text{Neither } A \text{ nor } B: \quad \boxed{(A \cup B)^c = A^c \cap B^c}.
\end{aligned}`} />
          <p>
            Notice that mathematical &ldquo;OR&rdquo; (<InlineMath math={String.raw`A \cup B`} />) is <strong className="text-white">inclusive</strong>: it contains outcomes in <InlineMath math="A" /> alone, <InlineMath math="B" /> alone, <em>and</em> both <InlineMath math={String.raw`A \cap B`} />. De Morgan&apos;s laws <InlineMath math={String.raw`\boxed{(A \cup B)^c = A^c \cap B^c}`} /> (&ldquo;neither A nor B&rdquo;) and <InlineMath math={String.raw`\boxed{(A \cap B)^c = A^c \cup B^c}`} /> (&ldquo;at least one does not occur&rdquo;) repeatedly simplify complement calculations.
          </p>
        </div>
      </section>

      {/* Section 02: Mutually Exclusive, Exhaustive & Partitions */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Mutually Exclusive Events, Exhaustive Events &amp; Partitions
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Two structural relationships between events are critical throughout probability:
          </p>
          <BlockMath math={String.raw`\text{Mutually Exclusive: } \boxed{A \cap B = \varnothing} \qquad\qquad \text{Exhaustive: } \boxed{A_1 \cup A_2 \cup \cdots \cup A_n = S}.`} />
          <p>
            Mutually exclusive events cannot happen simultaneously on the same trial; exhaustive events guarantee at least one occurs. Beware: events can be exhaustive without being disjoint (e.g., <InlineMath math={String.raw`\{1,2,3,4\}`} /> and <InlineMath math={String.raw`\{3,4,5,6\}`} /> cover <InlineMath math="S" /> yet overlap on <InlineMath math={String.raw`\{3,4\}`} />), and disjoint without being exhaustive! Events that are simultaneously <strong className="text-white">pairwise mutually exclusive AND collectively exhaustive</strong> form a <strong className="text-white">partition</strong> of <InlineMath math="S" /> (the exact requirement for Total Probability and Bayes&apos; Theorem in Modules 12–13). Notice <InlineMath math="A" /> and <InlineMath math="A^c" /> always form a two-part partition.
          </p>
        </div>
      </section>

      <VennOperationsStudioLab />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1.5">
          <li>Treating &ldquo;A or B&rdquo; (<InlineMath math={String.raw`A \cup B`} />) as excluding <InlineMath math={String.raw`A \cap B`} /> (&ldquo;exactly one of A or B&rdquo;).</li>
          <li>Confusing <em>mutually exclusive</em> (<InlineMath math={String.raw`A \cap B = \varnothing`} />) with <em>independent</em> (<InlineMath math={String.raw`P(A \cap B) = P(A)P(B)`} />) — explored rigorously in Module 11!</li>
          <li>Writing <InlineMath math={String.raw`(A \cup B)^c = A^c \cup B^c`} /> instead of applying De Morgan&apos;s flip to <InlineMath math={String.raw`A^c \cap B^c`} />.</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={5}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Translating events into subsets of S turns probability identities directly into set identities. Next, Module 07 introduces Kolmogorov's three axioms to assign exact probabilities to these event sets."
      />
    </div>
  );
};
