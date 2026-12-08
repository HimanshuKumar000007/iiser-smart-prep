import React, { useState } from 'react';
import { InlineMath, BlockMath } from '../../MathView';

type FunctionFamily = 'polynomial' | 'rational' | 'trig' | 'exp-log' | 'inverse-trig';

export const FunctionContinuityAtlasLab: React.FC = () => {
  const [selectedFamily, setSelectedFamily] = useState<FunctionFamily>('rational');

  const info = {
    polynomial: {
      name: 'Polynomial Functions: P(x) = a_n xⁿ + ... + a₀',
      domain: '\\mathbb{R} \\; (-\\infty, \\infty)',
      continuity: 'Everywhere continuous on \\mathbb{R}. No holes, jumps, or asymptotes.',
      limitProperty: '\\lim_{x \\to a} P(x) = P(a) \\quad \\text{via direct substitution}',
      notes: 'Forms the foundational building block. Sums, differences, and products of polynomials are polynomials.',
      formula: 'P(x) = a_n x^n + a_{n-1} x^{n-1} + \\dots + a_1 x + a_0',
    },
    rational: {
      name: 'Rational Functions: R(x) = P(x) / Q(x)',
      domain: '\\{x \\in \\mathbb{R} : Q(x) \\neq 0\\}',
      continuity: 'Continuous at every single point in its domain. Discontinuous strictly at roots of Q(x).',
      limitProperty: 'If Q(a) = 0 and P(a) \\neq 0 \\implies \\text{vertical asymptote (infinite)}; if P(a)=0=Q(a) \\implies 0/0 \\text{ hole}.',
      notes: 'A rational function cannot have jump discontinuities; only removable holes or vertical asymptotes.',
      formula: 'R(x) = \\frac{P(x)}{Q(x)} = \\frac{a_p x^p + \\dots}{b_q x^q + \\dots}',
    },
    trig: {
      name: 'Trigonometric Functions: sin(x), cos(x), tan(x)',
      domain: '\\sin, \\cos: \\mathbb{R}; \\quad \\tan: \\mathbb{R} \\setminus \\left\\{(2k+1)\\frac{\\pi}{2}\\right\\}',
      continuity: 'sin(x) and cos(x) are everywhere continuous on \\mathbb{R}. tan(x) is continuous on each open branch.',
      limitProperty: '\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1, \\quad \\lim_{x \\to 0} \\frac{\\tan x}{x} = 1, \\quad \\lim_{x \\to 0} \\frac{1 - \\cos x}{x^2} = \\frac{1}{2}',
      notes: 'Periodicity ensures repeating continuity patterns. tan(x) has infinite vertical asymptotes at odd multiples of π/2.',
      formula: '\\tan x = \\frac{\\sin x}{\\cos x}, \\quad \\cot x = \\frac{\\cos x}{\\sin x}',
    },
    'exp-log': {
      name: 'Exponential & Logarithmic: a^x, e^x, ln(x)',
      domain: 'e^x: \\mathbb{R}; \\quad \\ln(x): (0, \\infty)',
      continuity: 'Both e^x and ln(x) are strictly continuous across their entire natural domains.',
      limitProperty: '\\lim_{x \\to -\\infty} e^x = 0, \\quad \\lim_{x \\to 0^+} \\ln x = -\\infty, \\quad \\lim_{x \\to 0} \\frac{e^x - 1}{x} = 1',
      notes: 'e^x and ln(x) are continuous bijections that are mutual inverses reflected across the line y = x.',
      formula: 'e^x \\iff \\ln x, \\quad \\lim_{x \\to \\infty} \\frac{\\ln x}{x^p} = 0 \\; (p > 0)',
    },
    'inverse-trig': {
      name: 'Inverse Trigonometric: arcsin(x), arctan(x)',
      domain: '\\arcsin, \\arccos: [-1, 1]; \\quad \\arctan: \\mathbb{R}',
      continuity: 'arcsin(x) is continuous on closed interval [-1, 1]; arctan(x) is continuous everywhere on \\mathbb{R}.',
      limitProperty: '\\lim_{x \\to 0} \\frac{\\arcsin x}{x} = 1, \\quad \\lim_{x \\to 0} \\frac{\\arctan x}{x} = 1, \\quad \\lim_{x \\to \\pm\\infty} \\arctan x = \\pm \\frac{\\pi}{2}',
      notes: 'Bounded ranges: arcsin ∈ [-π/2, π/2], arccos ∈ [0, π], arctan ∈ (-π/2, π/2). Horizontal asymptotes at ±π/2.',
      formula: '-\\frac{\\pi}{2} < \\arctan x < \\frac{\\pi}{2}',
    },
  }[selectedFamily];

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-cyan-500/25 space-y-4">
      {/* Header and Toggle Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
            Module 09 Lab: Function Families Continuity Atlas
          </span>
          <h4 className="text-sm font-bold text-white font-heading">
            Domain-Aware Continuity &amp; Asymptotic Profile Matrix
          </h4>
        </div>

        <div className="flex flex-wrap gap-1 p-1 bg-black/40 rounded-xl border border-white/10">
          {(
            [
              ['polynomial', 'Polynomial'],
              ['rational', 'Rational P/Q'],
              ['trig', 'Trigonometric'],
              ['exp-log', 'Exp & Log'],
              ['inverse-trig', 'Inverse Trig'],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              onClick={() => setSelectedFamily(key as FunctionFamily)}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono transition cursor-pointer ${
                selectedFamily === key
                  ? 'bg-cyan-500/25 text-cyan-200 border border-cyan-500/40 font-bold'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Structured Family Profile Card */}
      <div className="p-4 rounded-xl bg-[#090D22] border border-white/10 space-y-3 font-mono text-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-2">
          <span className="text-sm font-bold text-amber-300 font-heading">{info.name}</span>
          <span className="text-[11px] text-cyan-300 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">
            Natural Domain: <InlineMath math={info.domain} />
          </span>
        </div>

        <div className="p-2.5 rounded-lg bg-black/60 text-center font-mono text-cyan-200 text-xs overflow-x-auto">
          <BlockMath math={info.formula} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[11px]">
          <div className="p-3 rounded-lg bg-white/[0.02] border border-white/5 space-y-1">
            <span className="text-emerald-400 font-bold block">Continuity Assessment:</span>
            <p className="text-slate-300 font-sans leading-relaxed">
              <InlineMath math={info.continuity} />
            </p>
          </div>

          <div className="p-3 rounded-lg bg-white/[0.02] border border-white/5 space-y-1">
            <span className="text-cyan-400 font-bold block">Key Limit Properties:</span>
            <p className="text-slate-300 font-sans leading-relaxed">
              <InlineMath math={info.limitProperty} />
            </p>
          </div>
        </div>

        <div className="p-2.5 rounded-lg bg-black/40 border border-white/5 text-[11px] text-white/80 font-sans">
          <strong className="text-amber-400 font-mono">Exam Note: </strong>
          {info.notes}
        </div>
      </div>
    </div>
  );
};
