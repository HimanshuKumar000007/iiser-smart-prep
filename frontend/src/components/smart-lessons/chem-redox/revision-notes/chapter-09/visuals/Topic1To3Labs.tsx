import React, { useMemo, useState } from 'react';
import { Flame, Calculator, Layers } from 'lucide-react';
import {
  VERIFIED_REDOX_CLASSIFICATIONS,
  assignOxidationNumber,
} from '../../../chemRedoxEngine';
import { useCh9LabStyles } from './labTheme';

// 1. Classical & Electron-Transfer Redox Agent Identifier Lab
export const ClassicalElectronAgentLab: React.FC = () => {
  const s = useCh9LabStyles();
  const redoxItems = VERIFIED_REDOX_CLASSIFICATIONS;
  const [selectedId, setSelectedId] = useState<string>('zn_cu');
  const item = redoxItems.find((r) => r.id === selectedId) ?? redoxItems[0];

  return (
    <div className={s.shell}>
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2">
          <Flame className="w-4 h-4 text-amber-500" />
          <h4 className="font-bold text-sm sm:text-base">
            OIL RIG &amp; Redox Agent Identifier: Oxidant vs Reductant
          </h4>
        </div>
        <span className={`font-mono text-xs px-2 py-0.5 rounded font-bold ${item.isRedox ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'}`}>
          {item.isRedox ? `Redox (${item.electronsTransferred} e⁻ transferred)` : 'NON-REDOX (Δx = 0)'}
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {redoxItems.map((r) => (
          <button
            key={r.id}
            type="button"
            onClick={() => setSelectedId(r.id)}
            className={`px-2 py-1 rounded-lg text-xs font-semibold ${
              r.id === selectedId ? 'bg-amber-500 text-slate-950 font-bold' : s.btnNeutral
            }`}
          >
            {r.equation.split('→')[0].trim()}
          </button>
        ))}
      </div>

      <div className={`${s.inset} p-3 space-y-2 text-xs font-mono`}>
        <div className="text-sm font-bold text-cyan-500">{item.equation}</div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <div>Oxidized (Loses e⁻ / ON ↑): <strong className="text-amber-500">{item.oxidizedSpecies}</strong></div>
          <div>Reduced (Gains e⁻ / ON ↓): <strong className="text-emerald-500">{item.reducedSpecies}</strong></div>
          <div>Reducing Agent (Donates e⁻): <strong>{item.reducingAgent}</strong></div>
          <div>Oxidizing Agent (Accepts e⁻): <strong>{item.oxidizingAgent}</strong></div>
        </div>
        <div className="font-sans text-[11.5px] opacity-85">
          Classes: <strong>{item.categories.join(' · ')}</strong>
        </div>
      </div>
    </div>
  );
};

