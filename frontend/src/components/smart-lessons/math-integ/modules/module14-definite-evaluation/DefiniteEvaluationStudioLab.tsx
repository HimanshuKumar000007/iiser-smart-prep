import React, { useMemo, useState } from 'react';
import { IntegGraphSVG } from '../../IntegGraphSVG';
import { evaluateSafeDefiniteIntegral } from '../../integEngine';
import { fmtNum } from '../../../math-limits/limitsEngine';
import { InlineMath } from '../../MathView';

type EvalPresetId = 'sub_2x_x2' | 'ibp_x_ex' | 'trig_sin2' | 'abs_split' | 'sing_trap';

export const DefiniteEvaluationStudioLab: React.FC = () => {
  const [preset, setPreset] = useState<EvalPresetId>('sub_2x_x2');

  const data = useMemo(() => {
    if (preset === 'sub_2x_x2') {
      return {
        tex: String.raw`\int_0^1 \frac{2x}{1 + x^2}\,dx \xrightarrow{u = 1+x^2} \int_1^2 \frac{1}{u}\,du = \ln 2`,
        f: (x: number) => (2 * x) / (1 + x * x),
        a: 0,
        b: 1,
        exactVal: Math.log(2),
        exactStr: 'ln 2 ≈ 0.69315',
        breaks: [] as number[],
        note: 'Method: Substitution transforming bounds cleanly x: 0→1 into u: 1→2.',
      };
    }
    if (preset === 'ibp_x_ex') {
      return {
        tex: String.raw`\int_0^1 x e^x\,dx = \bigl[e^x(x-1)\bigr]_0^1 = 0 - (-1) = 1`,
        f: (x: number) => x * Math.exp(x),
        a: 0,
        b: 1,
        exactVal: 1,
        exactStr: '1',
        breaks: [],
        note: 'Method: Integration by parts evaluated on boundary [0, 1].',
      };
    }
    if (preset === 'trig_sin2') {
      return {
        tex: String.raw`\int_0^{\pi/2} \sin^2 x\,dx = \left[\frac{x}{2} - \frac{\sin 2x}{4}\right]_0^{\pi/2} = \frac{\pi}{4}`,
        f: (x: number) => Math.sin(x) ** 2,
        a: 0,
        b: Math.PI / 2,
        exactVal: Math.PI / 4,
        exactStr: 'π/4 ≈ 0.78540',
        breaks: [],
        note: 'Method: Power-reduction or King reflection yields π/4.',
      };
    }
    if (preset === 'abs_split') {
      return {
        tex: String.raw`\int_{-1}^{1} |x|\,dx = \int_{-1}^{0}(-x)\,dx + \int_0^1 x\,dx = \frac{1}{2} + \frac{1}{2} = 1`,
        f: (x: number) => Math.abs(x),
        a: -1,
        b: 1,
        exactVal: 1,
        exactStr: '1',
        breaks: [],
        note: 'Absolute-value corner at x = 0 splits [-1, 1] into two smooth pieces.',
      };
    }
    // Singularity trap 1/x on [-1, 1]
    const safeCheck = evaluateSafeDefiniteIntegral((x) => (Math.abs(x) < 1e-4 ? null : 1 / x), -1, 1, [0]);
    return {
      tex: String.raw`\int_{-1}^{1} \frac{1}{x}\,dx \quad \text{has pole at } x = 0 \in [-1, 1]`,
      f: (x: number) => (Math.abs(x) < 1e-4 ? null : 1 / x),
      a: -1,
      b: 1,
      exactVal: null,
      exactStr: 'Undefined (Singular Interval)',
      breaks: [0],
      note: safeCheck.note,
    };
  }, [preset]);

  return (
    <div className="my-8 rounded-2xl border border-cyan-500/25 bg-[#080E1E] p-5 sm:p-6 shadow-xl space-y-5">
      <div className="border-b border-white/10 pb-4">
        <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-cyan-300">
          Interactive Laboratory 14
        </div>
        <h4 className="text-lg font-bold text-white mt-0.5 font-heading">
          Definite Integral Evaluation &amp; Singularity Guard Studio
        </h4>
      </div>

      <div className="flex flex-wrap gap-2">
        {(
          [
            ['sub_2x_x2', 'Substitution ∫₀¹ 2x/(1+x²)dx'],
            ['ibp_x_ex', 'IBP ∫₀¹ xeˣdx'],
            ['trig_sin2', 'Trig ∫₀^(π/2) sin²x dx'],
            ['abs_split', 'Piecewise ∫₋₁¹ |x| dx'],
            ['sing_trap', 'Singular Interval ∫₋₁¹ (1/x) dx'],
          ] as [EvalPresetId, string][]
        ).map(([k, lbl]) => (
          <button
            key={k}
            type="button"
            onClick={() => setPreset(k)}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium border cursor-pointer ${
              preset === k ? 'bg-amber-500 text-black border-amber-400 font-bold' : 'bg-[#0C1429] text-slate-300 border-white/10 hover:border-cyan-400/40'
            }`}
          >
            {lbl}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-7">
          <IntegGraphSVG
            curves={[{ fn: data.f, color: '#38BDF8', breaks: data.breaks, width: 2.6 }]}
            fillRegions={
              data.exactVal !== null
                ? [{ fnTop: data.f, fnBottom: () => 0, xStart: data.a, xEnd: data.b }]
                : []
            }
            initialHalfSpan={2.4}
            initialCenterX={preset === 'sing_trap' || preset === 'abs_split' ? 0 : 0.7}
            initialCenterY={preset === 'sing_trap' ? 0 : 1.0}
            viewKey={preset}
          />
        </div>

        <div className="lg:col-span-5 space-y-3 text-xs">
          <div className="rounded-xl bg-[#0D152B] border border-white/10 p-4 text-white overflow-x-auto">
            <InlineMath math={data.tex} />
          </div>

          <div
            className={`rounded-xl border p-4 space-y-1.5 ${
              data.exactVal === null
                ? 'bg-rose-500/10 border-rose-400/30 text-rose-100'
                : 'bg-emerald-500/10 border-emerald-400/25 text-emerald-100'
            }`}
          >
            <div className="font-bold uppercase tracking-wider">
              Value: {data.exactStr}
            </div>
            <div>{data.note}</div>
            {data.exactVal !== null && (
              <div className="font-mono text-[11px] opacity-85">
                Numeric check ≈ {fmtNum(data.exactVal, 5)}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
