import React, { useState } from 'react';
import { InlineMath } from '../../MathView';

type ReflFn = 'sin' | 'cos' | 'tan';

export const InverseReflectionLab: React.FC = () => {
  const [fn, setFn] = useState<ReflFn>('sin');
  const [tVal, setTVal] = useState<number>(0.6); // parameter along domain

  // Range and domain definitions for base function
  let minT = -Math.PI / 2;
  let maxT = Math.PI / 2;
  if (fn === 'cos') {
    minT = 0;
    maxT = Math.PI;
  } else if (fn === 'tan') {
    minT = -1.25;
    maxT = 1.25;
  }

  const baseEval = (t: number) => {
    if (fn === 'sin') return Math.sin(t);
    if (fn === 'cos') return Math.cos(t);
    return Math.tan(t);
  };

  const pointBaseX = tVal;
  const pointBaseY = baseEval(tVal);
  const pointInvX = pointBaseY;
  const pointInvY = pointBaseX;

  // SVG parameters
  const svgW = 320;
  const svgH = 220;
  const cx = svgW / 2;
  const cy = svgH / 2;
  const scale = 40; // 1 unit = 40px

  const toSvgX = (x: number) => cx + x * scale;
  const toSvgY = (y: number) => cy - y * scale;

  // Generate curves
  const baseCurve: string[] = [];
  const invCurve: string[] = [];
  const steps = 60;

  for (let i = 0; i <= steps; i++) {
    const t = minT + (i / steps) * (maxT - minT);
    const yB = baseEval(t);

    baseCurve.push(`${i === 0 ? 'M' : 'L'} ${toSvgX(t).toFixed(1)} ${toSvgY(yB).toFixed(1)}`);
    invCurve.push(`${i === 0 ? 'M' : 'L'} ${toSvgX(yB).toFixed(1)} ${toSvgY(t).toFixed(1)}`);
  }

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#060916] border border-white/10 space-y-4">
      {/* Header & Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 font-bold block">
            Geometric Inverse Lab
          </span>
          <h4 className="text-sm sm:text-base font-bold text-white">
            Reflection Across y = x & Domain-Range Inversion
          </h4>
        </div>
        <div className="flex items-center gap-1 font-mono text-xs">
          <button
            onClick={() => { setFn('sin'); setTVal(0.6); }}
            className={`px-2 py-0.5 rounded transition-all ${
              fn === 'sin' ? 'bg-amber-500 text-black font-bold' : 'bg-white/5 text-white/70 hover:bg-white/10'
            }`}
          >
            sin ↔ sin⁻¹
          </button>
          <button
            onClick={() => { setFn('cos'); setTVal(1.0); }}
            className={`px-2 py-0.5 rounded transition-all ${
              fn === 'cos' ? 'bg-amber-500 text-black font-bold' : 'bg-white/5 text-white/70 hover:bg-white/10'
            }`}
          >
            cos ↔ cos⁻¹
          </button>
          <button
            onClick={() => { setFn('tan'); setTVal(0.6); }}
            className={`px-2 py-0.5 rounded transition-all ${
              fn === 'tan' ? 'bg-amber-500 text-black font-bold' : 'bg-white/5 text-white/70 hover:bg-white/10'
            }`}
          >
            tan ↔ tan⁻¹
          </button>
        </div>
      </div>

      {/* Slider for point */}
      <div className="space-y-1 font-mono text-xs">
        <div className="flex justify-between">
          <span className="text-white/70">Point Parameter t on Base Function:</span>
          <span className="text-amber-300 font-bold">t = {tVal.toFixed(2)} rad</span>
        </div>
        <input
          type="range"
          min={minT}
          max={maxT}
          step="0.05"
          value={tVal}
          onChange={(e) => setTVal(parseFloat(e.target.value))}
          className="w-full accent-amber-400 bg-white/10 h-1.5 rounded cursor-pointer"
        />
      </div>

      {/* Canvas */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
        <div className="md:col-span-7 bg-[#090D22] p-3 rounded-xl border border-white/10 flex flex-col items-center">
          <svg viewBox={`0 0 ${svgW} ${svgH}`} className="w-full h-44 select-none">
            {/* Coordinate Axes */}
            <line x1="20" y1={cy} x2={svgW - 20} y2={cy} stroke="#ffffff" strokeOpacity="0.2" strokeWidth="1.2" />
            <line x1={cx} y1="20" x2={cx} y2={svgH - 20} stroke="#ffffff" strokeOpacity="0.2" strokeWidth="1.2" />

            {/* Line y = x */}
            <line x1={toSvgX(-2.5)} y1={toSvgY(-2.5)} x2={toSvgX(2.5)} y2={toSvgY(2.5)} stroke="#ffffff" strokeOpacity="0.2" strokeDasharray="3 3" />
            <text x={toSvgX(2.2)} y={toSvgY(2.2) - 6} fill="#ffffff" fillOpacity="0.4" fontSize="9" fontFamily="monospace">y = x</text>

            {/* Base function curve (cyan) */}
            <path d={baseCurve.join(' ')} fill="none" stroke="#06B6D4" strokeWidth="2.2" />

            {/* Inverse function curve (amber) */}
            <path d={invCurve.join(' ')} fill="none" stroke="#F59E0B" strokeWidth="2.5" />

            {/* Reflection connecting line */}
            <line
              x1={toSvgX(pointBaseX)}
              y1={toSvgY(pointBaseY)}
              x2={toSvgX(pointInvX)}
              y2={toSvgY(pointInvY)}
              stroke="#A855F7"
              strokeWidth="1.2"
              strokeDasharray="2 2"
            />

            {/* Base point */}
            <circle cx={toSvgX(pointBaseX)} cy={toSvgY(pointBaseY)} r="4.5" fill="#22D3EE" />

            {/* Reflected inverse point */}
            <circle cx={toSvgX(pointInvX)} cy={toSvgY(pointInvY)} r="5" fill="#FBBF24" stroke="#ffffff" strokeWidth="1.5" />
          </svg>

          <div className="w-full flex justify-between text-[10.5px] font-mono text-white/60 px-2 pt-1">
            <span className="flex items-center gap-1 text-cyan-400">
              <span className="w-2.5 h-0.5 bg-cyan-400 inline-block" /> Base f(x)
            </span>
            <span className="flex items-center gap-1 text-amber-400 font-bold">
              <span className="w-2.5 h-0.5 bg-amber-400 inline-block" /> Inverse f⁻¹(x)
            </span>
          </div>
        </div>

        {/* Reflection Point Diagnostic */}
        <div className="md:col-span-5 space-y-2 font-mono text-xs">
          <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-2">
            <span className="text-amber-400 font-bold block text-[11px]">
              Coordinate Swap: (a, b) ↔ (b, a)
            </span>
            <div className="space-y-1 text-white/80 text-[11px]">
              <div>
                • Base Point on <InlineMath math={fn} />:
                <div className="text-cyan-300 font-bold">({pointBaseX.toFixed(2)}, {pointBaseY.toFixed(2)})</div>
              </div>
              <div>
                • Reflected Point on <InlineMath math={`${fn}^{-1}`} />:
                <div className="text-amber-300 font-bold">({pointInvX.toFixed(2)}, {pointInvY.toFixed(2)})</div>
              </div>
            </div>
          </div>

          <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-[10.5px] text-white/60">
            <strong>Key Insight:</strong> The domain and range exchange roles completely. A function must be strictly monotonic (one-to-one) on its restricted domain for its inverse reflection to satisfy the vertical line test!
          </div>
        </div>
      </div>
    </div>
  );
};
