import React, { useState } from 'react';
import { FlaskConical, RotateCcw } from 'lucide-react';
import { OXIDE_CLASSIFICATION_DATA } from '../../periodicityEngine';

export const ChemicalReactivityOxidesLab: React.FC = () => {
  const [mode, setMode] = useState<'oxides' | 'reactivity'>('oxides');
  const [oxideFilter, setOxideFilter] = useState<'All' | 'Basic' | 'Amphoteric' | 'Acidic' | 'Neutral'>('All');

  const visibleOxides = OXIDE_CLASSIFICATION_DATA.filter(
    (o) => oxideFilter === 'All' || o.nature === oxideFilter
  );

  return (
    <div className="my-6 rounded-2xl border border-cyan-500/25 bg-[#090F1E] p-4 sm:p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
            <FlaskConical className="w-4 h-4" />
            Interactive Lab 11 · Metallic Character, Reactivity &amp; Oxide Acid-Base Explorer
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Inspect the Period 3 acid–base shift across oxides and compare Group 1 reducing reactivity vs Group 17 oxidizing strength.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setMode('oxides');
            setOxideFilter('All');
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        <button
          type="button"
          onClick={() => setMode('oxides')}
          className={`px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer border ${
            mode === 'oxides' ? 'bg-cyan-500 text-black border-cyan-300 font-bold' : 'bg-white/5 text-slate-300 border-white/10'
          }`}
        >
          Oxide Acid–Base Spectrum (Basic → Amphoteric → Acidic)
        </button>
        <button
          type="button"
          onClick={() => setMode('reactivity')}
          className={`px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer border ${
            mode === 'reactivity' ? 'bg-amber-500 text-black border-amber-300 font-bold' : 'bg-white/5 text-slate-300 border-white/10'
          }`}
        >
          Group Reactivity Drivers (Alkali Metals vs Halogens)
        </button>
      </div>

      {mode === 'oxides' ? (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {(['All', 'Basic', 'Amphoteric', 'Acidic', 'Neutral'] as const).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setOxideFilter(f)}
                className={`px-3 py-1 rounded-lg text-xs cursor-pointer border ${
                  oxideFilter === f ? 'bg-amber-500/20 text-amber-200 border-amber-400/50 font-bold' : 'bg-white/5 text-slate-300 border-white/10'
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {visibleOxides.map((ox) => (
              <div key={ox.formula} className="rounded-xl border border-white/10 bg-[#050914] p-3.5 space-y-1">
                <div className="flex justify-between items-center font-mono">
                  <span className="text-base font-bold text-white">{ox.formula}</span>
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      ox.nature === 'Basic'
                        ? 'bg-cyan-500/20 text-cyan-300'
                        : ox.nature === 'Amphoteric'
                        ? 'bg-amber-500/20 text-amber-300'
                        : ox.nature === 'Acidic'
                        ? 'bg-rose-500/20 text-rose-300'
                        : 'bg-slate-500/20 text-slate-300'
                    }`}
                  >
                    {ox.nature} (Ox state +{ox.elementOxState})
                  </span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">{ox.reactionHint}</p>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-xl border border-cyan-500/20 bg-[#050914] p-4 space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-cyan-300">
              Group 1 (Alkali Metals) in Water
            </div>
            <div className="font-mono text-sm font-bold text-white">Li &lt; Na &lt; K &lt; Rb &lt; Cs</div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Down Group 1, outer s-electron binding weakens (lower Δ_iH₁) and metallic character rises, generally increasing vigour of electron-loss reactions with water (driven overall by atomization, ionization, and hydration enthalpies).
            </p>
          </div>
          <div className="rounded-xl border border-emerald-500/20 bg-[#050914] p-4 space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-300">
              Group 17 (Halogens) Aqueous Oxidizing Strength
            </div>
            <div className="font-mono text-sm font-bold text-white">F₂ &gt; Cl₂ &gt; Br₂ &gt; I₂</div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Despite Cl having a more negative Δ_egH₁ than F, F₂ is the strongest aqueous oxidizing agent because its weak F–F bond dissociation enthalpy and enormous F⁻(aq) hydration enthalpy outweigh its slightly smaller electron attachment release!
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
