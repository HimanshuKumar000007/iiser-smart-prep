import React, { useState } from 'react';
import { InlineMath } from '../../MathView';

export const DirectionCosinesExplorer: React.FC = () => {
  // Direction ratios (a, b, c)
  const [drA, setDrA] = useState<number>(2);
  const [drB, setDrB] = useState<number>(3);
  const [drC, setDrC] = useState<number>(6);

  const denomSquared = drA * drA + drB * drB + drC * drC;
  const denom = Math.sqrt(denomSquared);
  const isZero = denom === 0;

  // Direction cosines: l = a/denom, m = b/denom, n = c/denom
  const l = isZero ? 0 : drA / denom;
  const m = isZero ? 0 : drB / denom;
  const n = isZero ? 0 : drC / denom;

  // Direction angles in degrees [0, 180]
  const alphaDeg = isZero ? 0 : (Math.acos(Math.max(-1, Math.min(1, l))) * 180) / Math.PI;
  const betaDeg = isZero ? 0 : (Math.acos(Math.max(-1, Math.min(1, m))) * 180) / Math.PI;
  const gammaDeg = isZero ? 0 : (Math.acos(Math.max(-1, Math.min(1, n))) * 180) / Math.PI;

  // Identity checks
  const sumCosSq = l * l + m * m + n * n;
  const sumSinSq = (1 - l * l) + (1 - m * m) + (1 - n * n);
  const sumCos2 = (2 * l * l - 1) + (2 * m * m - 1) + (2 * n * n - 1);

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#060916] border border-white/10 space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 font-bold block">
            Direction Cosines &amp; Ratios
          </span>
          <h4 className="text-sm sm:text-base font-bold text-white">
            Direction Angles (<InlineMath math="\alpha, \beta, \gamma" />) &amp; The Identity <InlineMath math="l^2 + m^2 + n^2 = 1" />
          </h4>
        </div>
        <span className="text-xs font-mono text-amber-300 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
          Core IISER Focus
        </span>
      </div>

      {/* Sliders for Direction Ratios (a, b, c) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs">
        <div className="bg-[#090D22] p-2.5 rounded-lg border border-white/10 space-y-1">
          <div className="flex justify-between text-white/80">
            <span>Direction Ratio a:</span>
            <span className="text-cyan-400 font-bold">{drA}</span>
          </div>
          <input
            type="range"
            min="-8"
            max="8"
            value={drA}
            onChange={(e) => setDrA(parseInt(e.target.value, 10))}
            className="w-full accent-cyan-400 bg-white/10 h-1.5 rounded cursor-pointer"
          />
        </div>

        <div className="bg-[#090D22] p-2.5 rounded-lg border border-white/10 space-y-1">
          <div className="flex justify-between text-white/80">
            <span>Direction Ratio b:</span>
            <span className="text-pink-400 font-bold">{drB}</span>
          </div>
          <input
            type="range"
            min="-8"
            max="8"
            value={drB}
            onChange={(e) => setDrB(parseInt(e.target.value, 10))}
            className="w-full accent-pink-400 bg-white/10 h-1.5 rounded cursor-pointer"
          />
        </div>

        <div className="bg-[#090D22] p-2.5 rounded-lg border border-white/10 space-y-1">
          <div className="flex justify-between text-white/80">
            <span>Direction Ratio c:</span>
            <span className="text-emerald-400 font-bold">{drC}</span>
          </div>
          <input
            type="range"
            min="-8"
            max="8"
            value={drC}
            onChange={(e) => setDrC(parseInt(e.target.value, 10))}
            className="w-full accent-emerald-400 bg-white/10 h-1.5 rounded cursor-pointer"
          />
        </div>
      </div>

      {/* Visual & Formula Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
        {/* SVG Angle Compass */}
        <div className="md:col-span-7 bg-[#090D22] p-3 rounded-xl border border-white/10 flex flex-col items-center">
          <svg viewBox="0 0 320 220" className="w-full h-52 select-none">
            <defs>
              <marker id="dc-arr" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#F59E0B" />
              </marker>
              <marker id="ax-arr" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#64748B" />
              </marker>
            </defs>

            {/* Origin & Axes */}
            <g transform="translate(130, 140)">
              {/* +X (down-left) */}
              <line x1="0" y1="0" x2="-80" y2="45" stroke="#64748B" strokeWidth="1.5" markerEnd="url(#ax-arr)" />
              <text x="-95" y="55" fill="#94A3B8" fontSize="10" fontFamily="monospace">+X</text>

              {/* +Y (straight up) */}
              <line x1="0" y1="0" x2="0" y2="-100" stroke="#64748B" strokeWidth="1.5" markerEnd="url(#ax-arr)" />
              <text x="5" y="-105" fill="#94A3B8" fontSize="10" fontFamily="monospace">+Y</text>

              {/* +Z (down-right) */}
              <line x1="0" y1="0" x2="110" y2="35" stroke="#64748B" strokeWidth="1.5" markerEnd="url(#ax-arr)" />
              <text x="115" y="45" fill="#94A3B8" fontSize="10" fontFamily="monospace">+Z</text>

              {/* Vector r */}
              {!isZero && (
                <>
                  {/* Projected point for vector */}
                  {(() => {
                    const vx = -l * 75 * 0.866 + n * 75 * 0.866;
                    const vy = l * 75 * 0.5 - m * 75 - n * 75 * 0.3;
                    return (
                      <g>
                        <line x1="0" y1="0" x2={vx} y2={vy} stroke="#F59E0B" strokeWidth="3" markerEnd="url(#dc-arr)" />
                        <circle cx="0" cy="0" r="3" fill="#FFFFFF" />
                        <circle cx={vx} cy={vy} r="4" fill="#F59E0B" />
                        <text x={vx + 8} y={vy - 4} fill="#F59E0B" fontSize="11" fontWeight="bold" fontFamily="monospace">
                          r&#8407;
                        </text>
                      </g>
                    );
                  })()}
                </>
              )}
            </g>

            {/* Angle Arcs Info overlay */}
            <g transform="translate(180, 20)">
              <rect width="130" height="90" rx="8" fill="rgba(6,9,22,0.85)" stroke="rgba(255,255,255,0.1)" />
              <text x="10" y="20" fill="#94A3B8" fontSize="10" fontFamily="monospace">Direction Angles:</text>
              <text x="10" y="40" fill="#38BDF8" fontSize="11" fontFamily="monospace">
                &alpha; = {alphaDeg.toFixed(1)}&deg; (with X)
              </text>
              <text x="10" y="60" fill="#EC4899" fontSize="11" fontFamily="monospace">
                &beta; = {betaDeg.toFixed(1)}&deg; (with Y)
              </text>
              <text x="10" y="80" fill="#10B981" fontSize="11" fontFamily="monospace">
                &gamma; = {gammaDeg.toFixed(1)}&deg; (with Z)
              </text>
            </g>
          </svg>
        </div>

        {/* Mathematical Readout & Identities */}
        <div className="md:col-span-5 space-y-3">
          <div className="p-3.5 bg-[#090D22] rounded-xl border border-white/10 space-y-2 text-xs">
            <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold block">
              Direction Cosines Values
            </span>

            {isZero ? (
              <p className="text-rose-400 font-mono text-xs">Undefined for null vector (0, 0, 0)</p>
            ) : (
              <div className="space-y-1.5 font-mono text-[11px]">
                <div className="flex justify-between bg-white/5 p-1.5 rounded border border-white/5">
                  <span className="text-white/70">l = cos &alpha; = a/|r|:</span>
                  <span className="text-cyan-400 font-bold">{l.toFixed(4)} ({drA}/{denom.toFixed(2)})</span>
                </div>
                <div className="flex justify-between bg-white/5 p-1.5 rounded border border-white/5">
                  <span className="text-white/70">m = cos &beta; = b/|r|:</span>
                  <span className="text-pink-400 font-bold">{m.toFixed(4)} ({drB}/{denom.toFixed(2)})</span>
                </div>
                <div className="flex justify-between bg-white/5 p-1.5 rounded border border-white/5">
                  <span className="text-white/70">n = cos &gamma; = c/|r|:</span>
                  <span className="text-emerald-400 font-bold">{n.toFixed(4)} ({drC}/{denom.toFixed(2)})</span>
                </div>
              </div>
            )}

            {/* Essential Identities */}
            <div className="pt-2 border-t border-white/10 space-y-1 text-[11px] font-mono">
              <span className="text-[10px] text-white/50 uppercase tracking-wider block">Verified Identities:</span>
              <div className="flex justify-between items-center text-white/80">
                <span><InlineMath math="l^2 + m^2 + n^2" />:</span>
                <span className="text-amber-400 font-bold">{sumCosSq.toFixed(4)} = 1</span>
              </div>
              <div className="flex justify-between items-center text-white/80">
                <span><InlineMath math="\sin^2\alpha + \sin^2\beta + \sin^2\gamma" />:</span>
                <span className="text-emerald-400 font-bold">{sumSinSq.toFixed(4)} = 2</span>
              </div>
              <div className="flex justify-between items-center text-white/80">
                <span><InlineMath math="\cos 2\alpha + \cos 2\beta + \cos 2\gamma" />:</span>
                <span className="text-pink-400 font-bold">{sumCos2.toFixed(4)} = -1</span>
              </div>
            </div>
          </div>

          <div className="p-3 bg-amber-950/20 rounded-xl border border-amber-800/40 text-xs text-amber-200/90 leading-relaxed">
            <span className="font-bold text-amber-300 font-mono block mb-0.5">IISER High-Yield Trap:</span>
            Direction ratios <InlineMath math="a, b, c" /> are any numbers proportional to <InlineMath math="l, m, n" />. Their sum of squares is <InlineMath math="a^2+b^2+c^2 \neq 1" /> in general.
            Only normalized direction cosines satisfy <InlineMath math="l^2+m^2+n^2=1" />.
            Also, direction angles <InlineMath math="\alpha + \beta + \gamma \neq 180^\circ" />!
          </div>
        </div>
      </div>
    </div>
  );
};
