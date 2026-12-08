import React, { useState } from 'react';
import { Sliders, RotateCcw } from 'lucide-react';
import { CoordPlaneSVG } from '../../CoordPlaneSVG';
import {
  GeneralLine,
  Point2D,
  fmtNum,
  getIntercepts,
  getSlope,
  lineFromIntercepts,
  lineFromNormal,
  lineFromSlopePoint,
  lineFromTwoPoints,
  pointLineDistanceInfo,
} from '../../coordEngine';
import { InlineMath } from '../../MathView';

type FormMode =
  | 'horizontal'
  | 'vertical'
  | 'point-slope'
  | 'two-point'
  | 'slope-intercept'
  | 'intercept'
  | 'normal'
  | 'parametric';

export const LineEquationBuilderLab: React.FC = () => {
  const [mode, setMode] = useState<FormMode>('normal');
  const [kVal, setKVal] = useState(2);
  const [mVal, setMVal] = useState(0.75);
  const [cVal, setCVal] = useState(2);
  const [x1, setX1] = useState(1);
  const [y1, setY1] = useState(2);
  const [x2, setX2] = useState(4);
  const [y2, setY2] = useState(-1);
  const [aInt, setAInt] = useState(4);
  const [bInt, setBInt] = useState(3);
  const [pNorm, setPNorm] = useState(3);
  const [alphaDeg, setAlphaDeg] = useState(53.13);
  const [rParam, setRParam] = useState(2.5);

  let line: GeneralLine | null = null;
  const extraPts: { id: string; point: Point2D; color: string; label?: string }[] = [];
  const extraSegs: { from: Point2D; to: Point2D; color: string; dashed?: boolean }[] = [];

  if (mode === 'horizontal') {
    line = { A: 0, B: 1, C: -kVal };
  } else if (mode === 'vertical') {
    line = { A: 1, B: 0, C: -kVal };
  } else if (mode === 'point-slope') {
    line = lineFromSlopePoint({ x: x1, y: y1 }, mVal);
    extraPts.push({ id: 'P1', point: { x: x1, y: y1 }, color: '#f59e0b', label: `P₁(${x1}, ${y1})` });
  } else if (mode === 'two-point') {
    line = lineFromTwoPoints({ x: x1, y: y1 }, { x: x2, y: y2 });
    extraPts.push(
      { id: 'P1', point: { x: x1, y: y1 }, color: '#38bdf8', label: `A(${x1}, ${y1})` },
      { id: 'P2', point: { x: x2, y: y2 }, color: '#f59e0b', label: `B(${x2}, ${y2})` }
    );
  } else if (mode === 'slope-intercept') {
    line = lineFromSlopePoint({ x: 0, y: cVal }, mVal);
    extraPts.push({ id: 'C', point: { x: 0, y: cVal }, color: '#34d399', label: `(0, ${cVal})` });
  } else if (mode === 'intercept') {
    line = lineFromIntercepts(aInt, bInt);
    if (line) {
      extraPts.push(
        { id: 'Ax', point: { x: aInt, y: 0 }, color: '#38bdf8', label: `(${aInt}, 0)` },
        { id: 'By', point: { x: 0, y: bInt }, color: '#f59e0b', label: `(0, ${bInt})` }
      );
    }
  } else if (mode === 'normal') {
    line = lineFromNormal(pNorm, alphaDeg);
    const rad = (alphaDeg * Math.PI) / 180;
    const foot = { x: pNorm * Math.cos(rad), y: pNorm * Math.sin(rad) };
    extraSegs.push({ from: { x: 0, y: 0 }, to: foot, color: '#f59e0b', dashed: true });
    extraPts.push({ id: 'N', point: foot, color: '#f59e0b', label: `Foot p=${fmtNum(pNorm, 1)}` });
  } else if (mode === 'parametric') {
    const rad = (alphaDeg * Math.PI) / 180;
    const base = { x: x1, y: y1 };
    const ptR = { x: x1 + rParam * Math.cos(rad), y: y1 + rParam * Math.sin(rad) };
    line = { A: Math.sin(rad), B: -Math.cos(rad), C: Math.cos(rad) * y1 - Math.sin(rad) * x1 };
    extraSegs.push({ from: base, to: ptR, color: '#f59e0b' });
    extraPts.push(
      { id: 'Base', point: base, color: '#38bdf8', label: `P₀(${x1}, ${y1})` },
      { id: 'Pr', point: ptR, color: '#e879f9', label: `P(r=${fmtNum(rParam, 1)})` }
    );
  }

  const slope = line ? getSlope(line) : null;
  const intercepts = line ? getIntercepts(line) : { xInt: null, yInt: null };
  const originDist = line ? pointLineDistanceInfo({ x: 0, y: 0 }, line)?.distance ?? null : null;

  return (
    <div className="my-6 rounded-2xl border border-cyan-500/25 bg-[#090F1E] p-4 sm:p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
            <Sliders className="w-4 h-4" />
            Interactive Lab 04 · 8-Mode Straight Line Form Builder
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Explore all geometric line forms and inspect which representations exist or fail for each line.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setMode('normal');
            setPNorm(3);
            setAlphaDeg(53.13);
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5 mb-5">
        {([
          { id: 'horizontal', label: 'Horizontal y=k' },
          { id: 'vertical', label: 'Vertical x=h' },
          { id: 'point-slope', label: 'Point-Slope' },
          { id: 'two-point', label: 'Two-Point' },
          { id: 'slope-intercept', label: 'Slope-Intercept' },
          { id: 'intercept', label: 'Intercept Form' },
          { id: 'normal', label: 'Normal Form' },
          { id: 'parametric', label: 'Parametric (r)' },
        ] as { id: FormMode; label: string }[]).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setMode(item.id)}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
              mode === item.id
                ? 'bg-cyan-500/20 border-cyan-400/40 text-cyan-200'
                : 'bg-white/[0.03] border-white/10 text-slate-300 hover:bg-white/[0.07]'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7">
          <CoordPlaneSVG
            initialRange={7}
            lines={line ? [{ line, color: '#22d3ee', strokeWidth: 2.5 }] : []}
            segments={extraSegs}
            points={extraPts}
            ariaLabel="Interactive straight line builder across 8 equation forms"
          />
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4 space-y-3 text-xs">
            {(mode === 'horizontal' || mode === 'vertical') && (
              <label className="block text-slate-300">
                <div className="flex justify-between mb-1">
                  <span>{mode === 'horizontal' ? 'Constant y = k' : 'Constant x = h'}</span>
                  <span className="font-mono text-cyan-300">{kVal}</span>
                </div>
                <input
                  type="range"
                  min={-5}
                  max={5}
                  step={0.5}
                  value={kVal}
                  onChange={(e) => setKVal(Number(e.target.value))}
                  className="w-full accent-cyan-400"
                />
              </label>
            )}

            {(mode === 'point-slope' || mode === 'slope-intercept') && (
              <label className="block text-slate-300">
                <div className="flex justify-between mb-1">
                  <span>Slope m</span>
                  <span className="font-mono text-cyan-300">{mVal}</span>
                </div>
                <input
                  type="range"
                  min={-4}
                  max={4}
                  step={0.25}
                  value={mVal}
                  onChange={(e) => setMVal(Number(e.target.value))}
                  className="w-full accent-cyan-400"
                />
              </label>
            )}

            {mode === 'slope-intercept' && (
              <label className="block text-slate-300">
                <div className="flex justify-between mb-1">
                  <span>y-Intercept c</span>
                  <span className="font-mono text-emerald-300">{cVal}</span>
                </div>
                <input
                  type="range"
                  min={-5}
                  max={5}
                  step={0.5}
                  value={cVal}
                  onChange={(e) => setCVal(Number(e.target.value))}
                  className="w-full accent-emerald-400"
                />
              </label>
            )}

            {(mode === 'point-slope' || mode === 'two-point' || mode === 'parametric') && (
              <div className="grid grid-cols-2 gap-2">
                <label className="text-slate-300">
                  x₁ = {x1}
                  <input
                    type="range"
                    min={-4}
                    max={4}
                    step={0.5}
                    value={x1}
                    onChange={(e) => setX1(Number(e.target.value))}
                    className="w-full accent-sky-400"
                  />
                </label>
                <label className="text-slate-300">
                  y₁ = {y1}
                  <input
                    type="range"
                    min={-4}
                    max={4}
                    step={0.5}
                    value={y1}
                    onChange={(e) => setY1(Number(e.target.value))}
                    className="w-full accent-sky-400"
                  />
                </label>
              </div>
            )}

            {mode === 'two-point' && (
              <div className="grid grid-cols-2 gap-2">
                <label className="text-slate-300">
                  x₂ = {x2}
                  <input
                    type="range"
                    min={-4}
                    max={5}
                    step={0.5}
                    value={x2}
                    onChange={(e) => setX2(Number(e.target.value))}
                    className="w-full accent-amber-400"
                  />
                </label>
                <label className="text-slate-300">
                  y₂ = {y2}
                  <input
                    type="range"
                    min={-4}
                    max={5}
                    step={0.5}
                    value={y2}
                    onChange={(e) => setY2(Number(e.target.value))}
                    className="w-full accent-amber-400"
                  />
                </label>
              </div>
            )}

            {mode === 'intercept' && (
              <div className="space-y-2">
                <label className="block text-slate-300">
                  x-intercept a = {aInt}
                  <input
                    type="range"
                    min={-5}
                    max={5}
                    step={0.5}
                    value={aInt}
                    onChange={(e) => setAInt(Number(e.target.value))}
                    className="w-full accent-sky-400"
                  />
                </label>
                <label className="block text-slate-300">
                  y-intercept b = {bInt}
                  <input
                    type="range"
                    min={-5}
                    max={5}
                    step={0.5}
                    value={bInt}
                    onChange={(e) => setBInt(Number(e.target.value))}
                    className="w-full accent-amber-400"
                  />
                </label>
              </div>
            )}

            {mode === 'normal' && (
              <div className="space-y-2">
                <label className="block text-slate-300">
                  Normal distance p = {fmtNum(pNorm, 2)} (p ≥ 0)
                  <input
                    type="range"
                    min={0}
                    max={5}
                    step={0.25}
                    value={pNorm}
                    onChange={(e) => setPNorm(Number(e.target.value))}
                    className="w-full accent-amber-400"
                  />
                </label>
                <label className="block text-slate-300">
                  Normal angle α = {fmtNum(alphaDeg, 1)}°
                  <input
                    type="range"
                    min={0}
                    max={355}
                    step={5}
                    value={alphaDeg}
                    onChange={(e) => setAlphaDeg(Number(e.target.value))}
                    className="w-full accent-cyan-400"
                  />
                </label>
              </div>
            )}

            {mode === 'parametric' && (
              <div className="space-y-2">
                <label className="block text-slate-300">
                  Direction angle θ = {fmtNum(alphaDeg, 1)}°
                  <input
                    type="range"
                    min={0}
                    max={175}
                    step={5}
                    value={alphaDeg}
                    onChange={(e) => setAlphaDeg(Number(e.target.value))}
                    className="w-full accent-cyan-400"
                  />
                </label>
                <label className="block text-slate-300">
                  Signed distance r = {fmtNum(rParam, 1)}
                  <input
                    type="range"
                    min={-4}
                    max={4}
                    step={0.25}
                    value={rParam}
                    onChange={(e) => setRParam(Number(e.target.value))}
                    className="w-full accent-fuchsia-400"
                  />
                </label>
              </div>
            )}
          </div>

          {line ? (
            <div className="rounded-xl bg-cyan-500/10 border border-cyan-400/25 p-4 space-y-2 text-xs">
              <div className="uppercase tracking-wider font-semibold text-cyan-300">
                Equivalent Representations
              </div>
              <div className="text-slate-200 font-mono">
                {fmtNum(line.A, 2)}x {line.B >= 0 ? '+' : '-'} {fmtNum(Math.abs(line.B), 2)}y{' '}
                {line.C >= 0 ? '+' : '-'} {fmtNum(Math.abs(line.C), 2)} = 0
              </div>
              <div className="text-slate-300">
                Slope-Intercept:{' '}
                {slope === null ? (
                  <span className="text-amber-300">Unavailable (vertical line)</span>
                ) : (
                  <InlineMath
                    math={`y = ${fmtNum(slope, 2)}x ${
                      (intercepts.yInt ?? 0) >= 0 ? '+' : '-'
                    } ${fmtNum(Math.abs(intercepts.yInt ?? 0), 2)}`}
                  />
                )}
              </div>
              <div className="text-slate-300">
                Intercepts:{' '}
                {intercepts.xInt !== null &&
                intercepts.yInt !== null &&
                Math.abs(intercepts.xInt) > 1e-6 &&
                Math.abs(intercepts.yInt) > 1e-6 ? (
                  <InlineMath
                    math={String.raw`\frac{x}{${fmtNum(intercepts.xInt, 2)}} + \frac{y}{${fmtNum(intercepts.yInt, 2)}} = 1`}
                  />
                ) : (
                  <span className="text-amber-300">
                    Unavailable (axis-parallel or passes through origin)
                  </span>
                )}
              </div>
              {originDist !== null && (
                <div className="text-slate-400">
                  Perpendicular distance from origin: p = {fmtNum(originDist, 2)}
                </div>
              )}
            </div>
          ) : (
            <div className="rounded-xl bg-amber-500/10 border border-amber-400/30 p-4 text-xs text-amber-200">
              Current parameters degenerate (e.g. zero intercept or identical two points) — adjust sliders to define a unique line.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
