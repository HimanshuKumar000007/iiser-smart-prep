import React, { useMemo, useState } from 'react';
import { DiffGraphSVG } from '../../DiffGraphSVG';
import { fmtNum } from '../../../math-limits/limitsEngine';

interface SecondPreset {
  id: string;
  label: string;
  f: (x: number) => number | null;
  f1: (x: number) => number | null;
  f2: (x: number) => number | null;
  breaks: number[];
  note: string;
}

const PRESETS: SecondPreset[] = [
  {
    id: 'cubic',
    label: 'x³ − 3x',
    f: (x) => x ** 3 - 3 * x,
    f1: (x) => 3 * x ** 2 - 3,
    f2: (x) => 6 * x,
    breaks: [],
    note: 'f\'(x) = 3x² - 3 is quadratic; f\'\'(x) = 6x changes sign at x = 0.',
  },
  {
    id: 'sin_x2',
    label: 'sin(x²)',
    f: (x) => Math.sin(x * x),
    f1: (x) => 2 * x * Math.cos(x * x),
    f2: (x) => 2 * Math.cos(x * x) - 4 * x * x * Math.sin(x * x),
    breaks: [],
    note: 'Applying Product + Chain rules to 2x·cos(x²) gives f\'\'(x) = 2cos(x²) - 4x²sin(x²).',
  },
  {
    id: 'sin_x',
    label: 'sin(x)',
    f: (x) => Math.sin(x),
    f1: (x) => Math.cos(x),
    f2: (x) => -Math.sin(x),
    breaks: [],
    note: '(sin x)\'\' = -sin x: curvature opposes vertical displacement (harmonic oscillator!).',
  },
  {
    id: 'exp_2x',
    label: 'e^(2x)',
    f: (x) => Math.exp(2 * x),
    f1: (x) => 2 * Math.exp(2 * x),
    f2: (x) => 4 * Math.exp(2 * x),
    breaks: [],
    note: '(e^{2x})\'\' = 4e^{2x} > 0 everywhere (exponentially increasing slope).',
  },
  {
    id: 'ln_x',
    label: 'ln(x)',
    f: (x) => (x > 1e-4 ? Math.log(x) : null),
    f1: (x) => (x > 1e-4 ? 1 / x : null),
    f2: (x) => (x > 1e-4 ? -1 / (x * x) : null),
    breaks: [0],
    note: '(ln x)\'\' = -1/x² < 0 for all x > 0: function rises while its positive slope strictly decreases.',
  },
];

