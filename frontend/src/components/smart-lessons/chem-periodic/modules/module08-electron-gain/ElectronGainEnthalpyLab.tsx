import React, { useState } from 'react';
import { PlusCircle, RotateCcw } from 'lucide-react';
import {
  ELEMENT_BY_Z,
  convertEgHConvention,
  getElectronicConfiguration,
} from '../../periodicityEngine';

export const ElectronGainEnthalpyLab: React.FC = () => {
  const [convention, setConvention] = useState<'signed_enthalpy' | 'energy_released_ea'>('signed_enthalpy');
  const [focusPair, setFocusPair] = useState<'F_Cl' | 'O_S' | 'N_C' | 'O_second'>('F_Cl');
  const [selectedZ, setSelectedZ] = useState(17);

  const el = ELEMENT_BY_Z[selectedZ] ?? ELEMENT_BY_Z[17];
  const conv = convertEgHConvention(el.egH1KjMol, convention);
  const neutralCfg = getElectronicConfiguration({ Z: Math.min(36, el.z), charge: 0 });
  const anionCfg = el.z <= 35 ? getElectronicConfiguration({ Z: el.z, charge: -1 }) : null;

  const pairDetails = {
    F_Cl: {
      title: 'Halogen Exception: F vs Cl',
      a: ELEMENT_BY_Z[9],
      b: ELEMENT_BY_Z[17],
      text: 'Cl (−349 kJ/mol) has a MORE NEGATIVE first electron gain enthalpy than F (−328 kJ/mol). An incoming electron entering fluorine’s very compact 2p shell suffers stronger inter-electronic repulsion than in chlorine’s larger 3p shell.',
    },
    O_S: {
      title: 'Chalcogen Exception: O vs S',
      a: ELEMENT_BY_Z[8],
      b: ELEMENT_BY_Z[16],
      text: 'S (−200 kJ/mol) releases more energy than O (−141 kJ/mol) on first electron addition for the identical reason: oxygen’s small 2p region concentrates repulsion.',
    },
    N_C: {
      title: 'Group 14 vs Group 15: C vs N',
      a: ELEMENT_BY_Z[6],
      b: ELEMENT_BY_Z[7],
      text: 'C (−122 kJ/mol) adds an electron exothermically into an empty 2p orbital, whereas N (+31 kJ/mol) already possesses a half-filled 2p³ subshell—forcing incoming electron pairing into an endothermic barrier!',
    },
    O_second: {
      title: 'First vs Second Addition on Oxygen: O⁻(g) + e⁻ → O²⁻(g)',
      a: ELEMENT_BY_Z[8],
      b: ELEMENT_BY_Z[8],
      text: 'First attachment O(g)+e⁻→O⁻(g) is exothermic (Δ_egH₁ = −141 kJ/mol). Second attachment O⁻(g)+e⁻→O²⁻(g) is strongly ENDOTHERMIC (Δ_egH₂ ≈ +744 to +780 kJ/mol) because the incoming electron repels the already negative O⁻ ion—yet O²⁻ ions thrive inside solid ionic oxides via lattice enthalpy.',
    },
  };
  const activePair = pairDetails[focusPair];

  return (
    <div className="my-6 rounded-2xl border border-cyan-500/25 bg-[#090F1E] p-4 sm:p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
            <PlusCircle className="w-4 h-4" />
            Interactive Lab 08 · Electron Addition &amp; Electron Gain Enthalpy Simulator
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Toggle cleanly between signed Δ_egH (negative = exothermic) and EA energy-released conventions without losing track of signs.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setConvention('signed_enthalpy');
            setFocusPair('F_Cl');
            setSelectedZ(17);
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      {/* Sign convention switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setConvention('signed_enthalpy')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer border ${
              convention === 'signed_enthalpy'
                ? 'bg-cyan-500 text-black border-cyan-300 font-bold'
                : 'bg-white/5 text-slate-300 border-white/10'
            }`}
          >
            Signed Δ_egH (Exothermic &lt; 0)
          </button>
          <button
            type="button"
            onClick={() => setConvention('energy_released_ea')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer border ${
              convention === 'energy_released_ea'
                ? 'bg-amber-500 text-black border-amber-300 font-bold'
                : 'bg-white/5 text-slate-300 border-white/10'
            }`}
          >
            Energy-Released EA (EA ≈ −Δ_egH)
          </button>
        </div>
      </div>

      {/* Element Addition Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start mb-5">
        <div className="lg:col-span-5 rounded-xl border border-white/10 bg-white/[0.03] p-4 space-y-3">
          <div className="text-xs text-slate-300">Select Atom for First Electron Addition X(g) + e⁻ → X⁻(g):</div>
          <div className="flex flex-wrap gap-1.5">
            {[1, 2, 4, 6, 7, 8, 9, 10, 12, 15, 16, 17, 18, 35, 53].map((zVal) => {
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

          <div className="rounded-lg bg-[#050914] border border-white/10 p-3 font-mono text-xs space-y-1">
            <div className="text-white font-bold">{el.name} ({el.symbol}, Z = {el.z})</div>
            <div className={conv.value !== null && ((convention === 'signed_enthalpy' && conv.value < 0) || (convention === 'energy_released_ea' && conv.value > 0)) ? 'text-emerald-300 font-bold text-sm' : 'text-rose-300 font-bold text-sm'}>
              {convention === 'signed_enthalpy' ? 'Δ_egH₁' : 'EA₁ (released)'} = {conv.display}
            </div>
            <div className="text-slate-400 font-sans text-[11px]">{conv.interpretation}</div>
          </div>
        </div>

        <div className="lg:col-span-7 rounded-xl border border-white/10 bg-[#050914] p-4 space-y-3">
          <div className="text-xs font-mono text-amber-300">Valence Configuration Shift Upon Adding e⁻</div>
          {neutralCfg.valid && (
            <div className="text-xs font-mono space-y-2">
              <div className="p-2.5 rounded-lg bg-white/[0.03] border border-white/10">
                Neutral {el.symbol}(g): <span className="text-white">{neutralCfg.shorthandConfig}</span>
              </div>
              <div className="p-2.5 rounded-lg bg-white/[0.03] border border-white/10">
                Anion {el.symbol}⁻(g):{' '}
                <span className="text-cyan-300">
                  {anionCfg && anionCfg.valid ? anionCfg.shorthandConfig : '[Exceeds stable closed shell / data range]'}
                </span>
                {el.egH1KjMol !== null && el.egH1KjMol > 0 && (
                  <span className="text-rose-300 block font-sans text-[11px] mt-1">
                    Endothermic (Δ_egH &gt; 0): {el.category === 'noble_gas' ? 'closed valence shell forces electron into next higher n shell.' : 'requires overcoming filled/half-filled subshell barrier.'}
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Exception Highlights */}
      <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4 space-y-3">
        <div className="flex flex-wrap gap-1.5">
          {(Object.keys(pairDetails) as (keyof typeof pairDetails)[]).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setFocusPair(k)}
              className={`px-2.5 py-1 rounded-lg text-xs cursor-pointer border ${
                focusPair === k
                  ? 'bg-amber-500/20 text-amber-200 border-amber-400/50 font-bold'
                  : 'bg-white/5 text-slate-300 border-white/10'
              }`}
            >
              {pairDetails[k].title}
            </button>
          ))}
        </div>
        <div className="text-xs font-mono text-cyan-300">
          {focusPair === 'O_second'
            ? 'O(g) + e⁻ → O⁻(g): −141 kJ/mol | O⁻(g) + e⁻ → O²⁻(g): +744 kJ/mol (endothermic)'
            : `${activePair.a.symbol}: ${convertEgHConvention(activePair.a.egH1KjMol, convention).display} vs ${activePair.b.symbol}: ${convertEgHConvention(activePair.b.egH1KjMol, convention).display}`}
        </div>
        <p className="text-xs text-slate-300 leading-relaxed">{activePair.text}</p>
      </div>
    </div>
  );
};
