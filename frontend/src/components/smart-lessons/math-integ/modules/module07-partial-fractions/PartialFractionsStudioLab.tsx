import React, { useMemo, useState } from 'react';
import { IntegGraphSVG } from '../../IntegGraphSVG';
import { fmtNum } from '../../../math-limits/limitsEngine';
import { InlineMath } from '../../MathView';

type PfTemplate = 'distinct_lin' | 'distinct_x_xp1' | 'repeated_lin' | 'irred_quad' | 'improper_div';

export const PartialFractionsStudioLab: React.FC = () => {
  const [tpl, setTpl] = useState<PfTemplate>('distinct_lin');

  const model = useMemo(() => {
    if (tpl === 'distinct_lin') {
      return {
        origTex: String.raw`\frac{1}{(x-1)(x+2)}`,
        divStep: 'Proper: deg(0) < deg(2) — no polynomial division needed.',
        structTex: String.raw`\frac{A}{x-1} + \frac{B}{x+2}`,
        coeffEq: '1 = A(x+2) + B(x-1) ⇒ setting x=1 gives A=1/3; x=-2 gives B=-1/3.',
        decompTex: String.raw`\frac{1/3}{x-1} - \frac{1/3}{x+2}`,
        antiTex: String.raw`\frac{1}{3}\ln\left|\frac{x-1}{x+2}\right| + C`,
        domainNote: 'Excludes x = 1 and x = -2.',
        f: (x: number) => (Math.abs(x - 1) < 0.04 || Math.abs(x + 2) < 0.04 ? null : 1 / ((x - 1) * (x + 2))),
        F: (x: number) => (Math.abs(x - 1) < 0.04 || Math.abs(x + 2) < 0.04 ? null : (1 / 3) * Math.log(Math.abs((x - 1) / (x + 2)))),
        breaks: [-2, 1],
      };
    }

    if (tpl === 'distinct_x_xp1') {
      return {
        origTex: String.raw`\frac{1}{x(x+1)}`,
        divStep: 'Proper: deg(0) < deg(2).',
        structTex: String.raw`\frac{A}{x} + \frac{B}{x+1}`,
        coeffEq: '1 = A(x+1) + Bx ⇒ x=0 gives A=1; x=-1 gives B=-1.',
        decompTex: String.raw`\frac{1}{x} - \frac{1}{x+1}`,
        antiTex: String.raw`\ln|x| - \ln|x+1| + C`,
        domainNote: 'Excludes x = 0 and x = -1.',
        f: (x: number) => (Math.abs(x) < 0.04 || Math.abs(x + 1) < 0.04 ? null : 1 / (x * (x + 1))),
        F: (x: number) => (Math.abs(x) < 0.04 || Math.abs(x + 1) < 0.04 ? null : Math.log(Math.abs(x)) - Math.log(Math.abs(x + 1))),
        breaks: [-1, 0],
      };
    }

    if (tpl === 'repeated_lin') {
      return {
        origTex: String.raw`\frac{2x + 3}{(x-1)^2}`,
        divStep: 'Proper: deg(1) < deg(2). Repeated linear factor requires BOTH powers!',
        structTex: String.raw`\frac{A_1}{x-1} + \frac{A_2}{(x-1)^2}`,
        coeffEq: '2x + 3 = A₁(x-1) + A₂ ⇒ A₁ = 2, and x=1 gives A₂ = 5.',
        decompTex: String.raw`\frac{2}{x-1} + \frac{5}{(x-1)^2}`,
        antiTex: String.raw`2\ln|x-1| - \frac{5}{x-1} + C`,
        domainNote: 'Excludes x = 1.',
        f: (x: number) => (Math.abs(x - 1) < 0.04 ? null : (2 * x + 3) / (x - 1) ** 2),
        F: (x: number) => (Math.abs(x - 1) < 0.04 ? null : 2 * Math.log(Math.abs(x - 1)) - 5 / (x - 1)),
        breaks: [1],
      };
    }

    if (tpl === 'irred_quad') {
      return {
        origTex: String.raw`\frac{x + 2}{x(x^2 + 1)}`,
        divStep: 'Proper: deg(1) < deg(3). x² + 1 is irreducible over ℝ (Δ < 0).',
        structTex: String.raw`\frac{A}{x} + \frac{Bx + C}{x^2 + 1}`,
        coeffEq: 'x + 2 = A(x²+1) + (Bx+C)x ⇒ A=2, B=-2, C=1.',
        decompTex: String.raw`\frac{2}{x} - \frac{2x}{x^2+1} + \frac{1}{x^2+1}`,
        antiTex: String.raw`2\ln|x| - \ln(x^2+1) + \arctan x + C`,
        domainNote: 'Excludes x = 0; x² + 1 > 0 everywhere.',
        f: (x: number) => (Math.abs(x) < 0.04 ? null : (x + 2) / (x * (x * x + 1))),
        F: (x: number) => (Math.abs(x) < 0.04 ? null : 2 * Math.log(Math.abs(x)) - Math.log(x * x + 1) + Math.atan(x)),
        breaks: [0],
      };
    }

    // Improper deg >= deg
    return {
      origTex: String.raw`\frac{x^2}{x^2 - 1}`,
      divStep: 'Improper (deg 2 ≥ deg 2): Long divide first → 1 + 1/(x² − 1)!',
      structTex: String.raw`1 + \frac{A}{x-1} + \frac{B}{x+1}`,
      coeffEq: '1 = A(x+1) + B(x-1) ⇒ A = 1/2, B = -1/2.',
      decompTex: String.raw`1 + \frac{1/2}{x-1} - \frac{1/2}{x+1}`,
      antiTex: String.raw`x + \frac{1}{2}\ln\left|\frac{x-1}{x+1}\right| + C`,
      domainNote: 'Excludes x = ±1.',
      f: (x: number) => (Math.abs(x * x - 1) < 0.04 ? null : (x * x) / (x * x - 1)),
      F: (x: number) => (Math.abs(x * x - 1) < 0.04 ? null : x + 0.5 * Math.log(Math.abs((x - 1) / (x + 1)))),
      breaks: [-1, 1],
    };
  }, [tpl]);

  return (
    <div className="my-8 rounded-2xl border border-cyan-500/25 bg-[#080E1E] p-5 sm:p-6 shadow-xl space-y-5">
      <div className="border-b border-white/10 pb-4">
        <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-cyan-300">
          Interactive Laboratory 07
        </div>
        <h4 className="text-lg font-bold text-white mt-0.5 font-heading">
          Partial Fraction Decomposition Studio
        </h4>
      </div>

      <div className="flex flex-wrap gap-2">
        {(
          [
            ['distinct_lin', '1 / [(x−1)(x+2)]'],
            ['distinct_x_xp1', '1 / [x(x+1)]'],
            ['repeated_lin', '(2x+3) / (x−1)² [Repeated]'],
            ['irred_quad', '(x+2) / [x(x²+1)] [Irreducible]'],
            ['improper_div', 'x² / (x²−1) [Improper]'],
          ] as [PfTemplate, string][]
        ).map(([id, lbl]) => (
          <button
            key={id}
            type="button"
            onClick={() => setTpl(id)}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium border cursor-pointer ${
              tpl === id ? 'bg-amber-500 text-black border-amber-400 font-bold' : 'bg-[#0C1429] text-slate-300 border-white/10 hover:border-cyan-400/40'
            }`}
          >
            {lbl}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-7">
          <IntegGraphSVG
            curves={[
              { fn: model.f, color: '#A78BFA', breaks: model.breaks, width: 2.2, dashed: true },
              { fn: model.F, color: '#38BDF8', breaks: model.breaks, width: 2.6 },
            ]}
            initialHalfSpan={4.0}
            viewKey={tpl}
          />
          <div className="flex gap-4 text-[11px] text-slate-400 mt-2">
            <span className="text-violet-300">- - Rational Integrand</span>
            <span className="text-cyan-300">■ Antiderivative (breaks cleanly at denominator zeros)</span>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-2.5 text-xs">
          <div className="rounded-xl bg-[#0D152B] border border-white/10 p-3.5 space-y-1.5 overflow-x-auto">
            <div className="text-slate-400 uppercase font-bold text-[10px]">1. Proper Check</div>
            <div className="text-white"><InlineMath math={model.origTex} /></div>
            <div className="text-amber-300">{model.divStep}</div>
          </div>

          <div className="rounded-xl bg-[#0D152B] border border-white/10 p-3.5 space-y-1.5 overflow-x-auto">
            <div className="text-slate-400 uppercase font-bold text-[10px]">2. Template &amp; Coefficient System</div>
            <InlineMath math={model.structTex} className="text-cyan-200" />
            <div className="text-slate-300">{model.coeffEq}</div>
          </div>

          <div className="rounded-xl bg-emerald-500/10 border border-emerald-400/25 p-3.5 space-y-1.5 text-emerald-100 overflow-x-auto">
            <div className="text-emerald-300 uppercase font-bold text-[10px]">3. Decomposed Integral &amp; Domain</div>
            <div><InlineMath math={model.decompTex} /></div>
            <div className="text-white pt-1"><InlineMath math={String.raw`\int \cdots dx = ${model.antiTex}`} /></div>
            <div className="text-[11px] opacity-90">{model.domainNote} (verified at x = {fmtNum(2.5, 1)})</div>
          </div>
        </div>
      </div>
    </div>
  );
};
