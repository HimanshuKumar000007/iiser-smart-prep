import { useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';

export function AdvancedGraphingStudio() {
  const [fn, setFn] = useState<'sin' | 'cos' | 'tan'>('sin');
  const [amp, setAmp] = useState<number>(1);
  const [freqB, setFreqB] = useState<number>(1);
  const [phaseC, setPhaseC] = useState<number>(0);
  const [vertD, setVertD] = useState<number>(0);

  const period = fn === 'tan' ? (Math.PI / Math.abs(freqB)).toFixed(2) : ((2 * Math.PI) / Math.abs(freqB)).toFixed(2);
  const phaseShift = (-phaseC / freqB).toFixed(2);
  const rangeMin = fn === 'tan' ? '-∞' : (vertD - Math.abs(amp)).toFixed(2);
  const rangeMax = fn === 'tan' ? '+∞' : (vertD + Math.abs(amp)).toFixed(2);

  // Generate SVG curve points
  const width = 360;
  const height = 180;
  const originX = width / 2;
  const originY = height / 2;
  const scaleX = 25; // pixels per radian
  const scaleY = 30; // pixels per unit

  const points: string[] = [];
  const step = 2; // px
  for (let px = 0; px <= width; px += step) {
    const xRad = (px - originX) / scaleX;
    let yVal = 0;
    if (fn === 'sin') {
      yVal = amp * Math.sin(freqB * xRad + phaseC) + vertD;
    } else if (fn === 'cos') {
      yVal = amp * Math.cos(freqB * xRad + phaseC) + vertD;
    } else {
      const tanRaw = Math.tan(freqB * xRad + phaseC);
      if (Math.abs(tanRaw) > 4) {
        // Asymptote break
        continue;
      }
      yVal = amp * tanRaw + vertD;
    }

    const py = originY - yVal * scaleY;
    if (py >= 0 && py <= height) {
      points.push(`${px},${py.toFixed(1)}`);
    }
  }

  const polylineStr = points.join(' ');

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-white/10 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold block">
            Laboratory 12 • Function Graphing Studio
          </span>
          <h4 className="text-sm sm:text-base font-bold text-white font-heading">
            Advanced Waveform Studio: y = A {fn}(Bx + C) + D
          </h4>
        </div>
        <button
          onClick={() => {
            setFn('sin');
            setAmp(1);
            setFreqB(1);
            setPhaseC(0);
            setVertD(0);
          }}
          className="self-start sm:self-auto px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-white/60 hover:text-white text-xs font-mono flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Reset Parent</span>
        </button>
      </div>

      {/* Function Type Selector */}
      <div className="flex gap-2">
        {(['sin', 'cos', 'tan'] as const).map((t) => (
          <button
            key={t}
            onClick={() => setFn(t)}
            className={`px-4 py-1.5 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer ${
              fn === t ? 'bg-amber-500 text-black shadow-md' : 'bg-white/5 text-white/60 hover:text-white'
            }`}
          >
            {t}(x)
          </button>
        ))}
      </div>

      {/* Interactive SVG Plot */}
      <div className="p-3 rounded-xl bg-black/50 border border-white/10 overflow-hidden">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full aspect-[2/1]">
          {/* Axes */}
          <line x1={0} y1={originY} x2={width} y2={originY} stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
          <line x1={originX} y1={0} x2={originX} y2={height} stroke="rgba(255,255,255,0.25)" strokeWidth="1" />

          {/* Vertical axis ticks */}
          <line x1={originX - 4} y1={originY - scaleY} x2={originX + 4} y2={originY - scaleY} stroke="rgba(255,255,255,0.4)" />
          <line x1={originX - 4} y1={originY + scaleY} x2={originX + 4} y2={originY + scaleY} stroke="rgba(255,255,255,0.4)" />
          <text x={originX + 6} y={originY - scaleY + 3} fill="rgba(255,255,255,0.4)" fontSize="8" fontFamily="monospace">+1</text>
          <text x={originX + 6} y={originY + scaleY + 3} fill="rgba(255,255,255,0.4)" fontSize="8" fontFamily="monospace">-1</text>

          {/* Radians tick marks on x axis */}
          <line x1={originX + Math.PI * scaleX} y1={originY - 3} x2={originX + Math.PI * scaleX} y2={originY + 3} stroke="rgba(255,255,255,0.3)" />
          <text x={originX + Math.PI * scaleX - 4} y={originY + 12} fill="rgba(255,255,255,0.4)" fontSize="8" fontFamily="monospace">π</text>

          <line x1={originX + 2 * Math.PI * scaleX} y1={originY - 3} x2={originX + 2 * Math.PI * scaleX} y2={originY + 3} stroke="rgba(255,255,255,0.3)" />
          <text x={originX + 2 * Math.PI * scaleX - 6} y={originY + 12} fill="rgba(255,255,255,0.4)" fontSize="8" fontFamily="monospace">2π</text>

          {/* Transformed Curve */}
          <polyline
            fill="none"
            stroke="#f59e0b"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={polylineStr}
          />
        </svg>
      </div>

      {/* Sliders Grid: A, B, C, D */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-xs">
        <div className="p-2.5 rounded-xl bg-black/40 border border-white/5 space-y-1">
          <div className="flex justify-between">
            <span className="text-white/60">Amp (A):</span>
            <span className="text-amber-300 font-bold">{amp}</span>
          </div>
          <input
            type="range"
            min="0.5"
            max="3"
            step="0.5"
            value={amp}
            onChange={(e) => setAmp(parseFloat(e.target.value))}
            className="w-full accent-amber-500 cursor-pointer h-1.5 bg-white/10 rounded-lg"
          />
        </div>

        <div className="p-2.5 rounded-xl bg-black/40 border border-white/5 space-y-1">
          <div className="flex justify-between">
            <span className="text-white/60">Freq (B):</span>
            <span className="text-cyan-300 font-bold">{freqB}</span>
          </div>
          <input
            type="range"
            min="0.5"
            max="3"
            step="0.5"
            value={freqB}
            onChange={(e) => setFreqB(parseFloat(e.target.value))}
            className="w-full accent-cyan-500 cursor-pointer h-1.5 bg-white/10 rounded-lg"
          />
        </div>

        <div className="p-2.5 rounded-xl bg-black/40 border border-white/5 space-y-1">
          <div className="flex justify-between">
            <span className="text-white/60">Phase (C):</span>
            <span className="text-purple-300 font-bold">{phaseC}</span>
          </div>
          <input
            type="range"
            min="-3.14"
            max="3.14"
            step="0.5"
            value={phaseC}
            onChange={(e) => setPhaseC(parseFloat(e.target.value))}
            className="w-full accent-purple-500 cursor-pointer h-1.5 bg-white/10 rounded-lg"
          />
        </div>

        <div className="p-2.5 rounded-xl bg-black/40 border border-white/5 space-y-1">
          <div className="flex justify-between">
            <span className="text-white/60">Shift (D):</span>
            <span className="text-emerald-300 font-bold">{vertD}</span>
          </div>
          <input
            type="range"
            min="-2"
            max="2"
            step="0.5"
            value={vertD}
            onChange={(e) => setVertD(parseFloat(e.target.value))}
            className="w-full accent-emerald-500 cursor-pointer h-1.5 bg-white/10 rounded-lg"
          />
        </div>
      </div>

      {/* Mathematical Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono text-center text-xs">
        <div className="p-2 rounded-xl bg-white/[0.02] border border-white/5">
          <span className="text-[10px] text-white/40 block">Period T</span>
          <span className="text-cyan-300 font-bold">{period} rad</span>
        </div>
        <div className="p-2 rounded-xl bg-white/[0.02] border border-white/5">
          <span className="text-[10px] text-white/40 block">Phase Shift</span>
          <span className="text-purple-300 font-bold">{phaseShift} rad</span>
        </div>
        <div className="p-2 rounded-xl bg-white/[0.02] border border-white/5">
          <span className="text-[10px] text-white/40 block">Range Min</span>
          <span className="text-rose-300 font-bold">{rangeMin}</span>
        </div>
        <div className="p-2 rounded-xl bg-white/[0.02] border border-white/5">
          <span className="text-[10px] text-white/40 block">Range Max</span>
          <span className="text-emerald-300 font-bold">{rangeMax}</span>
        </div>
      </div>
    </div>
  );
}
