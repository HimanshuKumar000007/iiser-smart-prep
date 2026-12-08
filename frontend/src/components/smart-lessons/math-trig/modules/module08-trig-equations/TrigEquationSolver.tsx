import { useState } from 'react';
import { RefreshCw, CheckCircle2 } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';

export function TrigEquationSolver() {
  const [fnType, setFnType] = useState<'sin' | 'cos' | 'tan'>('sin');
  const [targetVal, setTargetVal] = useState<number>(0.5);

  let principalAlphaDeg = 0;
  let solutionsIn2Pi: number[] = [];
  let generalFormula = '';

  if (fnType === 'sin') {
    if (Math.abs(targetVal) <= 1) {
      principalAlphaDeg = (Math.asin(targetVal) * 180) / Math.PI;
      const sol1 = ((principalAlphaDeg % 360) + 360) % 360;
      const sol2 = (((180 - principalAlphaDeg) % 360) + 360) % 360;
      solutionsIn2Pi = Array.from(new Set([sol1, sol2])).sort((a, b) => a - b);
      generalFormula = `x = n\\pi + (-1)^n (${principalAlphaDeg.toFixed(1)}^\\circ)`;
    }
  } else if (fnType === 'cos') {
    if (Math.abs(targetVal) <= 1) {
      principalAlphaDeg = (Math.acos(targetVal) * 180) / Math.PI;
      const sol1 = principalAlphaDeg;
      const sol2 = 360 - principalAlphaDeg;
      solutionsIn2Pi = Array.from(new Set([sol1, sol2])).sort((a, b) => a - b);
      generalFormula = `x = 2n\\pi \\pm ${principalAlphaDeg.toFixed(1)}^\\circ`;
    }
  } else {
    principalAlphaDeg = (Math.atan(targetVal) * 180) / Math.PI;
    const sol1 = ((principalAlphaDeg % 360) + 360) % 360;
    const sol2 = ((sol1 + 180) % 360);
    solutionsIn2Pi = Array.from(new Set([sol1, sol2])).sort((a, b) => a - b);
    generalFormula = `x = n\\pi + ${principalAlphaDeg.toFixed(1)}^\\circ`;
  }

  const hasRealSol = fnType === 'tan' || Math.abs(targetVal) <= 1;

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-white/10 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold block">
            Laboratory 08 • Periodic Solutions
          </span>
          <h4 className="text-sm sm:text-base font-bold text-white font-heading">
            Trigonometric Equation Solver &amp; Interval Root Finder
          </h4>
        </div>
        <button
          onClick={() => {
            setFnType('sin');
            setTargetVal(0.5);
          }}
          className="self-start sm:self-auto px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-white/60 hover:text-white text-xs font-mono flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Reset sin x = 0.5</span>
        </button>
      </div>

      {/* Function Type Selector */}
      <div className="flex gap-2">
        {(['sin', 'cos', 'tan'] as const).map((type) => (
          <button
            key={type}
            onClick={() => setFnType(type)}
            className={`flex-1 py-1.5 px-3 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer ${
              fnType === type ? 'bg-amber-500 text-black shadow-md' : 'bg-white/5 text-white/60 hover:text-white'
            }`}
          >
            {type} x = k
          </button>
        ))}
      </div>

      {/* Target Value Slider & Presets */}
      <div className="space-y-1.5 p-3 rounded-xl bg-black/40 border border-white/5">
        <div className="flex justify-between text-xs font-mono">
          <span className="text-white/70">Target Value (k):</span>
          <span className="text-amber-300 font-bold">{targetVal.toFixed(3)}</span>
        </div>
        <input
          type="range"
          min={fnType === 'tan' ? -3 : -1.5}
          max={fnType === 'tan' ? 3 : 1.5}
          step="0.05"
          value={targetVal}
          onChange={(e) => setTargetVal(parseFloat(e.target.value))}
          className="w-full accent-amber-500 cursor-pointer h-1.5 bg-white/10 rounded-lg"
        />
        <div className="flex gap-1 pt-1 overflow-x-auto no-scrollbar">
          {[-1, -0.866, -0.707, -0.5, 0, 0.5, 0.707, 0.866, 1].map((val) => (
            <button
              key={val}
              onClick={() => setTargetVal(val)}
              className={`px-2 py-0.5 rounded text-[10px] font-mono transition-all shrink-0 cursor-pointer ${
                Math.abs(targetVal - val) < 0.01 ? 'bg-amber-500 text-black font-bold' : 'bg-white/5 text-white/60 hover:text-white'
              }`}
            >
              {val}
            </button>
          ))}
        </div>
      </div>

      {/* Solution Analysis Card */}
      {hasRealSol ? (
        <div className="p-4 rounded-xl bg-black/40 border border-white/5 space-y-3 font-mono text-xs">
          <div className="flex justify-between items-center">
            <span className="text-white/50">General Solution (n &isin; &Zopf;):</span>
            <span className="text-amber-300 font-bold"><InlineMath math={generalFormula} /></span>
          </div>

          <div className="pt-2 border-t border-white/5 space-y-1">
            <span className="text-white/50 block text-[11px]">Solutions in [0, 2π) / [0°, 360°):</span>
            <div className="flex flex-wrap gap-2 pt-1">
              {solutionsIn2Pi.map((deg, i) => (
                <span key={i} className="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{deg.toFixed(1)}° ({((deg * Math.PI) / 180).toFixed(3)} rad)</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/25 text-rose-300 text-xs font-mono text-center space-y-1">
          <span className="font-bold text-sm block">No Real Solutions Exist!</span>
          <p className="text-rose-200/70">
            For real angles, range of {fnType} x is [-1, 1]. The target |k| = {Math.abs(targetVal).toFixed(2)} &gt; 1 violates the fundamental domain bounds.
          </p>
        </div>
      )}
    </div>
  );
}
