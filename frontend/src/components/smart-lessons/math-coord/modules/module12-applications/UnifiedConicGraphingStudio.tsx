import React, { useState } from 'react';
import { Sliders, RotateCcw } from 'lucide-react';
import { CoordPlaneSVG } from '../../CoordPlaneSVG';
import {
  Point2D,
  ellipseProperties,
  fmtNum,
  hyperbolaProperties,
  parabolaProperties,
  sampleEllipse,
  sampleHyperbolaBranches,
  sampleParabola,
} from '../../coordEngine';
import { InlineMath } from '../../MathView';

type UnifiedMode =
  | 'line'
  | 'circle'
  | 'parabola'
  | 'ellipse'
  | 'hyperbola'
  | 'deg_point'
  | 'deg_intersecting'
  | 'deg_parallel';

export const UnifiedConicGraphingStudio: React.FC = () => {
  const [mode, setMode] = useState<UnifiedMode>('ellipse');
  const [p1, setP1] = useState(4);
  const [p2, setP2] = useState(2.5);
  const [compareSecant, setCompareSecant] = useState(true);
  const [secantSlope, setSecantSlope] = useState(0.5);
  const [secantIntercept, setSecantIntercept] = useState(1.5);

  const lines: { line: { A: number; B: number; C: number }; color: string; dashed?: boolean; strokeWidth?: number; label?: string }[] = [];
  const curves: { points: Point2D[]; color: string; dashed?: boolean; strokeWidth?: number; closed?: boolean }[] = [];
  const points: { id: string; point: Point2D; color: string; label?: string; radius?: number }[] = [];

  let eqLabel = '';
  let classification = '';
  let eccentricityLabel = '';

  if (mode === 'line') {
    lines.push({ line: { A: secantSlope, B: -1, C: secantIntercept }, color: '#22d3ee', strokeWidth: 2.5, label: 'Line' });
    eqLabel = `y = ${fmtNum(secantSlope)}x + ${fmtNum(secantIntercept)}`;
    classification = 'First-Degree Linear Locus (Ax + By + C = 0)';
    eccentricityLabel = 'N/A (Curvature 0)';
  } else if (mode === 'circle') {
    const r = Math.max(1, p1);
    curves.push({
      points: Array.from({ length: 96 }).map((_, i) => {
        const th = (i / 95) * 2 * Math.PI;
        return { x: r * Math.cos(th), y: r * Math.sin(th) };
      }),
      color: '#22d3ee',
      strokeWidth: 2.5,
      closed: true,
    });
    points.push({ id: 'O', point: { x: 0, y: 0 }, color: '#34d399', label: 'Center(0,0)', radius: 4.5 });
    eqLabel = `x^2 + y^2 = ${fmtNum(r * r)}`;
    classification = 'Circle (A = C, B = 0)';
    eccentricityLabel = 'e = 0';
  } else if (mode === 'parabola') {
    const a = Math.max(0.5, p1 * 0.5);
    const info = parabolaProperties(a, 'right')!;
    curves.push({ points: sampleParabola(info, 3.0, 90), color: '#22d3ee', strokeWidth: 2.5 });
    lines.push({ line: info.directrix, color: '#f59e0b', dashed: true, strokeWidth: 1.5, label: 'Directrix' });
    points.push({ id: 'F', point: info.focus, color: '#34d399', label: `F(${fmtNum(a)},0)`, radius: 5 });
    eqLabel = `y^2 = ${fmtNum(4 * a)}x`;
    classification = 'Parabola (Unbounded Single Branch)';
    eccentricityLabel = 'e = 1';
  } else if (mode === 'ellipse') {
    const a = Math.max(2, p1);
    const b = Math.min(a, Math.max(1, p2));
    const info = ellipseProperties(a, b, 'horizontal')!;
    curves.push({ points: sampleEllipse(info, 120), color: '#22d3ee', strokeWidth: 2.5, closed: true });
    points.push(
      { id: 'F1', point: info.foci[0], color: '#34d399', label: 'F₁', radius: 4.5 },
      { id: 'F2', point: info.foci[1], color: '#34d399', label: 'F₂', radius: 4.5 }
    );
    eqLabel = `\\frac{x^2}{${fmtNum(a * a)}} + \\frac{y^2}{${fmtNum(b * b)}} = 1`;
    classification = info.isCircleLimit ? 'Circle Limit (a = b)' : 'Closed Bounded Ellipse';
    eccentricityLabel = `e = ${fmtNum(info.e, 3)} < 1`;
  } else if (mode === 'hyperbola') {
    const a = Math.max(1, p1 * 0.6);
    const b = Math.max(1, p2);
    const info = hyperbolaProperties(a, b, 'horizontal')!;
    const [b1, b2] = sampleHyperbolaBranches(info, 2.0, 80);
    curves.push({ points: b1, color: '#22d3ee', strokeWidth: 2.5 }, { points: b2, color: '#22d3ee', strokeWidth: 2.5 });
    lines.push(
      { line: info.asymptotes[0], color: '#f59e0b', dashed: true, strokeWidth: 1.4 },
      { line: info.asymptotes[1], color: '#f59e0b', dashed: true, strokeWidth: 1.4 }
    );
    points.push(
      { id: 'F1', point: info.foci[0], color: '#34d399', label: 'F₁', radius: 4.5 },
      { id: 'F2', point: info.foci[1], color: '#34d399', label: 'F₂', radius: 4.5 }
    );
    eqLabel = `\\frac{x^2}{${fmtNum(a * a)}} - \\frac{y^2}{${fmtNum(b * b)}} = 1`;
    classification = 'Two-Branch Open Hyperbola';
    eccentricityLabel = `e = ${fmtNum(info.e, 3)} > 1`;
  } else if (mode === 'deg_point') {
    points.push({ id: 'Pt', point: { x: 0, y: 0 }, color: '#f43f5e', label: '(0, 0) Only', radius: 6 });
    eqLabel = `x^2 + y^2 = 0`;
    classification = 'Degenerate Conic: Single Point';
    eccentricityLabel = 'Radius r = 0';
  } else if (mode === 'deg_intersecting') {
    const m = Math.max(0.4, p2 * 0.5);
    lines.push(
      { line: { A: m, B: -1, C: 0 }, color: '#f43f5e', strokeWidth: 2.3 },
      { line: { A: -m, B: -1, C: 0 }, color: '#f43f5e', strokeWidth: 2.3 }
    );
    eqLabel = `${fmtNum(m * m)}x^2 - y^2 = 0`;
    classification = 'Degenerate Hyperbola: Pair of Intersecting Lines';
    eccentricityLabel = 'RHS = 0 Factorable Pair';
  } else {
    const k = Math.max(1, p1 * 0.6);
    lines.push(
      { line: { A: 1, B: 0, C: -k }, color: '#f43f5e', strokeWidth: 2.3 },
      { line: { A: 1, B: 0, C: k }, color: '#f43f5e', strokeWidth: 2.3 }
    );
    eqLabel = `x^2 - ${fmtNum(k * k)} = 0`;
    classification = 'Degenerate Parabola: Pair of Parallel Lines';
    eccentricityLabel = 'Rank-1 Quadratic';
  }

  if (compareSecant && mode !== 'line') {
    lines.push({
      line: { A: secantSlope, B: -1, C: secantIntercept },
      color: '#a855f7',
      strokeWidth: 2,
      label: 'Secant/Line',
    });
  }

  return (
    <div className="my-6 rounded-2xl border border-cyan-500/25 bg-[#090F1E] p-4 sm:p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
            <Sliders className="w-4 h-4" />
            Interactive Lab 12 · Unified 8-Mode Conic &amp; Line Comparison Studio
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Switch seamlessly across lines, regular conics, degenerate second-degree pairs, and secant-line intersections.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setMode('ellipse'); setP1(4); setP2(2.5); setSecantSlope(0.5); setSecantIntercept(1.5);
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5 mb-4">
        {([
          { id: 'line', label: 'Line' },
          { id: 'circle', label: 'Circle' },
          { id: 'parabola', label: 'Parabola' },
          { id: 'ellipse', label: 'Ellipse' },
          { id: 'hyperbola', label: 'Hyperbola' },
          { id: 'deg_point', label: 'Deg. Point' },
          { id: 'deg_intersecting', label: 'Intersecting Pair' },
          { id: 'deg_parallel', label: 'Parallel Pair' },
        ] as { id: UnifiedMode; label: string }[]).map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setMode(m.id)}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
              mode === m.id
                ? 'bg-cyan-500/20 border-cyan-400/40 text-cyan-200'
                : 'bg-white/[0.03] border-white/10 text-slate-300 hover:bg-white/[0.07]'
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7">
          <CoordPlaneSVG
            initialRange={8}
            lines={lines}
            curves={curves}
            points={points}
            ariaLabel="Unified conic and line graphing studio"
          />
        </div>

        <div className="lg:col-span-5 space-y-4 text-xs">
          <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4 space-y-2.5">
            <label className="block text-slate-300">
              Primary Shape Scale Parameter p₁ = {fmtNum(p1, 1)}
              <input type="range" min={1.5} max={5.5} step={0.5} value={p1} onChange={(e) => setP1(Number(e.target.value))} className="w-full accent-cyan-400" />
            </label>
            <label className="block text-slate-300">
              Secondary Shape Parameter p₂ = {fmtNum(p2, 1)}
              <input type="range" min={1} max={5} step={0.5} value={p2} onChange={(e) => setP2(Number(e.target.value))} className="w-full accent-sky-400" />
            </label>
            <div className="pt-2 border-t border-white/10 space-y-2">
              <label className="flex items-center gap-2 text-fuchsia-300 font-medium cursor-pointer">
                <input
                  type="checkbox"
                  checked={compareSecant}
                  onChange={(e) => setCompareSecant(e.target.checked)}
                  className="accent-fuchsia-400"
                />
                Overlay Comparing Line (y = mx + c)
              </label>
              {(compareSecant || mode === 'line') && (
                <div className="grid grid-cols-2 gap-2">
                  <label className="text-slate-300">
                    m = {secantSlope}
                    <input type="range" min={-2} max={2} step={0.25} value={secantSlope} onChange={(e) => setSecantSlope(Number(e.target.value))} className="w-full accent-fuchsia-400" />
                  </label>
                  <label className="text-slate-300">
                    c = {secantIntercept}
                    <input type="range" min={-5} max={5} step={0.5} value={secantIntercept} onChange={(e) => setSecantIntercept(Number(e.target.value))} className="w-full accent-fuchsia-400" />
                  </label>
                </div>
              )}
            </div>
          </div>

          <div className="rounded-xl bg-cyan-500/10 border border-cyan-400/25 p-4 space-y-2">
            <div className="uppercase tracking-wider font-semibold text-cyan-300">
              Equation &amp; Classification
            </div>
            <div className="text-sm text-white">
              <InlineMath math={eqLabel} />
            </div>
            <div className="text-slate-200 font-medium">{classification}</div>
            <div className="text-slate-400">Metric signature: {eccentricityLabel}</div>
          </div>
        </div>
      </div>
    </div>
  );
};
