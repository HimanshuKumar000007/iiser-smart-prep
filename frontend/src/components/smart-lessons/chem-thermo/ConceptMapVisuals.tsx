'use client';

import React, { useState, useMemo } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import {
  THERMO_CONSTANTS,
  computeConstantPWork,
  computeReversibleIsothermalIdealGas,
  computeFirstLaw,
  computeBombCalorimetry,
  computeCoffeeCupCalorimetry,
  computeEnthalpyFromInternalEnergy,
  computeReactionEnthalpyFromFormation,
  computeKirchhoffEnthalpy,
  computeReactionEnthalpyFromBonds,
  computeEnthalpyOfSolution,
  computeUniverseEntropy,
  computeGibbsEnergy,
  computeEquilibriumFromDeltaG0,
  computeReactionGibbsFromQK,
  NEUTRALIZATION_ENTHALPY_BENCHMARKS,
  THERMO_PROPERTY_BENCHMARKS,
} from './chemThermoEngine';
import {
  Flame,
  Gauge,
  FlaskConical,
  Scale,
  Sparkles,
  AlertTriangle,
} from 'lucide-react';

// ─── Shared KaTeX helpers ───────────────────────────────────────────────────────
export function InlineMath({ math }: { math: string }) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(math, {
        displayMode: false,
        throwOnError: false,
        strict: false,
      });
    } catch {
      return math;
    }
  }, [math]);

  return <span dangerouslySetInnerHTML={{ __html: html }} />;
}

export function MathExpression({
  latex,
  display = false,
  className = '',
}: {
  latex: string;
  display?: boolean;
  className?: string;
}) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(latex, {
        displayMode: display,
        throwOnError: false,
        strict: false,
      });
    } catch {
      return latex;
    }
  }, [latex, display]);

  return <span className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}

