import React, { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { DiffGraphSVG, DiffRegionSpec, DiffMarkerSpec } from '../../DiffGraphSVG';
import { fmtNum } from '../../../math-limits/limitsEngine';

type FdtPresetId = 'cubic_ext' | 'x3_stat' | 'abs_min' | 'neg_abs_max';

interface FdtPreset {
  id: FdtPresetId;
  label: string;
  formula: string;
  fn: (x: number) => number | null;
  df: (x: number) => number | null;
  breaks: number[];
  criticals: { x: number; y: number; stationary: boolean; fdt: string; kind: string }[];
  regions: DiffRegionSpec[];
}

const PRESETS: FdtPreset[] = [
  {
    id: 'cubic_ext',
    label: 'x³ − 3x (Local Max & Min)',
    formula: 'f(x) = x³ − 3x,  f\'(x) = 3(x−1)(x+1)',
    fn: (x) => x ** 3 - 3 * x,
    df: (x) => 3 * x * x - 3,
    breaks: [],
    criticals: [
      { x: -1, y: 2, stationary: true, fdt: '+ → −', kind: 'Strict Local Maximum at (-1, 2)' },
      { x: 1, y: -2, stationary: true, fdt: '− → +', kind: 'Strict Local Minimum at (1, -2)' },
    ],
    regions: [
      { x1: -10, x2: -1, color: '#34D399', label: '+ Inc' },
      { x1: -1, x2: 1, color: '#F43F5E', label: '− Dec' },
      { x1: 1, x2: 10, color: '#34D399', label: '+ Inc' },
    ],
  },
  {
    id: 'x3_stat',
    label: 'x³ (Stationary, No Extremum)',
    formula: 'f(x) = x³,  f\'(x) = 3x² ≥ 0',
    fn: (x) => x ** 3,
    df: (x) => 3 * x * x,
    breaks: [],
    criticals: [
      { x: 0, y: 0, stationary: true, fdt: '+ → +', kind: 'Stationary point f\'(0)=0, NO extremum' },
    ],
    regions: [
      { x1: -10, x2: 0, color: '#34D399', label: '+ Inc' },
      { x1: 0, x2: 10, color: '#34D399', label: '+ Inc' },
    ],
  },
  {
    id: 'abs_min',
    label: '|x| (Nondifferentiable Min)',
    formula: 'f(x) = |x|,  f\'₋(0) = −1,  f\'₊(0) = +1',
    fn: (x) => Math.abs(x),
    df: (x) => (Math.abs(x) < 1e-4 ? null : x > 0 ? 1 : -1),
    breaks: [0],
    criticals: [
      { x: 0, y: 0, stationary: false, fdt: '− → +', kind: 'Nondifferentiable Strict Minimum at (0, 0)' },
    ],
    regions: [
      { x1: -10, x2: 0, color: '#F43F5E', label: '− Dec' },
      { x1: 0, x2: 10, color: '#34D399', label: '+ Inc' },
    ],
  },
  {
    id: 'neg_abs_max',
    label: '2 − |x| (Nondifferentiable Max)',
    formula: 'f(x) = 2 − |x|,  f\'₋(0) = +1,  f\'₊(0) = −1',
    fn: (x) => 2 - Math.abs(x),
    df: (x) => (Math.abs(x) < 1e-4 ? null : x > 0 ? -1 : 1),
    breaks: [0],
    criticals: [
      { x: 0, y: 2, stationary: false, fdt: '+ → −', kind: 'Nondifferentiable Strict Maximum at (0, 2)' },
    ],
    regions: [
      { x1: -10, x2: 0, color: '#34D399', label: '+ Inc' },
      { x1: 0, x2: 10, color: '#F43F5E', label: '− Dec' },
    ],
  },
];

export const FirstDerivativeTestLab: React.FC = () => {
  const [presetId, setPresetId] = useState<FdtPresetId>('cubic_ext');
  const [showDeriv, setShowDeriv] = useState<boolean>(true);
  const [showRegions, setShowRegions] = useState<boolean>(true);

  const preset = PRESETS.find((p) => p.id === presetId) ?? PRESETS[0];

  const markers: DiffMarkerSpec[] = useMemo(
    () =>
      preset.criticals.map((c) => ({
        x: c.x,
        y: c.y,
        kind: 'filled',
        color: c.fdt === '+ → −' ? '#34D399' : c.fdt === '− → +' ? '#F43F5E' : '#FBBF24',
        label: `(${fmtNum(c.x, 1)}, ${fmtNum(c.y, 1)})`,
      })),
    [preset]
  );

  return (
    <div className="my-8 rounded-2xl border border-cyan-500/25 bg-[#080E1E] p-5 sm:p-6 shadow-xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-cyan-300">
            Interactive Laboratory 16
          </div>
          <h4 className="text-lg font-bold text-white mt-0.5 font-heading">
            Critical Point and First Derivative Test Studio
          </h4>
        </div>
        <button
          type="button"
          onClick={() => setPresetId('cubic_ext')}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setPresetId(p.id)}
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
              { fn: preset.fn, color: '#38BDF8', breaks: preset.breaks, width: 2.6 },
              ...(showDeriv ? [{ fn: preset.df, color: '#A78BFA', breaks: preset.breaks, width: 1.9, dashed: true }] : []),
            ]}
            regions={showRegions ? preset.regions : []}
            markers={markers}
            initialHalfSpan={3.6}
            initialCenterX={0}
            initialCenterY={0.5}
            viewKey={presetId}
            ariaLabel="Critical points and first derivative sign changes"
          />
          <div className="flex flex-wrap gap-4 text-[11px] text-slate-400 mt-2">
            <label className="inline-flex items-center gap-1.5 cursor-pointer text-slate-300">
              <input type="checkbox" checked={showDeriv} onChange={(e) => setShowDeriv(e.target.checked)} />
              Show f&apos;(x) curve
            </label>
            <label className="inline-flex items-center gap-1.5 cursor-pointer text-slate-300">
              <input type="checkbox" checked={showRegions} onChange={(e) => setShowRegions(e.target.checked)} />
              Show +/- regions
            </label>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-3 text-xs">
          <div className="rounded-xl bg-[#0D152B] border border-white/10 p-4 font-mono text-white">
            {preset.formula}
          </div>

          <div className="space-y-2.5">
            {preset.criticals.map((c) => (
              <div key={c.x} className="rounded-xl bg-[#0D152B] border border-white/10 p-4 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-amber-300 font-mono">
                    Critical number x = {fmtNum(c.x, 1)} → Point ({fmtNum(c.x, 1)}, {fmtNum(c.y, 1)})
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-white/10 text-slate-200">
                    {c.stationary ? 'Stationary (f\'=0)' : 'f\' Undefined'}
                  </span>
                </div>
                <div className="text-cyan-300 font-mono">Sign transition: {c.fdt}</div>
                <div className="text-emerald-200 font-semibold">{c.kind}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
