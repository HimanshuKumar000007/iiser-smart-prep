import React, { useMemo, useState } from 'react';
import {
  HETERO_MO_SPECIES,
  HYDRIDE_BOILING_SERIES,
  MO_SPECIES_CATALOG,
  solveMOSpecies,
} from '../../../bondingEngine';
import { useCh4LabStyles } from './labTheme';

// ============================================================================
// 10. MOLECULAR ORBITAL THEORY (MOT) DIAGRAM & MAGNETISM SOLVER
// ============================================================================
export const MoDiagramBuilder: React.FC = () => {
  const st = useCh4LabStyles();
  const [speciesId, setSpeciesId] = useState('O2');
  const sol = useMemo(() => solveMOSpecies(speciesId), [speciesId]);

  const orderingSlots = useMemo(() => {
    const useSecond = sol.speciesId !== 'H2' && sol.speciesId !== 'H2+' && sol.speciesId !== 'He2' && sol.speciesId !== 'He2+';
    if (!useSecond) return ['σ*1s', 'σ1s'];
    return sol.ordering === 'pi-2p-below-sigma'
      ? ['σ*2pz', 'π*2px', 'π*2py', 'σ2pz', 'π2px', 'π2py', 'σ*2s', 'σ2s']
      : ['σ*2pz', 'π*2px', 'π*2py', 'π2px', 'π2py', 'σ2pz', 'σ*2s', 'σ2s'];
  }, [sol]);

  const idMap: Record<string, string> = {
    'σ1s': 'sigma1s',
    'σ*1s': 'sigma*1s',
    'σ2s': 'sigma2s',
    'σ*2s': 'sigma*2s',
    'π2px': 'pi2px',
    'π2py': 'pi2py',
    'σ2pz': 'sigma2pz',
    'π*2px': 'pi*2px',
    'π*2py': 'pi*2py',
    'σ*2pz': 'sigma*2pz',
  };

  return (
    <div className={st.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
        <div>
          <span className="text-[10.5px] font-mono font-bold uppercase text-cyan-400">
            Interactive Lab 10 · LCAO Molecular Orbital Configurator
          </span>
          <h4 className="text-base font-bold font-heading">MO Energy Ordering, Bond Order &amp; Paramagnetism</h4>
        </div>
        <span
          className={`text-xs font-mono px-2.5 py-1 rounded font-bold ${
            sol.magnetism === 'Paramagnetic' ? 'bg-amber-500/20 text-amber-400' : 'bg-cyan-500/20 text-cyan-400'
          }`}
        >
          BO = {sol.bondOrder} · {sol.magnetism} ({sol.unpairedElectrons} unpaired)
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 text-xs">
        <div className={`lg:col-span-6 order-1 p-3.5 space-y-1.5 font-mono ${st.inset}`}>
          <div className="font-bold text-amber-400">
            {sol.formula} ({sol.ordering === 'pi-2p-below-sigma' ? 's–p mixed: π₂p < σ₂p' : 'No crossover: σ₂p < π₂p'})
          </div>
          <div className="grid grid-cols-2 gap-1.5 pt-1">
            {orderingSlots.map((lbl) => {
              const cnt = sol.slotElectrons[idMap[lbl]] ?? 0;
              return (
                <div
                  key={lbl}
                  className={`px-2 py-1 rounded border flex items-center justify-between ${
                    lbl.includes('*') ? 'border-rose-500/30 bg-rose-500/10' : 'border-emerald-500/30 bg-emerald-500/10'
                  }`}
                >
                  <span>{lbl}</span>
                  <span className="font-bold">{cnt === 2 ? '↑↓ (2)' : cnt === 1 ? '↑ (1)' : '— (0)'}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-6 order-2 space-y-2">
          <div className="flex flex-wrap gap-1.5 font-mono">
            {MO_SPECIES_CATALOG.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setSpeciesId(m.id)}
                className={`px-2 py-1 rounded-lg cursor-pointer ${
                  speciesId === m.id ? 'bg-cyan-500 text-black font-bold border border-cyan-400' : st.btnNeutral
                }`}
              >
                {m.formula}
              </button>
            ))}
          </div>
          <div className={`p-3 space-y-1 font-mono ${st.inset}`}>
            <div>Config: <strong className="text-emerald-400">{sol.configString}</strong></div>
            <div>{sol.diagnosticNote}</div>
            <div className="pt-1 border-t border-white/10 font-sans opacity-85">
              <strong>Heteronuclear Tip:</strong> CO⁺ (13 e⁻) loses an antibonding HOMO electron so its BO rises (~3.5) and C–O bond shrinks!
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 11. O2 SERIES & HETERO-MO STABILITY COMPARATOR
// ============================================================================
export const O2SeriesBondComparator: React.FC = () => {
  const st = useCh4LabStyles();
  const [view, setView] = useState<'o2' | 'hetero'>('o2');

  const o2List = useMemo(() => ['O2+', 'O2', 'O2-', 'O2_2-'].map((id) => solveMOSpecies(id)), []);

  return (
    <div className={st.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
        <div>
          <span className="text-[10.5px] font-mono font-bold uppercase text-amber-400">
            Interactive Lab 11 · Diatomic Bond Stability Series
          </span>
          <h4 className="text-base font-bold font-heading">Dioxygen Cascade &amp; Isoelectronic MO Series</h4>
        </div>
        <div className="flex gap-1.5 text-xs font-mono">
          <button
            type="button"
            onClick={() => setView('o2')}
            className={`px-2.5 py-1 rounded-lg cursor-pointer ${view === 'o2' ? 'bg-amber-500 text-black font-bold' : st.btnNeutral}`}
          >
            O₂⁺ → O₂²⁻ Series
          </button>
          <button
            type="button"
            onClick={() => setView('hetero')}
            className={`px-2.5 py-1 rounded-lg cursor-pointer ${view === 'hetero' ? 'bg-amber-500 text-black font-bold' : st.btnNeutral}`}
          >
            CO / CO⁺ / NO / CN⁻
          </button>
        </div>
      </div>

      {view === 'o2' ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs font-mono">
          {o2List.map((s) => (
            <div key={s.speciesId} className={`p-3 space-y-1 ${st.inset}`}>
              <div className="text-base font-extrabold text-cyan-400">{s.formula}</div>
              <div>BO = <strong className="text-emerald-400">{s.bondOrder}</strong></div>
              <div>Unpaired: <strong>{s.unpairedElectrons}</strong></div>
              <div className={s.magnetism === 'Paramagnetic' ? 'text-amber-400 font-bold' : 'text-cyan-400'}>{s.magnetism}</div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs">
          {HETERO_MO_SPECIES.map((h) => (
            <div key={h.id} className={`p-3 space-y-1 ${st.inset}`}>
              <div className="flex items-center justify-between font-mono">
                <span className="text-sm font-extrabold text-amber-400">{h.formula} ({h.totalElectrons}e⁻)</span>
                <span className="text-emerald-400 font-bold">BO = {h.bondOrder} · {h.magnetism}</span>
              </div>
              <p className="opacity-85 leading-snug">{h.note}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// ============================================================================
// 12. HYDROGEN BONDING & HYDRIDE BOILING POINT EXPLORER
// ============================================================================
export const HydrogenBondBoilingLab: React.FC = () => {
  const st = useCh4LabStyles();
  const [groupKey, setGroupKey] = useState<'group14' | 'group15' | 'group16' | 'group17'>('group16');
  const series = HYDRIDE_BOILING_SERIES[groupKey];

  return (
    <div className={st.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
        <div>
          <span className="text-[10.5px] font-mono font-bold uppercase text-emerald-400">
            Interactive Lab 12 · Hydride Boiling Anomalies &amp; H-Bonding
          </span>
          <h4 className="text-base font-bold font-heading">Group 14–17 Hydride Boiling Point Explorer</h4>
        </div>
        <div className="flex flex-wrap gap-1.5 text-xs font-mono">
          {(['group14', 'group15', 'group16', 'group17'] as const).map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setGroupKey(g)}
              className={`px-2.5 py-1 rounded-lg cursor-pointer ${
                groupKey === g ? 'bg-emerald-500 text-black font-bold border border-emerald-400' : st.btnNeutral
              }`}
            >
              {g.replace('group', 'Grp ')}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-center text-xs">
        <div className="lg:col-span-7 order-1">
          <svg viewBox="0 0 360 165" className="w-full h-auto block rounded-xl border border-white/10" role="img" aria-label="Hydride boiling point bars across Periods 2 to 5">
            <rect x="0" y="0" width="360" height="165" fill={st.svgBg} />
            {series.map((pt, idx) => {
              const h = (pt.boilingPointK / 400) * 115;
              const x = 32 + idx * 80;
              return (
                <g key={pt.formula}>
                  <rect x={x} y={136 - h} width="46" height={h} rx="5" fill={pt.hBonded ? '#fbbf24' : '#22d3ee'} fillOpacity="0.85" />
                  <text x={x + 23} y={130 - h} textAnchor="middle" fontSize="9.5" fontWeight="bold" fill={pt.hBonded ? '#fbbf24' : st.textMain}>
                    {pt.boilingPointK} K
                  </text>
                  <text x={x + 23} y={154} textAnchor="middle" fontSize="11" fontWeight="bold" fill={st.textMain}>{pt.formula}</text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className={`lg:col-span-5 order-2 p-3 space-y-1.5 ${st.inset}`}>
          <div className="font-mono font-bold text-amber-400">
            {groupKey === 'group14' ? 'No H-Bonding (Baseline Trend)' : 'Period 2 Anomaly from Intermolecular H-Bonds!'}
          </div>
          <p className="opacity-85 leading-relaxed">
            {groupKey === 'group14'
              ? 'Non-polar CH₄..SnH₄ obey pure molar-mass dispersion forces: CH₄ < SiH₄ < GeH₄ < SnH₄.'
              : groupKey === 'group16'
              ? 'Each H₂O forms up to 4 tetrahedral H-bonds, skyrocketing boiling point to 373.2 K (H₂O > H₂Te > H₂Se > H₂S)!'
              : groupKey === 'group17'
              ? 'HF forms zig-zag H-bonded chains jumping to 292.7 K: HF > HI > HBr > HCl!'
              : 'NH₃ forms weak H-bonds peaking above PH₃/AsH₃ yet below massive SbH₃: SbH₃ > NH₃ > AsH₃ > PH₃!'}
          </p>
        </div>
      </div>
    </div>
  );
};
