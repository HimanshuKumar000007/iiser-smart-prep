import { useState } from 'react';
import { Percent, TrendingUp, AlertTriangle } from 'lucide-react';

export function ErrorCalculator() {
  const [errorA, setErrorA] = useState(2); // %
  const [errorB, setErrorB] = useState(1); // %
  const [errorC, setErrorC] = useState(3); // %
  const [errorD, setErrorD] = useState(4); // %

  // Formula: X = a³ b² / (c √d)
  // Powers: a: 3, b: 2, c: 1, d: 0.5
  const contribA = 3 * errorA;
  const contribB = 2 * errorB;
  const contribC = 1 * errorC;
  const contribD = 0.5 * errorD;
  const totalPercentError = contribA + contribB + contribC + contribD;

  const contributions = [
    { label: 'a (power 3)', value: contribA, raw: errorA, factor: '3 ×' },
    { label: 'b (power 2)', value: contribB, raw: errorB, factor: '2 ×' },
    { label: 'c (power 1)', value: contribC, raw: errorC, factor: '1 ×' },
    { label: 'd (power 1/2)', value: contribD, raw: errorD, factor: '0.5 ×' },
  ];

  const maxContributor = contributions.reduce((prev, current) =>
    prev.value > current.value ? prev : current
  );

  return (
    <div className="rounded-xl border border-rose-500/20 bg-[#0C0F26] p-5 space-y-4">
      <div className="flex items-center justify-between pb-2 border-b border-white/5">
        <div className="flex items-center gap-2">
          <Percent className="w-4 h-4 text-rose-400" />
          <h4 className="text-[13.5px] font-bold text-white tracking-wide">
            Interactive Error Propagation Simulator
          </h4>
        </div>
        <span className="text-[10.5px] uppercase tracking-wider font-semibold text-rose-400 bg-rose-950/50 px-2 py-0.5 rounded border border-rose-500/20">
          X = a³ b² / (c √d)
        </span>
      </div>

      <p className="text-[12px] text-white/60">
        Adjust individual percentage uncertainties to see how errors combine constructively:
      </p>

      {/* Sliders Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {/* Error a */}
        <div className="p-3 rounded-lg bg-[#060814] border border-white/5 space-y-1.5">
          <div className="flex justify-between text-[11px] text-white/60">
            <span>% error in a</span>
            <span className="font-mono text-cyan-300 font-bold">{errorA}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="10"
            step="0.5"
            value={errorA}
            onChange={(e) => setErrorA(parseFloat(e.target.value))}
            className="w-full h-1.5 bg-[#12162E] rounded appearance-none cursor-pointer accent-cyan-400"
          />
          <span className="text-[10px] text-white/40 block">contrib: +{contribA}%</span>
        </div>

        {/* Error b */}
        <div className="p-3 rounded-lg bg-[#060814] border border-white/5 space-y-1.5">
          <div className="flex justify-between text-[11px] text-white/60">
            <span>% error in b</span>
            <span className="font-mono text-cyan-300 font-bold">{errorB}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="10"
            step="0.5"
            value={errorB}
            onChange={(e) => setErrorB(parseFloat(e.target.value))}
            className="w-full h-1.5 bg-[#12162E] rounded appearance-none cursor-pointer accent-cyan-400"
          />
          <span className="text-[10px] text-white/40 block">contrib: +{contribB}%</span>
        </div>

        {/* Error c */}
        <div className="p-3 rounded-lg bg-[#060814] border border-white/5 space-y-1.5">
          <div className="flex justify-between text-[11px] text-white/60">
            <span>% error in c</span>
            <span className="font-mono text-cyan-300 font-bold">{errorC}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="10"
            step="0.5"
            value={errorC}
            onChange={(e) => setErrorC(parseFloat(e.target.value))}
            className="w-full h-1.5 bg-[#12162E] rounded appearance-none cursor-pointer accent-cyan-400"
          />
          <span className="text-[10px] text-white/40 block">contrib: +{contribC}%</span>
        </div>

        {/* Error d */}
        <div className="p-3 rounded-lg bg-[#060814] border border-white/5 space-y-1.5">
          <div className="flex justify-between text-[11px] text-white/60">
            <span>% error in d</span>
            <span className="font-mono text-cyan-300 font-bold">{errorD}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="10"
            step="0.5"
            value={errorD}
            onChange={(e) => setErrorD(parseFloat(e.target.value))}
            className="w-full h-1.5 bg-[#12162E] rounded appearance-none cursor-pointer accent-cyan-400"
          />
          <span className="text-[10px] text-white/40 block">contrib: +{contribD}%</span>
        </div>
      </div>

      {/* Result Card */}
      <div className="p-4 rounded-xl bg-gradient-to-r from-rose-950/30 to-[#070A18] border border-rose-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <span className="text-[10.5px] uppercase font-bold tracking-wider text-rose-400 block">
            Maximum Propagated Uncertainty
          </span>
          <div className="text-[12px] text-white/60 mt-0.5">
            %ΔX = 3(%Δa) + 2(%Δb) + 1(%Δc) + 0.5(%Δd)
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-3xl font-black text-rose-300 font-mono">
            ±{totalPercentError.toFixed(1)}%
          </span>
        </div>
      </div>

      {/* Key Insight */}
      <div className="flex items-start gap-2 text-[11.5px] text-white/60 bg-white/[0.02] p-2.5 rounded-lg border border-white/5">
        <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
        <span>
          <strong className="text-amber-300">Dominant Contributor: </strong>
          Quantity <strong className="text-white">{maxContributor.label}</strong> adds {maxContributor.value.toFixed(1)}% error ({((maxContributor.value / (totalPercentError || 1)) * 100).toFixed(0)}% of total uncertainty).
        </span>
      </div>
    </div>
  );
}
