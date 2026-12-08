import React, { useState } from 'react';
import { InlineMath } from '../../MathView';

export const VectorAreaExplorer: React.FC = () => {
  const [shape, setShape] = useState<'parallelogram' | 'triangle' | 'diagonals'>('parallelogram');
  const [sideA, setSideA] = useState<number>(5);
  const [sideB, setSideB] = useState<number>(4);
  const [thetaDeg, setThetaDeg] = useState<number>(50);

  const thetaRad = (thetaDeg * Math.PI) / 180;
  const sinTheta = Math.sin(thetaRad);
  const cosTheta = Math.cos(thetaRad);

  // Parallelogram Area = A * B * sin(theta) = |a x b|
  const pArea = sideA * sideB * sinTheta;
  // Triangle Area = 1/2 * A * B * sin(theta)
  const tArea = 0.5 * pArea;

  // Height = B * sin(theta)
  const height = sideB * sinTheta;

  // Lagrange check: |a x b|^2 + (a . b)^2 = |a|^2 |b|^2
  const dotProd = sideA * sideB * cosTheta;
  const lagrangeLHS = pArea * pArea + dotProd * dotProd;
  const lagrangeRHS = (sideA * sideA) * (sideB * sideB);

  // SVG Coordinates: Origin at (40, 160), scale 18 px/unit
  const ox = 40;
  const oy = 160;
  const scale = 20;

  const ax = ox + sideA * scale;
  const ay = oy;

  const bx = ox + sideB * scale * cosTheta;
  const by = oy - sideB * scale * sinTheta;

  const cx = ax + sideB * scale * cosTheta;
  const cy = ay - sideB * scale * sinTheta;

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#060916] border border-white/10 space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 font-bold block">
            Geometric Area Applications
          </span>
          <h4 className="text-sm sm:text-base font-bold text-white">
            Parallelogram Area (<InlineMath math="|\vec{a}\times\vec{b}|" />), Triangle Area &amp; Lagrange Identity
          </h4>
        </div>
        <div className="flex items-center gap-1 font-mono text-xs">
          <button
            onClick={() => setShape('parallelogram')}
            className={`px-2.5 py-1 rounded transition-all ${
              shape === 'parallelogram' ? 'bg-amber-500 text-black font-bold' : 'bg-white/5 text-white/70 hover:bg-white/10'
            }`}
          >
            Parallelogram
          </button>
          <button
            onClick={() => setShape('triangle')}
            className={`px-2.5 py-1 rounded transition-all ${
              shape === 'triangle' ? 'bg-amber-500 text-black font-bold' : 'bg-white/5 text-white/70 hover:bg-white/10'
            }`}
          >
            Triangle (½ |a×b|)
          </button>
          <button
            onClick={() => setShape('diagonals')}
            className={`px-2.5 py-1 rounded transition-all ${
              shape === 'diagonals' ? 'bg-amber-500 text-black font-bold' : 'bg-white/5 text-white/70 hover:bg-white/10'
            }`}
          >
            Diagonals (½ |d₁×d₂|)
          </button>
        </div>
      </div>

      {/* Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs">
        <div className="bg-[#090D22] p-2.5 rounded-lg border border-white/10 space-y-1">
          <div className="flex justify-between text-white/80">
            <span>Side |a| (Base):</span>
            <span className="text-cyan-400 font-bold">{sideA}</span>
          </div>
          <input
            type="range"
            min="2"
            max="7"
            value={sideA}
            onChange={(e) => setSideA(parseInt(e.target.value, 10))}
            className="w-full accent-cyan-400 bg-white/10 h-1.5 rounded cursor-pointer"
          />
        </div>

        <div className="bg-[#090D22] p-2.5 rounded-lg border border-white/10 space-y-1">
          <div className="flex justify-between text-white/80">
            <span>Side |b| (Slant):</span>
            <span className="text-emerald-400 font-bold">{sideB}</span>
          </div>
          <input
            type="range"
            min="2"
            max="6"
            value={sideB}
            onChange={(e) => setSideB(parseInt(e.target.value, 10))}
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
            min="5"
            max="175"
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
              <marker id="ar-cyan" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#06B6D4" />
              </marker>
              <marker id="ar-emerald" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#10B981" />
              </marker>
            </defs>

            {/* Parallelogram Mode */}
            {shape === 'parallelogram' && (
              <g>
                <polygon
                  points={`${ox},${oy} ${ax},${ay} ${cx},${cy} ${bx},${by}`}
                  fill="rgba(245,158,11,0.12)"
                  stroke="#F59E0B"
                  strokeWidth="2"
                />
                <text x={(ox + cx) / 2 - 20} y={(oy + cy) / 2} fill="#F59E0B" fontSize="12" fontWeight="bold" fontFamily="monospace">
                  Area = {pArea.toFixed(2)}
                </text>
              </g>
            )}

            {/* Triangle Mode */}
            {shape === 'triangle' && (
              <g>
                <polygon
                  points={`${ox},${oy} ${ax},${ay} ${bx},${by}`}
                  fill="rgba(6,182,212,0.15)"
                  stroke="#06B6D4"
                  strokeWidth="2"
                />
                <line x1={ax} y1={ay} x2={bx} y2={by} stroke="#FFFFFF" strokeWidth="1.5" strokeDasharray="3,3" />
                <text x={(ox + ax + bx) / 3 - 25} y={(oy + ay + by) / 3} fill="#06B6D4" fontSize="12" fontWeight="bold" fontFamily="monospace">
                  Area = {tArea.toFixed(2)}
                </text>
              </g>
            )}

            {/* Diagonals Mode */}
            {shape === 'diagonals' && (
              <g>
                <polygon
                  points={`${ox},${oy} ${ax},${ay} ${cx},${cy} ${bx},${by}`}
                  fill="rgba(255,255,255,0.03)"
                  stroke="rgba(255,255,255,0.2)"
                  strokeWidth="1.2"
                />
                <line x1={ox} y1={oy} x2={cx} y2={cy} stroke="#F59E0B" strokeWidth="2.5" />
                <line x1={bx} y1={by} x2={ax} y2={ay} stroke="#EC4899" strokeWidth="2.5" />
                <text x={cx - 15} y={cy - 5} fill="#F59E0B" fontSize="10" fontFamily="monospace">d₁ = a&#8407; + b&#8407;</text>
                <text x={ax + 5} y={ay - 5} fill="#EC4899" fontSize="10" fontFamily="monospace">d₂ = a&#8407; - b&#8407;</text>
              </g>
            )}

            {/* Side vectors */}
            <line x1={ox} y1={oy} x2={ax} y2={ay} stroke="#06B6D4" strokeWidth="3" markerEnd="url(#ar-cyan)" />
            <text x={ox + (sideA * scale) / 2} y={oy + 16} fill="#06B6D4" fontSize="11" fontWeight="bold" fontFamily="monospace">
              a&#8407; (base = {sideA})
            </text>

            <line x1={ox} y1={oy} x2={bx} y2={by} stroke="#10B981" strokeWidth="3" markerEnd="url(#ar-emerald)" />
            <text x={bx - 8} y={by - 8} fill="#10B981" fontSize="11" fontWeight="bold" fontFamily="monospace">
              b&#8407; ({sideB})
            </text>

            {/* Altitude / Height drop (dashed line) */}
            <line x1={bx} y1={by} x2={bx} y2={oy} stroke="#EC4899" strokeWidth="1.5" strokeDasharray="3,3" />
            <text x={bx + 4} y={(by + oy) / 2} fill="#EC4899" fontSize="10" fontFamily="monospace">
              h = {height.toFixed(2)}
            </text>

            <circle cx={ox} cy={oy} r="4" fill="#FFFFFF" />
            <text x={ox - 14} y={oy + 14} fill="#94A3B8" fontSize="10" fontFamily="monospace">O</text>
          </svg>
          <div className="flex items-center gap-4 text-[10px] font-mono mt-1 text-white/60">
            <span className="text-cyan-400">● Base <InlineMath math="\vec{a}" /></span>
            <span className="text-emerald-400">● Slant <InlineMath math="\vec{b}" /></span>
            <span className="text-pink-400">--- Altitude <InlineMath math="h = b\sin\theta" /></span>
          </div>
        </div>

        {/* Analytical Readout */}
        <div className="md:col-span-5 space-y-3">
          <div className="p-3.5 bg-[#090D22] rounded-xl border border-white/10 space-y-2 text-xs">
            <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold block">
              Calculated Area Values
            </span>

            <div className="p-2 bg-white/5 rounded border border-white/5 space-y-1 font-mono text-[11px]">
              <div className="flex justify-between text-white/80">
                <span>Parallelogram Area <InlineMath math="|\vec{a}\times\vec{b}|" />:</span>
                <span className="text-amber-400 font-bold">{pArea.toFixed(3)} sq units</span>
              </div>
              <div className="flex justify-between text-white/80">
                <span>Triangle Area <InlineMath math="\frac{1}{2}|\vec{a}\times\vec{b}|" />:</span>
                <span className="text-cyan-400 font-bold">{tArea.toFixed(3)} sq units</span>
              </div>
              <div className="flex justify-between text-white/80">
                <span>Perpendicular Altitude <InlineMath math="h" />:</span>
                <span className="text-pink-400 font-bold">{height.toFixed(3)} units</span>
              </div>
            </div>

            {/* Lagrange Identity Verification */}
            <div className="pt-2 border-t border-white/10 space-y-1 text-[11px] font-mono">
              <span className="text-[10px] text-white/50 uppercase tracking-wider block">Lagrange's Identity Verification:</span>
              <div className="p-1.5 bg-black/40 rounded border border-white/5 text-[10px] space-y-0.5">
                <div className="text-white/70">
                  <InlineMath math="|\vec{a}\times\vec{b}|^2 + (\vec{a}\cdot\vec{b})^2 = |\vec{a}|^2|\vec{b}|^2" />
                </div>
                <div className="text-emerald-400 font-bold">
                  {lagrangeLHS.toFixed(1)} = {lagrangeRHS.toFixed(1)} (Exact Match)
                </div>
              </div>
            </div>
          </div>

          <div className="p-2.5 bg-amber-950/20 rounded-xl border border-amber-800/40 text-xs text-amber-200/90 leading-relaxed">
            <span className="font-bold text-amber-300 font-mono block mb-0.5">IISER Exam Trap:</span>
            For a triangle with vertices <InlineMath math="A, B, C" />, <InlineMath math="\text{Area} = \frac{1}{2}|\vec{AB} \times \vec{AC}|" />.
            Both vectors MUST emanate from the common vertex!
            For diagonals of a parallelogram: <InlineMath math="\text{Area} = \frac{1}{2}|\vec{d}_1 \times \vec{d}_2|" /> (requires the <InlineMath math="\frac{1}{2}" /> factor, unlike side vectors!).
          </div>
        </div>
      </div>
    </div>
  );
};
