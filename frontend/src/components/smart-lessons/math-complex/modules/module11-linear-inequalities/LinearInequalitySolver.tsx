import React, { useState } from 'react';
import { RefreshCw, ArrowRight, AlertTriangle, CheckCircle2, Split } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';

export function LinearInequalitySolver() {
  const [a, setA] = useState(-2);
  const [b, setB] = useState(3);
  const [op, setOp] = useState<'<' | '<=' | '>' | '>='>('<=');
  const [c, setC] = useState(9);
  const [domain, setDomain] = useState<'real' | 'integer'>('real');

  const safeA = a === 0 ? 1 : a;

  // Step 1: Ax op C - B
  const rhs1 = c - b;

  // Step 2: Divide by A. If A < 0, flip operator
  const isReversed = safeA < 0;
  let finalOp = op;
  if (isReversed) {
    if (op === '<') finalOp = '>';
    else if (op === '<=') finalOp = '>=';
    else if (op === '>') finalOp = '<';
    else if (op === '>=') finalOp = '<=';
  }

  const boundary = rhs1 / safeA;
  const boundaryFormatted = Number.isInteger(boundary) ? boundary.toString() : boundary.toFixed(2);

  // Interval notation
  let intervalText = '';
  if (finalOp === '>') intervalText = `(${boundaryFormatted}, ∞)`;
  else if (finalOp === '>=') intervalText = `[${boundaryFormatted}, ∞)`;
  else if (finalOp === '<') intervalText = `(-∞, ${boundaryFormatted})`;
  else if (finalOp === '<=') intervalText = `(-∞, ${boundaryFormatted}]`;

  // SVG representation of number line
  const size = 260;
  const center = size / 2;
  const scale = 14;

  const toPxX = (x: number) => center + x * scale;
  const ptX = Math.min(Math.max(toPxX(boundary), 20), size - 20);

  const isLeftShaded = finalOp === '<' || finalOp === '<=';
  const isClosedDot = finalOp === '<=' || finalOp === '>=';

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-white/10 shadow-xl space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30">
              Interactive Lab 11
            </span>
            <span className="text-xs font-mono text-white/50">Linear Inequalities</span>
          </div>
          <h3 className="text-base sm:text-lg font-bold text-white font-heading mt-1">
            Step-by-Step Linear Inequality Solver &amp; Sign Reversal
          </h3>
        </div>
        <button
          onClick={() => {
            setA(-2);
            setB(3);
            setOp('<=');
            setC(9);
            setDomain('real');
          }}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 text-xs font-mono transition-colors self-start sm:self-auto cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Reset</span>
        </button>
      </div>

      {/* Preset Buttons */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-mono text-white/40">Presets:</span>
        <button
          onClick={() => { setA(3); setB(-5); setOp('>'); setC(7); }}
          className="px-2.5 py-1 rounded bg-white/5 hover:bg-white/10 text-white/80 text-xs font-mono"
        >
          3x - 5 &gt; 7
        </button>
        <button
          onClick={() => { setA(-2); setB(3); setOp('<='); setC(9); }}
          className="px-2.5 py-1 rounded bg-white/5 hover:bg-white/10 text-white/80 text-xs font-mono"
        >
          -2x + 3 ≤ 9 (Negative Coeff)
        </button>
        <button
          onClick={() => { setA(4); setB(2); setOp('<='); setC(18); }}
          className="px-2.5 py-1 rounded bg-white/5 hover:bg-white/10 text-white/80 text-xs font-mono"
        >
          4x + 2 ≤ 18
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Sliders and Operators */}
        <div className="lg:col-span-5 space-y-3 p-4 rounded-xl bg-[#060916]/80 border border-white/5">
          <div className="text-xs font-mono text-amber-300 font-bold">
            Inequality: {safeA}x {b >= 0 ? `+ <InlineMath math="{b}` : `- " />{Math.abs(b)}`} {op} {c}
          </div>

          <div>
            <div className="flex justify-between text-xs font-mono text-white/60 mb-1">
              <span>Coeff A = {safeA}</span>
              {safeA < 0 && <span className="text-rose-400 font-bold">Negative (Will Flip!)</span>}
            </div>
            <input
              type="range"
              min="-5"
              max="5"
              value={safeA}
              onChange={(e) => {
                const val = parseInt(e.target.value, 10);
                setA(val === 0 ? 1 : val);
              }}
              className="w-full accent-amber-500"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs font-mono text-white/60 mb-1">
              <span>Constant B = {b}</span>
            </div>
            <input
              type="range"
              min="-10"
              max="10"
              value={b}
              onChange={(e) => setB(parseInt(e.target.value, 10))}
              className="w-full accent-amber-500"
            />
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-white/60">Operator:</span>
            {(['<', '<=', '>', '>='] as const).map((o) => (
              <button
                key={o}
                onClick={() => setOp(o)}
                className={`px-2.5 py-1 rounded text-xs font-mono font-bold ${
                  op === o ? 'bg-amber-500 text-black' : 'bg-white/5 text-white/70'
                }`}
              >
                {o}
              </button>
            ))}
          </div>

          <div>
            <div className="flex justify-between text-xs font-mono text-white/60 mb-1">
              <span>Target C = {c}</span>
            </div>
            <input
              type="range"
              min="-10"
              max="15"
              value={c}
              onChange={(e) => setC(parseInt(e.target.value, 10))}
              className="w-full accent-amber-500"
            />
          </div>
        </div>

        {/* Step-by-Step Transformation */}
        <div className="lg:col-span-7 space-y-4">
          <div className="p-4 rounded-xl bg-gradient-to-r from-amber-500/10 via-[#060916] to-[#060916] border border-amber-500/20 space-y-3 font-mono text-xs">
            <span className="text-amber-300 font-bold uppercase tracking-wider block">
              Step-by-Step Algebraic Transformations:
            </span>

            <div className="p-2.5 rounded-lg bg-[#090D22] border border-white/5 space-y-1.5 text-white/80">
              <div>
                <span className="text-white/40">Step 1 (Transpose B): </span>
                {safeA}x {op} {c} - ({b}) \implies {safeA}x {op} {rhs1}
              </div>

              <div>
                <span className="text-white/40">Step 2 (Divide by {safeA}): </span>
                {isReversed ? (
                  <span className="text-rose-400 font-bold">
                    Divide by negative {safeA} → Operator REVERSES from {op} to {finalOp}!
                  </span>
                ) : (
                  <span>Divide by positive {safeA} → Operator stays {op}.</span>
                )}
              </div>

              <div className="pt-2 border-t border-white/5 text-amber-300 font-bold text-sm">
                Final Result: x {finalOp} {boundaryFormatted}
              </div>

              <div className="text-cyan-300 font-bold">
                Interval Notation: x ∈ {intervalText}
              </div>
            </div>
          </div>

          {/* Number Line Preview (SVG) */}
          <div className="p-3.5 rounded-xl bg-[#060916]/90 border border-white/5 space-y-2">
            <span className="text-[11px] font-mono text-white/50 block">Number Line Shading:</span>
            <div className="relative w-full h-[50px]">
              <svg viewBox={`0 0 ${size} 50`} className="w-full h-full select-none">
                {/* Base horizontal axis line */}
                <line x1={10} y1={25} x2={size - 10} y2={25} stroke="rgba(255,255,255,0.3)" strokeWidth="2" />

                {/* Shaded Ray */}
                {isLeftShaded ? (
                  <line x1={10} y1={25} x2={ptX} y2={25} stroke="#F59E0B" strokeWidth="4" />
                ) : (
                  <line x1={ptX} y1={25} x2={size - 10} y2={25} stroke="#F59E0B" strokeWidth="4" />
                )}

                {/* Boundary Dot */}
                <circle
                  cx={ptX}
                  cy={25}
                  r="5"
                  fill={isClosedDot ? '#F59E0B' : '#060916'}
                  stroke="#F59E0B"
                  strokeWidth="2.5"
                />

                {/* Boundary Label */}
                <text x={ptX} y={42} fill="#F59E0B" fontSize="10" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
                  {boundaryFormatted}
                </text>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
