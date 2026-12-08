import React, { useState, useMemo } from 'react';
import { InlineMath, BlockMath } from '../../MathView';
import { fmtNum } from '../../limitsEngine';

export const ExponentialLogLimitsLab: React.FC = () => {
  const [subType, setSubType] = useState<'one-pow-inf' | 'exp-ratio' | 'log-ratio'>('one-pow-inf');
  const [expK, setExpK] = useState<number>(3); // for (1 + kx)^(1/x) or (e^(kx)-1)/x
  const [hStep, setHStep] = useState<number>(0.05);

  // 1^inf calculations: (1 + k*x)^(1/x) -> e^k
  const onePowInfExact = Math.exp(expK);
  const onePowInfApprox = Math.pow(1 + expK * hStep, 1 / hStep);

  // exp ratio: (e^(k*x) - 1) / x -> k
  const expRatioExact = expK;
  const expRatioApprox = Math.expm1(expK * hStep) / hStep;

  // log ratio: ln(1 + k*x) / x -> k
  const logRatioExact = expK;
  const logRatioApprox = Math.log1p(expK * hStep) / hStep;

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-[#070A18] border border-cyan-500/25 space-y-4">
      {/* Header and Toggle */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
            Module 06 Lab: Exponential &amp; Logarithmic Limit Engine
          </span>
          <h4 className="text-sm font-bold text-white font-heading">
            1^∞ Indeterminate Theorem, Euler Constant e &amp; ln Relations
          </h4>
        </div>

        <div className="flex items-center gap-1.5 p-1 bg-black/40 rounded-xl border border-white/10">
          {(['one-pow-inf', 'exp-ratio', 'log-ratio'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setSubType(t)}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono transition cursor-pointer ${
                subType === t
                  ? 'bg-cyan-500/25 text-cyan-200 border border-cyan-500/40 font-bold'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              {t === 'one-pow-inf' ? '1^∞ Form e^L' : t === 'exp-ratio' ? '(e^kx - 1)/x' : 'ln(1+kx)/x'}
            </button>
          ))}
        </div>
      </div>

      {/* Main Interactive Calculation Display */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        <div className="md:col-span-7 p-4 rounded-xl bg-[#090D22] border border-white/10 space-y-3 font-mono text-xs">
          {subType === 'one-pow-inf' && (
            <>
              <span className="text-cyan-300 font-bold block">Universal 1^∞ Theorem:</span>
              <div className="p-3 rounded-lg bg-black/60 text-center text-amber-300 text-sm overflow-x-auto">
                <BlockMath math={`\\lim_{x \\to 0} (1 + ${expK}x)^{\\frac{1}{x}} = e^{\\lim_{x \\to 0} \\frac{1}{x} [(${expK}x)]} = e^{${expK}} \\approx ${onePowInfExact.toFixed(4)}`} />
              </div>

              <div className="space-y-1.5 text-slate-300 text-[11px]">
                <span className="text-emerald-400 font-bold block">General Master Formula:</span>
                <p className="bg-white/[0.02] p-2 rounded border border-white/5 font-sans">
                  Whenever <InlineMath math="f(x) \to 1" /> and <InlineMath math="g(x) \to \infty" />:
                  <br />
                  <span className="font-mono text-cyan-300 block text-center py-1">
                    <InlineMath math="\lim [f(x)]^{g(x)} = e^{\lim g(x)[f(x) - 1]}" />
                  </span>
                  Transforms any 1^∞ power indeterminate into a standard 0/0 or 0·∞ product limit in the exponent!
                </p>
              </div>
            </>
          )}

          {subType === 'exp-ratio' && (
            <>
              <span className="text-cyan-300 font-bold block">Exponential Base Formula:</span>
              <div className="p-3 rounded-lg bg-black/60 text-center text-amber-300 text-sm overflow-x-auto">
                <BlockMath math={`\\lim_{x \\to 0} \\frac{e^{${expK}x} - 1}{x} = ${expK}`} />
              </div>

              <div className="space-y-1.5 text-slate-300 text-[11px]">
                <span className="text-emerald-400 font-bold block">Arbitrary Base Generalization:</span>
                <div className="bg-white/[0.02] p-2 rounded border border-white/5 font-mono text-center text-cyan-200">
                  <InlineMath math="\lim_{x \to 0} \frac{a^x - 1}{x} = \ln a \quad (a > 0)" />
                </div>
              </div>
            </>
          )}

          {subType === 'log-ratio' && (
            <>
              <span className="text-cyan-300 font-bold block">Logarithmic Standard Formula:</span>
              <div className="p-3 rounded-lg bg-black/60 text-center text-amber-300 text-sm overflow-x-auto">
                <BlockMath math={`\\lim_{x \\to 0} \\frac{\\ln(1 + ${expK}x)}{x} = ${expK}`} />
              </div>

              <div className="space-y-1.5 text-slate-300 text-[11px]">
                <span className="text-emerald-400 font-bold block">Base-a Logarithm:</span>
                <div className="bg-white/[0.02] p-2 rounded border border-white/5 font-mono text-center text-cyan-200">
                  <InlineMath math="\lim_{x \to 0} \frac{\log_a(1 + x)}{x} = \frac{1}{\ln a} = \log_a e" />
                </div>
              </div>
            </>
          )}
        </div>

        {/* Controls and Numerical Probe */}
        <div className="md:col-span-5 space-y-3 text-xs font-mono">
          {/* Coefficient k Slider */}
          <div className="p-3 rounded-xl bg-[#090D22] border border-white/5 space-y-2">
            <div className="flex justify-between">
              <span className="text-white/70">Coefficient k:</span>
              <span className="text-amber-300 font-bold">k = {expK}</span>
            </div>
            <input
              type="range"
              min="1"
              max="5"
              step="1"
              value={expK}
              onChange={(e) => setExpK(parseInt(e.target.value, 10))}
              className="w-full accent-amber-400 cursor-pointer"
            />
          </div>

          {/* Approach Distance h Slider */}
          <div className="p-3 rounded-xl bg-[#090D22] border border-white/5 space-y-2">
            <div className="flex justify-between">
              <span className="text-white/70">Approaching Step x:</span>
              <span className="text-cyan-300 font-bold">x = {hStep.toFixed(3)}</span>
            </div>
            <input
              type="range"
              min="0.001"
              max="0.2"
              step="0.005"
              value={hStep}
              onChange={(e) => setHStep(parseFloat(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </div>

          {/* Real-time numerical convergence */}
          <div className="p-3 rounded-xl bg-black/40 border border-cyan-500/30 space-y-1.5 text-center">
            <span className="text-[10px] text-white/50 uppercase block">Numerical vs Exact:</span>
            <div className="text-xs text-white">
              Evaluated at x = {hStep.toFixed(3)}:
              <span className="text-amber-300 font-bold ml-1">
                {subType === 'one-pow-inf'
                  ? onePowInfApprox.toFixed(4)
                  : subType === 'exp-ratio'
                  ? expRatioApprox.toFixed(4)
                  : logRatioApprox.toFixed(4)}
              </span>
            </div>
            <div className="text-sm font-bold text-emerald-400">
              Analytical Limit: {subType === 'one-pow-inf' ? onePowInfExact.toFixed(4) : expK}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
