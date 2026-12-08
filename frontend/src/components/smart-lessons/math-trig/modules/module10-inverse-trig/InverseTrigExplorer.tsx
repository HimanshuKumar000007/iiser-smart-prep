import { useState } from 'react';
import { RefreshCw, CheckCircle2 } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';

export function InverseTrigExplorer() {
  const [fnType, setFnType] = useState<'arcsin' | 'arccos' | 'arctan' | 'arccot'>('arcsin');
  const [inputVal, setInputVal] = useState<number>(0.5);

  let outputRad = 0;
  let outputDeg = 0;
  let domainText = '[-1, 1]';
  let rangeText = '[-\\frac{\\pi}{2}, \\frac{\\pi}{2}]';
  let isValid = true;

  if (fnType === 'arcsin') {
    domainText = '[-1, 1]';
    rangeText = '[-\\frac{\\pi}{2}, \\frac{\\pi}{2}]';
    if (Math.abs(inputVal) <= 1) {
      outputRad = Math.asin(inputVal);
      outputDeg = (outputRad * 180) / Math.PI;
    } else {
      isValid = false;
    }
  } else if (fnType === 'arccos') {
    domainText = '[-1, 1]';
    rangeText = '[0, \\pi]';
    if (Math.abs(inputVal) <= 1) {
      outputRad = Math.acos(inputVal);
      outputDeg = (outputRad * 180) / Math.PI;
    } else {
      isValid = false;
    }
  } else if (fnType === 'arctan') {
    domainText = '(-\\infty, \\infty)';
    rangeText = '(-\\frac{\\pi}{2}, \\frac{\\pi}{2})';
    outputRad = Math.atan(inputVal);
    outputDeg = (outputRad * 180) / Math.PI;
  } else {
    domainText = '(-\\infty, \\infty)';
    rangeText = '(0, \\pi)';
    outputRad = Math.PI / 2 - Math.atan(inputVal);
    outputDeg = (outputRad * 180) / Math.PI;
  }

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-white/10 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold block">
            Laboratory 10 • Principal Value Branches
          </span>
          <h4 className="text-sm sm:text-base font-bold text-white font-heading">
            Inverse Trigonometric Function &amp; Domain Explorer
          </h4>
        </div>
        <button
          onClick={() => {
            setFnType('arcsin');
            setInputVal(0.5);
          }}
          className="self-start sm:self-auto px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-white/60 hover:text-white text-xs font-mono flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Reset</span>
        </button>
      </div>

      {/* Function Selector */}
      <div className="flex flex-wrap gap-2">
        {(['arcsin', 'arccos', 'arctan', 'arccot'] as const).map((type) => (
          <button
            key={type}
            onClick={() => setFnType(type)}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer ${
              fnType === type ? 'bg-amber-500 text-black shadow-md' : 'bg-white/5 text-white/60 hover:text-white'
            }`}
          >
            {type === 'arcsin' && 'sin⁻¹(x)'}
            {type === 'arccos' && 'cos⁻¹(x)'}
            {type === 'arctan' && 'tan⁻¹(x)'}
            {type === 'arccot' && 'cot⁻¹(x)'}
          </button>
        ))}
      </div>

      {/* Input Slider */}
      <div className="space-y-1.5 p-3 rounded-xl bg-black/40 border border-white/5 font-mono text-xs">
        <div className="flex justify-between">
          <span className="text-white/70">Input Ratio x:</span>
          <span className="text-amber-300 font-bold">{inputVal.toFixed(3)}</span>
        </div>
        <input
          type="range"
          min={fnType === 'arctan' || fnType === 'arccot' ? -5 : -1.5}
          max={fnType === 'arctan' || fnType === 'arccot' ? 5 : 1.5}
          step="0.05"
          value={inputVal}
          onChange={(e) => setInputVal(parseFloat(e.target.value))}
          className="w-full accent-amber-500 cursor-pointer h-1.5 bg-white/10 rounded-lg"
        />
        <div className="flex gap-1.5 pt-1 overflow-x-auto no-scrollbar">
          {[-1, -0.866, -0.707, -0.5, 0, 0.5, 0.707, 0.866, 1].map((val) => (
            <button
              key={val}
              onClick={() => setInputVal(val)}
              className={`px-2 py-0.5 rounded text-[10px] transition-all shrink-0 cursor-pointer ${
                Math.abs(inputVal - val) < 0.01 ? 'bg-amber-500 text-black font-bold' : 'bg-white/5 text-white/60'
              }`}
            >
              {val}
            </button>
          ))}
        </div>
      </div>

      {/* Output Card */}
      {isValid ? (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs text-center">
          <div className="p-3 rounded-xl bg-[#060916] border border-cyan-500/20">
            <span className="text-[10px] text-cyan-400 block font-bold">Principal Angle (rad)</span>
            <span className="text-base font-bold text-white">{outputRad.toFixed(4)} rad</span>
          </div>
          <div className="p-3 rounded-xl bg-[#060916] border border-amber-500/20">
            <span className="text-[10px] text-amber-400 block font-bold">Principal Angle (deg)</span>
            <span className="text-base font-bold text-amber-300">{outputDeg.toFixed(2)}°</span>
          </div>
          <div className="p-3 rounded-xl bg-[#060916] border border-emerald-500/20">
            <span className="text-[10px] text-emerald-400 block font-bold">Principal Range Bound</span>
            <span className="text-xs font-bold text-emerald-300"><InlineMath math={rangeText} /></span>
          </div>
        </div>
      ) : (
        <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/25 text-rose-300 text-xs font-mono text-center">
          <span className="font-bold text-sm block">Input Out of Domain!</span>
          <p className="text-rose-200/70">
            Domain of {fnType === 'arcsin' ? 'sin⁻¹(x)' : 'cos⁻¹(x)'} is strictly [-1, 1]. |x| = {Math.abs(inputVal).toFixed(2)} &gt; 1 is undefined over real numbers.
          </p>
        </div>
      )}
    </div>
  );
}
