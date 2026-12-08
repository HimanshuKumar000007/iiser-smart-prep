import React, { useState } from 'react';
import { InlineMath } from '../../MathView';

const ALLIED_CASES = [
  { label: 'π/2 - x', base: 'odd', sign: '+', trig: 'cos', origTrig: 'sin', desc: 'Complimentary: Quad I (All +)' },
  { label: 'π/2 + x', base: 'odd', sign: '+', trig: 'cos', origTrig: 'sin', desc: 'Quad II: sin is (+), changes to cos' },
  { label: 'π - x', base: 'even', sign: '+', trig: 'sin', origTrig: 'sin', desc: 'Supplementary: Quad II: sin is (+), stays sin' },
  { label: 'π + x', base: 'even', sign: '-', trig: 'sin', origTrig: 'sin', desc: 'Quad III: sin is (-), stays sin' },
  { label: '3π/2 - x', base: 'odd', sign: '-', trig: 'cos', origTrig: 'sin', desc: 'Quad III: sin is (-), changes to cos' },
  { label: '3π/2 + x', base: 'odd', sign: '-', trig: 'cos', origTrig: 'sin', desc: 'Quad IV: sin is (-), changes to cos' },
  { label: '2π - x (-x)', base: 'even', sign: '-', trig: 'sin', origTrig: 'sin', desc: 'Quad IV: sin is (-), stays sin' },
];

