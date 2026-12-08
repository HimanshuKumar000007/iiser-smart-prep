import React, { useMemo, useState } from 'react';
import { Wind, Sparkles, Compass, Scale } from 'lucide-react';
import {
  computeGasExpansionEntropy,
  computePhaseTransitionEntropy,
  computeUniverseEntropy,
  computeMicrostates,
  computeGibbsEnergy,
  computeEquilibriumFromDeltaG0,
  computeReactionGibbsFromQK,
  computeIdealABEquilibriumExtent,
  generateIdealABCurve,
} from '../../../chemThermoEngine';
import { useCh7LabStyles } from './labTheme';

// 7. Second Law Entropy & Universe Spontaneity Lab
export const EntropySecondLawLab: React.FC = () => {
  const s = useCh7LabStyles();
  const [dsSys, setDsSys] = useState<number>(-100);
  const [dhSys, setDhSys] = useState<number>(-45);
  const [tempK, setTempK] = useState<number>(300);

  const univ = useMemo(() => computeUniverseEntropy(dsSys, dhSys, tempK), [dsSys, dhSys, tempK]);
  const dsExp = useMemo(() => computeGasExpansionEntropy(1, 2, 10), []);
  const dsVap = useMemo(() => computePhaseTransitionEntropy(40.66, 373.15), []);

  return (
    <div className={s.shell}>
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2">
          <Wind className="w-4 h-4 text-cyan-500" />
          <h4 className="font-bold text-sm sm:text-base">
            Second Law Spontaneity: ΔS_univ = ΔS_sys + ΔS_surr &amp; Process Entropy
          </h4>
        </div>
        <span
          className={`font-mono text-xs px-2.5 py-0.5 rounded-full font-bold ${
            univ.isSpontaneous ? 'bg-emerald-500/15 text-emerald-500' : 'bg-rose-500/15 text-rose-500'
          }`}
        >
          ΔS_univ = {univ.deltaS_univ_J_K.toFixed(1)} J/K ({univ.isSpontaneous ? 'Spontaneous' : 'Non-spontaneous'})
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs font-mono">
        <label className={`${s.inset} p-2 flex flex-col gap-1`}>
          <span>ΔS_sys (J/K): <strong>{dsSys}</strong></span>
          <input type="range" min="-250" max="250" step="10" value={dsSys} onChange={(e) => setDsSys(Number(e.target.value))} className="accent-cyan-500" />
        </label>
        <label className={`${s.inset} p-2 flex flex-col gap-1`}>
          <span>ΔH_sys (kJ): <strong>{dhSys}</strong></span>
          <input type="range" min="-150" max="150" step="5" value={dhSys} onChange={(e) => setDhSys(Number(e.target.value))} className="accent-amber-500" />
        </label>
        <label className={`${s.inset} p-2 flex flex-col gap-1`}>
          <span>T_surr (K): <strong>{tempK} K</strong></span>
          <input type="range" min="150" max="700" step="25" value={tempK} onChange={(e) => setTempK(Number(e.target.value))} className="accent-emerald-500" />
        </label>
      </div>

      <div className={`${s.inset} p-2.5 grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs font-mono`}>
        <div>ΔS_surr = −ΔH/T = <strong>{univ.deltaS_surr_J_K.toFixed(1)} J/K</strong></div>
        <div>1 mol Gas (2→10 L): <strong>+{dsExp.toFixed(2)} J/mol·K</strong></div>
        <div>Steam H₂O(l→g, 373K): <strong>+{dsVap.toFixed(1)} J/mol·K</strong> (H-bonded &gt; 85!)</div>
      </div>
    </div>
  );
};

