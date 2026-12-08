import React, { useMemo, useState } from 'react';
import { Atom, Calculator, FlaskConical } from 'lucide-react';
import {
  CARBONYL_SYNERGIC_SERIES,
  computeOverallFormationConstant,
  COORD_APPLICATIONS_CATALOG,
  CoordApplicationRecord,
} from '../../../coordinationEngine';
import { useCh6LabStyles } from './labTheme';

// 8. Metal Carbonyl 18e- EAN & nu(CO) Synergic Comparator
export const CarbonylSynergicLab: React.FC = () => {
  const s = useCh6LabStyles();
  const [selectedFormula, setSelectedFormula] = useState<string>('[V(CO)₆]⁻');

  const item =
    CARBONYL_SYNERGIC_SERIES.find((x) => x.formula === selectedFormula) ?? CARBONYL_SYNERGIC_SERIES[0];

  return (
    <div className={s.shell}>
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2">
          <Atom className="w-4 h-4 text-amber-500" />
          <h4 className="font-bold text-sm sm:text-base">
            Metal Carbonyl 18e⁻ EAN &amp; ν(CO) Synergic Backbonding Comparator
          </h4>
        </div>
        <span className="font-mono text-xs px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-500 font-bold">
          EAN = {item.ean} (Kr)
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {CARBONYL_SYNERGIC_SERIES.map((c) => (
          <button
            key={c.formula}
            type="button"
            onClick={() => setSelectedFormula(c.formula)}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold ${
              c.formula === selectedFormula ? 'bg-amber-500 text-slate-950 font-bold' : s.btnNeutral
            }`}
          >
            {c.formula}
          </button>
        ))}
      </div>

      <div className={`${s.inset} p-3 space-y-2 text-xs`}>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono">
          <div className="p-2 rounded-lg border border-current/10">Geometry: <strong>{item.geometry}</strong></div>
          <div className="p-2 rounded-lg border border-current/10">Terminal CO: <strong>{item.terminalCO}</strong></div>
          <div className="p-2 rounded-lg border border-current/10">Bridging μ-CO: <strong>{item.bridgingCO}</strong></div>
          <div className="p-2 rounded-lg border border-current/10">M–M Bonds: <strong>{item.mmBonds}</strong></div>
        </div>
        <div className="opacity-90"><strong>Synergic π-Backbonding Note:</strong> {item.nuCoNote}</div>
      </div>
    </div>
  );
};

// 9. Overall Stability Constant (beta = K1*K2*K3*K4) & Chelate Stabilization Lab
export const ChelateBetaStabilityLab: React.FC = () => {
  const s = useCh6LabStyles();
  const [logK1, setLogK1] = useState<number>(4.0);
  const [logK2, setLogK2] = useState<number>(3.2);
  const [logK3, setLogK3] = useState<number>(2.5);
  const [logK4, setLogK4] = useState<number>(1.8);

  const betaRes = useMemo(
    () =>
      computeOverallFormationConstant([
        Math.pow(10, logK1),
        Math.pow(10, logK2),
        Math.pow(10, logK3),
        Math.pow(10, logK4),
      ]),
    [logK1, logK2, logK3, logK4]
  );

  return (
    <div className={s.shell}>
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2">
          <Calculator className="w-4 h-4 text-emerald-500" />
          <h4 className="font-bold text-sm sm:text-base">
            Stepwise vs Overall Stability (log₁₀ β₄ = Σ log₁₀ Kᵢ) &amp; Chelate Entropy
          </h4>
        </div>
        {betaRes.valid && (
          <span className="font-mono text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-500 font-bold">
            log₁₀ β₄ = {betaRes.log10Beta.toFixed(2)} (β₄ = {betaRes.beta.toExponential(2)})
          </span>
        )}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono">
        {[
          { lbl: 'log₁₀ K₁', val: logK1, set: setLogK1 },
          { lbl: 'log₁₀ K₂', val: logK2, set: setLogK2 },
          { lbl: 'log₁₀ K₃', val: logK3, set: setLogK3 },
          { lbl: 'log₁₀ K₄', val: logK4, set: setLogK4 },
        ].map((k) => (
          <label key={k.lbl} className={`${s.inset} p-2 flex flex-col gap-1`}>
            <span>{k.lbl}: <strong>{k.val.toFixed(1)}</strong></span>
            <input
              type="range"
              min="0.5"
              max="6"
              step="0.1"
              value={k.val}
              onChange={(e) => k.set(Number(e.target.value))}
              className="w-full accent-emerald-500"
            />
          </label>
        ))}
      </div>

      <div className={`${s.inset} p-2.5 text-xs opacity-90`}>
        <strong>Thermodynamic Rule:</strong> Statistically K₁ &gt; K₂ &gt; K₃ &gt; K₄ as coordination sites fill and steric/charge repulsion grows (except spin-crossover or Jahn–Teller jumps); chelating ligands like <strong>en</strong> or <strong>EDTA⁴⁻</strong> raise log β dramatically via ΔS° &gt; 0!
      </div>
    </div>
  );
};

// 10. Coordination Applications, Qualitative Tests & Bio-Inorganic Explorer
type DomainFilter = 'All' | CoordApplicationRecord['domain'];

export const CoordApplicationsLab: React.FC = () => {
  const s = useCh6LabStyles();
  const [filter, setFilter] = useState<DomainFilter>('All');
  const [selectedId, setSelectedId] = useState<string>(COORD_APPLICATIONS_CATALOG[0].id);

  const visible = useMemo(
    () => (filter === 'All' ? COORD_APPLICATIONS_CATALOG : COORD_APPLICATIONS_CATALOG.filter((a) => a.domain === filter)),
    [filter]
  );
  const active = visible.find((a) => a.id === selectedId) ?? visible[0];

  return (
    <div className={s.shell}>
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2">
          <FlaskConical className="w-4 h-4 text-rose-500" />
          <h4 className="font-bold text-sm sm:text-base">
            Qualitative Analysis, Cisplatin, Metallurgy &amp; Bio-Inorganic Complex Explorer
          </h4>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(['All', 'Qualitative Analysis', 'Metallurgy & Medical', 'Biological & Catalysis'] as DomainFilter[]).map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setFilter(d)}
              className={`px-2 py-1 rounded-lg text-[11px] font-semibold ${
                filter === d ? 'bg-rose-500 text-white font-bold' : s.btnNeutral
              }`}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {visible.map((app) => (
          <button
            key={app.id}
            type="button"
            onClick={() => setSelectedId(app.id)}
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${
              active.id === app.id ? 'bg-cyan-500 text-slate-950 font-bold' : s.btnNeutral
            }`}
          >
            {app.title}
          </button>
        ))}
      </div>

      <div className={`${s.inset} p-3 space-y-1.5 text-xs`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-bold text-sm">{active.title}</span>
          <span className="font-mono font-bold text-rose-500">{active.complexFormula}</span>
        </div>
        <div><strong>Role:</strong> {active.roleSummary}</div>
        <div className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/25 font-medium">
          IAT High-Yield Mechanism: {active.iatKeyDetail}
        </div>
      </div>
    </div>
  );
};
