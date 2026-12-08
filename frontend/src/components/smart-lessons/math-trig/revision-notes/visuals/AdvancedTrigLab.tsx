import React, { useState } from 'react';
import { InlineMath } from '../../MathView';

export const AdvancedTrigLab: React.FC = () => {
  const [tab, setTab] = useState<'extrema' | 'triangle'>('extrema');
  const [xDeg, setXDeg] = useState<number>(45);

  // Triangle angles
  const [angA, setAngA] = useState<number>(60);
  const [angB, setAngB] = useState<number>(50);
  const angC = Math.max(10, 180 - angA - angB);

  // Extrema calculations at x
  const rad = (xDeg * Math.PI) / 180;
  const s = Math.sin(rad);
  const c = Math.cos(rad);

  const sumSC = s + c;
  const prodSC = s * c;
  const pow4 = Math.pow(s, 4) + Math.pow(c, 4);
  const pow6 = Math.pow(s, 6) + Math.pow(c, 6);

  // Triangle identities calculations
  const rA = (angA * Math.PI) / 180;
  const rB = (angB * Math.PI) / 180;
  const rC = (angC * Math.PI) / 180;

  const tanA = Math.tan(rA);
  const tanB = Math.tan(rB);
  const tanC = Math.tan(rC);

  const sumTan = tanA + tanB + tanC;
  const prodTan = tanA * tanB * tanC;

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#060916] border border-white/10 space-y-4">
      {/* Header & Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 font-bold block">
            Advanced Analytical Workshop
          </span>
          <h4 className="text-sm sm:text-base font-bold text-white">
            Extrema Bounds, Symmetric Polynomials & Triangle Identities
          </h4>
        </div>
        <div className="flex items-center gap-1 font-mono text-xs">
          <button
            onClick={() => setTab('extrema')}
            className={`px-2.5 py-1 rounded transition-all ${
              tab === 'extrema' ? 'bg-amber-500 text-black font-bold' : 'bg-white/5 text-white/70 hover:bg-white/10'
            }`}
          >
            Extrema & Bounds
          </button>
          <button
            onClick={() => setTab('triangle')}
            className={`px-2.5 py-1 rounded transition-all ${
              tab === 'triangle' ? 'bg-amber-500 text-black font-bold' : 'bg-white/5 text-white/70 hover:bg-white/10'
            }`}
          >
            Triangle (A+B+C = π)
          </button>
        </div>
      </div>

      {tab === 'extrema' ? (
        <div className="space-y-4 font-mono text-xs">
          {/* Slider for x */}
          <div className="space-y-1">
            <div className="flex justify-between">
              <span className="text-white/70">Angle x:</span>
              <span className="text-amber-300 font-bold">{xDeg}°</span>
            </div>
            <input
              type="range"
              min="0"
              max="360"
              step="5"
              value={xDeg}
              onChange={(e) => setXDeg(parseInt(e.target.value, 10))}
              className="w-full accent-amber-400 bg-white/10 h-1.5 rounded-lg cursor-pointer"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
            {/* sin x + cos x */}
            <div className="p-3 rounded-xl bg-[#090D22] border border-cyan-500/30 space-y-1">
              <span className="text-cyan-400 font-bold block text-[11px]">sin x + cos x</span>
              <div className="text-base font-bold text-white mt-1">{sumSC.toFixed(3)}</div>
              <span className="text-white/50 block text-[10px]">
                Bounds: <InlineMath math="[-\\sqrt{2}, \\sqrt{2}]" />
              </span>
              <span className="text-[9.5px] text-amber-300 block">Max at x = 45°, Min at 225°</span>
            </div>

            {/* sin x cos x */}
            <div className="p-3 rounded-xl bg-[#090D22] border border-pink-500/30 space-y-1">
              <span className="text-pink-400 font-bold block text-[11px]">sin x cos x</span>
              <div className="text-base font-bold text-white mt-1">{prodSC.toFixed(3)}</div>
              <span className="text-white/50 block text-[10px]">
                Bounds: <InlineMath math="[-\\frac{1}{2}, \\frac{1}{2}]" />
              </span>
              <span className="text-[9.5px] text-amber-300 block">Form: ½ sin 2x</span>
            </div>

            {/* sin^4 x + cos^4 x */}
            <div className="p-3 rounded-xl bg-[#090D22] border border-amber-500/30 space-y-1">
              <span className="text-amber-400 font-bold block text-[11px]">sin⁴x + cos⁴x</span>
              <div className="text-base font-bold text-white mt-1">{pow4.toFixed(3)}</div>
              <span className="text-white/50 block text-[10px]">
                Bounds: <InlineMath math="[\\frac{1}{2}, 1]" />
              </span>
              <span className="text-[9.5px] text-cyan-300 block">1 − 2 sin²x cos²x</span>
            </div>

            {/* sin^6 x + cos^6 x */}
            <div className="p-3 rounded-xl bg-[#090D22] border border-purple-500/30 space-y-1">
              <span className="text-purple-400 font-bold block text-[11px]">sin⁶x + cos⁶x</span>
              <div className="text-base font-bold text-white mt-1">{pow6.toFixed(3)}</div>
              <span className="text-white/50 block text-[10px]">
                Bounds: <InlineMath math="[\\frac{1}{4}, 1]" />
              </span>
              <span className="text-[9.5px] text-cyan-300 block">1 − 3 sin²x cos²x</span>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-1.5 text-[11px]">
            <span className="text-amber-400 font-bold block">
              Symmetric S & P Decomposition Rule:
            </span>
            <p className="text-white/70 leading-relaxed">
              Let <InlineMath math="S = \sin x + \cos x" /> and <InlineMath math="P = \sin x\cos x" />. Then <InlineMath math="S^2 = 1 + 2P \implies P = \frac{S^2 - 1}{2}" />. Every symmetric polynomial in <InlineMath math="\sin x, \cos x" /> can be expressed purely in terms of <InlineMath math="S" /> or <InlineMath math="P" />!
            </p>
          </div>
        </div>
      ) : (
        /* Triangle Identities Tab */
        <div className="space-y-4 font-mono text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <div className="flex justify-between">
                <span className="text-white/70">Angle A:</span>
                <span className="text-cyan-300 font-bold">{angA}°</span>
              </div>
              <input
                type="range"
                min="20"
                max="120"
                step="5"
                value={angA}
                onChange={(e) => setAngA(parseInt(e.target.value, 10))}
                className="w-full accent-cyan-400 bg-white/10 h-1.5 rounded cursor-pointer"
              />
            </div>
            <div className="space-y-1">
              <div className="flex justify-between">
                <span className="text-white/70">Angle B:</span>
                <span className="text-pink-300 font-bold">{angB}°</span>
              </div>
              <input
                type="range"
                min="20"
                max="120"
                step="5"
                value={angB}
                onChange={(e) => setAngB(parseInt(e.target.value, 10))}
                className="w-full accent-pink-400 bg-white/10 h-1.5 rounded cursor-pointer"
              />
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-[#090D22] border border-white/10 space-y-2.5">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <span className="text-amber-400 font-bold text-sm">
                Triangle Angles: A = {angA}°, B = {angB}°, C = {angC}°
              </span>
              <span className="text-white/50 text-[10.5px]">A + B + C = 180°</span>
            </div>

            <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 space-y-1.5">
              <span className="text-emerald-400 font-bold text-xs block">
                1. tan Sum = tan Product Identity:
              </span>
              <div className="text-white text-sm font-bold">
                <InlineMath math="\tan A + \tan B + \tan C = \tan A \tan B \tan C" />
              </div>
              <div className="grid grid-cols-2 gap-2 text-white/80 pt-1 text-[11px]">
                <div>Sum: <strong className="text-cyan-300">{sumTan.toFixed(3)}</strong></div>
                <div>Product: <strong className="text-amber-300">{prodTan.toFixed(3)}</strong></div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[11px]">
              <div className="p-2.5 rounded-lg bg-white/5 border border-white/10">
                <span className="text-pink-400 font-bold block">2. Double-Angle Sine Product:</span>
                <div className="pt-1 text-white">
                  <InlineMath math="\sin 2A + \sin 2B + \sin 2C = 4\sin A\sin B\sin C" />
                </div>
              </div>
              <div className="p-2.5 rounded-lg bg-white/5 border border-white/10">
                <span className="text-amber-400 font-bold block">3. Cotangent Pairwise Sum:</span>
                <div className="pt-1 text-white">
                  <InlineMath math="\cot A\cot B + \cot B\cot C + \cot C\cot A = 1" />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
