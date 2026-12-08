import React, { useState } from 'react';
import {
  AMINE_PKB_BENCHMARKS,
  computeAmineSolutionPH,
} from '../../../chemAminesEngine';
import { useCh18LabStyles } from './labTheme';

type AminePrepKey = 'gabriel_1' | 'gabriel_aryl' | 'hoffmann' | 'fe_hcl' | 'ammonolysis';

const AMINE_PREP_INFO: Record<
  AminePrepKey,
  { label: string; equation: string; product: string; limitation: string }
> = {
  gabriel_1: {
    label: 'Gabriel (1° RX)',
    equation: 'Phthalimide + KOH → + R–Br → aq. NaOH / Δ',
    product: 'PURE 1° Aliphatic Amine (R–NH₂, ZERO 2°/3° contamination!)',
    limitation: 'Optimal for pure 1° alkyl/benzyl amines (e.g. methanamine, ethanamine, benzylamine).',
  },
  gabriel_aryl: {
    label: 'Gabriel (Ar–X / 3°)',
    equation: 'Potassium phthalimide + C₆H₅–Br or (CH₃)₃C–Br',
    product: 'FAILS! No Aniline (Ar–Br resists SN2); t-BuBr → Isobutene (E2)!',
    limitation: 'Gabriel synthesis CANNOT prepare arylamines (aniline) OR tert-butylamine!',
  },
  hoffmann: {
    label: 'Hoffmann (−1 C)',
    equation: 'R–CONH₂ + Br₂ + 4 NaOH → R–NH₂ + Na₂CO₃ + 2NaBr + 2H₂O',
    product: '1° Amine with ONE FEWER Carbon (−1 C Chain Drop!)',
    limitation: 'Works cleanly for BOTH aliphatic AND aromatic amides (Benzamide → Aniline) with 100% stereoretention!',
  },
  fe_hcl: {
    label: 'Fe + HCl (Industrial)',
    equation: 'C₆H₅–NO₂ + 6 [H] (Scrap Fe + small conc. HCl)',
    product: 'Aniline (PhNH₂) in high industrial yield',
    limitation: 'FeCl₂ formed during reaction hydrolyses cleanly regenerating HCl—requiring minimal initial HCl!',
  },
  ammonolysis: {
    label: 'NH₃ + R–X',
    equation: 'R–X + Ethanolic NH₃ (373 K) → RNH₃⁺X⁻ → 1° + 2° + 3° + R₄N⁺X⁻',
    product: 'Mixture of 1°, 2°, 3° amines + Quaternary Ammonium Salt!',
    limitation: 'Must supply large EXCESS ammonia to skew major yield toward 1° amine (or excess RX for R₄N⁺X⁻!).',
  },
};

export const AminePrepStrategyLab: React.FC = () => {
  const s = useCh18LabStyles();
  const [prepKey, setPrepKey] = useState<AminePrepKey>('gabriel_1');
  const current = AMINE_PREP_INFO[prepKey];

  return (
    <div className={s.shell}>
      <div className="text-xs sm:text-sm font-bold text-amber-400">
        Amine Synthesis Route Selector &amp; Gabriel / Hoffmann Safeguards
      </div>

      <div className="flex flex-wrap gap-1.5 text-xs">
        {(Object.keys(AMINE_PREP_INFO) as AminePrepKey[]).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setPrepKey(k)}
            className={`px-2.5 py-1.5 rounded-lg font-semibold cursor-pointer ${
              prepKey === k ? 'bg-amber-500 text-black font-bold' : s.btnNeutral
            }`}
          >
            {AMINE_PREP_INFO[k].label}
          </button>
        ))}
      </div>

      <div className={`${s.inset} p-3 space-y-1.5 text-xs`}>
        <div><strong>Reaction Sequence:</strong> <span className="text-cyan-400">{current.equation}</span></div>
        <div><strong>Main Output:</strong> <span className="text-emerald-400 font-bold">{current.product}</span></div>
        <div className="opacity-85"><strong>Key Constraint:</strong> {current.limitation}</div>
      </div>
    </div>
  );
};

export const AmineBasicityPkbLab: React.FC = () => {
  const s = useCh18LabStyles();
  const [selectedId, setSelectedId] = useState<string>('me2nh');
  const [concM, setConcM] = useState<number>(0.1);
  const current =
    AMINE_PKB_BENCHMARKS.find((a) => a.id === selectedId) || AMINE_PKB_BENCHMARKS[0];
  const pHStats = computeAmineSolutionPH(concM, current.pKb);

  return (
    <div className={s.shell}>
      <div className="text-xs sm:text-sm font-bold text-amber-400">
        Gas Phase vs Aqueous pKb Solvation Crossover &amp; Solution pH Bench
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
        <label className="space-y-1">
          <span className="opacity-75">Amine / Ammonia Benchmark</span>
          <select
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
            className={s.input}
          >
            {AMINE_PKB_BENCHMARKS.map((a) => (
              <option key={a.id} value={a.id}>
                {a.name} — {a.formula} ({a.degree}, pKb {a.pKb.toFixed(2)})
              </option>
            ))}
          </select>
        </label>
        <label className="space-y-1">
          <span className="opacity-75">Aqueous Concentration (M)</span>
          <select value={concM} onChange={(e) => setConcM(Number(e.target.value))} className={s.input}>
            <option value={1}>1.0 M</option>
            <option value={0.1}>0.1 M</option>
            <option value={0.01}>0.01 M</option>
          </select>
        </label>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
        <div className={`${s.inset} p-2.5`}>
          <div className="opacity-70">pKb (Lower = Stronger)</div>
          <div className="text-base font-extrabold text-amber-400">{current.pKb.toFixed(2)}</div>
        </div>
        <div className={`${s.inset} p-2.5`}>
          <div className="opacity-70">Aqueous pH</div>
          <div className="text-base font-extrabold text-cyan-400">{pHStats.pH.toFixed(2)}</div>
        </div>
        <div className={`${s.inset} p-2.5`}>
          <div className="opacity-70">% Ionised</div>
          <div className="text-base font-extrabold text-emerald-400">
            {pHStats.percentIonised.toFixed(2)}%
          </div>
        </div>
        <div className={`${s.inset} p-2.5`}>
          <div className="opacity-70">Amine Class</div>
          <div className="text-sm font-bold text-slate-200 mt-0.5">{current.degree}</div>
        </div>
      </div>

      <div className={`${s.inset} p-2.5 space-y-1 text-xs`}>
        <div><strong>Aqueous Solvation Balance:</strong> {current.aqueousReason}</div>
        <div className="opacity-75"><strong>Gas Phase Comparison:</strong> {current.gasOrderNote}</div>
      </div>
    </div>
  );
};