export const CompoundAnglesVisual: React.FC = () => {
  const [tab, setTab] = useState<'compound' | 'allied'>('compound');
  const [angA, setAngA] = useState<number>(45);
  const [angB, setAngB] = useState<number>(30);
  const [alliedIdx, setAlliedIdx] = useState<number>(1);

  const radA = (angA * Math.PI) / 180;
  const radB = (angB * Math.PI) / 180;

  const sinA = Math.sin(radA);
  const cosA = Math.cos(radA);
  const sinB = Math.sin(radB);
  const cosB = Math.cos(radB);

  const sinApB = Math.sin(radA + radB);
  const cosApB = Math.cos(radA + radB);

  const compoundSin = sinA * cosB + cosA * sinB;
  const compoundCos = cosA * cosB - sinA * sinB;

  const allied = ALLIED_CASES[alliedIdx];

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#060916] border border-white/10 space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 font-bold block">
            Angle Addition & Allied Transforms
          </span>
          <h4 className="text-sm sm:text-base font-bold text-white">
            Compound Angle Formulas & The Master Allied Angle Rule
          </h4>
        </div>
        <div className="flex items-center gap-1.5 font-mono text-xs">
          <button
            onClick={() => setTab('compound')}
            className={`px-2.5 py-1 rounded transition-all ${
              tab === 'compound' ? 'bg-amber-500 text-black font-bold' : 'bg-white/5 text-white/70 hover:bg-white/10'
            }`}
          >
            Compound Angles (A ± B)
          </button>
          <button
            onClick={() => setTab('allied')}
            className={`px-2.5 py-1 rounded transition-all ${
              tab === 'allied' ? 'bg-amber-500 text-black font-bold' : 'bg-white/5 text-white/70 hover:bg-white/10'
            }`}
          >
            Allied Angles (n·π/2 ± x)
          </button>
        </div>
      </div>

      {tab === 'compound' ? (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-white/70">Angle A:</span>
                <span className="text-cyan-300 font-bold">{angA}°</span>
              </div>
              <input
                type="range"
                min="0"
                max="90"
                step="5"
                value={angA}
                onChange={(e) => setAngA(parseInt(e.target.value, 10))}
                className="w-full accent-cyan-400 bg-white/10 h-1.5 rounded-lg cursor-pointer"
              />
            </div>
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-white/70">Angle B:</span>
                <span className="text-pink-300 font-bold">{angB}°</span>
              </div>
              <input
                type="range"
                min="0"
                max="90"
                step="5"
                value={angB}
                onChange={(e) => setAngB(parseInt(e.target.value, 10))}
                className="w-full accent-pink-400 bg-white/10 h-1.5 rounded-lg cursor-pointer"
              />
            </div>
          </div>

          {/* SVG Diagram showing A + B */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
            <div className="md:col-span-6 flex justify-center bg-[#090D22] p-4 rounded-xl border border-white/10">
              <svg viewBox="0 0 280 240" className="w-full max-w-[270px] h-auto select-none">
                <line x1="30" y1="200" x2="260" y2="200" stroke="#ffffff" strokeOpacity="0.2" strokeWidth="1.2" />
                <line x1="40" y1="20" x2="40" y2="220" stroke="#ffffff" strokeOpacity="0.2" strokeWidth="1.2" />

                {/* Ray for A */}
                <line
                  x1="40"
                  y1="200"
                  x2={40 + 170 * Math.cos(-radA)}
                  y2={200 + 170 * Math.sin(-radA)}
                  stroke="#22D3EE"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                />
                <text
                  x={40 + 110 * Math.cos(-radA * 0.5)}
                  y={200 + 110 * Math.sin(-radA * 0.5) - 4}
                  fill="#22D3EE"
                  fontSize="10"
                  fontFamily="monospace"
                >
                  A = {angA}°
                </text>

                {/* Ray for A + B */}
                <line
                  x1="40"
                  y1="200"
                  x2={40 + 170 * Math.cos(-(radA + radB))}
                  y2={200 + 170 * Math.sin(-(radA + radB))}
                  stroke="#F59E0B"
                  strokeWidth="2.5"
                />
                <circle
                  cx={40 + 170 * Math.cos(-(radA + radB))}
                  cy={200 + 170 * Math.sin(-(radA + radB))}
                  r="4"
                  fill="#F59E0B"
                />
                <text
                  x={40 + 180 * Math.cos(-(radA + radB))}
                  y={200 + 180 * Math.sin(-(radA + radB))}
                  fill="#FBBF24"
                  fontSize="10"
                  fontWeight="bold"
                  fontFamily="monospace"
                >
                  A + B = {angA + angB}°
                </text>
              </svg>
            </div>

            {/* Expansions */}
            <div className="md:col-span-6 space-y-3 font-mono text-xs">
              <div className="p-3 rounded-xl bg-[#090D22] border border-cyan-500/30 space-y-1.5">
                <span className="text-cyan-400 font-bold block">
                  sin(A + B) = sin A cos B + cos A sin B
                </span>
                <div className="text-white/80 text-[11px] space-y-0.5">
                  <div>= ({sinA.toFixed(3)})({cosB.toFixed(3)}) + ({cosA.toFixed(3)})({sinB.toFixed(3)})</div>
                  <div className="text-amber-300 font-bold">= {compoundSin.toFixed(4)} (Direct sin({angA + angB}°) = {sinApB.toFixed(4)})</div>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-[#090D22] border border-pink-500/30 space-y-1.5">
                <span className="text-pink-400 font-bold block">
                  cos(A + B) = cos A cos B − sin A sin B
                </span>
                <div className="text-white/80 text-[11px] space-y-0.5">
                  <div>= ({cosA.toFixed(3)})({cosB.toFixed(3)}) − ({sinA.toFixed(3)})({sinB.toFixed(3)})</div>
                  <div className="text-amber-300 font-bold">= {compoundCos.toFixed(4)} (Direct cos({angA + angB}°) = {cosApB.toFixed(4)})</div>
                </div>
              </div>

              <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-[11px] text-white/70">
                <span className="text-amber-300 font-bold">Standard 15° & 75° Values:</span>
                <div className="grid grid-cols-2 gap-1 pt-1">
                  <div><InlineMath math="\sin 15^\circ = \frac{\sqrt{6}-\sqrt{2}}{4}" /></div>
                  <div><InlineMath math="\cos 15^\circ = \frac{\sqrt{6}+\sqrt{2}}{4}" /></div>
                  <div><InlineMath math="\tan 15^\circ = 2 - \sqrt{3}" /></div>
                  <div><InlineMath math="\tan 75^\circ = 2 + \sqrt{3}" /></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Allied Angle Master Rule Tab */
        <div className="space-y-4 font-mono text-xs">
          <div className="flex flex-wrap gap-1.5">
            {ALLIED_CASES.map((c, i) => (
              <button
                key={c.label}
                onClick={() => setAlliedIdx(i)}
                className={`px-2.5 py-1 rounded text-xs transition-all ${
                  alliedIdx === i
                    ? 'bg-amber-500 text-black font-bold'
                    : 'bg-white/5 text-white/70 hover:bg-white/10'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="p-4 rounded-xl bg-[#090D22] border border-white/10 space-y-3">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <span className="text-sm font-bold text-amber-300">
                Allied Form: <InlineMath math={`\\sin\\left(${allied.label}\\right) = ${allied.sign === '-' ? '-' : ''}${allied.trig} x`} />
              </span>
              <span className="px-2 py-0.5 rounded bg-white/5 text-cyan-300 text-[11px]">
                {allied.desc}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[11.5px]">
              <div className="p-3 rounded-lg bg-white/5 border border-white/10 space-y-1">
                <span className="text-amber-400 font-bold block">1. Co-Function Shift Rule</span>
                <p className="text-white/70">
                  Angle = <InlineMath math="n \cdot \frac{\pi}{2} \pm x" />
                </p>
                <div className="text-white/80">
                  {allied.base === 'odd' ? (
                    <span className="text-emerald-400 font-bold">
                      • n is ODD → Function CHANGES to Co-function (sin ↔ cos, tan ↔ cot, sec ↔ csc).
                    </span>
                  ) : (
                    <span className="text-cyan-400 font-bold">
                      • n is EVEN → Function REMAINS SAME (sin → sin, cos → cos, tan → tan).
                    </span>
                  )}
                </div>
              </div>

              <div className="p-3 rounded-lg bg-white/5 border border-white/10 space-y-1">
                <span className="text-amber-400 font-bold block">2. Sign Determination Rule</span>
                <p className="text-white/70">
                  Sign is strictly determined by the <strong>ORIGINAL FUNCTION</strong> in the resulting quadrant (ASTC).
                </p>
                <div className="text-amber-200">
                  Resulting sign: <strong className="text-base text-amber-400">{allied.sign}</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
