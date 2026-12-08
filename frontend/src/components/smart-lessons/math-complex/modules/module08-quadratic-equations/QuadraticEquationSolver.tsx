import React, { useState } from 'react';
import { RefreshCw, Calculator, CheckCircle2, AlertTriangle, Layers } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';

export function QuadraticEquationSolver() {
  const [a, setA] = useState(1);
  const [b, setB] = useState(-5);
  const [c, setC] = useState(6);
  const [method, setMethod] = useState<'formula' | 'square' | 'factor'>('formula');

  const isLinear = a === 0;

  // Discriminant
  const D = b * b - 4 * a * c;

  // Roots
  let root1 = '';
  let root2 = '';
  let isComplex = false;

  if (!isLinear) {
    if (D > 0) {
      const sqrtD = Math.sqrt(D);
      const r1 = (-b + sqrtD) / (2 * a);
      const r2 = (-b - sqrtD) / (2 * a);
      root1 = Number.isInteger(r1) ? r1.toString() : r1.toFixed(3);
      root2 = Number.isInteger(r2) ? r2.toString() : r2.toFixed(3);
    } else if (D === 0) {
      const r = -b / (2 * a);
      root1 = Number.isInteger(r) ? r.toString() : r.toFixed(3);
      root2 = root1;
    } else {
      isComplex = true;
      const realPart = (-b / (2 * a)).toFixed(2);
      const imagPart = (Math.sqrt(-D) / Math.abs(2 * a)).toFixed(2);
      root1 = `${realPart} + ${imagPart}i`;
      root2 = `${realPart} - ${imagPart}i`;
    }
  }

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-white/10 shadow-xl space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30">
              Interactive Lab 08
            </span>
            <span className="text-xs font-mono text-white/50">Quadratic Equation Engine</span>
          </div>
          <h3 className="text-base sm:text-lg font-bold text-white font-heading mt-1">
            Quadratic Equation Solver &amp; Step-by-Step Derivation
          </h3>
        </div>
        <button
          onClick={() => {
            setA(1);
            setB(-5);
            setC(6);
            setMethod('formula');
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
          onClick={() => { setA(1); setB(-5); setC(6); }}
          className="px-2.5 py-1 rounded bg-white/5 hover:bg-white/10 text-white/80 text-xs font-mono"
        >
          x² - 5x + 6 = 0
        </button>
        <button
          onClick={() => { setA(1); setB(4); setC(13); }}
          className="px-2.5 py-1 rounded bg-white/5 hover:bg-white/10 text-white/80 text-xs font-mono"
        >
          x² + 4x + 13 = 0 (Complex)
        </button>
        <button
          onClick={() => { setA(1); setB(-6); setC(9); }}
          className="px-2.5 py-1 rounded bg-white/5 hover:bg-white/10 text-white/80 text-xs font-mono"
        >
          x² - 6x + 9 = 0 (Repeated)
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Sliders for a, b, c */}
        <div className="lg:col-span-5 space-y-3 p-4 rounded-xl bg-[#060916]/80 border border-white/5">
          <div className="text-xs font-mono text-amber-300 font-bold">
            Equation: {a !== 0 ? `${a}x²` : ''} {b >= 0 ? `+ ${b}x` : `- ${Math.abs(b)}x`} {c >= 0 ? `+ ${c}` : `- ${Math.abs(c)}`} = 0
          </div>

          <div>
            <div className="flex justify-between text-xs font-mono text-white/60 mb-1">
              <span>Coeff a = {a}</span>
              {a === 0 && <span className="text-rose-400 font-bold">Linear Degeneracy!</span>}
            </div>
            <input
              type="range"
              min="-4"
              max="4"
              value={a}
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
              min="-8"
              max="8"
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
              min="-15"
              max="15"
              value={c}
              onChange={(e) => setC(parseInt(e.target.value, 10))}
              className="w-full accent-amber-500"
            />
          </div>
        </div>

        {/* Live Solution Card */}
        <div className="lg:col-span-7 space-y-4">
          {isLinear ? (
            <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-xs font-mono text-rose-300 space-y-2">
              <span className="font-bold block">Degenerate Linear Case (a = 0):</span>
              <p>When <InlineMath math="a = 0" />, the equation reduces to the linear equation <InlineMath math="{b}x + " />{c} = 0$.</p>
              <div className="text-white font-bold">
                {b !== 0 ? `x = ${(-c / b).toFixed(2)}` : (c === 0 ? 'Infinite solutions (0 = 0)' : 'No solution (contradiction)')}
              </div>
            </div>
          ) : (
            <div className="p-4 rounded-xl bg-gradient-to-r from-amber-500/10 via-[#060916] to-[#060916] border border-amber-500/20 space-y-3">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-white/50">Discriminant D = b² - 4ac:</span>
                <span className={`font-bold ${D > 0 ? 'text-emerald-400' : D === 0 ? 'text-cyan-400' : 'text-rose-400'}`}>
                  D = ({b})² - 4({a})({c}) = {D}
                </span>
              </div>

              {/* Step-by-Step Working */}
              <div className="p-3 rounded-lg bg-[#090D22] text-xs font-mono space-y-1 text-white/80">
                <div>Formula: x = \frac{`{-(<InlineMath math="{b}) \\pm \\sqrt{" />{D}}}`}{`{2(${a})}`}</div>
                {D < 0 && (
                  <div className="text-amber-300">
                    \sqrt{`{<InlineMath math="{D}}`} = \sqrt{`{-" />{-D}}`} = i\sqrt{`{${-D}}`} ≈ {(Math.sqrt(-D)).toFixed(2)}i
                  </div>
                )}
                <div className="pt-2 border-t border-white/5 font-bold text-sm text-white flex items-center justify-between">
                  <span>Roots:</span>
                  <span className="text-amber-300 font-mono">
                    x₁ = {root1}, &nbsp; x₂ = {root2}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs font-mono text-white/50">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>
                  {D > 0 ? 'Two distinct real roots' : D === 0 ? 'One repeated real root (multiplicity 2)' : 'Two non-real complex conjugate roots'}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
