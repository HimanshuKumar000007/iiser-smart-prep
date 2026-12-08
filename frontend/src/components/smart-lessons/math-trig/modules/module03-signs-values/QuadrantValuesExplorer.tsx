import { useState } from 'react';
import { Compass, RefreshCw } from 'lucide-react';
import { InlineMath } from '../../MathView';

export function QuadrantValuesExplorer() {
  const [selectedAngle, setSelectedAngle] = useState<number>(150);

  const rad = (selectedAngle * Math.PI) / 180;
  const sinVal = Math.sin(rad);
  const cosVal = Math.cos(rad);
  const tanVal = Math.abs(cosVal) < 1e-6 ? null : Math.tan(rad);

  // Reference angle calculation
  const mod360 = ((selectedAngle % 360) + 360) % 360;
  let refAngle = 0;
  let quadrantName = 'Quadrant I';
  let astcRule = 'All Positive (A)';

  if (mod360 >= 0 && mod360 <= 90) {
    refAngle = mod360;
    quadrantName = 'Quadrant I';
    astcRule = 'All (A) positive';
  } else if (mod360 > 90 && mod360 <= 180) {
    refAngle = 180 - mod360;
    quadrantName = 'Quadrant II';
    astcRule = 'Sine (S) & Cosecant positive';
  } else if (mod360 > 180 && mod360 <= 270) {
    refAngle = mod360 - 180;
    quadrantName = 'Quadrant III';
    astcRule = 'Tangent (T) & Cotangent positive';
  } else {
    refAngle = 360 - mod360;
    quadrantName = 'Quadrant IV';
    astcRule = 'Cosine (C) & Secant positive';
  }

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-white/10 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold block">
            Laboratory 03 • Quadrants &amp; Allied Angles
          </span>
          <h4 className="text-sm sm:text-base font-bold text-white font-heading">
            ASTC Quadrant Signs &amp; Reference Angle Calculator
          </h4>
        </div>
        <button
          onClick={() => setSelectedAngle(150)}
          className="self-start sm:self-auto px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-white/60 hover:text-white text-xs font-mono flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Reset 150°</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
        {/* ASTC 4-Quadrant Visual Grid */}
        <div className="md:col-span-5 grid grid-cols-2 gap-2 text-center font-mono">
          <div className={`p-3 rounded-xl border transition-all ${quadrantName === 'Quadrant II' ? 'bg-amber-500/20 border-amber-500 shadow-md' : 'bg-black/30 border-white/5'}`}>
            <span className="text-[10px] text-amber-300 font-bold block">QUADRANT II (S)</span>
            <span className="text-xs font-bold text-emerald-400">+ sin, csc</span>
            <span className="text-[10px] text-rose-400 block">- cos, tan, sec, cot</span>
            <span className="text-[9px] text-white/40 block mt-1">θ_ref = 180° - θ</span>
          </div>

          <div className={`p-3 rounded-xl border transition-all ${quadrantName === 'Quadrant I' ? 'bg-amber-500/20 border-amber-500 shadow-md' : 'bg-black/30 border-white/5'}`}>
            <span className="text-[10px] text-amber-300 font-bold block">QUADRANT I (A)</span>
            <span className="text-xs font-bold text-emerald-400">All 6 Positive</span>
            <span className="text-[10px] text-emerald-300 block">+ sin, cos, tan...</span>
            <span className="text-[9px] text-white/40 block mt-1">θ_ref = θ</span>
          </div>

          <div className={`p-3 rounded-xl border transition-all ${quadrantName === 'Quadrant III' ? 'bg-amber-500/20 border-amber-500 shadow-md' : 'bg-black/30 border-white/5'}`}>
            <span className="text-[10px] text-amber-300 font-bold block">QUADRANT III (T)</span>
            <span className="text-xs font-bold text-emerald-400">+ tan, cot</span>
            <span className="text-[10px] text-rose-400 block">- sin, cos, sec, csc</span>
            <span className="text-[9px] text-white/40 block mt-1">θ_ref = θ - 180°</span>
          </div>

          <div className={`p-3 rounded-xl border transition-all ${quadrantName === 'Quadrant IV' ? 'bg-amber-500/20 border-amber-500 shadow-md' : 'bg-black/30 border-white/5'}`}>
            <span className="text-[10px] text-amber-300 font-bold block">QUADRANT IV (C)</span>
            <span className="text-xs font-bold text-emerald-400">+ cos, sec</span>
            <span className="text-[10px] text-rose-400 block">- sin, tan, cot, csc</span>
            <span className="text-[9px] text-white/40 block mt-1">θ_ref = 360° - θ</span>
          </div>
        </div>

        {/* Angle Selection & Analysis */}
        <div className="md:col-span-7 space-y-3">
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-white/70">Test Angle:</span>
              <span className="text-amber-300 font-bold font-heading">{selectedAngle}° ({quadrantName})</span>
            </div>
            <input
              type="range"
              min="0"
              max="360"
              step="15"
              value={selectedAngle}
              onChange={(e) => setSelectedAngle(parseInt(e.target.value, 10))}
              className="w-full accent-amber-500 cursor-pointer h-1.5 bg-white/10 rounded-lg"
            />
            <div className="flex gap-1 pt-1 overflow-x-auto no-scrollbar">
              {[30, 45, 60, 120, 135, 150, 210, 225, 240, 300, 315, 330].map((ang) => (
                <button
                  key={ang}
                  onClick={() => setSelectedAngle(ang)}
                  className={`px-2 py-0.5 rounded text-[10px] font-mono transition-all shrink-0 cursor-pointer ${
                    selectedAngle === ang ? 'bg-amber-500 text-black font-bold' : 'bg-white/5 text-white/60 hover:text-white'
                  }`}
                >
                  {ang}°
                </button>
              ))}
            </div>
          </div>

          {/* Reference Angle & Allied Angle Formula */}
          <div className="p-3 rounded-xl bg-black/40 border border-white/5 font-mono text-xs space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-white/50">Reference Angle (Acute):</span>
              <span className="text-cyan-300 font-bold">{refAngle}°</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-white/50">ASTC Mnemonic Sign Rule:</span>
              <span className="text-amber-300 font-bold">{astcRule}</span>
            </div>
            <div className="pt-1.5 border-t border-white/5 grid grid-cols-3 gap-2 text-center text-[11px]">
              <div>
                <span className="text-white/40 block">sin({selectedAngle}°)</span>
                <span className="text-emerald-300 font-bold">{sinVal >= 0 ? '+' : ''}{sinVal.toFixed(3)}</span>
              </div>
              <div>
                <span className="text-white/40 block">cos({selectedAngle}°)</span>
                <span className="text-cyan-300 font-bold">{cosVal >= 0 ? '+' : ''}{cosVal.toFixed(3)}</span>
              </div>
              <div>
                <span className="text-white/40 block">tan({selectedAngle}°)</span>
                <span className="text-amber-300 font-bold">{tanVal !== null ? (tanVal >= 0 ? '+' : '') + tanVal.toFixed(3) : 'Undefined'}</span>
              </div>
            </div>
          </div>

          <div className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/20 text-[11px] text-amber-200">
            <strong>Reduction Formula:</strong> In {quadrantName}, evaluating <InlineMath math={`\\sin(${selectedAngle}^\\circ)`} /> reduces to sign &times; <InlineMath math={`\\sin(${refAngle}^\\circ)`} />!
          </div>
        </div>
      </div>
    </div>
  );
}
