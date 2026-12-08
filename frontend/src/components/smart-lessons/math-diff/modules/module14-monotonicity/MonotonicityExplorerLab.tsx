import React, { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { DiffGraphSVG, DiffRegionSpec, DiffMarkerSpec } from '../../DiffGraphSVG';
import { analyzeDepressedCubic, MonotonicInterval } from '../../aodEngine';
import { fmtNum } from '../../../math-limits/limitsEngine';
import { InlineMath } from '../../MathView';

type MonoPresetId = 'cubic_param' | 'quad' | 'abs_x' | 'recip' | 'sin_x' | 'exp_x' | 'ln_x';

export const MonotonicityExplorerLab: React.FC = () => {
  const [presetId, setPresetId] = useState<MonoPresetId>('cubic_param');
  const [paramA, setParamA] = useState<number>(3.0);
  const [cursorX, setCursorX] = useState<number>(0.6);
  const [showDerivGraph, setShowDerivGraph] = useState<boolean>(true);
  const [showSignChart, setShowSignChart] = useState<boolean>(true);
  const [showIncReg, setShowIncReg] = useState<boolean>(true);
  const [showDecReg, setShowDecReg] = useState<boolean>(true);

  const analysis = useMemo(() => {
    if (presetId === 'cubic_param') {
      const res = analyzeDepressedCubic(paramA, cursorX);
      const critTex =
        paramA > 1e-9
          ? `x = \\pm ${fmtNum(Math.sqrt(paramA / 3), 3)}`
          : '\\text{no strict sign change}';
      return {
        tex: String.raw`f(x) = x^3 - ${fmtNum(paramA, 1)}x,\quad f'(x) = 3x^2 - ${fmtNum(paramA, 1)}`,
        critLabel: critTex,
        fn: (x: number) => x * x * x - paramA * x,
        df: (x: number) => 3 * x * x - paramA,
        breaks: [] as number[],
        fx: res.value,
        f1x: res.f1,
        f2x: res.f2,
        intervals: res.intervals,
        markers: res.criticalPoints.map((cp) => ({
          x: cp.x,
          y: cp.y,
          kind: 'filled' as const,
          color: cp.kind === 'local_max' ? '#34D399' : '#F43F5E',
          label: `(${fmtNum(cp.x, 2)}, ${fmtNum(cp.y, 2)})`,
        })),
        xMin: -2.6,
        xMax: 2.6,
      };
    }

    if (presetId === 'quad') {
      const intervals: MonotonicInterval[] = [
        { label: '(-∞, 0)', xStart: null, xEnd: 0, sign: '-', behaviour: 'Decreasing' },
        { label: '(0, +∞)', xStart: 0, xEnd: null, sign: '+', behaviour: 'Increasing' },
      ];
      return {
        tex: String.raw`f(x) = x^2,\quad f'(x) = 2x`,
        critLabel: 'x = 0',
        fn: (x: number) => x * x,
        df: (x: number) => 2 * x,
        breaks: [],
        fx: cursorX * cursorX,
        f1x: 2 * cursorX,
        f2x: 2,
        intervals,
        markers: [{ x: 0, y: 0, kind: 'filled' as const, color: '#F43F5E', label: '(0, 0)' }],
        xMin: -2.5,
        xMax: 2.5,
      };
    }

    if (presetId === 'abs_x') {
      const intervals: MonotonicInterval[] = [
        { label: '(-∞, 0)', xStart: null, xEnd: 0, sign: '-', behaviour: 'Decreasing' },
        { label: '(0, +∞)', xStart: 0, xEnd: null, sign: '+', behaviour: 'Increasing' },
      ];
      return {
        tex: String.raw`f(x) = |x|,\quad f'(x) = \operatorname{sgn}(x)\;(x\neq 0)`,
        critLabel: 'x = 0 (nondiff)',
        fn: (x: number) => Math.abs(x),
        df: (x: number) => (Math.abs(x) < 1e-4 ? null : x > 0 ? 1 : -1),
        breaks: [0],
        fx: Math.abs(cursorX),
        f1x: Math.abs(cursorX) < 1e-4 ? null : cursorX > 0 ? 1 : -1,
        f2x: Math.abs(cursorX) < 1e-4 ? null : 0,
        intervals,
        markers: [{ x: 0, y: 0, kind: 'filled' as const, color: '#F43F5E', label: 'min (0, 0)' }],
        xMin: -2.5,
        xMax: 2.5,
      };
    }

    if (presetId === 'recip') {
      const safeX = Math.abs(cursorX) < 0.2 ? 0.5 : cursorX;
      const intervals: MonotonicInterval[] = [
        { label: '(-∞, 0)', xStart: null, xEnd: 0, sign: '-', behaviour: 'Decreasing' },
        { label: '(0, +∞)', xStart: 0, xEnd: null, sign: '-', behaviour: 'Decreasing' },
      ];
      return {
        tex: String.raw`f(x) = \frac{1}{x},\quad f'(x) = -\frac{1}{x^2}\;(x\neq 0)`,
        critLabel: 'x = 0 excluded from domain',
        fn: (x: number) => (Math.abs(x) < 1e-4 ? null : 1 / x),
        df: (x: number) => (Math.abs(x) < 1e-4 ? null : -1 / (x * x)),
        breaks: [0],
        fx: 1 / safeX,
        f1x: -1 / (safeX * safeX),
        f2x: 2 / (safeX ** 3),
        intervals,
        markers: [] as DiffMarkerSpec[],
        xMin: -3,
        xMax: 3,
      };
    }

    if (presetId === 'sin_x') {
      const hpi = Math.PI / 2;
      const intervals: MonotonicInterval[] = [
        { label: '(-π, -π/2)', xStart: -Math.PI, xEnd: -hpi, sign: '-', behaviour: 'Decreasing' },
        { label: '(-π/2, π/2)', xStart: -hpi, xEnd: hpi, sign: '+', behaviour: 'Increasing' },
        { label: '(π/2, π)', xStart: hpi, xEnd: Math.PI, sign: '-', behaviour: 'Decreasing' },
      ];
      return {
        tex: String.raw`f(x) = \sin x,\quad f'(x) = \cos x`,
        critLabel: 'x = ±π/2',
        fn: (x: number) => Math.sin(x),
        df: (x: number) => Math.cos(x),
        breaks: [],
        fx: Math.sin(cursorX),
        f1x: Math.cos(cursorX),
        f2x: -Math.sin(cursorX),
        intervals,
        markers: [
          { x: -hpi, y: -1, kind: 'filled' as const, color: '#F43F5E', label: '(-π/2, -1)' },
          { x: hpi, y: 1, kind: 'filled' as const, color: '#34D399', label: '(π/2, 1)' },
        ],
        xMin: -3.14,
        xMax: 3.14,
      };
    }

    if (presetId === 'exp_x') {
      const intervals: MonotonicInterval[] = [
        { label: '(-∞, +∞)', xStart: null, xEnd: null, sign: '+', behaviour: 'Increasing' },
      ];
      return {
        tex: String.raw`f(x) = e^x,\quad f'(x) = e^x > 0`,
        critLabel: 'none',
        fn: (x: number) => Math.exp(x),
        df: (x: number) => Math.exp(x),
        breaks: [],
        fx: Math.exp(cursorX),
        f1x: Math.exp(cursorX),
        f2x: Math.exp(cursorX),
        intervals,
        markers: [] as DiffMarkerSpec[],
        xMin: -2.5,
        xMax: 2.0,
      };
    }

    // ln x
    const safeX = Math.max(0.25, cursorX);
    const intervals: MonotonicInterval[] = [
      { label: '(0, +∞)', xStart: 0, xEnd: null, sign: '+', behaviour: 'Increasing' },
    ];
    return {
      tex: String.raw`f(x) = \ln x,\quad f'(x) = \frac{1}{x} > 0\;(x > 0)`,
      critLabel: 'none on (0, ∞)',
      fn: (x: number) => (x > 1e-4 ? Math.log(x) : null),
      df: (x: number) => (x > 1e-4 ? 1 / x : null),
      breaks: [0],
      fx: Math.log(safeX),
      f1x: 1 / safeX,
      f2x: -1 / (safeX * safeX),
      intervals,
      markers: [] as DiffMarkerSpec[],
      xMin: 0.25,
      xMax: 3.5,
    };
  }, [presetId, paramA, cursorX]);

  const regionSpecs: DiffRegionSpec[] = useMemo(() => {
    const out: DiffRegionSpec[] = [];
    for (const iv of analysis.intervals) {
      if (iv.sign === '+' && showIncReg) {
        out.push({ x1: iv.xStart ?? -20, x2: iv.xEnd ?? 20, color: '#34D399', label: 'INC (+)' });
      }
      if (iv.sign === '-' && showDecReg) {
        out.push({ x1: iv.xStart ?? -20, x2: iv.xEnd ?? 20, color: '#F43F5E', label: 'DEC (−)' });
      }
    }
    return out;
  }, [analysis.intervals, showIncReg, showDecReg]);

  return (
    <div className="my-8 rounded-2xl border border-cyan-500/25 bg-[#080E1E] p-5 sm:p-6 shadow-xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-cyan-300">
            Interactive Laboratory 14 • Signature Studio
          </div>
          <h4 className="text-lg font-bold text-white mt-0.5 font-heading">
            Increasing and Decreasing Function Explorer
          </h4>
        </div>
        <button
          type="button"
          onClick={() => {
            setParamA(3.0);
            setCursorX(0.6);
          }}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {(
          [
            ['cubic_param', 'x³ − ax'],
            ['quad', 'x²'],
            ['abs_x', '|x|'],
            ['recip', '1/x (Disconnected)'],
            ['sin_x', 'sin(x)'],
            ['exp_x', 'eˣ'],
            ['ln_x', 'ln(x)'],
          ] as [MonoPresetId, string][]
        ).map(([id, lbl]) => (
          <button
            key={id}
            type="button"
            onClick={() => {
              setPresetId(id);
              setCursorX(id === 'ln_x' ? 1.0 : 0.6);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium border cursor-pointer ${
              presetId === id ? 'bg-amber-500 text-black border-amber-400 font-bold' : 'bg-[#0C1429] text-slate-300 border-white/10 hover:border-cyan-400/40'
            }`}
          >
            {lbl}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-7 space-y-3">
          <DiffGraphSVG
            curves={[
              { fn: analysis.fn, color: '#38BDF8', breaks: analysis.breaks, width: 2.6 },
              ...(showDerivGraph
                ? [{ fn: analysis.df, color: '#A78BFA', breaks: analysis.breaks, width: 1.9, dashed: true }]
                : []),
            ]}
            regions={regionSpecs}
            guides={[
              { orientation: 'vertical', value: cursorX, color: '#FBBF24', dashed: true },
              ...(presetId === 'recip' || presetId === 'ln_x' ? [{ orientation: 'vertical' as const, value: 0, color: '#F43F5E', dashed: true }] : []),
            ]}
            markers={[
              ...analysis.markers,
              ...(analysis.fx !== null ? [{ x: cursorX, y: analysis.fx, kind: 'filled' as const, color: '#FBBF24' }] : []),
            ]}
            initialHalfSpan={3.8}
            initialCenterX={presetId === 'ln_x' ? 1.5 : 0}
            initialCenterY={0}
            viewKey={presetId}
            ariaLabel="Monotonicity intervals and derivative graph"
          />

          {showSignChart && (
            <div className="rounded-xl bg-[#0D152B] border border-white/10 p-3 space-y-2">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Analytic First Derivative Sign Chart
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {analysis.intervals.map((iv) => (
                  <div
                    key={iv.label}
                    className={`rounded-lg border px-3 py-2 text-center text-xs ${
                      iv.sign === '+'
                        ? 'bg-emerald-500/15 border-emerald-400/35 text-emerald-200'
                        : 'bg-rose-500/15 border-rose-400/35 text-rose-200'
                    }`}
                  >
                    <div className="text-base font-extrabold font-mono">{iv.sign}</div>
                    <div className="font-semibold">{iv.behaviour}</div>
                    <div className="font-mono text-[11px] opacity-85">{iv.label}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-5 space-y-3 text-xs">
          <div className="rounded-xl bg-[#0D152B] border border-white/10 p-4 text-white overflow-x-auto">
            <InlineMath math={analysis.tex} />
          </div>

          <div className="rounded-xl bg-[#0D152B] border border-white/10 p-4 space-y-3">
            {presetId === 'cubic_param' && (
              <div>
                <div className="flex justify-between">
                  <span className="text-slate-300">Coefficient a in x³ − ax</span>
                  <span className="font-mono font-bold text-amber-300">{fmtNum(paramA, 1)}</span>
                </div>
                <input type="range" min={-2} max={6} step={0.5} value={paramA} onChange={(e) => setParamA(parseFloat(e.target.value))} className="w-full accent-amber-400" />
              </div>
            )}

            <div>
              <div className="flex justify-between">
                <span className="text-slate-300">Selected x-coordinate</span>
                <span className="font-mono font-bold text-cyan-300">{fmtNum(cursorX, 2)}</span>
              </div>
              <input type="range" min={analysis.xMin} max={analysis.xMax} step={0.05} value={cursorX} onChange={(e) => setCursorX(parseFloat(e.target.value))} className="w-full accent-cyan-400" />
            </div>

            <div className="flex flex-wrap gap-2.5 text-[11px] text-slate-300">
              <label className="inline-flex items-center gap-1 cursor-pointer"><input type="checkbox" checked={showDerivGraph} onChange={(e) => setShowDerivGraph(e.target.checked)} />f&apos;(x)</label>
              <label className="inline-flex items-center gap-1 cursor-pointer"><input type="checkbox" checked={showSignChart} onChange={(e) => setShowSignChart(e.target.checked)} />Sign Chart</label>
              <label className="inline-flex items-center gap-1 cursor-pointer"><input type="checkbox" checked={showIncReg} onChange={(e) => setShowIncReg(e.target.checked)} />Increasing (+)</label>
              <label className="inline-flex items-center gap-1 cursor-pointer"><input type="checkbox" checked={showDecReg} onChange={(e) => setShowDecReg(e.target.checked)} />Decreasing (−)</label>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 text-center font-mono">
            <div className="rounded-xl bg-[#0D152B] border border-white/10 p-2.5">
              <span className="text-slate-400 text-[10px] block">f(x)</span>
              <strong className="text-white text-sm">{analysis.fx !== null ? fmtNum(analysis.fx, 2) : '—'}</strong>
            </div>
            <div className="rounded-xl bg-[#0D152B] border border-white/10 p-2.5">
              <span className="text-slate-400 text-[10px] block">f&apos;(x)</span>
              <strong className={`text-sm ${analysis.f1x !== null && analysis.f1x > 0 ? 'text-emerald-300' : analysis.f1x !== null && analysis.f1x < 0 ? 'text-rose-300' : 'text-amber-300'}`}>
                {analysis.f1x !== null ? fmtNum(analysis.f1x, 2) : '—'}
              </strong>
            </div>
            <div className="rounded-xl bg-[#0D152B] border border-white/10 p-2.5">
              <span className="text-slate-400 text-[10px] block">f&apos;&apos;(x)</span>
              <strong className="text-violet-300 text-sm">{analysis.f2x !== null ? fmtNum(analysis.f2x, 2) : '—'}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
