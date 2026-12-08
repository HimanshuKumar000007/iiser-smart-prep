import React from 'react';
import { Clock, Waves, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { SolvedExampleCard } from '../../SolvedExampleCard';
import { ModuleFooter } from '../../ModuleFooter';
import { TrigUnitCircleDiffLab } from './TrigUnitCircleDiffLab';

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
            <Waves className="w-3.5 h-3.5" />
            Module 06 • Trigonometric Derivatives
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            12 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Trigonometric Differentiation and Periodic Rates of Change
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          Equipped with the noncircular radian limits proved geometrically in Chapter 10 — <InlineMath math={String.raw`\lim_{h\to 0}\frac{\sin h}{h} = 1`} /> and <InlineMath math={String.raw`\lim_{h\to 0}\frac{\cos h - 1}{h} = 0`} /> — every trigonometric derivative follows without circular reasoning.
        </p>
      </div>

      {/* Section 01: Sine & Cosine First-Principles */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • First-Principle Derivations of sin(x) and cos(x)
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>Using the compound-angle identities in radians:</p>
          <BlockMath
            math={String.raw`\begin{aligned}
(\sin x)' &= \lim_{h\to 0}\frac{\sin(x+h)-\sin x}{h} = \lim_{h\to 0}\left[\sin x\frac{\cos h - 1}{h} + \cos x\frac{\sin h}{h}\right] = (\sin x)(0) + (\cos x)(1) = \boxed{\cos x} \\[6pt]
(\cos x)' &= \lim_{h\to 0}\frac{\cos(x+h)-\cos x}{h} = \lim_{h\to 0}\left[\cos x\frac{\cos h - 1}{h} - \sin x\frac{\sin h}{h}\right] = (\cos x)(0) - (\sin x)(1) = \boxed{-\sin x}
\end{aligned}`}
          />
          <p>
            Notice how the cosine curve directly plots the tangent slope of the sine curve: at <InlineMath math="x = 0" />, <InlineMath math={String.raw`\sin x`} /> rises steepest with slope <InlineMath math={String.raw`\cos 0 = 1`} />; at <InlineMath math={String.raw`x = \pi/2`} />, <InlineMath math={String.raw`\sin x`} /> flattens horizontally with slope <InlineMath math={String.raw`\cos(\pi/2) = 0`} />.
          </p>
        </div>
      </section>

      {/* Section 02: Remaining Four Trig Derivatives */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Tangent, Cotangent, Secant &amp; Cosecant via Quotient/Reciprocal Rules
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <BlockMath
            math={String.raw`\begin{aligned}
(\tan x)' &= \left(\frac{\sin x}{\cos x}\right)' = \frac{\cos^2 x + \sin^2 x}{\cos^2 x} = \boxed{\sec^2 x} & \left(x \neq (2n+1)\tfrac{\pi}{2}\right) \\
(\cot x)' &= \left(\frac{\cos x}{\sin x}\right)' = \frac{-\sin^2 x - \cos^2 x}{\sin^2 x} = \boxed{-\csc^2 x} & (x \neq n\pi) \\
(\sec x)' &= \left(\frac{1}{\cos x}\right)' = -\frac{-\sin x}{\cos^2 x} = \boxed{\sec x \tan x} & \left(x \neq (2n+1)\tfrac{\pi}{2}\right) \\
(\csc x)' &= \left(\frac{1}{\sin x}\right)' = -\frac{\cos x}{\sin^2 x} = \boxed{-\csc x \cot x} & (x \neq n\pi)
\end{aligned}`}
          />
        </div>
      </section>

      <TrigUnitCircleDiffLab />

      <SolvedExampleCard
        title="Combining Product and Trigonometric Rules"
        problem={String.raw`Differentiate $f(x) = x^2 \sin x + \cos x$ with respect to $x$.`}
        steps={[
          { label: 'Apply Product Rule to x²·sin x', content: String.raw`$(x^2 \sin x)' = (x^2)'\sin x + x^2(\sin x)' = 2x\sin x + x^2\cos x$.` },
          { label: 'Add derivative of cos x', content: String.raw`By linearity, $f'(x) = 2x\sin x + x^2\cos x - \sin x = (2x - 1)\sin x + x^2\cos x$.` },
        ]}
        answer={String.raw`$f'(x) = (2x - 1)\sin x + x^2\cos x$.`}
      />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1">
          <li>Every standard trig derivative formula requires <InlineMath math="x" /> in <strong className="text-white">radians</strong>; degrees introduce an extra <InlineMath math={String.raw`\pi/180`} /> factor (<InlineMath math={String.raw`\frac{d}{dx}\sin(x^\circ) = \frac{\pi}{180}\cos(x^\circ)`} />).</li>
          <li>Every &quot;co-&quot; trig function (<InlineMath math={String.raw`\cos, \cot, \csc`} />) carries a negative sign in its derivative.</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={5}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Radian limits give (sin x)' = cos x and (cos x)' = -sin x, from which quotient and reciprocal rules generate the derivatives of tan, cot, sec, and csc with their asymptote exclusions intact."
      />
    </div>
  );
};
