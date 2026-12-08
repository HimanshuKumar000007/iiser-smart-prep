import React, { useState } from 'react';
import { Plus, Minus, X, Divide, RefreshCw, CheckCircle2, AlertCircle } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';

export function ComplexArithmeticStudio() {
  const [a, setA] = useState(2);
  const [b, setB] = useState(3);
  const [c, setC] = useState(4);
  const [d, setD] = useState(-1);
  const [operation, setOperation] = useState<'+' | '-' | '*' | '/'>('*');

  // Compute results
  let resRe = 0;
  let resIm = 0;
  let isDivZero = false;
  let denominator = 1;

  if (operation === '+') {
    resRe = a + c;
    resIm = b + d;
  } else if (operation === '-') {
    resRe = a - c;
    resIm = b - d;
  } else if (operation === '*') {
    // (a+ib)(c+id) = (ac - bd) + i(ad + bc)
    resRe = a * c - b * d;
    resIm = a * d + b * c;
  } else if (operation === '/') {
    denominator = c * c + d * d;
    if (denominator === 0) {
      isDivZero = true;
    } else {
      resRe = (a * c + b * d) / denominator;
      resIm = (b * c - a * d) / denominator;
    }
  }

  const formatComplex = (re: number, im: number) => {
    const formattedRe = Number.isInteger(re) ? re.toString() : re.toFixed(2);
    const absIm = Math.abs(im);
    const formattedIm = Number.isInteger(absIm) ? absIm.toString() : absIm.toFixed(2);
    if (im >= 0) return `${formattedRe} + ${formattedIm}i`;
    return `${formattedRe} - ${formattedIm}i`;
  };

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-white/10 shadow-xl space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30">
              Interactive Lab 03
            </span>
            <span className="text-xs font-mono text-white/50">Algebraic Operations</span>
          </div>
          <h3 className="text-base sm:text-lg font-bold text-white font-heading mt-1">
            Complex Arithmetic &amp; Conjugate Realization Studio
          </h3>
        </div>
        <button
          onClick={() => {
            setA(2);
            setB(3);
            setC(4);
            setD(-1);
            setOperation('*');
          }}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 text-xs font-mono transition-colors self-start sm:self-auto cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Reset Inputs</span>
        </button>
      </div>

      {/* Inputs for z1 and z2 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* z1 Box */}
        <div className="p-4 rounded-xl bg-[#060916]/80 border border-white/5 space-y-3">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-amber-400 font-bold">First Number: z₁</span>
            <span className="text-white font-bold">{formatComplex(a, b)}</span>
          </div>
          <div>
            <div className="flex justify-between text-[11px] font-mono text-white/50 mb-1">
              <span>Real a = {a}</span>
            </div>
            <input
              type="range"
              min="-6"
              max="6"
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
              min="-6"
              max="6"
              value={b}
              onChange={(e) => setB(parseInt(e.target.value, 10))}
              className="w-full accent-amber-500"
            />
          </div>
        </div>

        {/* z2 Box */}
        <div className="p-4 rounded-xl bg-[#060916]/80 border border-white/5 space-y-3">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-cyan-400 font-bold">Second Number: z₂</span>
            <span className="text-white font-bold">{formatComplex(c, d)}</span>
          </div>
          <div>
            <div className="flex justify-between text-[11px] font-mono text-white/50 mb-1">
              <span>Real c = {c}</span>
            </div>
            <input
              type="range"
              min="-6"
              max="6"
              value={c}
              onChange={(e) => setC(parseInt(e.target.value, 10))}
              className="w-full accent-cyan-500"
            />
          </div>
          <div>
            <div className="flex justify-between text-[11px] font-mono text-white/50 mb-1">
              <span>Imaginary d = {d}</span>
            </div>
            <input
              type="range"
              min="-6"
              max="6"
              value={d}
              onChange={(e) => setD(parseInt(e.target.value, 10))}
              className="w-full accent-cyan-500"
            />
          </div>
        </div>
      </div>

      {/* Operation Selector Buttons */}
      <div className="flex items-center justify-center gap-2 sm:gap-4 p-2 rounded-xl bg-[#060916] border border-white/5">
        <button
          onClick={() => setOperation('+')}
          className={`px-3 sm:px-4 py-2 rounded-lg text-xs font-mono font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
            operation === '+' ? 'bg-amber-500 text-black shadow-md' : 'bg-white/5 text-white/70 hover:bg-white/10'
          }`}
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add (z₁ + z₂)</span>
        </button>
        <button
          onClick={() => setOperation('-')}
          className={`px-3 sm:px-4 py-2 rounded-lg text-xs font-mono font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
            operation === '-' ? 'bg-amber-500 text-black shadow-md' : 'bg-white/5 text-white/70 hover:bg-white/10'
          }`}
        >
          <Minus className="w-3.5 h-3.5" />
          <span>Subtract (z₁ - z₂)</span>
        </button>
        <button
          onClick={() => setOperation('*')}
          className={`px-3 sm:px-4 py-2 rounded-lg text-xs font-mono font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
            operation === '*' ? 'bg-amber-500 text-black shadow-md' : 'bg-white/5 text-white/70 hover:bg-white/10'
          }`}
        >
          <X className="w-3.5 h-3.5" />
          <span>Multiply (z₁ × z₂)</span>
        </button>
        <button
          onClick={() => setOperation('/')}
          className={`px-3 sm:px-4 py-2 rounded-lg text-xs font-mono font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
            operation === '/' ? 'bg-amber-500 text-black shadow-md' : 'bg-white/5 text-white/70 hover:bg-white/10'
          }`}
        >
          <Divide className="w-3.5 h-3.5" />
          <span>Divide (z₁ / z₂)</span>
        </button>
      </div>

      {/* Calculation & Derivation Breakdown */}
      <div className="p-4 sm:p-5 rounded-xl bg-gradient-to-r from-amber-500/10 via-[#060916] to-[#060916] border border-amber-500/20 space-y-3">
        <span className="text-xs font-mono text-amber-300 font-bold uppercase tracking-wider block">
          Step-by-Step Algebraic Expansion:
        </span>

        {operation === '+' && (
          <div className="text-xs sm:text-[13px] text-white/80 space-y-1 font-mono">
            <div>z₁ + z₂ = ({a} + {b}i) + ({c} + {d}i)</div>
            <div>= ({a} + {c}) + i({b} + {d})</div>
            <div className="text-amber-300 font-bold">= {a + c} + ({b + d})i = {formatComplex(resRe, resIm)}</div>
          </div>
        )}

        {operation === '-' && (
          <div className="text-xs sm:text-[13px] text-white/80 space-y-1 font-mono">
            <div>z₁ - z₂ = ({a} + {b}i) - ({c} + {d}i)</div>
            <div>= ({a} - ({c})) + i({b} - ({d}))</div>
            <div className="text-amber-300 font-bold">= {a - c} + ({b - d})i = {formatComplex(resRe, resIm)}</div>
          </div>
        )}

        {operation === '*' && (
          <div className="text-xs sm:text-[13px] text-white/80 space-y-1 font-mono">
            <div>z₁ · z₂ = ({a} + {b}i)({c} + {d}i)</div>
            <div>= {a}({c}) + {a}({d}i) + ({b}i)({c}) + ({b}i)({d}i)</div>
            <div>= {a * c} + {a * d}i + {b * c}i + {b * d}(i²)</div>
            <div>= {a * c} + ({a * d + b * c})i + {b * d}(-1)</div>
            <div>= ({a * c} - {b * d}) + i({a * d + b * c})</div>
            <div className="text-amber-300 font-bold text-sm sm:text-base pt-1">
              = {resRe} + ({resIm})i = {formatComplex(resRe, resIm)}
            </div>
          </div>
        )}

        {operation === '/' && (
          isDivZero ? (
            <div className="flex items-center gap-2 text-rose-400 text-xs font-mono p-3 bg-rose-500/10 border border-rose-500/30 rounded-lg">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>Division by zero is undefined! z₂ = 0 + 0i.</span>
            </div>
          ) : (
            <div className="text-xs sm:text-[13px] text-white/80 space-y-1 font-mono">
              <div>Multiply numerator and denominator by conjugate z̄₂ = ({c} - ({d})i):</div>
              <div>\frac{`{<InlineMath math="{a} + " />{b}i}`}{`{<InlineMath math="{c} + " />{d}i}`} × \frac{`{<InlineMath math="{c} - (" />{d})i}`}{`{<InlineMath math="{c} - (" />{d})i}`}</div>
              <div>Denominator: {c}² + ({d})² = {denominator}</div>
              <div>Numerator: ({a}·{c} + {b}·{d}) + i({b}·{c} - {a}·{d}) = {a * c + b * d} + ({b * c - a * d})i</div>
              <div className="text-amber-300 font-bold text-sm sm:text-base pt-1">
                = \frac{`{<InlineMath math="{a * c + b * d}}`}{`{" />{denominator}}`} + i\frac{`{<InlineMath math="{b * c - a * d}}`}{`{" />{denominator}}`} ≈ {formatComplex(resRe, resIm)}
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
}
