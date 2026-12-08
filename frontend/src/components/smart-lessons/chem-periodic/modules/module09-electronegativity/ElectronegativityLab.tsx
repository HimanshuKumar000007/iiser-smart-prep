import React, { useState } from 'react';
import { Magnet, RotateCcw } from 'lucide-react';
import { ELEMENT_BY_Z, ELEMENTS_118 } from '../../periodicityEngine';

export const ElectronegativityLab: React.FC = () => {
  const [zA, setZA] = useState(1); // H
  const [zB, setZB] = useState(9); // F

  const elA = ELEMENT_BY_Z[zA];
  const elB = ELEMENT_BY_Z[zB];
  const validPair = elA.paulingEN !== null && elB.paulingEN !== null;
  const deltaChi = validPair ? Math.abs(elA.paulingEN! - elB.paulingEN!) : null;
  const pullFraction =
    validPair && elA.paulingEN! + elB.paulingEN! > 0
      ? (elB.paulingEN! - elA.paulingEN!) / 3.5
      : 0;

  return (
    <div className="my-6 rounded-2xl border border-cyan-500/25 bg-[#090F1E] p-4 sm:p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
            <Magnet className="w-4 h-4" />
            Interactive Lab 09 · Electronegativity &amp; Bond Polarity Explorer
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Compare dimensionless Pauling electronegativities χ and visualize schematic shared-electron density shift Δχ = |χ_A − χ_B|.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setZA(1);
            setZB(9);
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      {/* Quick Presets */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {[
          { label: 'H–F (Polar)', a: 1, b: 9 },
          { label: 'F vs Cl (χ_F > χ_Cl)', a: 17, b: 9 },
          { label: 'C–H (Low Polarity)', a: 1, b: 6 },
          { label: 'Na–Cl (Large Δχ)', a: 11, b: 17 },
          { label: 'O–H (Polar)', a: 1, b: 8 },
          { label: 'Ne Check (No Pauling χ)', a: 10, b: 9 },
        ].map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => { setZA(p.a); setZB(p.b); }}
            className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-cyan-500/20 border border-white/10 text-xs text-slate-200 cursor-pointer"
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        <div className="lg:col-span-5 space-y-3 rounded-xl border border-white/10 bg-white/[0.03] p-4">
          <div>
            <label className="block text-xs text-slate-300 mb-1">Element A</label>
            <select
              value={zA}
              onChange={(e) => setZA(Number(e.target.value))}
              className="w-full rounded-lg bg-[#050914] border border-white/15 px-3 py-1.5 text-xs text-white font-mono"
            >
              {ELEMENTS_118.slice(0, 54).map((e) => (
                <option key={e.z} value={e.z}>
                  {e.z} · {e.symbol} ({e.name}) — χ = {e.paulingEN ?? 'Data unavailable'}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs text-slate-300 mb-1">Element B</label>
            <select
              value={zB}
              onChange={(e) => setZB(Number(e.target.value))}
              className="w-full rounded-lg bg-[#050914] border border-white/15 px-3 py-1.5 text-xs text-white font-mono"
            >
              {ELEMENTS_118.slice(0, 54).map((e) => (
                <option key={e.z} value={e.z}>
                  {e.z} · {e.symbol} ({e.name}) — χ = {e.paulingEN ?? 'Data unavailable'}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="lg:col-span-7 rounded-xl border border-white/10 bg-[#050914] p-4 space-y-3">
          {validPair ? (
            <>
              <svg viewBox="0 0 380 115" className="w-full h-auto block" role="img" aria-label="Schematic bond electron density shift">
                <defs>
                  <radialGradient id="cloudGrad" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.55" />
                    <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.05" />
                  </radialGradient>
                </defs>
                {/* Schematic Bond Envelope shifted toward higher electronegativity */}
                <ellipse
                  cx={190 + pullFraction * 45}
                  cy="55"
                  rx="115"
                  ry="34"
                  fill="url(#cloudGrad)"
                  stroke="rgba(56,189,248,0.45)"
                />
                <circle cx="105" cy="55" r="18" fill="#0f172a" stroke="#f59e0b" strokeWidth="1.5" />
                <text x="105" y="59" fill="#fff" fontSize="12" fontWeight="bold" textAnchor="middle" fontFamily="monospace">{elA.symbol}</text>
                <text x="105" y="92" fill="#94a3b8" fontSize="9" textAnchor="middle" fontFamily="monospace">
                  χ={elA.paulingEN!.toFixed(2)} {elA.paulingEN! < elB.paulingEN! ? '(δ+)' : elA.paulingEN! > elB.paulingEN! ? '(δ−)' : ''}
                </text>

                <circle cx="275" cy="55" r="18" fill="#0f172a" stroke="#22d3ee" strokeWidth="1.5" />
                <text x="275" y="59" fill="#fff" fontSize="12" fontWeight="bold" textAnchor="middle" fontFamily="monospace">{elB.symbol}</text>
                <text x="275" y="92" fill="#94a3b8" fontSize="9" textAnchor="middle" fontFamily="monospace">
                  χ={elB.paulingEN!.toFixed(2)} {elB.paulingEN! > elA.paulingEN! ? '(δ−)' : elB.paulingEN! < elA.paulingEN! ? '(δ+)' : ''}
                </text>
              </svg>
              <div className="flex flex-wrap justify-between items-center text-xs font-mono">
                <span className="text-amber-300 font-bold">
                  Pauling Δχ = |{elA.paulingEN!.toFixed(2)} − {elB.paulingEN!.toFixed(2)}| = {deltaChi!.toFixed(2)}
                </span>
                <span className="text-slate-400 font-sans text-[11px]">
                  Schematic polarity illustration (scale: dimensionless Pauling χ).
                </span>
              </div>
            </>
          ) : (
            <div className="text-xs text-rose-200 p-3 rounded-lg bg-rose-500/10 border border-rose-500/25">
              Pauling electronegativity is <strong>Data unavailable</strong> for {elA.paulingEN === null ? elA.name : elB.name}. Missing noble-gas values are never equal to 0!
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
