import React, { useMemo, useState } from 'react';
import { BlockMath } from '../../MathView';
import { evalPolyWithDerivatives } from '../../diffEngine';
import { closedIntervalExtrema, optimizeOpenBox } from '../../aodEngine';
import { fmtNum } from '../../../math-limits/limitsEngine';

type ExtremaMode = 'tests' | 'evt' | 'box';
type TestPresetId = 'x4' | 'negx4' | 'x3' | 'absx' | 'cubic';

interface TestPreset {
  id: TestPresetId;
  label: string;
  tex: string;
  fn: (x: number) => number;
  f1: (x: number) => number | null;
  f2: (x: number) => number | null;
  critX: number;
  fdtTransition: string;
  sdtResult: string;
  finalClass: string;
}

const TEST_PRESETS: TestPreset[] = [
  {
    id: 'x4',
    label: 'x⁴ (SDT Fails → Min)',
    tex: String.raw`f(x) = x^4, \; f'(0) = 0, \; f''(0) = 0`,
    fn: (x) => x ** 4,
    f1: (x) => 4 * x ** 3,
    f2: (x) => 12 * x * x,
    critX: 0,
    fdtTransition: '− → + across x = 0',
    sdtResult: 'INCONCLUSIVE (f"(0) = 0)',
    finalClass: 'Strict Local & Global Minimum at x = 0',
  },
  {
    id: 'negx4',
    label: '−x⁴ (SDT Fails → Max)',
    tex: String.raw`f(x) = -x^4, \; f'(0) = 0, \; f''(0) = 0`,
    fn: (x) => -(x ** 4),
    f1: (x) => -4 * x ** 3,
    f2: (x) => -12 * x * x,
    critX: 0,
    fdtTransition: '+ → − across x = 0',
    sdtResult: 'INCONCLUSIVE (f"(0) = 0)',
    finalClass: 'Strict Local & Global Maximum at x = 0',
  },
  {
    id: 'x3',
    label: 'x³ (SDT Fails → Neither)',
    tex: String.raw`f(x) = x^3, \; f'(0) = 0, \; f''(0) = 0`,
    fn: (x) => x ** 3,
    f1: (x) => 3 * x * x,
    f2: (x) => 6 * x,
    critX: 0,
    fdtTransition: '+ → + (NO sign change!)',
    sdtResult: 'INCONCLUSIVE (f"(0) = 0)',
    finalClass: 'Stationary Inflection — NO Extremum',
  },
  {
    id: 'absx',
    label: '|x| (Singular Crit Pt)',
    tex: String.raw`f(x) = |x|, \; f'(0) \text{ DNE}`,
    fn: (x) => Math.abs(x),
    f1: (x) => (Math.abs(x) < 1e-6 ? null : x > 0 ? 1 : -1),
    f2: (x) => (Math.abs(x) < 1e-6 ? null : 0),
    critX: 0,
    fdtTransition: '−1 → +1 across x = 0',
    sdtResult: 'NOT APPLICABLE (f\'(0) DNE)',
    finalClass: 'Sharp Corner Minimum at x = 0',
  },
  {
    id: 'cubic',
    label: 'x³ − 3x (SDT Works)',
    tex: String.raw`f(x) = x^3 - 3x, \; f'(1) = 0, \; f''(1) = 6 > 0`,
    fn: (x) => evalPolyWithDerivatives([0, -3, 0, 1], x).f,
    f1: (x) => evalPolyWithDerivatives([0, -3, 0, 1], x).f1,
    f2: (x) => evalPolyWithDerivatives([0, -3, 0, 1], x).f2,
    critX: 1,
    fdtTransition: '− → + across x = 1',
    sdtResult: 'f"(1) = +6 > 0 ⇒ Concave Up',
    finalClass: 'Local Minimum at x = 1 (and Local Max at x = −1)',
  },
];