// 8. Boltzmann Microstates & Third Law Residual Entropy Lab
export const MicrostateBoltzmannLab: React.FC = () => {
  const s = useCh7LabStyles();
  const [nLeft, setNLeft] = useState<number>(6);
  const total = 12;
  const micro = useMemo(() => computeMicrostates(nLeft, total - nLeft), [nLeft]);

  return (
    <div className={s.shell}>
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-violet-500" />
          <h4 className="font-bold text-sm sm:text-base">
            Boltzmann Microstates S = k_B ln Ω &amp; Third Law Residual Entropy
          </h4>
        </div>
        <span className="font-mono text-xs px-2.5 py-0.5 rounded-full bg-violet-500/15 text-violet-500 font-bold">
          Ω = {micro.omega.toString()} · ln Ω = {micro.lnOmega.toFixed(2)}
        </span>
      </div>

      <div className={`${s.inset} p-3 space-y-2 text-xs font-mono`}>
        <label className="flex flex-col gap-1">
          <span>Partition {total} Gas Molecules Between Flask A &amp; B: <strong>{nLeft} in A / {total - nLeft} in B</strong></span>
          <input type="range" min="0" max={total} step="1" value={nLeft} onChange={(e) => setNLeft(Number(e.target.value))} className="accent-violet-500" />
        </label>
        <div className="opacity-85">
          Equipartition (6 vs 6) maximizes microstates (Ω = 924); molar equivalent entropy = <strong>{micro.molarEntropyEquiv_J_molK.toFixed(2)} J/mol·K</strong>.
        </div>
        <div className="text-amber-500 font-semibold">
          Third Law Residual S₀: C≡O / O≡C crystal (2 orientations) → R ln 2 = 5.76 J/mol·K; Ice → R ln(3/2) = 3.37 J/mol·K.
        </div>
      </div>
    </div>
  );
};

// 9. Gibbs Energy Four-Quadrant Regime & Crossover Temperature T* Studio
export const Gibbs4QuadrantStudio: React.FC = () => {
  const s = useCh7LabStyles();
  const [dH, setDH] = useState<number>(+60);
  const [dS, setDS] = useState<number>(+150);
  const [tempK, setTempK] = useState<number>(500);

  const g = useMemo(() => computeGibbsEnergy(dH, dS, tempK), [dH, dS, tempK]);

  return (
    <div className={s.shell}>
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2">
          <Compass className="w-4 h-4 text-amber-500" />
          <h4 className="font-bold text-sm sm:text-base">
            Gibbs Free Energy ΔG = ΔH − TΔS &amp; Crossover Threshold T* Simulator
          </h4>
        </div>
        <span
          className={`font-mono text-xs px-2.5 py-0.5 rounded-full font-bold ${
            g.feasibility === 'spontaneous'
              ? 'bg-emerald-500/15 text-emerald-500'
              : g.feasibility === 'equilibrium'
                ? 'bg-cyan-500/15 text-cyan-500'
                : 'bg-rose-500/15 text-rose-500'
          }`}
        >
          ΔG = {g.deltaG_kJ_mol.toFixed(1)} kJ/mol ({g.feasibility})
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs font-mono">
        <label className={`${s.inset} p-2 flex flex-col gap-1`}>
          <span>ΔH (kJ/mol): <strong>{dH > 0 ? `+${dH}` : dH}</strong></span>
          <input type="range" min="-150" max="150" step="10" value={dH} onChange={(e) => setDH(Number(e.target.value))} className="accent-rose-500" />
        </label>
        <label className={`${s.inset} p-2 flex flex-col gap-1`}>
          <span>ΔS (J/mol·K): <strong>{dS > 0 ? `+${dS}` : dS}</strong></span>
          <input type="range" min="-250" max="250" step="10" value={dS} onChange={(e) => setDS(Number(e.target.value))} className="accent-cyan-500" />
        </label>
        <label className={`${s.inset} p-2 flex flex-col gap-1`}>
          <span>Temperature T: <strong>{tempK} K</strong></span>
          <input type="range" min="100" max="1200" step="25" value={tempK} onChange={(e) => setTempK(Number(e.target.value))} className="accent-amber-500" />
        </label>
      </div>

      <div className={`${s.inset} p-2.5 flex flex-wrap justify-between gap-2 text-xs font-mono`}>
        <span>Regime: <strong className="text-amber-500">{g.regime.replace(/_/g, ' ')}</strong></span>
        <span>−TΔS term: <strong>{(-g.T_deltaS_kJ_mol).toFixed(1)} kJ/mol</strong></span>
        <span>
          T* = ΔH/ΔS: <strong>{g.thresholdIsPhysical && g.T_threshold_K !== null ? `${g.T_threshold_K.toFixed(1)} K` : 'None (fixed sign)'}</strong>
        </span>
      </div>
    </div>
  );
};

