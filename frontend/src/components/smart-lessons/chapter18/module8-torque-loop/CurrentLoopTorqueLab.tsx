import React, { useState } from 'react';
import { InlineMath } from '../MathView';
import { RotateCcw, RotateCw, Activity, Sliders } from 'lucide-react';

export const CurrentLoopTorqueLab: React.FC = () => {
  const [currentI, setCurrentI] = useState<number>(4); // A
  const [turnsN, setTurnsN] = useState<number>(10);
  const [areaCm2, setAreaCm2] = useState<number>(100); // cm^2
  const [fieldB, setFieldB] = useState<number>(0.8); // Tesla
  const [angleDeg, setAngleDeg] = useState<number>(60); // angle between normal and B

  const areaM2 = areaCm2 / 10000;
  const thetaRad = (angleDeg * Math.PI) / 180;
  const sinTheta = Math.sin(thetaRad);
  const cosTheta = Math.cos(thetaRad);

  // Dipole moment mu = N * I * A (A*m^2)
  const dipoleMoment = turnsN * currentI * areaM2;

  // Torque tau = mu * B * sin(theta) (N*m)
  const torque = dipoleMoment * fieldB * sinTheta;

  // Potential energy U = -mu * B * cos(theta) (J)
  const potentialEnergy = -dipoleMoment * fieldB * cosTheta;

  const handleReset = () => {
    setCurrentI(4);
    setTurnsN(10);
    setAreaCm2(100);
    setFieldB(0.8);
    setAngleDeg(60);
  };

  return (
    <div className="my-8 rounded-2xl bg-[#090D24] border border-[#272B4B] p-5 sm:p-7 shadow-2xl space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400 font-mono">
            <RotateCw className="w-4 h-4" />
            <span>Interactive Physics Laboratory • Module 08</span>
          </div>
          <h3 className="text-xl font-bold text-white font-heading mt-1">
            Current Loop Magnetic Torque & Potential Energy Explorer
          </h3>
          <p className="text-xs text-slate-300">
            Rotate a planar current coil in a uniform magnetic field. Examine the sinusoidal torque couple and map the potential energy landscape.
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
              max="15"
              step="1"
              value={currentI}
              onChange={(e) => setCurrentI(parseInt(e.target.value, 10))}
              className="w-full accent-amber-500 cursor-pointer"
            />
          </div>

          {/* Turns Slider */}
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-300">Turns (<InlineMath math="N" />):</span>
              <span className="font-mono text-amber-300 font-bold">{turnsN} turns</span>
            </div>
            <input
              type="range"
              min="1"
              max="50"
              step="1"
              value={turnsN}
              onChange={(e) => setTurnsN(parseInt(e.target.value, 10))}
              className="w-full accent-amber-500 cursor-pointer"
            />
          </div>

          {/* Area Slider */}
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-300">Loop Area (<InlineMath math="A" />):</span>
              <span className="font-mono text-amber-300 font-bold">{areaCm2} cm²</span>
            </div>
            <input
              type="range"
              min="20"
              max="200"
              step="10"
              value={areaCm2}
              onChange={(e) => setAreaCm2(parseInt(e.target.value, 10))}
              className="w-full accent-amber-500 cursor-pointer"
            />
          </div>

          {/* B-field Slider */}
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-300">Magnetic Field (<InlineMath math="B" />):</span>
              <span className="font-mono text-amber-300 font-bold">{fieldB.toFixed(1)} T</span>
            </div>
            <input
              type="range"
              min="0.1"
              max="2.0"
              step="0.1"
              value={fieldB}
              onChange={(e) => setFieldB(parseFloat(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer"
            />
          </div>

          {/* Angle Slider */}
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-300">Angle between <InlineMath math="\vec{A}" /> and <InlineMath math="\vec{B}" /> (<InlineMath math="\theta" />):</span>
              <span className="font-mono text-amber-300 font-bold">{angleDeg}°</span>
            </div>
            <input
              type="range"
              min="0"
              max="360"
              step="5"
              value={angleDeg}
              onChange={(e) => setAngleDeg(parseInt(e.target.value, 10))}
              className="w-full accent-amber-500 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 mt-0.5 font-mono">
              <span>0° (Stable)</span>
              <span>90° (Max τ)</span>
              <span>180° (Unstable)</span>
              <span>270°</span>
            </div>
          </div>
        </div>

        {/* Visualizer & Vector Graphic (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative bg-[#050716] rounded-xl border border-white/10 p-4 overflow-hidden flex flex-col items-center">
            <div className="w-full flex items-center justify-between text-[10px] uppercase font-mono tracking-wider text-slate-400 mb-2">
              <span>Coil Orientation & Restoring Torque</span>
              <span className="text-amber-400 font-bold font-mono">
                {angleDeg === 0
                  ? 'Stable Equilibrium (U = −μB)'
                  : angleDeg === 180
                  ? 'Unstable Equilibrium (U = +μB)'
                  : angleDeg === 90 || angleDeg === 270
                  ? 'Maximum Torque (τ = ±μB)'
                  : 'Rotational State'}
              </span>
            </div>

            {/* SVG Visual Stage */}
            <svg viewBox="0 0 340 210" className="w-full max-w-[360px] h-52">
              <defs>
                <marker id="bFieldArrow" markerWidth="6" markerHeight="5" refX="5" refY="2.5" orient="auto">
                  <polygon points="0 0, 6 2.5, 0 5" fill="#a78bfa" />
                </marker>
                <marker id="normalArrow" markerWidth="6" markerHeight="5" refX="5" refY="2.5" orient="auto">
                  <polygon points="0 0, 6 2.5, 0 5" fill="#38bdf8" />
                </marker>
              </defs>

              {/* Uniform B Field Lines (Horizontal right, Purple) */}
              {[40, 75, 110, 145, 180].map((y) => (
                <line
                  key={y}
                  x1="30"
                  y1={y}
                  x2="310"
                  y2={y}
                  stroke="#a78bfa"
                  strokeWidth="1.5"
                  opacity="0.4"
                  markerEnd="url(#bFieldArrow)"
                />
              ))}
              <text x="312" y="114" fill="#a78bfa" fontSize="10" fontFamily="monospace" fontWeight="bold">B</text>

              {/* Rotating Rectangular Loop Stage (Center at 170, 110) */}
              {(() => {
                const cx = 170;
                const cy = 110;
                const loopH = 65;
                const loopW = 45;

                // Loop plane is perpendicular to normal vector (thetaRad)
                // Plane angle = thetaRad + 90 deg
                const planeAngle = thetaRad + Math.PI / 2;
                const cosP = Math.cos(planeAngle);
                const sinP = Math.sin(planeAngle);

                const x1 = cx - (loopW / 2) * cosP;
                const y1 = cy - (loopW / 2) * sinP - loopH / 2;
                const x2 = cx + (loopW / 2) * cosP;
                const y2 = cy + (loopW / 2) * sinP - loopH / 2;
                const x3 = cx + (loopW / 2) * cosP;
                const y3 = cy + (loopW / 2) * sinP + loopH / 2;
                const x4 = cx - (loopW / 2) * cosP;
                const y4 = cy - (loopW / 2) * sinP + loopH / 2;

                // Normal vector A
                const normalLen = 50;
                const nX = cx + normalLen * Math.cos(thetaRad);
                const nY = cy + normalLen * Math.sin(thetaRad);

                return (
                  <g>
                    {/* Loop Rectangle Polygon */}
                    <polygon
                      points={`${x1},${y1} ${x2},${y2} ${x3},${y3} ${x4},${y4}`}
                      fill="#f59e0b"
                      fillOpacity="0.2"
                      stroke="#f59e0b"
                      strokeWidth="3"
                    />

                    {/* Area Normal Vector (Sky Blue) */}
                    <line x1={cx} y1={cy} x2={nX} y2={nY} stroke="#38bdf8" strokeWidth="2.5" markerEnd="url(#normalArrow)" />
                    <text x={nX + 5} y={nY + 4} fill="#38bdf8" fontSize="10" fontFamily="monospace" fontWeight="bold">
                      A (μ)
                    </text>

                    {/* Central pivot circle */}
                    <circle cx={cx} cy={cy} r="4" fill="#ffffff" />

                    {/* Force couple arrows at loop edges */}
                    {Math.abs(sinTheta) > 0.05 && (
                      <g>
                        <line x1={x2} y1={cy} x2={x2} y2={cy - 25} stroke="#34d399" strokeWidth="2.5" />
                        <polygon points={`${x2},${cy - 25} ${x2 - 3},${cy - 19} ${x2 + 3},${cy - 19}`} fill="#34d399" />
                        <text x={x2 + 4} y={cy - 15} fill="#34d399" fontSize="8" fontFamily="monospace">F</text>

                        <line x1={x1} y1={cy} x2={x1} y2={cy + 25} stroke="#34d399" strokeWidth="2.5" />
                        <polygon points={`${x1},${cy + 25} ${x1 - 3},${cy + 19} ${x1 + 3},${cy + 19}`} fill="#34d399" />
                        <text x={x1 - 12} y={cy + 20} fill="#34d399" fontSize="8" fontFamily="monospace">F</text>
                      </g>
                    )}
                  </g>
                );
              })()}
            </svg>

            {/* Equilibrium Banner */}
            <div className="w-full mt-2 px-3 py-2 rounded-lg bg-slate-900 border border-white/5 flex items-center justify-between text-xs">
              <span className="text-slate-300">
                Torque Relation: <strong className="text-amber-400 font-mono">τ = NIAB sin(θ) = {(torque).toFixed(3)} N·m</strong>
              </span>
              <span className="text-[11px] font-mono text-cyan-400 font-bold">
                U = −μB cos(θ) = {potentialEnergy.toFixed(3)} J
              </span>
            </div>
          </div>

          {/* Live Mathematical Readouts */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Torque (τ)</span>
              <span className="text-xs sm:text-sm font-mono font-bold text-amber-400">
                {torque.toFixed(3)} N·m
              </span>
            </div>
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Potential Energy (U)</span>
              <span className="text-xs sm:text-sm font-mono font-bold text-sky-400">
                {potentialEnergy.toFixed(3)} J
              </span>
            </div>
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Dipole Moment (μ)</span>
              <span className="text-xs sm:text-sm font-mono font-bold text-emerald-400">
                {dipoleMoment.toFixed(3)} A·m²
              </span>
            </div>
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Max Torque (τ_max)</span>
              <span className="text-xs sm:text-sm font-mono font-bold text-purple-400">
                {(dipoleMoment * fieldB).toFixed(3)} N·m
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