// 2. Interactive Oxidation Number & Exception Solver Lab
export const OxidationNumberSolverLab: React.FC = () => {
  const s = useCh9LabStyles();
  const presets = [
    { label: 'KMnO₄ / MnO₄⁻', formula: 'MnO4', element: 'Mn', charge: -1 },
    { label: 'Cr₂O₇²⁻', formula: 'Cr2O7', element: 'Cr', charge: -2 },
    { label: 'H₂O₂ (Peroxide)', formula: 'H2O2', element: 'O', charge: 0 },
    { label: 'KO₂ (Superoxide)', formula: 'KO2', element: 'O', charge: 0 },
    { label: 'OF₂ (Oxyfluoride)', formula: 'OF2', element: 'O', charge: 0 },
    { label: 'NaH (Hydride)', formula: 'NaH', element: 'H', charge: 0 },
    { label: 'Fe₃O₄ (Mixed Oxide)', formula: 'Fe3O4', element: 'Fe', charge: 0 },
    { label: 'S₂O₃²⁻ (Structural)', formula: 'S2O3', element: 'S', charge: -2 },
    { label: 'NH₄NO₃ (2 Sites)', formula: 'NH4NO3', element: 'N', charge: 0 },
  ];

  const [idx, setIdx] = useState<number>(6);
  const p = presets[idx] ?? presets[0];
  const res = useMemo(() => assignOxidationNumber(p.formula, p.element, p.charge), [p]);

  return (
    <div className={s.shell}>
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2">
          <Calculator className="w-4 h-4 text-cyan-500" />
          <h4 className="font-bold text-sm sm:text-base">
            Oxidation Number, Priority Rule &amp; Exception Solver
          </h4>
        </div>
        <span className="font-mono text-xs px-2 py-0.5 rounded bg-cyan-500/15 text-cyan-500 font-bold">
          {res.targetElement}: {res.oxidationDisplay}
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {presets.map((pr, i) => (
          <button
            key={pr.label}
            type="button"
            onClick={() => setIdx(i)}
            className={`px-2 py-1 rounded-lg text-xs font-semibold ${
              i === idx ? 'bg-cyan-500 text-slate-950 font-bold' : s.btnNeutral
            }`}
          >
            {pr.label}
          </button>
        ))}
      </div>

      <div className={`${s.inset} p-3 space-y-1.5 text-xs font-mono`}>
        <div>Status: <strong className="uppercase text-amber-500">{res.status}</strong> · Formula: <strong>{res.formula}{res.charge !== 0 ? ` (q = ${res.charge})` : ''}</strong></div>
        <div>Derivation: <strong>{res.equationSteps.join('  →  ')}</strong></div>
        <div className="font-sans opacity-90 pt-1">{res.ruleOrExceptionNote}</div>
        {res.siteDetails && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {res.siteDetails.map((d) => (
              <span key={d} className="px-2 py-0.5 rounded bg-amber-500/15 text-amber-500 font-sans text-[11px] font-semibold">
                {d}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// 3. Disproportionation, Comproportionation & Non-Redox Distinguisher Lab
export const DisproportionationClassifierLab: React.FC = () => {
  const s = useCh9LabStyles();
  const cases = [
    {
      title: 'Cl₂ + 2 OH⁻ (cold) → Cl⁻ + OCl⁻ + H₂O',
      type: 'DISPROPORTIONATION',
      ox: 'Cl (0 → +1 in OCl⁻)',
      red: 'Cl (0 → −1 in Cl⁻)',
      why: 'Chlorine begins in intermediate 0 state cleanly splitting upward (+1) AND downward (−1)!',
      isDisprop: true,
    },
    {
      title: 'P₄ + 3 OH⁻ + 3 H₂O → PH₃ + 3 H₂PO₂⁻',
      type: 'DISPROPORTIONATION',
      ox: 'P (0 → +1 in H₂PO₂⁻)',
      red: 'P (0 → −3 in PH₃)',
      why: 'White phosphorus disproportionate-hydrolyses in alkali into phosphine (−3) & hypophosphite (+1)!',
      isDisprop: true,
    },
    {
      title: '2 Cu⁺(aq) → Cu²⁺(aq) + Cu(s)',
      type: 'DISPROPORTIONATION',
      ox: 'Cu⁺ (+1 → +2)',
      red: 'Cu⁺ (+1 → 0)',
      why: 'Intermediate +1 copper disproportionates cleanly in aqueous solution (high Cu²⁺ hydration energy)!',
      isDisprop: true,
    },
    {
      title: 'IO₃⁻ + 5 I⁻ + 6 H⁺ → 3 I₂ + 3 H₂O',
      type: 'COMPROPORTIONATION',
      ox: 'I⁻ (−1 → 0)',
      red: 'IO₃⁻ (+5 → 0)',
      why: 'Exact REVERSE of disproportionation: +5 and −1 iodine converge into neutral 0 I₂!',
      isDisprop: false,
    },
    {
      title: '2 CrO₄²⁻ + 2 H⁺ ⇌ Cr₂O₇²⁻ + H₂O',
      type: 'NON-REDOX TRAP!',
      ox: 'None (Cr stays +6!)',
      red: 'None (O stays −2, H +1)',
      why: 'Classic acid-base condensation equilibrium: zero electron transfer despite colour shift yellow ↔ orange!',
      isDisprop: false,
    },
  ];
  const [cIdx, setCIdx] = useState<number>(0);
  const c = cases[cIdx];

  return (
    <div className={s.shell}>
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-violet-500" />
          <h4 className="font-bold text-sm sm:text-base">
            Disproportionation vs Comproportionation vs Non-Redox Tester
          </h4>
        </div>
        <span className={`font-mono text-xs px-2 py-0.5 rounded font-bold ${c.isDisprop ? 'bg-violet-500/20 text-violet-400' : 'bg-amber-500/20 text-amber-400'}`}>
          {c.type}
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {cases.map((item, idx) => (
          <button
            key={item.title}
            type="button"
            onClick={() => setCIdx(idx)}
            className={`px-2 py-1 rounded-lg text-xs font-semibold ${
              idx === cIdx ? 'bg-violet-500 text-white font-bold' : s.btnNeutral
            }`}
          >
            {item.title.split('→')[0].split('⇌')[0].trim()}
          </button>
        ))}
      </div>

      <div className={`${s.inset} p-3 space-y-1.5 text-xs font-mono`}>
        <div className="text-sm font-bold text-emerald-500">{c.title}</div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <div>Oxidation leg: <strong>{c.ox}</strong></div>
          <div>Reduction leg: <strong>{c.red}</strong></div>
        </div>
        <div className="font-sans opacity-90">{c.why}</div>
      </div>
    </div>
  );
};
