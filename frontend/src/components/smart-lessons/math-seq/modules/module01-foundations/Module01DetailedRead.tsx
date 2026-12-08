import React from 'react';
import { Clock, ListOrdered, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { ModuleFooter } from '../../ModuleFooter';
import { SequenceExplorerLab } from './SequenceExplorerLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module01DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-8">
      <div className="rounded-2xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 p-6 sm:p-8 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <ListOrdered className="w-3.5 h-3.5" />
            Module 01 · Foundations
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            10 min read
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          Understanding Numerical Patterns — Sequences, Series and Mathematical Summation
        </h2>
        <p className="mt-3 text-[15px] sm:text-[15.5px] text-[#B7C6DE] leading-relaxed">
          A sequence records an ordered list of values indexed by position, while a series tracks what accumulates when you add those values together. Separating terms <InlineMath math="a_n" /> from partial sums <InlineMath math="S_n" /> prevents the single most common confusion across the entire chapter.
        </p>
      </div>

      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 · Ordered Sequences vs. Sets (<InlineMath math={String.raw`a : \mathbb{N} \to \mathbb{R}`} />)
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Unlike a set, where <InlineMath math={String.raw`\{1, 2\} = \{2, 1\}`} /> and duplicates collapse, a{' '}
            <strong className="text-white">real sequence</strong> is an <em>ordered</em> list{' '}
            <InlineMath math={String.raw`a_1, a_2, a_3, \ldots, a_n, \ldots`} /> defined formally as a function{' '}
            <InlineMath math={String.raw`a : \mathbb{N} \to \mathbb{R}`} /> (or a finite initial segment{' '}
            <InlineMath math={String.raw`\{1, 2, \ldots, n\}`} /> for finite sequences, whereas infinite sequences have no final term). Values can repeat at different positions (e.g., <InlineMath math="(-1)^n" /> visits <InlineMath math="-1" /> and <InlineMath math="1" /> infinitely often).
          </p>
          <p>
            Throughout this chapter we index from <InlineMath math="n = 1" />. A sequence may be given{' '}
            <strong className="text-white">explicitly</strong> via a general-term formula <InlineMath math="a_n = f(n)" /> (such as{' '}
            <InlineMath math={String.raw`2n,\; n^2,\; (-1)^n,\; \frac{1}{n}`} />), or <strong className="text-white">recursively</strong> by specifying an initial term plus a step rule (e.g.{' '}
            <InlineMath math={String.raw`a_1 = a,\; a_n = a_{n-1} + d`} /> for <InlineMath math={String.raw`n \ge 2`} />). Note carefully: a finite prefix of numbers never determines a single unique generating formula without an explicit rule!
          </p>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 · Series, Partial Sums, Recovery (<InlineMath math="a_n = S_n - S_{n-1}" />), and Sigma Notation
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Adding the first <InlineMath math="n" /> terms of a sequence defines the <strong className="text-white">finite series</strong> or{' '}
            <strong className="text-white"><InlineMath math="n" />-th partial sum</strong> <InlineMath math="S_n" />. Writing{' '}
            <InlineMath math="S_n" /> beside <InlineMath math="S_{n-1}" /> and subtracting telescopes out the first{' '}
            <InlineMath math="n-1" /> terms cleanly (with convention <InlineMath math="S_0 = 0" /> so <InlineMath math="a_1 = S_1 - S_0" />):
          </p>
          <BlockMath math={String.raw`S_n = \sum_{k=1}^{n} a_k = a_1 + a_2 + \cdots + a_n \implies \boxed{a_n = S_n - S_{n-1}} \quad (n \ge 1,\; S_0 = 0)`} />
          <p>
            In <strong className="text-white">sigma notation</strong> <InlineMath math={String.raw`\sum_{k=p}^{q} a_k`} /> (<InlineMath math={String.raw`p \le q`} />), <InlineMath math="k" /> is a dummy summation index, <InlineMath math="p" /> is the lower limit, <InlineMath math="q" /> is the upper limit, and the sum contains exactly <InlineMath math="q - p + 1" /> terms. Because summation is finite addition, it satisfies linearity and constant counting:
          </p>
          <BlockMath math={String.raw`\sum_{k=1}^{n}(a_k + b_k) = \sum_{k=1}^{n}a_k + \sum_{k=1}^{n}b_k, \qquad \sum_{k=1}^{n} c\,a_k = c\sum_{k=1}^{n}a_k, \qquad \sum_{k=1}^{n} c = nc`} />
          <p>
            Sequences can be increasing, decreasing, constant, alternating, bounded, or approach a limiting value — notice that a decreasing sequence of positive terms (like <InlineMath math="1/n" />) still produces an <em>increasing</em> sequence of partial sums <InlineMath math="S_n" />!
          </p>
        </div>
      </section>

      <SequenceExplorerLab />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2.5 text-xs sm:text-sm text-rose-100/85">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-300">
          <AlertTriangle className="w-4 h-4" />
          Common Conceptual Traps
        </div>
        <ul className="list-disc pl-5 space-y-1">
          <li>A sequence <InlineMath math="(a_n)" /> and its partial sums <InlineMath math="S_n" /> are completely different objects — never confuse <InlineMath math="a_n" /> with <InlineMath math="S_n" />.</li>
          <li>Decreasing positive terms (<InlineMath math="a_{n+1} &lt; a_n" />) still make <InlineMath math="S_n" /> strictly increase!</li>
          <li>An infinite sequence has no last term, and any finite list like <InlineMath math="2, 4, 6" /> could satisfy more than one rule.</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={0}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="A sequence lists terms indexed by positive integers ℕ, a series sums them via partial sums Sₙ, and aₙ = Sₙ - Sₙ₋₁ lets you always invert a sum formula back into individual terms."
      />
    </div>
  );
};
