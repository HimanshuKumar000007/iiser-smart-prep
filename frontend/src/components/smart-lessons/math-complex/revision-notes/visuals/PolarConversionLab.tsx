import React, { useState } from 'react';
import { InlineMath, BlockMath } from '../../MathView';

export const PolarConversionLab: React.FC = () => {
  const [a, setA] = useState<number>(-2);
  const [b, setB] = useState<number>(2);

  const modSq = a * a + b * b;
  const r = Math.sqrt(modSq);

  // Quadrant-aware argument calculation in (-π, π]
  const thetaRad = a === 0 && b === 0 ? null : Math.atan2(b, a);
  const thetaDeg = thetaRad !== null ? (thetaRad * 180) / Math.PI : null;

  const presets = [
    { label: '1 + i', a: 1, b: 1 },
    { label: '-1 + i', a: -1, b: 1 },
    { label: '-1 - i', a: -1, b: -1 },
    { label: '1 - i', a: 1, b: -1 },
    { label: 'i', a: 0, b: 1 },
    { label: '-1', a: -1, b: 0 },
    { label: '\\sqrt{3} + i', a: Math.sqrt(3), b: 1 },
    { label: '1 + \\sqrt{3}i', a: 1, b: Math.sqrt(3) },
  ];

  // SVG parameters
  const cx = 110;
  const cy = 110;
  const scale = 25;
  const ptX = cx + a * scale;
  const ptY = cy - b * scale;

  return (
    <div className="p-4 rounded-xl bg-[#050814] border border-white/10 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
            Cartesian to Polar Conversion Lab
          </span>
          <span className="text-[11px] text-white/60">
            <InlineMath math="z = a + ib = r(\cos\theta + i\sin\theta)" /> with principal argument <InlineMath math="-\pi < \theta \le \pi" />
          </span>
        </div>

        <div className="flex flex-wrap gap-1">
          {presets.slice(0, 5).map((p) => (
            <button
              key={p.label}
              onClick={() => {
                setA(p.a);
                setB(p.b);
              }}
              className="px-2 py-0.5 rounded font-mono text-xs bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 cursor-pointer"
            >
              <InlineMath math={p.label} />
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
        {/* SVG Angle Arc Plot */}
        <div className="md:col-span-5 flex justify-center py-2">
          <svg viewBox="0 0 220 220" className="w-52 h-52 select-none font-mono">
            <rect width="220" height="220" fill="#090D22" rx="12" />

            {/* Axes */}
            <line x1="10" y1={cy} x2="210" y2={cy} stroke="#ffffff30" strokeWidth="1.5" />
            <line x1={cx} y1="10" x2={cx} y2="210" stroke="#ffffff30" strokeWidth="1.5" />
            <text x="195" y={cy - 6} fill="#ffffff50" fontSize="9">
              Re
            </text>
            <text x={cx + 6} y="20" fill="#ffffff50" fontSize="9">
              Im
            </text>

            {/* Reference unit arc */}
            <circle cx={cx} cy={cy} r="35" fill="none" stroke="#6366F125" strokeWidth="1" strokeDasharray="2 2" />

            {/* Angular Arc θ */}
            {thetaRad !== null && (
              <path
                d={`M ${cx + 35} ${cy} A 35 35 0 ${Math.abs(thetaRad) > Math.PI ? 1 : 0} ${
                  thetaRad >= 0 ? 0 : 1
                } ${cx + 35 * Math.cos(thetaRad)} ${cy - 35 * Math.sin(thetaRad)}`}
                fill="none"
                stroke="#F59E0B"
                strokeWidth="2.5"
              />
            )}

            {/* Vector from origin to z */}
            <line
              x1={cx}
              y1={cy}
              x2={ptX}
              y2={ptY}
              stroke="#06B6D4"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle cx={ptX} cy={ptY} r="5" fill="#06B6D4" stroke="#ffffff" strokeWidth="1.5" />

            {/* Label r on vector */}
            <text
              x={(cx + ptX) / 2 - 8}
              y={(cy + ptY) / 2 - 8}
              fill="#22D3EE"
              fontSize="10"
              fontWeight="bold"
            >
              r
            </text>
            {/* Label θ */}
            <text x={cx + 12} y={cy - 12} fill="#FDE68A" fontSize="9.5" fontWeight="bold">
              θ
            </text>
          </svg>
        </div>

        {/* Sliders and Rigorous Conversion Step */}
        <div className="md:col-span-7 space-y-3">
          <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-2">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-white/70">Real part a: {Number(a.toFixed(2))}</span>
              <input
                type="range"
                min="-5"
                max="5"
                step="0.5"
                value={a}
                onChange={(e) => setA(parseFloat(e.target.value))}
                className="w-32 accent-cyan-400"
              />
            </div>
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-white/70">Imaginary part b: {Number(b.toFixed(2))}</span>
              <input
                type="range"
                min="-5"
                max="5"
                step="0.5"
                value={b}
                onChange={(e) => setB(parseFloat(e.target.value))}
                className="w-32 accent-amber-400"
              />
            </div>
          </div>

          {/* Metric conversion formulas */}
          <div className="p-3.5 rounded-xl bg-[#090D22] border border-cyan-500/25 space-y-2 text-xs font-mono">
            <div className="flex items-center justify-between">
              <span className="text-white/60">Modulus (Radius):</span>
              <strong className="text-cyan-300">
                r = {Number(r.toFixed(3))}
              </strong>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-white/60">Principal Argument:</span>
              <strong className="text-amber-300">
                {thetaDeg !== null ? `${thetaDeg.toFixed(2)}° (${thetaRad?.toFixed(3)} rad)` : 'Undefined'}
              </strong>
            </div>
            <div className="pt-2 border-t border-white/10 text-center">
              <span className="text-[10px] uppercase text-white/40 block mb-1">
                Polar Formulation:
              </span>
              <div className="overflow-x-auto text-amber-300">
                {thetaDeg !== null ? (
                  <InlineMath
                    math={`z = ${r.toFixed(3)}\\left[\\cos(${thetaDeg.toFixed(1)}^\\circ) + i\\sin(${thetaDeg.toFixed(1)}^\\circ)\\right]`}
                  />
                ) : (
                  <InlineMath math="z = 0 \\quad (\\text{Undefined})" />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
