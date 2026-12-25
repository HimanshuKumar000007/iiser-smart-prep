import { useState } from 'react';
import { Percent, AlertTriangle } from 'lucide-react';

type PropagationMode = 'composite_power' | 'sum_diff' | 'product_quotient';

export function ErrorCalculator() {
  const [mode, setMode] = useState<PropagationMode>('composite_power');

  // Mode 1: Composite power law X = a^3 * b^2 / (c * sqrt(d))
  const [errorA, setErrorA] = useState(2); // %
  const [errorB, setErrorB] = useState(1); // %
  const [errorC, setErrorC] = useState(3); // %
  const [errorD, setErrorD] = useState(4); // %

  // Mode 2: Addition / Subtraction Z = A +/- B
  const [valA, setValA] = useState(10.0);
  const [absErrA, setAbsErrA] = useState(0.2);
  const [valB, setValB] = useState(4.0);
  const [absErrB, setAbsErrB] = useState(0.1);
  const [sumOp, setSumOp] = useState<'+' | '−'>('−');

  // Mode 3: Product / Quotient Z = A * B / C
  const [relA, setRelA] = useState(1.0); // %
  const [relB, setRelB] = useState(2.0); // %
  const [relC, setRelC] = useState(1.5); // %

  const contribA = 3 * errorA;
  const contribB = 2 * errorB;
  const contribC = 1 * errorC;
  const contribD = 0.5 * errorD;
  const totalPercentError = contribA + contribB + contribC + contribD;

  const contributions = [
    { label: 'a (power 3)', value: contribA },
    { label: 'b (power 2)', value: contribB },
    { label: 'c (power 1)', value: contribC },
    { label: 'd (power 1/2)', value: contribD },
  ];
  const maxContributor = contributions.reduce((prev, current) =>
    current.value > prev.value ? current : prev
  );

  const sumCentral = sumOp === '+' ? valA + valB : valA - valB;
  const combinedAbsErr = absErrA + absErrB;
  const sumRelPct = sumCentral !== 0 ? (combinedAbsErr / Math.abs(sumCentral)) * 100 : 0;

  const totalProdQuotPct = relA + relB + relC;

  return (
    <div className="rounded-xl border border-rose-500/20 bg-[#0C0F26] p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-white/5">
        <div className="flex items-center gap-2">
          <Percent className="w-4 h-4 text-rose-400" />
          <h4 className="text-[13.5px] font-bold text-white tracking-wide">
            Interactive Error Propagation Calculator
          </h4>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'sum_diff' as const, label: 'Z = A ± B' },
            { id: 'product_quotient' as const, label: 'Z = A·B / C' },
            { id: 'composite_power' as const, label: 'X = a³b² / (c√d)' },
          ].map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setMode(m.id)}
              className={`px-2.5 py-1 rounded-lg text-[10.5px] font-mono font-semibold cursor-pointer transition-colors ${
                mode === m.id
                  ? 'bg-rose-500/25 text-rose-200 border border-rose-500/40'
                  : 'bg-white/5 text-white/50 hover:text-white border border-white/10'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      {mode === 'sum_diff' && (
        <>
          <div className="flex items-center justify-between gap-2 text-[12px] text-white/70">
            <span>Absolute errors ALWAYS add even when central values are subtracted: ΔZ = ΔA + ΔB</span>
            <div className="flex gap-1">
              {(['+', '−'] as const).map((op) => (
                <button
                  key={op}
                  type="button"
                  onClick={() => setSumOp(op)}
                  className={`px-2.5 py-0.5 rounded font-mono font-bold cursor-pointer ${
                    sumOp === op
                      ? 'bg-cyan-500/25 text-cyan-200 border border-cyan-500/40'
                      : 'bg-white/5 text-white/50 border border-white/10'
                  }`}
                >
                  {op}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3 rounded-lg bg-[#060814] border border-white/5 space-y-1">
              <div className="flex justify-between text-[11px] text-white/60">
                <span>Value A</span>
                <span className="font-mono text-cyan-300 font-bold">{valA.toFixed(1)}</span>
              </div>
              <input type="range" min="1" max="20" step="0.5" value={valA} onChange={(e) => setValA(parseFloat(e.target.value))} className="w-full h-1.5 bg-[#12162E] rounded appearance-none cursor-pointer accent-cyan-400" />
            </div>
            <div className="p-3 rounded-lg bg-[#060814] border border-white/5 space-y-1">
              <div className="flex justify-between text-[11px] text-white/60">
                <span>Abs err ΔA</span>
                <span className="font-mono text-rose-300 font-bold">±{absErrA.toFixed(2)}</span>
              </div>
              <input type="range" min="0.05" max="1" step="0.05" value={absErrA} onChange={(e) => setAbsErrA(parseFloat(e.target.value))} className="w-full h-1.5 bg-[#12162E] rounded appearance-none cursor-pointer accent-rose-400" />
            </div>
            <div className="p-3 rounded-lg bg-[#060814] border border-white/5 space-y-1">
              <div className="flex justify-between text-[11px] text-white/60">
                <span>Value B</span>
                <span className="font-mono text-cyan-300 font-bold">{valB.toFixed(1)}</span>
              </div>
              <input type="range" min="1" max="20" step="0.5" value={valB} onChange={(e) => setValB(parseFloat(e.target.value))} className="w-full h-1.5 bg-[#12162E] rounded appearance-none cursor-pointer accent-cyan-400" />
            </div>
            <div className="p-3 rounded-lg bg-[#060814] border border-white/5 space-y-1">
              <div className="flex justify-between text-[11px] text-white/60">
                <span>Abs err ΔB</span>
                <span className="font-mono text-rose-300 font-bold">±{absErrB.toFixed(2)}</span>
              </div>
              <input type="range" min="0.05" max="1" step="0.05" value={absErrB} onChange={(e) => setAbsErrB(parseFloat(e.target.value))} className="w-full h-1.5 bg-[#12162E] rounded appearance-none cursor-pointer accent-rose-400" />
            </div>
          </div>

          <div className="p-4 rounded-xl bg-gradient-to-r from-rose-950/30 to-[#070A18] border border-rose-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <span className="text-[10.5px] uppercase font-bold tracking-wider text-rose-400 block">
                Result for Z = A {sumOp} B
              </span>
              <div className="text-[12px] text-white/60 mt-0.5 font-mono">
                ΔZ = {absErrA.toFixed(2)} + {absErrB.toFixed(2)} = ±{combinedAbsErr.toFixed(2)} (relative: ±{sumRelPct.toFixed(1)}%)
              </div>
            </div>
            <span className="text-xl sm:text-2xl font-black text-rose-300 font-mono">
              ({sumCentral.toFixed(2)} ± {combinedAbsErr.toFixed(2)})
            </span>
          </div>
        </>
      )}

      {mode === 'product_quotient' && (
        <>
          <p className="text-[12px] text-white/60">
            For products and quotients Z = A · B / C, maximum fractional (and percentage) errors ALWAYS add: %ΔZ = %ΔA + %ΔB + %ΔC.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { label: '% error in A', val: relA, set: setRelA },
              { label: '% error in B', val: relB, set: setRelB },
              { label: '% error in C (divisor)', val: relC, set: setRelC },
            ].map((item) => (
              <div key={item.label} className="p-3 rounded-lg bg-[#060814] border border-white/5 space-y-1.5">
                <div className="flex justify-between text-[11px] text-white/60">
                  <span>{item.label}</span>
                  <span className="font-mono text-cyan-300 font-bold">{item.val.toFixed(1)}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="10"
                  step="0.5"
                  value={item.val}
                  onChange={(e) => item.set(parseFloat(e.target.value))}
                  className="w-full h-1.5 bg-[#12162E] rounded appearance-none cursor-pointer accent-cyan-400"
                />
              </div>
            ))}
          </div>
          <div className="p-4 rounded-xl bg-gradient-to-r from-rose-950/30 to-[#070A18] border border-rose-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <span className="text-[10.5px] uppercase font-bold tracking-wider text-rose-400 block">
                Maximum Percentage Uncertainty (%ΔZ)
              </span>
              <div className="text-[12px] text-white/60 mt-0.5 font-mono">
                %ΔZ = {relA.toFixed(1)}% + {relB.toFixed(1)}% + {relC.toFixed(1)}%
              </div>
            </div>
            <span className="text-3xl font-black text-rose-300 font-mono">
              ±{totalProdQuotPct.toFixed(1)}%
            </span>
          </div>
        </>
      )}

      {mode === 'composite_power' && (
        <>
          <p className="text-[12px] text-white/60">
            Adjust individual percentage uncertainties to see how powers amplify error contributions constructively:
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { name: 'a', val: errorA, set: setErrorA, contrib: contribA },
              { name: 'b', val: errorB, set: setErrorB, contrib: contribB },
              { name: 'c', val: errorC, set: setErrorC, contrib: contribC },
              { name: 'd', val: errorD, set: setErrorD, contrib: contribD },
            ].map((item) => (
              <div key={item.name} className="p-3 rounded-lg bg-[#060814] border border-white/5 space-y-1.5">
                <div className="flex justify-between text-[11px] text-white/60">
                  <span>% error in {item.name}</span>
                  <span className="font-mono text-cyan-300 font-bold">{item.val}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="10"
                  step="0.5"
                  value={item.val}
                  onChange={(e) => item.set(parseFloat(e.target.value))}
                  className="w-full h-1.5 bg-[#12162E] rounded appearance-none cursor-pointer accent-cyan-400"
                />
                <span className="text-[10px] text-white/40 block">contrib: +{item.contrib}%</span>
              </div>
            ))}
          </div>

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

          <div className="flex items-start gap-2 text-[11.5px] text-white/60 bg-white/[0.02] p-2.5 rounded-lg border border-white/5">
            <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <span>
              <strong className="text-amber-300">Dominant Contributor: </strong>
              Quantity <strong className="text-white">{maxContributor.label}</strong> adds {maxContributor.value.toFixed(1)}% error ({((maxContributor.value / (totalPercentError || 1)) * 100).toFixed(0)}% of total uncertainty).
            </span>
          </div>
        </>
      )}
    </div>
  );
}
