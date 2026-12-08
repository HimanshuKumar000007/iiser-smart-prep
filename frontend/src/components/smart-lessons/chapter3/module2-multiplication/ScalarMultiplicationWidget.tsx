import { useState } from 'react';
import { Sliders, Sparkles, RefreshCw, Zap } from 'lucide-react';
import katex from 'katex';
import 'katex/dist/katex.min.css';

export function ScalarMultiplicationWidget() {
  const [lambda, setLambda] = useState<number>(2.0);
  const [baseMagnitude, setBaseMagnitude] = useState<number>(3.0);
  const [presetType, setPresetType] = useState<'pure' | 'newton' | 'lorentz'>('pure');

  const renderMath = (latex: string) => {
    try {
      return katex.renderToString(latex, { throwOnError: false, output: 'html' });
    } catch {
      return `<span class="font-mono text-amber-300">${latex}</span>`;
    }
  };

  const cx = 150;
  const cy = 110;
  const scale = 20;

  // Base vector A (horizontal)
  const ax = baseMagnitude * scale;
  const bx = lambda * baseMagnitude * scale;

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-amber-500/20 shadow-xl space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-white/10">
        <div className="flex items-center gap-2">
          <span className="p-1.5 rounded-lg bg-amber-500/20 text-amber-400 border border-amber-500/30">
            <Sliders className="w-4 h-4" />
          </span>
          <h4 className="text-sm sm:text-base font-bold text-white font-heading">
            Interactive Scalar Multiplier Simulator (B = λA)
          </h4>
        </div>
        <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20 w-fit">
          Vector Scaling Lab
        </span>
      </div>

      {/* Physics Dimension Scenario Selector */}
      <div className="grid grid-cols-3 gap-2">
        <button
          onClick={() => { setPresetType('pure'); setLambda(2.0); }}
          className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold font-heading transition-all cursor-pointer text-center ${
            presetType === 'pure'
              ? 'bg-amber-500 text-black font-bold shadow-md shadow-amber-500/20'
              : 'bg-white/5 text-white/60 hover:text-white border border-white/5'
          }`}
        >
          Pure Number (λ)
        </button>
        <button
          onClick={() => { setPresetType('newton'); setLambda(1.5); }}
          className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold font-heading transition-all cursor-pointer text-center ${
            presetType === 'newton'
              ? 'bg-amber-500 text-black font-bold shadow-md shadow-amber-500/20'
              : 'bg-white/5 text-white/60 hover:text-white border border-white/5'
          }`}
        >
          Newton: F = m a
        </button>
        <button
          onClick={() => { setPresetType('lorentz'); setLambda(-1.0); }}
          className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold font-heading transition-all cursor-pointer text-center ${
            presetType === 'lorentz'
              ? 'bg-amber-500 text-black font-bold shadow-md shadow-amber-500/20'
              : 'bg-white/5 text-white/60 hover:text-white border border-white/5'
          }`}
        >
          Charge: F = q E
        </button>
      </div>

      {/* Canvas & Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        {/* SVG Display */}
        <div className="relative w-full h-[220px] rounded-xl bg-[#040611] border border-white/5 overflow-hidden flex items-center justify-center">
          <svg className="w-full h-full" viewBox="0 0 300 220">
            <defs>
              <marker id="arrow-a" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#38bdf8" />
              </marker>
              <marker id="arrow-b" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill={lambda >= 0 ? '#fbbf24' : '#f43f5e'} />
              </marker>
            </defs>

            {/* Central Axis */}
            <line x1="15" y1={cy} x2="285" y2={cy} stroke="rgba(255,255,255,0.12)" strokeWidth="1" strokeDasharray="3 3" />
            <circle cx={cx} cy={cy} r="3" fill="#ffffff" />
            <text x={cx - 5} y={cy + 18} fill="rgba(255,255,255,0.4)" fontSize="10" fontFamily="monospace">O</text>

            {/* Base Vector A (Blue, pointing right) */}
            <line
              x1={cx}
              y1={cy - 25}
              x2={cx + ax}
              y2={cy - 25}
              stroke="#38bdf8"
              strokeWidth="2.5"
              markerEnd="url(#arrow-a)"
            />
            <text x={cx + ax / 2 - 10} y={cy - 33} fill="#38bdf8" fontSize="11" fontWeight="bold">
              A (|A| = {baseMagnitude})
            </text>

            {/* Resultant Vector B = λA */}
            {lambda !== 0 ? (
              <>
                <line
                  x1={cx}
                  y1={cy + 25}
                  x2={cx + bx}
                  y2={cy + 25}
                  stroke={lambda > 0 ? '#fbbf24' : '#f43f5e'}
                  strokeWidth="3"
                  markerEnd="url(#arrow-b)"
                />
                <text
                  x={lambda > 0 ? cx + bx / 2 - 15 : cx + bx / 2 - 15}
                  y={cy + 42}
                  fill={lambda > 0 ? '#fbbf24' : '#f43f5e'}
                  fontSize="11"
                  fontWeight="bold"
                >
                  B = {lambda} A (|B| = {(Math.abs(lambda) * baseMagnitude).toFixed(1)})
                </text>
              </>
            ) : (
              <>
                <circle cx={cx} cy={cy + 25} r="5" fill="#f43f5e" />
                <text x={cx + 10} y={cy + 29} fill="#f43f5e" fontSize="11" fontWeight="bold">
                  B = 0 (Zero Vector, undefined direction)
                </text>
              </>
            )}
          </svg>
        </div>

        {/* Sliders and Metrics */}
        <div className="space-y-3 p-3.5 rounded-xl bg-white/[0.02] border border-white/5 text-xs">
          <div className="space-y-1">
            <div className="flex justify-between text-white/70">
              <span>Scalar Multiplier (λ):</span>
              <span className={`font-mono font-bold ${lambda > 0 ? 'text-amber-400' : lambda < 0 ? 'text-rose-400' : 'text-amber-300'}`}>
                λ = {lambda > 0 ? `+${lambda.toFixed(1)}` : lambda.toFixed(1)}
              </span>
            </div>
            <input
              type="range"
              min="-3.0"
              max="3.0"
              step="0.5"
              value={lambda}
              onChange={(e) => setLambda(parseFloat(e.target.value))}
              className="w-full accent-amber-400"
            />
            <div className="flex justify-between text-[10px] text-white/40 font-mono">
              <span>-3.0 (Opposite)</span>
              <span>0 (Null Vector)</span>
              <span>+3.0 (Same)</span>
            </div>
          </div>

          <div className="p-3 rounded-lg bg-[#040611] border border-white/5 space-y-1.5 font-mono text-[11px]">
            <div className="flex justify-between">
              <span className="text-white/60">Base Magnitude |A|:</span>
              <span className="text-cyan-300">{baseMagnitude.toFixed(1)} units (≥ 0)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/60">Scaled Magnitude |B|:</span>
              <span className="text-amber-300">{(Math.abs(lambda) * baseMagnitude).toFixed(1)} units (≥ 0)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/60">Orientation of B:</span>
              <span className={lambda > 0 ? 'text-emerald-400' : lambda < 0 ? 'text-rose-400' : 'text-white/50'}>
                {lambda > 0 ? 'Parallel to A (0°)' : lambda < 0 ? 'Antiparallel to A (180°)' : 'Undefined (Zero Vector)'}
              </span>
            </div>
          </div>

          {presetType === 'newton' && (
            <div className="p-2 rounded bg-amber-500/10 border border-amber-500/20 text-[11px] text-amber-200">
              💡 In Newton\'s Second Law F = m a, since mass m &gt; 0 is always positive, the net force F is always parallel to acceleration a.
            </div>
          )}

          {presetType === 'lorentz' && (
            <div className="p-2 rounded bg-rose-500/10 border border-rose-500/20 text-[11px] text-rose-200">
              💡 For an electron with q &lt; 0, F_e = q E points antiparallel (opposite 180°) to the applied electric field.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
