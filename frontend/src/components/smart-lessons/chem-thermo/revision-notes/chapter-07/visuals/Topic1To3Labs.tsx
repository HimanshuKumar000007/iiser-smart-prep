import React, { useMemo, useState } from 'react';
import { Gauge, Flame, Boxes } from 'lucide-react';
import {
  THERMO_PROPERTY_BENCHMARKS,
  computeConstantPWork,
  computeReversibleIsothermalIdealGas,
  computeReversibleAdiabaticIdealGas,
  computeFirstLaw,
  computeEnthalpyFromInternalEnergy,
  computeBombCalorimetry,
  computeCoffeeCupCalorimetry,
  getIdealGasHeatCapacities,
  GasAtomicity,
} from '../../../chemThermoEngine';
import { useCh7LabStyles } from './labTheme';

// 1. Thermodynamic Terms, Intensive/Extensive & Boundary Classifier Lab
export const ThermoPropertyClassifierLab: React.FC = () => {
  const s = useCh7LabStyles();
  const [scaleHalved, setScaleHalved] = useState<boolean>(false);
  const [selectedIdx, setSelectedIdx] = useState<number>(2);
  const item = THERMO_PROPERTY_BENCHMARKS[selectedIdx] ?? THERMO_PROPERTY_BENCHMARKS[0];

  const baseN = scaleHalved ? 1.0 : 2.0;
  const baseV = scaleHalved ? 12.2 : 24.4;
  const baseU = scaleHalved ? 3.71 : 7.42;

  return (
    <div className={s.shell}>
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2">
          <Boxes className="w-4 h-4 text-cyan-500" />
          <h4 className="font-bold text-sm sm:text-base">
            Partition Test: Intensive vs Extensive Properties &amp; State vs Path Functions
          </h4>
        </div>
        <button
          type="button"
          onClick={() => setScaleHalved((p) => !p)}
          className={`px-3 py-1 rounded-lg text-xs font-bold ${
            scaleHalved ? 'bg-amber-500 text-slate-950' : 'bg-cyan-500 text-slate-950'
          }`}
        >
          {scaleHalved ? 'Partition: Half Sample (1 mol)' : 'Full Chamber (2 mol)'}
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono">
        <div className={`${s.inset} p-2`}>T (Intensive): <strong>298 K</strong></div>
        <div className={`${s.inset} p-2`}>P (Intensive): <strong>1.00 atm</strong></div>
        <div className={`${s.inset} p-2`}>V (Extensive): <strong>{baseV.toFixed(1)} L</strong></div>
        <div className={`${s.inset} p-2`}>U (Extensive): <strong>{baseU.toFixed(2)} kJ</strong> ({baseN} mol)</div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {THERMO_PROPERTY_BENCHMARKS.map((b, i) => (
          <button
            key={b.property}
            type="button"
            onClick={() => setSelectedIdx(i)}
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${
              i === selectedIdx ? 'bg-cyan-500 text-slate-950 font-bold' : s.btnNeutral
            }`}
          >
            {b.property.split('(')[0].trim()}
          </button>
        ))}
      </div>

      <div className={`${s.inset} p-3 text-xs space-y-1`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-bold text-sm text-amber-500">{item.property}</span>
          <span className="font-mono px-2 py-0.5 rounded bg-cyan-500/15 text-cyan-500 font-bold">
            {item.kind} · {item.stateOrPath}
          </span>
        </div>
        <p className="opacity-85">{item.note}</p>
      </div>
    </div>
  );
};

// 2. First Law & PV Work Simulator (Isothermal Rev, Irrev & Adiabatic)
export const PvWorkIupacLab: React.FC = () => {
  const s = useCh7LabStyles();
  const [nMol, setNMol] = useState<number>(1);
  const [tempK, setTempK] = useState<number>(300);
  const [v1, setV1] = useState<number>(2);
  const [v2, setV2] = useState<number>(8);
  const [atomicity, setAtomicity] = useState<GasAtomicity>('monatomic');

  const revIso = useMemo(() => computeReversibleIsothermalIdealGas(nMol, tempK, v1, v2), [nMol, tempK, v1, v2]);
  const irrev = useMemo(() => computeConstantPWork((nMol * 0.082057 * tempK) / v2, v1, v2), [nMol, tempK, v1, v2]);
  const adiab = useMemo(() => computeReversibleAdiabaticIdealGas(nMol, tempK, v1, v2, atomicity), [nMol, tempK, v1, v2, atomicity]);
  const firstDemo = useMemo(() => computeFirstLaw(revIso.q_J, revIso.w_J), [revIso]);

  return (
    <div className={s.shell}>
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2">
          <Gauge className="w-4 h-4 text-emerald-500" />
          <h4 className="font-bold text-sm sm:text-base">
            IUPAC First Law &amp; PV Work Calculator (Rev Isothermal vs Single-Step Irrev vs Adiabatic)
          </h4>
        </div>
        <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-500 font-bold">
          ΔU = q + w (Isothermal: ΔU = {firstDemo.deltaU_J.toFixed(1)} J)
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono">
        <label className={`${s.inset} p-2 flex flex-col gap-1`}>
          <span>Moles n: <strong>{nMol}</strong></span>
          <input type="range" min="1" max="4" step="0.5" value={nMol} onChange={(e) => setNMol(Number(e.target.value))} className="accent-cyan-500" />
        </label>
        <label className={`${s.inset} p-2 flex flex-col gap-1`}>
          <span>T₁ (K): <strong>{tempK}</strong></span>
          <input type="range" min="200" max="600" step="20" value={tempK} onChange={(e) => setTempK(Number(e.target.value))} className="accent-cyan-500" />
        </label>
        <label className={`${s.inset} p-2 flex flex-col gap-1`}>
          <span>V₁ → V₂ (L): <strong>{v1} → {v2}</strong></span>
          <input type="range" min="3" max="15" step="1" value={v2} onChange={(e) => setV2(Number(e.target.value))} className="accent-emerald-500" />
        </label>
        <label className={`${s.inset} p-2 flex flex-col gap-1`}>
          <span>Gas Atomicity</span>
          <select value={atomicity} onChange={(e) => setAtomicity(e.target.value as GasAtomicity)} className="bg-transparent font-bold focus:outline-none">
            <option value="monatomic">Monatomic (γ = 1.67)</option>
            <option value="diatomic">Diatomic (γ = 1.40)</option>
            <option value="nonlinear_poly">Non-linear (γ = 1.33)</option>
          </select>
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs font-mono">
        <div className={`${s.inset} p-2.5 space-y-0.5`}>
          <div className="font-bold text-emerald-500">1. Reversible Isothermal</div>
          <div>w_rev = <strong>{revIso.w_kJ.toFixed(2)} kJ</strong></div>
          <div>q_rev = <strong>+{revIso.q_kJ.toFixed(2)} kJ</strong> (ΔU = 0)</div>
        </div>
        <div className={`${s.inset} p-2.5 space-y-0.5`}>
          <div className="font-bold text-amber-500">2. Single-Step Irrev (against P₂)</div>
          <div>w_irrev = <strong>{irrev.w_kJ.toFixed(2)} kJ</strong></div>
          <div>|w_rev| − |w_irrev| = {(Math.abs(revIso.w_kJ) - Math.abs(irrev.w_kJ)).toFixed(2)} kJ larger</div>
        </div>
        <div className={`${s.inset} p-2.5 space-y-0.5`}>
          <div className="font-bold text-rose-500">3. Reversible Adiabatic (q = 0)</div>
          <div>w_adiab = ΔU = <strong>{(adiab.w_J / 1000).toFixed(2)} kJ</strong></div>
          <div>Final T₂ cools to <strong>{adiab.T2_K.toFixed(1)} K</strong></div>
        </div>
      </div>
    </div>
  );
};

// 3. Bomb vs Coffee-Cup Calorimeter + ΔH = ΔU + Δn_g RT Converter
export const DeltaHUCalorimeterLab: React.FC = () => {
  const s = useCh7LabStyles();
  const [mode, setMode] = useState<'bomb' | 'cup' | 'mayer'>('bomb');
  const [cCal, setCCal] = useState<number>(10.5);
  const [dT, setDT] = useState<number>(2.4);
  const [dng, setDng] = useState<number>(-2);
  const [atomicity, setAtomicity] = useState<GasAtomicity>('diatomic');

  const bomb = useMemo(() => computeBombCalorimetry({ C_cal_kJ_K: cCal, deltaT_K: dT, n_extent_mol: 0.05, deltaNGas: dng, T_K: 298.15 }), [cCal, dT, dng]);
  const cup = useMemo(() => computeCoffeeCupCalorimetry({ m_solution_g: 200, c_solution_J_gK: 4.184, deltaT_K: dT * 2.5, n_extent_mol: 0.1 }), [dT]);
  const duToDh = useMemo(() => computeEnthalpyFromInternalEnergy(bomb.deltaU_kJ_mol ?? -500, dng, 298.15), [bomb, dng]);
  const gasCaps = useMemo(() => getIdealGasHeatCapacities(atomicity), [atomicity]);

  return (
    <div className={s.shell}>
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2">
          <Flame className="w-4 h-4 text-rose-500" />
          <h4 className="font-bold text-sm sm:text-base">
            Calorimetry (Bomb q_V &amp; Cup q_P) &amp; ΔH = ΔU + Δn_g RT Converter
          </h4>
        </div>
        <div className="flex gap-1.5">
          {[
            { id: 'bomb', label: 'Bomb (ΔU → ΔH)' },
            { id: 'cup', label: 'Coffee-Cup (ΔH)' },
            { id: 'mayer', label: 'Cp − Cv = R' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setMode(t.id as typeof mode)}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${
                mode === t.id ? 'bg-rose-500 text-white font-bold' : s.btnNeutral
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {mode === 'bomb' && (
        <div className={`${s.inset} p-3 space-y-2.5 text-xs font-mono`}>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <label className="flex flex-col gap-1">
              <span>C_cal (kJ/K): <strong>{cCal.toFixed(1)}</strong></span>
              <input type="range" min="4" max="20" step="0.5" value={cCal} onChange={(e) => setCCal(Number(e.target.value))} className="accent-rose-500" />
            </label>
            <label className="flex flex-col gap-1">
              <span>ΔT (K): <strong>{dT.toFixed(1)}</strong></span>
              <input type="range" min="0.5" max="6" step="0.1" value={dT} onChange={(e) => setDT(Number(e.target.value))} className="accent-rose-500" />
            </label>
            <label className="flex flex-col gap-1">
              <span>Δn_g (moles gas): <strong>{dng}</strong></span>
              <input type="range" min="-4" max="4" step="1" value={dng} onChange={(e) => setDng(Number(e.target.value))} className="accent-cyan-500" />
            </label>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
            <div className="p-2 rounded border border-current/10">q_V = <strong>{bomb.q_rxn_kJ.toFixed(2)} kJ</strong> (for 0.05 mol)</div>
            <div className="p-2 rounded border border-current/10 text-rose-500">ΔU = <strong>{bomb.deltaU_kJ_mol?.toFixed(1)} kJ/mol</strong></div>
            <div className="p-2 rounded border border-current/10 text-cyan-500">ΔH = ΔU + Δn_g RT = <strong>{duToDh.deltaH_kJ.toFixed(1)} kJ/mol</strong></div>
          </div>
        </div>
      )}

      {mode === 'cup' && (
        <div className={`${s.inset} p-3 space-y-2 text-xs font-mono`}>
          <div>Mixing 200 g aq (c = 4.184 J g⁻¹ K⁻¹, 0.1 mol limit): ΔT = <strong>{(dT * 2.5).toFixed(2)} K</strong></div>
          <div className="text-emerald-500 font-bold text-sm">
            q_sol = +{cup.q_sol_J.toFixed(0)} J  ⇒  q_rxn = q_P = {cup.q_rxn_kJ.toFixed(2)} kJ  ⇒  ΔH = {cup.deltaH_kJ_mol?.toFixed(1)} kJ/mol
          </div>
        </div>
      )}

      {mode === 'mayer' && (
        <div className={`${s.inset} p-3 space-y-2 text-xs font-mono`}>
          <div className="flex flex-wrap gap-1.5">
            {(['monatomic', 'diatomic', 'linear_poly', 'nonlinear_poly'] as GasAtomicity[]).map((g) => (
              <button key={g} type="button" onClick={() => setAtomicity(g)} className={`px-2 py-1 rounded ${atomicity === g ? 'bg-cyan-500 text-slate-950 font-bold' : s.btnNeutral}`}>
                {g}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <div className="p-2 rounded border border-current/10">f (DOF): <strong>{gasCaps.dof}</strong></div>
            <div className="p-2 rounded border border-current/10">C_v,m: <strong>{gasCaps.Cv_m_J_molK.toFixed(2)} J/mol·K</strong></div>
            <div className="p-2 rounded border border-current/10">C_p,m: <strong>{gasCaps.Cp_m_J_molK.toFixed(2)} J/mol·K</strong></div>
            <div className="p-2 rounded border border-current/10 text-amber-500">γ = C_p/C_v = <strong>{gasCaps.gamma.toFixed(2)}</strong></div>
          </div>
        </div>
      )}
    </div>
  );
};
