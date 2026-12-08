import React, { useState } from 'react';
import { InlineMath } from '../../MathView';
import { FunctionGraphSvg } from './FunctionGraphSvg';
import { sampleDiscontinuousBranches } from './mathPlotUtils';

export const CompositionInverseVisual: React.FC = () => {
  const [xInput, setXInput] = useState<number>(3);
  const [order, setOrder] = useState<'fog' | 'gof'>('fog');

  // g(x) = x + 1, f(u) = u^2
  const gVal = xInput + 1;
  const fOfG = gVal * gVal;
  const fVal = xInput * xInput;
  const gOfF = fVal + 1;

  // Reflection across y = x for restricted f(x) = x^2 (x >= 0) and f^-1(x) = sqrt(x)
  const parabolaPos = sampleDiscontinuousBranches((x) => (x >= 0 ? x * x : NaN), 0, 2.2, 0, 4.5, 80, 10);
  const sqrtBranch = sampleDiscontinuousBranches((x) => (x >= 0 ? Math.sqrt(x) : NaN), 0, 4.5, 0, 4.5, 100, 10);
  const identityLine: Array<[number, number]> = [[-1, -1], [4.5, 4.5]];

  return (
    <div className="space-y-4">
      {/* Interactive Composition Pipeline */}
      <div className="p-4 rounded-xl bg-[#050814] border border-white/10 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300 font-bold block">
              Function Pipeline: <InlineMath math="f(u) = u^2,\; g(x) = x + 1" />
            </span>
            <span className="text-[11px] text-white/60">
              Slide input <InlineMath math="x" /> or flip composition order to see why <InlineMath math="f \circ g \neq g \circ f" />.
            </span>
          </div>

          <div className="flex gap-1.5">
            <button
              onClick={() => setOrder('fog')}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition cursor-pointer ${
                order === 'fog' ? 'bg-amber-500 text-black' : 'bg-white/5 text-white/70 border border-white/10'
              }`}
            >
              (f ∘ g)(x)
            </button>
            <button
              onClick={() => setOrder('gof')}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition cursor-pointer ${
                order === 'gof' ? 'bg-cyan-500 text-black' : 'bg-white/5 text-white/70 border border-white/10'
              }`}
            >
              (g ∘ f)(x)
            </button>
          </div>
        </div>

        <label className="flex items-center justify-between gap-3 text-xs bg-[#090D22] px-3 py-2 rounded-lg border border-white/10">
          <span className="font-mono text-white/75">Input x = <strong className="text-amber-300">{xInput}</strong></span>
          <input
            type="range"
            min={-4}
            max={4}
            step={1}
            value={xInput}
            onChange={(e) => setXInput(Number(e.target.value))}
            className="w-44 accent-amber-400"
          />
        </label>

        {/* Visual Flow Boxes */}
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 items-center text-center text-xs font-mono">
          <div className="p-2.5 rounded-lg bg-[#090D22] border border-white/15">
            <span className="text-[10px] text-white/50 block">Input</span>
            <strong className="text-white text-sm">x = {xInput}</strong>
          </div>
          <div className="p-2.5 rounded-lg bg-cyan-500/10 border border-cyan-500/30">
            <span className="text-[10px] text-cyan-300 block">
              {order === 'fog' ? 'Step 1: g(x) = x+1' : 'Step 1: f(x) = x²'}
            </span>
            <strong className="text-white text-sm">
              {order === 'fog' ? gVal : fVal}
            </strong>
          </div>
          <div className="text-white/40 hidden sm:block">⟶</div>
          <div className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/30">
            <span className="text-[10px] text-amber-300 block">
              {order === 'fog' ? 'Step 2: f(g(x))' : 'Step 2: g(f(x))'}
            </span>
            <strong className="text-amber-200 text-sm">
              {order === 'fog' ? fOfG : gOfF}
            </strong>
          </div>
          <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30">
            <span className="text-[10px] text-emerald-300 block">Algebraic Rule</span>
            <InlineMath math={order === 'fog' ? '(x + 1)^2' : 'x^2 + 1'} />
          </div>
        </div>
      </div>

      {/* Inverse Reflection Graph about y = x */}
      <div className="p-4 rounded-xl bg-[#050814] border border-white/10 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="text-[11px] font-mono uppercase text-cyan-300 font-bold">
            Symmetry About <InlineMath math="y = x" /> — Restricted Quadratic Inversion
          </span>
          <div className="flex flex-wrap gap-3 text-[11px] font-mono">
            <span className="text-amber-300">● f(x) = x², x ∈ [0, ∞)</span>
            <span className="text-cyan-300">● f⁻¹(x) = √x</span>
            <span className="text-white/50">--- y = x</span>
          </div>
        </div>
        <FunctionGraphSvg
          ariaLabel="Graph showing f(x)=x^2 restricted to x>=0 reflected across y=x to yield inverse f^-1(x)=sqrt(x)"
          branches={parabolaPos}
          referenceCurves={[
            { branches: sqrtBranch, stroke: '#38bdf8' },
            { branches: [identityLine], stroke: 'rgba(226,232,240,0.45)', dashed: true },
          ]}
          closedPoints={[[0, 0], [1, 1], [2, 4], [4, 2]]}
          xRange={[-1, 5]}
          yRange={[-1, 5]}
          heightClass="h-56"
          highlightAnnotations={[
            { x: 2, y: 4, text: '(2, 4) ∈ f' },
            { x: 3.1, y: 1.9, text: '(4, 2) ∈ f⁻¹' },
          ]}
        />
        <p className="text-[11px] text-white/65">
          Over all <InlineMath math="\mathbb{R}" />, <InlineMath math="f(x) = x^2" /> fails injectivity (<InlineMath math="(-2)^2 = 2^2" />). Restricting its domain to <InlineMath math="[0, \infty)" /> and codomain to <InlineMath math="[0, \infty)" /> makes it bijective with inverse <InlineMath math="f^{-1}(x) = \sqrt{x}" />.
        </p>
      </div>
    </div>
  );
};