// 10. Van 't Hoff Q vs K & Equilibrium Free-Energy Minimum Lab
export const EquilibriumFreeEnergyLab: React.FC = () => {
  const s = useCh7LabStyles();
  const [dG0, setDG0] = useState<number>(-5.71);
  const [tempK, setTempK] = useState<number>(298.15);
  const [qVal, setQVal] = useState<number>(2);

  const eq = useMemo(() => computeEquilibriumFromDeltaG0(dG0, tempK), [dG0, tempK]);
  const dir = useMemo(() => computeReactionGibbsFromQK(dG0, qVal, tempK), [dG0, qVal, tempK]);
  const xEq = useMemo(() => computeIdealABEquilibriumExtent(dG0, tempK), [dG0, tempK]);
  const curve = useMemo(() => generateIdealABCurve(1, dG0, tempK, 30), [dG0, tempK]);

  const mapX = (x: number) => 20 + x * 280;
  const gVals = curve.map((c) => c.G_rel_kJ);
  const gMin = Math.min(...gVals, -1);
  const gMax = Math.max(...gVals, 1);
  const mapY = (g: number) => 85 - ((g - gMin) / Math.max(0.5, gMax - gMin)) * 68;
  const pts = curve.map((pt) => `${mapX(pt.x).toFixed(1)},${mapY(pt.G_rel_kJ).toFixed(1)}`).join(' ');

  return (
    <div className={s.shell}>
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2">
          <Scale className="w-4 h-4 text-emerald-500" />
          <h4 className="font-bold text-sm sm:text-base">
            Equilibrium Solver: ΔG° = −RT ln K &amp; ΔG = ΔG° + RT ln Q
          </h4>
        </div>
        <span className="font-mono text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-500 font-bold">
          K = {eq.scientificK} (log₁₀ K = {eq.log10K.toFixed(2)})
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs font-mono">
        <label className={`${s.inset} p-2 flex flex-col gap-1`}>
          <span>Δ_rG° (kJ/mol): <strong>{dG0.toFixed(2)}</strong></span>
          <input type="range" min="-25" max="25" step="0.5" value={dG0} onChange={(e) => setDG0(Number(e.target.value))} className="accent-emerald-500" />
        </label>
        <label className={`${s.inset} p-2 flex flex-col gap-1`}>
          <span>Temperature (K): <strong>{tempK}</strong></span>
          <input type="range" min="200" max="600" step="10" value={tempK} onChange={(e) => setTempK(Number(e.target.value))} className="accent-cyan-500" />
        </label>
        <label className={`${s.inset} p-2 flex flex-col gap-1`}>
          <span>Reaction Quotient Q: <strong>{qVal}</strong></span>
          <input type="range" min="0.1" max="50" step="0.5" value={qVal} onChange={(e) => setQVal(Number(e.target.value))} className="accent-amber-500" />
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
        <div className={`${s.inset} sm:col-span-5 p-2`}>
          <svg viewBox="0 0 320 96" className="w-full h-auto block">
            <rect x="0" y="0" width="320" height="96" rx="8" fill={s.svgBg} />
            <polyline points={pts} fill="none" stroke="#22d3ee" strokeWidth="2.4" />
            <circle cx={mapX(xEq)} cy={mapY(curve.reduce((m, c) => (c.G_rel_kJ < m.G_rel_kJ ? c : m)).G_rel_kJ)} r="4" fill="#34d399" />
          </svg>
        </div>
        <div className={`${s.inset} sm:col-span-7 p-3 text-xs font-mono space-y-1.5`}>
          <div>Equilibrium Extent x_B(eq): <strong className="text-cyan-500">{(xEq * 100).toFixed(1)}% B</strong></div>
          <div>Instantaneous Δ_rG(Q={qVal}): <strong className={dir.direction === 'forward' ? 'text-emerald-500' : 'text-rose-500'}>{dir.deltaG_kJ_mol.toFixed(2)} kJ/mol</strong></div>
          <div>Drive Direction: <strong className="uppercase">{dir.direction}</strong> ({qVal < (eq.K ?? Infinity) ? 'Q < K → toward products' : 'Q > K → toward reactants'})</div>
        </div>
      </div>
    </div>
  );
};
