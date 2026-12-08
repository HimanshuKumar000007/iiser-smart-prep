import { useState } from 'react';
import { Sigma, Sparkles, RefreshCw, Calculator, Compass } from 'lucide-react';
import katex from 'katex';
import 'katex/dist/katex.min.css';

export function AnalyticalAdditionWidget() {
  const [aMag, setAMag] = useState<number>(5.0);
  const [bMag, setBMag] = useState<number>(4.0);
  const [thetaDeg, setThetaDeg] = useState<number>(60);

  const renderMath = (latex: string) => {
    try {
      return katex.renderToString(latex, { throwOnError: false, output: 'html' });
    } catch {
      return `<span class="font-mono text-cyan-300">${latex}</span>`;
    }
  };

  const rad = (thetaDeg * Math.PI) / 180;
  const cosTheta = Math.cos(rad);
  const sinTheta = Math.sin(rad);

  // Resultant magnitude R = sqrt(A^2 + B^2 + 2AB cos theta)
  const rSquared = aMag * aMag + bMag * bMag + 2 * aMag * bMag * cosTheta;
  const rMag = Math.sqrt(Math.max(0, rSquared));

  // Resultant direction alpha relative to A: tan alpha = (B sin theta) / (A + B cos theta)
  const denom = aMag + bMag * cosTheta;
  const numer = bMag * sinTheta;
  const isZeroVector = rMag < 0.001;
  let alphaDeg = 0;

  if (!isZeroVector) {
    if (Math.abs(denom) < 0.0001) {
      alphaDeg = 90.0;
    } else {
      alphaDeg = (Math.atan2(numer, denom) * 180) / Math.PI;
      if (alphaDeg < 0) alphaDeg += 360;
    }
  }

  // Extreme cases
  const rMax = (aMag + bMag).toFixed(1);
  const rMin = Math.abs(aMag - bMag).toFixed(1);

  // SVG parameters
  const cx = 60;
  const cy = 160;
  const scale = 16;
  const ax = aMag * scale;
  const bx = bMag * cosTheta * scale;
  const by = -bMag * sinTheta * scale;
  const rx = ax + bx;
  const ry = by;

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#080C1F] border border-amber-500/20 shadow-xl space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-white/10">
        <div className="flex items-center gap-2">
          <span className="p-1.5 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-500/30">
            <Sigma className="w-4 h-4" />
          </span>
          <h4 className="text-sm sm:text-base font-bold text-white font-heading">
            Interactive Analytical Resultant Calculator (R & α)
          </h4>
        </div>
        <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-white/5 text-white/50 border border-white/10 w-fit">
          Analytical Engine
        </span>
      </div>

      {/* Preset Buttons */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <button
          onClick={() => { setThetaDeg(0); }}
          className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold font-heading transition-all cursor-pointer text-center ${
            thetaDeg === 0
              ? 'bg-amber-500 text-black font-bold shadow-md shadow-amber-500/20'
              : 'bg-white/5 text-white/60 hover:text-white border border-white/5'
          }`}
        >
          θ = 0° (Max: A + B)
        </button>
        <button
          onClick={() => { setThetaDeg(90); }}
          className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold font-heading transition-all cursor-pointer text-center ${
            thetaDeg === 90
              ? 'bg-amber-500 text-black font-bold shadow-md shadow-amber-500/20'
              : 'bg-white/5 text-white/60 hover:text-white border border-white/5'
          }`}
        >
          θ = 90° (√(A² + B²))
        </button>
        <button
          onClick={() => { setThetaDeg(180); }}
          className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold font-heading transition-all cursor-pointer text-center ${
            thetaDeg === 180
              ? 'bg-amber-500 text-black font-bold shadow-md shadow-amber-500/20'
              : 'bg-white/5 text-white/60 hover:text-white border border-white/5'
          }`}
        >
          θ = 180° (Min: |A - B|)
        </button>
        <button
          onClick={() => { setAMag(5.0); setBMag(5.0); setThetaDeg(60); }}
          className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold font-heading transition-all cursor-pointer text-center ${
            aMag === bMag && thetaDeg === 60
              ? 'bg-amber-500 text-black font-bold shadow-md shadow-amber-500/20'
              : 'bg-white/5 text-white/60 hover:text-white border border-white/5'
          }`}
        >
          A = B (Bisector: α = θ/2)
        </button>
      </div>

      {/* SVG Canvas & Sliders */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        {/* SVG Display */}
        <div className="relative w-full h-[240px] rounded-xl bg-[#040611] border border-white/5 overflow-hidden flex items-center justify-center">
          <svg className="w-full h-full" viewBox="0 0 320 240">
            <defs>
              <marker id="arr-an-a" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#38bdf8" />
              </marker>
              <marker id="arr-an-b" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#a78bfa" />
              </marker>
              <marker id="arr-an-r" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#34d399" />
              </marker>
            </defs>

            {/* Base line */}
            <line x1="20" y1={cy} x2="300" y2={cy} stroke="rgba(255,255,255,0.1)" strokeWidth="1" strokeDasharray="3 3" />
            <circle cx={cx} cy={cy} r="3" fill="#ffffff" />
            <text x={cx - 14} y={cy + 14} fill="rgba(255,255,255,0.4)" fontSize="10" fontFamily="monospace">O</text>

            {/* Vector A */}
            <line
              x1={cx}
              y1={cy}
              x2={cx + ax}
              y2={cy}
              stroke="#38bdf8"
              strokeWidth="2.5"
              markerEnd="url(#arr-an-a)"
            />
            <text x={cx + ax / 2 - 10} y={cy + 16} fill="#38bdf8" fontSize="11" fontWeight="bold">
              A ({aMag})
            </text>

            {/* Vector B from common tail O */}
            <line
              x1={cx}
              y1={cy}
              x2={cx + bx}
              y2={cy + by}
              stroke="#a78bfa"
              strokeWidth="2.5"
              markerEnd="url(#arr-an-b)"
            />
            <text x={cx + bx / 2 - 14} y={cy + by / 2 - 6} fill="#a78bfa" fontSize="11" fontWeight="bold">
              B ({bMag})
            </text>

            {/* Dotted Parallelogram Guides */}
            <line x1={cx + ax} y1={cy} x2={cx + rx} y2={cy + ry} stroke="rgba(255,255,255,0.25)" strokeDasharray="3 3" />
            <line x1={cx + bx} y1={cy + by} x2={cx + rx} y2={cy + ry} stroke="rgba(255,255,255,0.25)" strokeDasharray="3 3" />

            {/* Resultant Vector R */}
            {rMag > 0.1 && (
              <line
                x1={cx}
                y1={cy}
                x2={cx + rx}
                y2={cy + ry}
                stroke="#34d399"
                strokeWidth="3.5"
                markerEnd="url(#arr-an-r)"
              />
            )}
            <text x={cx + rx / 2 - 10} y={cy + ry / 2 - 8} fill="#34d399" fontSize="11" fontWeight="bold">
              R ({rMag.toFixed(2)})
            </text>
          </svg>
        </div>

        {/* Sliders & Math Calculations */}
        <div className="space-y-3 p-3.5 rounded-xl bg-white/[0.02] border border-white/5 text-xs">
          <div className="space-y-1">
            <div className="flex justify-between text-white/70">
              <span>Angle Between A and B (θ):</span>
              <span className="font-mono text-emerald-400 font-bold">{thetaDeg}°</span>
            </div>
            <input
              type="range"
              min="0"
              max="180"
              step="5"
              value={thetaDeg}
              onChange={(e) => setThetaDeg(parseInt(e.target.value, 10))}
              className="w-full accent-emerald-400"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-1">
              <div className="flex justify-between text-white/70">
                <span>Magnitude A:</span>
                <span className="font-mono text-cyan-300 font-bold">{aMag.toFixed(1)}</span>
              </div>
              <input
                type="range"
                min="1"
                max="8"
                step="0.5"
                value={aMag}
                onChange={(e) => setAMag(parseFloat(e.target.value))}
                className="w-full accent-cyan-400"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-white/70">
                <span>Magnitude B:</span>
                <span className="font-mono text-purple-300 font-bold">{bMag.toFixed(1)}</span>
              </div>
              <input
                type="range"
                min="1"
                max="8"
                step="0.5"
                value={bMag}
                onChange={(e) => setBMag(parseFloat(e.target.value))}
                className="w-full accent-purple-400"
              />
            </div>
          </div>

          {/* Analytical Calculation Output */}
          <div className="p-3 rounded-lg bg-emerald-950/20 border border-emerald-500/20 space-y-2">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-white/60">Magnitude Formula:</span>
              <span className="text-emerald-300 font-bold">R = {rMag.toFixed(2)} units</span>
            </div>
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-white/60">Orientation with A (α):</span>
              <span className="text-cyan-300 font-bold">
                {isZeroVector ? 'Undefined (Zero Vector 0)' : `α = ${alphaDeg.toFixed(1)}°`}
              </span>
            </div>
            <div className="flex items-center justify-between text-[11px] font-mono text-white/40 pt-1 border-t border-emerald-500/20">
              <span>R_min = {rMin}</span>
              <span>Range: [{rMin}, {rMax}]</span>
              <span>R_max = {rMax}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
