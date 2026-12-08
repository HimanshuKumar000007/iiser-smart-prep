import React, { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { DiffGraphSVG } from '../../DiffGraphSVG';
import {
  optimizeFixedPerimeterRectangle,
  optimizeFixedAreaRectangle,
  optimizeOpenBox,
  optimizeClosedCylinder,
  closedIntervalExtrema,
} from '../../aodEngine';
import { fmtNum } from '../../../math-limits/limitsEngine';
import { InlineMath } from '../../MathView';

type OptMode = 'rect_area' | 'rect_perim' | 'open_box' | 'cylinder' | 'interval';

export const OptimizationStudioLab: React.FC = () => {
  const [mode, setMode] = useState<OptMode>('rect_area');
  const [perimP, setPerimP] = useState<number>(40);
  const [rectX, setRectX] = useState<number>(6);

  const [fixedArea, setFixedArea] = useState<number>(100);
  const [areaRectX, setAreaRectX] = useState<number>(5);

  const [sheetL, setSheetL] = useState<number>(12);
  const [cutX, setCutX] = useState<number>(1.2);
  const [foldProgress, setFoldProgress] = useState<number>(1);

  const [cylV0, setCylV0] = useState<number>(16 * Math.PI);
  const [cylR, setCylR] = useState<number>(1.4);

  const [intLow, setIntLow] = useState<number>(-2);
  const [intHigh, setIntHigh] = useState<number>(3);
  const [intFn, setIntFn] = useState<'x2' | 'cubic' | 'open01'>('x2');

  const [showDerivInfo, setShowDerivInfo] = useState<boolean>(true);
  const [showOptOverlay, setShowOptOverlay] = useState<boolean>(true);

  const rectAreaRes = useMemo(() => optimizeFixedPerimeterRectangle(perimP, rectX), [perimP, rectX]);
  const rectPerimRes = useMemo(() => optimizeFixedAreaRectangle(fixedArea, areaRectX), [fixedArea, areaRectX]);
  const boxRes = useMemo(() => optimizeOpenBox(sheetL, cutX), [sheetL, cutX]);
  const cylRes = useMemo(() => optimizeClosedCylinder(cylV0, cylR), [cylV0, cylR]);
  const intRes = useMemo(() => {
    const lo = Math.min(intLow, intHigh - 0.5);
    const hi = Math.max(intHigh, lo + 0.5);
    if (intFn === 'x2') {
      return closedIntervalExtrema((x) => x * x, lo, hi, [0]);
    }
    if (intFn === 'cubic') {
      return closedIntervalExtrema((x) => x ** 3 - 3 * x, lo, hi, [-1, 1]);
    }
    return closedIntervalExtrema((x) => x, 0, 1, []);
  }, [intFn, intLow, intHigh]);

  const handleReset = () => {
    setPerimP(40);
    setRectX(6);
    setFixedArea(100);
    setAreaRectX(5);
    setSheetL(12);
    setCutX(2);
    setCylV0(16 * Math.PI);
    setCylR(2);
    setIntLow(-2);
    setIntHigh(3);
  };

  return (
    <div className="my-8 rounded-2xl border border-cyan-500/25 bg-[#080E1E] p-5 sm:p-6 shadow-xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-cyan-300">
            Interactive Laboratory 18 • Final Signature Studio
          </div>
          <h4 className="text-lg font-bold text-white mt-0.5 font-heading">
            Mathematical Optimization &amp; Absolute Extrema Studio
          </h4>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {(
          [
            ['rect_area', 'Mode A · Max Area (Fixed P)'],
            ['rect_perim', 'Mode B · Min Perimeter (Fixed A)'],
            ['open_box', 'Mode C · Open-Box Volume'],
            ['cylinder', 'Mode D · Cylinder Surface Area'],
            ['interval', 'Mode E · Interval Extrema'],
          ] as [OptMode, string][]
        ).map(([m, lbl]) => (
          <button
            key={m}
            type="button"
            onClick={() => setMode(m)}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium border cursor-pointer ${
              mode === m ? 'bg-amber-500 text-black border-amber-400 font-bold' : 'bg-[#0C1429] text-slate-300 border-white/10 hover:border-cyan-400/40'
            }`}
          >
            {lbl}
          </button>
        ))}
      </div>

      {mode === 'rect_area' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-7 space-y-3">
            {/* Synchronized Geometry + Objective Curve */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="rounded-2xl bg-[#050814] border border-white/10 p-3 flex flex-col items-center justify-center">
                <div className="text-[11px] font-bold text-slate-400 mb-2">Current Rectangle vs Optimal Square</div>
                <svg viewBox="0 0 220 180" className="w-full h-auto">
                  {(() => {
                    const maxDim = Math.max(10, perimP / 2);
                    const s = 140 / maxDim;
                    const optW = rectAreaRes.optLength * s;
                    const curW = Math.max(4, rectX * s);
                    const curH = Math.max(4, rectAreaRes.width * s);
                    return (
                      <g>
                        {showOptOverlay && (
                          <rect x={25} y={160 - optW} width={optW} height={optW} fill="none" stroke="#34D399" strokeWidth={1.6} strokeDasharray="4 3" />
                        )}
                        <rect x={25} y={160 - curH} width={curW} height={curH} fill="#38BDF8" fillOpacity={0.22} stroke="#38BDF8" strokeWidth={2.2} />
                        <text x={25 + curW / 2} y={174} textAnchor="middle" fill="#38BDF8" fontSize={10} fontFamily="monospace">
                          x={fmtNum(rectX, 1)}
                        </text>
                        <text x={28 + curW} y={160 - curH / 2} fill="#FBBF24" fontSize={10} fontFamily="monospace">
                          y={fmtNum(rectAreaRes.width, 1)}
                        </text>
                      </g>
                    );
                  })()}
                </svg>
              </div>
              <DiffGraphSVG
                curves={[{ fn: (x) => (x > 0 && x < perimP / 2 ? x * (perimP / 2 - x) : null), color: '#38BDF8', breaks: [0, perimP / 2], width: 2.5 }]}
                markers={[
                  ...(showOptOverlay ? [{ x: rectAreaRes.optLength, y: rectAreaRes.maxArea, kind: 'filled' as const, color: '#34D399', label: 'Max' }] : []),
                  { x: rectX, y: rectAreaRes.area, kind: 'filled', color: '#FBBF24' },
                ]}
                initialHalfSpan={perimP * 0.4}
                initialCenterX={perimP / 4}
                initialCenterY={rectAreaRes.maxArea * 0.55}
                viewKey={`ra-${perimP}`}
                allowZoomPan={false}
              />
            </div>
          </div>

          <div className="lg:col-span-5 space-y-3 text-xs">
            <div className="rounded-xl bg-[#0D152B] border border-white/10 p-4 space-y-3">
              <div>
                <div className="flex justify-between"><span>Fixed Perimeter P</span><span className="font-mono text-cyan-300">{fmtNum(perimP, 1)} units</span></div>
                <input type="range" min={12} max={80} step={4} value={perimP} onChange={(e) => { const np = parseFloat(e.target.value); setPerimP(np); setRectX(Math.min(np / 2 - 1, Math.max(1, rectX))); }} className="w-full accent-cyan-400" />
              </div>
              <div>
                <div className="flex justify-between"><span>Length x (0 &lt; x &lt; {fmtNum(perimP / 2, 1)})</span><span className="font-mono text-amber-300">{fmtNum(rectX, 2)} units</span></div>
                <input type="range" min={0.5} max={perimP / 2 - 0.5} step={0.25} value={rectX} onChange={(e) => setRectX(parseFloat(e.target.value))} className="w-full accent-amber-400" />
              </div>
              <button type="button" onClick={() => setRectX(rectAreaRes.optLength)} className="w-full py-1.5 rounded-lg bg-emerald-500/20 border border-emerald-400/35 text-emerald-200 font-semibold cursor-pointer">
                Snap to Maximum-Area Square (x = {fmtNum(rectAreaRes.optLength, 2)})
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2 font-mono">
              <div className="rounded-xl bg-[#0D152B] border border-white/10 p-3">
                <span className="text-slate-400 text-[10px] block">Current Area</span>
                <strong className="text-white text-base">{fmtNum(rectAreaRes.area, 2)}</strong>
              </div>
              <div className="rounded-xl bg-[#0D152B] border border-white/10 p-3">
                <span className="text-slate-400 text-[10px] block">Maximum Possible Area</span>
                <strong className="text-emerald-300 text-base">{fmtNum(rectAreaRes.maxArea, 2)}</strong>
              </div>
            </div>

            {showDerivInfo && (
              <div className="rounded-xl bg-cyan-500/10 border border-cyan-400/25 p-3.5 space-y-1 text-cyan-100">
                <InlineMath math={String.raw`A(x) = x(${fmtNum(perimP / 2, 1)} - x),\quad A'(x) = ${fmtNum(rectAreaRes.dA, 2)},\quad A''(x) = -2 < 0`} />
                <div>The current rectangle achieves <strong>{fmtNum(rectAreaRes.percentOfMax, 1)}%</strong> of maximum area.</div>
              </div>
            )}
          </div>
        </div>
      )}

      {mode === 'rect_perim' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-7">
            <DiffGraphSVG
              curves={[{ fn: (x) => (x > 0.4 ? 2 * (x + fixedArea / x) : null), color: '#38BDF8', breaks: [0], width: 2.5 }]}
              markers={[
                ...(showOptOverlay ? [{ x: rectPerimRes.optSide, y: rectPerimRes.minPerimeter, kind: 'filled' as const, color: '#34D399', label: `Min (${fmtNum(rectPerimRes.optSide, 1)}, ${fmtNum(rectPerimRes.minPerimeter, 1)})` }] : []),
                { x: areaRectX, y: rectPerimRes.perimeter, kind: 'filled', color: '#FBBF24' },
              ]}
              initialHalfSpan={rectPerimRes.optSide * 2.2}
              initialCenterX={rectPerimRes.optSide * 1.2}
              initialCenterY={rectPerimRes.minPerimeter * 1.1}
              viewKey={`rp-${fixedArea}`}
            />
          </div>
          <div className="lg:col-span-5 space-y-3 text-xs">
            <div className="rounded-xl bg-[#0D152B] border border-white/10 p-4 space-y-3">
              <div>
                <div className="flex justify-between"><span>Fixed Area A₀</span><span className="font-mono text-cyan-300">{fmtNum(fixedArea, 0)} sq units</span></div>
                <input type="range" min={16} max={256} step={4} value={fixedArea} onChange={(e) => setFixedArea(parseFloat(e.target.value))} className="w-full accent-cyan-400" />
              </div>
              <div>
                <div className="flex justify-between"><span>Length x (&gt; 0)</span><span className="font-mono text-amber-300">{fmtNum(areaRectX, 2)} units</span></div>
                <input type="range" min={2} max={30} step={0.5} value={areaRectX} onChange={(e) => setAreaRectX(parseFloat(e.target.value))} className="w-full accent-amber-400" />
              </div>
              <button type="button" onClick={() => setAreaRectX(rectPerimRes.optSide)} className="w-full py-1.5 rounded-lg bg-emerald-500/20 border border-emerald-400/35 text-emerald-200 font-semibold cursor-pointer">
                Snap to Square x = y = √A₀ = {fmtNum(rectPerimRes.optSide, 2)}
              </button>
            </div>
            <div className="rounded-xl bg-emerald-500/10 border border-emerald-400/25 p-4 space-y-1 text-emerald-100">
              <div>Width y = A₀/x = <strong>{fmtNum(rectPerimRes.width, 2)}</strong> (constant xy = {fmtNum(fixedArea, 0)})</div>
              <div>Current Perimeter = <strong>{fmtNum(rectPerimRes.perimeter, 2)}</strong> | Minimum = <strong>{fmtNum(rectPerimRes.minPerimeter, 2)}</strong></div>
              <div><InlineMath math={String.raw`P'(x) = ${fmtNum(rectPerimRes.dP, 3)},\; P''(x) = ${fmtNum(rectPerimRes.d2P, 3)} > 0`} /></div>
            </div>
          </div>
        </div>
      )}

      {mode === 'open_box' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-2xl bg-[#050814] border border-white/10 p-3 flex flex-col items-center justify-center">
              <div className="text-[11px] font-bold text-slate-400 mb-2">Sheet with Corner Cutouts &amp; Fold</div>
              <svg viewBox="0 0 200 185" className="w-full h-auto">
                {(() => {
                  const S = 136;
                  const ratio = cutX / sheetL;
                  const cPx = ratio * S;
                  const inset = foldProgress * cPx * 0.45;
                  return (
                    <g>
                      <rect x={32} y={20} width={S} height={S} fill="#1E293B" fillOpacity={0.3} stroke="#64748B" strokeDasharray="3 3" />
                      {/* Four removed corners */}
                      {[[32, 20], [32 + S - cPx, 20], [32, 20 + S - cPx], [32 + S - cPx, 20 + S - cPx]].map(([cx0, cy0], i) => (
                        <rect key={i} x={cx0} y={cy0} width={cPx} height={cPx} fill="#F43F5E" fillOpacity={0.35} stroke="#F43F5E" />
                      ))}
                      {/* Base + folded flaps */}
                      <rect x={32 + cPx} y={20 + cPx} width={S - 2 * cPx} height={S - 2 * cPx} fill="#38BDF8" fillOpacity={0.28} stroke="#38BDF8" strokeWidth={2} />
                      <rect x={32 + cPx} y={20 + inset} width={S - 2 * cPx} height={cPx - inset} fill="#34D399" fillOpacity={0.24} stroke="#34D399" />
                      <rect x={32 + cPx} y={20 + S - cPx} width={S - 2 * cPx} height={cPx - inset} fill="#34D399" fillOpacity={0.24} stroke="#34D399" />
                      <text x={100} y={174} textAnchor="middle" fill="#e2e8f0" fontSize={10} fontFamily="monospace">
                        Base {fmtNum(boxRes.baseSide, 1)}×{fmtNum(boxRes.baseSide, 1)}, Height {fmtNum(cutX, 2)}
                      </text>
                    </g>
                  );
                })()}
              </svg>
            </div>
            <DiffGraphSVG
              curves={[{ fn: (x) => (x > 0 && x < sheetL / 2 ? x * (sheetL - 2 * x) ** 2 : null), color: '#38BDF8', breaks: [0, sheetL / 2], width: 2.5 }]}
              markers={[
                ...(showOptOverlay ? [{ x: boxRes.optCut, y: boxRes.maxVolume, kind: 'filled' as const, color: '#34D399', label: `Max (${fmtNum(boxRes.optCut, 1)}, ${fmtNum(boxRes.maxVolume, 0)})` }] : []),
                { x: cutX, y: boxRes.volume, kind: 'filled', color: '#FBBF24' },
              ]}
              initialHalfSpan={sheetL * 0.45}
              initialCenterX={sheetL / 4}
              initialCenterY={boxRes.maxVolume * 0.55}
              viewKey={`box-${sheetL}`}
              allowZoomPan={false}
            />
          </div>

          <div className="lg:col-span-5 space-y-3 text-xs">
            <div className="rounded-xl bg-[#0D152B] border border-white/10 p-4 space-y-3">
              <div>
                <div className="flex justify-between"><span>Square Sheet Side L</span><span className="font-mono text-cyan-300">{fmtNum(sheetL, 0)}</span></div>
                <input type="range" min={6} max={24} step={3} value={sheetL} onChange={(e) => { const nl = parseFloat(e.target.value); setSheetL(nl); setCutX(Math.min(nl / 2 - 0.5, cutX)); }} className="w-full accent-cyan-400" />
              </div>
              <div>
                <div className="flex justify-between"><span>Corner cut x (0 &lt; x &lt; L/2)</span><span className="font-mono text-amber-300">{fmtNum(cutX, 2)}</span></div>
                <input type="range" min={0.2} max={sheetL / 2 - 0.2} step={0.2} value={cutX} onChange={(e) => setCutX(parseFloat(e.target.value))} className="w-full accent-amber-400" />
              </div>
              <div>
                <div className="flex justify-between"><span>Fold visualization</span><span className="font-mono">{Math.round(foldProgress * 100)}%</span></div>
                <input type="range" min={0} max={1} step={0.1} value={foldProgress} onChange={(e) => setFoldProgress(parseFloat(e.target.value))} className="w-full accent-emerald-400" />
              </div>
              <button type="button" onClick={() => setCutX(boxRes.optCut)} className="w-full py-1.5 rounded-lg bg-emerald-500/20 border border-emerald-400/35 text-emerald-200 font-semibold cursor-pointer">
                Snap to Optimum x = L/6 = {fmtNum(boxRes.optCut, 2)}
              </button>
            </div>
            <div className="rounded-xl bg-emerald-500/10 border border-emerald-400/25 p-4 space-y-1 text-emerald-100">
              <div>Dimensions: <strong>{fmtNum(boxRes.baseSide, 2)} × {fmtNum(boxRes.baseSide, 2)} × {fmtNum(cutX, 2)}</strong></div>
              <div>Current V = <strong>{fmtNum(boxRes.volume, 2)}</strong> | Max V = <strong>{fmtNum(boxRes.maxVolume, 2)}</strong> (= 2L³/27)</div>
              <div><InlineMath math={String.raw`V'(x) = (L-2x)(L-6x) = ${fmtNum(boxRes.dV, 2)}`} /></div>
            </div>
          </div>
        </div>
      )}

      {mode === 'cylinder' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-7">
            <DiffGraphSVG
              curves={[{ fn: (r) => (r > 0.35 ? 2 * Math.PI * r * r + (2 * cylV0) / r : null), color: '#38BDF8', breaks: [0], width: 2.5 }]}
              markers={[
                ...(showOptOverlay ? [{ x: cylRes.optRadius, y: cylRes.minSurfaceArea, kind: 'filled' as const, color: '#34D399', label: `Min r=${fmtNum(cylRes.optRadius, 2)}` }] : []),
                { x: cylR, y: cylRes.surfaceArea, kind: 'filled', color: '#FBBF24' },
              ]}
              initialHalfSpan={cylRes.optRadius * 2.5}
              initialCenterX={cylRes.optRadius * 1.2}
              initialCenterY={cylRes.minSurfaceArea * 1.15}
              viewKey={`cyl-${cylV0}`}
            />
          </div>
          <div className="lg:col-span-5 space-y-3 text-xs">
            <div className="rounded-xl bg-[#0D152B] border border-white/10 p-4 space-y-3">
              <div>
                <div className="flex justify-between"><span>Fixed Volume V₀/π</span><span className="font-mono text-cyan-300">{fmtNum(cylV0 / Math.PI, 1)}π</span></div>
                <input type="range" min={8} max={64} step={4} value={Math.round(cylV0 / Math.PI)} onChange={(e) => setCylV0(parseFloat(e.target.value) * Math.PI)} className="w-full accent-cyan-400" />
              </div>
              <div>
                <div className="flex justify-between"><span>Radius r (&gt; 0)</span><span className="font-mono text-amber-300">{fmtNum(cylR, 2)}</span></div>
                <input type="range" min={0.5} max={5.5} step={0.1} value={cylR} onChange={(e) => setCylR(parseFloat(e.target.value))} className="w-full accent-amber-400" />
              </div>
              <button type="button" onClick={() => setCylR(Number(cylRes.optRadius.toFixed(2)))} className="w-full py-1.5 rounded-lg bg-emerald-500/20 border border-emerald-400/35 text-emerald-200 font-semibold cursor-pointer">
                Snap to Optimum h = 2r (r = {fmtNum(cylRes.optRadius, 2)})
              </button>
            </div>
            <div className="rounded-xl bg-emerald-500/10 border border-emerald-400/25 p-4 space-y-1 text-emerald-100">
              <div>Required height h = V₀/(πr²) = <strong>{fmtNum(cylRes.height, 2)}</strong> (opt h = 2r = {fmtNum(cylRes.optHeight, 2)})</div>
              <div>Surface Area S = <strong>{fmtNum(cylRes.surfaceArea, 2)}</strong> | Min S = <strong>{fmtNum(cylRes.minSurfaceArea, 2)}</strong> (= {fmtNum(cylRes.minSurfaceArea / Math.PI, 1)}π)</div>
            </div>
          </div>
        </div>
      )}

      {mode === 'interval' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-7">
            <DiffGraphSVG
              curves={[
                {
                  fn: (x) =>
                    intFn === 'open01'
                      ? x > 0 && x < 1
                        ? x
                        : null
                      : intFn === 'x2'
                      ? x * x
                      : x ** 3 - 3 * x,
                  color: '#38BDF8',
                  breaks: intFn === 'open01' ? [0, 1] : [],
                  width: 2.6,
                },
              ]}
              markers={
                intFn === 'open01'
                  ? [
                      { x: 0, y: 0, kind: 'open', color: '#F43F5E', label: '0 NOT attained' },
                      { x: 1, y: 1, kind: 'open', color: '#F43F5E', label: '1 NOT attained' },
                    ]
                  : [
                      { x: intRes.absMin.x, y: intRes.absMin.y, kind: 'filled', color: '#F43F5E', label: `Abs Min (${fmtNum(intRes.absMin.x, 1)}, ${fmtNum(intRes.absMin.y, 1)})` },
                      { x: intRes.absMax.x, y: intRes.absMax.y, kind: 'filled', color: '#34D399', label: `Abs Max (${fmtNum(intRes.absMax.x, 1)}, ${fmtNum(intRes.absMax.y, 1)})` },
                    ]
              }
              initialHalfSpan={3.8}
              initialCenterX={intFn === 'open01' ? 0.5 : 0.5}
              initialCenterY={intFn === 'x2' ? 3 : 0.5}
              viewKey={intFn}
            />
          </div>
          <div className="lg:col-span-5 space-y-3 text-xs">
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={() => setIntFn('x2')} className={`px-3 py-1.5 rounded-lg border cursor-pointer ${intFn === 'x2' ? 'bg-cyan-500/25 border-cyan-400 text-white' : 'bg-white/5 border-white/10 text-slate-300'}`}>x² on [a, b]</button>
              <button type="button" onClick={() => setIntFn('cubic')} className={`px-3 py-1.5 rounded-lg border cursor-pointer ${intFn === 'cubic' ? 'bg-cyan-500/25 border-cyan-400 text-white' : 'bg-white/5 border-white/10 text-slate-300'}`}>x³ − 3x on [a, b]</button>
              <button type="button" onClick={() => setIntFn('open01')} className={`px-3 py-1.5 rounded-lg border cursor-pointer ${intFn === 'open01' ? 'bg-cyan-500/25 border-cyan-400 text-white' : 'bg-white/5 border-white/10 text-slate-300'}`}>x on open (0, 1)</button>
            </div>
            {intFn !== 'open01' && (
              <div className="rounded-xl bg-[#0D152B] border border-white/10 p-4 grid grid-cols-2 gap-2">
                <div>
                  <label className="text-slate-400 block mb-1">Lower endpoint a</label>
                  <input type="number" step={0.5} value={intLow} onChange={(e) => setIntLow(Number(e.target.value) || 0)} className="w-full px-2 py-1.5 rounded-lg bg-[#070C1A] border border-white/15 text-white font-mono" />
                </div>
                <div>
                  <label className="text-slate-400 block mb-1">Upper endpoint b</label>
                  <input type="number" step={0.5} value={intHigh} onChange={(e) => setIntHigh(Number(e.target.value) || 1)} className="w-full px-2 py-1.5 rounded-lg bg-[#070C1A] border border-white/15 text-white font-mono" />
                </div>
              </div>
            )}
            <div className="rounded-xl bg-[#0D152B] border border-white/10 p-4 space-y-1.5">
              {intFn === 'open01' ? (
                <div className="text-rose-200">
                  <strong>Open Interval Failure of EVT:</strong> Over <InlineMath math="(0, 1)" />, <InlineMath math={String.raw`\inf f = 0`} /> and <InlineMath math={String.raw`\sup f = 1`} />, yet <strong>neither value is attained</strong> because <InlineMath math={String.raw`0, 1 \notin (0, 1)`} />!
                </div>
              ) : (
                <>
                  <div className="font-bold text-cyan-300">Candidate Comparison</div>
                  {intRes.candidates.map((c) => (
                    <div key={`${c.source}-${c.x}`} className="font-mono text-slate-300">
                      {c.source === 'endpoint' ? 'Endpoint' : 'Critical'} x = {fmtNum(c.x, 2)} → f(x) = {fmtNum(c.y, 2)}
                    </div>
                  ))}
                  <div className="pt-1 text-emerald-300 font-semibold">
                    Abs Max = {fmtNum(intRes.absMax.y, 2)} (at x = {fmtNum(intRes.absMax.x, 2)}) · Abs Min = {fmtNum(intRes.absMin.y, 2)} (at x = {fmtNum(intRes.absMin.x, 2)})
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      <div className="flex flex-wrap gap-4 text-xs text-slate-300 pt-1">
        <label className="inline-flex items-center gap-1.5 cursor-pointer"><input type="checkbox" checked={showDerivInfo} onChange={(e) => setShowDerivInfo(e.target.checked)} />Show derivative &amp; formula</label>
        <label className="inline-flex items-center gap-1.5 cursor-pointer"><input type="checkbox" checked={showOptOverlay} onChange={(e) => setShowOptOverlay(e.target.checked)} />Show optimal configuration</label>
      </div>
    </div>
  );
};
