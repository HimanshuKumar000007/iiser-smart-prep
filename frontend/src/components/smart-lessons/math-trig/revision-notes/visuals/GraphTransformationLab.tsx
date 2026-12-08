import React, { useState } from 'react';
import { InlineMath } from '../../MathView';

export const GraphTransformationLab: React.FC = () => {
  const [A, setA] = useState<number>(2);
  const [B, setB] = useState<number>(2);
  const [C, setC] = useState<number>(0);
  const [D, setD] = useState<number>(0);

  const amplitude = Math.abs(A);
  const period = (2 * Math.PI) / Math.abs(B);
  const phaseShift = -C / B;
  const rangeMin = D - amplitude;
  const rangeMax = D + amplitude;

  // SVG Geometry
  const svgW = 340;
  const svgH = 200;
  const cx = svgW / 2;
  const cy = svgH / 2;
  const scaleX = (svgW - 40) / (4 * Math.PI); // [-2pi, 2pi]
  const scaleY = 24; // 1 unit = 24px

  const toSvgX = (x: number) => cx + x * scaleX;
  const toSvgY = (y: number) => cy - y * scaleY;

  // Base curve points (y = sin x)
  const basePoints: string[] = [];
  const transPoints: string[] = [];
  const steps = 140;

  for (let i = 0; i <= steps; i++) {
    const x = -2 * Math.PI + (i / steps) * (4 * Math.PI);
    const yBase = Math.sin(x);
    const yTrans = A * Math.sin(B * x + C) + D;

    basePoints.push(`${i === 0 ? 'M' : 'L'} ${toSvgX(x).toFixed(1)} ${toSvgY(yBase).toFixed(1)}`);
    transPoints.push(`${i === 0 ? 'M' : 'L'} ${toSvgX(x).toFixed(1)} ${toSvgY(yTrans).toFixed(1)}`);
  }

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#060916] border border-white/10 space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 font-bold block">
            Transformation Studio
          </span>
          <h4 className="text-sm sm:text-base font-bold text-white">
            Amplitude, Period, Phase & Midline Lab: y = A sin(Bx + C) + D
          </h4>
        </div>
        <div className="text-xs font-mono text-amber-300 font-bold px-2 py-0.5 rounded bg-white/5 border border-white/10">
          <InlineMath math={`y = ${A}\\sin(${B}x ${C >= 0 ? '+' : ''}${C.toFixed(2)}) ${D >= 0 ? '+' : ''}${D}`} />
        </div>
      </div>

      {/* Sliders Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
        <div className="space-y-1 bg-white/5 p-2 rounded-lg">
          <div className="flex justify-between">
            <span className="text-white/60">Amp |A|:</span>
            <span className="text-amber-300 font-bold">{A}</span>
          </div>
          <input
            type="range"
            min="0.5"
            max="3"
            step="0.5"
            value={A}
            onChange={(e) => setA(parseFloat(e.target.value))}
            className="w-full accent-amber-400 bg-white/10 h-1.5 rounded cursor-pointer"
          />
        </div>

        <div className="space-y-1 bg-white/5 p-2 rounded-lg">
          <div className="flex justify-between">
            <span className="text-white/60">Freq B:</span>
            <span className="text-cyan-300 font-bold">{B}</span>
          </div>
          <input
            type="range"
            min="0.5"
            max="4"
            step="0.5"
            value={B}
            onChange={(e) => setB(parseFloat(e.target.value))}
            className="w-full accent-cyan-400 bg-white/10 h-1.5 rounded cursor-pointer"
          />
        </div>

        <div className="space-y-1 bg-white/5 p-2 rounded-lg">
          <div className="flex justify-between">
            <span className="text-white/60">Phase C:</span>
            <span className="text-pink-300 font-bold">{C.toFixed(2)}</span>
          </div>
          <input
            type="range"
            min="-3.14"
            max="3.14"
            step="0.78"
            value={C}
            onChange={(e) => setC(parseFloat(e.target.value))}
            className="w-full accent-pink-400 bg-white/10 h-1.5 rounded cursor-pointer"
          />
        </div>

        <div className="space-y-1 bg-white/5 p-2 rounded-lg">
          <div className="flex justify-between">
            <span className="text-white/60">Shift D:</span>
            <span className="text-emerald-300 font-bold">{D}</span>
          </div>
          <input
            type="range"
            min="-2"
            max="2"
            step="0.5"
            value={D}
            onChange={(e) => setD(parseFloat(e.target.value))}
            className="w-full accent-emerald-400 bg-white/10 h-1.5 rounded cursor-pointer"
          />
        </div>
      </div>

      {/* SVG Plot */}
      <div className="bg-[#090D22] p-3 rounded-xl border border-white/10 flex flex-col items-center">
        <svg viewBox={`0 0 ${svgW} ${svgH}`} className="w-full h-44 select-none">
          <line x1="15" y1={cy} x2={svgW - 15} y2={cy} stroke="#ffffff" strokeOpacity="0.2" strokeWidth="1.2" />
          <line x1={cx} y1="15" x2={cx} y2={svgH - 15} stroke="#ffffff" strokeOpacity="0.2" strokeWidth="1.2" />

          {/* Midline y = D */}
          <line
            x1="15"
            y1={toSvgY(D)}
            x2={svgW - 15}
            y2={toSvgY(D)}
            stroke="#10B981"
            strokeWidth="1.2"
            strokeDasharray="3 3"
          />

          {/* Base sin curve */}
          <path d={basePoints.join(' ')} fill="none" stroke="#ffffff" strokeOpacity="0.2" strokeWidth="1.2" strokeDasharray="3 3" />

          {/* Transformed Curve */}
          <path d={transPoints.join(' ')} fill="none" stroke="#F59E0B" strokeWidth="2.5" />
        </svg>

        <div className="w-full flex items-center justify-between text-[10.5px] font-mono text-white/50 px-2 pt-1">
          <span className="flex items-center gap-1.5 text-white/50">
            <span className="w-2.5 h-0.5 border-t border-white/50 border-dashed inline-block" /> Base sin x
          </span>
          <span className="flex items-center gap-1.5 text-emerald-400">
            <span className="w-2.5 h-0.5 border-t border-emerald-400 border-dashed inline-block" /> Midline y = {D}
          </span>
          <span className="flex items-center gap-1.5 text-amber-400 font-bold">
            <span className="w-2.5 h-0.5 bg-amber-400 inline-block" /> Transformed
          </span>
        </div>
      </div>

      {/* Parameter Diagnostics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono text-xs">
        <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-center">
          <span className="text-[10px] text-white/50 block">Amplitude</span>
          <span className="text-amber-300 font-bold text-sm">{amplitude}</span>
          <span className="text-[9.5px] text-white/40 block">|A|</span>
        </div>

        <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-center">
          <span className="text-[10px] text-white/50 block">Period (T)</span>
          <span className="text-cyan-300 font-bold text-sm">
            <InlineMath math={`\\frac{2\\pi}{${B}}`} />
          </span>
          <span className="text-[9.5px] text-white/40 block">≈ {period.toFixed(2)} rad</span>
        </div>

        <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-center">
          <span className="text-[10px] text-white/50 block">Phase Shift</span>
          <span className="text-pink-300 font-bold text-sm">{phaseShift.toFixed(2)}</span>
          <span className="text-[9.5px] text-white/40 block">−C/B (Horiz shift)</span>
        </div>

        <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-center">
          <span className="text-[10px] text-white/50 block">Range [Min, Max]</span>
          <span className="text-emerald-300 font-bold text-sm">[{rangeMin}, {rangeMax}]</span>
          <span className="text-[9.5px] text-white/40 block">D ± |A|</span>
        </div>
      </div>
    </div>
  );
};