// ─── 1. First Law, PV Work, Calorimetry (ΔU vs ΔH) & Property Classifier ───────
export function FirstLawWorkAndCalorimetryVisualizer() {
  const [subTab, setSubTab] = useState<'work' | 'calorimetry' | 'terms'>('work');
  const [nMol, setNMol] = useState<number>(1);
  const [tempK, setTempK] = useState<number>(298);
  const [viL, setViL] = useState<number>(2);
  const [vfL, setVfL] = useState<number>(10);
  const [qInputJ, setQInputJ] = useState<number>(2500);

  // Calorimetry parameters
  const [calType, setCalType] = useState<'bomb' | 'coffeecup'>('bomb');
  const [cCalKjK, setCCalKjK] = useState<number>(4.5);
  const [deltaTK, setDeltaTK] = useState<number>(2.4);
  const [deltaNGas, setDeltaNGas] = useState<number>(-2);
  const [extentMol, setExtentMol] = useState<number>(0.1);

  const isoRev = useMemo(
    () => computeReversibleIsothermalIdealGas(nMol, tempK, viL, vfL),
    [nMol, tempK, viL, vfL]
  );

  const pFinalAtm = (nMol * THERMO_CONSTANTS.R_L_ATM_MOL_K * tempK) / vfL;
  const irrevWork = useMemo(
    () => computeConstantPWork(pFinalAtm, viL, vfL),
    [pFinalAtm, viL, vfL]
  );

  const firstLawIrrev = useMemo(
    () => computeFirstLaw(qInputJ, irrevWork.w_J),
    [qInputJ, irrevWork.w_J]
  );

  const bombRes = useMemo(
    () =>
      computeBombCalorimetry({
        C_cal_kJ_K: cCalKjK,
        deltaT_K: deltaTK,
        n_extent_mol: extentMol,
        deltaNGas,
        T_K: 298.15,
      }),
    [cCalKjK, deltaTK, extentMol, deltaNGas]
  );

  const cupRes = useMemo(
    () =>
      computeCoffeeCupCalorimetry({
        m_solution_g: 200,
        c_solution_J_gK: 4.184,
        C_cal_J_K: cCalKjK * 100,
        deltaT_K: deltaTK,
        n_extent_mol: extentMol,
      }),
    [cCalKjK, deltaTK, extentMol]
  );

  const hFromU = useMemo(
    () =>
      computeEnthalpyFromInternalEnergy(
        bombRes.deltaU_kJ_mol ?? 0,
        deltaNGas,
        298.15
      ),
    [bombRes.deltaU_kJ_mol, deltaNGas]
  );

  return (
    <div className="rounded-2xl border border-white/10 bg-[#080C1F] p-4 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-cyan-500/15 border border-cyan-500/30 text-cyan-400">
            <Gauge className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              First Law, PV Work Paths &amp; Bomb vs Coffee-Cup Calorimetry Studio
            </h4>
            <p className="text-[11px] text-white/50">
              Compare reversible vs 1-step PV work, convert ΔU ↔ ΔH via Δn_g RT, and classify thermo terms
            </p>
          </div>
        </div>

        <div className="flex flex-wrap bg-white/5 p-1 rounded-xl border border-white/10 self-start">
          <button
            onClick={() => setSubTab('work')}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition cursor-pointer ${
              subTab === 'work' ? 'bg-cyan-500/20 text-cyan-300' : 'text-white/50 hover:text-white'
            }`}
          >
            PV Work &amp; ΔU
          </button>
          <button
            onClick={() => setSubTab('calorimetry')}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition cursor-pointer ${
              subTab === 'calorimetry' ? 'bg-amber-500/20 text-amber-300' : 'text-white/50 hover:text-white'
            }`}
          >
            Calorimetry (ΔU/ΔH)
          </button>
          <button
            onClick={() => setSubTab('terms')}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition cursor-pointer ${
              subTab === 'terms' ? 'bg-emerald-500/20 text-emerald-300' : 'text-white/50 hover:text-white'
            }`}
          >
            Terms &amp; Types
          </button>
        </div>
      </div>

      {subTab === 'work' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <label className="space-y-1">
                <span className="text-[10px] font-mono text-white/50 block">Moles n: {nMol}</span>
                <input
                  type="range"
                  min={1}
                  max={5}
                  step={0.5}
                  value={nMol}
                  onChange={(e) => setNMol(Number(e.target.value))}
                  className="w-full accent-cyan-400"
                />
              </label>
              <label className="space-y-1">
                <span className="text-[10px] font-mono text-white/50 block">Temp T: {tempK} K</span>
                <input
                  type="range"
                  min={200}
                  max={600}
                  step={10}
                  value={tempK}
                  onChange={(e) => setTempK(Number(e.target.value))}
                  className="w-full accent-cyan-400"
                />
              </label>
              <label className="space-y-1">
                <span className="text-[10px] font-mono text-white/50 block">Initial V₁: {viL} L</span>
                <input
                  type="range"
                  min={1}
                  max={8}
                  step={0.5}
                  value={viL}
                  onChange={(e) => setViL(Math.min(vfL - 0.5, Number(e.target.value)))}
                  className="w-full accent-emerald-400"
                />
              </label>
              <label className="space-y-1">
                <span className="text-[10px] font-mono text-white/50 block">Final V₂: {vfL} L</span>
                <input
                  type="range"
                  min={2}
                  max={20}
                  step={0.5}
                  value={vfL}
                  onChange={(e) => setVfL(Math.max(viL + 0.5, Number(e.target.value)))}
                  className="w-full accent-emerald-400"
                />
              </label>
            </div>

            <label className="space-y-1 block pt-1">
              <span className="text-[10px] font-mono text-white/50 block">
                Heat Added to System q (for constant-P path): {qInputJ} J
              </span>
              <input
                type="range"
                min={-4000}
                max={6000}
                step={250}
                value={qInputJ}
                onChange={(e) => setQInputJ(Number(e.target.value))}
                className="w-full accent-amber-400"
              />
            </label>
          </div>

          <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-2.5 font-mono">
            <div className="flex items-center justify-between p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/20">
              <span className="text-[11px] text-white/75">Reversible Isothermal w_rev:</span>
              <span className="font-bold text-cyan-300">{isoRev.w_kJ.toFixed(2)} kJ (ΔU = 0)</span>
            </div>
            <div className="flex items-center justify-between p-2 rounded-lg bg-purple-500/10 border border-purple-500/20">
              <span className="text-[11px] text-white/75">1-Step Irrev w = −P₂ΔV:</span>
              <span className="font-bold text-purple-300">{irrevWork.w_kJ.toFixed(2)} kJ</span>
            </div>
            <div className="flex items-center justify-between p-2 rounded-lg bg-amber-500/10 border border-amber-500/20">
              <span className="text-[11px] text-white/75">First Law ΔU = q + w_irrev:</span>
              <span className="font-bold text-amber-300">
                {firstLawIrrev.deltaU_kJ.toFixed(2)} kJ ({firstLawIrrev.energyDirection})
              </span>
            </div>
            <p className="text-[10px] font-sans text-white/60 leading-relaxed">
              IUPAC Chemistry Convention: work done BY gas on expansion is NEGATIVE (|w_rev| &gt; |w_irrev| for expansion; against vacuum P_ext = 0, w = 0!).
            </p>
          </div>
        </div>
      )}

      {subTab === 'calorimetry' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-3">
            <div className="flex gap-2">
              <button
                onClick={() => setCalType('bomb')}
                className={`flex-1 py-1.5 rounded-lg font-mono text-xs font-bold border cursor-pointer ${
                  calType === 'bomb'
                    ? 'bg-amber-500/20 border-amber-400 text-amber-300'
                    : 'bg-white/5 border-white/10 text-white/60'
                }`}
              >
                Bomb Calorimeter (V = const → ΔU)
              </button>
              <button
                onClick={() => setCalType('coffeecup')}
                className={`flex-1 py-1.5 rounded-lg font-mono text-xs font-bold border cursor-pointer ${
                  calType === 'coffeecup'
                    ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300'
                    : 'bg-white/5 border-white/10 text-white/60'
                }`}
              >
                Coffee-Cup (P = const → ΔH)
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <label className="space-y-1">
                <span className="text-[10px] font-mono text-white/50 block">
                  Temp rise ΔT: +{deltaTK.toFixed(1)} K
                </span>
                <input
                  type="range"
                  min={0.5}
                  max={6}
                  step={0.1}
                  value={deltaTK}
                  onChange={(e) => setDeltaTK(Number(e.target.value))}
                  className="w-full accent-amber-400"
                />
              </label>
              <label className="space-y-1">
                <span className="text-[10px] font-mono text-white/50 block">
                  C_cal: {cCalKjK.toFixed(1)} kJ/K
                </span>
                <input
                  type="range"
                  min={1}
                  max={10}
                  step={0.5}
                  value={cCalKjK}
                  onChange={(e) => setCCalKjK(Number(e.target.value))}
                  className="w-full accent-amber-400"
                />
              </label>
              <label className="space-y-1">
                <span className="text-[10px] font-mono text-white/50 block">
                  Reactant moles n: {extentMol.toFixed(2)} mol
                </span>
                <input
                  type="range"
                  min={0.05}
                  max={0.5}
                  step={0.05}
                  value={extentMol}
                  onChange={(e) => setExtentMol(Number(e.target.value))}
                  className="w-full accent-cyan-400"
                />
              </label>
              <label className="space-y-1">
                <span className="text-[10px] font-mono text-white/50 block">
                  Gas change Δn_g: {deltaNGas > 0 ? `+${deltaNGas}` : deltaNGas}
                </span>
                <input
                  type="range"
                  min={-4}
                  max={4}
                  step={1}
                  value={deltaNGas}
                  onChange={(e) => setDeltaNGas(Number(e.target.value))}
                  className="w-full accent-emerald-400"
                />
              </label>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-2 font-mono">
            {calType === 'bomb' ? (
              <>
                <div className="text-[11px] text-amber-300 font-bold">
                  Bomb Calorimeter (q_v = ΔU) at 298.15 K
                </div>
                <div className="text-sm font-bold text-white">
                  ΔU = {(bombRes.deltaU_kJ_mol ?? 0).toFixed(2)} kJ/mol
                </div>
                <div className="text-[11px] text-cyan-300">
                  Δn_g RT = {hFromU.pvTerm_kJ.toFixed(2)} kJ/mol
                </div>
                <div className="text-sm font-bold text-emerald-300">
                  ΔH = ΔU + Δn_g RT = {hFromU.deltaH_kJ.toFixed(2)} kJ/mol
                </div>
              </>
            ) : (
              <>
                <div className="text-[11px] text-cyan-300 font-bold">
                  Coffee-Cup Solution Calorimeter (200 g aq, q_p = ΔH)
                </div>
                <div className="text-sm font-bold text-white">
                  q_rxn = {cupRes.q_rxn_kJ.toFixed(2)} kJ
                </div>
                <div className="text-sm font-bold text-emerald-300">
                  Δ_r H = {(cupRes.deltaH_kJ_mol ?? 0).toFixed(2)} kJ/mol
                </div>
              </>
            )}
            <p className="text-[10px] font-sans text-white/60 pt-1">
              Remember: exothermic ΔT &gt; 0 warms the water/calorimeter, so q_rxn = −q_cal is NEGATIVE!
            </p>
          </div>
        </div>
      )}

      {subTab === 'terms' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
          {THERMO_PROPERTY_BENCHMARKS.map((item) => (
            <div key={item.property} className="p-3 rounded-xl bg-[#050816] border border-white/10 space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-white">{item.property}</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/15 text-cyan-300 shrink-0">
                  {item.kind}
                </span>
              </div>
              <div className="text-[10px] font-mono text-amber-300">{item.stateOrPath}</div>
              <p className="text-[11px] text-white/65">{item.note}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── 2. Reaction Enthalpy, Hess's Law, Bonds, Neutralization & Solution Cycles ──
export function ReactionAndHessEnthalpyVisualizer() {
  const [mode, setMode] = useState<'formation' | 'bonds' | 'solution' | 'neutralization'>('formation');
  const [t2Kirchhoff, setT2Kirchhoff] = useState<number>(498);
  const [latticeK, setLatticeK] = useState<number>(788);
  const [hydrationK, setHydrationK] = useState<number>(-784);

  // Sample combustion of CH4: CH4(g) + 2 O2(g) -> CO2(g) + 2 H2O(l)
  const formRes = useMemo(
    () =>
      computeReactionEnthalpyFromFormation(
        [
          { formula: 'CH₄(g)', coeff: 1, deltaHf_kJ_mol: -74.8 },
          { formula: 'O₂(g)', coeff: 2, deltaHf_kJ_mol: 0 },
        ],
        [
          { formula: 'CO₂(g)', coeff: 1, deltaHf_kJ_mol: -393.5 },
          { formula: 'H₂O(l)', coeff: 2, deltaHf_kJ_mol: -285.8 },
        ]
      ),
    []
  );

  // Kirchhoff shift with illustrative ΔCp = -45 J/mol·K
  const kirchhoff = useMemo(
    () => computeKirchhoffEnthalpy(formRes.deltaHr_kJ_mol, -45, 298, t2Kirchhoff),
    [formRes.deltaHr_kJ_mol, t2Kirchhoff]
  );

  // H2(g) + Cl2(g) -> 2 HCl(g) via Bond Enthalpies
  const bondRes = useMemo(
    () =>
      computeReactionEnthalpyFromBonds(
        [
          { bond: 'H–H', count: 1, be_kJ_mol: 436 },
          { bond: 'Cl–Cl', count: 1, be_kJ_mol: 243 },
        ],
        [{ bond: 'H–Cl', count: 2, be_kJ_mol: 431 }]
      ),
    []
  );

  const solRes = useMemo(
    () => computeEnthalpyOfSolution(latticeK, hydrationK),
    [latticeK, hydrationK]
  );

  return (
    <div className="rounded-2xl border border-white/10 bg-[#080C1F] p-4 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400">
            <Flame className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Reaction Enthalpy, Kirchhoff Shift, Bond Energies &amp; Solution Cycles
            </h4>
            <p className="text-[11px] text-white/50">
              Compute Δ_r H° from Δ_f H° vs Bond Enthalpies (reversed order!), Lattice/Hydration balance &amp; Neutralization
            </p>
          </div>
        </div>

        <div className="flex flex-wrap bg-white/5 p-1 rounded-xl border border-white/10 self-start">
          {(['formation', 'bonds', 'solution', 'neutralization'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setMode(tab)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold transition cursor-pointer ${
                mode === tab ? 'bg-emerald-500/20 text-emerald-300' : 'text-white/50 hover:text-white'
              }`}
            >
              {tab === 'formation'
                ? 'Δ_f H° & Kirchhoff'
                : tab === 'bonds'
                  ? 'Bond Enthalpy'
                  : tab === 'solution'
                    ? 'Born-Haber & Sol'
                    : 'Neutralization'}
            </button>
          ))}
        </div>
      </div>

      {mode === 'formation' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-2">
            <span className="text-[10px] font-mono text-emerald-300 uppercase font-bold">
              CH₄(g) + 2 O₂(g) → CO₂(g) + 2 H₂O(l) at 298 K
            </span>
            <div className="text-sm font-mono font-bold text-white">
              Δ_c H° = ΣνΔ_f H°(P) − ΣνΔ_f H°(R) = {formRes.deltaHr_kJ_mol.toFixed(1)} kJ/mol
            </div>
            <p className="text-[11px] text-white/65">
              Products sum = {formRes.sumProducts.toFixed(1)} kJ · Reactants sum = {formRes.sumReactants.toFixed(1)} kJ (O₂(g) reference state = 0).
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-2.5">
            <label className="space-y-1 block">
              <span className="text-[10px] font-mono text-white/50 block">
                Kirchhoff Target T₂ (ΔC_p = −45 J/mol·K): {t2Kirchhoff} K
              </span>
              <input
                type="range"
                min={298}
                max={998}
                step={25}
                value={t2Kirchhoff}
                onChange={(e) => setT2Kirchhoff(Number(e.target.value))}
                className="w-full accent-emerald-400"
              />
            </label>
            <div className="text-sm font-mono font-bold text-cyan-300">
              ΔH°({t2Kirchhoff} K) = {kirchhoff.deltaH_T2_kJ_mol.toFixed(2)} kJ/mol (shift {kirchhoff.deltaH_shift_kJ_mol.toFixed(2)} kJ)
            </div>
          </div>
        </div>
      )}

      {mode === 'bonds' && (
        <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-2.5 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono font-bold text-white">
              H₂(g) + Cl₂(g) → 2 HCl(g)  [Gas-phase mean bond enthalpies]
            </span>
            <span className="text-sm font-mono font-bold text-emerald-300">
              Δ_r H° = +679 − 862 = {bondRes.deltaHr_kJ_mol} kJ/mol
            </span>
          </div>
          <p className="text-[11px] text-rose-300 flex items-center gap-1.5">
            <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
            <span>
              Notice sign order reversal: Formation uses ΣProducts − ΣReactants, whereas Bond Enthalpies use ΣBE(Reactants broken) − ΣBE(Products formed)!
            </span>
          </p>
        </div>
      )}

      {mode === 'solution' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-3">
            <label className="space-y-1 block">
              <span className="text-[10px] font-mono text-amber-300 block">
                Lattice Enthalpy Δ_lat H° (+ endothermic): +{latticeK} kJ/mol
              </span>
              <input
                type="range"
                min={600}
                max={950}
                step={4}
                value={latticeK}
                onChange={(e) => setLatticeK(Number(e.target.value))}
                className="w-full accent-amber-400"
              />
            </label>
            <label className="space-y-1 block">
              <span className="text-[10px] font-mono text-cyan-300 block">
                Hydration Enthalpy Δ_hyd H° (− exothermic): {hydrationK} kJ/mol
              </span>
              <input
                type="range"
                min={-950}
                max={-600}
                step={4}
                value={hydrationK}
                onChange={(e) => setHydrationK(Number(e.target.value))}
                className="w-full accent-cyan-400"
              />
            </label>
          </div>

          <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-2 font-mono">
            <span className="text-[10px] text-white/40 uppercase">Hess Solution Cycle Result</span>
            <div className="text-lg font-bold text-white">
              Δ_sol H° = {solRes.deltaH_sol_kJ_mol > 0 ? '+' : ''}
              {solRes.deltaH_sol_kJ_mol} kJ/mol ({solRes.thermalBehavior})
            </div>
            <p className="text-[11px] font-sans text-white/65">
              For NaCl (+788 − 784 = +4 kJ/mol), dissolution is slightly endothermic yet spontaneous at 298 K because TΔS_sol overcomes +4 kJ/mol!
            </p>
          </div>
        </div>
      )}

      {mode === 'neutralization' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
          {NEUTRALIZATION_ENTHALPY_BENCHMARKS.map((n) => (
            <div key={n.id} className="p-3 rounded-xl bg-[#050816] border border-white/10 space-y-1">
              <div className="flex items-center justify-between font-mono">
                <span className="font-bold text-white">{n.acid} + {n.base}</span>
                <span className="text-amber-300 font-bold">{n.deltaHNeutKjEq} kJ/eq</span>
              </div>
              <p className="text-[11px] text-white/65">{n.reason}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── 3. Entropy (ΔS_univ) & Gibbs Four-Regime Temperature Explorer ─────────────
export function EntropyAndGibbsRegimeVisualizer() {
  const [deltaHKj, setDeltaHKj] = useState<number>(+178);
  const [deltaSJK, setDeltaSJK] = useState<number>(+160);
  const [tempK, setTempK] = useState<number>(298);

  const gibbs = useMemo(() => computeGibbsEnergy(deltaHKj, deltaSJK, tempK), [deltaHKj, deltaSJK, tempK]);
  const entropy = useMemo(
    () => computeUniverseEntropy(deltaSJK, deltaHKj, Math.max(1, tempK)),
    [deltaSJK, deltaHKj, tempK]
  );

  const presets = [
    { label: 'CaCO₃ → CaO+CO₂ (+ΔH, +ΔS)', dH: 178, dS: 160 },
    { label: 'Combustion (-ΔH, +ΔS)', dH: -890, dS: 240 },
    { label: 'N₂+3H₂ → 2NH₃ (-ΔH, -ΔS)', dH: -92, dS: -198 },
    { label: 'Endo Ordered (+ΔH, -ΔS)', dH: 120, dS: -100 },
  ];

  return (
    <div className="rounded-2xl border border-white/10 bg-[#080C1F] p-4 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-purple-500/15 border border-purple-500/30 text-purple-400">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Second Law (ΔS_univ) &amp; Gibbs Four-Regime Spontaneity Simulator
            </h4>
            <p className="text-[11px] text-white/50">
              Sweep ΔH°, ΔS°, and Temperature T to observe sign flip at crossover T = ΔH / ΔS
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {presets.map((p) => (
          <button
            key={p.label}
            onClick={() => {
              setDeltaHKj(p.dH);
              setDeltaSJK(p.dS);
            }}
            className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-purple-500/20 border border-white/10 text-[11px] font-mono text-white/80 cursor-pointer transition"
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
        <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-3">
          <label className="space-y-1 block">
            <span className="text-[10px] font-mono text-white/60 block">
              ΔH°: {deltaHKj > 0 ? `+${deltaHKj}` : deltaHKj} kJ/mol
            </span>
            <input
              type="range"
              min={-500}
              max={500}
              step={10}
              value={deltaHKj}
              onChange={(e) => setDeltaHKj(Number(e.target.value))}
              className="w-full accent-amber-400"
            />
          </label>
          <label className="space-y-1 block">
            <span className="text-[10px] font-mono text-white/60 block">
              ΔS°: {deltaSJK > 0 ? `+${deltaSJK}` : deltaSJK} J/mol·K
            </span>
            <input
              type="range"
              min={-300}
              max={300}
              step={10}
              value={deltaSJK}
              onChange={(e) => setDeltaSJK(Number(e.target.value))}
              className="w-full accent-cyan-400"
            />
          </label>
          <label className="space-y-1 block">
            <span className="text-[10px] font-mono text-white/60 block">Temperature T: {tempK} K</span>
            <input
              type="range"
              min={100}
              max={1500}
              step={10}
              value={tempK}
              onChange={(e) => setTempK(Number(e.target.value))}
              className="w-full accent-purple-400"
            />
          </label>
        </div>

        <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-2.5 font-mono">
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-white/40 uppercase">ΔG = ΔH − TΔS</span>
            <span
              className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                gibbs.feasibility === 'spontaneous'
                  ? 'bg-emerald-500/20 text-emerald-300'
                  : gibbs.feasibility === 'equilibrium'
                    ? 'bg-amber-500/20 text-amber-300'
                    : 'bg-rose-500/20 text-rose-300'
              }`}
            >
              {gibbs.feasibility.toUpperCase()}
            </span>
          </div>
          <div className="text-xl font-bold text-white">
            ΔG = {gibbs.deltaG_kJ_mol.toFixed(2)} kJ/mol
          </div>
          <div className="text-[11px] text-cyan-300">
            ΔS_univ = ΔS_sys + ΔS_surr = {entropy.deltaS_univ_J_K.toFixed(1)} J/K
          </div>
          <div className="text-[11px] text-purple-300">
            Regime: {gibbs.regime.replace(/_/g, ' ')}
            {gibbs.thresholdIsPhysical && gibbs.T_threshold_K !== null
              ? ` · Crossover T_eq = ${gibbs.T_threshold_K.toFixed(0)} K`
              : ''}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── 4. Gibbs Energy Change & Equilibrium Constant (ΔG° = -RT ln K & Q/K) ───────
export function GibbsEquilibriumAndQKVisualizer() {
  const [deltaG0Kj, setDeltaG0Kj] = useState<number>(-15);
  const [log10Q, setLog10Q] = useState<number>(0);
  const [tempK, setTempK] = useState<number>(298.15);

  const QVal = Math.pow(10, log10Q);

  const eqRes = useMemo(
    () => computeEquilibriumFromDeltaG0(deltaG0Kj, tempK),
    [deltaG0Kj, tempK]
  );

  const dirRes = useMemo(
    () => computeReactionGibbsFromQK(deltaG0Kj, QVal, tempK),
    [deltaG0Kj, QVal, tempK]
  );

  return (
    <div className="rounded-2xl border border-white/10 bg-[#080C1F] p-4 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400">
            <Scale className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Gibbs Energy–Equilibrium Coupling (Δ_r G° = −RT ln K &amp; Q/K Ratio)
            </h4>
            <p className="text-[11px] text-white/50">
              Adjust standard Δ_r G° and instantaneous Q to compute equilibrium K and non-standard Δ_r G
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
        <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-3">
          <label className="space-y-1 block">
            <span className="text-[10px] font-mono text-white/60 block">
              Standard Δ_r G°: {deltaG0Kj > 0 ? `+${deltaG0Kj}` : deltaG0Kj} kJ/mol
            </span>
            <input
              type="range"
              min={-60}
              max={60}
              step={1}
              value={deltaG0Kj}
              onChange={(e) => setDeltaG0Kj(Number(e.target.value))}
              className="w-full accent-amber-400"
            />
          </label>
          <label className="space-y-1 block">
            <span className="text-[10px] font-mono text-white/60 block">
              Reaction Quotient Q = 10^({log10Q.toFixed(1)}) ≈ {QVal.toExponential(1)}
            </span>
            <input
              type="range"
              min={-10}
              max={10}
              step={0.5}
              value={log10Q}
              onChange={(e) => setLog10Q(Number(e.target.value))}
              className="w-full accent-cyan-400"
            />
          </label>
          <label className="space-y-1 block">
            <span className="text-[10px] font-mono text-white/60 block">Temperature T: {tempK} K</span>
            <input
              type="range"
              min={250}
              max={900}
              step={10}
              value={tempK}
              onChange={(e) => setTempK(Number(e.target.value))}
              className="w-full accent-purple-400"
            />
          </label>
        </div>

        <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-2.5 font-mono">
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-white/40 uppercase">Equilibrium Constant K</span>
            <span className="text-base font-bold text-amber-300">K ≈ {eqRes.scientificK}</span>
          </div>
          <div className="text-[11px] text-white/70">
            log₁₀(K) = {eqRes.log10K.toFixed(2)}  ·  ln(Q/K) = {dirRes.lnQOverK.toFixed(2)}
          </div>
          <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 flex items-center justify-between">
            <span className="text-[11px] text-white/80">Δ_r G = RT ln(Q/K):</span>
            <span
              className={`font-bold ${
                dirRes.direction === 'forward'
                  ? 'text-emerald-300'
                  : dirRes.direction === 'reverse'
                    ? 'text-rose-300'
                    : 'text-amber-300'
              }`}
            >
              {dirRes.deltaG_kJ_mol.toFixed(2)} kJ/mol ({dirRes.direction.toUpperCase()})
            </span>
          </div>
          <p className="text-[10px] font-sans text-white/60 leading-relaxed">
            Crucial IAT Rule: Δ_r G° &gt; 0 (K &lt; 1) can still drive FORWARD (Δ_r G &lt; 0) whenever product quotient Q is kept below K!
          </p>
        </div>
      </div>
    </div>
  );
}

// Keep icon imports clean in case FlaskConical is displayed cleanly
export { FlaskConical };
