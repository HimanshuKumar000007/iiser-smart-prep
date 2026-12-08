import React from 'react';
import { Clock, RefreshCw, AlertTriangle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';
import { ModuleFooter } from '../../ModuleFooter';
import { InverseTrigReflectionLab } from './InverseTrigReflectionLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

export const Module07DetailedRead: React.FC<ModuleProps> = ({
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
            Module 07 • Inverse Trigonometric Derivatives
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            12 min read
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
          Inverse Functions, Reciprocal Slopes and Principal Branches
        </h1>
        <p className="mt-3 text-[15px] text-[#A6B4D0] leading-relaxed">
          Reflecting a curve across <InlineMath math="y = x" /> swaps rise and run, turning tangent slope <InlineMath math="m" /> into its reciprocal <InlineMath math="1/m" /> — unlocking clean algebraic derivatives for all six inverse trigonometric functions.
        </p>
      </div>

      {/* Section 01: Inverse Function Derivative Proof */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 • Noncircular Derivation of the Inverse Function Derivative
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Suppose <InlineMath math="f" /> is strictly monotonic and continuous on an interval containing <InlineMath math="b = f^{-1}(a)" />, with <InlineMath math={String.raw`f'(b) \neq 0`} />. Because <InlineMath math="f^{-1}" /> is continuous and strictly monotonic, letting <InlineMath math="y = f^{-1}(x)" /> means <InlineMath math={String.raw`x \neq a \iff y \neq b`} /> and <InlineMath math={String.raw`x \to a \implies y \to b`} />:
          </p>
          <BlockMath
            math={String.raw`(f^{-1})'(a) = \lim_{x \to a} \frac{f^{-1}(x) - f^{-1}(a)}{x - a} = \lim_{y \to b} \frac{y - b}{f(y) - f(b)} = \frac{1}{\lim_{y\to b} \frac{f(y)-f(b)}{y-b}} = \boxed{\frac{1}{f'(f^{-1}(a))}}.`}
          />
        </div>
      </section>

      {/* Section 02: Deriving All Six Inverse Trig Formulas */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 font-heading">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 • Standard Principal-Branch Formulas &amp; Derivations
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-4">
          <p>
            Using NCERT principal branches (matching our Trigonometry &amp; Inverse Trigonometry chapter):
          </p>
          <ul className="list-disc pl-6 space-y-2 text-sm">
            <li>
              <strong className="text-white">Arcsine &amp; Arccosine:</strong> For <InlineMath math={String.raw`y = \arcsin x \in (-\frac{\pi}{2}, \frac{\pi}{2})`} />, <InlineMath math={String.raw`\cos y > 0`} />, so <InlineMath math={String.raw`\cos y = +\sqrt{1 - x^2}`} /> and <InlineMath math={String.raw`\frac{d}{dx}\arcsin x = \frac{1}{\sqrt{1 - x^2}}`} /> on <InlineMath math="(-1, 1)" />. For <InlineMath math={String.raw`\arccos x \in (0, \pi)`} />, <InlineMath math={String.raw`\sin y > 0`} />, yielding <InlineMath math={String.raw`-\frac{1}{\sqrt{1 - x^2}}`} />.
            </li>
            <li>
              <strong className="text-white">Arctan &amp; Arccot:</strong> With <InlineMath math={String.raw`y = \arctan x \in (-\frac{\pi}{2}, \frac{\pi}{2})`} />, <InlineMath math={String.raw`\sec^2 y = 1 + \tan^2 y = 1 + x^2`} /> gives <InlineMath math={String.raw`\frac{1}{1+x^2}`} /> on all <InlineMath math={String.raw`\mathbb{R}`} />; using decreasing <InlineMath math={String.raw`\operatorname{arccot} x = \frac{\pi}{2} - \arctan x \in (0, \pi)`} /> gives <InlineMath math={String.raw`-\frac{1}{1+x^2}`} />.
            </li>
            <li>
              <strong className="text-white">Arcsecant &amp; Arccosecant (<InlineMath math="|x|" /> essential!):</strong> For <InlineMath math={String.raw`y = \operatorname{arcsec} x \in [0, \frac{\pi}{2}) \cup (\frac{\pi}{2}, \pi]`} />, <InlineMath math={String.raw`\sec y = x`} /> and <InlineMath math={String.raw`f'(y) = \sec y \tan y`} />. Notice <InlineMath math={String.raw`\sec y`} /> and <InlineMath math={String.raw`\tan y`} /> have the <strong className="text-amber-300">same sign</strong> in Quadrants I (<InlineMath math="+,+" />) and II (<InlineMath math="-,-" />), so <InlineMath math={String.raw`\sec y \tan y = |x|\sqrt{x^2 - 1} > 0`} /> for all <InlineMath math="|x| > 1" />! Thus <InlineMath math={String.raw`\operatorname{arcsec}'(-2) = \frac{1}{2\sqrt{3}} > 0`} />, not negative!
            </li>
          </ul>
          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#080E1E]">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-white/10 bg-white/[0.03] text-cyan-300 uppercase text-[11px]">
                  <th className="py-3 px-4">Function</th>
                  <th className="py-3 px-4">Derivative</th>
                  <th className="py-3 px-4">Principal Range</th>
                  <th className="py-3 px-4">Finite-Derivative Domain</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-slate-300">
                <tr><td className="py-2.5 px-4"><InlineMath math={String.raw`\arcsin x`} /></td><td className="py-2.5 px-4"><InlineMath math={String.raw`\frac{1}{\sqrt{1-x^2}}`} /></td><td className="py-2.5 px-4"><InlineMath math={String.raw`[-\frac{\pi}{2}, \frac{\pi}{2}]`} /></td><td className="py-2.5 px-4"><InlineMath math="(-1, 1)" /></td></tr>
                <tr><td className="py-2.5 px-4"><InlineMath math={String.raw`\arccos x`} /></td><td className="py-2.5 px-4"><InlineMath math={String.raw`-\frac{1}{\sqrt{1-x^2}}`} /></td><td className="py-2.5 px-4"><InlineMath math={String.raw`[0, \pi]`} /></td><td className="py-2.5 px-4"><InlineMath math="(-1, 1)" /></td></tr>
                <tr><td className="py-2.5 px-4"><InlineMath math={String.raw`\arctan x`} /></td><td className="py-2.5 px-4"><InlineMath math={String.raw`\frac{1}{1+x^2}`} /></td><td className="py-2.5 px-4"><InlineMath math={String.raw`(-\frac{\pi}{2}, \frac{\pi}{2})`} /></td><td className="py-2.5 px-4"><InlineMath math={String.raw`\mathbb{R}`} /></td></tr>
                <tr><td className="py-2.5 px-4"><InlineMath math={String.raw`\operatorname{arccot} x`} /></td><td className="py-2.5 px-4"><InlineMath math={String.raw`-\frac{1}{1+x^2}`} /></td><td className="py-2.5 px-4"><InlineMath math={String.raw`(0, \pi)`} /></td><td className="py-2.5 px-4"><InlineMath math={String.raw`\mathbb{R}`} /></td></tr>
                <tr><td className="py-2.5 px-4"><InlineMath math={String.raw`\operatorname{arcsec} x`} /></td><td className="py-2.5 px-4 text-emerald-300"><InlineMath math={String.raw`\frac{1}{|x|\sqrt{x^2-1}}`} /></td><td className="py-2.5 px-4"><InlineMath math={String.raw`[0,\pi]\setminus\{\frac{\pi}{2}\}`} /></td><td className="py-2.5 px-4"><InlineMath math="|x| > 1" /></td></tr>
                <tr><td className="py-2.5 px-4"><InlineMath math={String.raw`\operatorname{arccsc} x`} /></td><td className="py-2.5 px-4 text-emerald-300"><InlineMath math={String.raw`-\frac{1}{|x|\sqrt{x^2-1}}`} /></td><td className="py-2.5 px-4"><InlineMath math={String.raw`[-\frac{\pi}{2},\frac{\pi}{2}]\setminus\{0\}`} /></td><td className="py-2.5 px-4"><InlineMath math="|x| > 1" /></td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <InverseTrigReflectionLab />

      <div className="rounded-2xl bg-rose-500/5 border border-rose-500/20 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-400">
          <AlertTriangle className="w-4 h-4" />
          Common IISER IAT Conceptual Traps
        </div>
        <ul className="list-disc pl-5 text-sm text-[#CAD4E5] space-y-1">
          <li>Never drop the modulus <InlineMath math="|x|" /> in <InlineMath math={String.raw`(\operatorname{arcsec} x)'`} /> or <InlineMath math={String.raw`(\operatorname{arccsc} x)'`} />: for <InlineMath math="x = -2" />, <InlineMath math={String.raw`\operatorname{arcsec}'(-2) = +\frac{1}{2\sqrt{3}}`} />.</li>
          <li><InlineMath math={String.raw`\arcsin x`} /> is defined at <InlineMath math={String.raw`x = \pm 1`} />, yet its finite derivative exists strictly on <InlineMath math="(-1, 1)" /> because tangents turn vertical at <InlineMath math={String.raw`\pm 1`} />.</li>
        </ul>
      </div>

      <ModuleFooter
        currentIndex={6}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Reflecting f across y = x makes (f⁻¹)'(x) = 1/f'(f⁻¹(x)). Principal branches determine exact derivative signs and domains — including the mandatory |x| factor in arcsec and arccsc."
      />
    </div>
  );
};
