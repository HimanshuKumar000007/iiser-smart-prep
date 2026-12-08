import React, { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { IntegGraphSVG } from '../../IntegGraphSVG';
import {
  areaLineAndParabola,
  areaSidewaysParabolaLine,
  areaLineAndCubic,
  computeAreaBetweenCurves,
} from '../../areaEngine';
import { fmtNum } from '../../../math-limits/limitsEngine';
import { InlineMath } from '../../MathView';

type RegionPreset = 'line_parabola' | 'const_parabola' | 'line_cubic_switch' | 'sideways_dy' | 'touching';

export const AreaBetweenCurvesLab: React.FC = () => {
  const [preset, setPreset] = useState<RegionPreset>('line_parabola');
  const [slopeM, setSlopeM] = useState<number>(1.5);
  const [stripRatio, setStripRatio] = useState<number>(0.5);

  const info = useMemo(() => {
    if (preset === 'line_parabola') {
      const m = Math.max(0.5, slopeM);
      const exact = areaLineAndParabola(m, 1);
      const stripX = exact.x1 + stripRatio * (exact.x2 - exact.x1);
      const topY = m * stripX;
      const botY = stripX * stripX;
      return {
        tex: String.raw`y = ${fmtNum(m, 2)}x,\quad y = x^2,\qquad A = \int_0^{${fmtNum(exact.x2, 2)}}(${fmtNum(m, 2)}x - x^2)\,dx = \frac{m^3}{6} = ${fmtNum(exact.area, 4)}`,
        f: (x: number) => m * x,
        g: (x: number) => x * x,
        xStart: exact.x1,
        xEnd: exact.x2,
        intersections: [
          { x: 0, y: 0 },
          { x: m, y: m * m },
        ],
        stripSeg: { x1: stripX, y1: botY, x2: stripX, y2: topY, color: '#FBBF24', width: 2.6, label: `h=${fmtNum(topY - botY, 3)}` },
        areaVal: exact.area,
        isHoriz: false,
        note: 'Intersections (0,0) and (m, m²) set vertical strip limits.',
      };
    }

    if (preset === 'const_parabola') {
      const stripX = -2 + stripRatio * 4;
      const topY = 4;
      const botY = stripX * stripX;
      return {
        tex: String.raw`y = 4,\quad y = x^2 \implies A = \int_{-2}^2 (4 - x^2)\,dx = \frac{32}{3} \approx 10.6667`,
        f: () => 4,
        g: (x: number) => x * x,
        xStart: -2,
        xEnd: 2,
        intersections: [
          { x: -2, y: 4 },
          { x: 2, y: 4 },
        ],
        stripSeg: { x1: stripX, y1: botY, x2: stripX, y2: topY, color: '#FBBF24', width: 2.6, label: `h=${fmtNum(topY - botY, 2)}` },
        areaVal: 32 / 3,
        isHoriz: false,
        note: 'Horizontal chord y = 4 bounds parabola y = x² symmetrically over [-2, 2].',
      };
    }

    if (preset === 'line_cubic_switch') {
      const exact = areaLineAndCubic(1, 'neg1_1');
      const stripX = -1 + stripRatio * 2;
      const y1 = stripX;
      const y2 = stripX ** 3;
      return {
        tex: String.raw`y = x,\; y = x^3 \text{ on } [-1, 1] \implies \int_{-1}^0(x^3-x)\,dx + \int_0^1(x-x^3)\,dx = \frac{1}{4} + \frac{1}{4} = \frac{1}{2}`,
        f: (x: number) => x,
        g: (x: number) => x ** 3,
        xStart: -1,
        xEnd: 1,
        intersections: [
          { x: -1, y: -1 },
          { x: 0, y: 0 },
          { x: 1, y: 1 },
        ],
        stripSeg: { x1: stripX, y1: Math.min(y1, y2), x2: stripX, y2: Math.max(y1, y2), color: '#FBBF24', width: 2.6, label: `|x−x³|=${fmtNum(Math.abs(y1 - y2), 3)}` },
        areaVal: exact.area,
        isHoriz: false,
        note: 'Curves switch upper/lower order at x = 0! Integrating without splitting would give 0 instead of 1/2.',
      };
    }

    if (preset === 'sideways_dy') {
      const exact = areaSidewaysParabolaLine(1, 4);
      const stripY = exact.yMin + stripRatio * (exact.yMax - exact.yMin);
      const xLeft = stripY * stripY;
      const xRight = 4;
      return {
        tex: String.raw`\text{Horizontal strips (dy): } x = 4,\; x = y^2 \implies A = \int_{-2}^2(4 - y^2)\,dy = \frac{32}{3}`,
        f: (x: number) => (x >= 0 ? Math.sqrt(x) : null),
        g: (x: number) => (x >= 0 ? -Math.sqrt(x) : null),
        xStart: 0,
        xEnd: 4,
        intersections: [
          { x: 4, y: -2 },
          { x: 4, y: 2 },
        ],
        stripSeg: { x1: xLeft, y1: stripY, x2: xRight, y2: stripY, color: '#FBBF24', width: 2.6, label: `w=${fmtNum(xRight - xLeft, 2)}` },
        areaVal: exact.area,
        isHoriz: true,
        note: 'Integrating wrt y sweeps one single right − left expression (4 − y²) without splitting √x branches!',
      };
    }

    // Touching curves y = x^2 and y = 0 at (0, 0): tangential contact, no crossing enclosure!
    const chk = computeAreaBetweenCurves((x) => x * x, () => 0, -1, 1);
    return {
      tex: String.raw`y = x^2 \text{ touches } y = 0 \text{ at } (0,0) \text{ tangentially (no closed bounded loop!)}`,
      f: (x: number) => x * x,
      g: () => 0,
      xStart: -1,
      xEnd: 1,
      intersections: [{ x: 0, y: 0 }],
      stripSeg: null,
      areaVal: chk.totalGeometricalArea,
      isHoriz: false,
      note: 'Repeated root at x = 0 creates tangential contact without switching order or enclosing a bounded loop by itself.',
    };
  }, [preset, slopeM, stripRatio]);

  return (
    <div className="my-8 rounded-2xl border border-cyan-500/25 bg-[#080E1E] p-5 sm:p-6 shadow-xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-cyan-300">
            Interactive Laboratory 16 • Final Signature Area Builder
          </div>
          <h4 className="text-lg font-bold text-white mt-0.5 font-heading">
            Area Between Two Curves and Region Builder
          </h4>
        </div>
        <button
          type="button"
          onClick={() => {
            setSlopeM(1.5);
            setStripRatio(0.5);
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
            ['line_parabola', 'y=mx vs y=x²'],
            ['const_parabola', 'y=4 vs y=x²'],
            ['line_cubic_switch', 'y=x vs y=x³ [Order Switch]'],
            ['sideways_dy', 'x=y² vs x=4 [Horizontal dy]'],
            ['touching', 'y=x² vs y=0 [Tangential]'],
          ] as [RegionPreset, string][]
        ).map(([k, lbl]) => (
          <button
            key={k}
            type="button"
            onClick={() => {
              setPreset(k);
              setStripRatio(0.5);
            }}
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
            curves={[
              { fn: info.f, color: '#38BDF8', breaks: info.isHoriz ? [0] : [], width: 2.6 },
              { fn: info.g, color: '#A78BFA', breaks: info.isHoriz ? [0] : [], width: 2.6 },
            ]}
            fillRegions={
              !info.isHoriz && preset !== 'touching'
                ? [{ fnTop: info.f, fnBottom: info.g, xStart: info.xStart, xEnd: info.xEnd }]
                : []
            }
            horizRegions={
              info.isHoriz
                ? [{ fnLeft: (y) => y * y, fnRight: () => 4, yStart: -2, yEnd: 2, color: '#34D399' }]
                : []
            }
            segments={[
              ...(info.isHoriz ? [{ x1: 4, y1: -3, x2: 4, y2: 3, color: '#A78BFA', width: 2.4 }] : []),
              ...(info.stripSeg ? [info.stripSeg] : []),
            ]}
            markers={info.intersections.map((pt) => ({
              x: pt.x,
              y: pt.y,
              kind: 'filled',
              color: '#FBBF24',
              label: `(${fmtNum(pt.x, 1)}, ${fmtNum(pt.y, 1)})`,
            }))}
            initialHalfSpan={preset === 'const_parabola' || preset === 'sideways_dy' ? 4.8 : 2.8}
            initialCenterX={preset === 'sideways_dy' ? 2 : preset === 'line_parabola' ? slopeM * 0.5 : 0}
            initialCenterY={preset === 'const_parabola' ? 2 : preset === 'line_parabola' ? 1.2 : 0}
            viewKey={`${preset}-${slopeM}`}
          />
          <div className="flex flex-wrap gap-3 text-[11px] text-slate-400 mt-2">
            <span className="text-cyan-300">■ First curve</span>
            <span className="text-violet-300">■ Second curve</span>
            <span className="text-amber-300">■ Representative {info.isHoriz ? 'horizontal (dy)' : 'vertical (dx)'} strip</span>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-3 text-xs">
          <div className="rounded-xl bg-[#0D152B] border border-white/10 p-4 text-white overflow-x-auto">
            <InlineMath math={info.tex} />
          </div>

          <div className="rounded-xl bg-[#0D152B] border border-white/10 p-4 space-y-3">
            {preset === 'line_parabola' && (
              <div>
                <div className="flex justify-between"><span>Line slope m in y = mx</span><span className="font-mono text-cyan-300">{fmtNum(slopeM, 2)}</span></div>
                <input type="range" min={0.5} max={2.5} step={0.25} value={slopeM} onChange={(e) => setSlopeM(parseFloat(e.target.value))} className="w-full accent-cyan-400" />
              </div>
            )}

            {preset !== 'touching' && (
              <div>
                <div className="flex justify-between">
                  <span>{info.isHoriz ? 'Horizontal strip y-position' : 'Vertical strip x-position'}</span>
                  <span className="font-mono text-amber-300">{Math.round(stripRatio * 100)}%</span>
                </div>
                <input type="range" min={0.05} max={0.95} step={0.05} value={stripRatio} onChange={(e) => setStripRatio(parseFloat(e.target.value))} className="w-full accent-amber-400" />
              </div>
            )}
          </div>

          <div className="rounded-xl bg-emerald-500/10 border border-emerald-400/25 p-4 space-y-1.5 text-emerald-100">
            <div className="font-bold uppercase tracking-wider text-emerald-300">
              {preset === 'touching' ? 'No Closed Area' : 'Total Enclosed Area'}
            </div>
            <div className="font-mono font-bold text-white text-base">
              {preset === 'touching' ? 'Unbounded (needs extra boundary lines)' : `${fmtNum(info.areaVal, 4)} sq units`}
            </div>
            <div className="text-[11px] opacity-90">{info.note}</div>
          </div>
        </div>
      </div>
    </div>
  );
};
