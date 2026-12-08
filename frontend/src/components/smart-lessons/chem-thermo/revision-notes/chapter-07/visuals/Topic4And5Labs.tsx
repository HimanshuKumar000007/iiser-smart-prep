import React, { useMemo, useState } from 'react';
import { Thermometer, Layers, FlaskConical } from 'lucide-react';
import {
  computeKirchhoffEnthalpy,
  combineHessSteps,
  ThermochemicalStep,
  computeReactionEnthalpyFromFormation,
  computeReactionEnthalpyFromBonds,
  computeEnthalpyOfSolution,
  NEUTRALIZATION_ENTHALPY_BENCHMARKS,
} from '../../../chemThermoEngine';
import { useCh7LabStyles } from './labTheme';

// 4. Kirchhoff Reaction Enthalpy & Thermochemical Scaling Lab
export const KirchhoffTempLab: React.FC = () => {
  const s = useCh7LabStyles();
  const [dhT1, setDhT1] = useState<number>(-92.2);
  const [dCp, setDCp] = useState<number>(-42);
  const [t2, setT2] = useState<number>(498);
  const [scale, setScale] = useState<number>(1);

  const kirch = useMemo(() => computeKirchhoffEnthalpy(dhT1, dCp, 298, t2), [dhT1, dCp, t2]);

  return (
    <div className={s.shell}>
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2">
          <Thermometer className="w-4 h-4 text-amber-500" />
          <h4 className="font-bold text-sm sm:text-base">
            Kirchhoff Equation ΔH(T₂) &amp; Thermochemical Equation Scaling Studio
          </h4>
        </div>
        <span className="font-mono text-xs px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-500 font-bold">
          ΔH({t2} K) = {(kirch.deltaH_T2_kJ_mol * scale).toFixed(2)} kJ
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs font-mono">
        <label className={`${s.inset} p-2 flex flex-col gap-1`}>
          <span>Δ_rH(298 K) (kJ/mol): <strong>{dhT1}</strong></span>
          <input type="range" min="-200" max="200" step="5" value={dhT1} onChange={(e) => setDhT1(Number(e.target.value))} className="accent-amber-500" />
        </label>
        <label className={`${s.inset} p-2 flex flex-col gap-1`}>
          <span>Δ_rC_P (J/mol·K): <strong>{dCp}</strong></span>
          <input type="range" min="-80" max="80" step="2" value={dCp} onChange={(e) => setDCp(Number(e.target.value))} className="accent-cyan-500" />
        </label>
        <label className={`${s.inset} p-2 flex flex-col gap-1`}>
          <span>Target T₂ (K): <strong>{t2} K</strong></span>
          <input type="range" min="200" max="900" step="25" value={t2} onChange={(e) => setT2(Number(e.target.value))} className="accent-rose-500" />
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="font-semibold opacity-75">Equation Multiplier (Flip reverses sign!):</span>
        {[-1, 0.5, 1, 2].map((m) => (
          <button key={m} type="button" onClick={() => setScale(m)} className={`px-2.5 py-1 rounded-lg font-mono font-bold ${scale === m ? 'bg-cyan-500 text-slate-950' : s.btnNeutral}`}>
            ×{m}
          </button>
        ))}
        <span className="ml-auto font-mono font-bold text-emerald-500">
          ΔC_P·ΔT shift = {kirch.deltaH_shift_kJ_mol.toFixed(2)} kJ/mol
        </span>
      </div>
    </div>
  );
};

// 5. Hess's Law Step Multiplier & Equation Canceller Lab
const HESS_PRESET_STEPS: ThermochemicalStep[] = [
  {
    id: 'step1',
    label: 'C(s) + O₂(g) → CO₂(g)  [ΔH₁ = −393.5 kJ]',
    reactants: [{ formula: 'C', state: 's', coeff: 1 }, { formula: 'O₂', state: 'g', coeff: 1 }],
    products: [{ formula: 'CO₂', state: 'g', coeff: 1 }],
    deltaH_kJ: -393.5,
  },
  {
    id: 'step2',
    label: 'CO(g) + ½ O₂(g) → CO₂(g)  [ΔH₂ = −283.0 kJ]',
    reactants: [{ formula: 'CO', state: 'g', coeff: 1 }, { formula: 'O₂', state: 'g', coeff: { num: 1, den: 2 } }],
    products: [{ formula: 'CO₂', state: 'g', coeff: 1 }],
    deltaH_kJ: -283.0,
  },
];

