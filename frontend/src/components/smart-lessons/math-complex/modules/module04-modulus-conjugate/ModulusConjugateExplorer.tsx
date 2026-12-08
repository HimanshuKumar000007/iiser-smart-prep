import React, { useState } from 'react';
import { RefreshCw, ShieldCheck, ArrowRightLeft, CircleDot } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';

export function ModulusConjugateExplorer() {
  const [a, setA] = useState(3);
  const [b, setB] = useState(4);
  const [wA, setWA] = useState(-1);
  const [wB, setWB] = useState(2);
  const [testTriangleInequality, setTestTriangleInequality] = useState(false);

  // Modulus
  const modZ = Math.sqrt(a * a + b * b);
  const modZSquared = a * a + b * b;

  // Conjugate
  const conjA = a;
  const conjB = -b;

  // Reciprocal: 1/z = z̄ / |z|²
  const recipA = (conjA / modZSquared).toFixed(3);
  const recipB = (conjB / modZSquared).toFixed(3);

  // Triangle Inequality
  const modW = Math.sqrt(wA * wA + wB * wB);
  const sumRe = a + wA;
  const sumIm = b + wB;
  const modSum = Math.sqrt(sumRe * sumRe + sumIm * sumIm);
  const sumOfMods = modZ + modW;
  const diffOfMods = Math.abs(modZ - modW);

  // SVG Canvas scale
  const size = 240;
  const center = size / 2;
  const scale = 16;

  const toPxX = (val: number) => center + val * scale;
  const toPxY = (val: number) => center - val * scale;

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-white/10 shadow-xl space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30">
              Interactive Lab 04
            </span>
            <span className="text-xs font-mono text-white/50">Modulus &amp; Conjugate</span>
          </div>
          <h3 className="text-base sm:text-lg font-bold text-white font-heading mt-1">
            Modulus Magnitude, Conjugate Reflection &amp; Triangle Inequality
          </h3>
        </div>
        <button
          onClick={() => {
            setA(3);
            setB(4);
            setWA(-1);
            setWB(2);
            setTestTriangleInequality(false);
          }}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 text-xs font-mono transition-colors self-start sm:self-auto cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Reset</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Left Column: Visual Diagram */}
        <div className="lg:col-span-6 flex flex-col items-center justify-center p-3 rounded-xl bg-[#060916]/90 border border-white/5">
          <div className="relative w-[240px] h-[240px]">
            <svg viewBox={`0 0 <InlineMath math="{size} " />{size}`} className="w-full h-full select-none">
              {/* Axes */}
              <line x1={10} y1={center} x2={size - 10} y2={center} stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />
              <line x1={center} y1={10} x2={center} y2={size - 10} stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />

              {/* Modulus Circle centered at origin */}
              <circle
                cx={center}
                cy={center}
                r={modZ * scale}
                fill="none"
                stroke="rgba(245,158,11,0.2)"
                strokeWidth="1.5"
                strokeDasharray="3 3"
              />

              {/* Point z */}
              <line x1={center} y1={center} x2={toPxX(a)} y2={toPxY(b)} stroke="#F59E0B" strokeWidth="2" />
              <circle cx={toPxX(a)} cy={toPxY(b)} r="5" fill="#F59E0B" />
              <text x={toPxX(a) + 6} y={toPxY(b) - 6} fill="#F59E0B" fontSize="10" fontFamily="monospace" fontWeight="bold">
                z({a}, {b})
              </text>

              {/* Conjugate z̄ (Reflected across horizontal real axis) */}
              <line
                x1={toPxX(a)}
                y1={toPxY(b)}
                x2={toPxX(conjA)}
                y2={toPxY(conjB)}
                stroke="rgba(244,63,94,0.4)"
                strokeWidth="1"
                strokeDasharray="2 2"
              />
              <line x1={center} y1={center} x2={toPxX(conjA)} y2={toPxY(conjB)} stroke="#F43F5E" strokeWidth="1.5" />
              <circle cx={toPxX(conjA)} cy={toPxY(conjB)} r="5" fill="#F43F5E" />
              <text x={toPxX(conjA) + 6} y={toPxY(conjB) + 12} fill="#F43F5E" fontSize="10" fontFamily="monospace" fontWeight="bold">
                z̄({conjA}, {conjB})
              </text>

              {/* Origin */}
              <circle cx={center} cy={center} r="3" fill="#ffffff" />
            </svg>
          </div>

          <div className="mt-2 text-center text-xs font-mono space-y-0.5">
            <span className="text-amber-300 font-bold block">
              Modulus |z| = {modZ.toFixed(2)} units
            </span>
            <span className="text-rose-400 text-[11px] block">
              Conjugate z̄ = {conjA} {conjB >= 0 ? `+ <InlineMath math="{conjB}i` : `- " />{Math.abs(conjB)}i`}
            </span>
          </div>
        </div>

        {/* Right Column: Interactive Properties */}
        <div className="lg:col-span-6 space-y-4">
          {/* Real and Imaginary sliders for z */}
          <div className="p-4 rounded-xl bg-[#060916]/60 border border-white/5 space-y-3">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-amber-400 font-bold">Complex Number: z</span>
              <span className="text-white font-bold">{a} {b >= 0 ? `+ <InlineMath math="{b}i` : `- " />{Math.abs(b)}i`}</span>
            </div>

            <div>
              <div className="flex justify-between text-[11px] font-mono text-white/50 mb-1">
                <span>Real a = {a}</span>
              </div>
              <input
                type="range"
                min="-5"
                max="5"
                value={a}
                onChange={(e) => setA(parseInt(e.target.value, 10))}
                className="w-full accent-amber-500"
              />
            </div>

            <div>
              <div className="flex justify-between text-[11px] font-mono text-white/50 mb-1">
                <span>Imaginary b = {b}</span>
              </div>
              <input
                type="range"
                min="-5"
                max="5"
                value={b}
                onChange={(e) => setB(parseInt(e.target.value, 10))}
                className="w-full accent-amber-500"
              />
            </div>
          </div>

          {/* Key Identities Card */}
          <div className="p-3.5 rounded-xl bg-[#060916]/80 border border-white/5 text-xs font-mono space-y-2">
            <div className="text-amber-300 font-bold">Identity: z · z̄ = |z|²</div>
            <div className="text-white/70">
              ({a} + {b}i)({a} - {b}i) = {a}² + {b}² = {modZSquared}
            </div>
            <div className="text-white/70 pt-1 border-t border-white/5">
              <span className="text-amber-400">Reciprocal 1/z: </span>
              {modZSquared > 0 ? `<InlineMath math="{recipA} + (" />{recipB})i` : 'Undefined (z = 0)'}
            </div>
          </div>

          {/* Triangle Inequality Verifier */}
          <div className="p-4 rounded-xl bg-[#060916]/60 border border-white/5 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-cyan-400">Triangle Inequality</span>
              <button
                onClick={() => setTestTriangleInequality(!testTriangleInequality)}
                className={`px-2.5 py-1 rounded text-xs font-mono transition-colors cursor-pointer ${
                  testTriangleInequality ? 'bg-cyan-500 text-black font-bold' : 'bg-white/10 text-white/70'
                }`}
              >
                {testTriangleInequality ? 'Hide w' : 'Test with w(-1, 2)'}
              </button>
            </div>

            {testTriangleInequality && (
              <div className="p-3 rounded-lg bg-[#090D22] text-xs font-mono space-y-1 text-white/80">
                <div>|z + w| = |({sumRe}) + ({sumIm})i| = <span className="text-amber-300 font-bold">{modSum.toFixed(3)}</span></div>
                <div>|z| + |w| = {modZ.toFixed(3)} + {modW.toFixed(3)} = <span className="text-cyan-300 font-bold">{sumOfMods.toFixed(3)}</span></div>
                <div className="text-emerald-400 font-bold pt-1">
                  Verified: {modSum.toFixed(3)} ≤ {sumOfMods.toFixed(3)} (|z+w| ≤ |z| + |w|)
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
