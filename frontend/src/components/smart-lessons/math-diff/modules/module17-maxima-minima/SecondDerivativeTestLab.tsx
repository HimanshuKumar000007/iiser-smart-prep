import React, { useMemo, useState } from 'react';
import { DiffGraphSVG, DiffRegionSpec, DiffMarkerSpec } from '../../DiffGraphSVG';
import { fmtNum } from '../../../math-limits/limitsEngine';

type SdtPresetId = 'x2' | 'neg_x2' | 'x3' | 'x4' | 'neg_x4' | 'cubic_3x';

interface SdtCase {
  id: SdtPresetId;
  label: string;
  f: (x: number) => number;
  f1: (x: number) => number;
  f2: (x: number) => number;
  critX: number;
  sdtTag: string;
  classification: string;
  fdtExplanation: string;
  concavityRegions: DiffRegionSpec[];
  markers: DiffMarkerSpec[];
}

const SDT_CASES: SdtCase[] = [
  {
    id: 'x2',
    label: 'x²',
    f: (x) => x * x,
    f1: (x) => 2 * x,
    f2: () => 2,
    critX: 0,
    sdtTag: "f'(0) = 0,  f''(0) = +2 > 0",
    classification: 'Strict Local Minimum at (0, 0)',
    fdtExplanation: 'Concave up everywhere; FDT confirms − → +.',
    concavityRegions: [{ x1: -10, x2: 10, color: '#34D399', label: 'Concave Up (f\'\'>0)' }],
    markers: [{ x: 0, y: 0, kind: 'filled', color: '#34D399', label: 'Min (0,0)' }],
  },
  {
    id: 'neg_x2',
    label: '−x²',
    f: (x) => -x * x,
    f1: (x) => -2 * x,
    f2: () => -2,
    critX: 0,
    sdtTag: "f'(0) = 0,  f''(0) = −2 < 0",
    classification: 'Strict Local Maximum at (0, 0)',
    fdtExplanation: 'Concave down everywhere; FDT confirms + → −.',
    concavityRegions: [{ x1: -10, x2: 10, color: '#F43F5E', label: 'Concave Down (f\'\'<0)' }],
    markers: [{ x: 0, y: 0, kind: 'filled', color: '#F43F5E', label: 'Max (0,0)' }],
  },
  {
    id: 'x3',
    label: 'x³',
    f: (x) => x * x * x,
    f1: (x) => 3 * x * x,
    f2: (x) => 6 * x,
    critX: 0,
    sdtTag: "f'(0) = 0,  f''(0) = 0 [INCONCLUSIVE]",
    classification: 'Inflection Point at (0, 0) — NO extremum',
    fdtExplanation: 'Concavity flips − → + across 0; FDT stays + → + ⇒ NOT an extremum.',
    concavityRegions: [
      { x1: -10, x2: 0, color: '#F43F5E', label: 'f\'\' < 0' },
      { x1: 0, x2: 10, color: '#34D399', label: 'f\'\' > 0' },
    ],
    markers: [{ x: 0, y: 0, kind: 'filled', color: '#FBBF24', label: 'Inflection (0,0)' }],
  },
  {
    id: 'x4',
    label: 'x⁴',
    f: (x) => x ** 4,
    f1: (x) => 4 * x ** 3,
    f2: (x) => 12 * x * x,
    critX: 0,
    sdtTag: "f'(0) = 0,  f''(0) = 0 [INCONCLUSIVE]",
    classification: 'Strict Local Minimum (FDT required!)',
    fdtExplanation: 'SDT fails (f\'\'(0)=0), yet f\' = 4x³ switches − → + across 0 AND concavity stays + on both sides (NO inflection)!',
    concavityRegions: [{ x1: -10, x2: 10, color: '#34D399', label: 'Concave Up (even at 0!)' }],
    markers: [{ x: 0, y: 0, kind: 'filled', color: '#34D399', label: 'Min (0,0)' }],
  },
  {
    id: 'neg_x4',
    label: '−x⁴',
    f: (x) => -(x ** 4),
    f1: (x) => -4 * x ** 3,
    f2: (x) => -12 * x * x,
    critX: 0,
    sdtTag: "f'(0) = 0,  f''(0) = 0 [INCONCLUSIVE]",
    classification: 'Strict Local Maximum (FDT required!)',
    fdtExplanation: 'SDT fails (f\'\'(0)=0), yet f\' = -4x³ switches + → − across 0 (NO inflection)!',
    concavityRegions: [{ x1: -10, x2: 10, color: '#F43F5E', label: 'Concave Down' }],
    markers: [{ x: 0, y: 0, kind: 'filled', color: '#F43F5E', label: 'Max (0,0)' }],
  },
  {
    id: 'cubic_3x',
    label: 'x³ − 3x',
    f: (x) => x ** 3 - 3 * x,
    f1: (x) => 3 * x * x - 3,
    f2: (x) => 6 * x,
    critX: 1,
    sdtTag: "f''(-1) = -6 < 0 (Max),  f''(1) = +6 > 0 (Min)",
    classification: 'Local Max (-1, 2), Local Min (1, -2), Inflection (0, 0)',
    fdtExplanation: 'f\'\'(x) = 6x reverses sign at x = 0 from concave down to concave up.',
    concavityRegions: [
      { x1: -10, x2: 0, color: '#F43F5E', label: 'f\'\'<0 Down' },
      { x1: 0, x2: 10, color: '#34D399', label: 'f\'\'>0 Up' },
    ],
    markers: [
      { x: -1, y: 2, kind: 'filled', color: '#F43F5E', label: 'Max (-1,2)' },
      { x: 0, y: 0, kind: 'filled', color: '#FBBF24', label: 'Inflect (0,0)' },
      { x: 1, y: -2, kind: 'filled', color: '#34D399', label: 'Min (1,-2)' },
    ],
  },
];

