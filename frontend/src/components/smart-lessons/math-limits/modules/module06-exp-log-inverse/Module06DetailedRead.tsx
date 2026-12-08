import React from 'react';
import { Clock, TrendingUp, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { ExpLogInverseLab } from './ExpLogInverseLab';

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
    <div className="space-y-8">
      <div className="rounded-2xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 p-6 sm:p-8 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <TrendingUp className="w-3.5 h-3.5" />
            Module 06 · Transcendental &amp; Inverse Limits
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            12 min read
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          Exponential, Logarithmic and Inverse Function Limits
        </h2>
        <p className="mt-3 text-[15px] sm:text-[15.5px] text-[#B7C6DE] leading-relaxed">
          Euler&apos;s constant <InlineMath math={String.raw`e \approx 2.71828`} /> anchors exponential and logarithmic limits noncircularly, while reflecting strictly monotonic curves across <InlineMath math="y = x" /> transfers trigonometric limits directly to inverse trigonometric functions.
        </p>
      </div>

      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 · Exponential, Natural Base <InlineMath math="e" /> &amp; Logarithmic Limits
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            For any positive base <InlineMath math="a &gt; 0" />, <InlineMath math="f(x) = a^x" /> is defined on all of{' '}
            <InlineMath math={String.raw`\mathbb{R}`} /> with range <InlineMath math={String.raw`(0, \infty)`} />, satisfying{' '}
            <InlineMath math={String.raw`\lim_{x\to b} a^x = a^b`} /> (increasing when <InlineMath math="a &gt; 1" /> with{' '}
            <InlineMath math={String.raw`\lim_{x\to +\infty}a^x = +\infty,\; \lim_{x\to -\infty}a^x = 0`} />, and reversed when <InlineMath math="0 &lt; a &lt; 1" />).
            Euler&apos;s constant is defined via the monotone-bounded limit <InlineMath math={String.raw`e = \lim_{n\to\infty}\left(1+\frac{1}{n}\right)^n \approx 2.71828`} />, yielding continuously:
          </p>
          <BlockMath math={String.raw`\boxed{\lim_{x\to 0}(1+x)^{1/x} = e}, \qquad \boxed{\lim_{x\to 0}(1+ax)^{1/x} = e^a}`} />
          <p>
            Setting <InlineMath math="t = (1+x)^{1/x}" /> or substituting <InlineMath math="y = e^x - 1" /> (without circularly appealing to differentiation!) establishes the twin standard limits for <InlineMath math="a &gt; 0" /> (<InlineMath math={String.raw`a = e^{x \ln a}`} /> handles <InlineMath math={String.raw`a = 1 \implies \ln 1 = 0`} /> cleanly):
          </p>
          <BlockMath math={String.raw`\boxed{\lim_{x\to 0}\frac{\ln(1+x)}{x} = \lim_{x\to 0}\ln\big((1+x)^{1/x}\big) = \ln e = 1}, \qquad \boxed{\lim_{x\to 0}\frac{e^x - 1}{x} = 1}, \qquad \boxed{\lim_{x\to 0}\frac{a^x - 1}{x} = \ln a}`} />
          <p>
            Notice the noncircular logical chain: from <InlineMath math={String.raw`(1+x)^{1/x} \to e`} /> and continuity of <InlineMath math={String.raw`\ln`} /> on <InlineMath math={String.raw`(0, \infty)`} /> we obtain <InlineMath math={String.raw`\ln(1+x)/x \to 1`} />; substituting <InlineMath math="x = e^y - 1" /> then yields <InlineMath math={String.raw`(e^y - 1)/y \to 1`} />, and finally <InlineMath math={String.raw`\frac{\log_a(1+x)}{x} = \frac{\ln(1+x)}{x\ln a} \to \frac{1}{\ln a}`} />! Meanwhile on its domain <InlineMath math={String.raw`(0, \infty)`} />, <InlineMath math={String.raw`\lim_{x\to 0^+}\ln x = -\infty`} /> and <InlineMath math={String.raw`\lim_{x\to +\infty}\ln x = +\infty`} />.
          </p>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 · Inverse Functions (<InlineMath math="f^{-1}" /> vs <InlineMath math="1/f" />) &amp; Inverse Trigonometric Limits
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            An inverse function <InlineMath math="f^{-1}" /> reverses input and output (reflection across <InlineMath math="y = x" />) for a one-to-one strictly monotonic continuous function on an interval — never confuse <InlineMath math="f^{-1}(x)" /> with the reciprocal <InlineMath math="1/f(x)" />! Setting <InlineMath math={String.raw`t = \sin^{-1}x`} /> (<InlineMath math={String.raw`x = \sin t,\; t \to 0`} />) and <InlineMath math={String.raw`u = \tan^{-1}x`} /> (<InlineMath math={String.raw`x = \tan u,\; u \to 0`} />) inside radian principal branches transforms Module 05&apos;s limits immediately:
          </p>
          <BlockMath math={String.raw`\boxed{\lim_{x\to 0}\frac{\sin^{-1} x}{x} = 1}, \qquad \boxed{\lim_{x\to 0}\frac{\tan^{-1} x}{x} = 1}`} />
          <p>
            At principal domain endpoints and infinities:{' '}
            <InlineMath math={String.raw`\lim_{x\to 1^-}\sin^{-1}x = \frac{\pi}{2}`} />,{' '}
            <InlineMath math={String.raw`\lim_{x\to -1^+}\sin^{-1}x = -\frac{\pi}{2}`} />, and{' '}
            <InlineMath math={String.raw`\lim_{x\to \pm\infty}\tan^{-1}x = \pm\frac{\pi}{2}`} />.
          </p>
        </div>
      </section>

      <ExpLogInverseLab />

      <SolvedExampleCard
        title="Resolving an Exponential Limit & 1^∞ Indeterminate Form"
        problem={String.raw`Evaluate $\lim_{x \to 0} \frac{2^x - 1}{x}$ and $\lim_{x \to 0} (1 + 2x)^{1/x}$ using standard limit theorems.`}
        steps={[
          {
            label: 'Apply General Base Exponential Limit',
            content: String.raw`Rewrite $2^x = e^{x\ln 2}$, so $\frac{2^x - 1}{x} = \ln 2 \cdot \frac{e^{x\ln 2} - 1}{x\ln 2} \to \ln 2 \cdot 1 = \ln 2$.`,
          },
          {
            label: 'Resolve (1 + 2x)^{1/x} via Standard Exponential Form',
            content: String.raw`Rewrite $(1 + 2x)^{1/x} = \big[(1 + 2x)^{1/(2x)}\big]^2$. As $x \to 0$, $(1+2x)^{1/(2x)} \to e$, giving $e^2$.`,
          },
        ]}
        answer={String.raw`$\ln 2$ and $e^2$.`}
      />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2 text-xs sm:text-sm text-rose-100/85">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-300">
          <AlertTriangle className="w-4 h-4" />
          Common Conceptual Traps
        </div>
        <ul className="list-disc pl-5 space-y-1">
          <li>Real logarithms strictly require positive arguments (<InlineMath math="x &gt; 0" />): never assign real <InlineMath math={String.raw`\ln x`} /> values at <InlineMath math={String.raw`x \le 0`} />.</li>
          <li>Expressions of the form <InlineMath math={String.raw`1^\infty`} /> are indeterminate — <InlineMath math={String.raw`(1+2x)^{1/x} \to e^2`} />, not <InlineMath math="e" /> or <InlineMath math="1" />!</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={5}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Noncircular exponential and logarithmic limits—(1+x)^(1/x) → e, ln(1+x)/x → 1, and (aˣ-1)/x → ln a—along with y = x inverse reflections for arcsin x/x → 1 complete the standard calculus toolkit."
      />
    </div>
  );
};
