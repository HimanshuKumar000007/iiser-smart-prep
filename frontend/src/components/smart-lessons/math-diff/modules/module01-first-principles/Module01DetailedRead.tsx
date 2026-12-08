import React from 'react';
import { Clock, Activity, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { ModuleFooter } from '../../ModuleFooter';
import { SecantToTangentLab } from './SecantToTangentLab';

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
    <div className="space-y-10">
      <div className="p-4 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold font-mono uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <Activity className="w-3.5 h-3.5" />
            Module 01 • First Principles
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            12 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          The Meaning of a Derivative — From Average Change to Instantaneous Change
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          Differential calculus turns static snapshots into rates of motion: by shrinking the nonzero horizontal step <InlineMath math={String.raw`h = \Delta x`} /> in a secant line&apos;s difference quotient toward zero, average change transforms into instantaneous rate.
        </p>
      </div>

      {/* Section 01: Motivation & Average Rate */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Average Rate of Change &amp; Secant Lines
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            In Physics Chapter 2, average velocity over a nonzero time interval <InlineMath math={String.raw`\Delta t`} /> was defined as <InlineMath math={String.raw`\Delta x / \Delta t`} />. More generally, for any real function <InlineMath math="y = f(x)" /> moving from <InlineMath math="P(x, f(x))" /> to a nearby point <InlineMath math="Q(x+h, f(x+h))" /> with horizontal increment <InlineMath math={String.raw`\Delta x = h \neq 0`} /> and vertical increment <InlineMath math={String.raw`\Delta y = f(x+h) - f(x)`} />, the <strong className="text-white">average rate of change</strong> equals the slope of the secant chord joining <InlineMath math="P" /> and <InlineMath math="Q" />:
          </p>
          <BlockMath math={String.raw`m_{\mathrm{secant}} = \frac{\Delta y}{\Delta x} = \frac{f(x+h) - f(x)}{h}, \qquad h \neq 0.`} />
        </div>
      </section>

      {/* Section 02: Formal Limit Definition & Notation */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Definition of Derivative &amp; Equivalent Forms
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            The <strong className="text-white">derivative function</strong> <InlineMath math="f'(x)" /> is defined at every <InlineMath math="x" /> where the limit of the difference quotient exists finitely:
          </p>
          <BlockMath math={String.raw`\boxed{f'(x) = \lim_{h \to 0} \frac{f(x+h) - f(x)}{h}}`} />
          <p>
            Setting <InlineMath math="x = a + h" /> (so <InlineMath math={String.raw`h = x - a \neq 0`} />, and <InlineMath math={String.raw`h \to 0 \iff x \to a`} />) produces the equivalent point form at <InlineMath math="x = a" />:
          </p>
          <BlockMath math={String.raw`\boxed{f'(a) = \lim_{x \to a} \frac{f(x) - f(a)}{x - a}}`} />
          <p>
            Inside the difference quotient, <InlineMath math="h" /> <strong className="text-amber-300">must remain nonzero</strong> while approaching zero — directly substituting <InlineMath math="h=0" /> produces the indeterminate <InlineMath math="0/0" /> form. Common notations for the same limiting ratio are <InlineMath math="f'(x)" />, <InlineMath math="y'" />, <InlineMath math={String.raw`\frac{dy}{dx}`} />, and <InlineMath math={String.raw`\frac{d}{dx}f(x)`} />, whereas <InlineMath math="f'(a)" /> or <InlineMath math={String.raw`\left.\frac{dy}{dx}\right|_{x=a}`} /> evaluates the slope at the specific input <InlineMath math="a" />.
          </p>
        </div>
      </section>

      {/* Section 03: Complete First-Principle Derivations */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 03 • First-Principle Derivations of Elementary Functions
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-2xl bg-[#090D22] border border-white/10 p-4 space-y-2 text-sm text-[#CAD4E5]">
            <div className="font-bold text-white">1. Constant: <InlineMath math="f(x) = c" /></div>
            <BlockMath math={String.raw`\frac{c - c}{h} = 0 \implies \boxed{\frac{d}{dx}(c) = 0}`} />
            <p className="text-xs text-white/60">Zero change in height produces zero slope everywhere.</p>
          </div>
          <div className="rounded-2xl bg-[#090D22] border border-white/10 p-4 space-y-2 text-sm text-[#CAD4E5]">
            <div className="font-bold text-white">2. Identity: <InlineMath math="f(x) = x" /></div>
            <BlockMath math={String.raw`\frac{(x+h) - x}{h} = \frac{h}{h} = 1 \implies \boxed{\frac{d}{dx}(x) = 1}`} />
            <p className="text-xs text-white/60">Constant 45° inclination along <InlineMath math="y=x" />.</p>
          </div>
          <div className="rounded-2xl bg-[#090D22] border border-white/10 p-4 space-y-2 text-sm text-[#CAD4E5]">
            <div className="font-bold text-white">3. Quadratic: <InlineMath math="f(x) = x^2" /></div>
            <BlockMath math={String.raw`\lim_{h\to 0}\frac{(x+h)^2 - x^2}{h} = \lim_{h\to 0}(2x + h) = \boxed{2x}`} />
            <p className="text-xs text-white/60">The parabola&apos;s slope grows linearly as a new function <InlineMath math="2x" />.</p>
          </div>
        </div>
      </section>

      <SecantToTangentLab />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1">
          <li>A derivative is a two-sided limit of difference quotients, never ordinary plug-in at <InlineMath math="h = 0" />.</li>
          <li><InlineMath math="f(a)" /> and <InlineMath math="f'(a)" /> measure height vs. slope — a function can be defined (even zero, like <InlineMath math="|x|" /> at <InlineMath math="0" />) without having a derivative there.</li>
          <li>Testing only finite values like <InlineMath math="h = 0.001" /> approximates the quotient numerically, not a formal proof of differentiability.</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={0}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Differentiation turns the average secant slope [f(x+h)−f(x)]/h into the instantaneous limit f'(x) as h → 0 (h ≠ 0). From this single limit emerge constant (0), linear (1), and quadratic (2x) derivatives."
      />
    </div>
  );
};
