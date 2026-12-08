import React, { useState } from 'react';
import { RefreshCw, CheckCircle2, AlertTriangle, Layers } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';

type OpType = 'add' | 'sub' | 'mul' | 'div';

export const FunctionAlgebraExplorer: React.FC = () => {
  const [selectedPair, setSelectedPair] = useState<'radicals' | 'rational' | 'linear_poly'>('radicals');
  const [op, setOp] = useState<OpType>('add');
  const [testPoint, setTestPoint] = useState<number>(2);

  const getPairData = () => {
    switch (selectedPair) {
      case 'radicals':
        return {
          fName: 'f(x) = \\sqrt{x - 1}',
          gName: 'g(x) = \\sqrt{5 - x}',
          domF: '[1, \\infty)',
          domG: '(-\\infty, 5]',
          domCommon: '[1, 5]',
          domDiv: '[1, 5)', // g(x) = 0 at x = 5
          evalF: (x: number) => (x >= 1 ? Math.sqrt(x - 1) : NaN),
          evalG: (x: number) => (x <= 5 ? Math.sqrt(5 - x) : NaN),
          divExclusion: 'x = 5 (since g(5) = 0)',
        };
      case 'rational':
        return {
          fName: 'f(x) = x^2 - 1',
          gName: 'g(x) = x - 1',
          domF: '\\mathbb{R}',
          domG: '\\mathbb{R}',
          domCommon: '\\mathbb{R}',
          domDiv: '\\mathbb{R} \\setminus \\{1\\}',
          evalF: (x: number) => x * x - 1,
          evalG: (x: number) => x - 1,
          divExclusion: 'x = 1 (removable discontinuity)',
        };
      case 'linear_poly':
        return {
          fName: 'f(x) = 2x + 1',
          gName: 'g(x) = x - 2',
          domF: '\\mathbb{R}',
          domG: '\\mathbb{R}',
          domCommon: '\\mathbb{R}',
          domDiv: '\\mathbb{R} \\setminus \\{2\\}',
          evalF: (x: number) => 2 * x + 1,
          evalG: (x: number) => x - 2,
          divExclusion: 'x = 2 (vertical asymptote)',
        };
    }
  };

  const data = getPairData();
  const fVal = data.evalF(testPoint);
  const gVal = data.evalG(testPoint);

  let resVal = NaN;
  if (!isNaN(fVal) && !isNaN(gVal)) {
    if (op === 'add') resVal = fVal + gVal;
    else if (op === 'sub') resVal = fVal - gVal;
    else if (op === 'mul') resVal = fVal * gVal;
    else if (op === 'div') resVal = gVal !== 0 ? fVal / gVal : NaN;
  }

  const opSymbols: Record<OpType, string> = {
    add: '+',
    sub: '-',
    mul: '\\times',
    div: '/',
  };

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-cyan-500/30 space-y-5 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
            <h4 className="text-base sm:text-lg font-bold text-white font-heading">
              Interactive Lab 10 • Function Algebra &amp; Domain Intersection Explorer
            </h4>
          </div>
          <p className="text-xs sm:text-[13px] text-white/70">
            Combine real functions through addition, subtraction, multiplication, and division, and observe the strict intersection domain laws with denominator zero-exclusions.
          </p>
        </div>

        <button
          onClick={() => {
            setSelectedPair('radicals');
            setOp('add');
            setTestPoint(2);
          }}
          className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-white/80 transition-all flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
        >
          <RefreshCw className="w-3.5 h-3.5 text-cyan-400" />
          Reset Pair
        </button>
      </div>

      {/* Preset Pairs */}
      <div className="space-y-1.5">
        <label className="text-xs font-mono text-white/50 uppercase block">Function Pair Benchmark</label>
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'radicals', label: 'Radicals: √(x-1) & √(5-x)' },
            { id: 'rational', label: 'Rational / Removable: (x²-1) & (x-1)' },
            { id: 'linear_poly', label: 'Linear: (2x+1) & (x-2)' },
          ].map((pair) => (
            <button
              key={pair.id}
              onClick={() => setSelectedPair(pair.id as any)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer ${
                selectedPair === pair.id
                  ? 'bg-cyan-500 text-black shadow'
                  : 'bg-[#060814] text-white/70 hover:text-white border border-white/10'
              }`}
            >
              {pair.label}
            </button>
          ))}
        </div>
      </div>

      {/* Operations Selector */}
      <div className="space-y-1.5">
        <label className="text-xs font-mono text-white/50 uppercase block">Select Algebraic Operation</label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {[
            { id: 'add', label: 'Sum (f + g)(x)' },
            { id: 'sub', label: 'Difference (f - g)(x)' },
            { id: 'mul', label: 'Product (f · g)(x)' },
            { id: 'div', label: 'Quotient (f / g)(x)' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setOp(item.id as OpType)}
              className={`p-2.5 rounded-xl text-xs font-mono font-bold border transition-all cursor-pointer text-center ${
                op === item.id
                  ? 'bg-amber-500 text-black border-amber-400 shadow'
                  : 'bg-[#060814] text-white/70 hover:text-white border-white/10'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Domain Analysis Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
        <div className="p-3.5 rounded-xl bg-[#060814] border border-white/5 space-y-1">
          <span className="text-cyan-400 font-bold block uppercase text-[10.5px]">Domain of f(x)</span>
          <div className="text-sm font-bold text-white"><InlineMath math={data.domF} /></div>
          <p className="text-[11px] text-white/50 font-sans">Formula: <InlineMath math={data.fName} /></p>
        </div>

        <div className="p-3.5 rounded-xl bg-[#060814] border border-white/5 space-y-1">
          <span className="text-amber-400 font-bold block uppercase text-[10.5px]">Domain of g(x)</span>
          <div className="text-sm font-bold text-white"><InlineMath math={data.domG} /></div>
          <p className="text-[11px] text-white/50 font-sans">Formula: <InlineMath math={data.gName} /></p>
        </div>

        <div className="p-3.5 rounded-xl bg-[#060814] border border-emerald-500/30 space-y-1">
          <span className="text-emerald-400 font-bold block uppercase text-[10.5px]">
            {op === 'div' ? 'Domain of Quotient (f/g)' : 'Domain of Operation'}
          </span>
          <div className="text-sm font-bold text-emerald-300">
            <InlineMath math={op === 'div' ? data.domDiv : data.domCommon} />
          </div>
          <p className="text-[11px] text-white/50 font-sans">
            {op === 'div' ? `Excludes ${data.divExclusion}` : 'Intersection Dom(f) ∩ Dom(g)'}
          </p>
        </div>
      </div>

      {/* Interactive Value Evaluation Slider */}
      <div className="p-4 rounded-xl bg-[#060814] border border-white/5 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
          <span className="text-white/60 font-mono">Interactive Point Probe: x = {testPoint}</span>
          <input
            type="range"
            min="0"
            max="6"
            step="0.5"
            value={testPoint}
            onChange={(e) => setTestPoint(Number(e.target.value))}
            className="w-full sm:w-48 accent-cyan-400"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-mono pt-1">
          <div className="p-2.5 rounded-lg bg-[#04060E] border border-white/5">
            <span className="text-white/40 block text-[10px]">f({testPoint}) =</span>
            <span className="text-cyan-300 font-bold">{isNaN(fVal) ? 'Undefined' : fVal.toFixed(2)}</span>
          </div>
          <div className="p-2.5 rounded-lg bg-[#04060E] border border-white/5">
            <span className="text-white/40 block text-[10px]">g({testPoint}) =</span>
            <span className="text-amber-300 font-bold">{isNaN(gVal) ? 'Undefined' : gVal.toFixed(2)}</span>
          </div>
          <div className={`p-2.5 rounded-lg border ${isNaN(resVal) ? 'bg-rose-500/10 border-rose-500/30' : 'bg-emerald-500/10 border-emerald-500/30'}`}>
            <span className="text-white/40 block text-[10px]">Result ({opSymbols[op]}) =</span>
            <span className={`font-bold ${isNaN(resVal) ? 'text-rose-400' : 'text-emerald-300'}`}>
              {isNaN(resVal) ? 'UNDEFINED (Outside Domain)' : resVal.toFixed(2)}
            </span>
          </div>
        </div>
      </div>

      <div className="p-3 rounded-xl bg-[#04060E] border border-white/5 text-xs text-white/70 leading-relaxed font-sans">
        <strong>Critical IISER IAT Distinction:</strong> Never confuse the product function <InlineMath math="(fg)(x) = f(x)g(x)" /> with function composition <InlineMath math="(f \circ g)(x) = f(g(x))" />. The product multiplies values; composition nests operations!
      </div>
    </div>
  );
};
