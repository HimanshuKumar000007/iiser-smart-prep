import React, { useState } from 'react';
import { Sliders, RotateCcw } from 'lucide-react';
import { PeriodicTableWidget } from '../../PeriodicTableWidget';
import { ELEMENT_BY_Z } from '../../periodicityEngine';

type PresetCompareId = 'period2' | 'exceptions_p2' | 'diagonal_li_mg' | 'halogens' | 'lanthanoid_zr_hf';

const PRESETS: Record<PresetCompareId, { label: string; zs: number[]; explanation: string }> = {
  period2: {
    label: 'Period 2 Showcase (Li, Be, C, N, F)',
    zs: [3, 4, 6, 7, 9],
    explanation: 'Across Period 2, electrons populate the same n=2 shell as nuclear charge Z rises from 3 to 9. Incomplete same-shell shielding increases Z_eff, contracting covalent radii (128 → 57 pm) while raising electronegativity (0.98 → 3.98).',
  },
  exceptions_p2: {
    label: 'Ionization Exceptions (Be, B, N, O)',
    zs: [4, 5, 7, 8],
    explanation: 'Δ_iH₁(Be) 899 > Δ_iH₁(B) 801 due to 2s penetration over 2p; Δ_iH₁(N) 1402 > Δ_iH₁(O) 1314 because oxygen’s paired 2p⁴ orbital adds pairing repulsion absent in half-filled 2p³.',
  },
  diagonal_li_mg: {
    label: 'Diagonal Pair (Li, Na, Be, Mg)',
    zs: [3, 11, 4, 12],
    explanation: 'Diagonal partners Li ↔ Mg (and Be ↔ Al) combine offsetting left→right contraction and top→bottom expansion to achieve comparable charge densities, polarizing powers, and electronegativities (Be 1.57 vs Al 1.61).',
  },
  halogens: {
    label: 'Halogen Trends & F/Cl Anomaly (F, Cl, Br, I)',
    zs: [9, 17, 35, 53],
    explanation: 'Pauling electronegativity peaks at F (3.98 > Cl 3.16), whereas Cl (−349 kJ/mol) holds a more negative Δ_egH₁ than F (−328 kJ/mol) because F’s compact 2p shell amplifies inter-electronic repulsion.',
  },
  lanthanoid_zr_hf: {
    label: 'Lanthanoid Contraction Pair (Zr vs Hf)',
    zs: [40, 72],
    explanation: 'Despite adding a whole n=6 shell, Hf (Z=72, r_cov = 175 pm) nearly matches Zr (Z=40, r_cov = 175 pm) because the intervening fourteen 4f electrons shield nuclear charge poorly.',
  },
};

export const AdvancedPeriodicTrendsLab: React.FC = () => {
  const [compareZs, setCompareZs] = useState<number[]>([4, 5, 7, 8]);
  const [activePreset, setActivePreset] = useState<PresetCompareId>('exceptions_p2');
  const [propKey, setPropKey] = useState<'covRadiusPm' | 'ie1KjMol' | 'paulingEN'>('ie1KjMol');

  const compareEls = compareZs.map((z) => ELEMENT_BY_Z[z]).filter(Boolean);
  const maxVal = Math.max(
    1,
    ...compareEls.map((e) => (e[propKey] !== null ? Math.abs(e[propKey]!) : 0))
  );

  return (
    <div className="my-6 space-y-5">
      <div className="rounded-2xl border border-cyan-500/25 bg-[#090F1E] p-4 sm:p-6 shadow-xl space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/10">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
              <Sliders className="w-4 h-4" />
              Interactive Lab 12 · Multi-Element Trend &amp; Exception Comparison Studio
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Pin up to 5 elements on the periodic table below or load curated comparison sets to inspect multi-factor chemical reasoning.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setActivePreset('exceptions_p2');
              setCompareZs(PRESETS.exceptions_p2.zs);
              setPropKey('ie1KjMol');
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>

        {/* Presets */}
        <div className="flex flex-wrap gap-1.5">
          {(Object.keys(PRESETS) as PresetCompareId[]).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => {
                setActivePreset(k);
                setCompareZs(PRESETS[k].zs);
              }}
              className={`px-2.5 py-1 rounded-lg text-xs cursor-pointer border ${
                activePreset === k
                  ? 'bg-amber-500 text-black border-amber-300 font-bold'
                  : 'bg-white/5 text-slate-300 border-white/10'
              }`}
            >
              {PRESETS[k].label}
            </button>
          ))}
        </div>

        {/* Property Selector & Bar Graph */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-7 rounded-xl border border-white/10 bg-[#050914] p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-mono text-cyan-300">Synchronized Property Bar Chart</span>
              <select
                value={propKey}
                onChange={(e) => setPropKey(e.target.value as typeof propKey)}
                className="rounded-md bg-[#090F1E] border border-white/15 px-2.5 py-1 text-xs text-white"
              >
                <option value="ie1KjMol">1st Ionization Enthalpy (kJ/mol)</option>
                <option value="covRadiusPm">Covalent Radius (pm)</option>
                <option value="paulingEN">Pauling Electronegativity (χ)</option>
              </select>
            </div>

            {compareEls.map((el) => {
              const v = el[propKey];
              return (
                <div key={el.z} className="flex items-center gap-3 text-xs font-mono">
                  <span className="w-24 text-white font-bold">{el.symbol} (Z={el.z})</span>
                  <div className="flex-1 h-4 bg-white/5 rounded overflow-hidden">
                    {v !== null && (
                      <div
                        className="h-full bg-gradient-to-r from-cyan-500 to-amber-400 rounded"
                        style={{ width: `${Math.max(5, (v / maxVal) * 100)}%` }}
                      />
                    )}
                  </div>
                  <span className="w-28 text-right text-amber-300">
                    {v !== null ? (propKey === 'paulingEN' ? v.toFixed(2) : v) : 'Data unavailable'}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="lg:col-span-5 rounded-xl border border-emerald-500/20 bg-emerald-500/[0.05] p-4 space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-300">
              Curated Scientific Reasoning
            </div>
            <p className="text-xs text-slate-200 leading-relaxed">{PRESETS[activePreset].explanation}</p>
            <div className="pt-2 border-t border-white/10 text-[11px] font-mono text-slate-300 space-y-1">
              {compareEls.map((e) => (
                <div key={e.z}>
                  {e.symbol}: {e.config} · Ox [{e.commonOxStates.join(', ')}]
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Reusable 118-Element Comparison Pin Board */}
      <PeriodicTableWidget
        compareMode
        maxCompare={5}
        selectedCompareZs={compareZs}
        onChangeCompareZs={setCompareZs}
        initialSelectedZ={compareZs[0] ?? 4}
        title="Periodic Table Comparison Pin Board (Click elements or 'Pin to Comparison')"
        subtitle="Select up to 5 elements across periods, groups, or diagonal neighbors to update the synchronized comparison chart above."
      />
    </div>
  );
};
