'use client';

import React, { useState, useMemo } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import {
  computeStoichiometricRates,
  solveInitialRatesOrders,
  evaluateZeroOrder,
  evaluateFirstOrder,
  evaluateSecondOrder,
  computeGasPhaseFirstOrderK,
  inferOrderFromHalfLives,
  computeArrheniusK2,
  computeBoltzmannActivationFraction,
  computeReactionEnthalpyFromBarriers,
  computeCatalysisBoostFactor,
  computeCollisionTheoryRate,
} from './chemKineticsEngine';
import {
  Activity,
  Clock,
  Flame,
  Atom,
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

// ─── 1. Stoichiometric Rates & Initial-Rates Order/Units Studio ───────────────
export function RatesAndOrderSolverVisualizer() {
  const [subTab, setSubTab] = useState<'stoich' | 'orders'>('stoich');
  const [aCoeff, setACoeff] = useState<number>(1);
  const [bCoeff, setBCoeff] = useState<number>(3);
  const [cCoeff, setCCoeff] = useState<number>(2);
  const [rateB, setRateB] = useState<number>(0.06);

  // Initial rates experiment parameters
  const [trialARateMult, setTrialARateMult] = useState<number>(4); // [A] doubles -> rate * mult
  const [trialBRateMult, setTrialBRateMult] = useState<number>(2); // [B] doubles -> rate * mult

  const stoichRates = useMemo(
    () =>
      computeStoichiometricRates({
        a: aCoeff,
        b: bCoeff,
        c: cCoeff,
        d: 1,
        knownRate: rateB,
        knownRole: 'B',
      }),
    [aCoeff, bCoeff, cCoeff, rateB]
  );

  const initialRatesRes = useMemo(
    () =>
      solveInitialRatesOrders(
        { A0: 0.1, B0: 0.1, rate0: 0.01 },
        { A0: 0.2, B0: 0.1, rate0: 0.01 * trialARateMult },
        { A0: 0.1, B0: 0.2, rate0: 0.01 * trialBRateMult }
      ),
    [trialARateMult, trialBRateMult]
  );

  return (
    <div className="rounded-2xl border border-white/10 bg-[#080C1F] p-4 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-cyan-500/15 border border-cyan-500/30 text-cyan-400">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Stoichiometric Reaction Rates &amp; Initial-Rates Order Solver
            </h4>
            <p className="text-[11px] text-white/50">
              Couple −(1/a)d[A]/dt = +(1/c)d[C]/dt or deduce reaction order n and k units from initial rates
            </p>
          </div>
        </div>

        <div className="flex bg-white/5 p-1 rounded-xl border border-white/10 self-start">
          <button
            onClick={() => setSubTab('stoich')}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-bold cursor-pointer transition ${
              subTab === 'stoich' ? 'bg-cyan-500/20 text-cyan-300' : 'text-white/50 hover:text-white'
            }`}
          >
            Stoich Rates
          </button>
          <button
            onClick={() => setSubTab('orders')}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-bold cursor-pointer transition ${
              subTab === 'orders' ? 'bg-emerald-500/20 text-emerald-300' : 'text-white/50 hover:text-white'
            }`}
          >
            Initial-Rates Law
          </button>
        </div>
      </div>

      {subTab === 'stoich' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-3">
            <div className="font-mono font-bold text-cyan-300">
              Reaction: {aCoeff} A + {bCoeff} B → {cCoeff} C (+ D)
            </div>
            <div className="grid grid-cols-3 gap-2">
              <label className="space-y-1">
                <span className="text-[10px] font-mono text-white/50 block">a (A): {aCoeff}</span>
                <input
                  type="range"
                  min={1}
                  max={5}
                  value={aCoeff}
                  onChange={(e) => setACoeff(Number(e.target.value))}
                  className="w-full accent-cyan-400"
                />
              </label>
              <label className="space-y-1">
                <span className="text-[10px] font-mono text-white/50 block">b (B): {bCoeff}</span>
                <input
                  type="range"
                  min={1}
                  max={6}
                  value={bCoeff}
                  onChange={(e) => setBCoeff(Number(e.target.value))}
                  className="w-full accent-amber-400"
                />
              </label>
              <label className="space-y-1">
                <span className="text-[10px] font-mono text-white/50 block">c (C): {cCoeff}</span>
                <input
                  type="range"
                  min={1}
                  max={5}
                  value={cCoeff}
                  onChange={(e) => setCCoeff(Number(e.target.value))}
                  className="w-full accent-emerald-400"
                />
              </label>
            </div>
            <label className="space-y-1 block">
              <span className="text-[10px] font-mono text-white/50 block">
                Given Disappearance −d[B]/dt = {rateB.toFixed(3)} mol L⁻¹ s⁻¹
              </span>
              <input
                type="range"
                min={0.01}
                max={0.2}
                step={0.01}
                value={rateB}
                onChange={(e) => setRateB(Number(e.target.value))}
                className="w-full accent-amber-400"
              />
            </label>
          </div>

          <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-2 font-mono">
            <div className="text-sm font-bold text-white">
              Overall Normalized Rate r = {stoichRates.rateOverall.toFixed(4)} mol L⁻¹ s⁻¹
            </div>
            <div className="text-xs text-cyan-300">−d[A]/dt = {stoichRates.disappearanceA.toFixed(4)} mol L⁻¹ s⁻¹</div>
            <div className="text-xs text-emerald-300">+d[C]/dt = {stoichRates.appearanceC.toFixed(4)} mol L⁻¹ s⁻¹</div>
            <p className="text-[10px] font-sans text-white/60">
              Reaction rate r is unique (positive), whereas individual appearance/disappearance speeds scale by stoichiometric ratios!
            </p>
          </div>
        </div>
      )}

      {subTab === 'orders' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-3">
            <label className="space-y-1 block">
              <span className="text-[10px] font-mono text-white/50 block">
                Doubling [A] alone (0.1 → 0.2 M) multiplies initial rate by: {trialARateMult}×
              </span>
              <div className="flex gap-1.5">
                {[1, 2, 4].map((m) => (
                  <button
                    key={m}
                    onClick={() => setTrialARateMult(m)}
                    className={`px-3 py-1 rounded-lg font-mono text-xs cursor-pointer border ${
                      trialARateMult === m
                        ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300 font-bold'
                        : 'bg-white/5 border-white/10 text-white/60'
                    }`}
                  >
                    {m}×
                  </button>
                ))}
              </div>
            </label>

            <label className="space-y-1 block">
              <span className="text-[10px] font-mono text-white/50 block">
                Doubling [B] alone (0.1 → 0.2 M) multiplies initial rate by: {trialBRateMult}×
              </span>
              <div className="flex gap-1.5">
                {[1, 2, 4].map((m) => (
                  <button
                    key={m}
                    onClick={() => setTrialBRateMult(m)}
                    className={`px-3 py-1 rounded-lg font-mono text-xs cursor-pointer border ${
                      trialBRateMult === m
                        ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300 font-bold'
                        : 'bg-white/5 border-white/10 text-white/60'
                    }`}
                  >
                    {m}×
                  </button>
                ))}
              </div>
            </label>
          </div>

          <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-2 font-mono">
            <div className="text-base font-bold text-emerald-300">
              Rate Law: r = k [A]^{initialRatesRes.orderX} [B]^{initialRatesRes.orderY} (Order = {initialRatesRes.overallOrder})
            </div>
            <div className="text-xs text-cyan-300">
              k = {initialRatesRes.k.toFixed(3)} {initialRatesRes.unitString}
            </div>
            <p className="text-[10px] font-sans text-white/65">
              Notice units of k shift automatically with overall order n (`mol^(1−n) L^(n−1) s⁻¹`)!
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── 2. Integrated Rate Equations (0th, 1st, 2nd), Gas-Phase & Half-Life ─────
export function IntegratedRateLawsVisualizer() {
  const [orderTab, setOrderTab] = useState<0 | 1 | 2>(1);
  const [r0, setR0] = useState<number>(1.0);
  const [kVal, setKVal] = useState<number>(0.05);
  const [timeS, setTimeS] = useState<number>(20);
  const [pTotalGas, setPTotalGas] = useState<number>(0.75); // p_i = 0.50 atm

  const zeroRes = useMemo(() => evaluateZeroOrder({ R0: r0, k: kVal, t: timeS }), [r0, kVal, timeS]);
  const firstRes = useMemo(() => evaluateFirstOrder({ R0: r0, k: kVal, t: timeS }), [r0, kVal, timeS]);
  const secondRes = useMemo(() => evaluateSecondOrder({ R0: r0, k: kVal, t: timeS }), [r0, kVal, timeS]);
  const gasKRes = useMemo(
    () => computeGasPhaseFirstOrderK({ pInitial: 0.5, pTotalAtT: pTotalGas, t: 100, productGasCoeffSum: 2 }),
    [pTotalGas]
  );
  const orderFromHalf = useMemo(
    () => inferOrderFromHalfLives({ R0_1: 1, tHalf_1: 10, R0_2: 2, tHalf_2: orderTab === 0 ? 20 : orderTab === 1 ? 10 : 5 }),
    [orderTab]
  );

  const activeRt = orderTab === 0 ? zeroRes.R_t : orderTab === 1 ? firstRes.R_t : secondRes.R_t;
  const activeTHalf = orderTab === 0 ? zeroRes.halfLife : orderTab === 1 ? firstRes.halfLife : secondRes.halfLife;

  return (
    <div className="rounded-2xl border border-white/10 bg-[#080C1F] p-4 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Integrated Rate Laws (0th, 1st, 2nd), Half-Life Scaling &amp; Gas Pressure Monitoring
            </h4>
            <p className="text-[11px] text-white/50">
              Compare linear vs exponential vs inverse decay and half-life t₁/₂ ∝ [R]₀^(1−n)
            </p>
          </div>
        </div>

        <div className="flex bg-white/5 p-1 rounded-xl border border-white/10 self-start">
          {([0, 1, 2] as const).map((ord) => (
            <button
              key={ord}
              onClick={() => setOrderTab(ord)}
              className={`px-3 py-1 rounded-lg text-xs font-mono font-bold cursor-pointer transition ${
                orderTab === ord ? 'bg-emerald-500/20 text-emerald-300' : 'text-white/50 hover:text-white'
              }`}
            >
              Order n = {ord}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
        <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-3">
          <div className="grid grid-cols-3 gap-2">
            <label className="space-y-1">
              <span className="text-[10px] font-mono text-white/50 block">[R]₀: {r0.toFixed(1)} M</span>
              <input
                type="range"
                min={0.5}
                max={2.5}
                step={0.5}
                value={r0}
                onChange={(e) => setR0(Number(e.target.value))}
                className="w-full accent-cyan-400"
              />
            </label>
            <label className="space-y-1">
              <span className="text-[10px] font-mono text-white/50 block">k: {kVal.toFixed(2)}</span>
              <input
                type="range"
                min={0.01}
                max={0.2}
                step={0.01}
                value={kVal}
                onChange={(e) => setKVal(Number(e.target.value))}
                className="w-full accent-emerald-400"
              />
            </label>
            <label className="space-y-1">
              <span className="text-[10px] font-mono text-white/50 block">t: {timeS} s</span>
              <input
                type="range"
                min={0}
                max={60}
                step={2}
                value={timeS}
                onChange={(e) => setTimeS(Number(e.target.value))}
                className="w-full accent-amber-400"
              />
            </label>
          </div>

          <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 font-mono text-[11px] space-y-1">
            <div>Remaining [R]_t = <strong className="text-cyan-300">{activeRt.toFixed(3)} M</strong></div>
            <div>Half-Life t₁/₂ = <strong className="text-emerald-300">{activeTHalf.toFixed(2)} s</strong></div>
            <div className="text-amber-300">
              Inferred order when doubling [R]₀: n = {orderFromHalf.orderN}
              {orderTab === 1 && ` · t₉₉.₉% = ${firstRes.timeForPercent(99.9).toFixed(1)} s (≈10 t₁/₂)`}
            </div>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-2.5 font-mono">
          <span className="text-[10px] text-purple-300 uppercase font-bold">
            1st-Order Gas Phase: A(g) → B(g) + C(g) (Initial p_i = 0.50 atm at t = 100 s)
          </span>
          <label className="space-y-1 block font-sans">
            <span className="text-[10px] font-mono text-white/50 block">
              Measured Total Pressure p_t: {pTotalGas.toFixed(2)} atm (max &lt; 1.00 atm)
            </span>
            <input
              type="range"
              min={0.55}
              max={0.95}
              step={0.05}
              value={pTotalGas}
              onChange={(e) => setPTotalGas(Number(e.target.value))}
              className="w-full accent-purple-400"
            />
          </label>
          <div className="text-xs text-white/80">p_A(t) = 2 p_i − p_t = {gasKRes.pA_at_t.toFixed(2)} atm</div>
          <div className="text-sm font-bold text-purple-300">
            k = {gasKRes.k.toExponential(2)} s⁻¹ · t₁/₂ = {gasKRes.halfLife.toFixed(1)} s
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── 3. Boltzmann Energy Distribution & Arrhenius Two-T / ΔH Studio ────────────
export function ArrheniusAndBoltzmannVisualizer() {
  const [eaKj, setEaKj] = useState<number>(52);
  const [t1K, setT1K] = useState<number>(298);
  const [t2K, setT2K] = useState<number>(308);
  const [eaBackward, setEaBackward] = useState<number>(92);

  const fracT1 = useMemo(() => computeBoltzmannActivationFraction(eaKj, t1K), [eaKj, t1K]);
  const fracT2 = useMemo(() => computeBoltzmannActivationFraction(eaKj, t2K), [eaKj, t2K]);
  const rateRatio = useMemo(
    () => computeArrheniusK2({ k1: 1, T1_K: t1K, T2_K: t2K, Ea_kJ_mol: eaKj }),
    [t1K, t2K, eaKj]
  );
  const deltaHInfo = useMemo(
    () => computeReactionEnthalpyFromBarriers(eaKj, eaBackward),
    [eaKj, eaBackward]
  );

  return (
    <div className="rounded-2xl border border-white/10 bg-[#080C1F] p-4 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400">
            <Flame className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Maxwell–Boltzmann Tail, Arrhenius k₂/k₁ Ratio &amp; Barrier ΔH Studio
            </h4>
            <p className="text-[11px] text-white/50">
              See why a +10 K step multiplies rate ~2–3× via exp(−E_a/RT) rather than molecular speed √T
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
        <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-3">
          <label className="space-y-1 block">
            <span className="text-[10px] font-mono text-amber-300 block">
              Forward Activation Energy E_a,f: {eaKj} kJ/mol (Δ_r H uses E_a,b = {eaBackward} kJ/mol)
            </span>
            <input
              type="range"
              min={15}
              max={120}
              step={5}
              value={eaKj}
              onChange={(e) => setEaKj(Number(e.target.value))}
              className="w-full accent-amber-400"
            />
          </label>
          <div className="grid grid-cols-2 gap-2.5">
            <label className="space-y-1">
              <span className="text-[10px] font-mono text-white/50 block">T₁: {t1K} K</span>
              <input
                type="range"
                min={250}
                max={350}
                step={5}
                value={t1K}
                onChange={(e) => setT1K(Math.min(t2K - 1, Number(e.target.value)))}
                className="w-full accent-cyan-400"
              />
            </label>
            <label className="space-y-1">
              <span className="text-[10px] font-mono text-white/50 block">T₂: {t2K} K</span>
              <input
                type="range"
                min={260}
                max={450}
                step={5}
                value={t2K}
                onChange={(e) => setT2K(Math.max(t1K + 1, Number(e.target.value)))}
                className="w-full accent-emerald-400"
              />
            </label>
          </div>
          <label className="space-y-1 block">
            <span className="text-[10px] font-mono text-white/50 block">Reverse E_a,b: {eaBackward} kJ/mol</span>
            <input
              type="range"
              min={20}
              max={150}
              step={5}
              value={eaBackward}
              onChange={(e) => setEaBackward(Number(e.target.value))}
              className="w-full accent-purple-400"
            />
          </label>
        </div>

        <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-2.5 font-mono">
          <div className="text-xl font-bold text-amber-300">
            Rate Ratio k₂({t2K} K) / k₁({t1K} K) = {rateRatio.toFixed(2)}×
          </div>
          <div className="text-[11px] text-cyan-300">
            Active Boltzmann Fraction exp(−E_a/RT): {fracT1.toExponential(2)} → {fracT2.toExponential(2)}
          </div>
          <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-[11px] text-emerald-300">
            Δ_r H = E_a,f − E_a,b = {deltaHInfo.deltaH_kJ_mol} kJ/mol ({deltaHInfo.thermicity.toUpperCase()})
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── 4. Catalysis Barrier Lowering & Hard-Sphere Collision Theory (P·Z_AB) ──────
export function CatalysisAndCollisionTheoryVisualizer() {
  const [deltaEaCat, setDeltaEaCat] = useState<number>(20);
  const [stericP, setStericP] = useState<number>(0.15);
  const [tempK, setTempK] = useState<number>(298);

  const catRes = useMemo(() => computeCatalysisBoostFactor(deltaEaCat, tempK), [deltaEaCat, tempK]);
  const colRes = useMemo(
    () =>
      computeCollisionTheoryRate({
        stericP,
        Z_AB: 1e11,
        Ea_kJ_mol: 55 - deltaEaCat,
        T_K: tempK,
      }),
    [stericP, deltaEaCat, tempK]
  );

  return (
    <div className="rounded-2xl border border-white/10 bg-[#080C1F] p-4 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-purple-500/15 border border-purple-500/30 text-purple-400">
            <Atom className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Catalytic Barrier Lowering &amp; Collision Theory (k = P Z_AB e^(−E_a/RT))
            </h4>
            <p className="text-[11px] text-white/50">
              See why lowering E_a by 20 kJ/mol accelerates k ~3000× while preserving K = k_f/k_b and Δ_r H
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
        <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-3">
          <label className="space-y-1 block">
            <span className="text-[10px] font-mono text-purple-300 block">
              Catalyst Barrier Drop ΔE_a (from 55 kJ/mol): −{deltaEaCat} kJ/mol
            </span>
            <input
              type="range"
              min={0}
              max={40}
              step={2}
              value={deltaEaCat}
              onChange={(e) => setDeltaEaCat(Number(e.target.value))}
              className="w-full accent-purple-400"
            />
          </label>
          <div className="grid grid-cols-2 gap-2.5">
            <label className="space-y-1">
              <span className="text-[10px] font-mono text-white/50 block">Steric Factor P: {stericP.toFixed(2)}</span>
              <input
                type="range"
                min={0.01}
                max={1.0}
                step={0.05}
                value={stericP}
                onChange={(e) => setStericP(Number(e.target.value))}
                className="w-full accent-emerald-400"
              />
            </label>
            <label className="space-y-1">
              <span className="text-[10px] font-mono text-white/50 block">Temp T: {tempK} K</span>
              <input
                type="range"
                min={250}
                max={500}
                step={10}
                value={tempK}
                onChange={(e) => setTempK(Number(e.target.value))}
                className="w-full accent-amber-400"
              />
            </label>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-2.5 font-mono">
          <div className="text-lg font-bold text-purple-300">
            Catalyst Rate Boost = {catRes.speedupFactor > 1e6 ? `10^${catRes.log10Speedup.toFixed(1)}` : catRes.speedupFactor.toFixed(0)}×
          </div>
          <div className="text-[11px] text-cyan-300">
            Effective Rate Constant k = P Z_AB e^(−E_a/RT) = {colRes.k.toExponential(2)} (A_eff = {colRes.A_effective.toExponential(1)})
          </div>
          <p className="text-[10px] font-sans text-white/70 leading-relaxed">
            Both forward AND backward barriers drop by ΔE_a identically → equilibrium constant K and reaction Δ_r G / Δ_r H stay STRICTLY UNCHANGED!
          </p>
        </div>
      </div>
    </div>
  );
}

export { AlertTriangle };
