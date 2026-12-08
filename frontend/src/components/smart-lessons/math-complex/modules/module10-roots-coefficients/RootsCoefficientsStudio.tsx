import React, { useState } from 'react';
import { RefreshCw, Calculator, ArrowRight, Layers, Sliders } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';

export function RootsCoefficientsStudio() {
  const [a, setA] = useState(2);
  const [b, setB] = useState(-7);
  const [c, setC] = useState(3);
  const [transformMode, setTransformMode] = useState<'reciprocal' | 'squared' | 'negatives'>('reciprocal');

  const safeA = a === 0 ? 1 : a;

  // Vieta Relations
  const sum = -b / safeA;
  const product = c / safeA;

  // Symmetric expressions
  const sumSq = sum * sum - 2 * product; // alpha^2 + beta^2 = S^2 - 2P
  const sumCube = Math.pow(sum, 3) - 3 * product * sum; // alpha^3 + beta^3 = S^3 - 3SP
  const sumRecip = product !== 0 ? sum / product : 0; // 1/alpha + 1/beta = S/P

  // Transformed equation coefficients
  let transA = 1;
  let transB = 0;
  let transC = 0;
  let transDesc = '';

  if (transformMode === 'reciprocal') {
    // roots 1/alpha, 1/beta: cx^2 + bx + a = 0
    transA = c;
    transB = b;
    transC = safeA;
    transDesc = 'Roots are 1/α and 1/β (cx² + bx + a = 0)';
  } else if (transformMode === 'squared') {
    // roots alpha^2, beta^2: Sum = S^2 - 2P, Prod = P^2
    transA = 1;
    transB = -(sumSq);
    transC = product * product;
    transDesc = 'Roots are α² and β² (x² - (S² - 2P)x + P² = 0)';
  } else if (transformMode === 'negatives') {
    // roots -alpha, -beta: ax^2 - bx + c = 0
    transA = safeA;
    transB = -b;
    transC = c;
    transDesc = 'Roots are -α and -β (ax² - bx + c = 0)';
  }

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-white/10 shadow-xl space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30">
              Interactive Lab 10
            </span>
            <span className="text-xs font-mono text-white/50">Vieta's Relations</span>
          </div>
          <h3 className="text-base sm:text-lg font-bold text-white font-heading mt-1">
            Vieta's Formulas &amp; Symmetric Root Transformations
          </h3>
        </div>
        <button
          onClick={() => {
            setA(2);
            setB(-7);
            setC(3);
            setTransformMode('reciprocal');
          }}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 text-xs font-mono transition-colors self-start sm:self-auto cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Reset</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Sliders for a, b, c */}
        <div className="lg:col-span-5 space-y-3 p-4 rounded-xl bg-[#060916]/80 border border-white/5">
          <div className="text-xs font-mono text-amber-300 font-bold">
            Equation: {safeA}x² {b >= 0 ? `+ <InlineMath math="{b}x` : `- " />{Math.abs(b)}x`} {c >= 0 ? `+ <InlineMath math="{c}` : `- " />{Math.abs(c)}`} = 0
          </div>

          <div>
            <div className="flex justify-between text-xs font-mono text-white/60 mb-1">
              <span>Coeff a = {safeA}</span>
            </div>
            <input
              type="range"
              min="1"
              max="5"
              value={safeA}
              onChange={(e) => setA(parseInt(e.target.value, 10))}
              className="w-full accent-amber-500"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs font-mono text-white/60 mb-1">
              <span>Coeff b = {b}</span>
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

          <div>
            <div className="flex justify-between text-xs font-mono text-white/60 mb-1">
              <span>Constant c = {c}</span>
            </div>
            <input
              type="range"
              min="-10"
              max="10"
              value={c}
              onChange={(e) => setC(parseInt(e.target.value, 10))}
              className="w-full accent-amber-500"
            />
          </div>
        </div>

        {/* Vieta Outputs & Symmetric Functions */}
        <div className="lg:col-span-7 space-y-4">
          <div className="grid grid-cols-2 gap-3 text-xs font-mono">
            <div className="p-3 rounded-xl bg-[#090D22] border border-amber-500/20">
              <span className="text-white/40 block text-[10px]">Sum of Roots (S)</span>
              <span className="text-amber-300 font-bold text-sm">
                α + β = -b/a = {sum.toFixed(2)}
              </span>
            </div>
            <div className="p-3 rounded-xl bg-[#090D22] border border-cyan-500/20">
              <span className="text-white/40 block text-[10px]">Product of Roots (P)</span>
              <span className="text-cyan-300 font-bold text-sm">
                αβ = c/a = {product.toFixed(2)}
              </span>
            </div>
          </div>

          {/* Symmetric Functions Evaluation */}
          <div className="p-3.5 rounded-xl bg-[#060916]/80 border border-white/5 space-y-2 text-xs font-mono">
            <span className="text-white/50 uppercase tracking-wider block text-[11px]">Symmetric Evaluations:</span>
            <div className="flex justify-between">
              <span>α² + β² = S² - 2P:</span>
              <span className="text-amber-300 font-bold">{sumSq.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>α³ + β³ = S³ - 3SP:</span>
              <span className="text-amber-300 font-bold">{sumCube.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>1/α + 1/β = S/P:</span>
              <span className="text-amber-300 font-bold">{sumRecip.toFixed(2)}</span>
            </div>
          </div>

          {/* Root Transformation Mode */}
          <div className="p-3.5 rounded-xl bg-gradient-to-r from-amber-500/10 via-[#060916] to-[#060916] border border-amber-500/20 space-y-2 text-xs font-mono">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setTransformMode('reciprocal')}
                className={`px-2 py-1 rounded ${transformMode === 'reciprocal' ? 'bg-amber-500 text-black font-bold' : 'bg-white/5 text-white/70'}`}
              >
                1/α, 1/β
              </button>
              <button
                onClick={() => setTransformMode('squared')}
                className={`px-2 py-1 rounded ${transformMode === 'squared' ? 'bg-amber-500 text-black font-bold' : 'bg-white/5 text-white/70'}`}
              >
                α², β²
              </button>
              <button
                onClick={() => setTransformMode('negatives')}
                className={`px-2 py-1 rounded ${transformMode === 'negatives' ? 'bg-amber-500 text-black font-bold' : 'bg-white/5 text-white/70'}`}
              >
                -α, -β
              </button>
            </div>
            <div className="text-white/70 text-[11px] pt-1">{transDesc}</div>
            <div className="text-amber-300 font-bold text-sm">
              Transformed Eq: {transA}x² {transB >= 0 ? `+ <InlineMath math="{transB.toFixed(1)}x` : `- " />{Math.abs(transB).toFixed(1)}x`} {transC >= 0 ? `+ <InlineMath math="{transC.toFixed(1)}` : `- " />{Math.abs(transC).toFixed(1)}`} = 0
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
