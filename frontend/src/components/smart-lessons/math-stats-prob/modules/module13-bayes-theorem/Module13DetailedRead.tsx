import React from 'react';
import { Clock, RefreshCw, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { BayesianProbabilityStudioLab } from './BayesianProbabilityStudioLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module13DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-10">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold font-mono uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <RefreshCw className="w-3.5 h-3.5" />
            Module 13 • Bayes&apos; Theorem
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            14 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Bayes&apos; Theorem — Updating Probability After Observing Evidence
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          Forward conditional probability asks how likely a symptom or defect is given a cause (<InlineMath math={String.raw`P(A \mid B_k)`} />). Bayes&apos; Theorem flips the direction rigorously: once evidence <InlineMath math="A" /> is observed, how should we update the <strong className="text-white">prior</strong> probability of cause <InlineMath math="B_k" /> into its <strong className="text-white">posterior</strong> probability <InlineMath math={String.raw`P(B_k \mid A)`} />?
        </p>
      </div>

      {/* Section 01: Derivation of Bayes' Theorem & Terminology */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Derivation from Multiplication &amp; Total Probability
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            For two events with <InlineMath math="P(A)&gt;0, P(B)&gt;0" />, equating <InlineMath math={String.raw`P(A \cap B) = P(A)P(B \mid A) = P(B)P(A \mid B)`} /> immediately yields <InlineMath math={String.raw`\boxed{P(A \mid B) = \frac{P(B \mid A)P(A)}{P(B)}}`} />. More generally, let <InlineMath math={String.raw`B_1, \dots, B_n`} /> partition <InlineMath math="S" /> with positive category priors and observed evidence <InlineMath math="A" /> having <InlineMath math="P(A) &gt; 0" />. Substituting <InlineMath math={String.raw`P(B_k \cap A) = P(B_k)P(A \mid B_k)`} /> into the numerator and Module 12&apos;s Total Probability Theorem into the denominator derives <strong className="text-white">Bayes&apos; Theorem</strong>:
          </p>
          <BlockMath math={String.raw`\boxed{P(B_k \mid A) = \frac{P(B_k \cap A)}{P(A)} = \frac{P(B_k)\,P(A \mid B_k)}{\sum_{i=1}^{n} P(B_i)\,P(A \mid B_i)}} \qquad \Biggl(\text{Posterior} = \frac{\text{Prior} \times \text{Likelihood}}{\text{Evidence probability}}\Biggr).`} />
          <p>
            Here <InlineMath math="P(B_k)" /> is the <strong className="text-white">prior probability</strong> (before evidence), <InlineMath math={String.raw`P(A \mid B_k)`} /> is the <strong className="text-white">likelihood</strong> (chance of evidence given cause <InlineMath math="k" />), <InlineMath math="P(A)" /> is the <strong className="text-white">total evidence probability</strong>, and <InlineMath math={String.raw`P(B_k \mid A)`} /> is the <strong className="text-white">posterior probability</strong>.
          </p>
        </div>
      </section>

      {/* Section 02: Natural Frequencies, Base-Rate Reasoning & Normalization */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Natural Frequency Intuition, Base Rates &amp; Posterior Normalization
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Summing Bayes&apos; formula over every partition category <InlineMath math={String.raw`k = 1, \dots, n`} /> verifies <strong className="text-white">posterior normalization</strong>:
          </p>
          <BlockMath math={String.raw`\sum_{k=1}^{n} P(B_k \mid A) = \frac{\sum_{k=1}^{n} P(B_k)P(A \mid B_k)}{P(A)} = \frac{P(A)}{P(A)} = \boxed{1}.`} />
          <p>
            Two subtleties govern real Bayesian reasoning: (1) <strong className="text-white">Base-rate sensitivity</strong> — even if category <InlineMath math="B_k" /> carries a high likelihood <InlineMath math={String.raw`P(A \mid B_k)`} />, a tiny prior <InlineMath math="P(B_k)" /> can still keep the posterior small! (2) <strong className="text-white">Special cases</strong> — equal positive likelihoods across all categories leave priors unchanged (<InlineMath math={String.raw`P(B_k \mid A) = P(B_k)`} />); a zero likelihood or zero prior yields posterior <InlineMath math="0" /> (when <InlineMath math="P(A)&gt;0" />); and if total evidence <InlineMath math="P(A) = 0" />, posteriors are undefined. Intuitively, out of <InlineMath math="1{,}000" /> factory items matching our model below, expected counts (<InlineMath math={String.raw`600 \times 0.02 = 12`} /> vs. <InlineMath math={String.raw`400 \times 0.05 = 20`} />) show immediately why <InlineMath math={String.raw`20/(12+20) = 5/8 = 62.5\%`} /> of defects originate from Machine 2!
          </p>
        </div>
      </section>

      <BayesianProbabilityStudioLab />

      <SolvedExampleCard
        title="Factory Defect Source Attribution via Bayes' Theorem"
        principle="List partition priors $P(M_1), P(M_2)$, apply Total Probability for $P(D)$, then divide Machine 2's joint contribution by $P(D)$."
        problem="A factory operates two machines $M_1$ and $M_2$ producing $60\%$ and $40\%$ of output respectively, with defect rates $2\%$ and $5\%$. A product selected at random is found defective ($D$). Find $P(M_2 \mid D)$ and verify normalization."
        steps={[
          {
            label: 'Identify priors and likelihoods',
            content: '$P(M_1) = 0.6$, $P(M_2) = 0.4$ (sum $=1$); likelihoods $P(D \\mid M_1) = 0.02$, $P(D \\mid M_2) = 0.05$.',
          },
          {
            label: 'Total probability of defective item P(D)',
            content: '$P(D) = P(M_1)P(D \\mid M_1) + P(M_2)P(D \\mid M_2) = 0.6(0.02) + 0.4(0.05) = 0.012 + 0.020 = 0.032$.',
          },
          {
            label: 'Compute posterior probability P(M₂ | D)',
            content: '$P(M_2 \\mid D) = \\frac{P(M_2)P(D \\mid M_2)}{P(D)} = \\frac{0.020}{0.032} = \\frac{5}{8} = 0.625$. Similarly $P(M_1 \\mid D) = \\frac{0.012}{0.032} = 0.375$, summing cleanly to $1$.',
          },
        ]}
        answer="$\boxed{P(M_2 \mid D) = 0.625 = \frac{5}{8} = 62.5\%}$"
        insight="Although Machine 2 makes only $40\\%$ of total items, its $2.5\\times$ higher defect rate pushes its share among defective items up to $62.5\\%$. In a representative $1{,}000$-item batch, expected defects are $12 + 20 = 32$, giving $20/32 = 5/8$."
      />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1.5">
          <li>Equating likelihood <InlineMath math={String.raw`P(D \mid M_2) = 0.05`} /> directly with posterior <InlineMath math={String.raw`P(M_2 \mid D) = 0.625`} /> (base-rate neglect).</li>
          <li>Putting only <InlineMath math={String.raw`P(M_2)P(D \mid M_2)`} /> in the denominator or forgetting one partition branch inside <InlineMath math="P(D)" />.</li>
          <li>Failing to check <InlineMath math={String.raw`\sum P(B_i \mid A) = 1`} /> or attempting Bayes updates when <InlineMath math="P(A) = 0" />.</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={12}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Probability Part B Complete: Random Experiment → Outcome → Sample Space → Event → Probability Axioms → Complement → Union & Intersection → Conditional Probability → Multiplication Theorem → Independence → Partition → Total Probability → Bayes' Theorem."
      />
    </div>
  );
};
