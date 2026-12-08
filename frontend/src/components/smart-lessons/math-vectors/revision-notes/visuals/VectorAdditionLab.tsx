import React, { useState } from 'react';
import { InlineMath } from '../../MathView';

export const VectorAdditionLab: React.FC = () => {
  const [magA, setMagA] = useState<number>(4);
  const [magB, setMagB] = useState<number>(3);
  const [thetaDeg, setThetaDeg] = useState<number>(60);
  const [mode, setMode] = useState<'triangle' | 'parallelogram' | 'subtraction'>('parallelogram');

  const thetaRad = (thetaDeg * Math.PI) / 180;
  const cosTheta = Math.cos(thetaRad);
  const sinTheta = Math.sin(thetaRad);

  // Resultant magnitude R = sqrt(A^2 + B^2 + 2AB cos(theta))
  const rSquared = magA * magA + magB * magB + 2 * magA * magB * cosTheta;
  const rMag = Math.sqrt(Math.max(0, rSquared));

  // Difference magnitude D = sqrt(A^2 + B^2 - 2AB cos(theta))
  const dSquared = magA * magA + magB * magB - 2 * magA * magB * cosTheta;
  const dMag = Math.sqrt(Math.max(0, dSquared));

  // Direction alpha of resultant: tan(alpha) = (B sin theta) / (A + B cos theta)
  const rx = magA + magB * cosTheta;
  const ry = magB * sinTheta;
  const alphaDeg = (Math.atan2(ry, rx) * 180) / Math.PI;

  // SVG scaling & coordinates
  const ox = 50;
  const oy = 150;
  const scale = 20;

  // Vector A ends at (ox + magA*scale, oy)
  const ax = ox + magA * scale;
  const ay = oy;

  // Vector B from origin:
  const bx = ox + magB * scale * cosTheta;
  const by = oy - magB * scale * sinTheta;

  // Resultant corner (ax + Bx, oy - By)
  const rxScreen = ox + rx * scale;
  const ryScreen = oy - ry * scale;

  // Vector -B from origin:
  const negBx = ox - magB * scale * cosTheta;
  const negBy = oy + magB * scale * sinTheta;

  // Difference corner
  const dxScreen = ox + (magA - magB * cosTheta) * scale;
  const dyScreen = oy - (-magB * sinTheta) * scale;

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#060916] border border-white/10 space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-cyan-400 font-bold block">
            Addition &amp; Subtraction
          </span>
          <h4 className="text-sm sm:text-base font-bold text-white">
            Triangle Law, Parallelogram Law &amp; Analytical Resultant
          </h4>
        </div>
        <div className="flex items-center gap-1 font-mono text-xs">
          <button
            onClick={() => setMode('parallelogram')}
            className={`px-2.5 py-1 rounded transition-all ${
              mode === 'parallelogram' ? 'bg-cyan-500 text-black font-bold' : 'bg-white/5 text-white/70 hover:bg-white/10'
            }`}
          >
            Parallelogram Law
          </button>
          <button
            onClick={() => setMode('triangle')}
            className={`px-2.5 py-1 rounded transition-all ${
              mode === 'triangle' ? 'bg-cyan-500 text-black font-bold' : 'bg-white/5 text-white/70 hover:bg-white/10'
            }`}
          >
            Triangle Law
          </button>
          <button
            onClick={() => setMode('subtraction')}
            className={`px-2.5 py-1 rounded transition-all ${
              mode === 'subtraction' ? 'bg-pink-500 text-black font-bold' : 'bg-white/5 text-white/70 hover:bg-white/10'
            }`}
          >
            Difference (A - B)
          </button>
        </div>
      </div>

      {/* Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs">
        <div className="bg-[#090D22] p-2.5 rounded-lg border border-white/10 space-y-1">
          <div className="flex justify-between text-white/80">
            <span>Magnitude |A|:</span>
            <span className="text-cyan-400 font-bold">{magA}</span>
          </div>
          <input
            type="range"
            min="1"
            max="7"
            value={magA}
            onChange={(e) => setMagA(parseInt(e.target.value, 10))}
            className="w-full accent-cyan-400 bg-white/10 h-1.5 rounded cursor-pointer"
          />
        </div>

        <div className="bg-[#090D22] p-2.5 rounded-lg border border-white/10 space-y-1">
          <div className="flex justify-between text-white/80">
            <span>Magnitude |B|:</span>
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

      {/* SVG Canvas & Live Analysis */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
        {/* Canvas */}
        <div className="md:col-span-7 bg-[#090D22] p-3 rounded-xl border border-white/10 flex flex-col items-center">
          <svg viewBox="0 0 320 220" className="w-full h-52 select-none">
            <defs>
              <marker id="va-cyan" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#06B6D4" />
              </marker>
              <marker id="va-emerald" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#10B981" />
              </marker>
              <marker id="va-amber" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#F59E0B" />
              </marker>
              <marker id="va-pink" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#EC4899" />
              </marker>
            </defs>

            {/* Baseline vector A (Cyan) */}
            <line x1={ox} y1={oy} x2={ax} y2={ay} stroke="#06B6D4" strokeWidth="3" markerEnd="url(#va-cyan)" />
            <text x={ox + (magA * scale) / 2} y={oy + 16} fill="#06B6D4" fontSize="11" fontWeight="bold" fontFamily="monospace">
              A&#8407; ({magA})
            </text>

            {/* Parallelogram Mode */}
            {mode === 'parallelogram' && (
              <g>
                {/* Vector B co-initial */}
                <line x1={ox} y1={oy} x2={bx} y2={by} stroke="#10B981" strokeWidth="3" markerEnd="url(#va-emerald)" />
                <text x={bx - 10} y={by - 8} fill="#10B981" fontSize="11" fontWeight="bold" fontFamily="monospace">
                  B&#8407; ({magB})
                </text>

                {/* Dashed completion lines */}
                <line x1={ax} y1={ay} x2={rxScreen} y2={ryScreen} stroke="#10B981" strokeWidth="1" strokeDasharray="3,3" opacity="0.5" />
                <line x1={bx} y1={by} x2={rxScreen} y2={ryScreen} stroke="#06B6D4" strokeWidth="1" strokeDasharray="3,3" opacity="0.5" />

                {/* Resultant R (Amber) */}
                <line x1={ox} y1={oy} x2={rxScreen} y2={ryScreen} stroke="#F59E0B" strokeWidth="3.5" markerEnd="url(#va-amber)" />
                <text x={rxScreen + 6} y={ryScreen - 6} fill="#F59E0B" fontSize="11" fontWeight="bold" fontFamily="monospace">
                  R&#8407; ({rMag.toFixed(2)})
                </text>
              </g>
            )}

            {/* Triangle Mode (Head to tail) */}
            {mode === 'triangle' && (
              <g>
                {/* Vector B placed at head of A */}
                <line x1={ax} y1={ay} x2={rxScreen} y2={ryScreen} stroke="#10B981" strokeWidth="3" markerEnd="url(#va-emerald)" />
                <text x={ax + (magB * scale * cosTheta) / 2 + 10} y={ay - (magB * scale * sinTheta) / 2} fill="#10B981" fontSize="11" fontWeight="bold" fontFamily="monospace">
                  B&#8407;
                </text>

                {/* Resultant closes triangle (tail of A to head of B) */}
                <line x1={ox} y1={oy} x2={rxScreen} y2={ryScreen} stroke="#F59E0B" strokeWidth="3.5" markerEnd="url(#va-amber)" />
                <text x={rxScreen + 6} y={ryScreen - 6} fill="#F59E0B" fontSize="11" fontWeight="bold" fontFamily="monospace">
                  R&#8407; = A&#8407; + B&#8407;
                </text>
              </g>
            )}

            {/* Subtraction Mode */}
            {mode === 'subtraction' && (
              <g>
                {/* Vector B and -B */}
                <line x1={ox} y1={oy} x2={bx} y2={by} stroke="#10B981" strokeWidth="1.5" strokeDasharray="3,3" opacity="0.4" />
                <line x1={ox} y1={oy} x2={negBx} y2={negBy} stroke="#EC4899" strokeWidth="2.5" markerEnd="url(#va-pink)" />
                <text x={negBx - 15} y={negBy + 15} fill="#EC4899" fontSize="10" fontWeight="bold" fontFamily="monospace">-B&#8407;</text>

                {/* Difference vector D = A - B */}
                <line x1={bx} y1={by} x2={ax} y2={ay} stroke="#EC4899" strokeWidth="3" markerEnd="url(#va-pink)" />
                <text x={(ax + bx) / 2 + 10} y={(ay + by) / 2 - 5} fill="#EC4899" fontSize="11" fontWeight="bold" fontFamily="monospace">
                  D&#8407; = A&#8407; - B&#8407; ({dMag.toFixed(2)})
                </text>
              </g>
            )}

            <circle cx={ox} cy={oy} r="4" fill="#FFFFFF" />
            <text x={ox - 15} y={oy + 14} fill="#94A3B8" fontSize="10" fontFamily="monospace">O</text>
          </svg>
          <div className="flex items-center gap-4 text-[10px] font-mono mt-1 text-white/60">
            <span className="text-cyan-400">● <InlineMath math="\vec{A}" /></span>
            <span className="text-emerald-400">● <InlineMath math="\vec{B}" /></span>
            <span className="text-amber-400">● <InlineMath math="\vec{R} = \vec{A} + \vec{B}" /></span>
            <span className="text-pink-400">● <InlineMath math="\vec{D} = \vec{A} - \vec{B}" /></span>
          </div>
        </div>

        {/* Analytical Readout */}
        <div className="md:col-span-5 space-y-3">
          <div className="p-3.5 bg-[#090D22] rounded-xl border border-white/10 space-y-2 text-xs">
            <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-400 font-bold block">
              Analytical Results
            </span>

            <div className="p-2 bg-white/5 rounded border border-white/5 space-y-1 font-mono text-[11px]">
              <div className="flex justify-between text-white/80">
                <span>Resultant Magnitude R:</span>
                <span className="text-amber-400 font-bold">{rMag.toFixed(3)}</span>
              </div>
              <div className="flex justify-between text-white/80">
                <span>Difference Magnitude D:</span>
                <span className="text-pink-400 font-bold">{dMag.toFixed(3)}</span>
              </div>
              <div className="flex justify-between text-white/80">
                <span>Resultant Angle &alpha; (with A):</span>
                <span className="text-cyan-300 font-bold">{alphaDeg.toFixed(1)}&deg;</span>
              </div>
            </div>

            {/* Parallelogram Identity Check */}
            <div className="pt-2 border-t border-white/10 space-y-1 text-[11px] font-mono">
              <span className="text-[10px] text-white/50 uppercase tracking-wider block">Parallelogram Law Check:</span>
              <div className="flex justify-between items-center text-white/80">
                <span><InlineMath math="R^2 + D^2" />:</span>
                <span className="text-emerald-400 font-bold">{(rSquared + dSquared).toFixed(1)}</span>
              </div>
              <div className="flex justify-between items-center text-white/80">
                <span><InlineMath math="2(A^2 + B^2)" />:</span>
                <span className="text-emerald-400 font-bold">{(2 * (magA * magA + magB * magB)).toFixed(1)}</span>
              </div>
            </div>

            {/* Triangle Inequality bounds */}
            <div className="pt-1 border-t border-white/10 text-[10px] font-mono text-white/60">
              Bounds: <InlineMath math={`|${magA}-${magB}| = ${Math.abs(magA - magB)} \\le R \\le ${magA + magB}`} />
            </div>
          </div>

          <div className="p-2.5 bg-cyan-950/20 rounded-xl border border-cyan-800/40 text-xs text-cyan-200/90 leading-relaxed">
            <span className="font-bold text-cyan-300 font-mono block mb-0.5">IISER Key Identity:</span>
            In any parallelogram: <InlineMath math="|\vec{a}+\vec{b}|^2 + |\vec{a}-\vec{b}|^2 = 2(|\vec{a}|^2 + |\vec{b}|^2)" />.
            If <InlineMath math="|\vec{a}+\vec{b}| = |\vec{a}-\vec{b}|" />, then <InlineMath math="\vec{a} \perp \vec{b}" /> (diagonals equal in a rectangle).
          </div>
        </div>
      </div>
    </div>
  );
};
