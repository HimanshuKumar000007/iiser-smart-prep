import React, { useState } from 'react';
import { InlineMath, BlockMath } from '../../MathView';

type IdentityMode = 'sin-cos' | 'tan-sec' | 'cot-csc';

export const PythagoreanIdentitiesVisual: React.FC = () => {
  const [mode, setMode] = useState<IdentityMode>('sin-cos');
  const [deg, setDeg] = useState<number>(35);

  const rad = (deg * Math.PI) / 180;
  const s = Math.sin(rad);
  const c = Math.cos(rad);
  const t = Math.tan(rad);
  const sec = 1 / c;
  const csc = 1 / s;
  const cot = 1 / t;

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#060916] border border-white/10 space-y-4">
      {/* Header & Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 font-bold block">
            Geometric Foundation Lab
          </span>
          <h4 className="text-sm sm:text-base font-bold text-white">
            Pythagorean Identities: Unit Triangle & Scaled Triangles
          </h4>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setMode('sin-cos')}
            className={`px-2 py-1 rounded text-xs font-mono transition-all ${
              mode === 'sin-cos' ? 'bg-amber-500 text-black font-bold' : 'bg-white/5 text-white/70 hover:bg-white/10'
            }`}
          >
            sin² + cos² = 1
          </button>
          <button
            onClick={() => setMode('tan-sec')}
            className={`px-2 py-1 rounded text-xs font-mono transition-all ${
              mode === 'tan-sec' ? 'bg-amber-500 text-black font-bold' : 'bg-white/5 text-white/70 hover:bg-white/10'
            }`}
          >
            1 + tan² = sec²
          </button>
          <button
            onClick={() => setMode('cot-csc')}
            className={`px-2 py-1 rounded text-xs font-mono transition-all ${
              mode === 'cot-csc' ? 'bg-amber-500 text-black font-bold' : 'bg-white/5 text-white/70 hover:bg-white/10'
            }`}
          >
            1 + cot² = csc²
          </button>
        </div>
      </div>

      {/* Angle Slider */}
      <div className="space-y-1">
        <div className="flex justify-between text-xs font-mono">
          <span className="text-white/70">Angle in Quadrant I (θ):</span>
          <span className="text-amber-300 font-bold">{deg}°</span>
        </div>
        <input
          type="range"
          min="10"
          max="80"
          step="1"
          value={deg}
          onChange={(e) => setDeg(parseInt(e.target.value, 10))}
          className="w-full accent-amber-400 bg-white/10 h-1.5 rounded-lg cursor-pointer"
        />
      </div>

      {/* Visual Canvas + Identity Derivation Cards */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
        {/* Dynamic Triangle SVG */}
        <div className="md:col-span-6 flex justify-center bg-[#090D22] p-4 rounded-xl border border-white/10">
          <svg viewBox="0 0 280 240" className="w-full max-w-[280px] h-auto select-none">
            {/* Origin & Axes */}
            <line x1="20" y1="200" x2="260" y2="200" stroke="#ffffff" strokeOpacity="0.2" strokeWidth="1.2" />
            <line x1="40" y1="20" x2="40" y2="220" stroke="#ffffff" strokeOpacity="0.2" strokeWidth="1.2" />

            {mode === 'sin-cos' && (
              <>
                {/* Scaled Triangle for sin-cos: Base = 180 * c, Height = 180 * s */}
                <polygon
                  points={`40,200 ${40 + 180 * c},200 ${40 + 180 * c},${200 - 180 * s}`}
                  fill="#06B6D4"
                  fillOpacity="0.12"
                  stroke="#06B6D4"
                  strokeWidth="2"
                />
                <line x1="40" y1="200" x2={40 + 180 * c} y2="200" stroke="#22D3EE" strokeWidth="3" />
                <line x1={40 + 180 * c} y1="200" x2={40 + 180 * c} y2={200 - 180 * s} stroke="#F43F5E" strokeWidth="3" />
                <line x1="40" y1="200" x2={40 + 180 * c} y2={200 - 180 * s} stroke="#F59E0B" strokeWidth="3" />

                {/* Right angle marker */}
                <rect x={40 + 180 * c - 12} y="188" width="12" height="12" fill="none" stroke="#ffffff" strokeOpacity="0.4" />

                {/* Labels */}
                <text x={40 + (180 * c) / 2} y="216" fill="#22D3EE" fontSize="10.5" fontFamily="monospace" textAnchor="middle">
                  Base: cos θ ({c.toFixed(2)})
                </text>
                <text x={40 + 180 * c + 8} y={200 - (180 * s) / 2} fill="#F43F5E" fontSize="10.5" fontFamily="monospace">
                  Height: sin θ ({s.toFixed(2)})
                </text>
                <text x={40 + (180 * c) / 2 - 12} y={200 - (180 * s) / 2 - 8} fill="#FBBF24" fontSize="10.5" fontWeight="bold" fontFamily="monospace">
                  Hypotenuse = 1
                </text>
              </>
            )}

            {mode === 'tan-sec' && (
              <>
                {/* Scaled by 1/cos: Base = 120, Height = 120 * tan, Hypotenuse = 120 * sec */}
                <polygon
                  points={`40,200 ${40 + 120},200 ${40 + 120},${Math.max(25, 200 - 120 * t)}`}
                  fill="#F59E0B"
                  fillOpacity="0.12"
                  stroke="#F59E0B"
                  strokeWidth="2"
                />
                <line x1="40" y1="200" x2={40 + 120} y2="200" stroke="#10B981" strokeWidth="3" />
                <line x1={40 + 120} y1="200" x2={40 + 120} y2={Math.max(25, 200 - 120 * t)} stroke="#E11D48" strokeWidth="3" />
                <line x1="40" y1="200" x2={40 + 120} y2={Math.max(25, 200 - 120 * t)} stroke="#8B5CF6" strokeWidth="3" />

                <rect x={40 + 120 - 12} y="188" width="12" height="12" fill="none" stroke="#ffffff" strokeOpacity="0.4" />

                <text x={40 + 60} y="216" fill="#34D399" fontSize="10.5" fontFamily="monospace" textAnchor="middle">
                  Base = 1
                </text>
                <text x={40 + 125} y={Math.max(40, 200 - (120 * t) / 2)} fill="#FB7185" fontSize="10.5" fontFamily="monospace">
                  Height: tan θ ({t.toFixed(2)})
                </text>
                <text x={40 + 40} y={Math.max(35, 200 - (120 * t) / 2 - 12)} fill="#C084FC" fontSize="10.5" fontWeight="bold" fontFamily="monospace">
                  Hyp: sec θ ({sec.toFixed(2)})
                </text>
              </>
            )}

            {mode === 'cot-csc' && (
              <>
                {/* Scaled by 1/sin: Height = 120, Base = 120 * cot */}
                <polygon
                  points={`40,200 ${Math.min(260, 40 + 120 * cot)},200 40,80`}
                  fill="#8B5CF6"
                  fillOpacity="0.12"
                  stroke="#8B5CF6"
                  strokeWidth="2"
                />
                <line x1="40" y1="200" x2={Math.min(260, 40 + 120 * cot)} y2="200" stroke="#F59E0B" strokeWidth="3" />
                <line x1="40" y1="200" x2="40" y2="80" stroke="#10B981" strokeWidth="3" />
                <line x1="40" y1="80" x2={Math.min(260, 40 + 120 * cot)} y2="200" stroke="#06B6D4" strokeWidth="3" />

                <rect x="40" y="188" width="12" height="12" fill="none" stroke="#ffffff" strokeOpacity="0.4" />

                <text x={40 + Math.min(100, (120 * cot) / 2)} y="216" fill="#FBBF24" fontSize="10.5" fontFamily="monospace" textAnchor="middle">
                  Base: cot θ ({cot.toFixed(2)})
                </text>
                <text x="15" y="140" fill="#34D399" fontSize="10.5" fontFamily="monospace">
                  1
                </text>
                <text x={40 + Math.min(100, (120 * cot) / 2)} y="130" fill="#22D3EE" fontSize="10.5" fontWeight="bold" fontFamily="monospace">
                  Hyp: csc θ ({csc.toFixed(2)})
                </text>
              </>
            )}
          </svg>
        </div>

        {/* Identity Equations & Derivation */}
        <div className="md:col-span-6 space-y-3 font-mono text-xs">
          {mode === 'sin-cos' && (
            <div className="p-3.5 rounded-xl bg-[#090D22] border border-cyan-500/30 space-y-2">
              <span className="text-cyan-400 font-bold block text-sm">
                Fundamental Identity #1
              </span>
              <div className="text-amber-300 text-sm font-bold bg-white/5 p-2 rounded-lg text-center">
                <InlineMath math="\sin^2\theta + \cos^2\theta = 1" />
              </div>
              <p className="text-white/70 text-[11px] leading-relaxed">
                By Pythagoras on the unit circle: <InlineMath math="x^2 + y^2 = 1 \implies \cos^2\theta + \sin^2\theta = 1" />. Valid for all <InlineMath math="\theta \in \mathbb{R}" />.
              </p>
              <div className="pt-1 text-[11px] text-white/80 space-y-0.5">
                <div>• <InlineMath math="\sin^2\theta = 1 - \cos^2\theta" /></div>
                <div>• <InlineMath math="\cos^2\theta = 1 - \sin^2\theta" /></div>
                <div>• Numerical check: <InlineMath math={`${s.toFixed(3)}^2 + ${c.toFixed(3)}^2 = ${(s*s + c*c).toFixed(3)}`} /></div>
              </div>
            </div>
          )}

          {mode === 'tan-sec' && (
            <div className="p-3.5 rounded-xl bg-[#090D22] border border-amber-500/30 space-y-2">
              <span className="text-amber-400 font-bold block text-sm">
                Fundamental Identity #2 (Divide by cos²θ)
              </span>
              <div className="text-amber-300 text-sm font-bold bg-white/5 p-2 rounded-lg text-center">
                <InlineMath math="1 + \tan^2\theta = \sec^2\theta" />
              </div>
              <p className="text-white/70 text-[11px] leading-relaxed">
                Divide <InlineMath math="\sin^2\theta + \cos^2\theta = 1" /> by <InlineMath math="\cos^2\theta" /> (requires <InlineMath math="\cos\theta \neq 0" />).
              </p>
              <div className="p-2 rounded bg-amber-500/10 border border-amber-500/20 text-amber-200 text-[11px] space-y-1">
                <span className="font-bold block">★ Exam Favorite Conjugate Factorization:</span>
                <div><InlineMath math="\sec^2\theta - \tan^2\theta = 1" /></div>
                <div><InlineMath math="(\sec\theta - \tan\theta)(\sec\theta + \tan\theta) = 1" /></div>
                <div className="text-[10px] text-white/60">If <InlineMath math="\sec\theta + \tan\theta = k" />, then <InlineMath math="\sec\theta - \tan\theta = 1/k" />!</div>
              </div>
            </div>
          )}

          {mode === 'cot-csc' && (
            <div className="p-3.5 rounded-xl bg-[#090D22] border border-purple-500/30 space-y-2">
              <span className="text-purple-400 font-bold block text-sm">
                Fundamental Identity #3 (Divide by sin²θ)
              </span>
              <div className="text-amber-300 text-sm font-bold bg-white/5 p-2 rounded-lg text-center">
                <InlineMath math="1 + \cot^2\theta = \csc^2\theta" />
              </div>
              <p className="text-white/70 text-[11px] leading-relaxed">
                Divide <InlineMath math="\sin^2\theta + \cos^2\theta = 1" /> by <InlineMath math="\sin^2\theta" /> (requires <InlineMath math="\sin\theta \neq 0" />).
              </p>
              <div className="p-2 rounded bg-purple-500/10 border border-purple-500/20 text-purple-200 text-[11px] space-y-1">
                <span className="font-bold block">★ Exam Favorite Conjugate Factorization:</span>
                <div><InlineMath math="\csc^2\theta - \cot^2\theta = 1" /></div>
                <div><InlineMath math="(\csc\theta - \cot\theta)(\csc\theta + \cot\theta) = 1" /></div>
                <div className="text-[10px] text-white/60">If <InlineMath math="\csc\theta + \cot\theta = m" />, then <InlineMath math="\csc\theta - \cot\theta = 1/m" />!</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
