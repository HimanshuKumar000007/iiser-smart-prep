import React, { useMemo, useState } from 'react';
import { IntegGraphSVG } from '../../IntegGraphSVG';
import { analyzeQuadraticDenominator } from '../../integEngine';
import { fmtNum } from '../../../math-limits/limitsEngine';
import { InlineMath } from '../../MathView';

type StdFamily = 'atan' | 'diff_sq' | 'asin' | 'rad_sum' | 'quad_comp';

export const StandardIntegralsStudioLab: React.FC = () => {
  const [family, setFamily] = useState<StdFamily>('atan');
  const [paramA, setParamA] = useState<number>(2);
  const [qA, setQA] = useState<number>(1);
  const [qB, setQB] = useState<number>(2);
  const [qC, setQC] = useState<number>(5);

  const info = useMemo(() => {
    const a = Math.max(0.5, paramA);
    if (family === 'atan') {
      return {
        tex: String.raw`\int \frac{dx}{x^2 + ${fmtNum(a, 1)}^2} = \frac{1}{${fmtNum(a, 1)}}\arctan\frac{x}{${fmtNum(a, 1)}} + C`,
        domainNote: 'Defined & smooth for all real x ∈ ℝ.',
        f: (x: number) => 1 / (x * x + a * a),
        F: (x: number) => Math.atan(x / a) / a,
        breaks: [] as number[],
      };
    }
    if (family === 'diff_sq') {
      return {
        tex: String.raw`\int \frac{dx}{x^2 - ${fmtNum(a, 1)}^2} = \frac{1}{${fmtNum(2 * a, 1)}}\ln\left|\frac{x-${fmtNum(a, 1)}}{x+${fmtNum(a, 1)}}\right| + C`,
        domainNote: `Excludes denominator zeros x = ±${fmtNum(a, 1)}.`,
        f: (x: number) => (Math.abs(x * x - a * a) < 0.04 ? null : 1 / (x * x - a * a)),
        F: (x: number) => (Math.abs(x * x - a * a) < 0.04 ? null : Math.log(Math.abs((x - a) / (x + a))) / (2 * a)),
        breaks: [-a, a],
      };
    }
    if (family === 'asin') {
      return {
        tex: String.raw`\int \frac{dx}{\sqrt{${fmtNum(a, 1)}^2 - x^2}} = \arcsin\frac{x}{${fmtNum(a, 1)}} + C`,
        domainNote: `Strictly real interior |x| < ${fmtNum(a, 1)}.`,
        f: (x: number) => (a * a - x * x > 0.02 ? 1 / Math.sqrt(a * a - x * x) : null),
        F: (x: number) => (Math.abs(x) <= a ? Math.asin(Math.max(-1, Math.min(1, x / a))) : null),
        breaks: [-a, a],
      };
    }
    if (family === 'rad_sum') {
      return {
        tex: String.raw`\int \sqrt{${fmtNum(a, 1)}^2 - x^2}\,dx = \frac{x}{2}\sqrt{${fmtNum(a, 1)}^2 - x^2} + \frac{${fmtNum(a, 1)}^2}{2}\arcsin\frac{x}{${fmtNum(a, 1)}} + C`,
        domainNote: `Closed semicircle domain [-${fmtNum(a, 1)}, ${fmtNum(a, 1)}].`,
        f: (x: number) => (a * a - x * x >= 0 ? Math.sqrt(a * a - x * x) : null),
        F: (x: number) =>
          Math.abs(x) <= a
            ? 0.5 * x * Math.sqrt(Math.max(0, a * a - x * x)) + 0.5 * a * a * Math.asin(x / a)
            : null,
        breaks: [-a, a],
      };
    }

    // Quadratic completing square
    const safeA = qA === 0 ? 1 : qA;
    const qa = analyzeQuadraticDenominator(safeA, qB, qC);
    const h = qa.vertexH;
    const k = qa.constantShiftK;
    const shiftTex = h >= 0 ? `(x + ${fmtNum(h, 2)})^2` : `(x - ${fmtNum(Math.abs(h), 2)})^2`;
    let antiStr = '';
    if (qa.caseLabel === 'irreducible_arctan') {
      const m = Math.sqrt(Math.max(1e-6, k));
      antiStr = String.raw`\frac{1}{${fmtNum(safeA * m, 2)}}\arctan\frac{x + ${fmtNum(h, 2)}}{${fmtNum(m, 2)}} + C`;
    } else if (qa.caseLabel === 'repeated_linear') {
      antiStr = String.raw`-\frac{1}{${fmtNum(safeA, 2)}(x + ${fmtNum(h, 2)})} + C`;
    } else {
      const m = Math.sqrt(Math.max(1e-6, -k));
      antiStr = String.raw`\frac{1}{${fmtNum(2 * safeA * m, 2)}}\ln\left|\frac{x + ${fmtNum(h - m, 2)}}{x + ${fmtNum(h + m, 2)}}\right| + C`;
    }
    return {
      tex: String.raw`\int \frac{dx}{${fmtNum(safeA, 1)}[${shiftTex} ${k >= 0 ? '+' : '-'} ${fmtNum(Math.abs(k), 2)}]} = ${antiStr}`,
      domainNote: qa.summary,
      f: (x: number) => {
        const d = safeA * x * x + qB * x + qC;
        return Math.abs(d) < 0.03 ? null : 1 / d;
      },
      F: (x: number) => {
        if (qa.caseLabel === 'irreducible_arctan') {
          const m = Math.sqrt(Math.max(1e-6, k));
          return Math.atan((x + h) / m) / (safeA * m);
        }
        if (qa.caseLabel === 'repeated_linear') {
          return Math.abs(x + h) < 0.03 ? null : -1 / (safeA * (x + h));
        }
        const m = Math.sqrt(Math.max(1e-6, -k));
        if (Math.abs((x + h) ** 2 - m * m) < 0.03) return null;
        return Math.log(Math.abs((x + h - m) / (x + h + m))) / (2 * safeA * m);
      },
      breaks: qa.caseLabel === 'irreducible_arctan' ? [] : [-h - Math.sqrt(Math.max(0, -k)), -h + Math.sqrt(Math.max(0, -k))],
    };
  }, [family, paramA, qA, qB, qC]);

  return (
    <div className="my-8 rounded-2xl border border-cyan-500/25 bg-[#080E1E] p-5 sm:p-6 shadow-xl space-y-5">
      <div className="border-b border-white/10 pb-4">
        <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-cyan-300">
          Interactive Laboratory 09
        </div>
        <h4 className="text-lg font-bold text-white mt-0.5 font-heading">
          Standard Integral Recognition Studio
        </h4>
      </div>

      <div className="flex flex-wrap gap-2">
        {(
          [
            ['atan', '1 / (x² + a²)'],
            ['diff_sq', '1 / (x² − a²)'],
            ['asin', '1 / √(a² − x²)'],
            ['rad_sum', '√(a² − x²)'],
            ['quad_comp', 'Complete Square 1/(Ax²+Bx+C)'],
          ] as [StdFamily, string][]
        ).map(([k, lbl]) => (
          <button
            key={k}
            type="button"
            onClick={() => setFamily(k)}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium border cursor-pointer ${
              family === k ? 'bg-amber-500 text-black border-amber-400 font-bold' : 'bg-[#0C1429] text-slate-300 border-white/10 hover:border-cyan-400/40'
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
              { fn: info.f, color: '#A78BFA', breaks: info.breaks, width: 2.2, dashed: true },
              { fn: info.F, color: '#38BDF8', breaks: info.breaks, width: 2.6 },
            ]}
            initialHalfSpan={4.0}
            viewKey={`${family}-${paramA}-${qA}-${qB}-${qC}`}
          />
        </div>

        <div className="lg:col-span-5 space-y-3 text-xs">
          <div className="rounded-xl bg-[#0D152B] border border-white/10 p-4 text-white overflow-x-auto">
            <InlineMath math={info.tex} />
          </div>

          {family !== 'quad_comp' ? (
            <div className="rounded-xl bg-[#0D152B] border border-white/10 p-4 space-y-1.5">
              <div className="flex justify-between">
                <span>Parameter a (&gt; 0)</span>
                <span className="font-mono text-amber-300">{fmtNum(paramA, 1)}</span>
              </div>
              <input type="range" min={1} max={4} step={0.5} value={paramA} onChange={(e) => setParamA(parseFloat(e.target.value))} className="w-full accent-amber-400" />
            </div>
          ) : (
            <div className="rounded-xl bg-[#0D152B] border border-white/10 p-4 grid grid-cols-3 gap-2">
              {[
                ['A', qA, setQA],
                ['B', qB, setQB],
                ['C', qC, setQC],
              ].map(([lbl, v, setter]) => (
                <div key={lbl as string}>
                  <label className="text-slate-400 block mb-1">{lbl as string}</label>
                  <input type="number" step={1} value={v as number} onChange={(e) => (setter as React.Dispatch<React.SetStateAction<number>>)(Number(e.target.value) || 0)} className="w-full px-2 py-1 rounded-lg bg-[#070C1A] border border-white/15 text-white font-mono" />
                </div>
              ))}
            </div>
          )}

          <div className="rounded-xl bg-cyan-500/10 border border-cyan-400/25 p-3.5 text-cyan-100 leading-relaxed">
            <strong>Domain &amp; Discriminant:</strong> {info.domainNote}
          </div>
        </div>
      </div>
    </div>
  );
};
