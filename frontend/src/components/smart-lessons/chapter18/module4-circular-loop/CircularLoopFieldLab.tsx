import React, { useState } from 'react';
import { InlineMath } from '../MathView';
import { RotateCcw, CircleDot, Activity, Sliders } from 'lucide-react';

export const CircularLoopFieldLab: React.FC = () => {
  const [currentI, setCurrentI] = useState<number>(5); // A
  const [turnsN, setTurnsN] = useState<number>(20);
  const [radiusCm, setRadiusCm] = useState<number>(10); // cm
  const [axialPosCm, setAxialPosCm] = useState<number>(5); // cm

  const mu0 = 4 * Math.PI * 1e-7;
  const R_m = radiusCm / 100;
  const x_m = axialPosCm / 100;

  // Center field B(0) = (mu0 * N * I) / (2 * R)
  const B_center = (mu0 * turnsN * currentI) / (2 * R_m);
  // Axial field B(x) = (mu0 * N * I * R^2) / [2 * (R^2 + x^2)^(3/2)]
  const denom = 2 * Math.pow(R_m * R_m + x_m * x_m, 1.5);
  const B_x = denom > 0 ? (mu0 * turnsN * currentI * R_m * R_m) / denom : 0;
  const ratio = B_center > 0 ? B_x / B_center : 0;

  // Dipole moment m = N * I * A = N * I * (pi * R^2)
  const dipoleMoment = turnsN * currentI * Math.PI * R_m * R_m;

  const handleReset = () => {
    setCurrentI(5);
    setTurnsN(20);
    setRadiusCm(10);
    setAxialPosCm(5);
  };

  // Generate data points for the B(x) curve plot
  // Plot from -2.5R to +2.5R
  const plotPoints: { xCm: number; normB: number }[] = [];
  const maxPlotX = 2.5 * radiusCm;
  const step = maxPlotX / 20;
  for (let xp = -maxPlotX; xp <= maxPlotX; xp += step) {
    const xm = xp / 100;
    const d = 2 * Math.pow(R_m * R_m + xm * xm, 1.5);
    const bx = (mu0 * turnsN * currentI * R_m * R_m) / d;
    plotPoints.push({ xCm: xp, normB: bx / B_center });
  }

  return (
    <div className="my-8 rounded-2xl bg-[#090D24] border border-[#272B4B] p-5 sm:p-7 shadow-2xl space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400 font-mono">
            <CircleDot className="w-4 h-4" />
            <span>Interactive Physics Laboratory • Module 04</span>
          </div>
          <h3 className="text-xl font-bold text-white font-heading mt-1">
            Circular Current Loop Axial Field Explorer
          </h3>
          <p className="text-xs text-slate-300">
            Investigate the bell-curve decay of magnetic field along the axis of a circular current coil and verify center and far-field dipole asymptotic limits.
          </p>
        </div>
        <button
          onClick={handleReset}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-300 border border-slate-700 transition cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Simulation</span>
        </button>
      </div>

      {/* Main Grid: Controls + Visualizer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Controls Column (5 cols) */}
        <div className="lg:col-span-5 space-y-4 bg-slate-950/70 p-4 sm:p-5 rounded-xl border border-white/5">
          {/* Current Slider */}
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-300">Current (<InlineMath math="I" />):</span>
              <span className="font-mono text-amber-300 font-bold">{currentI} A</span>
            </div>
            <input
              type="range"
              min="1"
              max="20"
              step="1"
              value={currentI}
              onChange={(e) => setCurrentI(parseInt(e.target.value, 10))}
              className="w-full accent-amber-500 cursor-pointer"
            />
          </div>

          {/* Number of Turns */}
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-300">Number of Turns (<InlineMath math="N" />):</span>
              <span className="font-mono text-amber-300 font-bold">{turnsN}</span>
            </div>
            <input
              type="range"
              min="1"
              max="100"
              step="5"
              value={turnsN}
              onChange={(e) => setTurnsN(parseInt(e.target.value, 10))}
              className="w-full accent-amber-500 cursor-pointer"
            />
          </div>

          {/* Loop Radius */}
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-300">Loop Radius (<InlineMath math="R" />):</span>
              <span className="font-mono text-amber-300 font-bold">{radiusCm} cm</span>
            </div>
            <input
              type="range"
              min="5"
              max="30"
              step="1"
              value={radiusCm}
              onChange={(e) => setRadiusCm(parseInt(e.target.value, 10))}
              className="w-full accent-amber-500 cursor-pointer"
            />
          </div>

          {/* Axial Position Slider */}
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-300">Axial Position (<InlineMath math="x" />):</span>
              <span className="font-mono text-amber-300 font-bold">{axialPosCm} cm</span>
            </div>
            <input
              type="range"
              min="-25"
              max="25"
              step="1"
              value={axialPosCm}
              onChange={(e) => setAxialPosCm(parseInt(e.target.value, 10))}
              className="w-full accent-amber-500 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 mt-0.5 font-mono">
              <span>−25 cm</span>
              <span>0 (Center)</span>
              <span>+25 cm</span>
            </div>
          </div>
        </div>

        {/* Visualizer & Dynamic Curve (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative bg-[#050716] rounded-xl border border-white/10 p-4 overflow-hidden flex flex-col items-center">
            <div className="w-full flex items-center justify-between text-[10px] uppercase font-mono tracking-wider text-slate-400 mb-2">
              <span>B(x) Spatial Profile & Axial Vector</span>
              <span className="text-amber-400 font-bold">
                B(x) / B(0) = {(ratio * 100).toFixed(1)}%
              </span>
            </div>

            {/* SVG Plot Stage */}
            <svg viewBox="0 0 340 210" className="w-full max-w-[360px] h-52">
              {/* Axes */}
              <line x1="30" y1="160" x2="310" y2="160" stroke="#475569" strokeWidth="1.5" />
              <line x1="170" y1="20" x2="170" y2="170" stroke="#475569" strokeWidth="1.5" />
              <text x="312" y="164" fill="#94a3b8" fontSize="9" fontFamily="monospace">x</text>
              <text x="175" y="25" fill="#94a3b8" fontSize="9" fontFamily="monospace">B(x)</text>

              {/* Loop Ellipse at center x=0 */}
              <ellipse cx="170" cy="160" rx="6" ry="35" fill="none" stroke="#f59e0b" strokeWidth="3" />
              <text x="150" y="125" fill="#f59e0b" fontSize="8" fontFamily="monospace">Coil (R)</text>

              {/* Bell Curve Profile Line */}
              {(() => {
                const pointsSvg = plotPoints
                  .map((pt) => {
                    const sx = 170 + (pt.xCm / maxPlotX) * 125;
                    const sy = 160 - pt.normB * 120;
                    return `${sx.toFixed(1)},${sy.toFixed(1)}`;
                  })
                  .join(' ');

                return (
                  <polyline
                    fill="none"
                    stroke="#38bdf8"
                    strokeWidth="2.5"
                    points={pointsSvg}
                  />
                );
              })()}

              {/* Peak Indicator at x=0 */}
              <circle cx="170" cy="40" r="4" fill="#fbbf24" />
              <text x="175" y="44" fill="#fbbf24" fontSize="9" fontFamily="monospace" fontWeight="bold">
                B(0) Peak
              </text>

              {/* Current Slider Point Marker */}
              {(() => {
                const currentPlotX = Math.max(-maxPlotX, Math.min(maxPlotX, axialPosCm));
                const markerX = 170 + (currentPlotX / maxPlotX) * 125;
                const markerY = 160 - ratio * 120;

                return (
                  <g>
                    {/* Vertical drop line */}
                    <line x1={markerX} y1={markerY} x2={markerX} y2="160" stroke="#34d399" strokeWidth="1.5" strokeDasharray="3 2" />
                    {/* Tracking Marker Dot */}
                    <circle cx={markerX} cy={markerY} r="6" fill="#34d399" stroke="#ffffff" strokeWidth="1.5" />
                    {/* B vector arrow along axis */}
                    <line x1={markerX} y1="160" x2={markerX + 25} y2="160" stroke="#34d399" strokeWidth="2.5" />
                    <polygon points={`${markerX + 25},160 ${markerX + 20},157 ${markerX + 20},163`} fill="#34d399" />
                    <text x={markerX - 10} y={markerY - 8} fill="#34d399" fontSize="9" fontFamily="monospace" fontWeight="bold">
                      x={axialPosCm} cm
                    </text>
                  </g>
                );
              })()}
            </svg>

            {/* Inflection Point Note */}
            <div className="w-full mt-2 px-3 py-2 rounded-lg bg-slate-900 border border-white/5 flex items-center justify-between text-xs">
              <span className="text-slate-300">
                Inflection Points: <strong className="text-amber-400 font-mono">x = ± R / 2 = ± {(radiusCm / 2).toFixed(1)} cm</strong>
              </span>
              <span className="text-[11px] font-mono text-cyan-400 font-bold">
                Helmholtz Separation d = R
              </span>
            </div>
          </div>

          {/* Live Mathematical Readouts */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Field at x: B(x)</span>
              <span className="text-xs sm:text-sm font-mono font-bold text-amber-400">
                {(B_x * 1e3).toFixed(2)} mT
              </span>
            </div>
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Center Field: B(0)</span>
              <span className="text-xs sm:text-sm font-mono font-bold text-sky-400">
                {(B_center * 1e3).toFixed(2)} mT
              </span>
            </div>
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Dipole Moment (μ)</span>
              <span className="text-xs sm:text-sm font-mono font-bold text-emerald-400">
                {dipoleMoment.toFixed(3)} A·m²
              </span>
            </div>
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider block">B(x)/B(0) Ratio</span>
              <span className="text-xs sm:text-sm font-mono font-bold text-purple-400">
                {ratio.toFixed(3)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
