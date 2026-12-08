import React from 'react';
import { Clock, BookMarked } from 'lucide-react';
import { InlineMath } from '../../MathView';
import { ModuleFooter } from '../../ModuleFooter';
import { FunctionAtlasLab } from './FunctionAtlasLab';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (index: number) => void;
}

interface AtlasRow {
  family: string;
  formulaTex: string;
  domainTex: string;
  continuousOnTex: string;
  excludedNote: string;
}

const ATLAS_ROWS: AtlasRow[] = [
  {
    family: 'Constant & Polynomial',
    formulaTex: String.raw`P(x) = \sum_{k=0}^n c_k x^k`,
    domainTex: String.raw`\mathbb{R}`,
    continuousOnTex: String.raw`\mathbb{R}`,
    excludedNote: 'No exclusions; polynomial limits at ±∞ grow with leading term.',
  },
  {
    family: 'Rational Function',
    formulaTex: String.raw`R(x) = \frac{P(x)}{Q(x)}`,
    domainTex: String.raw`\{x : Q(x) \neq 0\}`,
    continuousOnTex: String.raw`\{x : Q(x) \neq 0\}`,
    excludedNote: 'Common zeros of P, Q create removable holes; Q(a)=0≠P(a) creates infinite asymptotes.',
  },
  {
    family: 'Modulus',
    formulaTex: String.raw`|x|`,
    domainTex: String.raw`\mathbb{R}`,
    continuousOnTex: String.raw`\mathbb{R}`,
    excludedNote: 'Continuous everywhere; corner at x = 0.',
  },
  {
    family: 'Radical (Even Root)',
    formulaTex: String.raw`\sqrt{g(x)}`,
    domainTex: String.raw`\{x : g(x) \ge 0\}`,
    continuousOnTex: String.raw`\{x \in D_g : g(x) \ge 0\}`,
    excludedNote: 'One-sided continuous at boundary zeros where g(x) = 0.',
  },
  {
    family: 'Sine & Cosine',
    formulaTex: String.raw`\sin x, \; \cos x`,
    domainTex: String.raw`\mathbb{R}`,
    continuousOnTex: String.raw`\mathbb{R}`,
    excludedNote: 'Bounded in [-1, 1]; oscillatory without limit as x → ±∞.',
  },
  {
    family: 'Tangent & Secant',
    formulaTex: String.raw`\tan x, \; \sec x`,
    domainTex: String.raw`\mathbb{R} \setminus \{(2n+1)\tfrac{\pi}{2}\}`,
    continuousOnTex: String.raw`\mathbb{R} \setminus \{(2n+1)\tfrac{\pi}{2}\}`,
    excludedNote: 'Vertical asymptotes whenever cos(x) = 0.',
  },
  {
    family: 'Cotangent & Cosecant',
    formulaTex: String.raw`\cot x, \; \csc x`,
    domainTex: String.raw`\mathbb{R} \setminus \{n\pi\}`,
    continuousOnTex: String.raw`\mathbb{R} \setminus \{n\pi\}`,
    excludedNote: 'Vertical asymptotes whenever sin(x) = 0.',
  },
  {
    family: 'Exponential',
    formulaTex: String.raw`a^x \; (a>0)`,
    domainTex: String.raw`\mathbb{R}`,
    continuousOnTex: String.raw`\mathbb{R}`,
    excludedNote: 'Strictly positive; asymptotic to 0 on one side when a ≠ 1.',
  },
  {
    family: 'Logarithmic',
    formulaTex: String.raw`\log_a x \; (a>0, a\neq 1)`,
    domainTex: String.raw`(0, \infty)`,
    continuousOnTex: String.raw`(0, \infty)`,
    excludedNote: 'Vertical asymptote as x → 0+.',
  },
  {
    family: 'Arcsin & Arccos',
    formulaTex: String.raw`\arcsin x, \; \arccos x`,
    domainTex: String.raw`[-1, 1]`,
    continuousOnTex: String.raw`[-1, 1]`,
    excludedNote: 'Closed-interval continuity including one-sided limits at ±1.',
  },
  {
    family: 'Arctan & Arccot',
    formulaTex: String.raw`\arctan x, \; \operatorname{arccot} x`,
    domainTex: String.raw`\mathbb{R}`,
    continuousOnTex: String.raw`\mathbb{R}`,
    excludedNote: 'Horizontal asymptotes as x → ±∞.',
  },
  {
    family: 'Arcsec & Arccsc',
    formulaTex: String.raw`\operatorname{arcsec} x, \; \operatorname{arccsc} x`,
    domainTex: String.raw`(-\infty,-1]\cup[1,\infty)`,
    continuousOnTex: String.raw`(-\infty,-1]\cup[1,\infty)`,
    excludedNote: 'Middle band (-1, 1) excluded from real domain.',
  },
  {
    family: 'Floor & Fractional Part',
    formulaTex: String.raw`\lfloor x \rfloor, \; \{x\}`,
    domainTex: String.raw`\mathbb{R}`,
    continuousOnTex: String.raw`\mathbb{R} \setminus \mathbb{Z}`,
    excludedNote: 'Right-continuous at every integer; unit jump discontinuities across ℤ.',
  },
  {
    family: 'Signum',
    formulaTex: String.raw`\operatorname{sgn}(x)`,
    domainTex: String.raw`\mathbb{R}`,
    continuousOnTex: String.raw`\mathbb{R} \setminus \{0\}`,
    excludedNote: 'Jump discontinuity at x = 0: LHL = -1, f(0) = 0, RHL = +1.',
  },
];