export const HessCycleCombinerLab: React.FC = () => {
  const s = useCh7LabStyles();
  const [m1, setM1] = useState<number>(1);
  const [m2, setM2] = useState<number>(-1);

  const combined = useMemo(() => combineHessSteps(HESS_PRESET_STEPS, [m1, m2]), [m1, m2]);

  return (
    <div className={s.shell}>
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-emerald-500" />
          <h4 className="font-bold text-sm sm:text-base">
            Hess’s Law State-Preserving Equation Combiner
          </h4>
        </div>
        <span className="font-mono text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-500 font-bold">
          ΔH_net = {combined.totalDeltaH_kJ.toFixed(1)} kJ
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
        <div className={`${s.inset} p-2.5 flex items-center justify-between gap-2`}>
          <span>Step 1 ({HESS_PRESET_STEPS[0].label.split('[')[0].trim()})</span>
          <select value={m1} onChange={(e) => setM1(Number(e.target.value))} className="bg-transparent font-bold text-cyan-500 focus:outline-none">
            <option value={1}>× +1</option>
            <option value={2}>× +2</option>
            <option value={-1}>× −1 (Flip)</option>
          </select>
        </div>
        <div className={`${s.inset} p-2.5 flex items-center justify-between gap-2`}>
          <span>Step 2 ({HESS_PRESET_STEPS[1].label.split('[')[0].trim()})</span>
          <select value={m2} onChange={(e) => setM2(Number(e.target.value))} className="bg-transparent font-bold text-amber-500 focus:outline-none">
            <option value={-1}>× −1 (Flip)</option>
            <option value={1}>× +1</option>
            <option value={-2}>× −2</option>
          </select>
        </div>
      </div>

      <div className={`${s.inset} p-3 text-xs space-y-1.5 font-mono`}>
        <div className="font-bold text-sm text-cyan-500">Net Reaction: {combined.netEquationText}</div>
        <div className="opacity-80">
          Cancelled Intermediates: {combined.cancelledTerms.map((c) => c.key).join(', ') || 'None'} · Net ΔH = {combined.totalDeltaH_kJ.toFixed(1)} kJ
        </div>
      </div>
    </div>
  );
};

