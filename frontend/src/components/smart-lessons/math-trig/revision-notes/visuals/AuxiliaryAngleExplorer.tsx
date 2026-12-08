import React, { useState } from 'react';
import { InlineMath } from '../../MathView';

export const AuxiliaryAngleExplorer: React.FC = () => {
  const [a, setA] = useState<number>(3);
  const [b, setB] = useState<number>(4);
  const [cVal, setCVal] = useState<number>(4);

  const R = Math.sqrt(a * a + b * b);
  // phi = atan2(b, a)
  const phiRad = Math.atan2(b, a);
  const phiDeg = (phiRad * 180) / Math.PI;

  const isSolvable = Math.abs(cVal) <= R;

  // Wave points
  const points: string[] = [];
  const W = 320;
  const H = 160;
  const midY = 80;
  const scaleX = W / (2 * Math.PI);
  const scaleY = 60 / Math.max(5, R);

  for (let i = 0; i <= 100; i++) {
    const x = (i / 100) * 2 * Math.PI;
    const yVal = a * Math.sin(x) + b * Math.cos(x);
    const px = i * (W / 100);
    const py = midY - yVal * scaleY;
    points.push(`${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`);
  }

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#060916] border border-white/10 space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 font-bold block">
            Auxiliary Phase Synthesis
          </span>
          <h4 className="text-sm sm:text-base font-bold text-white">
            Linear Harmonic Form: a sin x + b cos x = R sin(x + φ)
          </h4>
        </div>
        <div className="text-xs font-mono text-cyan-300 font-bold px-2 py-0.5 rounded bg-white/5 border border-white/10">
          R = {R.toFixed(2)}, φ = {phiDeg.toFixed(1)}°
        </div>
      </div>

      {/* Sliders for a, b, c */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
        <div className="space-y-1 bg-white/5 p-2 rounded-lg">
          <div className="flex justify-between">
            <span className="text-white/60">Coefficient a:</span>
            <span className="text-cyan-300 font-bold">{a}</span>
          </div>
          <input
            type="range"
            min="-6"
            max="6"
            step="0.5"
            value={a}
            onChange={(e) => setA(parseFloat(e.target.value))}
            className="w-full accent-cyan-400 bg-white/10 h-1.5 rounded cursor-pointer"
          />
        </div>

        <div className="space-y-1 bg-white/5 p-2 rounded-lg">
          <div className="flex justify-between">
            <span className="text-white/60">Coefficient b:</span>
            <span className="text-pink-300 font-bold">{b}</span>
          </div>
          <input
            type="range"
            min="-6"
            max="6"
            step="0.5"
            value={b}
            onChange={(e) => setB(parseFloat(e.target.value))}
            className="w-full accent-pink-400 bg-white/10 h-1.5 rounded cursor-pointer"
          />
        </div>

        <div className="space-y-1 bg-white/5 p-2 rounded-lg">
          <div className="flex justify-between">
            <span className="text-white/60">Target c (for = c):</span>
            <span className="text-amber-300 font-bold">{cVal}</span>
          </div>
          <input
            type="range"
            min="-8"
            max="8"
            step="0.5"
            value={cVal}
            onChange={(e) => setCVal(parseFloat(e.target.value))}
            className="w-full accent-amber-400 bg-white/10 h-1.5 rounded cursor-pointer"
          />
        </div>
      </div>

      {/* SVG Wave + Bounds */}
      <div className="bg-[#090D22] p-3 rounded-xl border border-white/10 flex flex-col items-center">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-36 select-none">
          <line x1="0" y1={midY} x2={W} y2={midY} stroke="#ffffff" strokeOpacity="0.2" strokeWidth="1" />

          {/* Bound Lines +R and -R */}
          <line x1="0" y1={midY - R * scaleY} x2={W} y2={midY - R * scaleY} stroke="#10B981" strokeWidth="1.2" strokeDasharray="3 3" />
          <line x1="0" y1={midY + R * scaleY} x2={W} y2={midY + R * scaleY} stroke="#10B981" strokeWidth="1.2" strokeDasharray="3 3" />

          {/* Target c line */}
          <line x1="0" y1={midY - cVal * scaleY} x2={W} y2={midY - cVal * scaleY} stroke="#EC4899" strokeWidth="1.5" strokeDasharray="4 4" />

          {/* Synthesized sinusoid */}
          <path d={points.join(' ')} fill="none" stroke="#F59E0B" strokeWidth="2.5" />
        </svg>

        <div className="w-full flex items-center justify-between text-[10.5px] font-mono text-white/50 px-2 pt-1">
          <span className="text-emerald-400 font-bold">Max = +{R.toFixed(2)}</span>
          <span className="text-amber-400 font-bold">Wave: {R.toFixed(2)} sin(x + {phiDeg.toFixed(1)}°)</span>
          <span className="text-emerald-400 font-bold">Min = −{R.toFixed(2)}</span>
        </div>
      </div>

      {/* Equation Diagnostics & IISER Solvability Rule */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 font-mono text-xs">
        <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-1.5">
          <span className="text-cyan-400 font-bold block text-[11px]">Transformation Breakdown:</span>
          <div className="space-y-1 text-white/80 text-[11px]">
            <div>• Resultant <InlineMath math="R = \sqrt{a^2 + b^2} = " /> <strong className="text-amber-300">{R.toFixed(3)}</strong></div>
            <div>• Phase <InlineMath math="\cos\varphi = \frac{a}{R}, \; \sin\varphi = \frac{b}{R}" /></div>
            <div>• Synthesized form: <InlineMath math={`${a}\\sin x + ${b}\\cos x = ${R.toFixed(2)}\\sin(x + ${phiDeg.toFixed(1)}^\\circ)`} /></div>
          </div>
        </div>

        <div className={`p-3 rounded-xl border text-[11px] space-y-1.5 ${isSolvable ? 'bg-emerald-500/10 border-emerald-500/30' : 'bg-rose-500/10 border-rose-500/30'}`}>
          <div className="flex items-center justify-between">
            <span className={`font-bold ${isSolvable ? 'text-emerald-400' : 'text-rose-400'}`}>
              Solvability Condition for = {cVal}:
            </span>
            <span className={`px-2 py-0.5 rounded text-[10.5px] font-bold ${isSolvable ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'}`}>
              {isSolvable ? 'Real Roots Exist' : 'No Real Solution'}
            </span>
          </div>
          <p className="text-white/70">
            Equation <InlineMath math="a\sin x + b\cos x = c" /> has real solutions if and only if <InlineMath math="|c| \le \sqrt{a^2 + b^2}" />.
          </p>
          <div className="text-white/90 font-bold">
            Here: <InlineMath math={`|c| = ${Math.abs(cVal)}`} /> {isSolvable ? '≤' : '>'} <InlineMath math={`R = ${R.toFixed(2)}`} />
          </div>
        </div>
      </div>
    </div>
  );
};
