import React, { useState } from 'react';
import { RotateCw, Maximize2, RefreshCw, Circle, Shuffle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';

export function ComplexGeometryStudio() {
  const [mode, setMode] = useState<'rotation_i' | 'general_rotation' | 'circle_locus' | 'bisector'>('rotation_i');
  const [a, setA] = useState(3);
  const [b, setB] = useState(1);
  const [angleDeg, setAngleDeg] = useState(45);
  const [radiusR, setRadiusR] = useState(3);
  const [centerX, setCenterX] = useState(1);
  const [centerY, setCenterY] = useState(1);

  // SVG parameters
  const size = 240;
  const center = size / 2;
  const scale = 18;

  const toPxX = (val: number) => center + val * scale;
  const toPxY = (val: number) => center - val * scale;

  // Rotation by i: (a, b) -> (-b, a)
  const rotIX = -b;
  const rotIY = a;

  // General rotation by angleDeg
  const rad = (angleDeg * Math.PI) / 180;
  const genRotX = a * Math.cos(rad) - b * Math.sin(rad);
  const genRotY = a * Math.sin(rad) + b * Math.cos(rad);

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-white/10 shadow-xl space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30">
              Interactive Lab 06
            </span>
            <span className="text-xs font-mono text-white/50">Transformations &amp; Loci</span>
          </div>
          <h3 className="text-base sm:text-lg font-bold text-white font-heading mt-1">
            Complex Geometry, Rotation &amp; Locus Explorer
          </h3>
        </div>
        <button
          onClick={() => {
            setMode('rotation_i');
            setA(3);
            setB(1);
            setAngleDeg(45);
            setRadiusR(3);
          }}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 text-xs font-mono transition-colors self-start sm:self-auto cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Reset</span>
        </button>
      </div>

      {/* Mode Selector Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          onClick={() => setMode('rotation_i')}
          className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer ${
            mode === 'rotation_i' ? 'bg-amber-500 text-black font-bold' : 'bg-white/5 text-white/70 hover:bg-white/10'
          }`}
        >
          Multiplication by i (90° Rotation)
        </button>
        <button
          onClick={() => setMode('general_rotation')}
          className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer ${
            mode === 'general_rotation' ? 'bg-amber-500 text-black font-bold' : 'bg-white/5 text-white/70 hover:bg-white/10'
          }`}
        >
          Arbitrary Rotation (e^{'{iθ}'})
        </button>
        <button
          onClick={() => setMode('circle_locus')}
          className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer ${
            mode === 'circle_locus' ? 'bg-amber-500 text-black font-bold' : 'bg-white/5 text-white/70 hover:bg-white/10'
          }`}
        >
          Circle Locus |z - z₀| = r
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* SVG Visualization Canvas */}
        <div className="lg:col-span-6 flex flex-col items-center justify-center p-3 rounded-xl bg-[#060916]/90 border border-white/5">
          <div className="relative w-[240px] h-[240px]">
            <svg viewBox={`0 0 <InlineMath math="{size} " />{size}`} className="w-full h-full select-none">
              {/* Axes */}
              <line x1={10} y1={center} x2={size - 10} y2={center} stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" />
              <line x1={center} y1={10} x2={center} y2={size - 10} stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" />

              {mode === 'rotation_i' && (
                <>
                  {/* Original Vector z */}
                  <line x1={center} y1={center} x2={toPxX(a)} y2={toPxY(b)} stroke="#F59E0B" strokeWidth="2.5" />
                  <circle cx={toPxX(a)} cy={toPxY(b)} r="5" fill="#F59E0B" />
                  <text x={toPxX(a) + 6} y={toPxY(b) - 6} fill="#F59E0B" fontSize="10" fontFamily="monospace" fontWeight="bold">
                    z({a}, {b})
                  </text>

                  {/* 90° Rotated Vector iz */}
                  <line x1={center} y1={center} x2={toPxX(rotIX)} y2={toPxY(rotIY)} stroke="#06B6D4" strokeWidth="2.5" />
                  <circle cx={toPxX(rotIX)} cy={toPxY(rotIY)} r="5" fill="#06B6D4" />
                  <text x={toPxX(rotIX) + 6} y={toPxY(rotIY) - 6} fill="#06B6D4" fontSize="10" fontFamily="monospace" fontWeight="bold">
                    iz({rotIX}, {rotIY})
                  </text>

                  {/* Right angle indicator arc */}
                  <path
                    d={`M <InlineMath math="{toPxX(0.8 * a)} " />{toPxY(0.8 * b)} A 20 20 0 0 1 <InlineMath math="{toPxX(0.8 * rotIX)} " />{toPxY(0.8 * rotIY)}`}
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="1.5"
                    strokeDasharray="2 2"
                  />
                </>
              )}

              {mode === 'general_rotation' && (
                <>
                  <line x1={center} y1={center} x2={toPxX(a)} y2={toPxY(b)} stroke="#F59E0B" strokeWidth="2" strokeDasharray="3 3" />
                  <circle cx={toPxX(a)} cy={toPxY(b)} r="4" fill="#F59E0B" />

                  {/* Rotated point */}
                  <line x1={center} y1={center} x2={toPxX(genRotX)} y2={toPxY(genRotY)} stroke="#06B6D4" strokeWidth="2.5" />
                  <circle cx={toPxX(genRotX)} cy={toPxY(genRotY)} r="5" fill="#06B6D4" />
                  <text x={toPxX(genRotX) + 6} y={toPxY(genRotY) - 6} fill="#06B6D4" fontSize="10" fontFamily="monospace" fontWeight="bold">
                    z·e^(iθ)
                  </text>
                </>
              )}

              {mode === 'circle_locus' && (
                <>
                  {/* Circle */}
                  <circle
                    cx={toPxX(centerX)}
                    cy={toPxY(centerY)}
                    r={radiusR * scale}
                    fill="rgba(6,182,212,0.1)"
                    stroke="#06B6D4"
                    strokeWidth="2"
                  />
                  {/* Center z0 */}
                  <circle cx={toPxX(centerX)} cy={toPxY(centerY)} r="4" fill="#F59E0B" />
                  <text x={toPxX(centerX) + 6} y={toPxY(centerY) - 6} fill="#F59E0B" fontSize="10" fontFamily="monospace" fontWeight="bold">
                    z₀({centerX}, {centerY})
                  </text>
                </>
              )}

              {/* Origin */}
              <circle cx={center} cy={center} r="3" fill="#ffffff" />
            </svg>
          </div>
        </div>

        {/* Right Column: Mathematical Controls */}
        <div className="lg:col-span-6 space-y-4">
          {mode === 'rotation_i' && (
            <div className="p-4 rounded-xl bg-[#060916]/60 border border-white/5 space-y-3 text-xs font-mono">
              <span className="text-amber-400 font-bold block">Transformation Law: i · (a + ib) = -b + ia</span>
              <p className="text-white/70 font-sans">
                Notice that multiplying by <InlineMath math="i" /> transforms the coordinates <InlineMath math="(a, b) \to (-b, a)" />, which is the exact linear algebra matrix for a <strong className="text-white">90° counterclockwise rotation</strong>:
              </p>
              <div className="p-3 rounded-lg bg-[#090D22] text-cyan-300">
                z = {a} + {b}i \\implies iz = {rotIX} + {rotIY}i
              </div>
            </div>
          )}

          {mode === 'general_rotation' && (
            <div className="p-4 rounded-xl bg-[#060916]/60 border border-white/5 space-y-3">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-cyan-400 font-bold">Rotation Angle: θ = {angleDeg}°</span>
              </div>
              <input
                type="range"
                min="0"
                max="360"
                value={angleDeg}
                onChange={(e) => setAngleDeg(parseInt(e.target.value, 10))}
                className="w-full accent-cyan-500"
              />
              <p className="text-xs text-white/70">
                Multiplying <InlineMath math="z" /> by <InlineMath math="e^{i\theta} = \cos\theta + i\sin\theta" /> rotates the vector by <InlineMath math="\theta" /> without altering its length <InlineMath math="|z|" />.
              </p>
            </div>
          )}

          {mode === 'circle_locus' && (
            <div className="p-4 rounded-xl bg-[#060916]/60 border border-white/5 space-y-3 text-xs font-mono">
              <span className="text-cyan-400 font-bold block">Locus: |z - (1 + i)| = {radiusR}</span>
              <div>
                <label className="text-[10px] text-white/40 block">Radius r: {radiusR}</label>
                <input
                  type="range"
                  min="1"
                  max="5"
                  value={radiusR}
                  onChange={(e) => setRadiusR(parseInt(e.target.value, 10))}
                  className="w-full accent-cyan-500"
                />
              </div>
              <p className="text-white/70 font-sans">
                Represents a circle in the complex plane with center <InlineMath math="z_0 = 1 + i" /> and radius <InlineMath math="r = {radiusR}" />.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