export const SecondOrderStudioLab: React.FC = () => {
  const [presetId, setPresetId] = useState<string>('cubic');
  const [cursorX, setCursorX] = useState<number>(1.0);

  const preset = PRESETS.find((p) => p.id === presetId) ?? PRESETS[0];
  const safeX = preset.id === 'ln_x' && cursorX <= 0.15 ? 0.5 : cursorX;

  const vals = useMemo(() => {
    const y0 = preset.f(safeX);
    const y1 = preset.f1(safeX);
    const y2 = preset.f2(safeX);
    return { y0, y1, y2 };
  }, [preset, safeX]);

  return (
    <div className="my-8 rounded-2xl border border-cyan-500/25 bg-[#080E1E] p-5 sm:p-6 shadow-xl space-y-5">
      <div className="border-b border-white/10 pb-4">
        <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-cyan-300">
          Interactive Laboratory 12
        </div>
        <h4 className="text-lg font-bold text-white mt-0.5 font-heading">
          Synchronized Original Function, First Derivative and Second Derivative Studio
        </h4>
      </div>

      <div className="flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => {
              setPresetId(p.id);
              setCursorX(1.0);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium border cursor-pointer ${
              presetId === p.id ? 'bg-amber-500 text-black border-amber-400 font-bold' : 'bg-[#0C1429] text-slate-300 border-white/10 hover:border-cyan-400/40'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="rounded-xl bg-[#0D152B] border border-white/10 p-4 space-y-2 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-slate-300 font-medium">Synchronized x-cursor across all three graphs</span>
          <span className="font-mono font-bold text-amber-300">x = {fmtNum(safeX, 2)}</span>
        </div>
        <input
          type="range"
          min={presetId === 'ln_x' ? 0.25 : -2.2}
          max={2.2}
          step={0.05}
          value={safeX}
          onChange={(e) => setCursorX(parseFloat(e.target.value))}
          className="w-full accent-amber-400"
        />
        <div className="grid grid-cols-3 gap-2 pt-1 font-mono text-center">
          <div className="rounded-lg bg-white/[0.03] p-2">
            <span className="text-cyan-300 block text-[10px]">f(x)</span>
            <strong className="text-white">{vals.y0 !== null ? fmtNum(vals.y0, 3) : '—'}</strong>
          </div>
          <div className="rounded-lg bg-white/[0.03] p-2">
            <span className="text-emerald-300 block text-[10px]">f&apos;(x) [Slope of f]</span>
            <strong className="text-white">{vals.y1 !== null ? fmtNum(vals.y1, 3) : '—'}</strong>
          </div>
          <div className="rounded-lg bg-white/[0.03] p-2">
            <span className="text-violet-300 block text-[10px]">f&apos;&apos;(x) [Slope of f&apos;]</span>
            <strong className="text-white">{vals.y2 !== null ? fmtNum(vals.y2, 3) : '—'}</strong>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="space-y-1.5">
          <div className="text-xs font-bold text-cyan-300">1. Original Function f(x)</div>
          <DiffGraphSVG
            curves={[{ fn: preset.f, color: '#38BDF8', breaks: preset.breaks, width: 2.5 }]}
            segments={
              vals.y0 !== null && vals.y1 !== null
                ? [{ x1: safeX - 0.9, y1: vals.y0 - 0.9 * vals.y1, x2: safeX + 0.9, y2: vals.y0 + 0.9 * vals.y1, color: '#FBBF24', width: 2 }]
                : []
            }
            guides={[{ orientation: 'vertical', value: safeX, color: '#64748B', dashed: true }]}
            markers={vals.y0 !== null ? [{ x: safeX, y: vals.y0, kind: 'filled', color: '#FBBF24' }] : []}
            initialHalfSpan={3.2}
            initialCenterX={presetId === 'ln_x' ? 1.5 : 0}
            initialCenterY={0}
            viewKey={`f-${presetId}`}
            allowZoomPan={false}
          />
        </div>

        <div className="space-y-1.5">
          <div className="text-xs font-bold text-emerald-300">2. First Derivative f&apos;(x)</div>
          <DiffGraphSVG
            curves={[{ fn: preset.f1, color: '#34D399', breaks: preset.breaks, width: 2.5 }]}
            segments={
              vals.y1 !== null && vals.y2 !== null
                ? [{ x1: safeX - 0.9, y1: vals.y1 - 0.9 * vals.y2, x2: safeX + 0.9, y2: vals.y1 + 0.9 * vals.y2, color: '#FBBF24', width: 2 }]
                : []
            }
            guides={[{ orientation: 'vertical', value: safeX, color: '#64748B', dashed: true }]}
            markers={vals.y1 !== null ? [{ x: safeX, y: vals.y1, kind: 'filled', color: '#34D399' }] : []}
            initialHalfSpan={3.8}
            initialCenterX={presetId === 'ln_x' ? 1.5 : 0}
            initialCenterY={0}
            viewKey={`f1-${presetId}`}
            allowZoomPan={false}
          />
        </div>

        <div className="space-y-1.5">
          <div className="text-xs font-bold text-violet-300">3. Second Derivative f&apos;&apos;(x)</div>
          <DiffGraphSVG
            curves={[{ fn: preset.f2, color: '#A78BFA', breaks: preset.breaks, width: 2.5 }]}
            guides={[{ orientation: 'vertical', value: safeX, color: '#64748B', dashed: true }]}
            markers={vals.y2 !== null ? [{ x: safeX, y: vals.y2, kind: 'filled', color: '#A78BFA' }] : []}
            initialHalfSpan={5.0}
            initialCenterX={presetId === 'ln_x' ? 1.5 : 0}
            initialCenterY={0}
            viewKey={`f2-${presetId}`}
            allowZoomPan={false}
          />
        </div>
      </div>

      <div className="rounded-xl bg-cyan-500/10 border border-cyan-400/25 p-3.5 text-xs text-cyan-100">
        <strong>Slope-of-Slope Connection:</strong> {preset.note}{' '}
        {vals.y2 !== null &&
          (vals.y2 > 0
            ? 'Because f\'\'(x) > 0 here, the tangent slope f\'(x) is increasing (concave up).'
            : vals.y2 < 0
            ? 'Because f\'\'(x) < 0 here, the tangent slope f\'(x) is decreasing (concave down).'
            : 'f\'\'(x) = 0 at this point.')}
      </div>
    </div>
  );
};
