import React, { useState } from 'react';
import { InlineMath } from '../../MathView';

export const VectorProjectionLab: React.FC = () => {
  const [magA, setMagA] = useState<number>(5);
  const [magB, setMagB] = useState<number>(4);
  const [thetaDeg, setThetaDeg] = useState<number>(45);

  const thetaRad = (thetaDeg * Math.PI) / 180;
  const cosTheta = Math.cos(thetaRad);
  const sinTheta = Math.sin(thetaRad);

  // Scalar projection of a onto b: comp_b(a) = |a| cos(theta)
  const scalarProj = magA * cosTheta;

  // Length of vector projection
  const projLen = Math.abs(scalarProj);

  // Perpendicular component magnitude: |a_perp| = |a| sin(theta)
  const perpMag = magA * Math.abs(sinTheta);

  // SVG parameters
  const ox = 90;
  const oy = 145;
  const scale = 22;

  // Vector b lies along positive X-axis
  const bx = ox + magB * scale;
  const by = oy;

  // Vector a at angle theta
  const ax = ox + magA * scale * cosTheta;
  const ay = oy - magA * scale * sinTheta;

  // Projection point H along line of b
  const hx = ox + scalarProj * scale;
  const hy = oy;

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#060916] border border-white/10 space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-cyan-400 font-bold block">
            Orthogonal Projections &amp; Decomposition
          </span>
          <h4 className="text-sm sm:text-base font-bold text-white">
            Scalar Projection, Vector Projection &amp; Perpendicular Component (<InlineMath math="\vec{a} = \vec{a}_\parallel + \vec{a}_\perp" />)
          </h4>
        </div>
        <div className="flex items-center gap-1.5 font-mono text-xs">
          <button
            onClick={() => setThetaDeg(35)}
            className={`px-2.5 py-1 rounded transition-all ${
              thetaDeg === 35 ? 'bg-cyan-500 text-black font-bold' : 'bg-white/5 text-white/70 hover:bg-white/10'
            }`}
          >
            Acute (35°)
          </button>
          <button
            onClick={() => setThetaDeg(90)}
            className={`px-2.5 py-1 rounded transition-all ${
              thetaDeg === 90 ? 'bg-rose-500 text-black font-bold' : 'bg-white/5 text-white/70 hover:bg-white/10'
            }`}
          >
            Right (90°)
          </button>
          <button
            onClick={() => setThetaDeg(135)}
            className={`px-2.5 py-1 rounded transition-all ${
              thetaDeg === 135 ? 'bg-pink-500 text-black font-bold' : 'bg-white/5 text-white/70 hover:bg-white/10'
            }`}
          >
            Obtuse (135°)
          </button>
        </div>
      </div>

      {/* Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs">
        <div className="bg-[#090D22] p-2.5 rounded-lg border border-white/10 space-y-1">
          <div className="flex justify-between text-white/80">
            <span>Magnitude |a|:</span>
            <span className="text-cyan-400 font-bold">{magA}</span>
          </div>
          <input
            type="range"
            min="2"
            max="6"
            value={magA}
            onChange={(e) => setMagA(parseInt(e.target.value, 10))}
            className="w-full accent-cyan-400 bg-white/10 h-1.5 rounded cursor-pointer"
          />
        </div>

        <div className="bg-[#090D22] p-2.5 rounded-lg border border-white/10 space-y-1">
          <div className="flex justify-between text-white/80">
            <span>Magnitude |b| (Direction Base):</span>
            <span className="text-emerald-400 font-bold">{magB}</span>
          </div>
          <input
            type="range"
            min="2"
            max="6"
            value={magB}
            onChange={(e) => setMagB(parseInt(e.target.value, 10))}
            className="w-full accent-emerald-400 bg-white/10 h-1.5 rounded cursor-pointer"
          />
        </div>

        <div className="bg-[#090D22] p-2.5 rounded-lg border border-white/10 space-y-1">
          <div className="flex justify-between text-white/80">
            <span>Angle &theta;:</span>
            <span className="text-amber-400 font-bold">{thetaDeg}&deg;</span>
          </div>
          <input
            type="range"
            min="0"
            max="180"
            step="5"
            value={thetaDeg}
            onChange={(e) => setThetaDeg(parseInt(e.target.value, 10))}
            className="w-full accent-amber-400 bg-white/10 h-1.5 rounded cursor-pointer"
          />
        </div>
      </div>

      {/* SVG Canvas & Analysis */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
        {/* Canvas */}
        <div className="md:col-span-7 bg-[#090D22] p-3 rounded-xl border border-white/10 flex flex-col items-center">
          <svg viewBox="0 0 320 220" className="w-full h-52 select-none">
            <defs>
              <marker id="pj-cyan" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#06B6D4" />
              </marker>
              <marker id="pj-emerald" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#10B981" />
              </marker>
              <marker id="pj-amber" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#F59E0B" />
              </marker>
              <marker id="pj-pink" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#EC4899" />
              </marker>
            </defs>

            {/* Extended Line of Vector B */}
            <line x1="20" y1={oy} x2="300" y2={oy} stroke="rgba(255,255,255,0.15)" strokeDasharray="3,3" />

            {/* Vector B (Emerald along X) */}
            <line x1={ox} y1={oy} x2={bx} y2={by} stroke="#10B981" strokeWidth="3" markerEnd="url(#pj-emerald)" />
            <text x={bx + 6} y={by + 4} fill="#10B981" fontSize="11" fontWeight="bold" fontFamily="monospace">
              b&#8407; ({magB})
            </text>

            {/* Vector A (Cyan) */}
            <line x1={ox} y1={oy} x2={ax} y2={ay} stroke="#06B6D4" strokeWidth="3.5" markerEnd="url(#pj-cyan)" />
            <text x={ax + (cosTheta >= 0 ? 6 : -25)} y={ay - 6} fill="#06B6D4" fontSize="11" fontWeight="bold" fontFamily="monospace">
              a&#8407; ({magA})
            </text>

            {/* Perpendicular Drop (Pink dashed) from head of A to line of B */}
            <line x1={ax} y1={ay} x2={hx} y2={hy} stroke="#EC4899" strokeWidth="2" strokeDasharray="3,3" />
            <text x={hx + 5} y={(ay + hy) / 2} fill="#EC4899" fontSize="10" fontFamily="monospace">
              a&#8407;<sub>&perp;</sub> ({perpMag.toFixed(2)})
            </text>

            {/* Right-angle indicator at H */}
            {Math.abs(scalarProj) > 0.3 && (
              <rect
                x={scalarProj > 0 ? hx - 10 : hx}
                y={hy - 10}
                width="10"
                height="10"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="1"
                opacity="0.6"
              />
            )}

            {/* Vector Projection (Amber solid arrow along b) */}
            {projLen > 0.1 && (
              <line
                x1={ox}
                y1={oy}
                x2={hx}
                y2={hy}
                stroke="#F59E0B"
                strokeWidth="4"
                markerEnd="url(#pj-amber)"
              />
            )}

            {/* Label for vector projection */}
            <text
              x={ox + (scalarProj * scale) / 2 - 20}
              y={oy + 22}
              fill="#F59E0B"
              fontSize="10"
              fontWeight="bold"
              fontFamily="monospace"
            >
              proj<sub>b</sub>(a&#8407;) = {scalarProj.toFixed(2)}
            </text>

            <circle cx={ox} cy={oy} r="4" fill="#FFFFFF" />
            <text x={ox - 14} y={oy + 14} fill="#94A3B8" fontSize="10" fontFamily="monospace">O</text>

            <circle cx={hx} cy={hy} r="3" fill="#F59E0B" />
            <text x={hx - 4} y={hy - 6} fill="#F59E0B" fontSize="10" fontFamily="monospace">H</text>
          </svg>
          <div className="flex items-center gap-4 text-[10px] font-mono mt-1 text-white/60">
            <span className="text-cyan-400">● <InlineMath math="\vec{a}" /></span>
            <span className="text-emerald-400">● Direction <InlineMath math="\vec{b}" /></span>
            <span className="text-amber-400">● <InlineMath math="\vec{a}_\parallel" /></span>
            <span className="text-pink-400">--- <InlineMath math="\vec{a}_\perp" /></span>
          </div>
        </div>

        {/* Analytical Readout */}
        <div className="md:col-span-5 space-y-3">
          <div className="p-3.5 bg-[#090D22] rounded-xl border border-white/10 space-y-2 text-xs">
            <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-400 font-bold block">
              Projection Formulas &amp; Decomposition
            </span>

            <div className="p-2 bg-white/5 rounded border border-white/5 space-y-1 font-mono text-[11px]">
              <div className="flex justify-between text-white/80">
                <span>Scalar Projection:</span>
                <span className="text-amber-400 font-bold">
                  {scalarProj.toFixed(3)} ({scalarProj >= 0 ? 'Positive' : 'Negative'})
                </span>
              </div>
              <div className="text-white/60 text-[10px]">
                <InlineMath math="\text{comp}_{\vec{b}}(\vec{a}) = \frac{\vec{a}\cdot\vec{b}}{|\vec{b}|} = |\vec{a}|\cos\theta" />
              </div>
              <div className="flex justify-between text-white/80 pt-1 border-t border-white/5">
                <span>Vector Projection:</span>
                <span className="text-amber-300 font-bold">
                  <InlineMath math={`(${scalarProj.toFixed(2)})\\hat{b}`} />
                </span>
              </div>
              <div className="text-white/60 text-[10px]">
                <InlineMath math="\text{proj}_{\vec{b}}(\vec{a}) = \left(\frac{\vec{a}\cdot\vec{b}}{|\vec{b}|^2}\right)\vec{b}" />
              </div>
            </div>

            {/* Decomposition Check */}
            <div className="pt-2 border-t border-white/10 space-y-1 text-[11px] font-mono">
              <span className="text-[10px] text-white/50 uppercase tracking-wider block">Pythagorean Check:</span>
              <div className="flex justify-between text-white/80">
                <span><InlineMath math="|\vec{a}_\parallel|^2 + |\vec{a}_\perp|^2" />:</span>
                <span className="text-emerald-400 font-bold">
                  {(scalarProj * scalarProj + perpMag * perpMag).toFixed(2)} = {(magA * magA).toFixed(2)} (|a|²)
                </span>
              </div>
            </div>
          </div>

          <div className="p-2.5 bg-cyan-950/20 rounded-xl border border-cyan-800/40 text-xs text-cyan-200/90 leading-relaxed">
            <span className="font-bold text-cyan-300 font-mono block mb-0.5">IISER Critical Denominator Rule:</span>
            Scalar projection divides by <InlineMath math="|\vec{b}|" />: <InlineMath math="\frac{\vec{a}\cdot\vec{b}}{|\vec{b}|}" />.
            Vector projection divides by <InlineMath math="|\vec{b}|^2" />: <InlineMath math="\frac{\vec{a}\cdot\vec{b}}{|\vec{b}|^2}\vec{b}" />!
            Also, scalar projection CAN be negative when <InlineMath math="\theta > 90^\circ" />, but projection length is <InlineMath math="|\text{comp}|" />.
          </div>
        </div>
      </div>
    </div>
  );
};
