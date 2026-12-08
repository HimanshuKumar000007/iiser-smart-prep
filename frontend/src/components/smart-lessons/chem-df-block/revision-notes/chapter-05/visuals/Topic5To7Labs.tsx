import React, { useMemo, useState } from 'react';
import { Atom, Radiation, Factory } from 'lucide-react';
import {
  LANTHANOID_SERIES,
  ACTINOID_SERIES,
  INDUSTRIAL_APPLICATIONS_CATALOG,
  IndustrialApplicationRecord,
} from '../../../dAndFBlockEngine';
import { useCh5LabStyles } from './labTheme';

// 7. Lanthanoid Contraction & Hydroxide Basicity Stepper
export const LanthanoidContractionLab: React.FC = () => {
  const s = useCh5LabStyles();
  const [selectedZ, setSelectedZ] = useState<number>(64); // Default Gd

  const ln = useMemo(
    () => LANTHANOID_SERIES.find((x) => x.z === selectedZ) ?? LANTHANOID_SERIES[7],
    [selectedZ]
  );
  const idx = LANTHANOID_SERIES.findIndex((x) => x.z === ln.z);
  const pctWidth = ((ln.ln3RadiusPmCN6 - 80) / (105 - 80)) * 100;

  return (
    <div className={s.shell}>
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2">
          <Atom className="w-4 h-4 text-violet-500" />
          <h4 className="font-bold text-sm sm:text-base">
            Lanthanoid Contraction Stepper (La³⁺ 103.2 pm → Lu³⁺ 86.1 pm)
          </h4>
        </div>
        <span className="font-mono text-xs px-2.5 py-0.5 rounded-full bg-violet-500/15 text-violet-500 font-bold">
          Basicity Rank #{idx + 1}/15 (1 = most basic)
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {LANTHANOID_SERIES.map((item) => (
          <button
            key={item.symbol}
            type="button"
            onClick={() => setSelectedZ(item.z)}
            className={`px-2 py-1 rounded-lg text-xs font-mono font-semibold ${
              item.z === selectedZ ? 'bg-violet-600 text-white font-bold' : s.btnNeutral
            }`}
          >
            {item.symbol}
          </button>
        ))}
      </div>

      <div className={`${s.inset} p-3 space-y-2.5 text-xs`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-sm font-bold">
            {ln.z} · {ln.symbol} ({ln.name})
          </span>
          <span className="font-mono text-cyan-500 font-semibold">
            Neutral: {ln.neutralConfig} · Ln³⁺: {ln.ln3Config}
          </span>
        </div>

        {/* Visual radius bar */}
        <div className="space-y-1">
          <div className="flex justify-between font-mono text-[11px]">
            <span>Shannon CN=6 r(Ln³⁺): <strong>{ln.ln3RadiusPmCN6} pm</strong></span>
            <span>Ox States: {ln.commonOxStates.map((o) => `+${o}`).join(', ')}</span>
          </div>
          <div className="h-3 rounded-full bg-slate-700/30 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 transition-all"
              style={{ width: `${Math.max(15, Math.min(100, pctWidth))}%` }}
            />
          </div>
        </div>
        <p className="opacity-90">{ln.specialNote}</p>
      </div>
    </div>
  );
};

// 8. Actinoid 5f Explorer & 4f vs 5f Comparator
export const ActinoidComparatorLab: React.FC = () => {
  const s = useCh5LabStyles();
  const [selectedZ, setSelectedZ] = useState<number>(92); // Uranium default

  const an = useMemo(
    () => ACTINOID_SERIES.find((x) => x.z === selectedZ) ?? ACTINOID_SERIES[3],
    [selectedZ]
  );

  return (
    <div className={s.shell}>
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2">
          <Radiation className="w-4 h-4 text-orange-500" />
          <h4 className="font-bold text-sm sm:text-base">
            Actinoid (5f) Oxidation States &amp; Relativistic Exception Explorer
          </h4>
        </div>
        <span className="font-mono text-xs px-2.5 py-0.5 rounded-full bg-rose-500/15 text-rose-500 font-bold">
          Radioactive (Max Established: +{an.maxEstablishedOx})
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {ACTINOID_SERIES.map((item) => (
          <button
            key={item.symbol}
            type="button"
            onClick={() => setSelectedZ(item.z)}
            className={`px-2 py-1 rounded-lg text-xs font-mono font-semibold ${
              item.z === selectedZ ? 'bg-orange-500 text-slate-950 font-bold' : s.btnNeutral
            }`}
          >
            {item.symbol}
          </button>
        ))}
      </div>

      <div className={`${s.inset} p-3 space-y-2 text-xs`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-sm font-bold">
            {an.z} · {an.symbol} ({an.name})
          </span>
          <span className="font-mono text-orange-500 font-semibold">{an.neutralConfig}</span>
        </div>
        <div className="flex flex-wrap items-center gap-2 font-mono">
          <span>Common Ox States:</span>
          {an.commonOxStates.map((ox) => (
            <span key={ox} className="px-2 py-0.5 rounded bg-orange-500/15 text-orange-500 font-bold">
              +{ox}
            </span>
          ))}
          <span className="ml-auto opacity-80">
            r(An³⁺, CN=6): {an.an3RadiusPmCN6 !== null ? `${an.an3RadiusPmCN6} pm` : 'Not established'}
          </span>
        </div>
        <p className="opacity-90">{an.note}</p>
      </div>
    </div>
  );
};

// 9. Industrial Catalysts, Alloys, Interstitials & f-Block Tech Matrix
type AppFilter = 'All' | IndustrialApplicationRecord['category'];

export const ApplicationsCatalystLab: React.FC = () => {
  const s = useCh5LabStyles();
  const [filter, setFilter] = useState<AppFilter>('All');
  const [selectedId, setSelectedId] = useState<string>(INDUSTRIAL_APPLICATIONS_CATALOG[0].id);

  const visible = useMemo(
    () =>
      filter === 'All'
        ? INDUSTRIAL_APPLICATIONS_CATALOG
        : INDUSTRIAL_APPLICATIONS_CATALOG.filter((a) => a.category === filter),
    [filter]
  );

  const active = visible.find((a) => a.id === selectedId) ?? visible[0];

  return (
    <div className={s.shell}>
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2">
          <Factory className="w-4 h-4 text-cyan-500" />
          <h4 className="font-bold text-sm sm:text-base">
            d/f-Block Catalysts, Alloys &amp; Biomedical/Magnet Selector
          </h4>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(['All', 'Catalyst', 'Alloys & Interstitials', 'f-Block & High-Tech'] as AppFilter[]).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${
                filter === cat ? 'bg-cyan-500 text-slate-950 font-bold' : s.btnNeutral
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {visible.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSelectedId(item.id)}
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${
              active.id === item.id ? 'bg-emerald-500 text-slate-950 font-bold' : s.btnNeutral
            }`}
          >
            {item.systemName}
          </button>
        ))}
      </div>

      <div className={`${s.inset} p-3 space-y-2 text-xs`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-bold text-sm">{active.systemName}</span>
          <span className="font-mono text-cyan-500 font-semibold">{active.activeSpecies}</span>
        </div>
        <div><strong>Process / Application:</strong> {active.processOrUse}</div>
        <div><strong>Mechanism / Chemistry:</strong> {active.mechanismKey}</div>
        <div className="p-2 rounded-lg bg-rose-500/10 border border-rose-500/25 text-rose-500 font-medium">
          IAT Trap Check: {active.iatTrap}
        </div>
      </div>
    </div>
  );
};
