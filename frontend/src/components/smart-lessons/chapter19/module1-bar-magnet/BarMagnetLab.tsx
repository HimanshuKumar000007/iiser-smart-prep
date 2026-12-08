import React, { useState, useMemo } from 'react';
import { Compass, RotateCw, Activity, Sparkles, Sliders } from 'lucide-react';

export const BarMagnetLab: React.FC = () => {
  // Magnet dipole moment m (A*m^2)
  const [dipoleMoment, setDipoleMoment] = useState<number>(2.5);
  // Polar alignment: true = N on right (+x), false = N on left (-x)
  const [isNorthRight, setIsNorthRight] = useState<boolean>(true);
  // Probe coordinates in arbitrary display units (centered at origin (0,0), range -150 to +150)
  const [probePos, setProbePos] = useState<{ x: number; y: number }>({ x: 80, y: 50 });
  const [showFieldLines, setShowFieldLines] = useState<boolean>(true);

  // Constants for field calculation:
  // We model the magnet as two point poles located at (+d, 0) and (-d, 0)
  const halfLength = 35; // half pole separation in pixels
  const poleN = isNorthRight ? { x: halfLength, y: 0 } : { x: -halfLength, y: 0 };
  const poleS = isNorthRight ? { x: -halfLength, y: 0 } : { x: halfLength, y: 0 };

  // Calculate magnetic field at probe position (scaled for visual display)
  const { Bx, By, Bmag, angleDeg } = useMemo(() => {
    // Vector from N pole to probe
    const rxN = probePos.x - poleN.x;
    const ryN = probePos.y - poleN.y;
    const dN = Math.max(12, Math.hypot(rxN, ryN));

    // Vector from S pole to probe
    const rxS = probePos.x - poleS.x;
    const ryS = probePos.y - poleS.y;
    const dS = Math.max(12, Math.hypot(rxS, ryS));

    // Field from N (repulsive / outward)
    // Field from S (attractive / inward)
    // Scale constant
    const k = dipoleMoment * 1500;
    const BxN = (k * rxN) / Math.pow(dN, 3);
    const ByN = (k * ryN) / Math.pow(dN, 3);

    const BxS = (-k * rxS) / Math.pow(dS, 3);
    const ByS = (-k * ryS) / Math.pow(dS, 3);

    const totalBx = BxN + BxS;
    const totalBy = ByN + ByS;
    const mag = Math.hypot(totalBx, totalBy);
    const angle = (Math.atan2(totalBy, totalBx) * 180) / Math.PI;

    return {
      Bx: totalBx,
      By: totalBy,
      Bmag: mag,
      angleDeg: angle
    };
  }, [dipoleMoment, isNorthRight, probePos, poleN.x, poleN.y, poleS.x, poleS.y]);

  // Handle probe drag or click inside SVG canvas
  const handleSvgClick = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left - rect.width / 2;
    const clickY = e.clientY - rect.top - rect.height / 2;
    setProbePos({
      x: Math.max(-170, Math.min(170, Math.round(clickX))),
      y: Math.max(-110, Math.min(110, Math.round(clickY)))
    });
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-5 my-6 text-slate-200">
      {/* Title */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <Compass className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-bold text-white font-heading">
              Interactive 2D Bar Magnet & Vector Field Probe Lab
            </h3>
            <p className="text-xs text-slate-400">
              Manipulate dipole moment, invert polarity, and drag the test compass probe to map local magnetic flux density vectors.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsNorthRight((prev) => !prev)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-amber-300 border border-slate-700 transition cursor-pointer"
          >
            <RotateCw className="w-3.5 h-3.5" />
            <span>Invert Polarity</span>
          </button>
          <button
            onClick={() => setShowFieldLines((prev) => !prev)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
              showFieldLines
                ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                : 'bg-slate-800 text-slate-400 border-slate-700'
            }`}
          >
            {showFieldLines ? 'Hide Field Streamlines' : 'Show Field Streamlines'}
          </button>
        </div>
      </div>

      {/* Main Interactive Canvas & Diagnostics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* SVG Field Visualizer */}
        <div className="lg:col-span-2 bg-[#050816] rounded-xl border border-slate-800/80 p-3 relative overflow-hidden flex flex-col items-center justify-center select-none">
          <span className="absolute top-2 left-3 text-[10px] font-mono text-slate-400 uppercase tracking-wider z-10">
            Click anywhere to position Compass Probe
          </span>

          <svg
            viewBox="-190 -120 380 240"
            className="w-full h-64 sm:h-72 cursor-crosshair"
            onClick={handleSvgClick}
          >
            <defs>
              <linearGradient id="magnetGradN" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#ef4444" />
                <stop offset="100%" stopColor="#b91c1c" />
              </linearGradient>
              <linearGradient id="magnetGradS" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#1d4ed8" />
                <stop offset="100%" stopColor="#3b82f6" />
              </linearGradient>
              <marker
                id="fieldArrow"
                viewBox="0 0 10 10"
                refX="6"
                refY="5"
                markerWidth="4"
                markerHeight="4"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#f59e0b" fillOpacity="0.8" />
              </marker>
            </defs>

            {/* Grid overlay */}
            <g stroke="#ffffff" strokeOpacity="0.04" strokeWidth="1">
              {[-150, -100, -50, 0, 50, 100, 150].map((x) => (
                <line key={`x-${x}`} x1={x} y1={-120} x2={x} y2={120} />
              ))}
              {[-100, -50, 0, 50, 100].map((y) => (
                <line key={`y-${y}`} x1={-190} y1={y} x2={190} y2={y} />
              ))}
            </g>

            {/* Field Streamlines */}
            {showFieldLines && (
              <g stroke="#38bdf8" strokeWidth="1.2" fill="none" opacity={0.35}>
                {/* Loop 1: Small outer loops */}
                <path
                  d={
                    isNorthRight
                      ? 'M 35,-10 C 60,-50 -60,-50 -35,-10'
                      : 'M -35,-10 C -60,-50 60,-50 35,-10'
                  }
                />
                <path
                  d={
                    isNorthRight
                      ? 'M 35,10 C 60,50 -60,50 -35,10'
                      : 'M -35,10 C -60,50 60,50 35,10'
                  }
                />
                {/* Loop 2: Medium outer loops */}
                <path
                  d={
                    isNorthRight
                      ? 'M 35,-15 C 100,-85 -100,-85 -35,-15'
                      : 'M -35,-15 C -100,-85 100,-85 35,-15'
                  }
                />
                <path
                  d={
                    isNorthRight
                      ? 'M 35,15 C 100,85 -100,85 -35,15'
                      : 'M -35,15 C -100,85 100,85 35,15'
                  }
                />
                {/* Loop 3: Large outer loops */}
                <path
                  d={
                    isNorthRight
                      ? 'M 35,-15 C 160,-130 -160,-130 -35,-15'
                      : 'M -35,-15 C -160,-130 160,-130 35,-15'
                  }
                />
                <path
                  d={
                    isNorthRight
                      ? 'M 35,15 C 160,130 -160,130 -35,15'
                      : 'M -35,15 C -160,130 160,130 35,15'
                  }
                />
                {/* Axial lines */}
                <line
                  x1={isNorthRight ? 40 : -40}
                  y1={0}
                  x2={isNorthRight ? 180 : -180}
                  y2={0}
                  stroke="#38bdf8"
                  strokeDasharray="4 3"
                />
                <line
                  x1={isNorthRight ? -40 : 40}
                  y1={0}
                  x2={isNorthRight ? -180 : 180}
                  y2={0}
                  stroke="#38bdf8"
                  strokeDasharray="4 3"
                />
              </g>
            )}

            {/* Central Bar Magnet */}
            <g>
              {/* South Pole Half */}
              <rect
                x={isNorthRight ? -40 : 0}
                y={-14}
                width={40}
                height={28}
                rx={2}
                fill="url(#magnetGradS)"
                stroke="#60a5fa"
                strokeWidth="1.2"
              />
              <text
                x={isNorthRight ? -20 : 20}
                y={5}
                fill="#ffffff"
                fontSize="12"
                fontWeight="bold"
                fontFamily="sans-serif"
                textAnchor="middle"
              >
                S
              </text>

              {/* North Pole Half */}
              <rect
                x={isNorthRight ? 0 : -40}
                y={-14}
                width={40}
                height={28}
                rx={2}
                fill="url(#magnetGradN)"
                stroke="#f87171"
                strokeWidth="1.2"
              />
              <text
                x={isNorthRight ? 20 : -20}
                y={5}
                fill="#ffffff"
                fontSize="12"
                fontWeight="bold"
                fontFamily="sans-serif"
                textAnchor="middle"
              >
                N
              </text>

              {/* Vector dipole moment arrow (Inside magnet S -> N) */}
              <line
                x1={poleS.x}
                y1={0}
                x2={poleN.x}
                y2={0}
                stroke="#fbbf24"
                strokeWidth="2.5"
                markerEnd="url(#fieldArrow)"
              />
              <text
                x={0}
                y={-18}
                fill="#fbbf24"
                fontSize="9"
                fontWeight="bold"
                fontFamily="monospace"
                textAnchor="middle"
              >
                Dipole Moment \vec&#123;m&#125; (S &rarr; N)
              </text>
            </g>

            {/* Test Compass Probe */}
            <g transform={`translate(${probePos.x}, ${probePos.y})`}>
              {/* Circular Compass Frame */}
              <circle r={18} fill="#0f172a" stroke="#fbbf24" strokeWidth="1.8" />
              <circle r={2.5} fill="#ffffff" />

              {/* Compass Needle rotating with field vector */}
              <g transform={`rotate(${angleDeg})`}>
                {/* North Needle (Red point) */}
                <polygon points="0,-14 4,0 -4,0" fill="#ef4444" />
                {/* South Needle (Blue/White point) */}
                <polygon points="0,14 4,0 -4,0" fill="#38bdf8" />
              </g>

              {/* Local Vector Arrow */}
              <line
                x1={0}
                y1={0}
                x2={Math.cos((angleDeg * Math.PI) / 180) * 28}
                y2={Math.sin((angleDeg * Math.PI) / 180) * 28}
                stroke="#fbbf24"
                strokeWidth="2"
                markerEnd="url(#fieldArrow)"
              />
            </g>
          </svg>
        </div>

        {/* Real-time Diagnostics & Controls */}
        <div className="space-y-4 bg-slate-950/60 p-4 rounded-xl border border-slate-800 flex flex-col justify-between">
          <div className="space-y-3">
            <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider block">
              Real-Time Probe Telemetry
            </span>

            {/* Spatial Location */}
            <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800 text-xs space-y-1">
              <div className="flex justify-between text-slate-400">
                <span>Probe Coordinates:</span>
                <span className="font-mono text-white">
                  x = {probePos.x} mm, y = {probePos.y} mm
                </span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Distance from Center (r):</span>
                <span className="font-mono text-amber-300">
                  {Math.hypot(probePos.x, probePos.y).toFixed(1)} mm
                </span>
              </div>
            </div>

            {/* Magnetic Field Vector */}
            <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800 text-xs space-y-1">
              <div className="flex justify-between text-slate-400">
                <span>Field Magnitude |B|:</span>
                <span className="font-mono font-bold text-emerald-400">
                  {(Bmag * 0.12).toFixed(2)} mT
                </span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Vector Orientation (&theta;):</span>
                <span className="font-mono text-cyan-400">{angleDeg.toFixed(1)}&deg;</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Field Components:</span>
                <span className="font-mono text-slate-300">
                  B_x: {(Bx * 0.12).toFixed(2)}, B_y: {(By * 0.12).toFixed(2)}
                </span>
              </div>
            </div>

            {/* Slider: Dipole Moment */}
            <div className="space-y-1.5 pt-1">
              <div className="flex justify-between text-xs text-slate-300">
                <span className="flex items-center gap-1 font-medium">
                  <Sliders className="w-3.5 h-3.5 text-amber-400" />
                  Dipole Moment (m):
                </span>
                <span className="font-mono text-amber-400 font-bold">{dipoleMoment.toFixed(1)} A&middot;m&sup2;</span>
              </div>
              <input
                type="range"
                min="0.5"
                max="5.0"
                step="0.1"
                value={dipoleMoment}
                onChange={(e) => setDipoleMoment(parseFloat(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
              />
            </div>
          </div>

          <div className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/20 text-[11px] text-amber-200/90 leading-relaxed">
            <span className="font-bold text-amber-400">Physical Principle:</span> Notice that outside the bar magnet, the magnetic field vectors stream out from the North pole and curve smoothly back into the South pole. Inside the magnet body, the vector points continuously from South to North, preserving <span className="font-mono">&nabla;&middot;B = 0</span>.
          </div>
        </div>
      </div>
    </div>
  );
};
