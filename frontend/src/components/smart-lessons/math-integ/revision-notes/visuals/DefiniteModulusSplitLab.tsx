import React, { useMemo, useState } from 'react';
import { InlineMath, BlockMath } from '../../MathView';
import { IntegGraphSVG } from '../../IntegGraphSVG';
import { evaluateSafeDefiniteIntegral } from '../../integEngine';

type ModPresetKey = 'abs-linear' | 'abs-quad' | 'abs-sin' | 'floor' | 'pole-trap';

interface ModPreset {
  label: string;
  integralLatex: string;
  splitLatex: string;
  a: number;
  b: number;
  rawFn: (x: number) => number | null;
  absFn: (x: number) => number | null;
  splitPoints: number[];
  poles: number[];
  exactNote: string;
  halfSpan: number;
  centerX: number;
  centerY: number;
}

const MOD_PRESETS: Record<ModPresetKey, ModPreset> = {
  'abs-linear': {
    label: '|x − 1| on [−1, 3]',
    integralLatex: String.raw`\int_{-1}^3 |x - 1|\,dx`,
    splitLatex: String.raw`\int_{-1}^1 (1 - x)\,dx + \int_1^3 (x - 1)\,dx = 2 + 2 = 4`,
    a: -1,
    b: 3,
    rawFn: (x) => x - 1,
    absFn: (x) => Math.abs(x - 1),
    splitPoints: [1],
    poles: [],
    exactNote: 'Net ∫(x−1)dx = 0, but ∫|x−1|dx splits at x = 1 giving 2 + 2 = 4.',
    halfSpan: 2.8,
    centerX: 1,
    centerY: 0.8,
  },
  'abs-quad': {
    label: '|x² − 2x| on [0, 3]',
    integralLatex: String.raw`\int_0^3 |x^2 - 2x|\,dx`,
    splitLatex: String.raw`\int_0^2 (2x - x^2)\,dx + \int_2^3 (x^2 - 2x)\,dx = \frac{4}{3} + \frac{4}{3} = \frac{8}{3}`,
    a: 0,
    b: 3,
    rawFn: (x) => x * x - 2 * x,
    absFn: (x) => Math.abs(x * x - 2 * x),
    splitPoints: [2],
    poles: [],
    exactNote: 'Integrand changes sign at root x = 2: negative lobe on (0, 2) flips upward.',
    halfSpan: 2.5,
    centerX: 1.5,
    centerY: 1.0,
  },
  'abs-sin': {
    label: '|sin x| on [0, 2π]',
    integralLatex: String.raw`\int_0^{2\pi} |\sin x|\,dx`,
    splitLatex: String.raw`\int_0^\pi \sin x\,dx + \int_\pi^{2\pi} (-\sin x)\,dx = 2 + 2 = 4`,
    a: 0,
    b: 2 * Math.PI,
    rawFn: (x) => Math.sin(x),
    absFn: (x) => Math.abs(Math.sin(x)),
    splitPoints: [Math.PI],
    poles: [],
    exactNote: 'Signed ∫ sin x dx = 0, whereas non-cancelling ∫|sin x|dx = 4.',
    halfSpan: 4.1,
    centerX: Math.PI,
    centerY: 0.2,
  },
  floor: {
    label: '⌊x⌋ on [0, 3.4]',
    integralLatex: String.raw`\int_0^{3.4} \lfloor x \rfloor\,dx`,
    splitLatex: String.raw`\int_0^1 0\,dx + \int_1^2 1\,dx + \int_2^3 2\,dx + \int_3^{3.4} 3\,dx = 0 + 1 + 2 + 1.2 = 4.2`,
    a: 0,
    b: 3.4,
    rawFn: (x) => Math.floor(x),
    absFn: (x) => Math.abs(Math.floor(x)),
    splitPoints: [1, 2, 3],
    poles: [],
    exactNote: 'Split at every integer break (1, 2, 3) plus exact fractional tail (3.4 − 3)×3 = 1.2.',
    halfSpan: 2.4,
    centerX: 1.7,
    centerY: 1.4,
  },
  'pole-trap': {
    label: '1/x² on [−1, 1] (Trap!)',
    integralLatex: String.raw`\int_{-1}^1 \frac{1}{x^2}\,dx`,
    splitLatex: String.raw`\text{DIVERGES at pole } x = 0 \quad (\text{DO NOT write } [-1/x]_{-1}^1 = -2!)`,
    a: -1,
    b: 1,
    rawFn: (x) => (Math.abs(x) < 0.05 ? null : 1 / (x * x)),
    absFn: (x) => (Math.abs(x) < 0.05 ? null : 1 / (x * x)),
    splitPoints: [],
    poles: [0],
    exactNote: 'Since 1/x² > 0 everywhere, −2 is absurd! FTC cannot bridge an internal infinite pole.',
    halfSpan: 2.2,
    centerX: 0,
    centerY: 2.0,
  },
};

