import React, { useState } from 'react';
import { InlineMath } from '../../MathView';

export const ScalarMultiplicationExplorer: React.FC = () => {
  const [lambda, setLambda] = useState<number>(1.5);
  const [baseX, setBaseX] = useState<number>(3);
  const [baseY, setBaseY] = useState<number>(2);

  const baseMag = Math.sqrt(baseX * baseX + baseY * baseY);
  const scaledX = lambda * baseX;
  const scaledY = lambda * baseY;
  const scaledMag = Math.abs(lambda) * baseMag;

  const isZero = lambda === 0 || baseMag === 0;

  // Origin & scaling for SVG
  const ox = 150;
  const oy = 110;
  const scale = 22;

  const bx = ox + baseX * scale;
  const by = oy - baseY * scale;

  const sx = ox + scaledX * scale;
  const sy = oy - scaledY * scale;

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#060916] border border-white/10 space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 font-bold block">
            Multiplication by a Scalar
          </span>
          <h4 className="text-sm sm:text-base font-bold text-white">
            Scalar Multiplier <InlineMath math="\vec{b} = \lambda \vec{a}" />, Collinearity &amp; Magnitude Scaling
          </h4>
        </div>
        <div className="flex items-center gap-2 font-mono text-xs">
          <span className="text-white/60">Scalar Value:</span>
          <span
            className={`font-bold px-2 py-0.5 rounded ${
              lambda > 0
                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                : lambda < 0
                ? 'bg-pink-500/20 text-pink-400 border border-pink-500/30'
                : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
            }`}
          >
            &lambda; = {lambda.toFixed(1)}
          </span>
        </div>
      </div>

      {/* Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs">
        <div className="bg-[#090D22] p-2.5 rounded-lg border border-white/10 space-y-1">
          <div className="flex justify-between text-white/80">
            <span>Scalar Multiplier &lambda;:</span>
            <span className="text-emerald-400 font-bold">{lambda.toFixed(1)}</span>
          </div>
          <input
            type="range"
            min="-3.0"
            max="3.0"
            step="0.5"
            value={lambda}
            onChange={(e) => setLambda(parseFloat(e.target.value))}
            className="w-full accent-emerald-400 bg-white/10 h-1.5 rounded cursor-pointer"
          />
        </div>

        <div className="bg-[#090D22] p-2.5 rounded-lg border border-white/10 space-y-1">
          <div className="flex justify-between text-white/80">
            <span>Base Vector a_x:</span>
            <span className="text-cyan-400 font-bold">{baseX}</span>
          </div>
          <input
            type="range"
            min="1"
            max="4"
            value={baseX}
            onChange={(e) => setBaseX(parseInt(e.target.value, 10))}
            className="w-full accent-cyan-400 bg-white/10 h-1.5 rounded cursor-pointer"
          />
        </div>

        <div className="bg-[#090D22] p-2.5 rounded-lg border border-white/10 space-y-1">
          <div className="flex justify-between text-white/80">
            <span>Base Vector a_y:</span>
            <span className="text-cyan-400 font-bold">{baseY}</span>
          </div>
          <input
            type="range"
            min="-3"
            max="3"
            value={baseY}
            onChange={(e) => setBaseY(parseInt(e.target.value, 10))}
            className="w-full accent-cyan-400 bg-white/10 h-1.5 rounded cursor-pointer"
          />
        </div>
      </div>

      {/* SVG Canvas & Analysis */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
        {/* Canvas */}
        <div className="md:col-span-7 bg-[#090D22] p-3 rounded-xl border border-white/10 flex flex-col items-center">
          <svg viewBox="0 0 320 220" className="w-full h-52 select-none">
            <defs>
              <marker id="sm-cyan" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#06B6D4" />
              </marker>
              <marker id="sm-emerald" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#10B981" />
              </marker>
              <marker id="sm-pink" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#EC4899" />
              </marker>
            </defs>

            {/* Grid line of action (dashed infinite line) */}
            <line
              x1={ox - baseX * scale * 3.5}
              y1={oy + baseY * scale * 3.5}
              x2={ox + baseX * scale * 3.5}
              y2={oy - baseY * scale * 3.5}
              stroke="rgba(255,255,255,0.12)"
              strokeDasharray="4,4"
              strokeWidth="1.2"
            />

            {/* Axes */}
            <line x1="20" y1={oy} x2="300" y2={oy} stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
            <line x1={ox} y1="20" x2={ox} y2="200" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />

            {/* Base Vector a (offset slightly for side-by-side clarity if overlapping) */}
            <line x1={ox} y1={oy} x2={bx} y2={by} stroke="#06B6D4" strokeWidth="4" markerEnd="url(#sm-cyan)" />
            <text x={bx + 6} y={by - 6} fill="#06B6D4" fontSize="11" fontWeight="bold" fontFamily="monospace">
              a&#8407;
            </text>

            {/* Scaled Vector lambda*a */}
            {!isZero ? (
              <line
                x1={ox}
                y1={oy}
                x2={sx}
                y2={sy}
                stroke={lambda > 0 ? '#10B981' : '#EC4899'}
                strokeWidth="2.5"
                markerEnd={lambda > 0 ? 'url(#sm-emerald)' : 'url(#sm-pink)'}
              />
            ) : (
              <circle cx={ox} cy={oy} r="6" fill="#F59E0B" />
            )}

            {!isZero && (
              <text
                x={sx + (lambda > 0 ? 8 : -35)}
                y={sy + (lambda > 0 ? 12 : 15)}
                fill={lambda > 0 ? '#10B981' : '#EC4899'}
                fontSize="11"
                fontWeight="bold"
                fontFamily="monospace"
              >
                &lambda;a&#8407; ({scaledMag.toFixed(1)})
              </text>
            )}

            <circle cx={ox} cy={oy} r="4" fill="#FFFFFF" />
            <text x={ox - 14} y={oy + 14} fill="#94A3B8" fontSize="10" fontFamily="monospace">O</text>
          </svg>
          <div className="flex items-center gap-4 text-[10px] font-mono mt-1 text-white/60">
            <span className="text-cyan-400">● Base Vector <InlineMath math="\vec{a}" /></span>
            <span className={lambda > 0 ? 'text-emerald-400' : lambda < 0 ? 'text-pink-400' : 'text-amber-400'}>
              ● Scaled Vector <InlineMath math="\lambda\vec{a}" />
            </span>
          </div>
        </div>

        {/* Analytical Readout */}
        <div className="md:col-span-5 space-y-3">
          <div className="p-3.5 bg-[#090D22] rounded-xl border border-white/10 space-y-2 text-xs">
            <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-400 font-bold block">
              Properties of <InlineMath math="\lambda \vec{a}" />
            </span>

            <div className="p-2 bg-white/5 rounded border border-white/5 space-y-1 font-mono text-[11px]">
              <div className="flex justify-between text-white/80">
                <span>Base Magnitude <InlineMath math="||\vec{a}||" />:</span>
                <span className="text-cyan-400 font-bold">{baseMag.toFixed(3)}</span>
              </div>
              <div className="flex justify-between text-white/80">
                <span>Scaled Magnitude <InlineMath math="||\lambda\vec{a}|| = |\lambda| ||\vec{a}||" />:</span>
                <span className="text-emerald-400 font-bold">{scaledMag.toFixed(3)}</span>
              </div>
              <div className="flex justify-between text-white/80">
                <span>Direction Status:</span>
                <span
                  className={`font-bold ${
                    lambda > 0 ? 'text-emerald-400' : lambda < 0 ? 'text-pink-400' : 'text-amber-400'
                  }`}
                >
                  {lambda > 0
                    ? 'Same direction (Like parallel)'
                    : lambda < 0
                    ? 'Opposite direction (Unlike parallel)'
                    : 'Null Vector 0 (Indeterminate)'}
                </span>
              </div>
            </div>

            <div className="pt-2 border-t border-white/10 space-y-1 text-[11px] font-mono">
              <span className="text-[10px] text-white/50 uppercase tracking-wider block">Scaled Components:</span>
              <div className="p-1.5 bg-black/40 rounded border border-white/5 text-white/90">
                <InlineMath
                  math={`\\lambda\\vec{a} = (${scaledX.toFixed(1)})\\hat{i} + (${scaledY.toFixed(1)})\\hat{j}`}
                />
              </div>
            </div>
          </div>

          <div className="p-2.5 bg-emerald-950/20 rounded-xl border border-emerald-800/40 text-xs text-emerald-200/90 leading-relaxed">
            <span className="font-bold text-emerald-300 font-mono block mb-0.5">IISER Collinearity Rule:</span>
            Two non-zero vectors <InlineMath math="\vec{a}" /> and <InlineMath math="\vec{b}" /> are collinear (parallel) if and only if{' '}
            <InlineMath math="\vec{b} = \lambda \vec{a}" />, meaning component ratios are constant:{' '}
            <InlineMath math="\frac{b_x}{a_x} = \frac{b_y}{a_y} = \frac{b_z}{a_z} = \lambda" />.
          </div>
        </div>
      </div>
    </div>
  );
};
