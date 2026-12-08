import React, { useState } from 'react';
import { KeyRound, RotateCcw } from 'lucide-react';
import { ELEMENT_BY_Z, SUPPORTED_OX_COMPOUNDS } from '../../periodicityEngine';

export const ValencyOxidationStateLab: React.FC = () => {
  const [selectedZ, setSelectedZ] = useState(8); // Oxygen default showing -2, -1 (H2O2), +2 (OF2)
  const [compIdx, setCompIdx] = useState(2); // OF2 default highlight

  const el = ELEMENT_BY_Z[selectedZ] ?? ELEMENT_BY_Z[8];
  const comp = SUPPORTED_OX_COMPOUNDS[compIdx];

  // Simplified main-group valence electrons for Groups 1,2,13..18
  const valenceElectrons =
    el.group !== null && el.group <= 2
      ? el.group
      : el.group !== null && el.group >= 13
      ? el.group - 10
      : null;

  const elementaryValency =
    el.z === 2
      ? 0
      : valenceElectrons !== null
      ? valenceElectrons <= 4
        ? valenceElectrons
        : 8 - valenceElectrons
      : 'Variable';

  return (
    <div className="my-6 rounded-2xl border border-cyan-500/25 bg-[#090F1E] p-4 sm:p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
            <KeyRound className="w-4 h-4" />
            Interactive Lab 10 · Valency &amp; Oxidation State Studio
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Distinguish unsigned combining capacity (valency) from signed formal oxidation states across main-group, transition, and inert-pair elements.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setSelectedZ(8);
            setCompIdx(2);
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-6 space-y-3 rounded-xl border border-white/10 bg-[#050914] p-4">
          <div className="text-xs text-slate-300">Select Element to Inspect Valency vs Oxidation States:</div>
          <div className="flex flex-wrap gap-1.5">
            {[3, 4, 5, 6, 7, 8, 9, 10, 14, 15, 16, 17, 25, 26, 29, 82].map((zVal) => {
              const item = ELEMENT_BY_Z[zVal];
              return (
                <button
                  key={zVal}
                  type="button"
                  onClick={() => setSelectedZ(zVal)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-mono cursor-pointer border ${
                    selectedZ === zVal
                      ? 'bg-cyan-500 text-black border-cyan-300 font-bold'
                      : 'bg-white/5 text-slate-300 border-white/10'
                  }`}
                >
                  {item.symbol}
                </button>
              );
            })}
          </div>

          <div className="space-y-1.5 font-mono text-xs pt-2 border-t border-white/10">
            <div className="text-white font-bold text-sm">{el.name} ({el.symbol}) — {el.config}</div>
            <div className="text-cyan-300">
              Main-group valence e⁻: {valenceElectrons ?? 'Variable (d-subshell participates)'} · Simple octet valency (unsigned): {elementaryValency}
            </div>
            <div className="text-amber-300">
              Common Verified Oxidation States: {el.commonOxStates.map((s) => (s > 0 ? `+${s}` : s)).join(', ')}
            </div>
            {el.z === 82 && (
              <div className="text-emerald-300 text-[11px] font-sans">
                Inert pair effect: Pb(+2) is characteristically more stable in simple ionic halides like PbCl₂ than +4.
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-6 space-y-3 rounded-xl border border-white/10 bg-white/[0.03] p-4">
          <div className="text-xs font-bold text-amber-300 uppercase tracking-wider">Supported Compound Charge-Balance Verifier</div>
          <select
            value={compIdx}
            onChange={(e) => setCompIdx(Number(e.target.value))}
            className="w-full rounded-lg bg-[#050914] border border-white/15 px-3 py-1.5 text-xs text-white font-mono"
          >
            {SUPPORTED_OX_COMPOUNDS.map((c, idx) => (
              <option key={c.formula} value={idx}>
                {c.formula} — Target element: {c.elementSymbol}
              </option>
            ))}
          </select>

          <div className="rounded-lg bg-[#050914] border border-white/10 p-3.5 font-mono text-xs space-y-1.5">
            <div className="text-white text-sm font-bold">{comp.formula}</div>
            <div className="text-slate-400">Known assignments: {comp.otherAtomsDesc}</div>
            <div className="text-cyan-300">{comp.equationCheck}</div>
            <div className="text-emerald-300 font-bold">
              Formal Oxidation State of {comp.elementSymbol} = {comp.targetOxState > 0 ? `+${comp.targetOxState}` : comp.targetOxState}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
