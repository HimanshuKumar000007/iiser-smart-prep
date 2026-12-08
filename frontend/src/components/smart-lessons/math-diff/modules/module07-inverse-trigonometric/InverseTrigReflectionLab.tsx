import React, { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { DiffGraphSVG } from '../../DiffGraphSVG';
import { fmtNum } from '../../../math-limits/limitsEngine';
import { InlineMath } from '../../MathView';

interface InvTrigPreset {
  id: string;
  label: string;
  tex: string;
  derivTex: string;
  principalRange: string;
  diffDomain: string;
  invFn: (x: number) => number | null;
  invDeriv: (x: number) => number | null;
  fwdFn: (y: number) => number | null;
  fwdDomain: [number, number];
  xMin: number;
  xMax: number;
  defaultX: number;
  breaks: number[];
}

const INV_PRESETS: InvTrigPreset[] = [
  {
    id: 'arcsin',
    label: 'arcsin(x)',
    tex: String.raw`y = \arcsin x`,
    derivTex: String.raw`y' = \frac{1}{\sqrt{1 - x^2}}`,
    principalRange: '[-π/2, π/2]',
    diffDomain: '(-1, 1)',
    invFn: (x) => (Math.abs(x) <= 1 ? Math.asin(x) : null),
    invDeriv: (x) => (Math.abs(x) < 1 - 1e-4 ? 1 / Math.sqrt(1 - x * x) : null),
    fwdFn: (y) => (Math.abs(y) <= Math.PI / 2 ? Math.sin(y) : null),
    fwdDomain: [-Math.PI / 2, Math.PI / 2],
    xMin: -0.95,
    xMax: 0.95,
    defaultX: 0.5,
    breaks: [-1, 1],
  },
  {
    id: 'arccos',
    label: 'arccos(x)',
    tex: String.raw`y = \arccos x`,
    derivTex: String.raw`y' = -\frac{1}{\sqrt{1 - x^2}}`,
    principalRange: '[0, π]',
    diffDomain: '(-1, 1)',
    invFn: (x) => (Math.abs(x) <= 1 ? Math.acos(x) : null),
    invDeriv: (x) => (Math.abs(x) < 1 - 1e-4 ? -1 / Math.sqrt(1 - x * x) : null),
    fwdFn: (y) => (y >= 0 && y <= Math.PI ? Math.cos(y) : null),
    fwdDomain: [0, Math.PI],
    xMin: -0.95,
    xMax: 0.95,
    defaultX: 0.5,
    breaks: [-1, 1],
  },
  {
    id: 'arctan',
    label: 'arctan(x)',
    tex: String.raw`y = \arctan x`,
    derivTex: String.raw`y' = \frac{1}{1 + x^2}`,
    principalRange: '(-π/2, π/2)',
    diffDomain: 'ℝ',
    invFn: (x) => Math.atan(x),
    invDeriv: (x) => 1 / (1 + x * x),
    fwdFn: (y) => (Math.abs(y) < Math.PI / 2 - 0.05 ? Math.tan(y) : null),
    fwdDomain: [-1.45, 1.45],
    xMin: -3,
    xMax: 3,
    defaultX: 1,
    breaks: [],
  },
  {
    id: 'arcsec',
    label: 'arcsec(x)',
    tex: String.raw`y = \operatorname{arcsec} x`,
    derivTex: String.raw`y' = \frac{1}{|x|\sqrt{x^2 - 1}}`,
    principalRange: '[0, π/2) ∪ (π/2, π]',
    diffDomain: '|x| > 1',
    invFn: (x) => (Math.abs(x) >= 1 ? Math.acos(1 / x) : null),
    invDeriv: (x) => (Math.abs(x) > 1 + 1e-4 ? 1 / (Math.abs(x) * Math.sqrt(x * x - 1)) : null),
    fwdFn: (y) => (y >= 0 && y <= Math.PI && Math.abs(y - Math.PI / 2) > 0.05 ? 1 / Math.cos(y) : null),
    fwdDomain: [0, Math.PI],
    xMin: -3.2,
    xMax: 3.2,
    defaultX: -2,
    breaks: [-1, 1],
  },
];

export const InverseTrigReflectionLab: React.FC = () => {
  const [presetId, setPresetId] = useState<string>('arcsin');
  const [rawX, setRawX] = useState<number>(0.5);

  const preset = INV_PRESETS.find((p) => p.id === presetId) ?? INV_PRESETS[0];
  // For arcsec clamp away from (-1.05, 1.05) gap
  const x0 =
    preset.id === 'arcsec' && Math.abs(rawX) < 1.08
      ? rawX < 0
        ? -1.1
        : 1.1
      : rawX;

  const { y0, mInv, mFwd } = useMemo(() => {
    const yVal = preset.invFn(x0);
    const invSlope = preset.invDeriv(x0);
    const fwdSlope = invSlope !== null && Math.abs(invSlope) > 1e-9 ? 1 / invSlope : null;
    return { y0: yVal, mInv: invSlope, mFwd: fwdSlope };
  }, [preset, x0]);

  return (
    <div className="my-8 rounded-2xl border border-cyan-500/25 bg-[#080E1E] p-5 sm:p-6 shadow-xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-cyan-300">
            Interactive Laboratory 07
          </div>
          <h4 className="text-lg font-bold text-white mt-0.5 font-heading">
            Inverse Trigonometric Derivative and Reflection Studio
          </h4>
        </div>
        <button
          type="button"
          onClick={() => setRawX(preset.defaultX)}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {INV_PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => {
              setPresetId(p.id);
              setRawX(p.defaultX);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium border cursor-pointer ${
              presetId === p.id ? 'bg-amber-500 text-black border-amber-400 font-bold' : 'bg-[#0C1429] text-slate-300 border-white/10 hover:border-cyan-400/40'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-7">
          <DiffGraphSVG
            curves={[
              { fn: (t) => t, color: '#64748B', width: 1.4, dashed: true },
              { fn: preset.invFn, color: '#38BDF8', breaks: preset.breaks, width: 2.6 },
              { fn: preset.fwdFn, color: '#A78BFA', breaks: [Math.PI / 2, ...preset.fwdDomain], width: 2, dashed: true },
            ]}
            segments={
              y0 !== null && mInv !== null && mFwd !== null
                ? [
                    { x1: x0 - 1.1, y1: y0 - 1.1 * mInv, x2: x0 + 1.1, y2: y0 + 1.1 * mInv, color: '#FBBF24', width: 2 },
                    { x1: y0 - 1.1, y1: x0 - 1.1 * mFwd, x2: y0 + 1.1, y2: x0 + 1.1 * mFwd, color: '#34D399', width: 1.8 },
                  ]
                : []
            }
            markers={
              y0 !== null
                ? [
                    { x: x0, y: y0, kind: 'filled', color: '#FBBF24', label: `P(${fmtNum(x0, 2)}, ${fmtNum(y0, 2)})` },
                    { x: y0, y: x0, kind: 'filled', color: '#34D399', label: 'P* reflected' },
                  ]
                : []
            }
            initialHalfSpan={3.2}
            initialCenterX={0}
            initialCenterY={0.8}
            viewKey={presetId}
            ariaLabel="Inverse trigonometric curve reflected across y=x"
          />
          <div className="flex flex-wrap gap-3 text-[11px] text-slate-400 mt-2">
            <span className="text-cyan-300">■ Inverse f⁻¹(x)</span>
            <span className="text-violet-300">- - Restricted original f(x)</span>
            <span className="text-slate-400">- - Line y = x</span>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-3 text-xs">
          <div className="rounded-xl bg-[#0D152B] border border-white/10 p-4 space-y-2">
            <div className="flex justify-between text-white">
              <InlineMath math={preset.tex} />
              <InlineMath math={preset.derivTex} className="text-emerald-300" />
            </div>
            <div className="text-slate-400">
              Principal range: <span className="text-white font-mono">{preset.principalRange}</span>
            </div>
            <div className="text-slate-400">
              Finite-derivative domain: <span className="text-cyan-300 font-mono">{preset.diffDomain}</span>
            </div>
          </div>

          <div className="rounded-xl bg-[#0D152B] border border-white/10 p-4 space-y-2">
            <div className="flex justify-between">
              <span className="text-slate-300">Point x₀</span>
              <span className="font-mono font-bold text-amber-300">{fmtNum(x0, 2)}</span>
            </div>
            <input
              type="range"
              min={preset.xMin}
              max={preset.xMax}
              step={0.05}
              value={x0}
              onChange={(e) => setRawX(parseFloat(e.target.value))}
              className="w-full accent-amber-400"
            />
          </div>

          <div className="rounded-xl bg-emerald-500/10 border border-emerald-400/25 p-4 space-y-1.5 text-emerald-100">
            <div className="font-bold uppercase tracking-wider text-emerald-300">Reciprocal Slope Identity</div>
            <div>Slope on f⁻¹ at ({fmtNum(x0, 2)}, {y0 !== null ? fmtNum(y0, 3) : '—'}): <strong className="font-mono">{mInv !== null ? fmtNum(mInv, 4) : 'undefined'}</strong></div>
            <div>Slope on f at reflected ({y0 !== null ? fmtNum(y0, 3) : '—'}, {fmtNum(x0, 2)}): <strong className="font-mono">{mFwd !== null ? fmtNum(mFwd, 4) : 'undefined'}</strong></div>
            {mInv !== null && mFwd !== null && (
              <div className="text-[11px] font-mono text-white pt-1">Product: ({fmtNum(mInv, 3)}) · ({fmtNum(mFwd, 3)}) = 1</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
