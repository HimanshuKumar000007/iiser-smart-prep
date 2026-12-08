import React from 'react';
import { Clock, Waves, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { ModuleFooter } from '../../ModuleFooter';
import { TrigAntiderivStudioLab } from './TrigAntiderivStudioLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module03DetailedRead: React.FC<ModuleProps> = ({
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
            Module 03 • Standard Trigonometric Integrals
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            12 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Trigonometric Integration — Reversing Standard Trigonometric Derivatives
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          Reversing all six trigonometric derivatives gives six direct formulas in radians — while logarithmic derivative tricks unlock the integrals of <InlineMath math={String.raw`\tan x, \cot x, \sec x`} />, and <InlineMath math={String.raw`\csc x`} /> cleanly.
        </p>
      </div>

      {/* Section 01: Six Derivative Reversals + Linear Argument Scaling */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Direct Derivative Reversals &amp; Linear Arguments (ax + b)
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <BlockMath
            math={String.raw`\begin{aligned}
\int \sin x\,dx &= -\cos x + C, & \int \cos x\,dx &= \sin x + C, \\
\int \sec^2 x\,dx &= \tan x + C, & \int \csc^2 x\,dx &= -\cot x + C, \\
\int \sec x\tan x\,dx &= \sec x + C, & \int \csc x\cot x\,dx &= -\csc x + C.
\end{aligned}`}
          />
          <p>
            For scaled linear arguments <InlineMath math="ax + b" /> (<InlineMath math={String.raw`a \neq 0`} />), dividing by <InlineMath math="a" /> cancels the Chain Rule factor <InlineMath math="a" /> upon differentiating: <InlineMath math={String.raw`\boxed{\int\sin(ax+b)\,dx = -\frac{\cos(ax+b)}{a} + C}`} />, <InlineMath math={String.raw`\boxed{\int\cos(ax+b)\,dx = \frac{\sin(ax+b)}{a} + C}`} />, and <InlineMath math={String.raw`\boxed{\int\sec^2(ax+b)\,dx = \frac{\tan(ax+b)}{a} + C}`} /> (whereas <InlineMath math="a = 0" /> simplifies to integrating a constant!).
          </p>
        </div>
      </section>

      {/* Section 02: Logarithmic Derivations of tan, cot, sec, csc */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Logarithmic Derivations of tan(x), cot(x), sec(x) &amp; csc(x)
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>Recognizing the numerator as the derivative of the denominator (or after multiplying top and bottom by a clever sum):</p>
          <BlockMath
            math={String.raw`\begin{aligned}
\int \tan x\,dx &= \int \frac{\sin x}{\cos x}\,dx = \int \frac{-(\cos x)'}{\cos x}\,dx = \boxed{-\ln|\cos x| + C} = \ln|\sec x| + C \\
\int \cot x\,dx &= \int \frac{\cos x}{\sin x}\,dx = \boxed{\ln|\sin x| + C} \\
\int \sec x\,dx &= \int \frac{\sec x(\sec x + \tan x)}{\sec x + \tan x}\,dx = \boxed{\ln|\sec x + \tan x| + C} \\
\int \csc x\,dx &= \int \frac{\csc x(\csc x - \cot x)}{\csc x - \cot x}\,dx = \boxed{\ln|\csc x - \cot x| + C}
\end{aligned}`}
          />
          <p className="text-sm text-white/80">
            Notice why multiplying <InlineMath math={String.raw`\sec x`} /> by <InlineMath math={String.raw`(\sec x + \tan x)/(\sec x + \tan x)`} /> works: <InlineMath math={String.raw`(\sec x + \tan x)' = \sec x\tan x + \sec^2 x`} />, which equals the exact numerator! All formulas hold on connected intervals avoiding <InlineMath math={String.raw`\cos x = 0`} /> (<InlineMath math={String.raw`\tan, \sec`} />) or <InlineMath math={String.raw`\sin x = 0`} /> (<InlineMath math={String.raw`\cot, \csc`} />).
          </p>
        </div>
      </section>

      <TrigAntiderivStudioLab />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1">
          <li>Sign reversal: <InlineMath math={String.raw`(\cos x)' = -\sin x`} />, so <InlineMath math={String.raw`\int \sin x\,dx = -\cos x + C`} /> while <InlineMath math={String.raw`\int \cos x\,dx = +\sin x + C`} />.</li>
          <li>Always retain <InlineMath math={String.raw`|\cdot|`} /> inside logarithmic trig antiderivatives and divide by inner coefficient <InlineMath math="a" /> for <InlineMath math="(ax+b)" />.</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={2}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Standard trig derivatives invert into six elementary antiderivatives, while log-derivative structures give exact formulas for tan, cot, sec, and csc on singularity-free intervals."
      />
    </div>
  );
};