export const ExtremaTestsOptimizationLab: React.FC<{ defaultMode?: ExtremaMode }> = ({
  defaultMode = 'tests',
}) => {
  const [mode, setMode] = useState<ExtremaMode>(defaultMode);
  const [testId, setTestId] = useState<TestPresetId>('x4');
  const [probeX, setProbeX] = useState<number>(0.4);

  // EVT interval endpoints for f(x) = x^3 - 3x + 1
  const [evtA, setEvtA] = useState<number>(-1.8);
  const [evtB, setEvtB] = useState<number>(2.2);

  // Open Box L = 12
  const boxL = 12;
  const [cutX, setCutX] = useState<number>(2.0);

  const activeTest = TEST_PRESETS.find((t) => t.id === testId) ?? TEST_PRESETS[0];

  const evtData = useMemo(() => {
    const fn = (x: number) => x * x * x - 3 * x + 1;
    return closedIntervalExtrema(fn, evtA, evtB, [-1, 1]);
  }, [evtA, evtB]);

  const boxRes = useMemo(() => optimizeOpenBox(boxL, cutX), [cutX]);

  // SVG Plot helpers
  const W = 440;
  const H = 225;
  const pad = { l: 38, r: 16, t: 18, b: 26 };
  const plotW = W - pad.l - pad.r;
  const plotH = H - pad.t - pad.b;

  const renderTestsSvg = () => {
    const xMin = -2.0;
    const xMax = 2.0;
    const yMin = -3.0;
    const yMax = 3.5;
    const sx = (x: number) => pad.l + ((x - xMin) / (xMax - xMin)) * plotW;
    const sy = (y: number) => pad.t + plotH - ((y - yMin) / (yMax - yMin)) * plotH;

    const pts: string[] = [];
    for (let i = 0; i <= 140; i++) {
      const x = xMin + (i / 140) * (xMax - xMin);
      const y = activeTest.fn(x);
      pts.push(`${i === 0 ? 'M' : 'L'} ${sx(x).toFixed(1)} ${sy(y).toFixed(1)}`);
    }
    const py = activeTest.fn(probeX);
    const pm = activeTest.f1(probeX);

    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto select-none font-mono">
        <defs>
          <clipPath id="ext-test-clip">
            <rect x={pad.l} y={pad.t} width={plotW} height={plotH} />
          </clipPath>
        </defs>
        <line x1={pad.l} y1={sy(0)} x2={pad.l + plotW} y2={sy(0)} stroke="#334155" strokeWidth={1.1} />
        <line x1={sx(0)} y1={pad.t} x2={sx(0)} y2={pad.t + plotH} stroke="#334155" strokeWidth={1.1} />
        <g clipPath="url(#ext-test-clip)">
          <path d={pts.join(' ')} fill="none" stroke="#38bdf8" strokeWidth={2.5} />
          {pm !== null && (
            <line
              x1={sx(probeX - 0.6)}
              y1={sy(py - pm * 0.6)}
              x2={sx(probeX + 0.6)}
              y2={sy(py + pm * 0.6)}
              stroke="#fbbf24"
              strokeWidth={2}
            />
          )}
        </g>
        <circle cx={sx(activeTest.critX)} cy={sy(activeTest.fn(activeTest.critX))} r={5} fill="#fb7185" stroke="#fff" strokeWidth={1.4} />
        <circle cx={sx(probeX)} cy={sy(py)} r={4.5} fill="#34d399" />
        <text x={pad.l + 8} y={pad.t + 14} fill="#fb7185" fontSize="9.5">
          Rose Dot: Critical x = {activeTest.critX}
        </text>
      </svg>
    );
  };

  const renderEvtSvg = () => {
    const xMin = -2.6;
    const xMax = 2.6;
    const yMin = -4.5;
    const yMax = 5.5;
    const sx = (x: number) => pad.l + ((x - xMin) / (xMax - xMin)) * plotW;
    const sy = (y: number) => pad.t + plotH - ((y - yMin) / (yMax - yMin)) * plotH;
    const fn = (x: number) => x * x * x - 3 * x + 1;

    const fullPts: string[] = [];
    const activePts: string[] = [];
    for (let i = 0; i <= 160; i++) {
      const x = xMin + (i / 160) * (xMax - xMin);
      const y = fn(x);
      fullPts.push(`${i === 0 ? 'M' : 'L'} ${sx(x).toFixed(1)} ${sy(y).toFixed(1)}`);
      if (x >= Math.min(evtA, evtB) && x <= Math.max(evtA, evtB)) {
        activePts.push(`${activePts.length === 0 ? 'M' : 'L'} ${sx(x).toFixed(1)} ${sy(y).toFixed(1)}`);
      }
    }

    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto select-none font-mono">
        <rect
          x={sx(Math.min(evtA, evtB))}
          y={pad.t}
          width={Math.max(2, sx(Math.max(evtA, evtB)) - sx(Math.min(evtA, evtB)))}
          height={plotH}
          fill="#06b6d4"
          fillOpacity={0.08}
        />
        <line x1={pad.l} y1={sy(0)} x2={pad.l + plotW} y2={sy(0)} stroke="#334155" strokeWidth={1} />
        <path d={fullPts.join(' ')} fill="none" stroke="#475569" strokeWidth={1.6} strokeDasharray="3 3" />
        {activePts.length > 1 && <path d={activePts.join(' ')} fill="none" stroke="#38bdf8" strokeWidth={2.7} />}
        {evtData.candidates.map((cand, idx) => (
          <circle
            key={idx}
            cx={sx(cand.x)}
            cy={sy(cand.y)}
            r={4.5}
            fill={cand.source === 'endpoint' ? '#f59e0b' : '#22d3ee'}
          />
        ))}
        <circle cx={sx(evtData.absMax.x)} cy={sy(evtData.absMax.y)} r={6.5} fill="none" stroke="#10b981" strokeWidth={2.2} />
        <circle cx={sx(evtData.absMin.x)} cy={sy(evtData.absMin.y)} r={6.5} fill="none" stroke="#fb7185" strokeWidth={2.2} />
        <text x={pad.l + 8} y={pad.t + 14} fill="#10b981" fontSize="9.5">
          Green Ring: Global Max ({fmtNum(evtData.absMax.x, 1)}, {fmtNum(evtData.absMax.y, 2)})
        </text>
        <text x={pad.l + 8} y={pad.t + 27} fill="#fb7185" fontSize="9.5">
          Rose Ring: Global Min ({fmtNum(evtData.absMin.x, 1)}, {fmtNum(evtData.absMin.y, 2)})
        </text>
      </svg>
    );
  };

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-cyan-500/25 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
            Modules 13–14 Lab · Derivative Tests, EVT &amp; Open-Box Optimization
          </span>
          <h4 className="text-sm font-bold text-white font-heading">
            FDT vs SDT Inconclusive Cases, Closed-Interval Extrema &amp; V(x) Optimizer
          </h4>
        </div>

        <div className="flex flex-wrap gap-1 p-1 bg-black/40 rounded-xl border border-white/10">
          {(
            [
              ['tests', 'FDT vs SDT'],
              ['evt', 'Closed-Interval EVT'],
              ['box', 'Open-Box Max Volume'],
            ] as const
          ).map(([id, lbl]) => (
            <button
              key={id}
              type="button"
              onClick={() => setMode(id)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-mono cursor-pointer transition ${
                mode === id
                  ? 'bg-cyan-500/25 text-cyan-200 border border-cyan-500/40 font-bold'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>
      </div>

      {mode === 'tests' && (
        <div className="space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {TEST_PRESETS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setTestId(t.id);
                  setProbeX(t.critX + 0.4);
                }}
                className={`px-2.5 py-1 rounded-lg text-xs font-mono border cursor-pointer ${
                  testId === t.id
                    ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold'
                    : 'bg-white/5 border-white/10 text-white/60 hover:text-white'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            <div className="lg:col-span-7 bg-[#090D22] p-2.5 rounded-xl border border-white/10">
              {renderTestsSvg()}
            </div>
            <div className="lg:col-span-5 space-y-3 text-xs font-mono">
              <div className="p-2.5 rounded-xl bg-black/50 border border-white/10">
                <BlockMath math={activeTest.tex} className="!my-1 !py-2" />
              </div>
              <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-2">
                <div className="flex justify-between">
                  <span className="text-emerald-300 font-bold">Slope Probe x:</span>
                  <span className="text-white font-bold">
                    x = {fmtNum(probeX, 2)} (f&apos; = {activeTest.f1(probeX) !== null ? fmtNum(activeTest.f1(probeX)!, 2) : 'DNE'})
                  </span>
                </div>
                <input
                  type="range"
                  min="-1.5"
                  max="1.8"
                  step="0.05"
                  value={probeX}
                  onChange={(e) => setProbeX(parseFloat(e.target.value))}
                  className="w-full accent-emerald-400 cursor-pointer"
                />
              </div>
              <div className="p-3 rounded-xl bg-black/50 border border-white/10 space-y-1.5 text-[11px]">
                <div className="text-cyan-300">
                  <span className="font-bold">FDT Sign Shift: </span>
                  {activeTest.fdtTransition}
                </div>
                <div className="text-amber-300">
                  <span className="font-bold">SDT Check: </span>
                  {activeTest.sdtResult}
                </div>
                <div className="pt-1 border-t border-white/10 text-emerald-300 font-sans font-semibold">
                  Verdict: {activeTest.finalClass}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {mode === 'evt' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          <div className="lg:col-span-7 bg-[#090D22] p-2.5 rounded-xl border border-white/10">
            {renderEvtSvg()}
          </div>
          <div className="lg:col-span-5 space-y-3 text-xs font-mono">
            <div className="p-2.5 rounded-xl bg-black/50 border border-white/10">
              <BlockMath math={String.raw`f(x) = x^3 - 3x + 1 \text{ on } [a, b]`} className="!my-1 !py-2" />
            </div>
            <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-2">
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-amber-300 font-bold">Left Endpoint a:</span>
                  <span className="text-white font-bold">{fmtNum(evtA, 1)}</span>
                </div>
                <input
                  type="range"
                  min="-2.4"
                  max="0.2"
                  step="0.1"
                  value={evtA}
                  onChange={(e) => setEvtA(parseFloat(e.target.value))}
                  className="w-full accent-amber-400 cursor-pointer"
                />
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-cyan-300 font-bold">Right Endpoint b:</span>
                  <span className="text-white font-bold">{fmtNum(evtB, 1)}</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="2.4"
                  step="0.1"
                  value={evtB}
                  onChange={(e) => setEvtB(parseFloat(e.target.value))}
                  className="w-full accent-cyan-400 cursor-pointer"
                />
              </div>
            </div>
            <div className="p-3 rounded-xl bg-black/50 border border-white/10 space-y-1 text-[11px]">
              <div className="text-white/70 font-bold">Candidate Table (Endpoints + Interior Critical Pts):</div>
              {evtData.candidates.map((c, idx) => (
                <div key={idx} className="flex justify-between text-slate-300">
                  <span>
                    x = {fmtNum(c.x, 1)} ({c.source})
                  </span>
                  <span className="font-bold text-white">f = {fmtNum(c.y, 2)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {mode === 'box' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          <div className="lg:col-span-6 bg-[#090D22] p-3 rounded-xl border border-white/10 flex justify-center">
            <svg viewBox="0 0 260 230" className="w-full max-w-[260px] h-auto select-none font-mono">
              {(() => {
                const sq = 168;
                const ox = 46;
                const oy = 32;
                const cutPx = (cutX / boxL) * sq;
                return (
                  <>
                    {/* Full 12x12 sheet */}
                    <rect x={ox} y={oy} width={sq} height={sq} fill="#0ea5e9" fillOpacity={0.14} stroke="#38bdf8" strokeWidth={1.8} />
                    {/* Folded base */}
                    <rect
                      x={ox + cutPx}
                      y={oy + cutPx}
                      width={Math.max(2, sq - 2 * cutPx)}
                      height={Math.max(2, sq - 2 * cutPx)}
                      fill="#10b981"
                      fillOpacity={0.22}
                      stroke="#34d399"
                      strokeDasharray="4 2"
                      strokeWidth={1.5}
                    />
                    {/* 4 Corner Cutouts */}
                    {[
                      [ox, oy],
                      [ox + sq - cutPx, oy],
                      [ox, oy + sq - cutPx],
                      [ox + sq - cutPx, oy + sq - cutPx],
                    ].map(([cx, cy], i) => (
                      <rect
                        key={i}
                        x={cx}
                        y={cy}
                        width={cutPx}
                        height={cutPx}
                        fill="#f43f5e"
                        fillOpacity={0.4}
                        stroke="#fb7185"
                        strokeWidth={1.2}
                      />
                    ))}
                    <text x={ox + sq / 2} y={oy - 10} textAnchor="middle" fill="#bae6fd" fontSize="10.5" fontWeight="bold">
                      Square Sheet L = 12
                    </text>
                    <text x={ox + cutPx / 2} y={oy + cutPx / 2 + 3} textAnchor="middle" fill="#fda4af" fontSize="9.5" fontWeight="bold">
                      x
                    </text>
                    <text x={ox + sq / 2} y={oy + sq / 2 + 4} textAnchor="middle" fill="#6ee7b7" fontSize="10" fontWeight="bold">
                      Base: {fmtNum(boxRes.baseSide, 1)}²
                    </text>
                  </>
                );
              })()}
            </svg>
          </div>

          <div className="lg:col-span-6 space-y-3 text-xs font-mono">
            <div className="p-2.5 rounded-xl bg-black/50 border border-white/10">
              <BlockMath
                math={String.raw`V(x) = x(12 - 2x)^2 \implies x_{\text{opt}} = \frac{L}{6} = 2`}
                className="!my-1 !py-2"
              />
            </div>

            <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-2">
              <div className="flex justify-between">
                <span className="text-rose-300 font-bold">Corner Cut x (0 &lt; x &lt; 6):</span>
                <span className="text-white font-bold">x = {fmtNum(cutX, 2)}</span>
              </div>
              <input
                type="range"
                min="0.2"
                max="5.8"
                step="0.1"
                value={cutX}
                onChange={(e) => setCutX(parseFloat(e.target.value))}
                className="w-full accent-rose-400 cursor-pointer"
              />
              <button
                type="button"
                onClick={() => setCutX(2.0)}
                className="w-full py-1 rounded bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-200 text-[11px] cursor-pointer"
              >
                Snap to Optimal Cut x = L/6 = 2 (V_max = 128)
              </button>
            </div>

            <div className="p-3 rounded-xl bg-black/50 border border-white/10 space-y-1 text-[11px]">
              <div className="flex justify-between text-cyan-300">
                <span>Current Volume V(x):</span>
                <span className="font-bold">{fmtNum(boxRes.volume, 2)} units³</span>
              </div>
              <div className="flex justify-between text-amber-300">
                <span>Derivative dV/dx:</span>
                <span className="font-bold">{fmtNum(boxRes.dV, 2)}</span>
              </div>
              <div className="flex justify-between text-emerald-300">
                <span>Global Maximum V(2):</span>
                <span className="font-bold">{fmtNum(boxRes.maxVolume, 2)} units³</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