// 6. Reaction Types Lab: Formation vs Bond Energies vs Solution Cycle vs Neutralization
export const BondBornhaberNeutLab: React.FC = () => {
  const s = useCh7LabStyles();
  const [tab, setTab] = useState<'formation' | 'bond' | 'solution' | 'neut'>('neut');
  const [uLat, setULat] = useState<number>(788);
  const [dHyd, setDHyd] = useState<number>(-784);

  const ch4Form = useMemo(
    () =>
      computeReactionEnthalpyFromFormation(
        [{ formula: 'CH₄', coeff: 1, deltaHf_kJ_mol: -74.8 }, { formula: 'O₂', coeff: 2, deltaHf_kJ_mol: 0 }],
        [{ formula: 'CO₂', coeff: 1, deltaHf_kJ_mol: -393.5 }, { formula: 'H₂O(l)', coeff: 2, deltaHf_kJ_mol: -285.8 }]
      ),
    []
  );
  const hclBond = useMemo(
    () =>
      computeReactionEnthalpyFromBonds(
        [{ bond: 'H–H', count: 1, be_kJ_mol: 436 }, { bond: 'Cl–Cl', count: 1, be_kJ_mol: 243 }],
        [{ bond: 'H–Cl', count: 2, be_kJ_mol: 432 }]
      ),
    []
  );
  const sol = useMemo(() => computeEnthalpyOfSolution(uLat, dHyd), [uLat, dHyd]);

  return (
    <div className={s.shell}>
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2">
          <FlaskConical className="w-4 h-4 text-violet-500" />
          <h4 className="font-bold text-sm sm:text-base">
            Formation, Bond Energies, Lattice/Solution &amp; Neutralization Benchmarks
          </h4>
        </div>
        <div className="flex flex-wrap gap-1">
          {[
            { id: 'neut', label: 'Neutralization' },
            { id: 'solution', label: 'Solution Cycle' },
            { id: 'formation', label: 'ΔHf° Combustion' },
            { id: 'bond', label: 'Bond Energies' },
          ].map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => setTab(b.id as typeof tab)}
              className={`px-2 py-1 rounded-lg text-[11px] font-semibold ${
                tab === b.id ? 'bg-violet-600 text-white font-bold' : s.btnNeutral
              }`}
            >
              {b.label}
            </button>
          ))}
        </div>
      </div>

      {tab === 'neut' && (
        <div className="space-y-1.5 text-xs">
          {NEUTRALIZATION_ENTHALPY_BENCHMARKS.map((n) => (
            <div key={n.id} className={`${s.inset} p-2 flex flex-col sm:flex-row sm:items-center justify-between gap-1`}>
              <span className="font-bold font-mono">{n.acid} + {n.base}</span>
              <span className="font-mono font-bold text-cyan-500">{n.deltaHNeutKjEq.toFixed(1)} kJ/eq</span>
              <span className="opacity-80 sm:max-w-md">{n.reason}</span>
            </div>
          ))}
        </div>
      )}

      {tab === 'solution' && (
        <div className={`${s.inset} p-3 space-y-2 text-xs font-mono`}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <label className="flex flex-col gap-1">
              <span>Lattice Enthalpy Δ_lat H° (&gt;0): <strong>+{uLat} kJ/mol</strong></span>
              <input type="range" min="500" max="1100" step="10" value={uLat} onChange={(e) => setULat(Number(e.target.value))} className="accent-rose-500" />
            </label>
            <label className="flex flex-col gap-1">
              <span>Hydration Enthalpy Δ_hyd H° (&lt;0): <strong>{dHyd} kJ/mol</strong></span>
              <input type="range" min="-1100" max="-500" step="10" value={dHyd} onChange={(e) => setDHyd(Number(e.target.value))} className="accent-emerald-500" />
            </label>
          </div>
          <div className="font-bold text-sm text-cyan-500">
            Δ_sol H° = {sol.deltaH_sol_kJ_mol > 0 ? '+' : ''}{sol.deltaH_sol_kJ_mol} kJ/mol ({sol.thermalBehavior})
          </div>
        </div>
      )}

      {tab === 'formation' && (
        <div className={`${s.inset} p-3 text-xs font-mono space-y-1`}>
          <div className="font-bold text-emerald-500">CH₄(g) + 2 O₂(g) → CO₂(g) + 2 H₂O(l)</div>
          <div>Σ Δ_fH°(prod) = {ch4Form.sumProducts.toFixed(1)} kJ | Σ Δ_fH°(react) = {ch4Form.sumReactants.toFixed(1)} kJ (O₂ = 0!)</div>
          <div className="font-bold text-sm text-amber-500">Δ_cH° = Prod − React = {ch4Form.deltaHr_kJ_mol.toFixed(1)} kJ/mol</div>
        </div>
      )}

      {tab === 'bond' && (
        <div className={`${s.inset} p-3 text-xs font-mono space-y-1`}>
          <div className="font-bold text-cyan-500">H₂(g) + Cl₂(g) → 2 HCl(g)</div>
          <div>Bonds Broken: H–H (436) + Cl–Cl (243) = {hclBond.energyBroken} kJ | Bonds Formed: 2×(H–Cl) = {hclBond.energyFormed} kJ</div>
          <div className="font-bold text-sm text-amber-500">Δ_rH° = Broken − Formed = {hclBond.deltaHr_kJ_mol} kJ/mol</div>
        </div>
      )}
    </div>
  );
};
