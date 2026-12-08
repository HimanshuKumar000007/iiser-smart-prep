import React, { useState } from 'react';
import { PeriodicTableWidget, PeriodicFilterMode } from '../../PeriodicTableWidget';

export const PeriodicBlockExplorerLab: React.FC = () => {
  const [filterMode, setFilterMode] = useState<PeriodicFilterMode>('d_block');
  const [keyVer, setKeyVer] = useState(0);

  const presets: { label: string; filter: PeriodicFilterMode; z: number; note: string }[] = [
    { label: 's-Block (Metals)', filter: 'alkali', z: 11, note: 'Valence ns¹ / ns²; low Δ_iH₁ and electropositive +1/+2 ions (H and He excluded from metallic generalization).' },
    { label: 'p-Block (All Families)', filter: 'nonmetals', z: 17, note: 'Valence ns² np¹⁻⁶; spans metals, metalloids, reactive nonmetals, and Group 18 noble gases.' },
    { label: 'd-Block (Groups 3–12)', filter: 'd_block', z: 26, note: 'Valence (n−1)d¹⁻¹⁰ ns⁰⁻². Note Zn, Cd, Hg have complete d¹⁰ in atoms & +2 ions so are not transition elements under the strict incomplete-d definition.' },
    { label: '4f Lanthanoids', filter: 'lanthanoids', z: 64, note: 'Inner transition (n−2)f; predominantly +3 oxidation state with gradual lanthanoid contraction.' },
    { label: '5f Actinoids', filter: 'actinoids', z: 92, note: 'Radioactive inner transition elements exhibiting wider oxidation state multiplicity than lanthanoids.' },
  ];

  const activePreset = presets.find((p) => p.filter === filterMode) ?? presets[2];

  return (
    <div className="my-6 space-y-3">
      <div className="flex flex-wrap gap-1.5">
        {presets.map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => {
              setFilterMode(p.filter);
              setKeyVer((k) => k + 1);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer border ${
              filterMode === p.filter
                ? 'bg-amber-500 text-black border-amber-300 font-bold'
                : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>
      <div className="rounded-xl border border-cyan-500/20 bg-cyan-500/[0.04] px-4 py-2.5 text-xs text-slate-200">
        {activePreset.note}
      </div>
      <PeriodicTableWidget
        key={`${filterMode}-${keyVer}`}
        initialSelectedZ={activePreset.z}
        initialHeatmap="block"
        initialFilter={filterMode}
        allowHeatmapSwitch={false}
        title="Interactive Lab 04 · Periodic Block & Valence Classification Explorer"
        subtitle="Inspect s-, p-, d-, and f-block spans, subshell capacities (2, 6, 10, 14), and special cases like Zn/Cd/Hg and Pd."
      />
    </div>
  );
};
