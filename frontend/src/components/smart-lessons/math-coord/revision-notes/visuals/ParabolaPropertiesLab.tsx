import React, { useState } from 'react';
import { InlineMath } from '../../MathView';
import { fmtNum } from '../../coordEngine';

export const ParabolaPropertiesLab: React.FC = () => {
  const [a, setA] = useState<number>(1.5);
  const [t, setT] = useState<number>(1.2);
  const [showTangent, setShowTangent] = useState<boolean>(true);
  const [showFocalChord, setShowFocalChord] = useState<boolean>(true);

  // Guard against t = 0 for focal chord
  const safeT = Math.abs(t) < 0.2 ? (t < 0 ? -0.2 : 0.2) : t;

  // Point P on parabola y² = 4ax: (at², 2at)
  const px = a * safeT * safeT;
  const py = 2 * a * safeT;

  // Focal distance SP = x + a = at² + a
  const focalDist = px + a;

  // Other end of focal chord Q: t2 = -1 / t1
  const t2 = -1 / safeT;
  const qx = a * t2 * t2;
  const qy = 2 * a * t2;

  // Length of focal chord = a * (t + 1/t)²
  const focalChordLen = a * Math.pow(safeT + 1 / safeT, 2);

  // Svg mapping: [-4, 8] x [-6, 6] -> [20, 380] x [10, 250]
  const toSvgX = (x: number) => 130 + x * 26;
  const toSvgY = (y: number) => 130 - y * 18;

  // Parabola curve points
  const curvePts: [number, number][] = [];
  for (let step = -3.2; step <= 3.2; step += 0.1) {
    curvePts.push([a * step * step, 2 * a * step]);
  }
  const pathD = curvePts.reduce(
    (acc, [x, y], idx) =>
      idx === 0 ? `M ${toSvgX(x)} ${toSvgY(y)}` : `${acc} L ${toSvgX(x)} ${toSvgY(y)}`,
    ''
  );

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 text-slate-200">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <h4 className="text-sm font-bold text-amber-300">Parabola: Parametric Coordinates & Focal Chords</h4>
          <p className="text-xs text-slate-400">
            Point <InlineMath math="P(at^2, 2at)" />, Focal Chord Condition <InlineMath math="t_1 t_2 = -1" />, Tangent <InlineMath math="ty = x + at^2" />
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setShowTangent(!showTangent)}
            className={`px-2 py-0.5 text-xs rounded font-medium ${
              showTangent ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' : 'bg-slate-800 text-slate-400'
            }`}
          >
            Tangent
          </button>
          <button
            onClick={() => setShowFocalChord(!showFocalChord)}
            className={`px-2 py-0.5 text-xs rounded font-medium ${
              showFocalChord ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' : 'bg-slate-800 text-slate-400'
            }`}
          >
            Focal Chord
          </button>
        </div>
      </div>

      {/* SVG Canvas */}
      <div className="relative w-full aspect-[400/260] bg-slate-950 rounded-lg overflow-hidden border border-slate-800/80 mb-3">
        <svg viewBox="0 0 400 260" className="w-full h-full select-none">
          {/* Axes */}
          <line x1={20} y1={130} x2={380} y2={130} stroke="#334155" strokeWidth="1" />
          <line x1={toSvgX(0)} y1={10} x2={toSvgX(0)} y2={250} stroke="#334155" strokeWidth="1" />

          {/* Parabola */}
          <path d={pathD} fill="none" stroke="#38bdf8" strokeWidth="2.5" />

          {/* Focus S(a, 0) */}
          <circle cx={toSvgX(a)} cy={toSvgY(0)} r="4.5" fill="#f59e0b" />
          <text x={toSvgX(a) - 6} y={toSvgY(0) + 16} fill="#fbbf24" fontSize="10" fontWeight="bold">
            S({a}, 0)
          </text>

          {/* Focal Chord PQ passing through S */}
          {showFocalChord && (
            <g>
              <line
                x1={toSvgX(px)}
                y1={toSvgY(py)}
                x2={toSvgX(qx)}
                y2={toSvgY(qy)}
                stroke="#10b981"
                strokeWidth="2"
              />
              <circle cx={toSvgX(qx)} cy={toSvgY(qy)} r="4" fill="#10b981" />
              <text x={toSvgX(qx) + 6} y={toSvgY(qy) + 12} fill="#34d399" fontSize="9.5">
                Q(t₂ = {fmtNum(t2, 2)})
              </text>
            </g>
          )}

          {/* Tangent line at P: ty = x + at² => y = x/t + at */}
          {showTangent && (
            <line
              x1={toSvgX(-3)}
              y1={toSvgY(-3 / safeT + a * safeT)}
              x2={toSvgX(7)}
              y2={toSvgY(7 / safeT + a * safeT)}
              stroke="#fbbf24"
              strokeWidth="1.75"
              strokeDasharray="4 2"
            />
          )}

          {/* Point P */}
          <circle cx={toSvgX(px)} cy={toSvgY(py)} r="5" fill="#f43f5e" />
          <text x={toSvgX(px) + 8} y={toSvgY(py) - 4} fill="#fb7185" fontSize="10.5" fontWeight="bold">
            P(t = {fmtNum(safeT, 1)})
          </text>
        </svg>
      </div>

      {/* Sliders & Analysis */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
        <div className="space-y-2 bg-slate-950/60 p-2.5 rounded-lg border border-slate-800">
          <div className="text-slate-300 font-semibold mb-1">Parameter Controls</div>
          <div className="space-y-1">
            <span className="text-sky-400">Parameter a: {a}</span>
            <input type="range" min="0.5" max="2.5" step="0.25" value={a} onChange={(e) => setA(Number(e.target.value))} className="w-full accent-sky-400" />
          </div>
          <div className="space-y-1 pt-1 border-t border-slate-800">
            <div className="flex justify-between text-rose-400">
              <span>Parameter t for Point P: {fmtNum(safeT, 2)}</span>
              <button onClick={() => setT(1)} className="text-[10px] bg-slate-800 px-1.5 py-0.2 rounded text-amber-300">
                Snap t=1 (Latus Rectum)
              </button>
            </div>
            <input type="range" min="-2.5" max="2.5" step="0.1" value={t} onChange={(e) => setT(Number(e.target.value))} className="w-full accent-rose-400" />
          </div>
        </div>

        <div className="space-y-1.5 bg-slate-950/60 p-2.5 rounded-lg border border-slate-800 font-mono text-slate-300">
          <div className="text-slate-400 font-sans font-semibold text-[11px]">Focal Chord & Tangent Metrics</div>
          <div className="flex justify-between">
            <span className="text-slate-400">Point P(at², 2at):</span>
            <span className="text-rose-300 font-bold">({fmtNum(px, 2)}, {fmtNum(py, 2)})</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Focal Distance SP (x + a):</span>
            <span className="text-amber-300 font-bold">{fmtNum(focalDist, 2)} units</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Endpoint Q parameter t₂:</span>
            <span className="text-emerald-300">{fmtNum(t2, 2)} (t₁·t₂ = -1)</span>
          </div>
          <div className="flex justify-between pt-1 border-t border-slate-800">
            <span className="text-slate-400">Length of Focal Chord:</span>
            <span className="text-emerald-300 font-bold">{fmtNum(focalChordLen, 2)} units (min = 4a = {4 * a})</span>
          </div>
        </div>
      </div>
    </div>
  );
};
