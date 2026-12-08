import { useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';

export function ExpressionTransformationStudio() {
  const [coeffA, setCoeffA] = useState<number>(3);
  const [coeffB, setCoeffB] = useState<number>(4);

  // Linear combination: a sin x + b cos x = R sin(x + phi)
  const amplitudeR = Math.sqrt(coeffA * coeffA + coeffB * coeffB);
  // phi = atan2(b, a)
  const phiRad = Math.atan2(coeffB, coeffA);
  const phiDeg = (phiRad * 180) / Math.PI;

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-white/10 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold block">
            Laboratory 07 • Expression Transformation &amp; Extrema
          </span>
          <h4 className="text-sm sm:text-base font-bold text-white font-heading">
            Amplitude–Phase Form: a sin x + b cos x &rarr; R sin(x + φ)
          </h4>
        </div>
        <button
          onClick={() => {
            setCoeffA(3);
            setCoeffB(4);
          }}
          className="self-start sm:self-auto px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-white/60 hover:text-white text-xs font-mono flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Reset (3, 4)</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Coefficient a */}
        <div className="space-y-1.5 p-3 rounded-xl bg-black/40 border border-white/5">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-cyan-300 font-bold">Coefficient a (sin x):</span>
            <span className="text-white font-bold">{coeffA}</span>
          </div>
          <input
            type="range"
            min="-10"
            max="10"
            step="1"
            value={coeffA}
            onChange={(e) => setCoeffA(parseInt(e.target.value, 10))}
            className="w-full accent-cyan-500 cursor-pointer h-1.5 bg-white/10 rounded-lg"
          />
        </div>

        {/* Coefficient b */}
        <div className="space-y-1.5 p-3 rounded-xl bg-black/40 border border-white/5">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-amber-300 font-bold">Coefficient b (cos x):</span>
            <span className="text-white font-bold">{coeffB}</span>
          </div>
          <input
            type="range"
            min="-10"
            max="10"
            step="1"
            value={coeffB}
            onChange={(e) => setCoeffB(parseInt(e.target.value, 10))}
            className="w-full accent-amber-500 cursor-pointer h-1.5 bg-white/10 rounded-lg"
          />
        </div>
      </div>

      {/* Formula Transformation Card */}
      <div className="p-4 rounded-xl bg-[#060916] border border-white/10 font-mono text-xs space-y-2 text-center">
        <span className="text-white/40 uppercase tracking-wider text-[10px] block font-bold">Single Sinusoid Transformation</span>
        <div className="text-sm sm:text-base text-amber-300 font-bold">
          {coeffA} sin x + {coeffB >= 0 ? `+ ${coeffB}` : `${coeffB}`} cos x = {amplitudeR.toFixed(2)} sin(x {phiDeg >= 0 ? `+ ${phiDeg.toFixed(1)}°` : `- ${Math.abs(phiDeg).toFixed(1)}°`})
        </div>
      </div>

      {/* Extrema Panels */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center font-mono text-xs">
        <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
          <span className="text-[10px] text-emerald-300 uppercase block">Maximum Value</span>
          <span className="text-lg font-bold text-emerald-400">+{amplitudeR.toFixed(3)}</span>
          <span className="text-[9px] text-white/40 block mt-0.5">+√(a² + b²)</span>
        </div>

        <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20">
          <span className="text-[10px] text-rose-300 uppercase block">Minimum Value</span>
          <span className="text-lg font-bold text-rose-400">-{amplitudeR.toFixed(3)}</span>
          <span className="text-[9px] text-white/40 block mt-0.5">-√(a² + b²)</span>
        </div>

        <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/20">
          <span className="text-[10px] text-cyan-300 uppercase block">Phase Shift (φ)</span>
          <span className="text-lg font-bold text-cyan-400">{phiDeg.toFixed(1)}°</span>
          <span className="text-[9px] text-white/40 block mt-0.5">tan φ = b / a</span>
        </div>
      </div>
    </div>
  );
}
