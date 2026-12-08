import { useState } from 'react';
import { Compass, RotateCcw, ArrowRightLeft, Eye, ShieldCheck, Box } from 'lucide-react';
import { InlineMath } from '../../MathView';

export function CrossProductStudio() {
  const [ax, setAx] = useState(1);
  const [ay, setAy] = useState(2);
  const [az, setAz] = useState(3);

  const [bx, setBx] = useState(4);
  const [by, setBy] = useState(-1);
  const [bz, setBz] = useState(2);

  const [isSwapped, setIsSwapped] = useState(false);
  const [showMesh, setShowMesh] = useState<'parallelogram' | 'triangle' | 'none'>('parallelogram');
  const [pitch, setPitch] = useState(25);
  const [yaw, setYaw] = useState(45);

  // Active vectors based on swap state
  const v1 = isSwapped ? { x: bx, y: by, z: bz, name: 'b', color: '#22D3EE' } : { x: ax, y: ay, z: az, name: 'a', color: '#FBBF24' };
  const v2 = isSwapped ? { x: ax, y: ay, z: az, name: 'a', color: '#FBBF24' } : { x: bx, y: by, z: bz, name: 'b', color: '#22D3EE' };

  // Cross product components: v1 x v2
  // i(v1.y*v2.z - v1.z*v2.y) - j(v1.x*v2.z - v1.z*v2.x) + k(v1.x*v2.y - v1.y*v2.x)
  const cx = v1.y * v2.z - v1.z * v2.y;
  const cy = -(v1.x * v2.z - v1.z * v2.x);
  const cz = v1.x * v2.y - v1.y * v2.x;

  const crossMag = Math.sqrt(cx * cx + cy * cy + cz * cz);
  const unitNx = crossMag > 0 ? (cx / crossMag).toFixed(3) : '0';
  const unitNy = crossMag > 0 ? (cy / crossMag).toFixed(3) : '0';
  const unitNz = crossMag > 0 ? (cz / crossMag).toFixed(3) : '0';

  // Area calculations
  const parallelogramArea = crossMag;
  const triangleArea = crossMag / 2;

  // 3D Isometric / Perspective Projection
  const radP = (pitch * Math.PI) / 180;
  const radY = (yaw * Math.PI) / 180;
  const cosP = Math.cos(radP);
  const sinP = Math.sin(radP);
  const cosY = Math.cos(radY);
  const sinY = Math.sin(radY);

  const project3D = (x: number, y: number, z: number, scale = 14) => {
    // Rotate Yaw around Z/Y
    const x1 = x * cosY - y * sinY;
    const y1 = x * sinY + y * cosY;
    const z1 = z;

    // Rotate Pitch around X
    const y2 = y1 * cosP - z1 * sinP;
    const z2 = y1 * sinP + z1 * cosP;

    // Center at (150, 130)
    return {
      sx: 150 + x1 * scale,
      sy: 130 - z2 * scale, // SVG y is inverted
    };
  };

  const origin = project3D(0, 0, 0);
  const pA = project3D(v1.x, v1.y, v1.z);
  const pB = project3D(v2.x, v2.y, v2.z);
  const pSum = project3D(v1.x + v2.x, v1.y + v2.y, v1.z + v2.z);

  // Scaled down normal vector for visual fit (scale = 0.5)
  const normScaleFactor = crossMag > 0 ? Math.min(4.5, crossMag * 0.35) / crossMag : 0;
  const pNorm = project3D(cx * normScaleFactor, cy * normScaleFactor, cz * normScaleFactor);

  const resetAll = () => {
    setAx(1);
    setAy(2);
    setAz(3);
    setBx(4);
    setBy(-1);
    setBz(2);
    setIsSwapped(false);
    setShowMesh('parallelogram');
    setPitch(25);
    setYaw(45);
  };

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-white/10 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-3">
        <div className="flex items-center gap-2">
          <span className="p-2 rounded-xl bg-cyan-500/10 text-cyan-300">
            <Compass className="w-5 h-5" />
          </span>
          <div>
            <h4 className="font-heading font-semibold text-white text-base">
              Laboratory 10: Vector Cross Product &amp; 3D Normal Studio
            </h4>
            <p className="text-xs text-white/50">
              Interactive 3D determinant expansion, Right-Hand Rule normal orientation, anticommutativity, and area geometry.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsSwapped(!isSwapped)}
            className="px-3 py-1.5 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-mono font-bold flex items-center gap-1.5 transition-colors"
          >
            <ArrowRightLeft className="w-3.5 h-3.5" />
            <span>Swap Vectors ({isSwapped ? 'b × a' : 'a × b'})</span>
          </button>
          <button
            onClick={resetAll}
            className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/60 hover:text-white transition-colors"
            title="Reset to Benchmark values"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Controls Column */}
        <div className="lg:col-span-5 space-y-4">
          {/* Inputs for Vector A */}
          <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-2">
            <span className="text-xs font-mono text-amber-300 font-bold block">
              Vector A: <InlineMath math="\vec a = a_x\hat i + a_y\hat j + a_z\hat k" />
            </span>
            <div className="grid grid-cols-3 gap-2">
              {[
                { label: 'X', val: ax, set: setAx },
                { label: 'Y', val: ay, set: setAy },
                { label: 'Z', val: az, set: setAz },
              ].map(({ label, val, set }) => (
                <div key={label} className="space-y-1">
                  <span className="text-[10px] text-white/40 font-mono block">a_{label.toLowerCase()}</span>
                  <input
                    type="number"
                    value={val}
                    onChange={(e) => set(Number(e.target.value))}
                    className="w-full px-2 py-1 bg-black/40 border border-white/10 rounded text-center text-xs text-amber-300 font-mono"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Inputs for Vector B */}
          <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-2">
            <span className="text-xs font-mono text-cyan-300 font-bold block">
              Vector B: <InlineMath math="\vec b = b_x\hat i + b_y\hat j + b_z\hat k" />
            </span>
            <div className="grid grid-cols-3 gap-2">
              {[
                { label: 'X', val: bx, set: setBx },
                { label: 'Y', val: by, set: setBy },
                { label: 'Z', val: bz, set: setBz },
              ].map(({ label, val, set }) => (
                <div key={label} className="space-y-1">
                  <span className="text-[10px] text-white/40 font-mono block">b_{label.toLowerCase()}</span>
                  <input
                    type="number"
                    value={val}
                    onChange={(e) => set(Number(e.target.value))}
                    className="w-full px-2 py-1 bg-black/40 border border-white/10 rounded text-center text-xs text-cyan-300 font-mono"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* 3D Camera Controls */}
          <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-2.5">
            <span className="text-[10px] font-mono uppercase tracking-wider text-white/50 block">
              3D Orbit Camera (Pitch &amp; Yaw)
            </span>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="space-y-1">
                <div className="flex justify-between text-white/60">
                  <span>Pitch</span>
                  <span className="font-mono text-amber-300">{pitch}°</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="90"
                  value={pitch}
                  onChange={(e) => setPitch(Number(e.target.value))}
                  className="w-full accent-amber-400"
                />
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-white/60">
                  <span>Yaw</span>
                  <span className="font-mono text-cyan-300">{yaw}°</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="360"
                  value={yaw}
                  onChange={(e) => setYaw(Number(e.target.value))}
                  className="w-full accent-cyan-400"
                />
              </div>
            </div>
          </div>

          {/* Area Mode Selector */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowMesh('parallelogram')}
              className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-mono border transition-colors ${
                showMesh === 'parallelogram'
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 font-bold'
                  : 'bg-white/5 text-white/60 border-white/10 hover:text-white'
              }`}
            >
              Parallelogram Mesh
            </button>
            <button
              onClick={() => setShowMesh('triangle')}
              className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-mono border transition-colors ${
                showMesh === 'triangle'
                  ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40 font-bold'
                  : 'bg-white/5 text-white/60 border-white/10 hover:text-white'
              }`}
            >
              Triangle Mesh
            </button>
          </div>
        </div>

        {/* Visual 3D View Column */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative rounded-xl bg-black/40 border border-white/5 p-4 flex flex-col items-center justify-center min-h-[300px]">
            <svg viewBox="0 0 300 260" className="w-full max-w-[340px] h-auto overflow-visible">
              <defs>
                <marker id="arrowV1" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                  <path d="M0,0 L0,6 L6,3 z" fill={v1.color} />
                </marker>
                <marker id="arrowV2" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                  <path d="M0,0 L0,6 L6,3 z" fill={v2.color} />
                </marker>
                <marker id="arrowNorm" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
                  <path d="M0,0 L0,7 L7,3.5 z" fill="#EC4899" />
                </marker>
              </defs>

              {/* Coordinate Axes */}
              {(() => {
                const pXAxis = project3D(4, 0, 0);
                const pYAxis = project3D(0, 4, 0);
                const pZAxis = project3D(0, 0, 4);
                return (
                  <>
                    <line x1={origin.sx} y1={origin.sy} x2={pXAxis.sx} y2={pXAxis.sy} stroke="rgba(255,255,255,0.15)" strokeDasharray="3,3" />
                    <line x1={origin.sx} y1={origin.sy} x2={pYAxis.sx} y2={pYAxis.sy} stroke="rgba(255,255,255,0.15)" strokeDasharray="3,3" />
                    <line x1={origin.sx} y1={origin.sy} x2={pZAxis.sx} y2={pZAxis.sy} stroke="rgba(255,255,255,0.15)" strokeDasharray="3,3" />
                    <text x={pXAxis.sx + 4} y={pXAxis.sy} fill="rgba(255,255,255,0.3)" fontSize="9" fontFamily="monospace">X</text>
                    <text x={pYAxis.sx + 4} y={pYAxis.sy} fill="rgba(255,255,255,0.3)" fontSize="9" fontFamily="monospace">Y</text>
                    <text x={pZAxis.sx} y={pZAxis.sy - 4} fill="rgba(255,255,255,0.3)" fontSize="9" fontFamily="monospace">Z</text>
                  </>
                );
              })()}

              {/* Shaded Area Geometry */}
              {showMesh === 'parallelogram' && (
                <polygon
                  points={`${origin.sx},${origin.sy} ${pA.sx},${pA.sy} ${pSum.sx},${pSum.sy} ${pB.sx},${pB.sy}`}
                  fill="rgba(251, 191, 36, 0.15)"
                  stroke="rgba(251, 191, 36, 0.4)"
                  strokeWidth="1.5"
                  strokeDasharray="4,4"
                />
              )}

              {showMesh === 'triangle' && (
                <polygon
                  points={`${origin.sx},${origin.sy} ${pA.sx},${pA.sy} ${pB.sx},${pB.sy}`}
                  fill="rgba(34, 211, 238, 0.18)"
                  stroke="rgba(34, 211, 238, 0.5)"
                  strokeWidth="1.5"
                />
              )}

              {/* Vector 1 */}
              <line
                x1={origin.sx}
                y1={origin.sy}
                x2={pA.sx}
                y2={pA.sy}
                stroke={v1.color}
                strokeWidth="3"
                markerEnd="url(#arrowV1)"
              />

              {/* Vector 2 */}
              <line
                x1={origin.sx}
                y1={origin.sy}
                x2={pB.sx}
                y2={pB.sy}
                stroke={v2.color}
                strokeWidth="3"
                markerEnd="url(#arrowV2)"
              />

              {/* Normal Cross Product Vector (Pink/Magenta) */}
              <line
                x1={origin.sx}
                y1={origin.sy}
                x2={pNorm.sx}
                y2={pNorm.sy}
                stroke="#EC4899"
                strokeWidth="3.5"
                markerEnd="url(#arrowNorm)"
              />

              {/* Vector Labels */}
              <text x={pA.sx + 6} y={pA.sy - 4} fill={v1.color} fontSize="11" fontFamily="monospace" fontWeight="bold">
                {v1.name}
              </text>
              <text x={pB.sx + 6} y={pB.sy - 4} fill={v2.color} fontSize="11" fontFamily="monospace" fontWeight="bold">
                {v2.name}
              </text>
              <text x={pNorm.sx + 6} y={pNorm.sy - 6} fill="#EC4899" fontSize="12" fontFamily="monospace" fontWeight="bold">
                {isSwapped ? 'b × a' : 'a × b'} (Normal)
              </text>

              {/* Origin dot */}
              <circle cx={origin.sx} cy={origin.sy} r="3" fill="#FFFFFF" />
            </svg>

            {/* Anticommutativity Notice */}
            <div className="w-full mt-3 p-2.5 rounded-lg bg-pink-950/20 border border-pink-500/20 flex items-center justify-between text-xs font-mono text-pink-200">
              <span>Right-Hand Rule Orientation:</span>
              <span className="font-bold">
                {isSwapped ? 'Pointing Inverted (Anticommutative -c)' : 'Pointing Upward (+c)'}
              </span>
            </div>
          </div>

          {/* Determinant Step Breakdown */}
          <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-2">
            <span className="text-[10px] uppercase font-mono tracking-wider text-white/50 block">
              Determinant Expansion Breakdown
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs font-mono">
              <div className="p-2 rounded bg-black/40 border border-white/5 text-amber-200">
                <span className="text-white/40 block text-[10px]">i-component</span>
                ({v1.y})({v2.z}) - ({v1.z})({v2.y}) = <strong className="text-white">{cx}î</strong>
              </div>
              <div className="p-2 rounded bg-black/40 border border-white/5 text-cyan-200">
                <span className="text-white/40 block text-[10px]">j-component (-j)</span>
                -(({v1.x})({v2.z}) - ({v1.z})({v2.x})) = <strong className="text-white">{cy}ĵ</strong>
              </div>
              <div className="p-2 rounded bg-black/40 border border-white/5 text-emerald-200">
                <span className="text-white/40 block text-[10px]">k-component</span>
                ({v1.x})({v2.y}) - ({v1.y})({v2.x}) = <strong className="text-white">{cz}k̂</strong>
              </div>
            </div>
          </div>

          {/* Mathematical Quantities Result Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
            <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 space-y-1">
              <span className="text-[10px] text-amber-400 font-bold block uppercase">
                Cross Product Vector
              </span>
              <span className="font-bold text-white text-xs sm:text-sm">
                {cx}î {cy >= 0 ? `+ ${cy}` : `- ${Math.abs(cy)}`}ĵ {cz >= 0 ? `+ ${cz}` : `- ${Math.abs(cz)}`}k̂
              </span>
              <span className="text-[10px] text-white/50 block">|a × b| = {crossMag.toFixed(3)}</span>
            </div>

            <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/20 space-y-1">
              <span className="text-[10px] text-cyan-400 font-bold block uppercase">
                Unit Normal Vector n̂
              </span>
              <span className="font-bold text-white text-[11px] break-all">
                ({unitNx})î + ({unitNy})ĵ + ({unitNz})k̂
              </span>
              <span className="text-[10px] text-white/50 block">Perpendicular to both vectors</span>
            </div>

            <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 space-y-1">
              <span className="text-[10px] text-emerald-400 font-bold block uppercase">
                Geometric Areas
              </span>
              <span className="font-bold text-white text-xs block">
                Parallelogram: {parallelogramArea.toFixed(3)}
              </span>
              <span className="font-bold text-emerald-300 text-xs block">
                Triangle: {triangleArea.toFixed(3)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
