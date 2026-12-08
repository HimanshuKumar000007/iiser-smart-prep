import React, { useState } from 'react';
import { InlineMath } from '../../MathView';
import { classifyConic3D } from '../../coordEngine';

export const ConicSectionGenerator: React.FC = () => {
  const [betaDeg, setBetaDeg] = useState<number>(60);
  const [zOffset, setZOffset] = useState<number>(2);
  const alphaDeg = 45; // Fixed semi-vertical angle

  const classification = classifyConic3D(alphaDeg, betaDeg, zOffset);

  const setPreset = (type: string) => {
    switch (type) {
      case 'circle':
        setBetaDeg(90); setZOffset(2); break;
      case 'ellipse':
        setBetaDeg(65); setZOffset(2); break;
      case 'parabola':
        setBetaDeg(45); setZOffset(2); break;
      case 'hyperbola':
        setBetaDeg(20); setZOffset(2); break;
      case 'degen_point':
        setBetaDeg(65); setZOffset(0); break;
      case 'degen_line':
        setBetaDeg(45); setZOffset(0); break;
      case 'degen_intersect':
        setBetaDeg(20); setZOffset(0); break;
    }
  };

  // SVG representation: Apex at (200, 130)
  // Upper nappe: extends to (120, 20) and (280, 20)
  // Lower nappe: extends to (120, 240) and (280, 240)
  const apexX = 200;
  const apexY = 130;

  // Plane line calculation: slope from betaDeg, passes through (apexX, apexY - zOffset * 22)
  const rad = (betaDeg * Math.PI) / 180;
  // Plane tilt line: angle with horizontal is 90 - betaDeg
  const planeAngleRad = ((90 - betaDeg) * Math.PI) / 180;
  const planeSlope = Math.tan(planeAngleRad);
  const planeCenterY = apexY - zOffset * 20;

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 text-slate-200">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <h4 className="text-sm font-bold text-amber-300">Conic Sections from Double Right Circular Cone</h4>
          <p className="text-xs text-slate-400">
            Semi-vertical angle <InlineMath math="\alpha = 45^\circ" />, cutting plane angle <InlineMath math="\beta" />
          </p>
        </div>
        <div className="flex flex-wrap gap-1">
          {['circle', 'ellipse', 'parabola', 'hyperbola'].map((p) => (
            <button
              key={p}
              onClick={() => setPreset(p)}
              className="px-2 py-0.5 text-xs bg-slate-800 hover:bg-slate-700 rounded text-sky-300 capitalize"
            >
              {p}
            </button>
          ))}
          <button
            onClick={() => setPreset('degen_point')}
            className="px-2 py-0.5 text-xs bg-amber-500/20 text-amber-300 rounded"
          >
            Apex (Degen)
          </button>
        </div>
      </div>

      {/* SVG Canvas */}
      <div className="relative w-full aspect-[400/260] bg-slate-950 rounded-lg overflow-hidden border border-slate-800/80 mb-3">
        <svg viewBox="0 0 400 260" className="w-full h-full select-none">
          {/* Double cone silhouette */}
          {/* Upper nappe */}
          <polygon points="120,20 280,20 200,130" fill="rgba(56, 189, 248, 0.05)" stroke="#38bdf8" strokeWidth="1.2" />
          <ellipse cx="200" cy="20" rx="80" ry="12" fill="rgba(56, 189, 248, 0.15)" stroke="#38bdf8" strokeWidth="1.2" />

          {/* Lower nappe */}
          <polygon points="120,240 280,240 200,130" fill="rgba(56, 189, 248, 0.05)" stroke="#38bdf8" strokeWidth="1.2" />
          <ellipse cx="200" cy="240" rx="80" ry="12" fill="rgba(56, 189, 248, 0.15)" stroke="#38bdf8" strokeWidth="1.2" />

          {/* Axis of cone */}
          <line x1="200" y1="5" x2="200" y2="255" stroke="#64748b" strokeWidth="1" strokeDasharray="3 3" />
          <text x="204" y="14" fill="#64748b" fontSize="9">Cone Axis</text>

          {/* Apex */}
          <circle cx={apexX} cy={apexY} r="4.5" fill="#f59e0b" />
          <text x={apexX + 8} y={apexY + 4} fill="#fbbf24" fontSize="10" fontWeight="bold">Apex V</text>

          {/* Cutting Plane Representation */}
          <line
            x1="50"
            y1={planeCenterY - 150 * planeSlope}
            x2="350"
            y2={planeCenterY + 150 * planeSlope}
            stroke="#f43f5e"
            strokeWidth="2.5"
          />

          {/* Angle beta label */}
          <text
            x="60"
            y={planeCenterY - 140 * planeSlope - 8}
            fill="#fb7185"
            fontSize="10"
            fontWeight="bold"
          >
            Plane (β = {betaDeg}°)
          </text>
        </svg>
      </div>

      {/* Sliders & Analysis */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
        <div className="space-y-2 bg-slate-950/60 p-2.5 rounded-lg border border-slate-800">
          <div className="text-slate-300 font-semibold mb-1">Cutting Plane Parameters</div>
          <div className="space-y-2">
            <div>
              <div className="flex justify-between text-rose-400">
                <span>Plane Inclination <InlineMath math="\beta" />:</span>
                <span className="font-mono font-bold">{betaDeg}°</span>
              </div>
              <input
                type="range"
                min="0"
                max="90"
                value={betaDeg}
                onChange={(e) => setBetaDeg(Number(e.target.value))}
                className="w-full accent-rose-400"
              />
            </div>
            <div>
              <div className="flex justify-between text-sky-400">
                <span>Distance from Apex <InlineMath math="z" />:</span>
                <span className="font-mono font-bold">{zOffset} {zOffset === 0 ? '(At Apex)' : ''}</span>
              </div>
              <input
                type="range"
                min="-4"
                max="4"
                step="0.5"
                value={zOffset}
                onChange={(e) => setZOffset(Number(e.target.value))}
                className="w-full accent-sky-400"
              />
            </div>
          </div>
        </div>

        <div className="space-y-1.5 bg-slate-950/60 p-2.5 rounded-lg border border-slate-800 font-mono text-slate-300">
          <div className="text-slate-400 font-sans font-semibold text-[11px]">Section Classification</div>
          <div className="flex justify-between">
            <span className="text-slate-400">Resulting Conic:</span>
            <span className="text-amber-300 font-bold uppercase text-[11px]">{classification.label}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Angle Criterion:</span>
            <span className="text-emerald-300">
              {betaDeg === 90
                ? 'β = 90° (Perpendicular to axis)'
                : betaDeg > 45
                ? 'α < β < 90° (Single nappe, closed)'
                : betaDeg === 45
                ? 'β = α (Parallel to generator)'
                : '0 ≤ β < α (Intersects both nappes)'}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Degenerate Status:</span>
            <span className={classification.isDegenerate ? 'text-rose-400 font-bold' : 'text-slate-400'}>
              {classification.isDegenerate ? 'Yes (Plane cuts Apex)' : 'No (Non-degenerate Conic)'}
            </span>
          </div>
          <div className="pt-1 border-t border-slate-800 text-[10.5px] font-sans text-slate-400">
            {classification.description}
          </div>
        </div>
      </div>
    </div>
  );
};
