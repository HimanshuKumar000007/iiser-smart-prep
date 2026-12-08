import { useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';

export function MultipleAngleExplorer() {
  const [baseAngleDeg, setBaseAngleDeg] = useState<number>(30);
  const [mode, setMode] = useState<'double' | 'triple' | 'half'>('double');

  const baseRad = (baseAngleDeg * Math.PI) / 180;
  const sinBase = Math.sin(baseRad);
  const cosBase = Math.cos(baseRad);

  // Transformed angle calculations
  let transAngleDeg = 0;
  let formulaTitle = '';
  let sinTrans = 0;
  let cosTrans = 0;
  let tanTrans: number | null = null;

  if (mode === 'double') {
    transAngleDeg = 2 * baseAngleDeg;
    formulaTitle = 'Double Angle (2θ)';
    sinTrans = 2 * sinBase * cosBase;
    cosTrans = cosBase * cosBase - sinBase * sinBase;
    tanTrans = Math.abs(cosTrans) < 1e-5 ? null : sinTrans / cosTrans;
  } else if (mode === 'triple') {
    transAngleDeg = 3 * baseAngleDeg;
    formulaTitle = 'Triple Angle (3θ)';
    sinTrans = 3 * sinBase - 4 * Math.pow(sinBase, 3);
    cosTrans = 4 * Math.pow(cosBase, 3) - 3 * cosBase;
    tanTrans = Math.abs(cosTrans) < 1e-5 ? null : sinTrans / cosTrans;
  } else {
    transAngleDeg = baseAngleDeg / 2;
    formulaTitle = 'Half Angle (θ/2)';
    // Half angle sign depends on quadrant of theta/2
    const halfRad = baseRad / 2;
    sinTrans = Math.sin(halfRad);
    cosTrans = Math.cos(halfRad);
    tanTrans = Math.abs(cosTrans) < 1e-5 ? null : sinTrans / cosTrans;
  }

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-white/10 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold block">
            Laboratory 06 • Multiple Angles &amp; Half Angles
          </span>
          <h4 className="text-sm sm:text-base font-bold text-white font-heading">
            Double, Triple &amp; Half-Angle Formula Studio
          </h4>
        </div>
        <button
          onClick={() => {
            setBaseAngleDeg(30);
            setMode('double');
          }}
          className="self-start sm:self-auto px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-white/60 hover:text-white text-xs font-mono flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Reset</span>
        </button>
      </div>

      {/* Mode Selector */}
      <div className="flex gap-2">
        <button
          onClick={() => setMode('double')}
          className={`flex-1 py-1.5 px-3 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer ${
            mode === 'double' ? 'bg-amber-500 text-black shadow-md' : 'bg-white/5 text-white/60 hover:text-white'
          }`}
        >
          Double Angle (2θ)
        </button>
        <button
          onClick={() => setMode('triple')}
          className={`flex-1 py-1.5 px-3 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer ${
            mode === 'triple' ? 'bg-amber-500 text-black shadow-md' : 'bg-white/5 text-white/60 hover:text-white'
          }`}
        >
          Triple Angle (3θ)
        </button>
        <button
          onClick={() => setMode('half')}
          className={`flex-1 py-1.5 px-3 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer ${
            mode === 'half' ? 'bg-amber-500 text-black shadow-md' : 'bg-white/5 text-white/60 hover:text-white'
          }`}
        >
          Half Angle (θ/2)
        </button>
      </div>

      {/* Slider for Base Angle */}
      <div className="space-y-1.5 p-3 rounded-xl bg-black/40 border border-white/5">
        <div className="flex justify-between text-xs font-mono">
          <span className="text-white/70">Base Angle θ:</span>
          <span className="text-amber-300 font-bold">{baseAngleDeg}° &rarr; Transformed: <span className="text-cyan-300 font-bold">{transAngleDeg}°</span></span>
        </div>
        <input
          type="range"
          min="0"
          max="360"
          step="5"
          value={baseAngleDeg}
          onChange={(e) => setBaseAngleDeg(parseInt(e.target.value, 10))}
          className="w-full accent-amber-500 cursor-pointer h-1.5 bg-white/10 rounded-lg"
        />
      </div>

      {/* Numerical Results Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs">
        <div className="p-3 rounded-xl bg-[#060916] border border-cyan-500/20 space-y-1">
          <span className="text-[10px] text-cyan-400 font-bold block">sin({formulaTitle})</span>
          <span className="text-base font-bold text-white">{sinTrans.toFixed(4)}</span>
          {mode === 'double' && <span className="text-[10px] text-white/40 block">2 sinθ cosθ</span>}
          {mode === 'triple' && <span className="text-[10px] text-white/40 block">3 sinθ - 4 sin³θ</span>}
          {mode === 'half' && <span className="text-[10px] text-white/40 block">±√[(1 - cosθ)/2]</span>}
        </div>

        <div className="p-3 rounded-xl bg-[#060916] border border-amber-500/20 space-y-1">
          <span className="text-[10px] text-amber-400 font-bold block">cos({formulaTitle})</span>
          <span className="text-base font-bold text-white">{cosTrans.toFixed(4)}</span>
          {mode === 'double' && <span className="text-[10px] text-white/40 block">2 cos²θ - 1</span>}
          {mode === 'triple' && <span className="text-[10px] text-white/40 block">4 cos³θ - 3 cosθ</span>}
          {mode === 'half' && <span className="text-[10px] text-white/40 block">±√[(1 + cosθ)/2]</span>}
        </div>

        <div className="p-3 rounded-xl bg-[#060916] border border-emerald-500/20 space-y-1">
          <span className="text-[10px] text-emerald-400 font-bold block">tan({formulaTitle})</span>
          <span className="text-base font-bold text-white">{tanTrans !== null ? tanTrans.toFixed(4) : 'Undefined'}</span>
          {mode === 'double' && <span className="text-[10px] text-white/40 block">2 tanθ / (1 - tan²θ)</span>}
          {mode === 'triple' && <span className="text-[10px] text-white/40 block">(3 tanθ - tan³θ)/(1 - 3 tan²θ)</span>}
          {mode === 'half' && <span className="text-[10px] text-white/40 block">(1 - cosθ)/sinθ</span>}
        </div>
      </div>
    </div>
  );
}
