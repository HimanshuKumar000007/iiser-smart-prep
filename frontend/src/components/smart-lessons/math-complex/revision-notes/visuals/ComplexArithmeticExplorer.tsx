import React, { useState } from 'react';
import { InlineMath, BlockMath } from '../../MathView';

export const ComplexArithmeticExplorer: React.FC = () => {
  const [a, setA] = useState<number>(3);
  const [b, setB] = useState<number>(2);
  const [c, setC] = useState<number>(1);
  const [d, setD] = useState<number>(-2);
  const [op, setOp] = useState<'+' | '-' | '*' | '/'>('*');

  const formatComplex = (re: number, im: number): string => {
    const reStr = Number(re.toFixed(2)).toString();
    const imStr = Number(Math.abs(im).toFixed(2)).toString();
    if (im === 0) return reStr;
    if (re === 0) {
      if (im === 1) return 'i';
      if (im === -1) return '-i';
      return `${imStr}i`;
    }
    const sign = im >= 0 ? '+' : '-';
    const imPart = Math.abs(im) === 1 ? 'i' : `${imStr}i`;
    return `${reStr} ${sign} ${imPart}`;
  };

  const den = c * c + d * d;
  const isDivZero = op === '/' && den === 0;

  // Calculations
  let resultLatex = '';
  let stepsLatex = '';

  if (op === '+') {
    const sumRe = a + c;
    const sumIm = b + d;
    stepsLatex = `(${a} + ${c}) + i(${b} + ${d}) = ${formatComplex(sumRe, sumIm)}`;
    resultLatex = `z_1 + z_2 = ${formatComplex(sumRe, sumIm)}`;
  } else if (op === '-') {
    const diffRe = a - c;
    const diffIm = b - d;
    stepsLatex = `(${a} - (${c})) + i(${b} - (${d})) = ${formatComplex(diffRe, diffIm)}`;
    resultLatex = `z_1 - z_2 = ${formatComplex(diffRe, diffIm)}`;
  } else if (op === '*') {
    const prodRe = a * c - b * d;
    const prodIm = a * d + b * c;
    stepsLatex = `[(${a})(${c}) - (${b})(${d})] + i[(${a})(${d}) + (${b})(${c})] = ${a * c} - (${b * d}) + i(${a * d} + ${b * c}) = ${formatComplex(prodRe, prodIm)}`;
    resultLatex = `z_1 \\cdot z_2 = ${formatComplex(prodRe, prodIm)}`;
  } else if (op === '/') {
    if (den === 0) {
      stepsLatex = '\\text{Error: Division by } 0+0i \\text{ is undefined.}';
      resultLatex = '\\text{Undefined (Denominator is 0)}';
    } else {
      const divRe = (a * c + b * d) / den;
      const divIm = (b * c - a * d) / den;
      const numRe = a * c + b * d;
      const numIm = b * c - a * d;
      stepsLatex = `\\frac{(${formatComplex(a, b)})(${formatComplex(c, -d)})}{(${c})^2 + (${d})^2} = \\frac{(${numRe}) + i(${numIm})}{${den}} = ${formatComplex(divRe, divIm)}`;
      resultLatex = `\\frac{z_1}{z_2} = ${formatComplex(divRe, divIm)}`;
    }
  }

  return (
    <div className="p-4 rounded-xl bg-[#050814] border border-white/10 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300 font-bold block">
            Interactive Complex Arithmetic Lab
          </span>
          <span className="text-[11px] text-white/60">
            Set <InlineMath math="z_1 = a+ib" /> and <InlineMath math="z_2 = c+id" /> to view rigorous step-by-step evaluation
          </span>
        </div>

        <div className="flex gap-1.5">
          {(['+', '-', '*', '/'] as const).map((operation) => (
            <button
              key={operation}
              onClick={() => setOp(operation)}
              className={`w-8 h-8 rounded-lg font-mono font-bold text-sm transition cursor-pointer flex items-center justify-center ${
                op === operation
                  ? 'bg-amber-500 text-black'
                  : 'bg-white/5 text-white/70 hover:text-white border border-white/10'
              }`}
            >
              {operation === '*' ? '×' : operation === '/' ? '÷' : operation}
            </button>
          ))}
        </div>
      </div>

      {/* Inputs for z1 and z2 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* z1 card */}
        <div className="p-3.5 rounded-xl bg-[#090D22] border border-cyan-500/25 space-y-2.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-mono font-bold text-cyan-300">
              <InlineMath math={`z_1 = ${formatComplex(a, b)}`} />
            </span>
            <span className="text-white/40 font-mono text-[10.5px]">Operand 1</span>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[11px] font-mono text-white/75">
              <span>Real part (a): {a}</span>
              <input
                type="range"
                min="-6"
                max="6"
                value={a}
                onChange={(e) => setA(parseInt(e.target.value, 10))}
                className="w-28 accent-cyan-400"
              />
            </div>
            <div className="flex items-center justify-between text-[11px] font-mono text-white/75">
              <span>Imaginary part (b): {b}</span>
              <input
                type="range"
                min="-6"
                max="6"
                value={b}
                onChange={(e) => setB(parseInt(e.target.value, 10))}
                className="w-28 accent-cyan-400"
              />
            </div>
          </div>
        </div>

        {/* z2 card */}
        <div className="p-3.5 rounded-xl bg-[#090D22] border border-amber-500/25 space-y-2.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-mono font-bold text-amber-300">
              <InlineMath math={`z_2 = ${formatComplex(c, d)}`} />
            </span>
            <span className="text-white/40 font-mono text-[10.5px]">Operand 2</span>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[11px] font-mono text-white/75">
              <span>Real part (c): {c}</span>
              <input
                type="range"
                min="-6"
                max="6"
                value={c}
                onChange={(e) => setC(parseInt(e.target.value, 10))}
                className="w-28 accent-amber-400"
              />
            </div>
            <div className="flex items-center justify-between text-[11px] font-mono text-white/75">
              <span>Imaginary part (d): {d}</span>
              <input
                type="range"
                min="-6"
                max="6"
                value={d}
                onChange={(e) => setD(parseInt(e.target.value, 10))}
                className="w-28 accent-amber-400"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Result Display Box */}
      <div className="p-4 rounded-xl bg-[#090D22] border border-white/10 space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-mono uppercase text-white/50">
            Algebraic Steps &amp; Solution
          </span>
          {isDivZero && (
            <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-500/30">
              Zero Denominator
            </span>
          )}
        </div>

        <div className="overflow-x-auto py-1">
          <BlockMath math={resultLatex} />
        </div>

        <div className="p-2.5 rounded-lg bg-[#050814] border border-white/5 overflow-x-auto text-xs text-white/80 font-mono">
          <span className="text-[10.5px] uppercase text-cyan-300 block mb-1">
            Derivation Breakdown:
          </span>
          <BlockMath math={stepsLatex} />
        </div>
      </div>
    </div>
  );
};
