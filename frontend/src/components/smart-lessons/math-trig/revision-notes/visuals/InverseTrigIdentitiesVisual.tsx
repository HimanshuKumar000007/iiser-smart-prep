import React, { useState } from 'react';
import { InlineMath } from '../../MathView';

export const InverseTrigIdentitiesVisual: React.FC = () => {
  const [tab, setTab] = useState<'complementary' | 'negative' | 'atan-add'>('atan-add');
  const [xVal, setXVal] = useState<number>(0.6);
  const [yVal, setYVal] = useState<number>(0.8);

  // atan(x) + atan(y) calculations
  const prod = xVal * yVal;
  const rawQuo = (xVal + yVal) / (1 - prod);
  const atanQuo = Math.atan(rawQuo);

  let caseName = '';
  let resultRad = 0;
  let formulaLatex = '';

  if (Math.abs(prod - 1) < 1e-4) {
    caseName = 'Boundary Case (xy = 1)';
    resultRad = xVal > 0 ? Math.PI / 2 : -Math.PI / 2;
    formulaLatex = xVal > 0 ? '\\frac{\\pi}{2}' : '-\\frac{\\pi}{2}';
  } else if (prod < 1) {
    caseName = 'Standard Case (xy < 1)';
    resultRad = atanQuo;
    formulaLatex = '\\tan^{-1}\\left(\\frac{x+y}{1-xy}\\right)';
  } else if (prod > 1 && xVal > 0 && yVal > 0) {
    caseName = 'Quadrant Correction (xy > 1, x>0, y>0)';
    resultRad = Math.PI + atanQuo;
    formulaLatex = '\\pi + \\tan^{-1}\\left(\\frac{x+y}{1-xy}\\right)';
  } else {
    caseName = 'Quadrant Correction (xy > 1, x<0, y<0)';
    resultRad = -Math.PI + atanQuo;
    formulaLatex = '-\\pi + \\tan^{-1}\\left(\\frac{x+y}{1-xy}\\right)';
  }

  const directSum = Math.atan(xVal) + Math.atan(yVal);

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#060916] border border-white/10 space-y-4">
      {/* Header & Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 font-bold block">
            Inverse Identities & Corrections
          </span>
          <h4 className="text-sm sm:text-base font-bold text-white">
            Complementary Sums, Negative Arguments & 3-Case tan⁻¹(x) + tan⁻¹(y)
          </h4>
        </div>
        <div className="flex items-center gap-1 font-mono text-xs">
          <button
            onClick={() => setTab('atan-add')}
            className={`px-2 py-1 rounded transition-all ${
              tab === 'atan-add' ? 'bg-amber-500 text-black font-bold' : 'bg-white/5 text-white/70 hover:bg-white/10'
            }`}
          >
            tan⁻¹x + tan⁻¹y
          </button>
          <button
            onClick={() => setTab('complementary')}
            className={`px-2 py-1 rounded transition-all ${
              tab === 'complementary' ? 'bg-amber-500 text-black font-bold' : 'bg-white/5 text-white/70 hover:bg-white/10'
            }`}
          >
            Complementary (π/2)
          </button>
          <button
            onClick={() => setTab('negative')}
            className={`px-2 py-1 rounded transition-all ${
              tab === 'negative' ? 'bg-amber-500 text-black font-bold' : 'bg-white/5 text-white/70 hover:bg-white/10'
            }`}
          >
            Negative Args
          </button>
        </div>
      </div>

      {tab === 'atan-add' && (
        <div className="space-y-4 font-mono text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <div className="flex justify-between">
                <span className="text-white/70">Input x:</span>
                <span className="text-cyan-300 font-bold">{xVal.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min="-3"
                max="3"
                step="0.1"
                value={xVal}
                onChange={(e) => setXVal(parseFloat(e.target.value))}
                className="w-full accent-cyan-400 bg-white/10 h-1.5 rounded cursor-pointer"
              />
            </div>
            <div className="space-y-1">
              <div className="flex justify-between">
                <span className="text-white/70">Input y:</span>
                <span className="text-pink-300 font-bold">{yVal.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min="-3"
                max="3"
                step="0.1"
                value={yVal}
                onChange={(e) => setYVal(parseFloat(e.target.value))}
                className="w-full accent-pink-400 bg-white/10 h-1.5 rounded cursor-pointer"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            <div className="md:col-span-7 p-3.5 rounded-xl bg-[#090D22] border border-white/10 space-y-2.5">
              <div className="flex items-center justify-between border-b border-white/10 pb-1.5">
                <span className="text-amber-400 font-bold text-sm">
                  Product xy = {prod.toFixed(2)}
                </span>
                <span className={`px-2 py-0.5 rounded text-[10.5px] font-bold ${prod < 1 ? 'bg-emerald-500/20 text-emerald-300' : 'bg-amber-500/20 text-amber-300'}`}>
                  {caseName}
                </span>
              </div>

              <div className="p-2.5 rounded-lg bg-white/5 space-y-1">
                <span className="text-white/50 text-[10.5px] block">Applicable Formula:</span>
                <div className="text-amber-300 font-bold text-sm">
                  <InlineMath math={`\\tan^{-1}x + \\tan^{-1}y = ${formulaLatex}`} />
                </div>
              </div>

              <div className="flex justify-between text-white/80 pt-1 text-[11.5px]">
                <span>Evaluated Sum:</span>
                <span className="text-emerald-300 font-bold text-sm">
                  {resultRad.toFixed(4)} rad ({((resultRad * 180) / Math.PI).toFixed(2)}°)
                </span>
              </div>
            </div>

            <div className="md:col-span-5 p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-200 text-[11px] space-y-1.5">
              <span className="font-bold block text-amber-400">★ Critical Exam Trap:</span>
              <p className="text-white/80 leading-relaxed">
                Blindly using <InlineMath math="\tan^{-1}\frac{x+y}{1-xy}" /> when <InlineMath math="xy > 1" /> outputs a negative angle in Quadrant IV for two positive angles in Quadrant I!
              </p>
              <div className="text-white text-[10.5px]">
                You <strong>MUST</strong> add <InlineMath math="\pi" /> when <InlineMath math="x>0, y>0" /> and subtract <InlineMath math="\pi" /> when <InlineMath math="x<0, y<0" />.
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'complementary' && (
        <div className="p-4 rounded-xl bg-[#090D22] border border-white/10 space-y-3 font-mono text-xs">
          <span className="text-amber-400 font-bold block text-sm">
            Complementary Inverse Sums (= π/2)
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-3 rounded-lg bg-white/5 border border-cyan-500/30 space-y-1">
              <InlineMath math="\sin^{-1}x + \cos^{-1}x = \frac{\pi}{2}" />
              <span className="text-white/50 block text-[10px] pt-1">Condition: x ∈ [-1, 1]</span>
            </div>
            <div className="p-3 rounded-lg bg-white/5 border border-pink-500/30 space-y-1">
              <InlineMath math="\tan^{-1}x + \cot^{-1}x = \frac{\pi}{2}" />
              <span className="text-white/50 block text-[10px] pt-1">Condition: x ∈ ℝ (NCERT branch)</span>
            </div>
            <div className="p-3 rounded-lg bg-white/5 border border-emerald-500/30 space-y-1">
              <InlineMath math="\sec^{-1}x + \csc^{-1}x = \frac{\pi}{2}" />
              <span className="text-white/50 block text-[10px] pt-1">Condition: |x| ≥ 1</span>
            </div>
          </div>
        </div>
      )}

      {tab === 'negative' && (
        <div className="p-4 rounded-xl bg-[#090D22] border border-white/10 space-y-3 font-mono text-xs">
          <span className="text-amber-400 font-bold block text-sm">
            Negative Argument Rules: Odd vs π - Shift
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 space-y-1">
              <span className="text-emerald-400 font-bold block text-xs">Odd Symmetries (Minus pulled out):</span>
              <div className="text-white/80 space-y-1 text-[11px] pt-1">
                <div>• <InlineMath math="\sin^{-1}(-x) = -\sin^{-1}x" /></div>
                <div>• <InlineMath math="\tan^{-1}(-x) = -\tan^{-1}x" /></div>
                <div>• <InlineMath math="\csc^{-1}(-x) = -\csc^{-1}x" /></div>
              </div>
            </div>

            <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/30 space-y-1">
              <span className="text-amber-400 font-bold block text-xs">π - Shift Symmetries (Range in [0, π]):</span>
              <div className="text-white/80 space-y-1 text-[11px] pt-1">
                <div>• <InlineMath math="\cos^{-1}(-x) = \pi - \cos^{-1}x" /></div>
                <div>• <InlineMath math="\cot^{-1}(-x) = \pi - \cot^{-1}x" /></div>
                <div>• <InlineMath math="\sec^{-1}(-x) = \pi - \sec^{-1}x" /></div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
