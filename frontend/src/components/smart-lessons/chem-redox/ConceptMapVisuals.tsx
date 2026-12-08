'use client';

import React, { useState, useMemo } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import {
  assignOxidationNumber,
  VERIFIED_REDOX_CLASSIFICATIONS,
  computeRedoxEquivalent,
  computePermanganateFe2Stoichiometry,
  computeSolutionRedoxEquivalence,
  computeStandardCellPotential,
} from './chemRedoxEngine';
import { RedoxEquationVisualizer } from './RedoxEquationVisualizer';
import {
  Calculator,
  GitBranch,
  Scale,
  BatteryCharging,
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

// ─── 1. Oxidation Number Calculator & Structural Exception Solver ──────────────
const OX_PRESETS = [
  { label: 'KMnO₄ (Mn)', formula: 'KMnO4', target: 'Mn', charge: 0 },
  { label: 'K₂Cr₂O₇ (Cr)', formula: 'K2Cr2O7', target: 'Cr', charge: 0 },
  { label: 'H₂O₂ (O peroxide)', formula: 'H2O2', target: 'O', charge: 0 },
  { label: 'KO₂ (O superoxide)', formula: 'KO2', target: 'O', charge: 0 },
  { label: 'OF₂ (O fluoride)', formula: 'OF2', target: 'O', charge: 0 },
  { label: 'NaH (H hydride)', formula: 'NaH', target: 'H', charge: 0 },
  { label: 'Fe₃O₄ (Fe avg)', formula: 'Fe3O4', target: 'Fe', charge: 0 },
  { label: 'S₂O₃²⁻ (S struct)', formula: 'S2O3', target: 'S', charge: -2 },
  { label: 'NH₄NO₃ (N struct)', formula: 'NH4NO3', target: 'N', charge: 0 },
];

export function OxidationNumberAndExceptionVisualizer() {
  const [formula, setFormula] = useState<string>('S2O3');
  const [targetElement, setTargetElement] = useState<string>('S');
  const [charge, setCharge] = useState<number>(-2);

  const oxResult = useMemo(
    () => assignOxidationNumber(formula, targetElement, charge),
    [formula, targetElement, charge]
  );

  return (
    <div className="rounded-2xl border border-white/10 bg-[#080C1F] p-4 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-cyan-500/15 border border-cyan-500/30 text-cyan-400">
            <Calculator className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Oxidation Number, Exception &amp; Structural Site Analyzer
            </h4>
            <p className="text-[11px] text-white/50">
              Test IUPAC charge-balance rules, peroxides/superoxides/OF₂/hydrides, and mixed-site anomalies
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {OX_PRESETS.map((p) => (
          <button
            key={p.label}
            onClick={() => {
              setFormula(p.formula);
              setTargetElement(p.target);
              setCharge(p.charge);
            }}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold cursor-pointer transition border ${
              formula === p.formula && targetElement === p.target && charge === p.charge
                ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300'
                : 'bg-white/5 border-white/10 text-white/60 hover:text-white'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
        <label className="space-y-1">
          <span className="text-[10px] font-mono text-white/50 block">Formula (e.g. KMnO4, Cr2O7)</span>
          <input
            type="text"
            value={formula}
            onChange={(e) => setFormula(e.target.value)}
            className="w-full px-3 py-1.5 rounded-lg bg-[#050816] border border-white/15 font-mono text-white"
          />
        </label>
        <label className="space-y-1">
          <span className="text-[10px] font-mono text-white/50 block">Target Atom (e.g. Mn, S)</span>
          <input
            type="text"
            value={targetElement}
            onChange={(e) => setTargetElement(e.target.value.trim())}
            className="w-full px-3 py-1.5 rounded-lg bg-[#050816] border border-white/15 font-mono text-white"
          />
        </label>
        <label className="space-y-1">
          <span className="text-[10px] font-mono text-white/50 block">Net Ion Charge</span>
          <input
            type="number"
            value={charge}
            onChange={(e) => setCharge(Number(e.target.value) || 0)}
            className="w-full px-3 py-1.5 rounded-lg bg-[#050816] border border-white/15 font-mono text-white"
          />
        </label>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
        <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono text-white/40 uppercase">Resolved Oxidation State</span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/15 text-cyan-300 uppercase">
              {oxResult.status}
            </span>
          </div>
          <div className="text-xl font-bold font-mono text-emerald-300">
            O.N.({targetElement}) = {oxResult.oxidationDisplay}
          </div>
          <div className="space-y-1 font-mono text-[11px] text-amber-300 pt-1">
            {oxResult.equationSteps.map((s, idx) => (
              <div key={idx}>{s}</div>
            ))}
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-2">
          <p className="text-[11px] text-white/80 leading-relaxed">{oxResult.ruleOrExceptionNote}</p>
          {oxResult.siteDetails && (
            <ul className="list-disc pl-4 space-y-0.5 text-[11px] font-mono text-cyan-300">
              {oxResult.siteDetails.map((d, i) => (
                <li key={i}>{d}</li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── 2. Redox Classification & Acidic/Basic Half-Reaction Balancing Studio ─────
export function RedoxTypesAndBalancingVisualizer() {
  const [subTab, setSubTab] = useState<'classify' | 'balance'>('classify');
  const [selectedRxnId, setSelectedRxnId] = useState<string>('h2o2_decomp');
  const [mediumChoice, setMediumChoice] = useState<'acidic' | 'basic'>('acidic');

  const activeRxn = useMemo(
    () =>
      VERIFIED_REDOX_CLASSIFICATIONS.find((r) => r.id === selectedRxnId) ||
      VERIFIED_REDOX_CLASSIFICATIONS[0],
    [selectedRxnId]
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
              Redox Types Classifier &amp; Ion–Electron Balancing Studio
            </h4>
            <p className="text-[11px] text-white/50">
              Contrast displacement/disproportionation/non-redox reactions and verify atom+charge balance
            </p>
          </div>
        </div>

        <div className="flex bg-white/5 p-1 rounded-xl border border-white/10 self-start">
          <button
            onClick={() => setSubTab('classify')}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-bold cursor-pointer transition ${
              subTab === 'classify' ? 'bg-emerald-500/20 text-emerald-300' : 'text-white/50 hover:text-white'
            }`}
          >
            Reaction Types
          </button>
          <button
            onClick={() => setSubTab('balance')}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-bold cursor-pointer transition ${
              subTab === 'balance' ? 'bg-cyan-500/20 text-cyan-300' : 'text-white/50 hover:text-white'
            }`}
          >
            Half-Rxn Balancer
          </button>
        </div>
      </div>

      {subTab === 'classify' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {VERIFIED_REDOX_CLASSIFICATIONS.map((r) => (
              <button
                key={r.id}
                onClick={() => setSelectedRxnId(r.id)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold cursor-pointer transition border ${
                  r.id === activeRxn.id
                    ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300'
                    : 'bg-white/5 border-white/10 text-white/60 hover:text-white'
                }`}
              >
                {r.equation}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-base font-mono font-bold text-white">{activeRxn.equation}</span>
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                    activeRxn.isRedox ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'
                  }`}
                >
                  {activeRxn.isRedox ? `REDOX (${activeRxn.electronsTransferred} e⁻)` : 'NON-REDOX'}
                </span>
              </div>
              <div className="flex flex-wrap gap-1">
                {activeRxn.categories.map((cat) => (
                  <span key={cat} className="px-2 py-0.5 rounded bg-white/5 text-[10px] font-mono text-cyan-300">
                    {cat}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-1.5 font-mono text-[11px]">
              <div>
                Oxidized (e⁻ donor / Reductant <strong className="text-amber-300">{activeRxn.reducingAgent}</strong>):{' '}
                <span className="text-white/80">{activeRxn.oxidizedSpecies}</span>
              </div>
              <div>
                Reduced (e⁻ acceptor / Oxidant <strong className="text-cyan-300">{activeRxn.oxidizingAgent}</strong>):{' '}
                <span className="text-white/80">{activeRxn.reducedSpecies}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {subTab === 'balance' && (
        <div className="space-y-3">
          <div className="flex gap-2">
            <button
              onClick={() => setMediumChoice('acidic')}
              className={`px-3 py-1 rounded-lg text-xs font-mono font-bold border cursor-pointer ${
                mediumChoice === 'acidic'
                  ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300'
                  : 'bg-white/5 border-white/10 text-white/60'
              }`}
            >
              Acidic: MnO₄⁻ + 5 Fe²⁺
            </button>
            <button
              onClick={() => setMediumChoice('basic')}
              className={`px-3 py-1 rounded-lg text-xs font-mono font-bold border cursor-pointer ${
                mediumChoice === 'basic'
                  ? 'bg-purple-500/20 border-purple-400 text-purple-300'
                  : 'bg-white/5 border-white/10 text-white/60'
              }`}
            >
              Basic Disproportionation: 3 Cl₂ + 6 OH⁻
            </button>
          </div>

          {mediumChoice === 'acidic' ? (
            <RedoxEquationVisualizer
              title="Permanganate–Ferrous Titration (Acidic Medium)"
              medium="Acidic (H⁺ / H₂O)"
              oxHalf="5\\mathrm{Fe^{2+}} \\longrightarrow 5\\mathrm{Fe^{3+}} + 5e^-"
              redHalf="\\mathrm{MnO_4^-} + 8\\mathrm{H^+} + 5e^- \\longrightarrow \\mathrm{Mn^{2+}} + 4\\mathrm{H_2O}"
              overallBalanced="\\mathrm{MnO_4^-} + 5\\mathrm{Fe^{2+}} + 8\\mathrm{H^+} \\longrightarrow \\mathrm{Mn^{2+}} + 5\\mathrm{Fe^{3+}} + 4\\mathrm{H_2O}"
              oxChangeLabel="Fe: +2 → +3 (+1 e⁻ × 5)"
              redChangeLabel="Mn: +7 → +2 (−5 e⁻ × 1)"
              reactants={[
                { coeff: 1, charge: -1, atoms: { Mn: 1, O: 4 } },
                { coeff: 5, charge: +2, atoms: { Fe: 1 } },
                { coeff: 8, charge: +1, atoms: { H: 1 } },
              ]}
              products={[
                { coeff: 1, charge: +2, atoms: { Mn: 1 } },
                { coeff: 5, charge: +3, atoms: { Fe: 1 } },
                { coeff: 4, charge: 0, atoms: { H: 2, O: 1 } },
              ]}
            />
          ) : (
            <RedoxEquationVisualizer
              title="Chlorine Disproportionation in Hot Concentrated Alkali"
              medium="Basic (OH⁻ / H₂O)"
              oxHalf="\\mathrm{Cl_2} + 12\\mathrm{OH^-} \\longrightarrow 2\\mathrm{ClO_3^-} + 6\\mathrm{H_2O} + 10e^-"
              redHalf="5\\mathrm{Cl_2} + 10e^- \\longrightarrow 10\\mathrm{Cl^-}"
              overallBalanced="3\\mathrm{Cl_2} + 6\\mathrm{OH^-} \\longrightarrow 5\\mathrm{Cl^-} + \\mathrm{ClO_3^-} + 3\\mathrm{H_2O}"
              oxChangeLabel="Cl: 0 → +5 (−5 e⁻ each Cl)"
              redChangeLabel="Cl: 0 → −1 (+1 e⁻ each Cl)"
              reactants={[
                { coeff: 3, charge: 0, atoms: { Cl: 2 } },
                { coeff: 6, charge: -1, atoms: { O: 1, H: 1 } },
              ]}
              products={[
                { coeff: 5, charge: -1, atoms: { Cl: 1 } },
                { coeff: 1, charge: -1, atoms: { Cl: 1, O: 3 } },
                { coeff: 3, charge: 0, atoms: { H: 2, O: 1 } },
              ]}
            />
          )}
        </div>
      )}
    </div>
  );
}

// ─── 3. Electron Equivalents (n-Factor) & Redox Titration Studio ───────────────
export function RedoxStoichiometryNfactorVisualizer() {
  const [mMnO4, setMMnO4] = useState<number>(0.1);
  const [vMnO4Ml, setVMnO4Ml] = useState<number>(20);
  const [mediumNf, setMediumNf] = useState<5 | 3 | 1>(5);
  const [reductantNf, setReductantNf] = useState<1 | 2>(1);
  const [nFeAvailable, setNFeAvailable] = useState<number>(0.015);

  const kmno4EqMass = useMemo(
    () =>
      computeRedoxEquivalent({
        moles: mMnO4 * (vMnO4Ml / 1000),
        nFactor: mediumNf,
        molarMass_g_mol: 158.034,
      }),
    [mMnO4, vMnO4Ml, mediumNf]
  );

  const titrEquiv = useMemo(
    () =>
      computeSolutionRedoxEquivalence({
        M1: mMnO4,
        V1_L: vMnO4Ml / 1000,
        nf1: mediumNf,
        nf2: reductantNf,
      }),
    [mMnO4, vMnO4Ml, mediumNf, reductantNf]
  );

  const limitingCheck = useMemo(
    () =>
      computePermanganateFe2Stoichiometry({
        nMnO4_mol: mMnO4 * (vMnO4Ml / 1000),
        nFe2_mol: nFeAvailable,
      }),
    [mMnO4, vMnO4Ml, nFeAvailable]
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
              Electron Equivalents (n-Factor = n_f), Equivalent Mass &amp; Titration Equivalence
            </h4>
            <p className="text-[11px] text-white/50">
              Equate electron equivalents M₁V₁n_f1 = M₂V₂n_f2 across KMnO₄ pH regimes &amp; Fe²⁺/oxalate
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
        <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {([
              [5, 'Acidic MnO₄⁻ → Mn²⁺ (n=5)'],
              [3, 'Neutral MnO₄⁻ → MnO₂ (n=3)'],
              [1, 'Alkaline MnO₄⁻ → MnO₄²⁻ (n=1)'],
            ] as const).map(([nf, lbl]) => (
              <button
                key={nf}
                onClick={() => setMediumNf(nf)}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold cursor-pointer border ${
                  mediumNf === nf
                    ? 'bg-amber-500/20 border-amber-400 text-amber-300'
                    : 'bg-white/5 border-white/10 text-white/60'
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <label className="space-y-1">
              <span className="text-[10px] font-mono text-white/50 block">Molarity M₁: {mMnO4} M</span>
              <input
                type="range"
                min={0.02}
                max={0.5}
                step={0.02}
                value={mMnO4}
                onChange={(e) => setMMnO4(Number(e.target.value))}
                className="w-full accent-amber-400"
              />
            </label>
            <label className="space-y-1">
              <span className="text-[10px] font-mono text-white/50 block">Volume V₁: {vMnO4Ml} mL</span>
              <input
                type="range"
                min={5}
                max={100}
                step={5}
                value={vMnO4Ml}
                onChange={(e) => setVMnO4Ml(Number(e.target.value))}
                className="w-full accent-cyan-400"
              />
            </label>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setReductantNf(1)}
              className={`flex-1 py-1.5 rounded-lg font-mono text-[10px] font-bold border cursor-pointer ${
                reductantNf === 1
                  ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300'
                  : 'bg-white/5 border-white/10 text-white/60'
              }`}
            >
              Reductant: Fe²⁺ (n_f = 1)
            </button>
            <button
              onClick={() => setReductantNf(2)}
              className={`flex-1 py-1.5 rounded-lg font-mono text-[10px] font-bold border cursor-pointer ${
                reductantNf === 2
                  ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300'
                  : 'bg-white/5 border-white/10 text-white/60'
              }`}
            >
              Reductant: C₂O₄²⁻ (n_f = 2)
            </button>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-2 font-mono">
          <div className="flex justify-between">
            <span className="text-white/60">KMnO₄ Eq Mass (M / {mediumNf}):</span>
            <span className="text-amber-300 font-bold">{kmno4EqMass.equivalentMass_g_eq.toFixed(2)} g/eq</span>
          </div>
          <div className="flex justify-between">
            <span className="text-white/60">Electron Equivalents Transferred:</span>
            <span className="text-cyan-300 font-bold">{(titrEquiv.electronEquivalents_mol * 1000).toFixed(2)} meq</span>
          </div>
          <div className="flex justify-between">
            <span className="text-white/60">Required Reductant Moles:</span>
            <span className="text-emerald-300 font-bold">{(titrEquiv.requiredMolesSpecies2 * 1000).toFixed(2)} mmol</span>
          </div>
          <div className="pt-2 border-t border-white/10 text-[10px] font-sans text-white/70">
            Acidic Fe²⁺ Test (with {nFeAvailable} mol Fe²⁺): limiting is{' '}
            <strong className="text-amber-300">{limitingCheck.limitingReactant}</strong> · reacts{' '}
            {(limitingCheck.reactedMnO4_mol * 1000).toFixed(2)} mmol MnO₄⁻ with{' '}
            {(limitingCheck.reactedFe2_mol * 1000).toFixed(2)} mmol Fe²⁺.
            <input
              type="range"
              min={0.002}
              max={0.05}
              step={0.002}
              value={nFeAvailable}
              onChange={(e) => setNFeAvailable(Number(e.target.value))}
              className="w-full accent-purple-400 mt-1"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── 4. Electrochemical Couples, Daniell Cell & Standard Cell Potential ─────────
interface HalfCellCouple {
  label: string;
  notation: string;
  e0V: number;
  oxidizedForm: string;
  reducedForm: string;
}

const REDOX_COUPLES: HalfCellCouple[] = [
  { label: 'Zn²⁺ / Zn', notation: 'Zn(s) | Zn²⁺(aq)', e0V: -0.76, oxidizedForm: 'Zn²⁺', reducedForm: 'Zn' },
  { label: 'Fe²⁺ / Fe', notation: 'Fe(s) | Fe²⁺(aq)', e0V: -0.44, oxidizedForm: 'Fe²⁺', reducedForm: 'Fe' },
  { label: 'H⁺ / H₂ (SHE)', notation: 'Pt | H₂(1 bar) | H⁺(1 M)', e0V: 0.0, oxidizedForm: 'H⁺', reducedForm: '½H₂' },
  { label: 'Cu²⁺ / Cu', notation: 'Cu²⁺(aq) | Cu(s)', e0V: +0.34, oxidizedForm: 'Cu²⁺', reducedForm: 'Cu' },
  { label: 'Ag⁺ / Ag', notation: 'Ag⁺(aq) | Ag(s)', e0V: +0.8, oxidizedForm: 'Ag⁺', reducedForm: 'Ag' },
];

export function ElectrodeProcessAndDaniellVisualizer() {
  const [anodeIdx, setAnodeIdx] = useState<number>(0); // Zn
  const [cathodeIdx, setCathodeIdx] = useState<number>(3); // Cu

  const anode = REDOX_COUPLES[anodeIdx] || REDOX_COUPLES[0];
  const cathode = REDOX_COUPLES[cathodeIdx] || REDOX_COUPLES[3];

  const cellStats = useMemo(
    () => computeStandardCellPotential(cathode.e0V, anode.e0V, 2),
    [cathode.e0V, anode.e0V]
  );

  return (
    <div className="rounded-2xl border border-white/10 bg-[#080C1F] p-4 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-purple-500/15 border border-purple-500/30 text-purple-400">
            <BatteryCharging className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Redox Couples, Daniell Cell &amp; Standard Electrode Potential E°_cell
            </h4>
            <p className="text-[11px] text-white/50">
              Pair half-cell couples to evaluate E°_cathode − E°_anode, ΔG° = −nFE°, and salt-bridge ion migration
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
        <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-3">
          <div>
            <span className="text-[10px] font-mono text-amber-300 uppercase font-bold block mb-1.5">
              Anode Half-Cell (Oxidation Occurs Here)
            </span>
            <div className="flex flex-wrap gap-1.5">
              {REDOX_COUPLES.map((c, idx) => (
                <button
                  key={c.label}
                  onClick={() => setAnodeIdx(idx)}
                  className={`px-2 py-1 rounded-lg text-[10px] font-mono cursor-pointer border ${
                    idx === anodeIdx
                      ? 'bg-amber-500/20 border-amber-400 text-amber-300 font-bold'
                      : 'bg-white/5 border-white/10 text-white/60'
                  }`}
                >
                  {c.label} ({c.e0V > 0 ? `+${c.e0V}` : c.e0V} V)
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="text-[10px] font-mono text-cyan-300 uppercase font-bold block mb-1.5">
              Cathode Half-Cell (Reduction Occurs Here)
            </span>
            <div className="flex flex-wrap gap-1.5">
              {REDOX_COUPLES.map((c, idx) => (
                <button
                  key={c.label}
                  onClick={() => setCathodeIdx(idx)}
                  className={`px-2 py-1 rounded-lg text-[10px] font-mono cursor-pointer border ${
                    idx === cathodeIdx
                      ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300 font-bold'
                      : 'bg-white/5 border-white/10 text-white/60'
                  }`}
                >
                  {c.label} ({c.e0V > 0 ? `+${c.e0V}` : c.e0V} V)
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-2.5 font-mono">
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-white/40 uppercase">IUPAC Cell Notation</span>
            <span
              className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                cellStats.spontaneousStandard ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'
              }`}
            >
              {cellStats.spontaneousStandard ? 'GALVANIC SPONTANEOUS' : 'NON-SPONTANEOUS (ΔG° ≥ 0)'}
            </span>
          </div>
          <div className="text-sm font-bold text-white">
            {anode.reducedForm}(s) | {anode.oxidizedForm}(aq) || {cathode.oxidizedForm}(aq) | {cathode.reducedForm}(s)
          </div>
          <div className="text-lg font-bold text-cyan-300">
            E°_cell = {cellStats.E0_cell_V.toFixed(2)} V · Δ_r G° (n=2) = {cellStats.deltaG0_kJ_mol.toFixed(1)} kJ/mol
          </div>
          <p className="text-[10px] font-sans text-white/70">
            Electrons flow externally Anode → Cathode; salt-bridge anions migrate to Anode (cations to Cathode) to maintain electrical neutrality!
          </p>
        </div>
      </div>
    </div>
  );
}

export { Sparkles, AlertTriangle };
