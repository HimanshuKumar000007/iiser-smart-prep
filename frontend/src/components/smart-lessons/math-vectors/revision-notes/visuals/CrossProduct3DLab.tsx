import React, { useState } from 'react';
import { InlineMath } from '../../MathView';

export const CrossProduct3DLab: React.FC = () => {
  const [swapped, setSwapped] = useState<boolean>(false);
  const [ax, setAx] = useState<number>(3);
  const [ay, setAy] = useState<number>(0);
  const [az, setAz] = useState<number>(0);

  const [bx, setBx] = useState<number>(0);
  const [by, setBy] = useState<number>(4);
  const [bz, setBz] = useState<number>(0);

  // Vector 1 (u) and Vector 2 (v) depending on swap
  const u = swapped ? { x: bx, y: by, z: bz } : { x: ax, y: ay, z: az };
  const v = swapped ? { x: ax, y: ay, z: az } : { x: bx, y: by, z: bz };

  // Cross Product: w = u x v
  // cx = uy*vz - uz*vy
  // cy = uz*vx - ux*vz
  // cz = ux*vy - uy*vx
  const cx = u.y * v.z - u.z * v.y;
  const cy = u.z * v.x - u.x * v.z;
  const cz = u.x * v.y - u.y * v.x;

  const crossMag = Math.sqrt(cx * cx + cy * cy + cz * cz);
  const uMag = Math.sqrt(u.x * u.x + u.y * u.y + u.z * u.z);
  const vMag = Math.sqrt(v.x * v.x + v.y * v.y + v.z * v.z);

  // Isometric 3D Projection
  const ox = 150;
  const oy = 135;
  const scale = 18;

  const project3D = (x: number, y: number, z: number) => {
    const screenX = ox - x * scale * 0.866 + z * scale * 0.866;
    const screenY = oy + x * scale * 0.5 - y * scale + z * scale * 0.5;
    return { screenX, screenY };
  };

  const pO = project3D(0, 0, 0);
  const pU = project3D(u.x, u.y, u.z);
  const pV = project3D(v.x, v.y, v.z);
  const pUV = project3D(u.x + v.x, u.y + v.y, u.z + v.z);

  // Clamped projection for cross vector display
  const dispFactor = crossMag > 0 ? Math.min(1, 4.5 / crossMag) : 1;
  const pC = project3D(cx * dispFactor, cy * dispFactor, cz * dispFactor);

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#060916] border border-white/10 space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-pink-400 font-bold block">
            Vector (Cross) Product 3D
          </span>
          <h4 className="text-sm sm:text-base font-bold text-white">
            <InlineMath math="\vec{a} \times \vec{b} = |\vec{a}||\vec{b}|\sin\theta\,\hat{n}" />, Right-Hand Rule &amp; Anti-commutativity
          </h4>
        </div>
        <button
          onClick={() => setSwapped(!swapped)}
          className="px-3 py-1 rounded bg-pink-500/20 text-pink-300 border border-pink-500/30 font-mono text-xs hover:bg-pink-500/30 transition-all font-bold"
        >
          {swapped ? 'Swapped: b × a' : 'Standard: a × b'} (Click to Invert)
        </button>
      </div>

      {/* Preset Component Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs">
        <div className="bg-[#090D22] p-2.5 rounded-lg border border-white/10 space-y-1">
          <div className="flex justify-between text-white/80">
            <span>Vector a (Along X):</span>
            <span className="text-cyan-400 font-bold">{ax}î + {ay}ĵ</span>
          </div>
          <input
            type="range"
            min="1"
            max="5"
            value={ax}
            onChange={(e) => setAx(parseInt(e.target.value, 10))}
            className="w-full accent-cyan-400 bg-white/10 h-1.5 rounded cursor-pointer"
          />
        </div>

        <div className="bg-[#090D22] p-2.5 rounded-lg border border-white/10 space-y-1">
          <div className="flex justify-between text-white/80">
            <span>Vector b (Along Y):</span>
            <span className="text-emerald-400 font-bold">{bx}î + {by}ĵ</span>
          </div>
          <input
            type="range"
            min="1"
            max="5"
            value={by}
            onChange={(e) => setBy(parseInt(e.target.value, 10))}
            className="w-full accent-emerald-400 bg-white/10 h-1.5 rounded cursor-pointer"
          />
        </div>
      </div>

      {/* 3D Canvas & Determinant Readout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
        {/* Canvas */}
        <div className="md:col-span-7 bg-[#090D22] p-3 rounded-xl border border-white/10 flex flex-col items-center">
          <svg viewBox="0 0 320 250" className="w-full h-56 select-none">
            <defs>
              <marker id="cp-cyan" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#06B6D4" />
              </marker>
              <marker id="cp-emerald" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#10B981" />
              </marker>
              <marker id="cp-pink" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#EC4899" />
              </marker>
            </defs>

            {/* Parallelogram Plane spanned by u and v */}
            <polygon
              points={`${pO.screenX},${pO.screenY} ${pU.screenX},${pU.screenY} ${pUV.screenX},${pUV.screenY} ${pV.screenX},${pV.screenY}`}
              fill="rgba(245,158,11,0.08)"
              stroke="#F59E0B"
              strokeWidth="1.5"
              strokeDasharray="3,3"
            />

            {/* Vector u (First vector) */}
            <line
              x1={pO.screenX}
              y1={pO.screenY}
              x2={pU.screenX}
              y2={pU.screenY}
              stroke="#06B6D4"
              strokeWidth="3.5"
              markerEnd="url(#cp-cyan)"
            />
            <text x={pU.screenX - 10} y={pU.screenY + 15} fill="#06B6D4" fontSize="11" fontWeight="bold" fontFamily="monospace">
              {swapped ? 'b&#8407;' : 'a&#8407;'}
            </text>

            {/* Vector v (Second vector) */}
            <line
              x1={pO.screenX}
              y1={pO.screenY}
              x2={pV.screenX}
              y2={pV.screenY}
              stroke="#10B981"
              strokeWidth="3.5"
              markerEnd="url(#cp-emerald)"
            />
            <text x={pV.screenX + 8} y={pV.screenY - 4} fill="#10B981" fontSize="11" fontWeight="bold" fontFamily="monospace">
              {swapped ? 'a&#8407;' : 'b&#8407;'}
            </text>

            {/* Cross Product Vector (Normal vector perpendicular to the plane) */}
            {crossMag > 0 ? (
              <g>
                <line
                  x1={pO.screenX}
                  y1={pO.screenY}
                  x2={pC.screenX}
                  y2={pC.screenY}
                  stroke="#EC4899"
                  strokeWidth="4"
                  markerEnd="url(#cp-pink)"
                />
                <text x={pC.screenX + 8} y={pC.screenY - 6} fill="#EC4899" fontSize="12" fontWeight="bold" fontFamily="monospace">
                  {swapped ? 'b&#8407; &times; a&#8407;' : 'a&#8407; &times; b&#8407;'}
                </text>
              </g>
            ) : (
              <circle cx={pO.screenX} cy={pO.screenY} r="5" fill="#EC4899" />
            )}

            <circle cx={pO.screenX} cy={pO.screenY} r="4" fill="#FFFFFF" />
            <text x={pO.screenX - 15} y={pO.screenY + 15} fill="#94A3B8" fontSize="10" fontFamily="monospace">O</text>
          </svg>
          <div className="flex items-center gap-4 text-[10px] font-mono mt-1 text-white/60">
            <span className="text-cyan-400">● Vector 1</span>
            <span className="text-emerald-400">● Vector 2</span>
            <span className="text-pink-400">● Cross Product (Perpendicular)</span>
          </div>
        </div>

        {/* Determinant & Matrix Readout */}
        <div className="md:col-span-5 space-y-3">
          <div className="p-3.5 bg-[#090D22] rounded-xl border border-white/10 space-y-2 text-xs">
            <span className="text-[10px] font-mono uppercase tracking-wider text-pink-400 font-bold block">
              Determinant Matrix Expansion
            </span>

            <div className="p-2 bg-white/5 rounded border border-white/5 text-[11px] overflow-x-auto text-white">
              <InlineMath
                math={`\\vec{a} \\times \\vec{b} = \\begin{vmatrix} \\hat{i} & \\hat{j} & \\hat{k} \\\\ ${u.x} & ${u.y} & ${u.z} \\\\ ${v.x} & ${v.y} & ${v.z} \\end{vmatrix}`}
              />
            </div>

            <div className="p-2 bg-pink-950/20 rounded border border-pink-500/20 font-mono text-pink-300 text-xs">
              <InlineMath
                math={`\\vec{w} = (${cx})\\hat{i} + (${cy})\\hat{j} + (${cz})\\hat{k}`}
              />
            </div>

            <div className="space-y-1 pt-1 border-t border-white/5 font-mono text-[11px]">
              <div className="flex justify-between text-white/80">
                <span>Norm <InlineMath math="||\vec{a} \times \vec{b}||" /> (Area):</span>
                <span className="text-amber-400 font-bold">{crossMag.toFixed(2)} sq units</span>
              </div>
              <div className="flex justify-between text-white/80">
                <span>Orthogonality check <InlineMath math="\vec{w} \cdot \vec{u}" />:</span>
                <span className="text-emerald-400 font-bold">{cx * u.x + cy * u.y + cz * u.z} = 0</span>
              </div>
              <div className="flex justify-between text-white/80">
                <span>Orthogonality check <InlineMath math="\vec{w} \cdot \vec{v}" />:</span>
                <span className="text-emerald-400 font-bold">{cx * v.x + cy * v.y + cz * v.z} = 0</span>
              </div>
            </div>
          </div>

          <div className="p-2.5 bg-pink-950/20 rounded-xl border border-pink-800/40 text-xs text-pink-200/90 leading-relaxed">
            <span className="font-bold text-pink-300 font-mono block mb-0.5">Anti-Commutative Warning:</span>
            <InlineMath math="\vec{b} \times \vec{a} = -(\vec{a} \times \vec{b})" />.
            Clicking the swap button reverses the direction of the perpendicular vector by 180°!
            Never forget the minus sign on the second cofactor: <InlineMath math="-\\hat{j}(a_x b_z - a_z b_x)" />.
          </div>
        </div>
      </div>
    </div>
  );
};
