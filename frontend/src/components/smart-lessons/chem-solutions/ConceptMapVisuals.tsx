'use client';

import React, { useState, useMemo } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import {
  convertFromMassPercent,
  computeHenrysLawMoleFraction,
  computeIdealBinaryVLE,
  computeSymmetricMargulesPoint,
  findSymmetricMargulesAzeotrope,
  SOLVENT_DATABASE,
  computeRelativeVapourPressureLowering,
  computeBoilingPointElevation,
  computeFreezingPointDepression,
  computeOsmoticPressure,
  computeVantHoffDissociation,
  computeVantHoffAssociation,
  evaluateOsmoticFlow,
} from './chemSolutionsEngine';
import {
  Droplets,
  Gauge,
  Thermometer,
  Scale,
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

// ─── 1. Concentration Interconversion & Henry's Law Solubility Visualizer ───────
const SOLUTE_OPTIONS = [
  { name: 'Glucose (C₆H₁₂O₆)', molarMass: 180.16 },
  { name: 'H₂SO₄', molarMass: 98.08 },
  { name: 'NaOH', molarMass: 40.0 },
  { name: 'Urea (NH₂CONH₂)', molarMass: 60.06 },
];

const HENRY_GASES = [
  { gas: 'He (293 K)', khBar: 144970, note: 'Lowest solubility → added to deep-sea diving tanks to avoid bends!' },
  { gas: 'N₂ (293 K)', khBar: 76480, note: 'High pressure drives N₂ into blood; painful bubbles form on rapid surfacing.' },
  { gas: 'O₂ (293 K)', khBar: 43400, note: 'Lower air pressure at high altitude causes lower blood [O₂] (anoxia).' },
  { gas: 'CO₂ (298 K)', khBar: 1640, note: 'Bottled under high CO₂ pressure; fizzes out instantly when cap is opened.' },
];

export function ConcentrationAndHenryVisualizer() {
  const [subTab, setSubTab] = useState<'conc' | 'henry'>('conc');
  const [massPct, setMassPct] = useState<number>(20);
  const [density, setDensity] = useState<number>(1.14);
  const [soluteIdx, setSoluteIdx] = useState<number>(1); // H2SO4
  const [gasIdx, setGasIdx] = useState<number>(3); // CO2
  const [gasPressBar, setGasPressBar] = useState<number>(2.5);

  const activeSolute = SOLUTE_OPTIONS[soluteIdx] || SOLUTE_OPTIONS[0];
  const convRes = useMemo(
    () =>
      convertFromMassPercent({
        massPct,
        density_g_mL: density,
        M_solute_g_mol: activeSolute.molarMass,
        M_solvent_g_mol: 18.015,
      }),
    [massPct, density, activeSolute.molarMass]
  );

  const activeGas = HENRY_GASES[gasIdx] || HENRY_GASES[0];
  const henryX = useMemo(
    () => computeHenrysLawMoleFraction(gasPressBar, activeGas.khBar),
    [gasPressBar, activeGas.khBar]
  );

  return (
    <div className="rounded-2xl border border-white/10 bg-[#080C1F] p-4 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-cyan-500/15 border border-cyan-500/30 text-cyan-400">
            <Droplets className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Concentration Converter (M, m, x₂) &amp; Henry’s Law Solubility Lab
            </h4>
            <p className="text-[11px] text-white/50">
              Convert % w/w + density into Molarity/Molality/Mole Fraction, or test p = K_H x across gases
            </p>
          </div>
        </div>

        <div className="flex bg-white/5 p-1 rounded-xl border border-white/10 self-start">
          <button
            onClick={() => setSubTab('conc')}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-bold cursor-pointer transition ${
              subTab === 'conc' ? 'bg-cyan-500/20 text-cyan-300' : 'text-white/50 hover:text-white'
            }`}
          >
            Concentration
          </button>
          <button
            onClick={() => setSubTab('henry')}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-bold cursor-pointer transition ${
              subTab === 'henry' ? 'bg-emerald-500/20 text-emerald-300' : 'text-white/50 hover:text-white'
            }`}
          >
            Henry’s Law
          </button>
        </div>
      </div>

      {subTab === 'conc' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {SOLUTE_OPTIONS.map((s, idx) => (
                <button
                  key={s.name}
                  onClick={() => setSoluteIdx(idx)}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold cursor-pointer border ${
                    idx === soluteIdx
                      ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300'
                      : 'bg-white/5 border-white/10 text-white/60'
                  }`}
                >
                  {s.name}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <label className="space-y-1">
                <span className="text-[10px] font-mono text-white/50 block">Mass % (w/w): {massPct}%</span>
                <input
                  type="range"
                  min={2}
                  max={60}
                  step={2}
                  value={massPct}
                  onChange={(e) => setMassPct(Number(e.target.value))}
                  className="w-full accent-cyan-400"
                />
              </label>
              <label className="space-y-1">
                <span className="text-[10px] font-mono text-white/50 block">Density ρ: {density.toFixed(2)} g/mL</span>
                <input
                  type="range"
                  min={0.95}
                  max={1.6}
                  step={0.02}
                  value={density}
                  onChange={(e) => setDensity(Number(e.target.value))}
                  className="w-full accent-amber-400"
                />
              </label>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#050816] border border-white/10 grid grid-cols-2 gap-2.5 font-mono">
            <div>
              <span className="text-[10px] text-white/40 uppercase block">Molarity M (T-dep)</span>
              <span className="text-base font-bold text-amber-300">{convRes.molarity.toFixed(2)} M</span>
            </div>
            <div>
              <span className="text-[10px] text-white/40 uppercase block">Molality m (T-indep)</span>
              <span className="text-base font-bold text-emerald-300">{convRes.molality.toFixed(2)} m</span>
            </div>
            <div>
              <span className="text-[10px] text-white/40 uppercase block">Mole Fraction x₂</span>
              <span className="text-sm font-bold text-cyan-300">{convRes.xSolute.toFixed(4)}</span>
            </div>
            <div>
              <span className="text-[10px] text-white/40 uppercase block">Concentration (ppm)</span>
              <span className="text-sm font-bold text-purple-300">{convRes.ppm.toLocaleString()} ppm</span>
            </div>
          </div>
        </div>
      )}

      {subTab === 'henry' && (
        <div className="space-y-4 text-xs">
          <div className="flex flex-wrap gap-1.5">
            {HENRY_GASES.map((g, idx) => (
              <button
                key={g.gas}
                onClick={() => setGasIdx(idx)}
                className={`px-3 py-1 rounded-lg font-mono font-bold cursor-pointer border ${
                  idx === gasIdx
                    ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300'
                    : 'bg-white/5 border-white/10 text-white/60'
                }`}
              >
                {g.gas} (K_H = {g.khBar} bar)
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-2.5">
              <label className="space-y-1 block">
                <span className="text-[10px] font-mono text-white/50 block">
                  Gas Partial Pressure p: {gasPressBar.toFixed(1)} bar
                </span>
                <input
                  type="range"
                  min={0.2}
                  max={10}
                  step={0.2}
                  value={gasPressBar}
                  onChange={(e) => setGasPressBar(Number(e.target.value))}
                  className="w-full accent-emerald-400"
                />
              </label>
              <div className="text-sm font-mono font-bold text-emerald-300">
                Dissolved x_gas = p / K_H = {henryX.toExponential(2)}
              </div>
            </div>
            <div className="p-4 rounded-xl bg-[#050816] border border-white/10 flex items-center text-[11px] text-white/75">
              {activeGas.note}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── 2. Raoult's Law, Ideal vs Positive/Negative Deviations & Azeotropes ────────
export function RaoultIdealNonIdealVisualizer() {
  const [p1Deg, setP1Deg] = useState<number>(350);
  const [p2Deg, setP2Deg] = useState<number>(180);
  const [x1, setX1] = useState<number>(0.5);
  const [margulesA, setMargulesA] = useState<number>(0);

  const idealVle = useMemo(() => computeIdealBinaryVLE(p1Deg, p2Deg, 1 - x1), [p1Deg, p2Deg, x1]);
  const nonIdealVle = useMemo(
    () => computeSymmetricMargulesPoint(p1Deg, p2Deg, x1, margulesA),
    [p1Deg, p2Deg, x1, margulesA]
  );
  const azeotrope = useMemo(
    () => findSymmetricMargulesAzeotrope(p1Deg, p2Deg, margulesA),
    [p1Deg, p2Deg, margulesA]
  );

  return (
    <div className="rounded-2xl border border-white/10 bg-[#080C1F] p-4 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400">
            <Gauge className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Raoult’s Law VLE, Positive/Negative Deviations &amp; Azeotrope Analyzer
            </h4>
            <p className="text-[11px] text-white/50">
              Compare ideal vapour enrichment y₁ &gt; x₁ with positive/negative Margules non-ideal mixtures
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {[
            { label: 'Ideal (Benzene+Toluene)', A: 0 },
            { label: '+ Dev (EtOH+Water)', A: 1.5 },
            { label: '− Dev (CHCl₃+Acetone)', A: -1.4 },
          ].map((preset) => (
            <button
              key={preset.label}
              onClick={() => setMargulesA(preset.A)}
              className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold cursor-pointer border ${
                Math.abs(margulesA - preset.A) < 0.05
                  ? 'bg-amber-500/20 border-amber-400 text-amber-300'
                  : 'bg-white/5 border-white/10 text-white/60'
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
        <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-2.5">
          <div className="grid grid-cols-2 gap-2.5">
            <label className="space-y-1">
              <span className="text-[10px] font-mono text-white/50 block">Pure p₁°: {p1Deg} mmHg</span>
              <input
                type="range"
                min={100}
                max={600}
                step={10}
                value={p1Deg}
                onChange={(e) => setP1Deg(Number(e.target.value))}
                className="w-full accent-cyan-400"
              />
            </label>
            <label className="space-y-1">
              <span className="text-[10px] font-mono text-white/50 block">Pure p₂°: {p2Deg} mmHg</span>
              <input
                type="range"
                min={80}
                max={500}
                step={10}
                value={p2Deg}
                onChange={(e) => setP2Deg(Number(e.target.value))}
                className="w-full accent-purple-400"
              />
            </label>
          </div>
          <label className="space-y-1 block">
            <span className="text-[10px] font-mono text-white/50 block">
              Liquid Mole Fraction x₁: {x1.toFixed(2)} (x₂ = {(1 - x1).toFixed(2)})
            </span>
            <input
              type="range"
              min={0.05}
              max={0.95}
              step={0.05}
              value={x1}
              onChange={(e) => setX1(Number(e.target.value))}
              className="w-full accent-emerald-400"
            />
          </label>
          <label className="space-y-1 block">
            <span className="text-[10px] font-mono text-white/50 block">
              Non-Ideality Margules A: {margulesA.toFixed(1)} ({margulesA === 0 ? 'Ideal ΔH_mix=0' : margulesA > 0 ? '+ΔH_mix>0' : '−ΔH_mix<0'})
            </span>
            <input
              type="range"
              min={-2}
              max={2}
              step={0.1}
              value={margulesA}
              onChange={(e) => setMargulesA(Number(e.target.value))}
              className="w-full accent-amber-400"
            />
          </label>
        </div>

        <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-2.5 font-mono">
          <div className="flex justify-between">
            <span className="text-white/60">Ideal Raoult Total P:</span>
            <span className="text-cyan-300 font-bold">
              {idealVle.P_total.toFixed(1)} mmHg (vapour y₁ = {idealVle.y1.toFixed(2)})
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-white/60">Actual Model P_total:</span>
            <span className="text-amber-300 font-bold">
              {nonIdealVle.P_total.toFixed(1)} mmHg (y₁ = {nonIdealVle.y1.toFixed(2)})
            </span>
          </div>
          <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-[11px] font-sans">
            {azeotrope.exists && azeotrope.x1 !== undefined && azeotrope.P_az !== undefined ? (
              <span className="text-rose-300">
                <strong>Azeotrope Forms ({azeotrope.type?.replace('_', ' ')}):</strong> at x₁ ={' '}
                {azeotrope.x1.toFixed(2)} (P_az = {azeotrope.P_az.toFixed(1)} mmHg, x₁ = y₁ → fractional distillation fails!)
              </span>
            ) : (
              <span className="text-emerald-300">
                {Math.abs(margulesA) < 1e-6
                  ? 'Ideal solution (A–B interactions match A–A & B–B): no azeotrope, complete fractional separation.'
                  : 'Weak non-ideality at these p° values: no azeotrope in (0, 1).'}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── 3. Unified Four Colligative Properties & Molar Mass Studio ───────────────
export function ColligativeFourLawsVisualizer() {
  const [solventIdx, setSolventIdx] = useState<number>(0); // Water
  const [molality, setMolality] = useState<number>(0.5);
  const [vantHoffI, setVantHoffI] = useState<number>(1.0);
  const [tempK, setTempK] = useState<number>(298);

  const solvent = SOLVENT_DATABASE[solventIdx] || SOLVENT_DATABASE[0];
  const n1In1Kg = 1000 / solvent.molarMass_g_mol;

  const rlvp = useMemo(
    () =>
      computeRelativeVapourPressureLowering({
        p1Deg: 23.76,
        n1_mol: n1In1Kg,
        n2_mol: molality,
        i: vantHoffI,
      }),
    [n1In1Kg, molality, vantHoffI]
  );

  const dTb = useMemo(
    () => computeBoilingPointElevation(solvent.Kb_K_kg_mol, molality, vantHoffI),
    [solvent.Kb_K_kg_mol, molality, vantHoffI]
  );

  const dTf = useMemo(
    () => computeFreezingPointDepression(solvent.Kf_K_kg_mol, molality, vantHoffI),
    [solvent.Kf_K_kg_mol, molality, vantHoffI]
  );

  const piAtm = useMemo(
    () => computeOsmoticPressure(molality, tempK, vantHoffI),
    [molality, tempK, vantHoffI]
  );

  return (
    <div className="rounded-2xl border border-white/10 bg-[#080C1F] p-4 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-purple-500/15 border border-purple-500/30 text-purple-400">
            <Thermometer className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Unified Colligative Properties Lab (RLVP, ΔT_b, ΔT_f &amp; Osmotic π)
            </h4>
            <p className="text-[11px] text-white/50">
              Watch particle count i·m shift all four colligative properties across Water, Benzene &amp; Camphor
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {SOLVENT_DATABASE.map((s, idx) => (
            <button
              key={s.id}
              onClick={() => setSolventIdx(idx)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold cursor-pointer border ${
                idx === solventIdx
                  ? 'bg-purple-500/20 border-purple-400 text-purple-200'
                  : 'bg-white/5 border-white/10 text-white/60'
              }`}
            >
              {s.name} (Kf={s.Kf_K_kg_mol})
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs bg-[#050816] p-4 rounded-xl border border-white/10">
        <label className="space-y-1">
          <span className="text-[10px] font-mono text-white/50 block">Solute Molality m: {molality.toFixed(2)} m</span>
          <input
            type="range"
            min={0.05}
            max={3.0}
            step={0.05}
            value={molality}
            onChange={(e) => setMolality(Number(e.target.value))}
            className="w-full accent-purple-400"
          />
        </label>
        <label className="space-y-1">
          <span className="text-[10px] font-mono text-white/50 block">van ’t Hoff i: {vantHoffI.toFixed(1)}</span>
          <input
            type="range"
            min={0.5}
            max={3.0}
            step={0.5}
            value={vantHoffI}
            onChange={(e) => setVantHoffI(Number(e.target.value))}
            className="w-full accent-amber-400"
          />
        </label>
        <label className="space-y-1">
          <span className="text-[10px] font-mono text-white/50 block">Temp T (for π): {tempK} K</span>
          <input
            type="range"
            min={273}
            max={350}
            step={5}
            value={tempK}
            onChange={(e) => setTempK(Number(e.target.value))}
            className="w-full accent-cyan-400"
          />
        </label>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 text-xs font-mono">
        <div className="p-3 rounded-xl bg-[#050816] border border-white/10 space-y-1">
          <span className="text-[10px] text-white/40 uppercase">RLVP (Exact x₂_eff)</span>
          <div className="text-base font-bold text-cyan-300">{(rlvp.r_exact * 100).toFixed(2)}% drop</div>
          <div className="text-[10px] text-white/55">Dilute approx: {(rlvp.r_dilute * 100).toFixed(2)}%</div>
        </div>
        <div className="p-3 rounded-xl bg-[#050816] border border-white/10 space-y-1">
          <span className="text-[10px] text-white/40 uppercase">Boiling Pt Elevation</span>
          <div className="text-base font-bold text-amber-300">+ΔT_b = {dTb.toFixed(2)} K</div>
          <div className="text-[10px] text-white/55">T_b = {(solvent.Tb_K + dTb).toFixed(2)} K</div>
        </div>
        <div className="p-3 rounded-xl bg-[#050816] border border-white/10 space-y-1">
          <span className="text-[10px] text-white/40 uppercase">Freezing Pt Depression</span>
          <div className="text-base font-bold text-emerald-300">−ΔT_f = {dTf.toFixed(2)} K</div>
          <div className="text-[10px] text-white/55">T_f = {(solvent.Tf_K - dTf).toFixed(2)} K</div>
        </div>
        <div className="p-3 rounded-xl bg-[#050816] border border-white/10 space-y-1">
          <span className="text-[10px] text-white/40 uppercase">Osmotic Pressure π</span>
          <div className="text-base font-bold text-purple-300">{piAtm.toFixed(2)} atm</div>
          <div className="text-[10px] text-white/55">Large signal → ideal for polymers</div>
        </div>
      </div>
    </div>
  );
}

// ─── 4. Abnormal Molar Mass, van't Hoff i (α) & Reverse Osmosis Lab ───────────
export function AbnormalMolarMassVantHoffVisualizer() {
  const [behavior, setBehavior] = useState<'dissociation' | 'association'>('dissociation');
  const [alpha, setAlpha] = useState<number>(0.8);
  const [nuOrN, setNuOrN] = useState<number>(2);
  const [appliedPAtm, setAppliedPAtm] = useState<number>(30);

  const iVal = useMemo(
    () =>
      behavior === 'dissociation'
        ? computeVantHoffDissociation(nuOrN, alpha)
        : computeVantHoffAssociation(nuOrN, alpha),
    [behavior, nuOrN, alpha]
  );

  const trueM = behavior === 'dissociation' ? 58.44 : 122.12; // NaCl vs Benzoic acid
  const obsM = trueM / iVal;

  const roFlow = useMemo(
    () =>
      evaluateOsmoticFlow({
        iL: 2,
        CL: 0.6, // Seawater left ~ 30 atm
        iR: 1,
        CR: 0.0, // Pure water right
        T_K: 298,
        P_L_atm: appliedPAtm,
        P_R_atm: 1,
      }),
    [appliedPAtm]
  );

  return (
    <div className="rounded-2xl border border-white/10 bg-[#080C1F] p-4 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400">
            <Scale className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Abnormal Molar Masses (van ’t Hoff i &amp; α) &amp; Reverse Osmosis Gate
            </h4>
            <p className="text-[11px] text-white/50">
              Contrast electrolyte dissociation (i &gt; 1, M_obs &lt; M) vs dimer association (i &lt; 1, M_obs &gt; M)
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
        <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-3">
          <div className="flex gap-2">
            <button
              onClick={() => {
                setBehavior('dissociation');
                setNuOrN(2);
              }}
              className={`flex-1 py-1.5 rounded-lg font-mono text-[11px] font-bold border cursor-pointer ${
                behavior === 'dissociation'
                  ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300'
                  : 'bg-white/5 border-white/10 text-white/60'
              }`}
            >
              Dissociation (NaCl / CaCl₂)
            </button>
            <button
              onClick={() => {
                setBehavior('association');
                setNuOrN(2);
              }}
              className={`flex-1 py-1.5 rounded-lg font-mono text-[11px] font-bold border cursor-pointer ${
                behavior === 'association'
                  ? 'bg-amber-500/20 border-amber-400 text-amber-300'
                  : 'bg-white/5 border-white/10 text-white/60'
              }`}
            >
              Association (Benzoic Acid Dimer)
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <label className="space-y-1">
              <span className="text-[10px] font-mono text-white/50 block">
                {behavior === 'dissociation' ? `Ions ν = ${nuOrN}` : `Mer size n = ${nuOrN}`}
              </span>
              <input
                type="range"
                min={2}
                max={4}
                step={1}
                value={nuOrN}
                onChange={(e) => setNuOrN(Number(e.target.value))}
                className="w-full accent-cyan-400"
              />
            </label>
            <label className="space-y-1">
              <span className="text-[10px] font-mono text-white/50 block">
                Degree α = {(alpha * 100).toFixed(0)}%
              </span>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={alpha}
                onChange={(e) => setAlpha(Number(e.target.value))}
                className="w-full accent-emerald-400"
              />
            </label>
          </div>

          <div className="font-mono text-[11px] space-y-1 pt-1 border-t border-white/10">
            <div className="text-emerald-300 font-bold text-sm">
              van ’t Hoff factor i = {iVal.toFixed(2)}
            </div>
            <div className="text-white/75">
              True M = {trueM} g/mol → Observed Colligative M_obs = M / i ={' '}
              <strong className="text-amber-300">{obsM.toFixed(1)} g/mol</strong>
            </div>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-2.5 font-mono">
          <span className="text-[10px] text-white/40 uppercase font-bold">
            Seawater Reverse Osmosis Desalination (Left: 0.6 M NaCl)
          </span>
          <label className="space-y-1 block font-sans">
            <span className="text-[10px] font-mono text-white/50 block">
              Applied Seawater Piston Pressure P_left: {appliedPAtm} atm (Osmotic π_sea ≈ {roFlow.piL_atm.toFixed(1)} atm)
            </span>
            <input
              type="range"
              min={1}
              max={60}
              step={1}
              value={appliedPAtm}
              onChange={(e) => setAppliedPAtm(Number(e.target.value))}
              className="w-full accent-purple-400"
            />
          </label>
          <div className="text-sm font-bold text-cyan-300">
            Net Solvent Direction:{' '}
            {roFlow.netFlowDirection === 'to_right'
              ? 'REVERSE OSMOSIS (Pure water pushed to right!)'
              : roFlow.netFlowDirection === 'to_left'
                ? 'FORWARD OSMOSIS (Fresh water enters brine)'
                : 'OSMOTIC EQUILIBRIUM (No net flow)'}
          </div>
        </div>
      </div>
    </div>
  );
}

export { AlertTriangle };
