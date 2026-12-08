import React, { useState } from 'react';
import { InlineMath } from '../../MathView';

export const VectorComponents3DLab: React.FC = () => {
  const [mode, setMode] = useState<'position' | 'displacement'>('position');

  // Point P (or B)
  const [x, setX] = useState<number>(3);
  const [y, setY] = useState<number>(4);
  const [z, setZ] = useState<number>(2);

  // Point A (for displacement vector AB = B - A)
  const [x1, setX1] = useState<number>(1);
  const [y1, setY1] = useState<number>(1);
  const [z1, setZ1] = useState<number>(0);

  // Effective vector components
  const vx = mode === 'position' ? x : x - x1;
  const vy = mode === 'position' ? y : y - y1;
  const vz = mode === 'position' ? z : z - z1;

  const mag = Math.sqrt(vx * vx + vy * vy + vz * vz);

  // 3D Isometric projection constants
  // Origin on SVG canvas
  const ox = 150;
  const oy = 155;
  const scale = 22;

  // Isometric transform:
  // X axis: down-left at 30 deg: cos(30)=0.866, sin(30)=0.5
  // Y axis: vertical up (-Y in SVG)
  // Z axis: down-right at 30 deg: cos(30)=0.866, sin(30)=0.5
  const project3D = (px: number, py: number, pz: number) => {
    // x goes down-left: dx = -px * scale * 0.866, dy = +px * scale * 0.5
    // y goes straight up: dy = -py * scale
    // z goes down-right: dx = +pz * scale * 0.866, dy = +pz * scale * 0.5
    const screenX = ox - px * scale * 0.866 + pz * scale * 0.866;
    const screenY = oy + px * scale * 0.5 - py * scale + pz * scale * 0.5;
    return { screenX, screenY };
  };

  const pOrigin = project3D(0, 0, 0);
  const pVec = project3D(vx, vy, vz);

  // Corners of the bounding box (cuboid)
  const pX = project3D(vx, 0, 0);
  const pY = project3D(0, vy, 0);
  const pZ = project3D(0, 0, vz);
  const pXY = project3D(vx, vy, 0);
  const pXZ = project3D(vx, 0, vz);
  const pYZ = project3D(0, vy, vz);

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#060916] border border-white/10 space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-cyan-400 font-bold block">
            3D Resolution &amp; Coordinates
          </span>
          <h4 className="text-sm sm:text-base font-bold text-white">
            Position Vector <InlineMath math="\vec{OP}" />, Displacement <InlineMath math="\vec{AB}" /> &amp; Projection Cuboid
          </h4>
        </div>
        <div className="flex items-center gap-1.5 font-mono text-xs">
          <button
            onClick={() => setMode('position')}
            className={`px-3 py-1 rounded transition-all ${
              mode === 'position'
                ? 'bg-cyan-500 text-black font-bold'
                : 'bg-white/5 text-white/70 hover:bg-white/10'
            }`}
          >
            Position Vector OP
          </button>
          <button
            onClick={() => setMode('displacement')}
            className={`px-3 py-1 rounded transition-all ${
              mode === 'displacement'
                ? 'bg-cyan-500 text-black font-bold'
                : 'bg-white/5 text-white/70 hover:bg-white/10'
            }`}
          >
            Displacement AB
          </button>
        </div>
      </div>

      {/* Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs">
        <div className="bg-[#090D22] p-2.5 rounded-lg border border-white/10 space-y-1">
          <div className="flex justify-between text-white/80">
            <span>{mode === 'position' ? 'x-coordinate' : 'x₂ (Point B)'}:</span>
            <span className="text-cyan-400 font-bold">{x}</span>
          </div>
          <input
            type="range"
            min="-4"
            max="4"
            value={x}
            onChange={(e) => setX(parseInt(e.target.value, 10))}
            className="w-full accent-cyan-400 bg-white/10 h-1.5 rounded cursor-pointer"
          />
        </div>

        <div className="bg-[#090D22] p-2.5 rounded-lg border border-white/10 space-y-1">
          <div className="flex justify-between text-white/80">
            <span>{mode === 'position' ? 'y-coordinate' : 'y₂ (Point B)'}:</span>
            <span className="text-pink-400 font-bold">{y}</span>
          </div>
          <input
            type="range"
            min="-1"
            max="5"
            value={y}
            onChange={(e) => setY(parseInt(e.target.value, 10))}
            className="w-full accent-pink-400 bg-white/10 h-1.5 rounded cursor-pointer"
          />
        </div>

        <div className="bg-[#090D22] p-2.5 rounded-lg border border-white/10 space-y-1">
          <div className="flex justify-between text-white/80">
            <span>{mode === 'position' ? 'z-coordinate' : 'z₂ (Point B)'}:</span>
            <span className="text-emerald-400 font-bold">{z}</span>
          </div>
          <input
            type="range"
            min="-4"
            max="4"
            value={z}
            onChange={(e) => setZ(parseInt(e.target.value, 10))}
            className="w-full accent-emerald-400 bg-white/10 h-1.5 rounded cursor-pointer"
          />
        </div>
      </div>

      {/* 3D Canvas & Mathematical Readout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
        {/* Canvas */}
        <div className="md:col-span-7 bg-[#090D22] p-3 rounded-xl border border-white/10 flex flex-col items-center">
          <svg viewBox="0 0 320 280" className="w-full h-60 select-none">
            <defs>
              <marker id="arr-main-3d" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#06B6D4" />
              </marker>
              <marker id="arr-axis" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#64748B" />
              </marker>
            </defs>

            {/* 3D Coordinate Axes */}
            {/* -X / +X axis (down-left) */}
            <line
              x1={pOrigin.screenX + 4 * scale * 0.866}
              y1={pOrigin.screenY - 4 * scale * 0.5}
              x2={pOrigin.screenX - 5 * scale * 0.866}
              y2={pOrigin.screenY + 5 * scale * 0.5}
              stroke="#475569"
              strokeWidth="1.2"
              markerEnd="url(#arr-axis)"
            />
            <text x={pOrigin.screenX - 5.3 * scale * 0.866} y={pOrigin.screenY + 5.2 * scale * 0.5} fill="#94A3B8" fontSize="10" fontFamily="monospace">
              +X (i&#770;)
            </text>

            {/* +Y axis (straight up) */}
            <line
              x1={pOrigin.screenX}
              y1={pOrigin.screenY + 30}
              x2={pOrigin.screenX}
              y2={pOrigin.screenY - 5.5 * scale}
              stroke="#475569"
              strokeWidth="1.2"
              markerEnd="url(#arr-axis)"
            />
            <text x={pOrigin.screenX + 8} y={pOrigin.screenY - 5.5 * scale} fill="#94A3B8" fontSize="10" fontFamily="monospace">
              +Y (j&#770;)
            </text>

            {/* +Z axis (down-right) */}
            <line
              x1={pOrigin.screenX - 4 * scale * 0.866}
              y1={pOrigin.screenY - 4 * scale * 0.5}
              x2={pOrigin.screenX + 5 * scale * 0.866}
              y2={pOrigin.screenY + 5 * scale * 0.5}
              stroke="#475569"
              strokeWidth="1.2"
              markerEnd="url(#arr-axis)"
            />
            <text x={pOrigin.screenX + 5.2 * scale * 0.866} y={pOrigin.screenY + 5.2 * scale * 0.5} fill="#94A3B8" fontSize="10" fontFamily="monospace">
              +Z (k&#770;)
            </text>

            {/* Projection Cuboid Bounding Box */}
            <g stroke="#38BDF8" strokeWidth="1" strokeDasharray="3,3" opacity="0.45" fill="none">
              {/* Bottom (XZ plane) */}
              <line x1={pX.screenX} y1={pX.screenY} x2={pXZ.screenX} y2={pXZ.screenY} />
              <line x1={pZ.screenX} y1={pZ.screenY} x2={pXZ.screenX} y2={pXZ.screenY} />
              {/* Vertical risers */}
              <line x1={pX.screenX} y1={pX.screenY} x2={pXY.screenX} y2={pXY.screenY} />
              <line x1={pZ.screenX} y1={pZ.screenY} x2={pYZ.screenX} y2={pYZ.screenY} />
              <line x1={pXZ.screenX} y1={pXZ.screenY} x2={pVec.screenX} y2={pVec.screenY} stroke="#F59E0B" strokeWidth="1.2" />
              {/* Top edges */}
              <line x1={pY.screenX} y1={pY.screenY} x2={pXY.screenX} y2={pXY.screenY} />
              <line x1={pY.screenX} y1={pY.screenY} x2={pYZ.screenX} y2={pYZ.screenY} />
              <line x1={pXY.screenX} y1={pXY.screenY} x2={pVec.screenX} y2={pVec.screenY} />
              <line x1={pYZ.screenX} y1={pYZ.screenY} x2={pVec.screenX} y2={pVec.screenY} />
            </g>

            {/* Coordinate Plane Shadow (XZ ground) */}
            <polygon
              points={`${pOrigin.screenX},${pOrigin.screenY} ${pX.screenX},${pX.screenY} ${pXZ.screenX},${pXZ.screenY} ${pZ.screenX},${pZ.screenY}`}
              fill="rgba(56,189,248,0.06)"
            />

            {/* Main Vector OP (Cyan arrow) */}
            <line
              x1={pOrigin.screenX}
              y1={pOrigin.screenY}
              x2={pVec.screenX}
              y2={pVec.screenY}
              stroke="#06B6D4"
              strokeWidth="3.5"
              markerEnd="url(#arr-main-3d)"
            />

            {/* Points */}
            <circle cx={pOrigin.screenX} cy={pOrigin.screenY} r="3" fill="#FFFFFF" />
            <text x={pOrigin.screenX - 14} y={pOrigin.screenY + 14} fill="#94A3B8" fontSize="10" fontFamily="monospace">O</text>

            <circle cx={pVec.screenX} cy={pVec.screenY} r="4" fill="#06B6D4" />
            <text x={pVec.screenX + 8} y={pVec.screenY - 6} fill="#38BDF8" fontSize="11" fontWeight="bold" fontFamily="monospace">
              P({vx},{vy},{vz})
            </text>
          </svg>
          <div className="flex items-center gap-4 text-[10px] font-mono mt-1 text-white/60">
            <span className="text-cyan-400">● Vector <InlineMath math="\vec{r}" /></span>
            <span className="text-amber-400">--- Vertical Riser (y)</span>
            <span className="text-sky-400">▢ Coordinate Cuboid</span>
          </div>
        </div>

        {/* Analytical Readout */}
        <div className="md:col-span-5 space-y-3">
          <div className="p-3.5 bg-[#090D22] rounded-xl border border-white/10 space-y-2 text-xs">
            <span className="text-[10px] font-mono uppercase tracking-wider text-white/50 block">
              Cartesian Component Resolution
            </span>

            <div className="p-2 bg-white/5 rounded border border-white/5 text-cyan-300 font-mono text-xs overflow-x-auto">
              <InlineMath math={`\\vec{r} = (${vx})\\hat{i} + (${vy})\\hat{j} + (${vz})\\hat{k}`} />
            </div>

            <div className="space-y-1 pt-1 border-t border-white/5 text-[11px] font-mono">
              <div className="flex justify-between text-white/70">
                <span>Scalar x-component:</span>
                <span className="text-cyan-400 font-bold">{vx}</span>
              </div>
              <div className="flex justify-between text-white/70">
                <span>Scalar y-component:</span>
                <span className="text-pink-400 font-bold">{vy}</span>
              </div>
              <div className="flex justify-between text-white/70">
                <span>Scalar z-component:</span>
                <span className="text-emerald-400 font-bold">{vz}</span>
              </div>
            </div>

            <div className="flex justify-between items-center pt-2 border-t border-white/5">
              <span className="text-white/70 font-mono text-xs">Norm <InlineMath math="||\vec{r}|| = \sqrt{x^2+y^2+z^2}" />:</span>
              <span className="font-mono font-bold text-amber-400 text-sm">
                {`√${vx * vx + vy * vy + vz * vz} ≈ ${mag.toFixed(3)}`}
              </span>
            </div>
          </div>

          <div className="p-3 bg-cyan-950/20 rounded-xl border border-cyan-800/40 text-xs text-cyan-200/90 leading-relaxed">
            <span className="font-bold text-cyan-300 font-mono block mb-0.5">IISER Displacement Note:</span>
            For two points <InlineMath math="A(x_1, y_1, z_1)" /> and <InlineMath math="B(x_2, y_2, z_2)" />, the displacement vector is{' '}
            <InlineMath math="\vec{AB} = \vec{b} - \vec{a} = (x_2-x_1)\hat{i} + (y_2-y_1)\hat{j} + (z_2-z_1)\hat{k}" />.
            Displacement is an invariant free vector under coordinate translation, while position vectors depend strictly on the chosen origin.
          </div>
        </div>
      </div>
    </div>
  );
};
