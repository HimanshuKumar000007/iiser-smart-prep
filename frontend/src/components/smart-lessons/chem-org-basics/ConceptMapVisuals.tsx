'use client';

import React, { useState, useMemo } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import {
  CARBON_HYBRIDISATIONS,
  countSigmaPiBonds,
  computeIHD,
  IUPAC_PRIORITY_TABLE,
  resolvePolyfunctionalNameParts,
  countAlphaHydrogensAlkeneOrCation,
  computeRetentionFactorRf,
  computeLiebigCHPercent,
  computeDumasNitrogenPercent,
  computeKjeldahlNitrogenPercent,
  computeCariusHalogenPercent,
  computeCariusSulfurPercent,
  computeEmpiricalFormulaFromPercents,
} from './chemOrgBasicsEngine';
import {
  Atom,
  GitBranch,
  Filter,
  FlaskConical,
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

// ─── 1. Carbon Hybridisation, σ/π, IHD & IUPAC Priority Explorer ───────────────
export function HybridisationAndIhdVisualizer() {
  const [subTab, setSubTab] = useState<'hybrid' | 'ihd' | 'iupac'>('hybrid');
  const [hybIdx, setHybIdx] = useState<number>(0);
  const [cCount, setCCount] = useState<number>(6);
  const [hCount, setHCount] = useState<number>(6);
  const [nCount, setNCount] = useState<number>(0);
  const [xCount, setXCount] = useState<number>(0);
  const [pri1, setPri1] = useState<number>(1);
  const [pri2, setPri2] = useState<number>(9);

  const hyb = CARBON_HYBRIDISATIONS[hybIdx] || CARBON_HYBRIDISATIONS[0];
  const benzeneBonds = useMemo(
    () => countSigmaPiBonds({ singleBonds: 9, doubleBonds: 3, tripleBonds: 0 }),
    []
  );
  const ihdRes = useMemo(
    () => computeIHD({ C: cCount, H: hCount, N: nCount, X: xCount }),
    [cCount, hCount, nCount, xCount]
  );
  const resolvedIupac = useMemo(
    () => resolvePolyfunctionalNameParts(pri1, pri2),
    [pri1, pri2]
  );

  return (
    <div className="rounded-2xl border border-white/10 bg-[#080C1F] p-4 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-cyan-500/15 border border-cyan-500/30 text-cyan-400">
            <Atom className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Hybridisation Geometry, Degree of Unsaturation (IHD) &amp; IUPAC Hierarchy
            </h4>
            <p className="text-[11px] text-white/50">
              Inspect sp³/sp²/sp s-character trends, calculate rings + π bonds (IHD), or pair IUPAC groups
            </p>
          </div>
        </div>

        <div className="flex flex-wrap bg-white/5 p-1 rounded-xl border border-white/10 self-start">
          {(['hybrid', 'ihd', 'iupac'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setSubTab(t)}
              className={`px-3 py-1 rounded-lg text-xs font-mono font-bold cursor-pointer transition ${
                subTab === t ? 'bg-cyan-500/20 text-cyan-300' : 'text-white/50 hover:text-white'
              }`}
            >
              {t === 'hybrid' ? 'sp³ / sp² / sp' : t === 'ihd' ? 'IHD / DBE' : 'IUPAC Priority'}
            </button>
          ))}
        </div>
      </div>

      {subTab === 'hybrid' && (
        <div className="space-y-4 text-xs">
          <div className="flex flex-wrap gap-2">
            {CARBON_HYBRIDISATIONS.map((h, idx) => (
              <button
                key={h.id}
                onClick={() => setHybIdx(idx)}
                className={`px-3 py-1.5 rounded-xl font-mono font-bold cursor-pointer border ${
                  idx === hybIdx
                    ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300'
                    : 'bg-white/5 border-white/10 text-white/60'
                }`}
              >
                {h.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 font-mono">
            <div className="p-3 rounded-xl bg-[#050816] border border-white/10">
              <span className="text-[10px] text-white/40 block uppercase">Geometry &amp; Angle</span>
              <span className="text-sm font-bold text-cyan-300">{hyb.geometry} ({hyb.bondAngleDeg}°)</span>
            </div>
            <div className="p-3 rounded-xl bg-[#050816] border border-white/10">
              <span className="text-[10px] text-white/40 block uppercase">% s-Char &amp; EN</span>
              <span className="text-sm font-bold text-emerald-300">{hyb.sCharacterPct}% s · χ={hyb.relativeElectronegativity}</span>
            </div>
            <div className="p-3 rounded-xl bg-[#050816] border border-white/10">
              <span className="text-[10px] text-white/40 block uppercase">Bonds (C)</span>
              <span className="text-sm font-bold text-amber-300">{hyb.sigmaCount} σ · {hyb.piCount} π</span>
            </div>
            <div className="p-3 rounded-xl bg-[#050816] border border-white/10">
              <span className="text-[10px] text-white/40 block uppercase">C–C / C–H pm</span>
              <span className="text-sm font-bold text-purple-300">{hyb.ccBondLengthPm} / {hyb.chBondLengthPm} pm</span>
            </div>
          </div>

          <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-[11px] font-mono text-white/75">
            Benchmark check (Benzene C₆H₆): <strong className="text-cyan-300">{benzeneBonds.totalSigma} σ bonds</strong> (6 C–C + 6 C–H? Wait: 9 single + 3 double = 12 σ) and <strong className="text-amber-300">{benzeneBonds.totalPi} π bonds</strong>!
          </div>
        </div>
      )}

      {subTab === 'ihd' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-[#050816] border border-white/10 grid grid-cols-2 gap-2.5">
            <label className="space-y-1">
              <span className="text-[10px] font-mono text-white/50 block">Carbon C: {cCount}</span>
              <input type="range" min={1} max={12} value={cCount} onChange={(e) => setCCount(Number(e.target.value))} className="w-full accent-cyan-400" />
            </label>
            <label className="space-y-1">
              <span className="text-[10px] font-mono text-white/50 block">Hydrogen H: {hCount}</span>
              <input type="range" min={0} max={26} value={hCount} onChange={(e) => setHCount(Number(e.target.value))} className="w-full accent-emerald-400" />
            </label>
            <label className="space-y-1">
              <span className="text-[10px] font-mono text-white/50 block">Nitrogen N: {nCount}</span>
              <input type="range" min={0} max={4} value={nCount} onChange={(e) => setNCount(Number(e.target.value))} className="w-full accent-amber-400" />
            </label>
            <label className="space-y-1">
              <span className="text-[10px] font-mono text-white/50 block">Halogens X: {xCount}</span>
              <input type="range" min={0} max={6} value={xCount} onChange={(e) => setXCount(Number(e.target.value))} className="w-full accent-purple-400" />
            </label>
          </div>

          <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-2 font-mono">
            <div className="text-[10px] text-white/40 uppercase">Formula C{cCount}H{hCount}{nCount > 0 ? `N${nCount}` : ''}{xCount > 0 ? `X${xCount}` : ''} (+ any O ignored)</div>
            <div className="text-xl font-bold text-cyan-300">IHD (DBE) = {ihdRes.ihd}</div>
            <div className="text-[11px] font-sans text-white/70">
              {ihdRes.validEvenParity
                ? `Valid valence parity: molecule contains exactly ${ihdRes.ihd} (rings + π bonds). Note: divalent O and S do NOT alter IHD!`
                : 'Impossible / odd-electron radical valence parity under standard neutral covalent rules!'}
            </div>
          </div>
        </div>
      )}

      {subTab === 'iupac' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-2.5">
            <label className="space-y-1 block">
              <span className="text-[10px] font-mono text-white/50 block">Group A</span>
              <select value={pri1} onChange={(e) => setPri1(Number(e.target.value))} className="w-full px-2.5 py-1.5 rounded-lg bg-black/50 border border-white/15 text-xs text-white">
                {IUPAC_PRIORITY_TABLE.map((g) => (
                  <option key={g.priority} value={g.priority}>#{g.priority} {g.groupName} ({g.formula})</option>
                ))}
              </select>
            </label>
            <label className="space-y-1 block">
              <span className="text-[10px] font-mono text-white/50 block">Group B</span>
              <select value={pri2} onChange={(e) => setPri2(Number(e.target.value))} className="w-full px-2.5 py-1.5 rounded-lg bg-black/50 border border-white/15 text-xs text-white">
                {IUPAC_PRIORITY_TABLE.map((g) => (
                  <option key={g.priority} value={g.priority}>#{g.priority} {g.groupName} ({g.formula})</option>
                ))}
              </select>
            </label>
          </div>

          <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-2 font-mono">
            <div className="text-xs text-white/50 uppercase">Polyfunctional Naming Result</div>
            <div className="text-sm font-bold text-emerald-300">Principal Suffix: {resolvedIupac.principalSuffix}</div>
            <div className="text-sm font-bold text-amber-300">Secondary Prefix: {resolvedIupac.secondaryPrefix}</div>
            <p className="text-[11px] font-sans text-white/65">
              Only ONE functional group (lowest priority rank number) provides the root suffix; all other groups become alphabetical substituents!
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── 2. Reactive Intermediates, α-H Hyperconjugation & Isomerism Studio ───────
export function IsomerismAndElectronicEffectsVisualizer() {
  const [meCount, setMeCount] = useState<number>(3);
  const [etCount, setEtCount] = useState<number>(0);
  const [iprCount, setIprCount] = useState<number>(0);

  const alphaStats = useMemo(
    () => countAlphaHydrogensAlkeneOrCation(meCount, etCount, iprCount),
    [meCount, etCount, iprCount]
  );

  return (
    <div className="rounded-2xl border border-white/10 bg-[#080C1F] p-4 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400">
            <GitBranch className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Hyperconjugation (α-H Canonical Counter) &amp; Electronic Effects Stability Lab
            </h4>
            <p className="text-[11px] text-white/50">
              Count α-C–H hyperconjugative stabilizing forms across carbocations, free radicals &amp; alkenes
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
        <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {[
              { label: '(CH₃)₃C⁺ (3°)', m: 3, e: 0, i: 0 },
              { label: '(CH₃)₂CH⁺ (2°)', m: 2, e: 0, i: 0 },
              { label: 'CH₃CH₂⁺ (1°)', m: 1, e: 0, i: 0 },
              { label: 'CH₃⁺ (0 α-H)', m: 0, e: 0, i: 0 },
            ].map((p) => (
              <button
                key={p.label}
                onClick={() => { setMeCount(p.m); setEtCount(p.e); setIprCount(p.i); }}
                className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-emerald-500/20 border border-white/10 text-[10px] font-mono text-white cursor-pointer"
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-2">
            <label className="space-y-1">
              <span className="text-[10px] font-mono text-white/50 block">–CH₃ (3H): {meCount}</span>
              <input type="range" min={0} max={4} value={meCount} onChange={(e) => setMeCount(Number(e.target.value))} className="w-full accent-emerald-400" />
            </label>
            <label className="space-y-1">
              <span className="text-[10px] font-mono text-white/50 block">–CH₂– (2H): {etCount}</span>
              <input type="range" min={0} max={4} value={etCount} onChange={(e) => setEtCount(Number(e.target.value))} className="w-full accent-cyan-400" />
            </label>
            <label className="space-y-1">
              <span className="text-[10px] font-mono text-white/50 block">–CH– (1H): {iprCount}</span>
              <input type="range" min={0} max={4} value={iprCount} onChange={(e) => setIprCount(Number(e.target.value))} className="w-full accent-amber-400" />
            </label>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-2 font-mono">
          <div className="text-xl font-bold text-emerald-300">
            {alphaStats.alphaHCount} α-Hydrogens → {alphaStats.noBondCanonicalForms} No-Bond Resonance Forms
          </div>
          <p className="text-[11px] font-sans text-white/75 leading-relaxed">
            Stability rule: Resonance (+R / Allyl / Benzyl) typically outweighs Hyperconjugation (+H), which outweighs Inductive (+I). Exception: <strong>(CH₃)₃C⁺</strong> (9 α-H) exceeds CH₂=CH–CH₂⁺ in gas/some aqueous equilibria!
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── 3. Purification Methods & Interactive TLC Plate Rf Simulator ───────────────
export function PurificationAndChromatographyVisualizer() {
  const [dSolute, setDSolute] = useState<number>(3.6);
  const [dSolvent, setDSolvent] = useState<number>(8.0);

  const rfRes = useMemo(
    () => computeRetentionFactorRf(Math.min(dSolute, dSolvent), dSolvent),
    [dSolute, dSolvent]
  );

  const methods = [
    { mix: 'Chloroform (334 K) + Aniline (457 K)', method: 'Simple Distillation (Δb.p. > 25–40 K)' },
    { mix: 'Crude Petroleum / Acetone + Methanol', method: 'Fractional Distillation (small Δb.p.)' },
    { mix: 'Glycerol from spent lye (decomposes at b.p.)', method: 'Distillation Under Reduced Pressure (Vacuum)' },
    { mix: 'Aniline + Water / o- vs p-Nitrophenol', method: 'Steam Distillation (immiscible, steam-volatile)' },
  ];

  return (
    <div className="rounded-2xl border border-white/10 bg-[#080C1F] p-4 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400">
            <Filter className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Purification Separation Selector &amp; TLC Retention Factor (R_f) Lab
            </h4>
            <p className="text-[11px] text-white/50">
              Simulate silica-gel TLC elution distance R_f = d_solute / d_solvent and choose distillation setups
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
        <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-3">
          <label className="space-y-1 block">
            <span className="text-[10px] font-mono text-white/50 block">Solvent Front Distance: {dSolvent.toFixed(1)} cm</span>
            <input type="range" min={5} max={12} step={0.5} value={dSolvent} onChange={(e) => setDSolvent(Number(e.target.value))} className="w-full accent-cyan-400" />
          </label>
          <label className="space-y-1 block">
            <span className="text-[10px] font-mono text-white/50 block">Solute Spot Migration: {Math.min(dSolute, dSolvent).toFixed(1)} cm</span>
            <input type="range" min={0.5} max={dSolvent} step={0.1} value={Math.min(dSolute, dSolvent)} onChange={(e) => setDSolute(Number(e.target.value))} className="w-full accent-amber-400" />
          </label>
          <div className="font-mono text-lg font-bold text-amber-300">R_f = {rfRes.rf.toFixed(2)}</div>
          <p className="text-[11px] text-white/70">{rfRes.adsorptionStrengthNote}</p>
        </div>

        <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-2">
          <span className="text-[10px] font-mono text-amber-300 uppercase font-bold">Classic NCERT Distillation Matches</span>
          {methods.map((m) => (
            <div key={m.mix} className="p-2 rounded-lg bg-white/5 flex flex-col gap-0.5 text-[11px]">
              <span className="text-white font-semibold">{m.mix}</span>
              <span className="text-cyan-300 font-mono text-[10px]">➔ {m.method}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── 4. Lassaigne Qualitative & Quantitative Elemental Analysis Calculator ──────
export function QualitativeAndQuantitativeAnalysisVisualizer() {
  const [subTab, setSubTab] = useState<'quant' | 'lassaigne'>('quant');
  const [sampleMass, setSampleMass] = useState<number>(0.18);
  const [co2Mass, setCo2Mass] = useState<number>(0.264);
  const [h2oMass, setH2oMass] = useState<number>(0.108);
  const [agBrMass, setAgBrMass] = useState<number>(0.141);

  const chRes = useMemo(
    () => computeLiebigCHPercent({ sampleMass_g: sampleMass, co2Mass_g: co2Mass, h2oMass_g: h2oMass }),
    [sampleMass, co2Mass, h2oMass]
  );
  const dumasSample = useMemo(
    () =>
      computeDumasNitrogenPercent({
        sampleMass_g: 0.3,
        collectedVolume_mL: 50,
        totalPressure_mmHg: 715,
        aqueousTension_mmHg: 15,
        temp_K: 300,
      }),
    []
  );
  const kjeldahlSample = useMemo(
    () =>
      computeKjeldahlNitrogenPercent({
        sampleMass_g: 0.5,
        acidMolarity_M: 0.5,
        acidVolumeConsumed_mL: 10,
        acidBasicity: 2,
      }),
    []
  );
  const cariusBr = useMemo(
    () => computeCariusHalogenPercent({ sampleMass_g: 0.15, agXMass_g: agBrMass, halogen: 'Br' }),
    [agBrMass]
  );
  const cariusS = useMemo(
    () => computeCariusSulfurPercent({ sampleMass_g: 0.16, baSO4Mass_g: 0.466 }),
    []
  );
  const empiricalRes = useMemo(
    () =>
      computeEmpiricalFormulaFromPercents({
        pctC: chRes.pctC,
        pctH: chRes.pctH,
        molecularMass_g_mol: 180,
      }),
    [chRes.pctC, chRes.pctH]
  );

  return (
    <div className="rounded-2xl border border-white/10 bg-[#080C1F] p-4 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-purple-500/15 border border-purple-500/30 text-purple-400">
            <FlaskConical className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Lassaigne Sodium Fusion &amp; Quantitative Elemental Analyzer
            </h4>
            <p className="text-[11px] text-white/50">
              Simulate Liebig %C/%H combustion, Empirical Formula inference, Dumas/Kjeldahl %N, and Carius X/S
            </p>
          </div>
        </div>

        <div className="flex bg-white/5 p-1 rounded-xl border border-white/10 self-start">
          <button
            onClick={() => setSubTab('quant')}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-bold cursor-pointer transition ${
              subTab === 'quant' ? 'bg-purple-500/20 text-purple-300' : 'text-white/50 hover:text-white'
            }`}
          >
            Quantitative Calc
          </button>
          <button
            onClick={() => setSubTab('lassaigne')}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-bold cursor-pointer transition ${
              subTab === 'lassaigne' ? 'bg-cyan-500/20 text-cyan-300' : 'text-white/50 hover:text-white'
            }`}
          >
            Lassaigne Tests
          </button>
        </div>
      </div>

      {subTab === 'quant' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-2.5">
            <span className="text-[10px] font-mono text-purple-300 uppercase font-bold">
              Liebig Combustion &amp; Carius Inputs
            </span>
            <label className="space-y-1 block">
              <span className="text-[10px] font-mono text-white/50 block">Sample Mass: {sampleMass.toFixed(2)} g</span>
              <input type="range" min={0.1} max={0.4} step={0.02} value={sampleMass} onChange={(e) => setSampleMass(Number(e.target.value))} className="w-full accent-purple-400" />
            </label>
            <label className="space-y-1 block">
              <span className="text-[10px] font-mono text-white/50 block">CO₂ Absorbed (KOH): {co2Mass.toFixed(3)} g · H₂O (CaCl₂): {h2oMass.toFixed(3)} g</span>
              <input type="range" min={0.1} max={0.5} step={0.01} value={co2Mass} onChange={(e) => setCo2Mass(Number(e.target.value))} className="w-full accent-cyan-400" />
            </label>
            <label className="space-y-1 block">
              <span className="text-[10px] font-mono text-white/50 block">Carius AgBr Mass: {agBrMass.toFixed(3)} g</span>
              <input type="range" min={0.05} max={0.3} step={0.01} value={agBrMass} onChange={(e) => setAgBrMass(Number(e.target.value))} className="w-full accent-amber-400" />
            </label>
          </div>

          <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-2 font-mono">
            <div className="text-sm font-bold text-cyan-300">
              Liebig: C = {chRes.pctC.toFixed(1)}% · H = {chRes.pctH.toFixed(1)}% · O(diff) = {empiricalRes.pctO_used.toFixed(1)}%
            </div>
            <div className="text-xs text-emerald-300 font-bold">
              Inferred Empirical: {empiricalRes.empiricalFormulaString}
              {empiricalRes.molecularFormulaString ? ` · Mol (M=180): ${empiricalRes.molecularFormulaString}` : ''}
            </div>
            <div className="text-[11px] text-white/70 pt-1 border-t border-white/10">
              Benchmarks — Dumas %N (dry P={dumasSample.dryNitrogenPressure_mmHg} mmHg): <strong className="text-amber-300">{dumasSample.pctN.toFixed(1)}%</strong> · Kjeldahl %N: <strong className="text-amber-300">{kjeldahlSample.pctN.toFixed(1)}%</strong> · Carius Br: <strong className="text-purple-300">{cariusBr.pctHalogen.toFixed(1)}%</strong> · S: <strong className="text-purple-300">{cariusS.pctSulfur.toFixed(1)}%</strong>
            </div>
          </div>
        </div>
      )}

      {subTab === 'lassaigne' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          {[
            { el: 'Nitrogen (N)', form: 'NaCN → Prussian Blue Fe₄[Fe(CN)₆]₃', note: 'Boil Na-fusion extract with FeSO₄ + H₂SO₄/FeCl₃.' },
            { el: 'Sulphur (S)', form: 'Na₂S → Violet [Fe(CN)₅NOS]⁴⁻ / Black PbS', note: 'Tested with sodium nitroprusside or acetic acid + lead acetate.' },
            { el: 'N + S Both Present', form: 'NaSCN → Blood-Red [Fe(SCN)]²⁺', note: 'Excess Na breaks SCN⁻ into CN⁻ + S²⁻ so individual tests reappear!' },
            { el: 'Halogens (X)', form: 'NaX + AgNO₃ (after boiling conc. HNO₃!)', note: 'HNO₃ expels HCN & H₂S first so black Ag₂S / white AgCN cannot fake AgCl!' },
          ].map((item) => (
            <div key={item.el} className="p-3.5 rounded-xl bg-[#050816] border border-white/10 space-y-1">
              <div className="font-bold text-cyan-300 font-mono">{item.el}: {item.form}</div>
              <p className="text-[11px] text-white/70">{item.note}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export { AlertTriangle };
