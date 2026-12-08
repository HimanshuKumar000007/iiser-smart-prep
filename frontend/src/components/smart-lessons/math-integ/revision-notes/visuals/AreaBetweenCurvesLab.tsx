import React, { useMemo, useState } from 'react';
import { InlineMath, BlockMath } from '../../MathView';
import { IntegGraphSVG } from '../../IntegGraphSVG';
import {
  areaEllipseExact,
  areaLineAndCubic,
  areaLineAndParabola,
  areaSidewaysParabolaLine,
  computeAreaBetweenCurves,
} from '../../areaEngine';

type AreaPresetKey = 'line-parabola' | 'sideways-dy' | 'cubic-switch' | 'tangent-trap' | 'ellipse';

export const AreaBetweenCurvesLab: React.FC = () => {
  const [preset, setPreset] = useState<AreaPresetKey>('line-parabola');
  const [mSlope, setMSlope] = useState<number>(2);
  const [kParabola, setKParabola] = useState<number>(1);
  const [cLine, setCLine] = useState<number>(4);
  const [stripMode, setStripMode] = useState<'dy' | 'dx'>('dy');
  const [ellipseA, setEllipseA] = useState<number>(3);
  const [ellipseB, setEllipseB] = useState<number>(2);

  const lineParab = useMemo(() => areaLineAndParabola(mSlope, kParabola), [mSlope, kParabola]);
  const sideways = useMemo(() => areaSidewaysParabolaLine(1, cLine), [cLine]);
  const cubic = useMemo(() => areaLineAndCubic(1, 'neg1_1'), []);
  const ellipse = useMemo(() => areaEllipseExact(ellipseA, ellipseB), [ellipseA, ellipseB]);

  const tangentAnalysis = useMemo(
    () =>
      computeAreaBetweenCurves(
        (x) => x * x,
        (x) => 2 * x - 1,
        0,
        2,
        240
      ),
    []
  );

  const cubicAnalysis = useMemo(
    () =>
      computeAreaBetweenCurves(
        (x) => x,
        (x) => x * x * x,
        -1,
        1,
        240
      ),
    []
  );

  const graphConfig = useMemo(() => {
    if (preset === 'line-parabola') {
      const x1 = lineParab.x1;
      const x2 = lineParab.x2;
      return {
        curves: [
          { fn: (x: number) => mSlope * x, color: '#22d3ee', width: 2.3 },
          { fn: (x: number) => kParabola * x * x, color: '#f59e0b', width: 2.3 },
        ],
        fillRegions: lineParab.valid
          ? [
              {
                fnTop: (x: number) => Math.max(mSlope * x, kParabola * x * x),
                fnBottom: (x: number) => Math.min(mSlope * x, kParabola * x * x),
                xStart: x1,
                xEnd: x2,
                posColor: '#34d399',
              },
            ]
          : [],
        horizRegions: [],
        markers: lineParab.valid
          ? [
              { x: x1, y: kParabola * x1 * x1, kind: 'filled' as const, color: '#f43f5e', label: `(${x1.toFixed(1)}, ${(kParabola * x1 * x1).toFixed(1)})` },
              { x: x2, y: kParabola * x2 * x2, kind: 'filled' as const, color: '#f43f5e', label: `(${x2.toFixed(1)}, ${(kParabola * x2 * x2).toFixed(1)})` },
            ]
          : [],
        halfSpan: Math.max(2.5, Math.abs(x2 - x1) * 0.9),
        centerX: (x1 + x2) / 2,
        centerY: Math.max(1, (kParabola * x2 * x2) / 2),
      };
    }

    if (preset === 'sideways-dy') {
      return {
        curves: [
          { fn: (x: number) => (x < 0 ? null : Math.sqrt(x)), color: '#f59e0b', width: 2.3 },
          { fn: (x: number) => (x < 0 ? null : -Math.sqrt(x)), color: '#f59e0b', width: 2.3 },
        ],
        fillRegions:
          stripMode === 'dx'
            ? [
                {
                  fnTop: (x: number) => (x < 0 ? 0 : Math.sqrt(x)),
                  fnBottom: (x: number) => (x < 0 ? 0 : -Math.sqrt(x)),
                  xStart: 0,
                  xEnd: cLine,
                  posColor: '#22d3ee',
                },
              ]
            : [],
        horizRegions:
          stripMode === 'dy'
            ? [
                {
                  fnLeft: (y: number) => y * y,
                  fnRight: () => cLine,
                  yStart: sideways.yMin,
                  yEnd: sideways.yMax,
                  color: '#34d399',
                },
              ]
            : [],
        markers: [
          { x: cLine, y: sideways.yMax, kind: 'filled' as const, color: '#f43f5e', label: `(${cLine}, ${sideways.yMax.toFixed(2)})` },
          { x: cLine, y: sideways.yMin, kind: 'filled' as const, color: '#f43f5e', label: `(${cLine}, ${sideways.yMin.toFixed(2)})` },
        ],
        halfSpan: Math.max(3, cLine * 0.8),
        centerX: cLine / 2,
        centerY: 0,
      };
    }

    if (preset === 'cubic-switch') {
      return {
        curves: [
          { fn: (x: number) => x, color: '#22d3ee', width: 2.3 },
          { fn: (x: number) => x * x * x, color: '#f59e0b', width: 2.3 },
        ],
        fillRegions: [
          {
            fnTop: (x: number) => Math.max(x, x * x * x),
            fnBottom: (x: number) => Math.min(x, x * x * x),
            xStart: -1,
            xEnd: 1,
            posColor: '#34d399',
          },
        ],
        horizRegions: [],
        markers: [
          { x: -1, y: -1, kind: 'filled' as const, color: '#f43f5e', label: '(-1,-1)' },
          { x: 0, y: 0, kind: 'filled' as const, color: '#a78bfa', label: '(0,0) switch!' },
          { x: 1, y: 1, kind: 'filled' as const, color: '#f43f5e', label: '(1,1)' },
        ],
        halfSpan: 1.8,
        centerX: 0,
        centerY: 0,
      };
    }

    if (preset === 'tangent-trap') {
      return {
        curves: [
          { fn: (x: number) => x * x, color: '#22d3ee', width: 2.3 },
          { fn: (x: number) => 2 * x - 1, color: '#f59e0b', width: 2.3 },
        ],
        fillRegions: [
          {
            fnTop: (x: number) => x * x,
            fnBottom: (x: number) => 2 * x - 1,
            xStart: 0,
            xEnd: 2,
            posColor: '#34d399',
          },
        ],
        horizRegions: [],
        markers: [
          { x: 1, y: 1, kind: 'filled' as const, color: '#f43f5e', label: '(1,1) tangent touch (NO sign flip)' },
        ],
        halfSpan: 2.4,
        centerX: 1,
        centerY: 1.2,
      };
    }

    // Ellipse
    return {
      curves: [
        {
          fn: (x: number) => (Math.abs(x) > ellipseA ? null : ellipseB * Math.sqrt(Math.max(0, 1 - (x * x) / (ellipseA * ellipseA)))),
          color: '#22d3ee',
          width: 2.3,
        },
        {
          fn: (x: number) => (Math.abs(x) > ellipseA ? null : -ellipseB * Math.sqrt(Math.max(0, 1 - (x * x) / (ellipseA * ellipseA)))),
          color: '#22d3ee',
          width: 2.3,
        },
      ],
      fillRegions: [
        {
          fnTop: (x: number) => (Math.abs(x) > ellipseA ? 0 : ellipseB * Math.sqrt(Math.max(0, 1 - (x * x) / (ellipseA * ellipseA)))),
          fnBottom: (x: number) => (Math.abs(x) > ellipseA ? 0 : -ellipseB * Math.sqrt(Math.max(0, 1 - (x * x) / (ellipseA * ellipseA)))),
          xStart: -ellipseA,
          xEnd: ellipseA,
          posColor: '#34d399',
        },
      ],
      horizRegions: [],
      markers: [
        { x: ellipseA, y: 0, kind: 'filled' as const, color: '#f59e0b', label: `(${ellipseA}, 0)` },
        { x: 0, y: ellipseB, kind: 'filled' as const, color: '#f59e0b', label: `(0, ${ellipseB})` },
      ],
      halfSpan: Math.max(3.6, ellipseA + 0.8),
      centerX: 0,
      centerY: 0,
    };
  }, [preset, lineParab, mSlope, kParabola, cLine, sideways, stripMode, ellipseA, ellipseB]);

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-cyan-500/25 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
            Module 14 Lab · Part B: Area Under &amp; Between Curves
          </span>
          <h4 className="text-sm font-bold text-white font-heading">
            dx vs. dy Strips, Order-Switch Splitting, Tangential Contact &amp; Ellipse Symmetry
          </h4>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {([
          { id: 'line-parabola', label: 'Line & Parabola' },
          { id: 'sideways-dy', label: 'Sideways x=y² (dy Strip)' },
          { id: 'cubic-switch', label: 'Order Switch (x vs x³)' },
          { id: 'tangent-trap', label: 'Tangent Non-Crossing' },
          { id: 'ellipse', label: 'Ellipse πab' },
        ] as const).map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setPreset(t.id)}
            className={`px-2.5 py-1.5 rounded-xl text-xs font-mono cursor-pointer border transition ${
              preset === t.id
                ? 'bg-cyan-500/25 border-cyan-400/50 text-cyan-200 font-bold'
                : 'bg-[#090D22] border-white/10 text-slate-300 hover:border-white/25'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div className="lg:col-span-7">
          <IntegGraphSVG
            curves={graphConfig.curves}
            fillRegions={graphConfig.fillRegions}
            horizRegions={graphConfig.horizRegions}
            segments={
              preset === 'sideways-dy'
                ? [{ x1: cLine, y1: -3, x2: cLine, y2: 3, color: '#22d3ee', width: 2.3, label: `x=${cLine}` }]
                : []
            }
            markers={graphConfig.markers}
            initialHalfSpan={graphConfig.halfSpan}
            initialCenterX={graphConfig.centerX}
            initialCenterY={graphConfig.centerY}
            viewKey={`${preset}-${mSlope}-${kParabola}-${cLine}-${stripMode}-${ellipseA}-${ellipseB}`}
            allowZoomPan={true}
            ariaLabel="Area between curves interactive visualization"
          />
        </div>

        <div className="lg:col-span-5 space-y-3 text-xs font-mono">
          {preset === 'line-parabola' && (
            <>
              <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-2">
                <div className="flex justify-between">
                  <span>Line slope m:</span>
                  <span className="text-cyan-300 font-bold">{mSlope.toFixed(1)}</span>
                </div>
                <input type="range" min={1} max={4} step={0.5} value={mSlope} onChange={(e) => setMSlope(parseFloat(e.target.value))} className="w-full accent-cyan-400 cursor-pointer" />
                <div className="flex justify-between">
                  <span>Parabola k:</span>
                  <span className="text-amber-300 font-bold">{kParabola.toFixed(1)}</span>
                </div>
                <input type="range" min={0.5} max={2} step={0.5} value={kParabola} onChange={(e) => setKParabola(parseFloat(e.target.value))} className="w-full accent-amber-400 cursor-pointer" />
              </div>
              <div className="p-3 rounded-xl bg-black/50 border border-emerald-500/30 text-center overflow-x-auto">
                <BlockMath math={lineParab.formulaTex} />
              </div>
            </>
          )}

          {preset === 'sideways-dy' && (
            <>
              <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-2">
                <div className="flex justify-between">
                  <span>Vertical boundary x = c:</span>
                  <span className="text-cyan-300 font-bold">c = {cLine}</span>
                </div>
                <input type="range" min={1} max={6} step={1} value={cLine} onChange={(e) => setCLine(parseInt(e.target.value, 10))} className="w-full accent-cyan-400 cursor-pointer" />
                <div className="grid grid-cols-2 gap-1.5 pt-1">
                  <button type="button" onClick={() => setStripMode('dy')} className={`py-1.5 rounded-lg border cursor-pointer ${stripMode === 'dy' ? 'bg-emerald-500/25 border-emerald-400/50 text-emerald-200 font-bold' : 'bg-black/40 border-white/10 text-slate-300'}`}>
                    Horizontal dy (Best!)
                  </button>
                  <button type="button" onClick={() => setStripMode('dx')} className={`py-1.5 rounded-lg border cursor-pointer ${stripMode === 'dx' ? 'bg-cyan-500/25 border-cyan-400/50 text-cyan-200 font-bold' : 'bg-black/40 border-white/10 text-slate-300'}`}>
                    Vertical dx
                  </button>
                </div>
              </div>
              <div className="p-3 rounded-xl bg-black/50 border border-emerald-500/30 space-y-1 text-center overflow-x-auto">
                <BlockMath math={String.raw`\int_{${sideways.yMin.toFixed(2)}}^{${sideways.yMax.toFixed(2)}} (${cLine} - y^2)\,dy = \frac{4}{3}(${cLine})\sqrt{${cLine}} = ${sideways.area.toFixed(4)}`} />
                <p className="text-[11px] font-sans text-emerald-200">
                  Horizontal <InlineMath math="dy" /> strips use a SINGLE integral <InlineMath math="x_R(y)-x_L(y)" /> without ±√ splitting!
                </p>
              </div>
            </>
          )}

          {preset === 'cubic-switch' && (
            <div className="p-3 rounded-xl bg-[#090D22] border border-emerald-500/30 space-y-2">
              <div className="text-center overflow-x-auto">
                <BlockMath math={String.raw`\int_{-1}^1 |x - x^3|\,dx = \int_{-1}^0 (x^3-x)\,dx + \int_0^1 (x-x^3)\,dx = \frac{1}{2}`} />
              </div>
              <div className="text-[11px] text-rose-300">
                Raw signed <InlineMath math={String.raw`\int_{-1}^1 (x - x^3)\,dx = ${cubicAnalysis.signedDiff.toFixed(4)}`} /> (CANCELS TO ZERO!)
              </div>
              <div className="text-[11px] text-emerald-300 font-bold">
                True Geometrical Area = {cubic.area.toFixed(4)} ({cubicAnalysis.message})
              </div>
            </div>
          )}

          {preset === 'tangent-trap' && (
            <div className="p-3 rounded-xl bg-[#090D22] border border-amber-500/30 space-y-2">
              <div className="text-center overflow-x-auto">
                <BlockMath math={String.raw`y = x^2 \;\text{ vs }\; y = 2x - 1 \implies (x-1)^2 \ge 0`} />
              </div>
              <div className="text-[11px] text-slate-300 font-sans space-y-1">
                <p>Intersections detected: <strong className="text-amber-300">{tangentAnalysis.intersections.join(', ') || 'x = 1'}</strong></p>
                <p>Sign-flip crossings: <strong className="text-emerald-300">{tangentAnalysis.crossings.length} (ZERO crossings!)</strong></p>
                <p>
                  Because <InlineMath math="y=2x-1" /> is tangent to <InlineMath math="y=x^2" /> at <InlineMath math="(1,1)" />, <InlineMath math="x^2 - (2x-1) = (x-1)^2 \ge 0" /> NEVER flips sign. No sign flip is needed on <InlineMath math="[0, 2]" />; area = <InlineMath math="8/3 \approx 2.6667" />.
                </p>
              </div>
            </div>
          )}

          {preset === 'ellipse' && (
            <>
              <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-2">
                <div className="flex justify-between">
                  <span>Semi-axis a:</span>
                  <span className="text-cyan-300 font-bold">{ellipseA}</span>
                </div>
                <input type="range" min={1} max={4} step={0.5} value={ellipseA} onChange={(e) => setEllipseA(parseFloat(e.target.value))} className="w-full accent-cyan-400 cursor-pointer" />
                <div className="flex justify-between">
                  <span>Semi-axis b:</span>
                  <span className="text-amber-300 font-bold">{ellipseB}</span>
                </div>
                <input type="range" min={1} max={3} step={0.5} value={ellipseB} onChange={(e) => setEllipseB(parseFloat(e.target.value))} className="w-full accent-amber-400 cursor-pointer" />
              </div>
              <div className="p-3 rounded-xl bg-black/50 border border-emerald-500/30 text-center overflow-x-auto space-y-1">
                <BlockMath math={String.raw`A = 4\int_0^{${ellipseA}} \frac{${ellipseB}}{${ellipseA}}\sqrt{${ellipseA}^2 - x^2}\,dx = \pi(${ellipseA})(${ellipseB}) = ${ellipse.fullEllipse.toFixed(4)}`} />
                <p className="text-[11px] font-sans text-emerald-200">
                  4-quadrant symmetry reduces ellipse area directly to Standard Form <InlineMath math={String.raw`\int \sqrt{a^2-x^2}\,dx`} />!
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
