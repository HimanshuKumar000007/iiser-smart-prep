import React from 'react';
import { Clock, Compass, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { ModuleFooter } from '../../ModuleFooter';
import { LimitApproachExplorerLab } from './LimitApproachExplorerLab';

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
            <Compass className="w-3.5 h-3.5" />
            Module 01 · Foundations of Calculus
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            10 min read
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          Understanding Limits — The Mathematical Meaning of Approaching a Point
        </h2>
        <p className="mt-3 text-[15px] sm:text-[15.5px] text-[#B7C6DE] leading-relaxed">
          Evaluating <InlineMath math="f(a)" /> tells us only what happens <em>at</em> a single coordinate. Limits reveal what <InlineMath math="f(x)" /> approaches in the immediate punctured neighbourhood <em>around</em> <InlineMath math="a" /> — even when <InlineMath math="f(a)" /> is undefined or jumps elsewhere.
        </p>
      </div>

      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 · Approaching <InlineMath math={String.raw`x \to a`} /> vs. Equality <InlineMath math="x = a" />
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Writing <InlineMath math={String.raw`x \to a`} /> means <InlineMath math="x" /> takes values closer and closer to{' '}
            <InlineMath math="a" /> from both sides while strictly keeping <InlineMath math={String.raw`x \neq a`} />. Whenever <InlineMath math="f(x)" /> settles arbitrarily close to one unique finite real number <InlineMath math="L" /> as <InlineMath math={String.raw`x \to a`} />, we write:
          </p>
          <BlockMath math={String.raw`\boxed{\lim_{x \to a} f(x) = L}`} />
          <p>
            For <InlineMath math="f(x) = x^2" /> near <InlineMath math="a = 2" />, points at{' '}
            <InlineMath math="x = 1.9, 1.99, 1.999" /> and <InlineMath math="2.001, 2.01, 2.1" /> evaluate to{' '}
            <InlineMath math="3.61, 3.9601, 3.996001" /> and <InlineMath math="4.004001, 4.0401, 4.41" />, homing cleanly onto{' '}
            <InlineMath math={String.raw`\lim_{x \to 2} x^2 = 4`} />. Notice that tables build strong intuition, though finite numerical sampling alone does not constitute a general proof.
          </p>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 · Limit vs. Function Value, Uniqueness &amp; <InlineMath math={String.raw`\varepsilon\text{–}\delta`} /> Precision
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Consider <InlineMath math={String.raw`f(x) = \frac{x^2 - 1}{x - 1}`} />. Because division by zero is illegal,{' '}
            <InlineMath math="x = 1" /> is excluded from the domain (<InlineMath math="f(1)" /> is undefined), leaving an open hole at{' '}
            <InlineMath math="(1, 2)" />. Yet for every <InlineMath math={String.raw`x \neq 1`} />,{' '}
            <InlineMath math={String.raw`\frac{(x-1)(x+1)}{x-1} = x + 1 \to 2`} />:
          </p>
          <BlockMath math={String.raw`\boxed{\lim_{x \to 1} \frac{x^2 - 1}{x - 1} = 2} \qquad \text{(even though } f(1) \text{ is undefined!)}`} />
          <p>
            Changing or redefining <InlineMath math="f(a)" /> at a single isolated point NEVER changes <InlineMath math={String.raw`\lim_{x \to a} f(x)`} />. Furthermore, a finite limit is always <strong className="text-white">unique</strong>: if values clustered arbitrarily close to two distinct numbers <InlineMath math={String.raw`L_1 \neq L_2`} />, a neighbourhood smaller than <InlineMath math="|L_1 - L_2|/2" /> around both cannot overlap! Formally (enrichment):
          </p>
          <BlockMath math={String.raw`\forall\,\varepsilon > 0,\;\exists\,\delta > 0 \text{ such that } 0 < |x - a| < \delta \implies |f(x) - L| < \varepsilon`} />
        </div>
      </section>

      <LimitApproachExplorerLab />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2 text-xs sm:text-sm text-rose-100/85">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-300">
          <AlertTriangle className="w-4 h-4" />
          Common Conceptual Traps
        </div>
        <ul className="list-disc pl-5 space-y-1">
          <li>A function need NOT be defined at <InlineMath math="x = a" /> for its limit as <InlineMath math={String.raw`x \to a`} /> to exist.</li>
          <li>Even when <InlineMath math="f(a)" /> exists, <InlineMath math="f(a)" /> and <InlineMath math={String.raw`\lim_{x \to a} f(x)`} /> may differ!</li>
          <li>Approaching <InlineMath math="a" /> examines <InlineMath math={String.raw`0 &lt; |x - a| &lt; \delta`} /> — excluding <InlineMath math="x = a" /> explicitly.</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={0}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="A limit describes the unique target y-value approached in the punctured neighbourhood 0 < |x - a| < δ, completely independent of whether f(a) is undefined or assigned a different point value."
      />
    </div>
  );
};
