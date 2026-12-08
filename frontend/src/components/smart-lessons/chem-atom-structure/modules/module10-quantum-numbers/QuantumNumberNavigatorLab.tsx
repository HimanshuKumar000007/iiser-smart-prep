import React, { useState } from 'react';
import { Compass, RotateCcw, CheckCircle2, XCircle } from 'lucide-react';
import { validateQuantumNumbers } from '../../atomEngine';

export const QuantumNumberNavigatorLab: React.FC = () => {
  const [validationMode, setValidationMode] = useState<'constrained' | 'tester'>('constrained');
  const [n, setN] = useState(3);
  const [l, setL] = useState(2);
  const [ml, setMl] = useState(0);
  const [ms, setMs] = useState<number>(0.5);

  const handleSelectN = (newN: number) => {
    setN(newN);
    if (validationMode === 'constrained') {
      const clampedL = Math.min(l, newN - 1);
      setL(clampedL);
      setMl((prev) => Math.max(-clampedL, Math.min(clampedL, prev)));
    }
  };

  const handleSelectL = (newL: number) => {
    setL(newL);
    if (validationMode === 'constrained') {
      setMl((prev) => Math.max(-newL, Math.min(newL, prev)));
    }
  };

  const check = validateQuantumNumbers({ n, l, ml, ms });
  const allowedLList = validationMode === 'constrained' ? Array.from({ length: n }, (_, i) => i) : [0, 1, 2, 3, 4];
  const mlSpan = validationMode === 'constrained' ? Math.max(0, l) : 3;
  const mlList = Array.from({ length: 2 * mlSpan + 1 }, (_, i) => i - mlSpan);

  return (
    <div className="my-6 rounded-2xl border border-cyan-500/25 bg-[#090F1E] p-4 sm:p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
            <Compass className="w-4 h-4" />
            Interactive Lab 10 · Quantum Number &amp; Orbital Navigator
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Explore valid (n, l, m_l, m_s) hierarchies and orbital capacities, or switch to Violation Tester to inspect forbidden states.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setValidationMode('constrained');
            setN(3);
            setL(2);
            setMl(0);
            setMs(0.5);
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      {/* Mode toggle */}
      <div className="flex flex-wrap gap-2 mb-4">
        <button
          type="button"
          onClick={() => {
            setValidationMode('constrained');
            setN((v) => Math.max(1, v));
            setL((v) => Math.max(0, Math.min(Math.max(1, n) - 1, v)));
            setMs((v) => (v === 0 ? 0.5 : v));
          }}
          className={`px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer ${
            validationMode === 'constrained' ? 'bg-cyan-500 text-black font-bold' : 'bg-white/5 text-slate-300 border border-white/10'
          }`}
        >
          Valid Constrained Navigator
        </button>
        <button
          type="button"
          onClick={() => setValidationMode('tester')}
          className={`px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer ${
            validationMode === 'tester' ? 'bg-rose-500 text-white font-bold' : 'bg-white/5 text-slate-300 border border-white/10'
          }`}
        >
          Rule &amp; Violation Tester (Try Forbidden n, l, m_l, m_s)
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-6 rounded-xl border border-white/10 bg-white/[0.03] p-4 space-y-4">
          {/* n selector */}
          <div>
            <div className="text-xs text-slate-300 mb-1.5">Principal Quantum Number (n)</div>
            <div className="flex flex-wrap gap-1.5">
              {(validationMode === 'tester' ? [0, 1, 2, 3, 4, 5] : [1, 2, 3, 4, 5]).map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => handleSelectN(val)}
                  className={`px-3 py-1 rounded-lg text-xs font-mono cursor-pointer border ${
                    n === val ? 'bg-amber-500 text-black border-amber-300 font-bold' : 'bg-white/5 text-slate-300 border-white/10'
                  }`}
                >
                  n={val}
                </button>
              ))}
            </div>
          </div>

          {/* l selector */}
          <div>
            <div className="text-xs text-slate-300 mb-1.5">Azimuthal Quantum Number (l)</div>
            <div className="flex flex-wrap gap-1.5">
              {allowedLList.map((val) => {
                const lbl = ['s', 'p', 'd', 'f', 'g'][val] ?? val;
                return (
                  <button
                    key={val}
                    type="button"
                    onClick={() => handleSelectL(val)}
                    className={`px-3 py-1 rounded-lg text-xs font-mono cursor-pointer border ${
                      l === val ? 'bg-cyan-500 text-black border-cyan-300 font-bold' : 'bg-white/5 text-slate-300 border-white/10'
                    }`}
                  >
                    {val} ({lbl})
                  </button>
                );
              })}
            </div>
          </div>

          {/* m_l selector */}
          <div>
            <div className="text-xs text-slate-300 mb-1.5">Magnetic Quantum Number (m_l)</div>
            <div className="flex flex-wrap gap-1.5">
              {mlList.map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setMl(val)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-mono cursor-pointer border ${
                    ml === val ? 'bg-violet-500 text-white border-violet-300 font-bold' : 'bg-white/5 text-slate-300 border-white/10'
                  }`}
                >
                  {val > 0 ? `+${val}` : val}
                </button>
              ))}
            </div>
          </div>

          {/* m_s selector */}
          <div>
            <div className="text-xs text-slate-300 mb-1.5">Spin Projection (m_s)</div>
            <div className="flex flex-wrap gap-1.5">
              {(validationMode === 'tester' ? [0.5, -0.5, 0] : [0.5, -0.5]).map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setMs(val)}
                  className={`px-3 py-1 rounded-lg text-xs font-mono cursor-pointer border ${
                    ms === val ? 'bg-emerald-500 text-black border-emerald-300 font-bold' : 'bg-white/5 text-slate-300 border-white/10'
                  }`}
                >
                  {val === 0.5 ? '+1/2 (↑)' : val === -0.5 ? '−1/2 (↓)' : '0 (Forbidden)'}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-4">
          <div className={`rounded-xl border p-4 ${check.valid ? 'border-emerald-500/30 bg-emerald-500/[0.06]' : 'border-rose-500/40 bg-rose-500/10'}`}>
            <div className="flex items-center gap-2 text-sm font-bold">
              {check.valid ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span className="text-emerald-200">Valid Quantum State · Shell {check.shellLabel} · Subshell {check.subshellLabel}</span>
                </>
              ) : (
                <>
                  <XCircle className="w-4 h-4 text-rose-400" />
                  <span className="text-rose-200">Invalid / Forbidden Quantum Numbers</span>
                </>
              )}
            </div>
            {!check.valid && (
              <ul className="list-disc pl-5 text-xs text-rose-200 mt-2 space-y-1">
                {check.reasons.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            )}
          </div>

          {check.valid && (
            <>
              <div className="rounded-xl border border-white/10 bg-[#050914] p-4 space-y-2">
                <div className="text-xs text-slate-400 font-mono">
                  Subshell Capacity Boxes ({check.orbitalsInSubshell} orbitals · max {check.maxElectronsSubshell} e⁻, not a fixed atom’s occupancy)
                </div>
                <div className="flex flex-wrap gap-2 pt-1">
                  {Array.from({ length: check.orbitalsInSubshell }, (_, idx) => idx - l).map((mVal) => (
                    <div
                      key={mVal}
                      className={`px-3 py-2 rounded-lg border text-center font-mono ${
                        mVal === ml ? 'border-cyan-400 bg-cyan-500/15' : 'border-white/15 bg-white/[0.03]'
                      }`}
                    >
                      <div className="text-sm text-white">↑↓</div>
                      <div className="text-[10px] text-slate-400">m_l={mVal > 0 ? `+${mVal}` : mVal}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5 font-mono text-xs">
                <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10">
                  <div className="text-slate-400">Orbital Ang. Mom. L</div>
                  <div className="text-cyan-300 font-bold mt-1">{check.angularMomentumHbar.toFixed(3)} ħ (L_z = {ml}ħ)</div>
                </div>
                <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10">
                  <div className="text-slate-400">Shell n={n} Totals</div>
                  <div className="text-amber-300 font-bold mt-1">{check.orbitalsInShell} orbitals · {check.maxElectronsShell} max e⁻</div>
                </div>
                <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10 col-span-2">
                  <span className="text-slate-400">Node Count in {check.subshellLabel}: </span>
                  <span className="text-white">
                    {check.radialNodes} radial + {check.angularNodes} angular = {check.totalNodes} total
                  </span>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