export const SecondDerivativeTestLab: React.FC = () => {
  const [presetId, setPresetId] = useState<SdtPresetId>('x4');
  const [cursorX, setCursorX] = useState<number>(0);

  const cur = SDT_CASES.find((p) => p.id === presetId) ?? SDT_CASES[0];

  const vals = useMemo(
    () => ({
      y0: cur.f(cursorX),
      y1: cur.f1(cursorX),
      y2: cur.f2(cursorX),
    }),
    [cur, cursorX]
  );

  return (
    <div className="my-8 rounded-2xl border border-cyan-500/25 bg-[#080E1E] p-5 sm:p-6 shadow-xl space-y-5">
      <div className="border-b border-white/10 pb-4">
        <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-cyan-300">
          Interactive Laboratory 17
        </div>
        <h4 className="text-lg font-bold text-white mt-0.5 font-heading">
          Maxima, Minima and Concavity Studio (SDT &amp; Inconclusive Cases)
        </h4>
      </div>

      {/* Quick 4-Card Visual Comparison */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
        {SDT_CASES.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => {
              setPresetId(p.id);
              setCursorX(p.critX);
            }}
            className={`px-3 py-2 rounded-xl text-xs font-medium border text-left transition-colors cursor-pointer ${
              presetId === p.id
                ? 'bg-amber-500 text-black border-amber-400 font-bold'
                : 'bg-[#0C1429] text-slate-300 border-white/10 hover:border-cyan-400/40'
            }`}
          >
            <div className="font-mono font-bold">{p.label}</div>
            <div className={`text-[10px] mt-0.5 ${presetId === p.id ? 'text-black/80' : 'text-slate-400'}`}>
              {p.id === 'x2'
                ? 'Local min'
                : p.id === 'neg_x2'
                ? 'Local max'
                : p.id === 'x3'
                ? 'No extremum'
                : p.id === 'x4' || p.id === 'neg_x4'
                ? 'SDT f\'\'=0'
                : 'Cubic + inflect'}
            </div>
          </button>
        ))}
      </div>

      <div className="rounded-xl bg-[#0D152B] border border-white/10 p-4 space-y-2 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-amber-300 font-bold">{cur.sdtTag}</span>
          <span className="font-mono text-cyan-300">
            Cursor x = {fmtNum(cursorX, 2)} | f = {fmtNum(vals.y0, 2)}, f&apos; = {fmtNum(vals.y1, 2)}, f&apos;&apos; = {fmtNum(vals.y2, 2)}
          </span>
        </div>
        <input type="range" min={-1.8} max={1.8} step={0.05} value={cursorX} onChange={(e) => setCursorX(parseFloat(e.target.value))} className="w-full accent-amber-400" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <div className="text-xs font-bold text-cyan-300 mb-1">f(x) &amp; Concavity Regions</div>
          <DiffGraphSVG
            curves={[{ fn: cur.f, color: '#38BDF8', width: 2.6 }]}
            regions={cur.concavityRegions}
            markers={cur.markers}
            guides={[{ orientation: 'vertical', value: cursorX, color: '#FBBF24', dashed: true }]}
            initialHalfSpan={2.8}
            initialCenterY={0}
            viewKey={`sdt0-${presetId}`}
            allowZoomPan={false}
          />
        </div>
        <div>
          <div className="text-xs font-bold text-emerald-300 mb-1">First Derivative f&apos;(x)</div>
          <DiffGraphSVG
            curves={[{ fn: cur.f1, color: '#34D399', width: 2.4 }]}
            guides={[{ orientation: 'vertical', value: cursorX, color: '#FBBF24', dashed: true }]}
            markers={[{ x: cursorX, y: vals.y1, kind: 'filled', color: '#34D399' }]}
            initialHalfSpan={4.0}
            initialCenterY={0}
            viewKey={`sdt1-${presetId}`}
            allowZoomPan={false}
          />
        </div>
        <div>
          <div className="text-xs font-bold text-violet-300 mb-1">Second Derivative f&apos;&apos;(x)</div>
          <DiffGraphSVG
            curves={[{ fn: cur.f2, color: '#A78BFA', width: 2.4 }]}
            guides={[{ orientation: 'vertical', value: cursorX, color: '#FBBF24', dashed: true }]}
            markers={[{ x: cursorX, y: vals.y2, kind: 'filled', color: '#A78BFA' }]}
            initialHalfSpan={6.5}
            initialCenterY={0}
            viewKey={`sdt2-${presetId}`}
            allowZoomPan={false}
          />
        </div>
      </div>

      <div
        className={`rounded-xl border p-4 text-xs space-y-1 ${
          presetId === 'x3' || presetId === 'x4' || presetId === 'neg_x4'
            ? 'bg-amber-500/10 border-amber-400/30 text-amber-100'
            : 'bg-emerald-500/10 border-emerald-400/30 text-emerald-100'
        }`}
      >
        <div className="font-bold text-sm">{cur.classification}</div>
        <div>{cur.fdtExplanation}</div>
      </div>
    </div>
  );
};