export const Module09DetailedRead: React.FC<ModuleProps> = ({
  isCompleted,
  onToggleComplete,
  onNavigate,
}) => {
  return (
    <div className="space-y-8">
      <div className="rounded-2xl bg-gradient-to-br from-[#0F172E] via-[#0B1024] to-[#070A18] border border-cyan-500/20 p-6 sm:p-8 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            <BookMarked className="w-3.5 h-3.5" />
            Module 09 · Complete Continuity Reference Atlas
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            12 min read
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          Limits and Continuity Across Standard Function Families
        </h2>
        <p className="mt-3 text-[15px] sm:text-[15.5px] text-[#B7C6DE] leading-relaxed">
          Every standard elementary function is continuous on its natural domain — but discontinuities emerge cleanly wherever expressions are excluded, restricted to principal inverse branches, or defined piecewise across integer steps.
        </p>
      </div>

      {/* Section 1: Elementary Function Theorem */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 01 · Natural-Domain Continuity Principle
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-3">
          <p>
            A foundational theorem of single-variable analysis states that all <strong className="text-white">elementary functions</strong> (polynomials, rational functions, roots, trig, inverse trig, exponentials, logarithms, and compositions thereof) are continuous at every point inside their <strong className="text-white">natural domain</strong>. Consequently:
          </p>
          <ul className="list-disc pl-6 space-y-1.5">
            <li>
              To find discontinuities of <InlineMath math={String.raw`\tan x`} />, <InlineMath math={String.raw`\ln(x-2)`} />, or <InlineMath math={String.raw`\frac{1}{x^2-9}`} />, check points <strong className="text-rose-300">outside</strong> their domain where a nearby neighbourhood lies inside the domain.
            </li>
            <li>
              Even-root expressions like <InlineMath math={String.raw`\sqrt{x^2} = |x|`} /> reduce strictly to modulus rather than <InlineMath math="x" />, preserving continuity everywhere with a corner at zero.
            </li>
            <li>
              Non-elementary step functions (<InlineMath math={String.raw`\lfloor x \rfloor`} />, <InlineMath math={String.raw`\{x\}`} />, <InlineMath math={String.raw`\operatorname{sgn}(x)`} />) are defined on all of <InlineMath math={String.raw`\mathbb{R}`} /> yet fail continuity precisely at their step points (<InlineMath math={String.raw`\mathbb{Z}`} /> or <InlineMath math="0" />).
            </li>
          </ul>
        </div>
      </section>

      {/* Section 2: Master Reference Table */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 02 · Complete Continuity &amp; Domain Atlas Table
        </div>

        <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#080E1E]">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-white/10 bg-white/[0.03] text-cyan-300 uppercase text-[11px] tracking-wider">
                <th className="py-3 px-4">Family</th>
                <th className="py-3 px-4">Expression</th>
                <th className="py-3 px-4">Natural Domain</th>
                <th className="py-3 px-4">Continuity Set</th>
                <th className="py-3 px-4">Key Discontinuity / Limit Behaviour</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10 text-slate-300">
              {ATLAS_ROWS.map((row) => (
                <tr key={row.family} className="hover:bg-white/[0.02]">
                  <td className="py-3 px-4 font-semibold text-white whitespace-nowrap">{row.family}</td>
                  <td className="py-3 px-4 whitespace-nowrap text-cyan-200">
                    <InlineMath math={row.formulaTex} />
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap">
                    <InlineMath math={row.domainTex} />
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap text-emerald-300">
                    <InlineMath math={row.continuousOnTex} />
                  </td>
                  <td className="py-3 px-4 text-xs text-slate-300">{row.excludedNote}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 3: Composed Step Functions Pitfall */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          Section 03 · Subtle Behaviour in Composed Families
        </div>
        <div className="text-[15px] sm:text-[15.5px] text-[#CAD4E5] leading-[1.8] space-y-3">
          <p>
            When continuous functions feed into step functions such as <InlineMath math={String.raw`\lfloor f(x) \rfloor`} />, discontinuities can arise whenever <InlineMath math="f(x)" /> crosses an integer — even if <InlineMath math="x" /> itself is not an integer! Conversely, at local extrema where <InlineMath math="f(x)" /> approaches an integer <InlineMath math="n" /> strictly from the same side (for instance <InlineMath math="f(x) = n + x^2" /> at <InlineMath math="x = 0" />), both LHL and RHL of <InlineMath math={String.raw`\lfloor f(x) \rfloor`} /> stay equal to <InlineMath math="n" />, making the composite continuous at that tangent point!
          </p>
        </div>
      </section>

      <FunctionAtlasLab />

      <ModuleFooter
        currentIndex={8}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
        synthesis="Every elementary function is continuous on its natural domain; discontinuities among standard families occur either at excluded asymptotes/domain boundaries or at integer jumps of floor, fractional-part, and signum functions."
      />
    </div>
  );
};
