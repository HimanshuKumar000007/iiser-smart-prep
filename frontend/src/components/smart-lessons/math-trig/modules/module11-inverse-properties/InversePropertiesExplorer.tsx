import { useState } from 'react';
import { RefreshCw, CheckCircle2 } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';

export function InversePropertiesExplorer() {
  const [xVal, setXVal] = useState<number>(0.6);
  const [yVal, setYVal] = useState<number>(0.8);

  // arctan x + arctan y analysis
  const prodXY = xVal * yVal;
  const rawSumAtan = Math.atan(xVal) + Math.atan(yVal);
  let branchCorrection = 'xy < 1: No adjustment needed';
  let branchTerm = 0;

  if (prodXY < 1) {
    branchCorrection = 'xy < 1 ⟹ Simple sum formula';
    branchTerm = 0;
  } else if (prodXY > 1 && xVal > 0) {
    branchCorrection = 'xy > 1, x > 0 ⟹ Add π (+180°)';
    branchTerm = Math.PI;
  } else if (prodXY > 1 && xVal < 0) {
    branchCorrection = 'xy > 1, x < 0 ⟹ Subtract π (-180°)';
    branchTerm = -Math.PI;
  }

  // Complementary check: arcsin x + arccos x = pi/2
  const sinInvX = Math.asin(xVal);
  const cosInvX = Math.acos(xVal);
  const compSum = sinInvX + cosInvX;

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-white/10 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold block">
            Laboratory 11 • Identities &amp; Branch Corrections
          </span>
          <h4 className="text-sm sm:text-base font-bold text-white font-heading">
            Inverse Tangent Addition &amp; Complementary Identity Studio
          </h4>
        </div>
        <button
          onClick={() => {
            setXVal(0.6);
            setYVal(0.8);
          }}
          className="self-start sm:self-auto px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-white/60 hover:text-white text-xs font-mono flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Reset (0.6, 0.8)</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono text-xs">
        <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
          <div className="flex justify-between">
            <span className="text-cyan-300 font-bold">Input x:</span>
            <span>{xVal.toFixed(2)}</span>
          </div>
          <input
            type="range"
            min="-2"
            max="2"
            step="0.1"
            value={xVal}
            onChange={(e) => setXVal(parseFloat(e.target.value))}
            className="w-full accent-cyan-500 cursor-pointer h-1.5 bg-white/10 rounded-lg"
          />
        </div>

        <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-1">
          <div className="flex justify-between">
            <span className="text-amber-300 font-bold">Input y:</span>
            <span>{yVal.toFixed(2)}</span>
          </div>
          <input
            type="range"
            min="-2"
            max="2"
            step="0.1"
            value={yVal}
            onChange={(e) => setYVal(parseFloat(e.target.value))}
            className="w-full accent-amber-500 cursor-pointer h-1.5 bg-white/10 rounded-lg"
          />
        </div>
      </div>

      {/* Addition Formula Branch Checker */}
      <div className="p-4 rounded-xl bg-[#060916] border border-white/10 space-y-2 font-mono text-xs">
        <div className="flex justify-between items-center text-amber-300 font-bold">
          <span>Product xy = {prodXY.toFixed(2)}</span>
          <span className="text-xs text-white/60 font-sans">{branchCorrection}</span>
        </div>
        <div className="grid grid-cols-2 gap-3 pt-1 border-t border-white/5">
          <div>
            <span className="text-[10px] text-white/40 block">tan⁻¹(x) + tan⁻¹(y):</span>
            <span className="text-sm font-bold text-white">{rawSumAtan.toFixed(4)} rad ({((rawSumAtan * 180) / Math.PI).toFixed(1)}°)</span>
          </div>
          <div>
            <span className="text-[10px] text-white/40 block">Branch Correction Term:</span>
            <span className="text-sm font-bold text-cyan-300">
              {branchTerm === 0 ? '0' : branchTerm > 0 ? '+π (+180°)' : '-π (-180°)'}
            </span>
          </div>
        </div>
      </div>

      {/* Complementary Identity Check */}
      {Math.abs(xVal) <= 1 && (
        <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 font-mono text-xs flex items-center justify-between">
          <span className="text-emerald-300 font-bold">
            sin⁻¹({xVal.toFixed(2)}) + cos⁻¹({xVal.toFixed(2)}) = {sinInvX.toFixed(3)} + {cosInvX.toFixed(3)} = {compSum.toFixed(4)}
          </span>
          <span className="text-emerald-400 font-bold flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" /> ≡ π/2 (1.5708)
          </span>
        </div>
      )}
    </div>
  );
}
