'use client';

import React, { useState, useMemo } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import {
  evaluateDaniellOpposition,
  computeNernstCell,
  computeElectrochemicalThermodynamics,
  computeConductivityMetrics,
  ELECTROLYTE_PRESETS,
  evaluateElectrolyteAtConcentration,
  computeKohlrauschIndirect,
  computeWeakElectrolyteParameters,
  ELECTROLYSIS_SCENARIOS,
  computeFaradayDeposition,
  BATTERY_SYSTEMS,
  computeFuelCellThermodynamicEfficiency,
  evaluateIronCorrosionDriving,
} from './chemElectrochemistryEngine';
import {
  BatteryCharging,
  Zap,
  Activity,
  ShieldAlert,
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

// ─── 1. Daniell V_ext Opposition, Nernst Equation & ΔG° / K Studio ─────────────
export function GalvanicDaniellNernstVisualizer() {
  const [subTab, setSubTab] = useState<'nernst' | 'daniell'>('nernst');
  const [vExt, setVExt] = useState<number>(0.8);
  const [e0Cell, setE0Cell] = useState<number>(1.1);
  const [nElectrons, setNElectrons] = useState<number>(2);
  const [log10Q, setLog10Q] = useState<number>(0);
  const [tempK, setTempK] = useState<number>(298.15);

  const daniellOpp = useMemo(() => evaluateDaniellOpposition(vExt, 1.1), [vExt]);
  const nernstRes = useMemo(
    () =>
      computeNernstCell({
        E0_cell_V: e0Cell,
        n: nElectrons,
        Q: Math.pow(10, log10Q),
        T_K: tempK,
      }),
    [e0Cell, nElectrons, log10Q, tempK]
  );
  const thermoRes = useMemo(
    () => computeElectrochemicalThermodynamics(e0Cell, nElectrons, tempK),
    [e0Cell, nElectrons, tempK]
  );

  return (
    <div className="rounded-2xl border border-white/10 bg-[#080C1F] p-4 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-cyan-500/15 border border-cyan-500/30 text-cyan-400">
            <BatteryCharging className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Daniell Cell Regime Switch &amp; Dynamic Nernst–Gibbs Calculator
            </h4>
            <p className="text-[11px] text-white/50">
              Sweep Q, temperature T, and external opposing voltage V_ext to link E_cell, ΔG, and log₁₀ K
            </p>
          </div>
        </div>

        <div className="flex bg-white/5 p-1 rounded-xl border border-white/10 self-start">
          <button
            onClick={() => setSubTab('nernst')}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-bold cursor-pointer transition ${
              subTab === 'nernst' ? 'bg-cyan-500/20 text-cyan-300' : 'text-white/50 hover:text-white'
            }`}
          >
            Nernst &amp; ΔG/K
          </button>
          <button
            onClick={() => setSubTab('daniell')}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-bold cursor-pointer transition ${
              subTab === 'daniell' ? 'bg-amber-500/20 text-amber-300' : 'text-white/50 hover:text-white'
            }`}
          >
            Daniell V_ext Switch
          </button>
        </div>
      </div>

      {subTab === 'nernst' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-3">
            <div className="grid grid-cols-2 gap-2.5">
              <label className="space-y-1">
                <span className="text-[10px] font-mono text-white/50 block">E°_cell: {e0Cell.toFixed(2)} V</span>
                <input
                  type="range"
                  min={0.1}
                  max={2.2}
                  step={0.05}
                  value={e0Cell}
                  onChange={(e) => setE0Cell(Number(e.target.value))}
                  className="w-full accent-cyan-400"
                />
              </label>
              <label className="space-y-1">
                <span className="text-[10px] font-mono text-white/50 block">Electrons n: {nElectrons}</span>
                <input
                  type="range"
                  min={1}
                  max={6}
                  step={1}
                  value={nElectrons}
                  onChange={(e) => setNElectrons(Number(e.target.value))}
                  className="w-full accent-emerald-400"
                />
              </label>
            </div>
            <label className="space-y-1 block">
              <span className="text-[10px] font-mono text-white/50 block">
                log₁₀(Q) = {log10Q.toFixed(1)} (Q = 10^{log10Q.toFixed(1)})
              </span>
              <input
                type="range"
                min={-10}
                max={12}
                step={0.5}
                value={log10Q}
                onChange={(e) => setLog10Q(Number(e.target.value))}
                className="w-full accent-amber-400"
              />
            </label>
            <label className="space-y-1 block">
              <span className="text-[10px] font-mono text-white/50 block">Temp T: {tempK} K</span>
              <input
                type="range"
                min={273}
                max={400}
                step={5}
                value={tempK}
                onChange={(e) => setTempK(Number(e.target.value))}
                className="w-full accent-purple-400"
              />
            </label>
          </div>

          <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-2.5 font-mono">
            <div className="flex items-center justify-between">
              <span className="text-[10px] text-white/40 uppercase">Live Cell Potential E_cell</span>
              <span
                className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                  nernstRes.spontaneous ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'
                }`}
              >
                {nernstRes.direction.toUpperCase()}
              </span>
            </div>
            <div className="text-xl font-bold text-cyan-300">E_cell = {nernstRes.E_cell_V.toFixed(3)} V</div>
            <div className="text-[11px] text-amber-300">
              Δ_r G = {nernstRes.deltaG_kJ_mol.toFixed(1)} kJ/mol · Δ_r G° = {nernstRes.deltaG0_kJ_mol.toFixed(1)} kJ/mol
            </div>
            <div className="text-[11px] text-emerald-300">Equilibrium Constant K = {thermoRes.K_display}</div>
          </div>
        </div>
      )}

      {subTab === 'daniell' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-3">
            <label className="space-y-1 block">
              <span className="text-[10px] font-mono text-white/50 block">
                External Opposing Voltage V_ext: {vExt.toFixed(2)} V (Daniell E_cell = 1.10 V)
              </span>
              <input
                type="range"
                min={0}
                max={2.2}
                step={0.05}
                value={vExt}
                onChange={(e) => setVExt(Number(e.target.value))}
                className="w-full accent-amber-400"
              />
            </label>
            <div className="text-sm font-mono font-bold text-amber-300">
              Mode: {daniellOpp.mode.replace('_', ' ').toUpperCase()}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-1.5 font-mono text-[11px]">
            <div>e⁻ Flow: <strong className="text-cyan-300">{daniellOpp.electronFlow}</strong></div>
            <div>Zn Electrode: <strong className="text-white">{daniellOpp.znChange}</strong></div>
            <div>Cu Electrode: <strong className="text-white">{daniellOpp.cuChange}</strong></div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── 2. Conductance, Molar Conductivity & Kohlrausch Migration Studio ──────────
export function ConductanceAndKohlrauschVisualizer() {
  const [subTab, setSubTab] = useState<'dilution' | 'kohlrausch'>('dilution');
  const [presetIdx, setPresetIdx] = useState<number>(3); // CH3COOH
  const [concM, setConcM] = useState<number>(0.05);
  const [resistanceOhm, setResistanceOhm] = useState<number>(150);

  const activePreset = ELECTROLYTE_PRESETS[presetIdx] || ELECTROLYTE_PRESETS[1];
  const curvePt = useMemo(
    () => evaluateElectrolyteAtConcentration(activePreset, concM),
    [activePreset, concM]
  );
  const condMetrics = useMemo(
    () => computeConductivityMetrics({ R_ohm: resistanceOhm, cellConstant_cm_inv: 1.25, C_mol_L: concM }),
    [resistanceOhm, concM]
  );

  // Indirect Acetic Acid Λ° = Λ°(HCl 426.1) + Λ°(CH3COONa 91.0) - Λ°(NaCl 126.45)
  const lambda0AceticIndirect = useMemo(
    () => computeKohlrauschIndirect(426.1, 91.0, 126.45),
    []
  );
  const weakParams = useMemo(
    () =>
      computeWeakElectrolyteParameters({
        lambdaM_S_cm2_mol: curvePt.lambdaM_S_cm2_mol,
        lambdaM0_S_cm2_mol: activePreset.lambda0_S_cm2_mol,
        C_mol_L: concM,
      }),
    [curvePt.lambdaM_S_cm2_mol, activePreset.lambda0_S_cm2_mol, concM]
  );

  return (
    <div className="rounded-2xl border border-white/10 bg-[#080C1F] p-4 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Conductance, κ vs Λ_m Dilution Lab &amp; Kohlrausch’s Law Studio
            </h4>
            <p className="text-[11px] text-white/50">
              Contrast strong DHO vs weak Ostwald Λ_m curves and compute weak-acid α/Ka indirectly
            </p>
          </div>
        </div>

        <div className="flex bg-white/5 p-1 rounded-xl border border-white/10 self-start">
          <button
            onClick={() => setSubTab('dilution')}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-bold cursor-pointer transition ${
              subTab === 'dilution' ? 'bg-emerald-500/20 text-emerald-300' : 'text-white/50 hover:text-white'
            }`}
          >
            κ vs Λ_m Dilution
          </button>
          <button
            onClick={() => setSubTab('kohlrausch')}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-bold cursor-pointer transition ${
              subTab === 'kohlrausch' ? 'bg-cyan-500/20 text-cyan-300' : 'text-white/50 hover:text-white'
            }`}
          >
            Kohlrausch &amp; G*
          </button>
        </div>
      </div>

      {subTab === 'dilution' && (
        <div className="space-y-4 text-xs">
          <div className="flex flex-wrap gap-1.5">
            {ELECTROLYTE_PRESETS.map((p, idx) => (
              <button
                key={p.id}
                onClick={() => setPresetIdx(idx)}
                className={`px-2.5 py-1 rounded-lg font-mono font-bold cursor-pointer border ${
                  idx === presetIdx
                    ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300'
                    : 'bg-white/5 border-white/10 text-white/60'
                }`}
              >
                {p.formula} ({p.type})
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-2.5">
              <label className="space-y-1 block">
                <span className="text-[10px] font-mono text-white/50 block">
                  Concentration C: {concM.toFixed(3)} mol/L (√C = {curvePt.sqrtC.toFixed(3)})
                </span>
                <input
                  type="range"
                  min={0.002}
                  max={0.4}
                  step={0.002}
                  value={concM}
                  onChange={(e) => setConcM(Number(e.target.value))}
                  className="w-full accent-emerald-400"
                />
              </label>
              <p className="text-[11px] text-white/65">
                Watch: lowering C DECREASES specific conductivity κ (fewer ions per cm³), while INCREASING molar conductivity Λ_m!
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-1.5 font-mono">
              <div className="text-sm font-bold text-emerald-300">
                Λ_m = {curvePt.lambdaM_S_cm2_mol.toFixed(1)} S·cm²/mol (α = {(curvePt.alpha * 100).toFixed(1)}%)
              </div>
              <div className="text-xs text-cyan-300">
                Specific κ = {curvePt.kappa_S_cm.toExponential(2)} S/cm
              </div>
              <div className="text-[11px] text-amber-300">
                Limiting Λ_m° = {activePreset.lambda0_S_cm2_mol.toFixed(1)} S·cm²/mol
              </div>
            </div>
          </div>
        </div>
      )}

      {subTab === 'kohlrausch' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-2.5 font-mono">
            <span className="text-[10px] text-cyan-300 uppercase font-bold">
              Cell Constant G* = 1.25 cm⁻¹ Bridge Check
            </span>
            <label className="space-y-1 block font-sans">
              <span className="text-[10px] font-mono text-white/50 block">Measured Resistance R: {resistanceOhm} Ω</span>
              <input
                type="range"
                min={25}
                max={1000}
                step={25}
                value={resistanceOhm}
                onChange={(e) => setResistanceOhm(Number(e.target.value))}
                className="w-full accent-cyan-400"
              />
            </label>
            <div className="text-white">
              κ = G*/R = {condMetrics.kappa_S_cm.toExponential(2)} S/cm ({condMetrics.kappa_S_m.toFixed(2)} S/m)
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-2 font-mono">
            <span className="text-[10px] text-amber-300 uppercase font-bold">
              Indirect Kohlrausch &amp; Weak-Acid Ka
            </span>
            <div className="text-sm font-bold text-white">
              Λ°(CH₃COOH) = Λ°(HCl) + Λ°(CH₃COONa) − Λ°(NaCl) = {lambda0AceticIndirect.toFixed(2)} S·cm²/mol
            </div>
            <div className="text-[11px] text-emerald-300">
              Current α = Λ_m / Λ_m° = {weakParams.alpha.toFixed(4)} · Derived Ka = {weakParams.Ka.toExponential(2)}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── 3. Selective Electrolysis Products & Faraday Deposition Calculator ──────────
const DEPOSIT_IONS = [
  { label: 'Ag⁺ → Ag (z=1, M=107.87)', M: 107.87, z: 1 },
  { label: 'Cu²⁺ → Cu (z=2, M=63.55)', M: 63.55, z: 2 },
  { label: 'Al³⁺ → Al (z=3, M=26.98)', M: 26.98, z: 3 },
];

export function ElectrolysisAndFaradayVisualizer() {
  const [subTab, setSubTab] = useState<'products' | 'faraday'>('products');
  const [scenarioIdx, setScenarioIdx] = useState<number>(1); // Brine
  const [ionIdx, setIonIdx] = useState<number>(1); // Cu2+
  const [currentA, setCurrentA] = useState<number>(2.0);
  const [timeMin, setTimeMin] = useState<number>(30);

  const scenario = ELECTROLYSIS_SCENARIOS[scenarioIdx] || ELECTROLYSIS_SCENARIOS[0];
  const ion = DEPOSIT_IONS[ionIdx] || DEPOSIT_IONS[1];
  const faradayRes = useMemo(
    () =>
      computeFaradayDeposition({
        current_A: currentA,
        time_s: timeMin * 60,
        molarMass_g_mol: ion.M,
        z_electrons: ion.z,
      }),
    [currentA, timeMin, ion.M, ion.z]
  );

  return (
    <div className="rounded-2xl border border-white/10 bg-[#080C1F] p-4 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400">
            <Zap className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Selective Electrolysis Products &amp; Faraday’s Laws Lab
            </h4>
            <p className="text-[11px] text-white/50">
              Predict cathode/anode discharge competition (with overpotential) and calculate mass w = ZIt
            </p>
          </div>
        </div>

        <div className="flex bg-white/5 p-1 rounded-xl border border-white/10 self-start">
          <button
            onClick={() => setSubTab('products')}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-bold cursor-pointer transition ${
              subTab === 'products' ? 'bg-amber-500/20 text-amber-300' : 'text-white/50 hover:text-white'
            }`}
          >
            Products &amp; Overpotential
          </button>
          <button
            onClick={() => setSubTab('faraday')}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-bold cursor-pointer transition ${
              subTab === 'faraday' ? 'bg-cyan-500/20 text-cyan-300' : 'text-white/50 hover:text-white'
            }`}
          >
            Faraday Q = It
          </button>
        </div>
      </div>

      {subTab === 'products' && (
        <div className="space-y-4 text-xs">
          <div className="flex flex-wrap gap-1.5">
            {ELECTROLYSIS_SCENARIOS.map((sc, idx) => (
              <button
                key={sc.id}
                onClick={() => setScenarioIdx(idx)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold cursor-pointer border ${
                  idx === scenarioIdx
                    ? 'bg-amber-500/20 border-amber-400 text-amber-300'
                    : 'bg-white/5 border-white/10 text-white/60'
                }`}
              >
                {sc.title}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="p-3.5 rounded-xl bg-[#050816] border border-white/10 space-y-1.5 font-mono">
              <div className="text-cyan-300 font-bold">Cathode (− in Electrolytic): {scenario.cathodeReaction}</div>
              <div className="text-amber-300 font-bold">Anode (+ in Electrolytic): {scenario.anodeReaction}</div>
              <div className="text-[11px] text-white/75 pt-1">pH / Sol Trend: {scenario.solutionTrend}</div>
            </div>
            <div className="p-3.5 rounded-xl bg-[#050816] border border-white/10 text-[11px] text-white/80 leading-relaxed">
              <strong className="text-emerald-300">Why These Products Form:</strong> {scenario.mechanismReason}
            </div>
          </div>
        </div>
      )}

      {subTab === 'faraday' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {DEPOSIT_IONS.map((d, idx) => (
                <button
                  key={d.label}
                  onClick={() => setIonIdx(idx)}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold cursor-pointer border ${
                    idx === ionIdx
                      ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300'
                      : 'bg-white/5 border-white/10 text-white/60'
                  }`}
                >
                  {d.label}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <label className="space-y-1">
                <span className="text-[10px] font-mono text-white/50 block">Current I: {currentA} A</span>
                <input
                  type="range"
                  min={0.5}
                  max={10}
                  step={0.5}
                  value={currentA}
                  onChange={(e) => setCurrentA(Number(e.target.value))}
                  className="w-full accent-cyan-400"
                />
              </label>
              <label className="space-y-1">
                <span className="text-[10px] font-mono text-white/50 block">Time t: {timeMin} min</span>
                <input
                  type="range"
                  min={5}
                  max={120}
                  step={5}
                  value={timeMin}
                  onChange={(e) => setTimeMin(Number(e.target.value))}
                  className="w-full accent-amber-400"
                />
              </label>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-1.5 font-mono">
            <div className="text-sm font-bold text-white">
              Charge Q = {faradayRes.charge_C.toLocaleString()} C ({faradayRes.faradays_F.toFixed(4)} F)
            </div>
            <div className="text-lg font-bold text-emerald-300">
              Deposited Mass w = {faradayRes.massDeposited_g.toFixed(3)} g ({faradayRes.molesDeposited.toFixed(4)} mol)
            </div>
            <div className="text-[11px] text-cyan-300">
              Eq Mass E = {faradayRes.equivalentWeight_g_eq.toFixed(2)} g/eq
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── 4. Batteries, H2-O2 Fuel Cells & Iron Corrosion Protection Studio ─────────
export function BatteriesFuelCellsCorrosionVisualizer() {
  const [subTab, setSubTab] = useState<'batteries' | 'corrosion'>('batteries');
  const [batteryIdx, setBatteryIdx] = useState<number>(2); // Lead-Acid
  const [phVal, setPhVal] = useState<number>(5.5);
  const [protection, setProtection] = useState<'none' | 'Zn' | 'Mg' | 'Sn'>('none');

  const battery = BATTERY_SYSTEMS[batteryIdx] || BATTERY_SYSTEMS[0];
  const fuelEff = useMemo(
    () => computeFuelCellThermodynamicEfficiency(-285.8, -237.1),
    []
  );
  const corrosion = useMemo(
    () => evaluateIronCorrosionDriving({ pH: phVal, protectionMetal: protection }),
    [phVal, protection]
  );

  return (
    <div className="rounded-2xl border border-white/10 bg-[#080C1F] p-4 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-purple-500/15 border border-purple-500/30 text-purple-400">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Commercial Batteries, H₂–O₂ Fuel Cells &amp; Corrosion Lab
            </h4>
            <p className="text-[11px] text-white/50">
              Inspect Primary/Secondary/Fuel-Cell chemistry or simulate sacrificial Zn/Mg anodes vs acidic rusting
            </p>
          </div>
        </div>

        <div className="flex bg-white/5 p-1 rounded-xl border border-white/10 self-start">
          <button
            onClick={() => setSubTab('batteries')}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-bold cursor-pointer transition ${
              subTab === 'batteries' ? 'bg-purple-500/20 text-purple-300' : 'text-white/50 hover:text-white'
            }`}
          >
            Batteries &amp; Fuel Cells
          </button>
          <button
            onClick={() => setSubTab('corrosion')}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-bold cursor-pointer transition ${
              subTab === 'corrosion' ? 'bg-rose-500/20 text-rose-300' : 'text-white/50 hover:text-white'
            }`}
          >
            Rusting &amp; Protection
          </button>
        </div>
      </div>

      {subTab === 'batteries' && (
        <div className="space-y-4 text-xs">
          <div className="flex flex-wrap gap-1.5">
            {BATTERY_SYSTEMS.map((b, idx) => (
              <button
                key={b.id}
                onClick={() => setBatteryIdx(idx)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold cursor-pointer border ${
                  idx === batteryIdx
                    ? 'bg-purple-500/20 border-purple-400 text-purple-200'
                    : 'bg-white/5 border-white/10 text-white/60'
                }`}
              >
                {b.name} ({b.category})
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-1.5 font-mono">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white">{battery.name}</span>
                <span className="text-amber-300 font-bold">{battery.nominalV}</span>
              </div>
              <div className="text-[11px] text-cyan-300">Anode: {battery.anodeReaction}</div>
              <div className="text-[11px] text-emerald-300">Cathode: {battery.cathodeReaction}</div>
              <div className="text-[11px] text-white/80">Overall: {battery.overallReaction}</div>
            </div>

            <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-2 text-[11px] text-white/80">
              <p>{battery.keyInsight}</p>
              <div className="p-2 rounded bg-emerald-500/10 border border-emerald-500/20 font-mono text-emerald-300">
                H₂–O₂ Fuel Cell Max Thermo Efficiency (ΔG°/ΔH°): {fuelEff.eta_percent.toFixed(1)}% (vs ~40% thermal turbines)
              </div>
            </div>
          </div>
        </div>
      )}

      {subTab === 'corrosion' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-3">
            <label className="space-y-1 block">
              <span className="text-[10px] font-mono text-white/50 block">Moisture Water Film pH: {phVal.toFixed(1)}</span>
              <input
                type="range"
                min={2}
                max={11}
                step={0.5}
                value={phVal}
                onChange={(e) => setPhVal(Number(e.target.value))}
                className="w-full accent-rose-400"
              />
            </label>
            <div className="flex flex-wrap gap-1.5">
              {(['none', 'Zn', 'Mg', 'Sn'] as const).map((m) => (
                <button
                  key={m}
                  onClick={() => setProtection(m)}
                  className={`px-2.5 py-1 rounded-lg font-mono text-[11px] font-bold cursor-pointer border ${
                    protection === m
                      ? 'bg-rose-500/20 border-rose-400 text-rose-200'
                      : 'bg-white/5 border-white/10 text-white/60'
                  }`}
                >
                  {m === 'none' ? 'Bare Fe' : m === 'Zn' ? 'Zn Galvanize' : m === 'Mg' ? 'Mg Sacrificial' : 'Sn Coat (Scratch)'}
                </button>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-1.5 font-mono">
            <div className="text-sm font-bold text-white">{corrosion.metalChosen}</div>
            <div className="text-cyan-300 text-xs">
              O₂ Cathode Potential E = {corrosion.E_O2_cathode_V.toFixed(2)} V (falls as pH rises!)
            </div>
            <div className="text-amber-300 font-bold text-sm">
              Cell Driving EMF E_corr = {corrosion.E_cell_corrosion_V.toFixed(2)} V
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export { AlertTriangle };
