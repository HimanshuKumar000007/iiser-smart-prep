import React, { useState } from 'react';
import { InlineMath, BlockMath } from '../../MathView';

export const ModulusConjugateVisual: React.FC = () => {
  const [a, setA] = useState<number>(4);
  const [b, setB] = useState<number>(3);

  const modSq = a * a + b * b;
  const modVal = Math.sqrt(modSq);

  // SVG coordinate mapping: center at (150, 110), scale 1 unit = 20px
  const cx = 150;
  const cy = 110;
  const scale = 20;

  const zX = cx + a * scale;
  const zY = cy - b * scale;
  const conjY = cy + b * scale;

  return (
    <div className="p-4 rounded-xl bg-[#050814] border border-white/10 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
            Modulus Triangle &amp; Conjugate Reflection
          </span>
          <span className="text-[11px] text-white/60">
            <InlineMath math="|z| = \sqrt{a^2 + b^2}" /> is the Euclidean distance from origin; <InlineMath math="\bar{z} = a - ib" /> is the reflection across the real axis
          </span>
        </div>

        <div className="flex items-center gap-4 text-xs font-mono text-white/80">
          <div className="flex items-center gap-1.5">
            <span>a = {a}</span>
            <input
              type="range"
              min="-5"
              max="5"
              value={a}
              onChange={(e) => setA(parseInt(e.target.value, 10))}
              className="w-20 accent-cyan-400"
            />
          </div>
          <div className="flex items-center gap-1.5">
            <span>b = {b}</span>
            <input
              type="range"
              min="-5"
              max="5"
              value={b}
              onChange={(e) => setB(parseInt(e.target.value, 10))}
              className="w-20 accent-amber-400"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
        {/* SVG Argand Modulus Triangle */}
        <div className="md:col-span-6 flex justify-center py-2">
          <svg viewBox="0 0 300 220" className="w-full max-w-xs h-auto select-none font-mono">
            {/* Grid lines */}
            <defs>
              <pattern id="grid-pattern-mod" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#ffffff08" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="300" height="220" fill="#090D22" rx="12" />
            <rect width="300" height="220" fill="url(#grid-pattern-mod)" rx="12" />

            {/* Axes */}
            <line x1="15" y1={cy} x2="285" y2={cy} stroke="#ffffff30" strokeWidth="1.5" />
            <line x1={cx} y1="15" x2={cx} y2="205" stroke="#ffffff30" strokeWidth="1.5" />
            <text x="270" y={cy - 6} fill="#ffffff60" fontSize="9">
              Re
            </text>
            <text x={cx + 6} y="25" fill="#ffffff60" fontSize="9">
              Im
            </text>

            {/* Reflection mirror line (Real Axis Highlight) */}
            <line
              x1="20"
              y1={cy}
              x2="280"
              y2={cy}
              stroke="#06B6D4"
              strokeWidth="1.5"
              strokeDasharray="3 3"
            />

            {/* Modulus Right Triangle for z */}
            {/* Horizontal leg (a) */}
            <line x1={cx} y1={cy} x2={zX} y2={cy} stroke="#06B6D4" strokeWidth="2" />
            {/* Vertical leg (b) */}
            <line
              x1={zX}
              y1={cy}
              x2={zX}
              y2={zY}
              stroke="#A855F7"
              strokeWidth="2"
              strokeDasharray="2 2"
            />
            {/* Hypotenuse |z| */}
            <line x1={cx} y1={cy} x2={zX} y2={zY} stroke="#F59E0B" strokeWidth="2.5" />

            {/* Point z */}
            <circle cx={zX} cy={zY} r="5" fill="#F59E0B" stroke="#ffffff" strokeWidth="1.5" />
            <text x={zX + 8} y={zY - 6} fill="#FDE68A" fontSize="10" fontWeight="bold">
              z({a}, {b})
            </text>

            {/* Reflection link to conjugate */}
            <line
              x1={zX}
              y1={zY}
              x2={zX}
              y2={conjY}
              stroke="#ffffff25"
              strokeWidth="1"
              strokeDasharray="3 3"
            />

            {/* Conjugate Point z_bar */}
            <circle cx={zX} cy={conjY} r="5" fill="#10B981" stroke="#ffffff" strokeWidth="1.5" />
            <text x={zX + 8} y={conjY + 14} fill="#6EE7B7" fontSize="10" fontWeight="bold">
              z̄({a}, {-b})
            </text>
            {/* Conjugate Hypotenuse */}
            <line
              x1={cx}
              y1={cy}
              x2={zX}
              y2={conjY}
              stroke="#10B981"
              strokeWidth="1.5"
              strokeDasharray="2 2"
            />
          </svg>
        </div>

        {/* Live Identities Breakdown */}
        <div className="md:col-span-6 space-y-2.5 text-xs font-mono">
          <div className="p-3 rounded-xl bg-[#090D22] border border-amber-500/25 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-white/60">Modulus |z|:</span>
              <strong className="text-amber-300 text-sm">
                |z| = {Number(modVal.toFixed(3))}
              </strong>
            </div>
            <div className="text-[11px] text-white/70">
              <InlineMath math={`|z| = \\sqrt{(${a})^2 + (${b})^2} = \\sqrt{${modSq}} \\approx ${modVal.toFixed(3)}`} />
            </div>
          </div>

          <div className="p-3 rounded-xl bg-[#090D22] border border-emerald-500/25 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-white/60">Conjugate z̄:</span>
              <strong className="text-emerald-300 text-sm">
                z̄ = {a} {b >= 0 ? `- ${b}i` : `+ ${Math.abs(b)}i`}
              </strong>
            </div>
            <div className="text-[11px] text-white/70">
              <InlineMath math={`|\\bar{z}| = |z| = \\sqrt{${modSq}}`} />
            </div>
          </div>

          <div className="p-3 rounded-xl bg-[#090D22] border border-white/10 space-y-1 text-[11px]">
            <div className="flex items-center justify-between text-white/80">
              <span>z · z̄ = |z|²:</span>
              <span className="text-cyan-300 font-bold">{modSq}</span>
            </div>
            <div className="flex items-center justify-between text-white/80">
              <span>z + z̄ = 2 Re(z):</span>
              <span className="text-amber-300 font-bold">{2 * a}</span>
            </div>
            <div className="flex items-center justify-between text-white/80">
              <span>z - z̄ = 2i Im(z):</span>
              <span className="text-purple-300 font-bold">{2 * b}i</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
