import { useState } from 'react';
import { RefreshCw, Calculator } from 'lucide-react';
import { InlineMath, BlockMath } from '../../MathView';

export function CompoundAngleStudio() {
  const [angleA, setAngleA] = useState<number>(45);
  const [angleB, setAngleB] = useState<number>(30);
  const [op, setOp] = useState<'add' | 'sub'>('add');

  const radA = (angleA * Math.PI) / 180;
  const radB = (angleB * Math.PI) / 180;
  const combinedAngle = op === 'add' ? angleA + angleB : angleA - angleB;
  const combinedRad = (combinedAngle * Math.PI) / 180;

  const sinA = Math.sin(radA);
  const cosA = Math.cos(radA);
  const sinB = Math.sin(radB);
  const cosB = Math.cos(radB);

  // Exact formulas
  const cosCombined = op === 'add' ? cosA * cosB - sinA * sinB : cosA * cosB + sinA * sinB;
  const sinCombined = op === 'add' ? sinA * cosB + cosA * sinB : sinA * cosB - cosA * sinB;
  const tanA = Math.tan(radA);
  const tanB = Math.tan(radB);
  const denomTan = op === 'add' ? 1 - tanA * tanB : 1 + tanA * tanB;
  const tanCombined = Math.abs(denomTan) < 1e-5 ? null : (op === 'add' ? tanA + tanB : tanA - tanB) / denomTan;

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-[#090D22] border border-white/10 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold block">
            Laboratory 05 • Sum &amp; Difference Rotations
          </span>
          <h4 className="text-sm sm:text-base font-bold text-white font-heading">
            Compound Angle Rotation &amp; Identity Studio
          </h4>
        </div>
        <button
          onClick={() => {
            setAngleA(45);
            setAngleB(30);
            setOp('sub');
          }}
          className="self-start sm:self-auto px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-white/60 hover:text-white text-xs font-mono flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Preset 45° - 30° = 15°</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Angle A Control */}
        <div className="space-y-1.5 p-3 rounded-xl bg-black/40 border border-white/5">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-cyan-300 font-bold">Angle A: {angleA}°</span>
            <span className="text-white/50">{radA.toFixed(3)} rad</span>
          </div>
          <input
            type="range"
            min="0"
            max="180"
            step="15"
            value={angleA}
            onChange={(e) => setAngleA(parseInt(e.target.value, 10))}
            className="w-full accent-cyan-500 cursor-pointer h-1.5 bg-white/10 rounded-lg"
          />
        </div>

        {/* Angle B Control */}
        <div className="space-y-1.5 p-3 rounded-xl bg-black/40 border border-white/5">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-emerald-300 font-bold">Angle B: {angleB}°</span>
            <span className="text-white/50">{radB.toFixed(3)} rad</span>
          </div>
          <input
            type="range"
            min="0"
            max="180"
            step="15"
            value={angleB}
            onChange={(e) => setAngleB(parseInt(e.target.value, 10))}
            className="w-full accent-emerald-500 cursor-pointer h-1.5 bg-white/10 rounded-lg"
          />
        </div>
      </div>

      {/* Operation Selector */}
      <div className="flex items-center gap-3">
        <span className="text-xs font-mono text-white/70">Operation:</span>
        <div className="flex gap-2">
          <button
            onClick={() => setOp('add')}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
              op === 'add' ? 'bg-amber-500 text-black shadow-md' : 'bg-white/5 text-white/60'
            }`}
          >
            A + B ({angleA + angleB}°)
          </button>
          <button
            onClick={() => setOp('sub')}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
              op === 'sub' ? 'bg-amber-500 text-black shadow-md' : 'bg-white/5 text-white/60'
            }`}
          >
            A - B ({angleA - angleB}°)
          </button>
        </div>
      </div>

      {/* Results Display */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs">
        <div className="p-3 rounded-xl bg-[#060916] border border-cyan-500/20 space-y-1">
          <span className="text-[10px] text-cyan-400 block font-bold">sin({op === 'add' ? 'A + B' : 'A - B'})</span>
          <span className="text-base font-bold text-white">{sinCombined.toFixed(4)}</span>
          <span className="text-[10px] text-white/40 block">sinA cosB {op === 'add' ? '+' : '-'} cosA sinB</span>
        </div>

        <div className="p-3 rounded-xl bg-[#060916] border border-amber-500/20 space-y-1">
          <span className="text-[10px] text-amber-400 block font-bold">cos({op === 'add' ? 'A + B' : 'A - B'})</span>
          <span className="text-base font-bold text-white">{cosCombined.toFixed(4)}</span>
          <span className="text-[10px] text-white/40 block">cosA cosB {op === 'add' ? '-' : '+'} sinA sinB</span>
        </div>

        <div className="p-3 rounded-xl bg-[#060916] border border-emerald-500/20 space-y-1">
          <span className="text-[10px] text-emerald-400 block font-bold">tan({op === 'add' ? 'A + B' : 'A - B'})</span>
          <span className="text-base font-bold text-white">
            {tanCombined !== null ? tanCombined.toFixed(4) : 'Undefined'}
          </span>
          <span className="text-[10px] text-white/40 block">(tanA {op === 'add' ? '+' : '-'} tanB)/(1 {op === 'add' ? '-' : '+'} tanA tanB)</span>
        </div>
      </div>

      <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-[11px] text-rose-200">
        <strong>Classical Fallacy Warning:</strong> Notice that <InlineMath math="\sin(45^\circ + 30^\circ) = \sin 75^\circ \approx 0.9659" />, whereas <InlineMath math="\sin 45^\circ + \sin 30^\circ \approx 0.7071 + 0.5000 = 1.2071" />! Therefore, <InlineMath math="\sin(A+B) \ne \sin A + \sin B" />!
      </div>
    </div>
  );
}
