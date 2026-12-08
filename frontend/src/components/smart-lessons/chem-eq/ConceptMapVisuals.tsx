'use client';

import React, { useState, useMemo } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import {
  computeWaterVapourPressure,
  computeHenrysLawMoleFraction,
  computeKpFromKc,
  computeVantHoffK2,
  computeGasDissociationAlpha,
  evaluatePressureShiftQ,
  VALIDATED_KW_TABLE,
  computeStrongAcidPH,
  computeWeakAcidPH,
  computeSaltHydrolysisPH,
  computeBufferState,
  computePureWaterMolarSolubility,
  computeCommonIonSolubility,
  predictSymmetricABPrecipitation,
  COMMON_ACID_BASE_BENCHMARKS,
  SPARINGLY_SOLUBLE_SALTS_BENCHMARKS,
  INDICATOR_PH_RANGES,
  type SaltClass,
} from './chemEqEngine';
import {
  Scale,
  Droplets,
  FlaskConical,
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

// ─── 1. Physical Equilibrium, Kc/Kp, α & Le Chatelier Q-Shift Simulator ────────
export function PhysicalAndChemEqVisualizer() {
  const [mode, setMode] = useState<'kpkc' | 'lechatelier' | 'physical'>('kpkc');
  const [kc, setKc] = useState<number>(0.5);
  const [deltaNGas, setDeltaNGas] = useState<number>(1);
  const [tempK, setTempK] = useState<number>(500);
  const [pTotalBar, setPTotalBar] = useState<number>(2);
  const [compressionFactor, setCompressionFactor] = useState<number>(2);
  const [deltaH0VanHoff, setDeltaH0VanHoff] = useState<number>(+58);
  const [waterTempC, setWaterTempC] = useState<number>(25);

  const kpVal = useMemo(() => computeKpFromKc(kc, deltaNGas, tempK), [kc, deltaNGas, tempK]);
  const alphaDis = useMemo(
    () => computeGasDissociationAlpha(kpVal, pTotalBar),
    [kpVal, pTotalBar]
  );
  const pressShift = useMemo(
    () => evaluatePressureShiftQ(kpVal, compressionFactor, deltaNGas),
    [kpVal, compressionFactor, deltaNGas]
  );
  const vhK2 = useMemo(
    () => computeVantHoffK2(kc, deltaH0VanHoff, 298, tempK),
    [kc, deltaH0VanHoff, tempK]
  );
  const vapPress = useMemo(() => computeWaterVapourPressure(waterTempC), [waterTempC]);
  const o2Henry = useMemo(() => computeHenrysLawMoleFraction(0.21, 43400), []);

  return (
    <div className="rounded-2xl border border-white/10 bg-[#080C1F] p-4 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-cyan-500/15 border border-cyan-500/30 text-cyan-400">
            <Scale className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Kc ↔ Kp Converter, Dissociation (α), Le Chatelier &amp; Physical Equilibrium
            </h4>
            <p className="text-[11px] text-white/50">
              Compute Kp = Kc(RT)^Δn_g, compression shifts on Q vs K, van ’t Hoff K(T), and Henry/vapour equilibrium
            </p>
          </div>
        </div>

        <div className="flex flex-wrap bg-white/5 p-1 rounded-xl border border-white/10 self-start">
          <button
            onClick={() => setMode('kpkc')}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition cursor-pointer ${
              mode === 'kpkc' ? 'bg-cyan-500/20 text-cyan-300' : 'text-white/50 hover:text-white'
            }`}
          >
            Kc ↔ Kp &amp; α
          </button>
          <button
            onClick={() => setMode('lechatelier')}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition cursor-pointer ${
              mode === 'lechatelier' ? 'bg-amber-500/20 text-amber-300' : 'text-white/50 hover:text-white'
            }`}
          >
            Le Chatelier &amp; T
          </button>
          <button
            onClick={() => setMode('physical')}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition cursor-pointer ${
              mode === 'physical' ? 'bg-emerald-500/20 text-emerald-300' : 'text-white/50 hover:text-white'
            }`}
          >
            Physical Eq
          </button>
        </div>
      </div>

      {mode === 'kpkc' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <label className="space-y-1">
                <span className="text-[10px] font-mono text-white/50 block">Kc: {kc}</span>
                <input
                  type="range"
                  min={0.05}
                  max={5}
                  step={0.05}
                  value={kc}
                  onChange={(e) => setKc(Number(e.target.value))}
                  className="w-full accent-cyan-400"
                />
              </label>
              <label className="space-y-1">
                <span className="text-[10px] font-mono text-white/50 block">
                  Δn_g (gas): {deltaNGas > 0 ? `+${deltaNGas}` : deltaNGas}
                </span>
                <input
                  type="range"
                  min={-2}
                  max={2}
                  step={1}
                  value={deltaNGas}
                  onChange={(e) => setDeltaNGas(Number(e.target.value))}
                  className="w-full accent-emerald-400"
                />
              </label>
              <label className="space-y-1">
                <span className="text-[10px] font-mono text-white/50 block">Temp T: {tempK} K</span>
                <input
                  type="range"
                  min={250}
                  max={900}
                  step={25}
                  value={tempK}
                  onChange={(e) => setTempK(Number(e.target.value))}
                  className="w-full accent-amber-400"
                />
              </label>
              <label className="space-y-1">
                <span className="text-[10px] font-mono text-white/50 block">Total P (dissoc): {pTotalBar} bar</span>
                <input
                  type="range"
                  min={0.5}
                  max={10}
                  step={0.5}
                  value={pTotalBar}
                  onChange={(e) => setPTotalBar(Number(e.target.value))}
                  className="w-full accent-purple-400"
                />
              </label>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-2.5 font-mono">
            <div className="text-[10px] text-white/40 uppercase">Equilibrium Constants (R = 0.08314 L·bar/mol·K)</div>
            <div className="text-xl font-bold text-cyan-300">
              Kp = {kpVal < 0.01 || kpVal > 1000 ? kpVal.toExponential(2) : kpVal.toFixed(3)}
            </div>
            <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-[11px] text-emerald-300">
              PCl₅(g) ⇌ PCl₃ + Cl₂ dissociation α = {(alphaDis * 100).toFixed(1)}% (drops as P increases!)
            </div>
            <p className="text-[10px] font-sans text-white/60">
              Note: Pure solids and liquids (CaCO₃(s), H₂O(l)) have unit activity = 1 and are omitted from Δn_g and K expressions.
            </p>
          </div>
        </div>
      )}

      {mode === 'lechatelier' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-3">
            <label className="space-y-1 block">
              <span className="text-[10px] font-mono text-white/50 block">
                Volume Compression Factor (P_new / P_old): {compressionFactor}×
              </span>
              <input
                type="range"
                min={0.25}
                max={4}
                step={0.25}
                value={compressionFactor}
                onChange={(e) => setCompressionFactor(Number(e.target.value))}
                className="w-full accent-amber-400"
              />
            </label>
            <label className="space-y-1 block">
              <span className="text-[10px] font-mono text-white/50 block">
                Reaction Δn_g: {deltaNGas > 0 ? `+${deltaNGas}` : deltaNGas} · ΔH°: {deltaH0VanHoff} kJ/mol · T₂: {tempK} K
              </span>
              <input
                type="range"
                min={-120}
                max={120}
                step={10}
                value={deltaH0VanHoff}
                onChange={(e) => setDeltaH0VanHoff(Number(e.target.value))}
                className="w-full accent-purple-400"
              />
            </label>
          </div>

          <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-2.5 font-mono">
            <div className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/20">
              <span className="text-[10px] text-amber-300 uppercase block">Pressure / Volume Perturbation</span>
              <div className="text-sm font-bold text-white">
                Q shifts by ×{compressionFactor}^{deltaNGas} → Net shift:{' '}
                <span className="text-emerald-300">{pressShift.direction.toUpperCase()}</span>
              </div>
            </div>
            <div className="p-2.5 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-[11px]">
              van ’t Hoff from 298 K → {tempK} K: K₂ ≈{' '}
              <strong className="text-cyan-300">
                {vhK2.K2 !== null ? vhK2.K2.toExponential(2) : 'Overflow'}
              </strong>{' '}
              (Only Temperature changes K!)
            </div>
          </div>
        </div>
      )}

      {mode === 'physical' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-2.5">
            <label className="space-y-1 block">
              <span className="text-[10px] font-mono text-white/50 block">
                Closed Liquid–Vapour Water Temperature: {waterTempC} °C
              </span>
              <input
                type="range"
                min={0}
                max={100}
                step={5}
                value={waterTempC}
                onChange={(e) => setWaterTempC(Number(e.target.value))}
                className="w-full accent-emerald-400"
              />
            </label>
            <div className="text-base font-bold font-mono text-emerald-300">
              Equilibrium P_vap(H₂O) ≈ {vapPress.P_mmHg.toFixed(1)} mmHg ({vapPress.P_atm.toFixed(3)} atm)
            </div>
            <p className="text-[11px] text-white/60">
              Vapour pressure depends ONLY on T (independent of container volume or liquid amount as long as liquid remains!).
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-2">
            <span className="text-[10px] font-mono text-cyan-300 uppercase font-bold">
              Henry’s Law Gas Dissolution (P = K_H · x)
            </span>
            <div className="text-sm font-mono font-bold text-white">
              O₂ in 298 K water (p_O2 = 0.21 bar, K_H = 43400 bar) → x(O₂) ≈ {o2Henry.toExponential(2)}
            </div>
            <p className="text-[11px] text-white/65">
              Raising T lowers gas solubility (raising K_H), whereas lowering T or boosting gas pressure dissolves more gas.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── 2. Water Kw(T) & Exact Weak/Dilute Acid–Base pH Simulator ─────────────────
export function AcidBaseAndWaterPhVisualizer() {
  const [selectedKwIdx, setSelectedKwIdx] = useState<number>(2); // 25 C
  const [selectedAcidIdx, setSelectedAcidIdx] = useState<number>(2); // CH3COOH
  const [concExp, setConcExp] = useState<number>(-2); // 10^-2 M

  const kwRow = VALIDATED_KW_TABLE[selectedKwIdx] || VALIDATED_KW_TABLE[2];
  const concM = Math.pow(10, concExp);
  const weakBenchmark = COMMON_ACID_BASE_BENCHMARKS[selectedAcidIdx] || COMMON_ACID_BASE_BENCHMARKS[2];

  const weakRes = useMemo(
    () => computeWeakAcidPH(concM, weakBenchmark.K_298, kwRow.Kw),
    [concM, weakBenchmark.K_298, kwRow.Kw]
  );

  const ultraDiluteStrong = useMemo(
    () => computeStrongAcidPH(1e-8, kwRow.Kw),
    [kwRow.Kw]
  );

  return (
    <div className="rounded-2xl border border-white/10 bg-[#080C1F] p-4 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-purple-500/15 border border-purple-500/30 text-purple-400">
            <Droplets className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Water Autoionization Kw(T) &amp; Exact Weak/Dilute pH Solver
            </h4>
            <p className="text-[11px] text-white/50">
              See neutral pH shift below 7 when T rises and compare √(Ka·C) vs exact quadratic + water autoionization
            </p>
          </div>
        </div>
      </div>

      {/* Kw(T) strip */}
      <div className="space-y-1.5">
        <span className="text-[10px] font-mono text-white/50 uppercase font-bold">
          Select Water Temperature (Endothermic H₂O + H₂O ⇌ H₃O⁺ + OH⁻)
        </span>
        <div className="flex flex-wrap gap-1.5">
          {VALIDATED_KW_TABLE.map((row, idx) => (
            <button
              key={row.tempC}
              onClick={() => setSelectedKwIdx(idx)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold cursor-pointer transition border ${
                idx === selectedKwIdx
                  ? 'bg-purple-500/20 border-purple-400 text-purple-200'
                  : 'bg-white/5 border-white/10 text-white/60 hover:text-white'
              }`}
            >
              {row.tempC} °C (neutral pH = {row.neutralPH.toFixed(2)})
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
        <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-3">
          <span className="text-[10px] font-mono text-cyan-300 uppercase font-bold">
            Weak Electrolyte &amp; Concentration Explorer (C = {concM.toExponential(1)} M)
          </span>
          <div className="flex flex-wrap gap-1.5">
            {COMMON_ACID_BASE_BENCHMARKS.slice(0, 4).map((b, idx) => (
              <button
                key={b.formula}
                onClick={() => setSelectedAcidIdx(idx)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-mono cursor-pointer border ${
                  idx === selectedAcidIdx
                    ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300 font-bold'
                    : 'bg-white/5 border-white/10 text-white/60'
                }`}
              >
                {b.formula} (pKa {b.pK})
              </button>
            ))}
          </div>
          <label className="space-y-1 block">
            <span className="text-[10px] font-mono text-white/50 block">
              Initial Concentration 10^({concExp.toFixed(1)}) M = {concM.toExponential(2)} M
            </span>
            <input
              type="range"
              min={-7}
              max={0}
              step={0.5}
              value={concExp}
              onChange={(e) => setConcExp(Number(e.target.value))}
              className="w-full accent-cyan-400"
            />
          </label>
        </div>

        <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-2 font-mono">
          <div className="flex justify-between">
            <span className="text-white/60">Naive Ostwald √(Ka·C) pH:</span>
            <span className="text-amber-300 font-bold">{weakRes.approxPH.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-white/60">Exact Quadratic + Water pH:</span>
            <span className="text-emerald-300 font-bold">{weakRes.exactWithWaterPH.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-white/60">Ionization α (%):</span>
            <span className="text-cyan-300 font-bold">
              {weakRes.alphaPct.toFixed(1)}% ({weakRes.fivePercentValid ? '5% approx OK' : 'Use exact quadratic!'})
            </span>
          </div>
          <div className="pt-2 border-t border-white/10 text-[10px] font-sans text-rose-300 flex items-start gap-1.5">
            <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
            <span>
              Benchmark Trap: 10⁻⁸ M HCl at {kwRow.tempC} °C has exact pH ={' '}
              <strong>{ultraDiluteStrong.pH.toFixed(2)}</strong> (acidic relative to neutral{' '}
              {kwRow.neutralPH.toFixed(2)}), NEVER alkaline pH 8!
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── 3. Salt Hydrolysis, Buffer Capacity (β) & Acid–Base Indicator Studio ──────
export function HydrolysisAndBufferVisualizer() {
  const [subTab, setSubTab] = useState<'buffer' | 'hydrolysis'>('buffer');
  const [bufMode, setBufMode] = useState<'acidic' | 'basic'>('acidic');
  const [nWeak, setNWeak] = useState<number>(0.1);
  const [nConj, setNConj] = useState<number>(0.1);
  const [addedAcid, setAddedAcid] = useState<number>(0);
  const [saltClass, setSaltClass] = useState<SaltClass>('WASB');

  const pKVal = bufMode === 'acidic' ? 4.74 : 4.74;
  const bufferState = useMemo(
    () =>
      computeBufferState({
        mode: bufMode,
        nWeak_mol: nWeak,
        nConj_mol: nConj,
        pK: pKVal,
        volume_L: 1,
        addedStrongAcid_mol: addedAcid >= 0 ? addedAcid : 0,
        addedStrongBase_mol: addedAcid < 0 ? -addedAcid : 0,
      }),
    [bufMode, nWeak, nConj, pKVal, addedAcid]
  );

  const hydroRes = useMemo(
    () =>
      computeSaltHydrolysisPH({
        saltClass,
        C_M: 0.1,
        Ka: 1.8e-5,
        Kb: 1.8e-5,
        Ka2: 4.7e-11,
      }),
    [saltClass]
  );

  return (
    <div className="rounded-2xl border border-white/10 bg-[#080C1F] p-4 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400">
            <FlaskConical className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Buffer Solutions (Henderson–Hasselbalch), Capacity β &amp; Salt Hydrolysis
            </h4>
            <p className="text-[11px] text-white/50">
              Inject H⁺ or OH⁻ to watch buffer resistance vs exhaustion, or classify salt hydrolysis pH &amp; indicators
            </p>
          </div>
        </div>

        <div className="flex bg-white/5 p-1 rounded-xl border border-white/10 self-start">
          <button
            onClick={() => setSubTab('buffer')}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-bold cursor-pointer transition ${
              subTab === 'buffer' ? 'bg-emerald-500/20 text-emerald-300' : 'text-white/50 hover:text-white'
            }`}
          >
            Buffers &amp; Capacity
          </button>
          <button
            onClick={() => setSubTab('hydrolysis')}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-bold cursor-pointer transition ${
              subTab === 'hydrolysis' ? 'bg-amber-500/20 text-amber-300' : 'text-white/50 hover:text-white'
            }`}
          >
            Hydrolysis &amp; Indicators
          </button>
        </div>
      </div>

      {subTab === 'buffer' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-3">
            <div className="flex gap-2">
              <button
                onClick={() => setBufMode('acidic')}
                className={`flex-1 py-1.5 rounded-lg font-mono text-[11px] font-bold border cursor-pointer ${
                  bufMode === 'acidic'
                    ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300'
                    : 'bg-white/5 border-white/10 text-white/60'
                }`}
              >
                Acidic (CH₃COOH / CH₃COO⁻)
              </button>
              <button
                onClick={() => setBufMode('basic')}
                className={`flex-1 py-1.5 rounded-lg font-mono text-[11px] font-bold border cursor-pointer ${
                  bufMode === 'basic'
                    ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300'
                    : 'bg-white/5 border-white/10 text-white/60'
                }`}
              >
                Basic (NH₃ / NH₄⁺)
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <label className="space-y-1">
                <span className="text-[10px] font-mono text-white/50 block">Weak mol: {nWeak.toFixed(2)}</span>
                <input
                  type="range"
                  min={0.02}
                  max={0.3}
                  step={0.02}
                  value={nWeak}
                  onChange={(e) => setNWeak(Number(e.target.value))}
                  className="w-full accent-emerald-400"
                />
              </label>
              <label className="space-y-1">
                <span className="text-[10px] font-mono text-white/50 block">Salt mol: {nConj.toFixed(2)}</span>
                <input
                  type="range"
                  min={0.02}
                  max={0.3}
                  step={0.02}
                  value={nConj}
                  onChange={(e) => setNConj(Number(e.target.value))}
                  className="w-full accent-cyan-400"
                />
              </label>
            </div>
            <label className="space-y-1 block">
              <span className="text-[10px] font-mono text-amber-300 block">
                Added Strong Base (−) / Strong Acid (+): {addedAcid > 0 ? `+${addedAcid.toFixed(2)} H⁺` : addedAcid < 0 ? `+${(-addedAcid).toFixed(2)} OH⁻` : '0.00 mol'}
              </span>
              <input
                type="range"
                min={-0.15}
                max={0.15}
                step={0.01}
                value={addedAcid}
                onChange={(e) => setAddedAcid(Number(e.target.value))}
                className="w-full accent-amber-400"
              />
            </label>
          </div>

          <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-2 font-mono">
            <div className="flex items-center justify-between">
              <span className="text-[10px] text-white/40 uppercase">Active Regime</span>
              <span
                className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                  bufferState.exhausted ? 'bg-rose-500/20 text-rose-300' : 'bg-emerald-500/20 text-emerald-300'
                }`}
              >
                {bufferState.regime.replace(/_/g, ' ').toUpperCase()}
              </span>
            </div>
            <div className="text-2xl font-bold text-white">pH = {bufferState.pH.toFixed(2)}</div>
            <div className="text-[11px] text-cyan-300">
              Buffer Capacity β = {bufferState.bufferCapacityBeta.toFixed(3)} · Peak at [Salt]/[Weak] = 1
            </div>
            <p className="text-[11px] font-sans text-white/65">{bufferState.message}</p>
          </div>
        </div>
      )}

      {subTab === 'hydrolysis' && (
        <div className="space-y-4 text-xs">
          <div className="flex flex-wrap gap-1.5">
            {(['SASB', 'WASB', 'SAWB', 'WAWB', 'AMPHIPROTIC'] as SaltClass[]).map((sc) => (
              <button
                key={sc}
                onClick={() => setSaltClass(sc)}
                className={`px-3 py-1 rounded-lg font-mono font-bold cursor-pointer border ${
                  saltClass === sc
                    ? 'bg-amber-500/20 border-amber-400 text-amber-300'
                    : 'bg-white/5 border-white/10 text-white/60'
                }`}
              >
                {sc}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="p-3.5 rounded-xl bg-[#050816] border border-white/10 space-y-1.5 font-mono">
              <div className="text-white/50 text-[10px] uppercase">0.1 M Salt at 25 °C</div>
              <div className="text-lg font-bold text-amber-300">
                pH = {hydroRes.pH.toFixed(2)} ({hydroRes.classification})
              </div>
              <div className="text-[11px] text-cyan-300">
                Kh = {hydroRes.Kh !== null ? hydroRes.Kh.toExponential(2) : 'None'}
                {hydroRes.degreeHydrolysisPct !== null ? ` · h = ${hydroRes.degreeHydrolysisPct.toFixed(3)}%` : ''}
              </div>
              <p className="text-[11px] font-sans text-white/65">{hydroRes.equation}</p>
            </div>

            <div className="p-3.5 rounded-xl bg-[#050816] border border-white/10 space-y-1.5">
              <span className="text-[10px] font-mono text-white/40 uppercase font-bold">
                Titration Indicator Benchmarks
              </span>
              {INDICATOR_PH_RANGES.map((ind) => (
                <div key={ind.indicator} className="text-[11px] flex justify-between gap-2 text-white/75">
                  <strong className="text-emerald-300">{ind.indicator} ({ind.range})</strong>
                  <span className="text-white/55 truncate">{ind.idealTitration}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── 4. Solubility Equilibria (Ksp), Common-Ion Effect & Qsp Mixing ───────────
export function SolubilityKspAndCommonIonVisualizer() {
  const [selectedSaltIdx, setSelectedSaltIdx] = useState<number>(2); // Ag2CrO4
  const [commonIonM, setCommonIonM] = useState<number>(0.1);
  const [mixAgConc, setMixAgConc] = useState<number>(0.002);

  const activeSalt = SPARINGLY_SOLUBLE_SALTS_BENCHMARKS[selectedSaltIdx] || SPARINGLY_SOLUBLE_SALTS_BENCHMARKS[0];
  const pureWaterS = useMemo(
    () => computePureWaterMolarSolubility(activeSalt.Ksp_298, activeSalt.m, activeSalt.n),
    [activeSalt]
  );
  const commonIonRes = useMemo(
    () => computeCommonIonSolubility(activeSalt.Ksp_298, commonIonM, activeSalt.m, activeSalt.n),
    [activeSalt, commonIonM]
  );
  const precipCheck = useMemo(
    () =>
      predictSymmetricABPrecipitation({
        C_A: mixAgConc,
        V_A_L: 0.05,
        C_B: 0.002,
        V_B_L: 0.05,
        Ksp: 1.8e-10,
      }),
    [mixAgConc]
  );

  return (
    <div className="rounded-2xl border border-white/10 bg-[#080C1F] p-4 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Solubility Product (Ksp), Common-Ion Suppression &amp; Qsp Mixing Studio
            </h4>
            <p className="text-[11px] text-white/50">
              Compare stoichiometries (AgCl vs Ag₂CrO₄), quantify common-ion drop, and predict Qsp &gt; Ksp precipitation
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {SPARINGLY_SOLUBLE_SALTS_BENCHMARKS.map((s, idx) => (
          <button
            key={s.salt}
            onClick={() => setSelectedSaltIdx(idx)}
            className={`px-3 py-1 rounded-xl text-xs font-mono font-bold cursor-pointer transition border ${
              idx === selectedSaltIdx
                ? 'bg-amber-500/20 border-amber-400 text-amber-300'
                : 'bg-white/5 border-white/10 text-white/60 hover:text-white'
            }`}
          >
            {s.salt} ({s.stoichLabel})
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
        <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-2.5 font-mono">
          <div className="flex items-center justify-between">
            <span className="text-white/60">Ksp ({activeSalt.salt}) = {activeSalt.Ksp_298.toExponential(1)}</span>
            <span className="text-emerald-300 font-bold">Pure water s = {pureWaterS.s_M.toExponential(2)} M</span>
          </div>
          <label className="space-y-1 block font-sans">
            <span className="text-[10px] font-mono text-white/50 block">
              Added Common-Anion Concentration: {commonIonM.toFixed(2)} M
            </span>
            <input
              type="range"
              min={0}
              max={0.5}
              step={0.02}
              value={commonIonM}
              onChange={(e) => setCommonIonM(Number(e.target.value))}
              className="w-full accent-amber-400"
            />
          </label>
          <div className="text-sm font-bold text-cyan-300">
            Suppressed s = {commonIonRes.s_exact_M.toExponential(2)} M
          </div>
          <p className="text-[11px] font-sans text-white/65">{activeSalt.note}</p>
        </div>

        <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-2.5 font-mono">
          <span className="text-[10px] text-white/40 uppercase font-bold">
            50 mL AgNO₃ + 50 mL 0.002 M NaCl (Post-Mixing Qsp)
          </span>
          <label className="space-y-1 block font-sans">
            <span className="text-[10px] font-mono text-white/50 block">
              Initial [Ag⁺] before mixing: {mixAgConc.toExponential(1)} M
            </span>
            <input
              type="range"
              min={0.00001}
              max={0.005}
              step={0.0002}
              value={mixAgConc}
              onChange={(e) => setMixAgConc(Number(e.target.value))}
              className="w-full accent-purple-400"
            />
          </label>
          <div className="text-xs text-white/80">
            Diluted Qsp = {precipCheck.Qsp.toExponential(2)} vs Ksp(AgCl) = 1.8e-10
          </div>
          <div className="text-sm font-bold text-emerald-300">
            Status: {precipCheck.status.replace(/_/g, ' ').toUpperCase()}
            {precipCheck.precipitatedConc_M > 0
              ? ` · Precipitated ${precipCheck.precipitatedConc_M.toExponential(2)} M`
              : ''}
          </div>
        </div>
      </div>
    </div>
  );
}
