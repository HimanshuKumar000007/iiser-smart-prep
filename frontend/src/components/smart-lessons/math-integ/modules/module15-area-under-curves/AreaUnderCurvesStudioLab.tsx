import React, { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { IntegGraphSVG } from '../../IntegGraphSVG';
import { areaUnderLineOnSymmetric, areaCircleExact, areaEllipseExact } from '../../areaEngine';
import { evaluateSafeDefiniteIntegral } from '../../integEngine';
import { fmtNum } from '../../../math-limits/limitsEngine';
import { InlineMath } from '../../MathView';

type CurveId = 'line_sym' | 'parabola' | 'sine' | 'circle_upper' | 'ellipse_upper';

export const AreaUnderCurvesStudioLab: React.FC = () => {
  const [curveId, setCurveId] = useState<CurveId>('line_sym');
  const [viewMode, setViewMode] = useState<'signed' | 'total'>('total');
  const [boundB, setBoundB] = useState<number>(1.0);
  const [radiusA, setRadiusA] = useState<number>(2.0);
  const [ellipseB, setEllipseB] = useState<number>(1.5);

  const info = useMemo(() => {
    if (curveId === 'line_sym') {
      const a = Math.max(0.2, boundB);
      const calc = areaUnderLineOnSymmetric(a);
      return {
        tex: String.raw`f(x) = x,\; -${fmtNum(a, 1)} \le x \le ${fmtNum(a, 1)} \implies \int_{-a}^a |x|\,dx = a^2 = ${fmtNum(calc.totalArea, 3)}`,
        fn: (x: number) => x,
        x0: -a,
        x1: a,
        posArea: calc.posArea,
        negMagArea: calc.negArea,
        signedInt: calc.signed,
        totalArea: calc.totalArea,
        breaks: [] as number[],
        note: 'Triangles on [-a, 0] and [0, a] cancel in signed accumulation (0), yet add positively to a².',
      };
    }

    if (curveId === 'parabola') {
      const b = Math.max(0.2, boundB);
      const val = (b ** 3) / 3;
      return {
        tex: String.raw`y = x^2,\; [0, ${fmtNum(b, 1)}] \implies A = \int_0^a x^2\,dx = \frac{a^3}{3} = ${fmtNum(val, 4)}`,
        fn: (x: number) => x * x,
        x0: 0,
        x1: b,
        posArea: val,
        negMagArea: 0,
        signedInt: val,
        totalArea: val,
        breaks: [],
        note: 'Purely nonnegative above the x-axis: signed integral equals geometrical area a³/3.',
      };
    }

    if (curveId === 'sine') {
      const hi = Math.max(0.4, Math.min(2 * Math.PI, boundB * Math.PI));
      const fn = (x: number) => Math.sin(x);
      const res = evaluateSafeDefiniteIntegral(fn, 0, hi, [], 300);
      return {
        tex: String.raw`y = \sin x,\; [0, ${fmtNum(hi / Math.PI, 2)}\pi]`,
        fn,
        x0: 0,
        x1: hi,
        posArea: res.positivePart ?? 0,
        negMagArea: res.negativeMagPart ?? 0,
        signedInt: res.value ?? 0,
        totalArea: res.totalArea ?? 0,
        breaks: [],
        note: 'Past x = π, sine drops below the x-axis: negative regions add positively to total area!',
      };
    }

    if (curveId === 'circle_upper') {
      const r = Math.max(0.5, radiusA);
      const exact = areaCircleExact(r);
      return {
        tex: String.raw`y = \sqrt{${fmtNum(r, 1)}^2 - x^2} \implies A_{\mathrm{semi}} = \frac{\pi r^2}{2} = ${fmtNum(exact.upperSemicircle, 4)}`,
        fn: (x: number) => (r * r - x * x >= 0 ? Math.sqrt(Math.max(0, r * r - x * x)) : null),
        x0: -r,
        x1: r,
        posArea: exact.upperSemicircle,
        negMagArea: 0,
        signedInt: exact.upperSemicircle,
        totalArea: exact.upperSemicircle,
        breaks: [-r, r],
        note: `Full circle area = π(${fmtNum(r, 1)})² = ${fmtNum(exact.fullCircle, 3)} sq units.`,
      };
    }

    const a = Math.max(0.5, radiusA);
    const b = Math.max(0.5, ellipseB);
    const exact = areaEllipseExact(a, b);
    return {
      tex: String.raw`y = ${fmtNum(b, 1)}\sqrt{1 - \frac{x^2}{${fmtNum(a, 1)}^2}} \implies A_{\mathrm{full}} = \pi ab = ${fmtNum(exact.fullEllipse, 4)}`,
      fn: (x: number) => (a * a - x * x >= 0 ? b * Math.sqrt(Math.max(0, 1 - (x * x) / (a * a))) : null),
      x0: -a,
      x1: a,
      posArea: exact.fullEllipse / 2,
      negMagArea: 0,
      signedInt: exact.fullEllipse / 2,
      totalArea: exact.fullEllipse / 2,
      breaks: [-a, a],
      note: `Upper half-ellipse area = πab/2 = ${fmtNum(exact.fullEllipse / 2, 3)}; full ellipse = πab = ${fmtNum(exact.fullEllipse, 3)} sq units.`,
    };
  }, [curveId, boundB, radiusA, ellipseB]);

  return (
    <div className="my-8 rounded-2xl border border-cyan-500/25 bg-[#080E1E] p-5 sm:p-6 shadow-xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-cyan-300">
            Interactive Laboratory 15 • Signature Area Studio
          </div>
          <h4 className="text-lg font-bold text-white mt-0.5 font-heading">
            Signed Integral vs. Geometrical Area Under Curves
          </h4>
        </div>
        <button
          type="button"
          onClick={() => {
            setBoundB(1.0);
            setRadiusA(2.0);
            setEllipseB(1.5);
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
            ['line_sym', 'f(x)=x on [-a, a]'],
            ['parabola', 'y=x² on [0, a]'],
            ['sine', 'y=sin(x) on [0, bπ]'],
            ['circle_upper', 'Upper Semicircle'],
            ['ellipse_upper', 'Upper Semi-Ellipse'],
          ] as [CurveId, string][]
        ).map(([k, lbl]) => (
          <button
            key={k}
            type="button"
            onClick={() => setCurveId(k)}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium border cursor-pointer ${
              curveId === k ? 'bg-amber-500 text-black border-amber-400 font-bold' : 'bg-[#0C1429] text-slate-300 border-white/10 hover:border-cyan-400/40'
            }`}
          >
            {lbl}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-7">
          <IntegGraphSVG
            curves={[{ fn: info.fn, color: '#38BDF8', breaks: info.breaks, width: 2.6 }]}
            fillRegions={[
              {
                fnTop: info.fn,
                fnBottom: () => 0,
                xStart: info.x0,
                xEnd: info.x1,
                posColor: '#34D399',
                negColor: viewMode === 'total' ? '#38BDF8' : '#F43F5E',
              },
            ]}
            initialHalfSpan={curveId === 'sine' ? 3.8 : 3.2}
            initialCenterX={curveId === 'sine' ? 2.5 : curveId === 'parabola' ? 1 : 0}
            initialCenterY={0.8}
            viewKey={curveId}
          />
          <div className="flex flex-wrap gap-3 text-[11px] text-slate-400 mt-2">
            <span className="text-emerald-300">■ Positive region A₊</span>
            <span className={viewMode === 'total' ? 'text-cyan-300' : 'text-rose-300'}>
              ■ Below-axis magnitude |A₋| ({viewMode === 'total' ? 'adds positively to geometrical area' : 'subtracts in signed integral'})
            </span>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-3 text-xs">
          <div className="flex gap-1.5">
            <button type="button" onClick={() => setViewMode('signed')} className={`flex-1 py-1.5 rounded-xl border font-bold cursor-pointer ${viewMode === 'signed' ? 'bg-cyan-500/25 border-cyan-400 text-cyan-200' : 'bg-white/5 border-white/10 text-slate-300'}`}>Signed Integral</button>
            <button type="button" onClick={() => setViewMode('total')} className={`flex-1 py-1.5 rounded-xl border font-bold cursor-pointer ${viewMode === 'total' ? 'bg-cyan-500/25 border-cyan-400 text-cyan-200' : 'bg-white/5 border-white/10 text-slate-300'}`}>Total Area</button>
          </div>

          <div className="rounded-xl bg-[#0D152B] border border-white/10 p-4 text-white overflow-x-auto">
            <InlineMath math={info.tex} />
          </div>

          <div className="rounded-xl bg-[#0D152B] border border-white/10 p-4 space-y-2.5">
            {curveId === 'line_sym' || curveId === 'parabola' || curveId === 'sine' ? (
              <div>
                <div className="flex justify-between">
                  <span>{curveId === 'sine' ? 'Upper factor b (×π)' : 'Boundary a'}</span>
                  <span className="font-mono text-amber-300">{fmtNum(boundB, 2)}</span>
                </div>
                <input type="range" min={0.4} max={2.0} step={0.1} value={boundB} onChange={(e) => setBoundB(parseFloat(e.target.value))} className="w-full accent-amber-400" />
              </div>
            ) : (
              <div>
                <div className="flex justify-between"><span>{curveId === 'circle_upper' ? 'Radius r' : 'Semi-axis a'}</span><span className="font-mono text-amber-300">{fmtNum(radiusA, 1)}</span></div>
                <input type="range" min={1.0} max={3.5} step={0.5} value={radiusA} onChange={(e) => setRadiusA(parseFloat(e.target.value))} className="w-full accent-amber-400" />
                {curveId === 'ellipse_upper' && (
                  <div className="pt-2">
                    <div className="flex justify-between"><span>Semi-axis b</span><span className="font-mono text-cyan-300">{fmtNum(ellipseB, 1)}</span></div>
                    <input type="range" min={0.5} max={3.0} step={0.5} value={ellipseB} onChange={(e) => setEllipseB(parseFloat(e.target.value))} className="w-full accent-cyan-400" />
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="grid grid-cols-3 gap-2 font-mono text-center">
            <div className="rounded-xl bg-[#0D152B] border border-white/10 p-2">
              <span className="text-slate-400 text-[10px] block">Positive A₊</span>
              <strong className="text-emerald-300">{fmtNum(info.posArea, 3)}</strong>
            </div>
            <div className="rounded-xl bg-[#0D152B] border border-white/10 p-2">
              <span className="text-slate-400 text-[10px] block">Below |A₋|</span>
              <strong className="text-rose-300">{fmtNum(info.negMagArea, 3)}</strong>
            </div>
            <div className="rounded-xl bg-[#0D152B] border border-white/10 p-2">
              <span className="text-slate-400 text-[10px] block">{viewMode === 'total' ? 'Total Area' : 'Signed ∫'}</span>
              <strong className="text-white">{fmtNum(viewMode === 'total' ? info.totalArea : info.signedInt, 3)}</strong>
            </div>
          </div>

          <div className="rounded-xl bg-cyan-500/10 border border-cyan-400/25 p-3 text-cyan-100">{info.note}</div>
        </div>
      </div>
    </div>
  );
};
