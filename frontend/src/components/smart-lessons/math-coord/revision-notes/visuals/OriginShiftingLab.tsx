import React, { useState } from 'react';
import { InlineMath } from '../../MathView';
import { fmtNum } from '../../coordEngine';

export const OriginShiftingLab: React.FC = () => {
  const [h, setH] = useState<number>(2);
  const [k, setK] = useState<number>(1);
  const [px, setPx] = useState<number>(5);
  const [py, setPy] = useState<number>(3);
  const [showCircle, setShowCircle] = useState<boolean>(true);
  const [radius, setRadius] = useState<number>(2.5);

  // New coordinates: X = x - h, Y = y - k
  const newX = px - h;
  const newY = py - k;

  // Svg mapping: [-6, 8] x [-5, 6] -> [20, 380] x [10, 250]
  const toSvgX = (x: number) => 170 + x * 22;
  const toSvgY = (y: number) => 140 - y * 22;

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 text-slate-200">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <h4 className="text-sm font-bold text-amber-300">Shifting of Origin (Translation of Axes)</h4>
          <p className="text-xs text-slate-400">
            Axes translated parallel to original axes without rotation: <InlineMath math="X = x - h, \quad Y = y - k" />
          </p>
        </div>
        <button
          onClick={() => setShowCircle(!showCircle)}
          className={`px-2.5 py-1 text-xs rounded-md font-medium transition-colors ${
            showCircle ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
          }`}
        >
          {showCircle ? 'Hide Curve' : 'Show Translated Circle'}
        </button>
      </div>

      {/* SVG Canvas */}
      <div className="relative w-full aspect-[400/260] bg-slate-950 rounded-lg overflow-hidden border border-slate-800/80 mb-3">
        <svg viewBox="0 0 400 260" className="w-full h-full select-none">
          {/* Old Axes (grey) */}
          <line x1={20} y1={toSvgY(0)} x2={380} y2={toSvgY(0)} stroke="#475569" strokeWidth="1.2" strokeDasharray="3 3" />
          <line x1={toSvgX(0)} y1={10} x2={toSvgX(0)} y2={250} stroke="#475569" strokeWidth="1.2" strokeDasharray="3 3" />
          <text x={382} y={toSvgY(0) + 4} fill="#64748b" fontSize="10">x (old)</text>
          <text x={toSvgX(0) + 4} y={18} fill="#64748b" fontSize="10">y (old)</text>
          <circle cx={toSvgX(0)} cy={toSvgY(0)} r="3.5" fill="#64748b" />
          <text x={toSvgX(0) - 14} y={toSvgY(0) + 14} fill="#64748b" fontSize="9">O(0,0)</text>

          {/* New Translated Axes (cyan & emerald) */}
          <line x1={20} y1={toSvgY(k)} x2={380} y2={toSvgY(k)} stroke="#0284c7" strokeWidth="1.75" />
          <line x1={toSvgX(h)} y1={10} x2={toSvgX(h)} y2={250} stroke="#0284c7" strokeWidth="1.75" />
          <text x={382} y={toSvgY(k) - 4} fill="#38bdf8" fontSize="11" fontWeight="bold">X (new)</text>
          <text x={toSvgX(h) + 4} y={22} fill="#38bdf8" fontSize="11" fontWeight="bold">Y (new)</text>

          {/* New Origin O' */}
          <circle cx={toSvgX(h)} cy={toSvgY(k)} r="4.5" fill="#38bdf8" />
          <text x={toSvgX(h) + 6} y={toSvgY(k) + 14} fill="#38bdf8" fontSize="10" fontWeight="bold">
            O'({h}, {k})
          </text>

          {/* Shift vector O -> O' */}
          <line
            x1={toSvgX(0)}
            y1={toSvgY(0)}
            x2={toSvgX(h)}
            y2={toSvgY(k)}
            stroke="#f59e0b"
            strokeWidth="1.5"
            strokeDasharray="4 2"
          />

          {/* Translated Circle: center at (h, k), radius r */}
          {showCircle && (
            <circle
              cx={toSvgX(h)}
              cy={toSvgY(k)}
              r={radius * 22}
              fill="rgba(56, 189, 248, 0.08)"
              stroke="#06b6d4"
              strokeWidth="1.5"
              strokeDasharray="4 2"
            />
          )}

          {/* Point P in space */}
          <circle cx={toSvgX(px)} cy={toSvgY(py)} r="5.5" fill="#f43f5e" />
          <text x={toSvgX(px) + 8} y={toSvgY(py) - 6} fill="#fb7185" fontSize="11" fontWeight="bold">
            P
          </text>

          {/* Coordinate projections to new axes */}
          <line
            x1={toSvgX(px)}
            y1={toSvgY(py)}
            x2={toSvgX(px)}
            y2={toSvgY(k)}
            stroke="#f43f5e"
            strokeWidth="1"
            strokeDasharray="2 2"
          />
          <line
            x1={toSvgX(px)}
            y1={toSvgY(py)}
            x2={toSvgX(h)}
            y2={toSvgY(py)}
            stroke="#f43f5e"
            strokeWidth="1"
            strokeDasharray="2 2"
          />
        </svg>
      </div>

      {/* Sliders & Data */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
        <div className="space-y-2 bg-slate-950/60 p-2.5 rounded-lg border border-slate-800">
          <div className="text-slate-300 font-semibold mb-1">New Origin & Point Settings</div>
          <div className="space-y-1">
            <div className="flex justify-between text-sky-400">
              <span>Shift Origin <InlineMath math="O'(h, k)" />:</span>
              <span className="font-mono">({h}, {k})</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="range"
                min="-4"
                max="5"
                value={h}
                onChange={(e) => setH(Number(e.target.value))}
                className="w-full accent-sky-400"
              />
              <input
                type="range"
                min="-3"
                max="4"
                value={k}
                onChange={(e) => setK(Number(e.target.value))}
                className="w-full accent-sky-400"
              />
            </div>
          </div>

          <div className="space-y-1 pt-1 border-t border-slate-800">
            <div className="flex justify-between text-rose-400">
              <span>Point <InlineMath math="P(x, y)" />:</span>
              <span className="font-mono">({px}, {py})</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="range"
                min="-3"
                max="7"
                value={px}
                onChange={(e) => setPx(Number(e.target.value))}
                className="w-full accent-rose-400"
              />
              <input
                type="range"
                min="-3"
                max="6"
                value={py}
                onChange={(e) => setPy(Number(e.target.value))}
                className="w-full accent-rose-400"
              />
            </div>
          </div>
        </div>

        <div className="space-y-1.5 bg-slate-950/60 p-2.5 rounded-lg border border-slate-800 font-mono text-slate-300">
          <div className="text-slate-400 font-sans font-semibold text-[11px]">Transformation Breakdown</div>
          <div className="flex justify-between">
            <span className="text-slate-400">Original Coords (x, y):</span>
            <span className="text-slate-200 font-bold">({px}, {py})</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Shift Vector (h, k):</span>
            <span className="text-amber-300 font-bold">({h}, {k})</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Transformed Coords (X, Y):</span>
            <span className="text-emerald-300 font-bold">
              ({newX}, {newY})
            </span>
          </div>
          <div className="pt-1 border-t border-slate-800 text-[11px] text-slate-400 font-sans">
            <span className="text-sky-300 font-semibold">Circle Transformation:</span>
            <div className="mt-0.5 font-mono text-[10.5px] text-amber-200">
              Old: (x - {h})² + (y - {k})² = {fmtNum(radius * radius)}
            </div>
            <div className="font-mono text-[10.5px] text-emerald-300">
              New: X² + Y² = {fmtNum(radius * radius)} (Simplified centered form!)
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
