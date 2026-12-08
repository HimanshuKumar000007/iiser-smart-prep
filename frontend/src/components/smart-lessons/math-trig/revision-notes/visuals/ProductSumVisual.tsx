import React, { useState } from 'react';
import { InlineMath } from '../../MathView';

export const ProductSumVisual: React.FC = () => {
  const [f1, setF1] = useState<number>(3); // Frequency 1
  const [f2, setF2] = useState<number>(4); // Frequency 2

  // Sum to product: sin(f1*x) + sin(f2*x) = 2 * sin((f1+f2)/2 * x) * cos((f1-f2)/2 * x)
  const carrierFreq = (f1 + f2) / 2;
  const modFreq = Math.abs(f1 - f2) / 2;

  // Generate wave sample points for SVG
  const points: { x: number; ySum: number; yEnv: number }[] = [];
  const W = 320;
  const H = 160;
  const midY = 80;
  const scaleY = 32;

  for (let i = 0; i <= 200; i++) {
    const t = (i / 200) * 4 * Math.PI; // 0 to 4pi
    const y1 = Math.sin(f1 * t);
    const y2 = Math.sin(f2 * t);
    const sum = y1 + y2;
    const env = 2 * Math.cos(modFreq * t);
    points.push({
      x: (i / 200) * W,
      ySum: midY - sum * scaleY,
      yEnv: midY - Math.abs(env) * scaleY,
    });
  }

  const sumPath = points.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.ySum.toFixed(1)}`).join(' ');
  const envPathPos = points.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.yEnv.toFixed(1)}`).join(' ');
  const envPathNeg = points.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${(2 * midY - p.yEnv).toFixed(1)}`).join(' ');

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#060916] border border-white/10 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 font-bold block">
            Transformation & Superposition Lab
          </span>
          <h4 className="text-sm sm:text-base font-bold text-white">
            Product-to-Sum, Sum-to-Product & Beat Frequency Wave Envelopes
          </h4>
        </div>
      </div>

      {/* Sliders for wave frequencies */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-white/70">Wave 1 Frequency (C):</span>
            <span className="text-cyan-300 font-bold">{f1} rad/s</span>
          </div>
          <input
            type="range"
            min="1"
            max="8"
            step="0.5"
            value={f1}
            onChange={(e) => setF1(parseFloat(e.target.value))}
            className="w-full accent-cyan-400 bg-white/10 h-1.5 rounded-lg cursor-pointer"
          />
        </div>
        <div className="space-y-1">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-white/70">Wave 2 Frequency (D):</span>
            <span className="text-pink-300 font-bold">{f2} rad/s</span>
          </div>
          <input
            type="range"
            min="1"
            max="8"
            step="0.5"
            value={f2}
            onChange={(e) => setF2(parseFloat(e.target.value))}
            className="w-full accent-pink-400 bg-white/10 h-1.5 rounded-lg cursor-pointer"
          />
        </div>
      </div>

      {/* Wave SVG Graph */}
      <div className="bg-[#090D22] p-3 rounded-xl border border-white/10 space-y-2">
        <div className="flex items-center justify-between text-xs font-mono text-white/70 px-1">
          <span>Superposition: <InlineMath math={`\\sin(${f1}t) + \\sin(${f2}t) = 2\\sin(${carrierFreq}t)\\cos(${modFreq.toFixed(1)}t)`} /></span>
          <div className="flex items-center gap-3 text-[10.5px]">
            <span className="flex items-center gap-1 text-amber-400">
              <span className="w-2.5 h-0.5 bg-amber-400 inline-block" /> Carrier Wave
            </span>
            <span className="flex items-center gap-1 text-cyan-400">
              <span className="w-2.5 h-0.5 border-t border-cyan-400 border-dashed inline-block" /> Modulating Envelope
            </span>
          </div>
        </div>

        <svg viewBox="0 0 320 160" className="w-full h-36 select-none">
          <line x1="0" y1={midY} x2={W} y2={midY} stroke="#ffffff" strokeOpacity="0.15" strokeWidth="1" />
          {/* Envelope */}
          <path d={envPathPos} fill="none" stroke="#06B6D4" strokeWidth="1.2" strokeDasharray="3 3" />
          <path d={envPathNeg} fill="none" stroke="#06B6D4" strokeWidth="1.2" strokeDasharray="3 3" />
          {/* Sum wave */}
          <path d={sumPath} fill="none" stroke="#F59E0B" strokeWidth="2" />
        </svg>
      </div>

      {/* Core Identity Reference Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 font-mono text-xs">
        <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-1.5">
          <span className="text-cyan-400 font-bold block text-[11px]">Sum-to-Product (C-D Formulas)</span>
          <div className="space-y-1 text-white/80 text-[11px]">
            <div>• <InlineMath math="\sin C + \sin D = 2\sin\frac{C+D}{2}\cos\frac{C-D}{2}" /></div>
            <div>• <InlineMath math="\sin C - \sin D = 2\cos\frac{C+D}{2}\sin\frac{C-D}{2}" /></div>
            <div>• <InlineMath math="\cos C + \cos D = 2\cos\frac{C+D}{2}\cos\frac{C-D}{2}" /></div>
            <div className="text-rose-300 font-bold">
              • <InlineMath math="\cos C - \cos D = -2\sin\frac{C+D}{2}\sin\frac{C-D}{2} = 2\sin\frac{C+D}{2}\sin\frac{D-C}{2}" />
            </div>
          </div>
        </div>

        <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-1.5">
          <span className="text-pink-400 font-bold block text-[11px]">Product-to-Sum Formulas</span>
          <div className="space-y-1 text-white/80 text-[11px]">
            <div>• <InlineMath math="2\sin A\cos B = \sin(A+B) + \sin(A-B)" /></div>
            <div>• <InlineMath math="2\cos A\sin B = \sin(A+B) - \sin(A-B)" /></div>
            <div>• <InlineMath math="2\cos A\cos B = \cos(A+B) + \cos(A-B)" /></div>
            <div>• <InlineMath math="2\sin A\sin B = \cos(A-B) - \cos(A+B)" /></div>
          </div>
          <div className="text-[10px] text-amber-300 pt-0.5">
            ★ Note the negative sign and flipped terms in the last identity!
          </div>
        </div>
      </div>
    </div>
  );
};
