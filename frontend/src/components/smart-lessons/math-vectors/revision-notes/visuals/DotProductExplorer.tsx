import React, { useState } from 'react';
import { InlineMath } from '../../MathView';

export const DotProductExplorer: React.FC = () => {
  const [magA, setMagA] = useState<number>(4);
  const [magB, setMagB] = useState<number>(3);
  const [thetaDeg, setThetaDeg] = useState<number>(60);

  const thetaRad = (thetaDeg * Math.PI) / 180;
  const cosTheta = Math.cos(thetaRad);

  // Dot product = |a||b| cos(theta)
  const dotProd = magA * magB * cosTheta;

  // Scalar projection of A onto B
  const projAonB = magA * cosTheta;

  // Visual coordinates
  const ox = 70;
  const oy = 150;
  const scale = 22;

  // Vector B lies on the positive horizontal axis
  const bx = ox + magB * scale;
  const by = oy;

  // Vector A at angle thetaDeg
  const ax = ox + magA * scale * cosTheta;
  const ay = oy - magA * scale * Math.sin(thetaRad);

  // Projection drop onto B's axis
  const projX = ox + projAonB * scale;

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#060916] border border-white/10 space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-cyan-400 font-bold block">
            Scalar (Dot) Product
          </span>
          <h4 className="text-sm sm:text-base font-bold text-white">
            <InlineMath math="\vec{a} \cdot \vec{b} = |\vec{a}||\vec{b}|\cos\theta" />, Orthogonality &amp; Projection Interpretation
          </h4>
        </div>
        <span
          className={`text-xs font-mono font-bold px-2.5 py-1 rounded ${
            Math.abs(dotProd) < 0.01
              ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
              : dotProd > 0
              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
              : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
          }`}
        >
          {Math.abs(dotProd) < 0.01
            ? 'Orthogonal (θ = 90°)'
            : dotProd > 0
            ? 'Acute Angle (a · b > 0)'
            : 'Obtuse Angle (a · b < 0)'}
        </span>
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
            min="1"
            max="6"
            value={magA}
            onChange={(e) => setMagA(parseInt(e.target.value, 10))}
            className="w-full accent-cyan-400 bg-white/10 h-1.5 rounded cursor-pointer"
          />
        </div>

        <div className="bg-[#090D22] p-2.5 rounded-lg border border-white/10 space-y-1">
          <div className="flex justify-between text-white/80">
            <span>Magnitude |b|:</span>
            <span className="text-emerald-400 font-bold">{magB}</span>
          </div>
          <input
            type="range"
            min="1"
            max="6"
            value={magB}
            onChange={(e) => setMagB(parseInt(e.target.value, 10))}
            className="w-full accent-emerald-400 bg-white/10 h-1.5 rounded cursor-pointer"
          />
        </div>

        <div className="bg-[#090D22] p-2.5 rounded-lg border border-white/10 space-y-1">
          <div className="flex justify-between text-white/80">
            <span>Included Angle &theta;:</span>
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

      {/* SVG Canvas & Readout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
        {/* Canvas */}
        <div className="md:col-span-7 bg-[#090D22] p-3 rounded-xl border border-white/10 flex flex-col items-center">
          <svg viewBox="0 0 320 220" className="w-full h-52 select-none">
            <defs>
              <marker id="dp-cyan" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#06B6D4" />
              </marker>
              <marker id="dp-emerald" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#10B981" />
              </marker>
            </defs>

            {/* Extended line along B */}
            <line x1="20" y1={oy} x2="300" y2={oy} stroke="rgba(255,255,255,0.15)" strokeDasharray="3,3" />

            {/* Vector B (Emerald along X) */}
            <line x1={ox} y1={oy} x2={bx} y2={by} stroke="#10B981" strokeWidth="3.5" markerEnd="url(#dp-emerald)" />
            <text x={bx + 6} y={by + 4} fill="#10B981" fontSize="11" fontWeight="bold" fontFamily="monospace">
              b&#8407; ({magB})
            </text>

            {/* Vector A (Cyan at theta) */}
            <line x1={ox} y1={oy} x2={ax} y2={ay} stroke="#06B6D4" strokeWidth="3.5" markerEnd="url(#dp-cyan)" />
            <text x={ax + 4} y={ay - 6} fill="#06B6D4" fontSize="11" fontWeight="bold" fontFamily="monospace">
              a&#8407; ({magA})
            </text>

            {/* Projection Drop (Dashed amber line) */}
            <line x1={ax} y1={ay} x2={projX} y2={oy} stroke="#F59E0B" strokeWidth="1.5" strokeDasharray="3,3" />
            <circle cx={projX} cy={oy} r="3" fill="#F59E0B" />

            {/* Projection Shadow on line of B */}
            <line
              x1={ox}
              y1={oy}
              x2={projX}
              y2={oy}
              stroke="#F59E0B"
              strokeWidth="3"
              strokeDasharray={projAonB < 0 ? '4,2' : undefined}
            />

            {/* Angle Arc */}
            <path
              d={`M ${ox + 25} ${oy} A 25 25 0 0 0 ${ox + 25 * cosTheta} ${oy - 25 * Math.sin(thetaRad)}`}
              fill="none"
              stroke="#F59E0B"
              strokeWidth="1.5"
            />
            <text x={ox + 30} y={oy - 8} fill="#F59E0B" fontSize="10" fontFamily="monospace">
              {thetaDeg}&deg;
            </text>

            <circle cx={ox} cy={oy} r="4" fill="#FFFFFF" />
            <text x={ox - 15} y={oy + 14} fill="#94A3B8" fontSize="10" fontFamily="monospace">O</text>
          </svg>
          <div className="flex items-center gap-4 text-[10px] font-mono mt-1 text-white/60">
            <span className="text-cyan-400">● Vector <InlineMath math="\vec{a}" /></span>
            <span className="text-emerald-400">● Vector <InlineMath math="\vec{b}" /></span>
            <span className="text-amber-400">--- Projection <InlineMath math="|\vec{a}|\cos\theta" /></span>
          </div>
        </div>

        {/* Math Breakdown */}
        <div className="md:col-span-5 space-y-3">
          <div className="p-3.5 bg-[#090D22] rounded-xl border border-white/10 space-y-2 text-xs">
            <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-400 font-bold block">
              Dot Product Calculation
            </span>

            <div className="p-2 bg-white/5 rounded border border-white/5 space-y-1 font-mono text-[11px]">
              <div className="flex justify-between text-white/80">
                <span>Formula:</span>
                <span className="text-white/60"><InlineMath math="|\vec{a}| |\vec{b}| \cos\theta" /></span>
              </div>
              <div className="flex justify-between text-white/80">
                <span>Value Substitution:</span>
                <span className="text-white/90">
                  {magA} &times; {magB} &times; {cosTheta.toFixed(3)}
                </span>
              </div>
              <div className="flex justify-between text-white pt-1 border-t border-white/5 text-sm">
                <span className="font-bold">Scalar Result:</span>
                <span className="font-bold text-amber-400 font-mono">{dotProd.toFixed(3)}</span>
              </div>
            </div>

            <div className="pt-2 border-t border-white/10 space-y-1 text-[11px] font-mono">
              <span className="text-[10px] text-white/50 uppercase tracking-wider block">Geometric Interpretations:</span>
              <div className="flex justify-between text-white/80">
                <span>Scalar Projection (comp_b a):</span>
                <span className="text-cyan-400 font-bold">{projAonB.toFixed(3)}</span>
              </div>
              <div className="flex justify-between text-white/80">
                <span>Product Representation:</span>
                <span className="text-white/70 font-mono text-[10px]">
                  |b| &times; (comp_b a) = {magB} &times; {projAonB.toFixed(2)} = {dotProd.toFixed(2)}
                </span>
              </div>
            </div>
          </div>

          <div className="p-2.5 bg-cyan-950/20 rounded-xl border border-cyan-800/40 text-xs text-cyan-200/90 leading-relaxed">
            <span className="font-bold text-cyan-300 font-mono block mb-0.5">IISER Orthogonality Test:</span>
            For two non-zero vectors <InlineMath math="\vec{a}, \vec{b}" />, <InlineMath math="\vec{a} \perp \vec{b} \iff \vec{a}\cdot\vec{b} = 0 \iff a_x b_x + a_y b_y + a_z b_z = 0" />.
            Unlike multiplication in arithmetic, <InlineMath math="\vec{a}\cdot\vec{b}=0" /> does NOT require either vector to be zero!
          </div>
        </div>
      </div>
    </div>
  );
};