export const DefiniteModulusSplitLab: React.FC = () => {
  const [key, setKey] = useState<ModPresetKey>('abs-quad');
  const [showRawSigned, setShowRawSigned] = useState<boolean>(false);

  const spec = MOD_PRESETS[key];
  const rawEval = useMemo(
    () => evaluateSafeDefiniteIntegral(spec.rawFn, spec.a, spec.b, spec.poles, 300),
    [spec]
  );

  const activeCurveFn = showRawSigned ? spec.rawFn : spec.absFn;

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-cyan-500/25 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
            Module 13 Lab · Piecewise, |g(x)|, ⌊x⌋ &amp; Singularity Splitter
          </span>
          <h4 className="text-sm font-bold text-white font-heading">
            Partition Splitting at Sign Changes / Jump Points vs. Signed Cancellation
          </h4>
        </div>
        <button
          type="button"
          onClick={() => setShowRawSigned((v) => !v)}
          className={`px-2.5 py-1 rounded-xl text-xs font-mono border cursor-pointer transition ${
            showRawSigned
              ? 'bg-rose-500/20 border-rose-400/50 text-rose-200'
              : 'bg-emerald-500/20 border-emerald-400/50 text-emerald-200'
          }`}
        >
          Viewing: {showRawSigned ? 'Raw Signed f(x)' : 'Non-Negative |f(x)|'}
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {(Object.keys(MOD_PRESETS) as ModPresetKey[]).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setKey(k)}
            className={`px-2.5 py-1.5 rounded-xl text-xs font-mono cursor-pointer border transition ${
              key === k
                ? 'bg-cyan-500/25 border-cyan-400/50 text-cyan-200 font-bold'
                : 'bg-[#090D22] border-white/10 text-slate-300 hover:border-white/25'
            }`}
          >
            {MOD_PRESETS[k].label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div className="lg:col-span-7">
          <IntegGraphSVG
            curves={[
              {
                fn: activeCurveFn,
                color: spec.poles.length > 0 ? '#f43f5e' : '#22d3ee',
                breaks: [...spec.splitPoints, ...spec.poles],
                width: 2.5,
              },
            ]}
            fillRegions={
              spec.poles.length === 0
                ? [
                    {
                      fnTop: activeCurveFn,
                      fnBottom: () => 0,
                      xStart: spec.a,
                      xEnd: spec.b,
                      posColor: '#34d399',
                      negColor: '#f43f5e',
                    },
                  ]
                : []
            }
            segments={spec.splitPoints.map((sp) => ({
              x1: sp,
              y1: -1.5,
              x2: sp,
              y2: 3.5,
              color: '#f59e0b',
              dashed: true,
              label: `split x=${sp.toFixed(2)}`,
            }))}
            markers={spec.splitPoints.map((sp) => ({
              x: sp,
              y: activeCurveFn(sp) ?? 0,
              kind: key === 'floor' ? 'open' : 'filled',
              color: '#f59e0b',
            }))}
            initialHalfSpan={spec.halfSpan}
            initialCenterX={spec.centerX}
            initialCenterY={spec.centerY}
            viewKey={`${key}-${showRawSigned}`}
            allowZoomPan={true}
            ariaLabel="Modulus and piecewise definite integral split visualization"
          />
        </div>

        <div className="lg:col-span-5 space-y-3 text-xs font-mono">
          <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-2 text-center overflow-x-auto">
            <BlockMath math={spec.integralLatex} />
            <div className="text-amber-300 pt-1 border-t border-white/10">
              <InlineMath math={spec.splitLatex} />
            </div>
          </div>

          {rawEval.status === 'singular_interval' ? (
            <div className="p-3 rounded-xl bg-rose-950/35 border border-rose-500/45 text-rose-200 space-y-1 font-sans">
              <div className="font-bold">Singularity Safety Alert!</div>
              <p>{rawEval.note}</p>
            </div>
          ) : (
            <div className="p-3 rounded-xl bg-[#090D22] border border-emerald-500/25 space-y-1.5">
              <div className="flex justify-between">
                <span className="text-slate-400">Net Signed ∫f(x)dx:</span>
                <span className="text-cyan-300 font-bold">{rawEval.value?.toFixed(4)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Positive Lobe ∫f⁺dx:</span>
                <span className="text-emerald-300">{rawEval.positivePart?.toFixed(4)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Negative Lobe |∫f⁻dx|:</span>
                <span className="text-rose-300">{rawEval.negativeMagPart?.toFixed(4)}</span>
              </div>
              <div className="flex justify-between pt-1 border-t border-white/10">
                <span className="text-white font-bold">Total ∫|f(x)|dx:</span>
                <span className="text-amber-300 font-bold">{rawEval.totalArea?.toFixed(4)}</span>
              </div>
            </div>
          )}

          <p className="text-[11px] font-sans text-slate-300 p-2.5 rounded-xl bg-black/40 border border-white/5">
            {spec.exactNote}
          </p>
        </div>
      </div>
    </div>
  );
};
