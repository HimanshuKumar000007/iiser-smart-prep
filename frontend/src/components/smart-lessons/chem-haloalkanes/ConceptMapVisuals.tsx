'use client';

import React, { useMemo, useState } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import { Layers, Split, Flame, ShieldAlert } from 'lucide-react';
import {
  CX_BOND_SERIES,
  evaluateSubstitutionMechanism,
  computeSpecificRotation,
  computeEnantiomericExcessPct,
} from './chemHaloalkanesEngine';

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

// ─── VISUALIZER 1: C–X BOND METRICS & PREPARATIONS ────────────────────────────────────────

export function CXBondAndPrepVisualizer() {
  const [subTab, setSubTab] = useState<'bond' | 'prep'>('bond');
  const [selectedHalogen, setSelectedHalogen] = useState<'F' | 'Cl' | 'Br' | 'I'>('Cl');
  const [prepRoute, setPrepRoute] = useState<'darzens' | 'finkelstein' | 'swarts' | 'sandmeyer'>('finkelstein');

  const selectedBond = CX_BOND_SERIES.find((b) => b.halogen === selectedHalogen) || CX_BOND_SERIES[1];

  const PREP_ROUTES: Record<
    'darzens' | 'finkelstein' | 'swarts' | 'sandmeyer',
    { title: string; reaction: string; driver: string; trap: string }
  > = {
    darzens: {
      title: 'Darzens Chlorination of Alcohols',
      reaction: 'R–OH + SOCl₂ → R–Cl + SO₂↑ + HCl↑',
      driver: 'Gaseous SO₂ and HCl escape cleanly, leaving pure R–Cl without distillation contamination.',
      trap: 'With pyridine catalyst, mechanism flips from SNi (retention) to SN2 (Walden inversion).',
    },
    finkelstein: {
      title: 'Finkelstein Halogen Exchange (→ R–I)',
      reaction: 'R–Cl / R–Br + NaI —(dry acetone)→ R–I + NaCl↓ / NaBr↓',
      driver: 'NaI dissolves in dry acetone whereas NaCl and NaBr precipitate out, pulling equilibrium forward by Le Chatelier’s principle.',
      trap: 'Requires anhydrous acetone — water prevents precipitation of NaCl/NaBr.',
    },
    swarts: {
      title: 'Swarts Fluorination (→ R–F)',
      reaction: 'R–Br / R–Cl + AgF (or Hg₂F₂, CoF₂, SbF₃) → R–F + AgBr↓',
      driver: 'Soft-to-hard heavy metal fluoride exchange converts alkyl halides into volatile organofluorides cleanly.',
      trap: 'Direct F₂ fluorination on alkanes explodes violently — always use Swarts for R–F or Freon-12.',
    },
    sandmeyer: {
      title: 'Diazonium Sandmeyer Route (→ Ar–Cl / Ar–Br / Ar–I)',
      reaction: 'ArNH₂ —(NaNO₂/HCl, 273–278 K)→ ArN₂⁺Cl⁻ —(CuCl or KI)→ Ar–X + N₂↑',
      driver: 'Generates pure regioisomeric aryl halides cleanly; ArN₂⁺ + warm aqueous KI forms Ar–I directly.',
      trap: 'Keep diazotisation strictly below 278 K or ArN₂⁺ hydrolyses into phenol (Ar–OH)!',
    },
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-[#050816] p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-sky-400" />
          <span className="text-sm font-bold text-white font-heading">
            C–X Bond Metrics, Dipole Paradox & Preparation Route Studio
          </span>
        </div>
        <div className="inline-flex p-1 rounded-xl bg-[#080C1F] border border-white/10">
          {[
            { id: 'bond', label: 'C–X Bond & μ Paradox' },
            { id: 'prep', label: 'Synthetic Routes & bp/mp' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setSubTab(t.id as any)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                subTab === t.id
                  ? 'bg-sky-500/20 text-sky-200 border border-sky-400/40'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {subTab === 'bond' ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="p-3.5 rounded-xl bg-[#080C1F] border border-white/10 space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {CX_BOND_SERIES.map((b) => (
                <button
                  key={b.halogen}
                  type="button"
                  onClick={() => setSelectedHalogen(b.halogen)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
                    selectedHalogen === b.halogen
                      ? 'bg-sky-500/20 border-sky-400 text-sky-200'
                      : 'bg-white/5 border-white/10 text-white/65 hover:text-white'
                  }`}
                >
                  {b.formula}
                </button>
              ))}
            </div>

            <div className="space-y-2.5 text-xs">
              {[
                { label: 'Bond Length (pm)', val: `${selectedBond.bondLength_pm} pm`, pct: (selectedBond.bondLength_pm / 220) * 100, color: 'bg-cyan-400' },
                { label: 'Bond Enthalpy (kJ/mol)', val: `${selectedBond.bondEnthalpy_kJ_mol} kJ/mol`, pct: (selectedBond.bondEnthalpy_kJ_mol / 460) * 100, color: 'bg-amber-400' },
                { label: 'Dipole Moment μ (D)', val: `${selectedBond.dipoleMoment_D.toFixed(3)} D`, pct: (selectedBond.dipoleMoment_D / 2.0) * 100, color: 'bg-purple-400' },
              ].map((m) => (
                <div key={m.label} className="space-y-1">
                  <div className="flex justify-between">
                    <span className="text-white/70">{m.label}</span>
                    <span className="font-mono font-bold text-white">{m.val}</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                    <div className={`h-full ${m.color} transition-all duration-300`} style={{ width: `${m.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-[#080C1F] border border-white/10 flex flex-col justify-between space-y-2">
            <div>
              <div className="text-[11px] font-mono uppercase text-white/45">Leaving Group & Bond Insights</div>
              <div className="text-base font-bold text-white mt-0.5">{selectedBond.formula} (sp³ Carbon)</div>
              <p className="text-xs text-cyan-200 mt-1.5 leading-relaxed">{selectedBond.leavingGroupAbility}</p>
            </div>
            <div className="p-2.5 rounded-lg bg-black/40 border border-white/10 text-[11px] text-amber-200/90">
              <strong>Key Comparison:</strong> Peak dipole occurs at <strong>CH₃Cl (1.860 D)</strong> rather than CH₃F (1.847 D) because the 39 pm jump in bond distance beats fluorine’s charge edge in μ = q·d.
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {([
              { id: 'darzens', label: 'Darzens (SOCl₂)' },
              { id: 'finkelstein', label: 'Finkelstein (NaI)' },
              { id: 'swarts', label: 'Swarts (AgF)' },
              { id: 'sandmeyer', label: 'Sandmeyer (ArN₂⁺)' },
            ] as const).map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => setPrepRoute(r.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                  prepRoute === r.id
                    ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                    : 'bg-white/5 border-white/10 text-white/65 hover:text-white'
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>

          <div className="p-3.5 rounded-xl bg-[#080C1F] border border-white/10 space-y-2 text-xs">
            <div className="text-sm font-bold text-white">{PREP_ROUTES[prepRoute].title}</div>
            <div className="font-mono text-cyan-300 bg-black/40 p-2 rounded-lg border border-white/10">
              {PREP_ROUTES[prepRoute].reaction}
            </div>
            <p className="text-white/75">{PREP_ROUTES[prepRoute].driver}</p>
            <div className="text-rose-300 bg-rose-500/10 border border-rose-500/20 p-2 rounded-lg">
              <strong>Exam Trap:</strong> {PREP_ROUTES[prepRoute].trap}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── VISUALIZER 2: SN1 vs SN2, AMBIDENT & POLARIMETRY ────────────────────────────────────

export function SN1vsSN2AndPolarimetryVisualizer() {
  const [subTab, setSubTab] = useState<'mech' | 'polarimetry'>('mech');

  const [substrate, setSubstrate] = useState<'methyl' | 'primary' | 'secondary' | 'tertiary' | 'allylic_benzylic' | 'aryl_vinyl'>('secondary');
  const [nuStrength, setNuStrength] = useState<'strong_anionic' | 'weak_neutral'>('strong_anionic');
  const [solvent, setSolvent] = useState<'polar_aprotic' | 'polar_protic'>('polar_aprotic');
  const [ambidentReagent, setAmbidentReagent] = useState<'KCN' | 'AgCN' | 'KNO2' | 'AgNO2'>('AgCN');

  const [alphaObs, setAlphaObs] = useState(12.0);
  const [pathDm, setPathDm] = useState(2.0);
  const [concGml, setConcGml] = useState(0.2);
  const [pureSpec, setPureSpec] = useState(40.0);

  const mechRes = useMemo(
    () =>
      evaluateSubstitutionMechanism({
        substrate,
        nucleophileStrength: nuStrength,
        solvent,
      }),
    [substrate, nuStrength, solvent]
  );

  const specRot = useMemo(
    () =>
      computeSpecificRotation({
        observedDeg: alphaObs,
        pathLength_dm: pathDm,
        concentration_g_mL: concGml,
      }),
    [alphaObs, pathDm, concGml]
  );

  const eeRes = useMemo(
    () => computeEnantiomericExcessPct(specRot, pureSpec),
    [specRot, pureSpec]
  );

  const AMBIDENT_INFO: Record<'KCN' | 'AgCN' | 'KNO2' | 'AgNO2', string> = {
    KCN: 'R–X + KCN (ionic) → Alkyl Cyanide / Nitrile (R–C≡N) via negative C⁻ attack.',
    AgCN: 'R–X + AgCN (covalent Ag–CN) → Alkyl Isocyanide (R–N≡C:) via free nitrogen lone pair.',
    KNO2: 'R–X + KNO₂ (ionic) → Alkyl Nitrite (R–O–N=O) via negatively charged O⁻ end.',
    AgNO2: 'R–X + AgNO₂ (covalent Ag–O–N=O) → Nitroalkane (R–NO₂) via nucleophilic N lone pair.',
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-[#050816] p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Split className="w-4 h-4 text-purple-400" />
          <span className="text-sm font-bold text-white font-heading">
            SN1 / SN2 Competition, Ambident Nucleophiles & Polarimetry Lab
          </span>
        </div>
        <div className="inline-flex p-1 rounded-xl bg-[#080C1F] border border-white/10">
          {[
            { id: 'mech', label: 'SN1 vs SN2 & Ambident' },
            { id: 'polarimetry', label: '[α] & % ee Calculator' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setSubTab(t.id as any)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                subTab === t.id
                  ? 'bg-purple-500/20 text-purple-200 border border-purple-400/40'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {subTab === 'mech' ? (
        <div className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="p-3.5 rounded-xl bg-[#080C1F] border border-white/10 space-y-3 text-xs">
              <div>
                <div className="text-white/50 font-mono uppercase text-[10px] mb-1.5">Substrate Class</div>
                <div className="flex flex-wrap gap-1.5">
                  {([
                    { id: 'methyl', label: 'Methyl' },
                    { id: 'primary', label: '1° Alkyl' },
                    { id: 'secondary', label: '2° Alkyl' },
                    { id: 'tertiary', label: '3° Alkyl' },
                    { id: 'allylic_benzylic', label: 'Allylic/Benzylic' },
                    { id: 'aryl_vinyl', label: 'Aryl/Vinyl' },
                  ] as const).map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSubstrate(s.id)}
                      className={`px-2.5 py-1 rounded-lg border font-semibold cursor-pointer ${
                        substrate === s.id
                          ? 'bg-purple-500/20 border-purple-400 text-purple-200'
                          : 'bg-white/5 border-white/10 text-white/65 hover:text-white'
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <div className="space-y-1">
                  <div className="text-white/50 font-mono uppercase text-[10px]">Nucleophile</div>
                  <div className="flex gap-1.5">
                    {(['strong_anionic', 'weak_neutral'] as const).map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setNuStrength(n)}
                        className={`px-2.5 py-1 rounded-lg border font-semibold cursor-pointer ${
                          nuStrength === n
                            ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                            : 'bg-white/5 border-white/10 text-white/60'
                        }`}
                      >
                        {n === 'strong_anionic' ? 'Strong Anionic' : 'Weak Neutral'}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="text-white/50 font-mono uppercase text-[10px]">Solvent</div>
                  <div className="flex gap-1.5">
                    {(['polar_aprotic', 'polar_protic'] as const).map((sol) => (
                      <button
                        key={sol}
                        type="button"
                        onClick={() => setSolvent(sol)}
                        className={`px-2.5 py-1 rounded-lg border font-semibold cursor-pointer ${
                          solvent === sol
                            ? 'bg-teal-500/20 border-teal-400 text-teal-200'
                            : 'bg-white/5 border-white/10 text-white/60'
                        }`}
                      >
                        {sol === 'polar_aprotic' ? 'Polar Aprotic (DMSO)' : 'Polar Protic (H₂O/EtOH)'}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-[#080C1F] border border-white/10 space-y-2 text-xs">
              <div className="text-[11px] font-mono uppercase text-white/45">Dominant Pathway</div>
              <div className="text-base font-bold text-purple-200">{mechRes.dominantMechanism}</div>
              <div className="p-2 rounded-lg bg-black/40 border border-white/10 text-cyan-200">
                <strong>Stereochemical Outcome:</strong> {mechRes.stereochemistry}
              </div>
              <p className="text-white/75 leading-relaxed">{mechRes.rationale}</p>
            </div>
          </div>

          {/* Ambident Reagent Row */}
          <div className="p-3.5 rounded-xl bg-[#080C1F] border border-white/10 space-y-2 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono uppercase text-[11px] text-white/50">
                Ambident Regioselectivity Checker
              </span>
              <div className="flex gap-1.5">
                {(['KCN', 'AgCN', 'KNO2', 'AgNO2'] as const).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setAmbidentReagent(r)}
                    className={`px-2.5 py-1 rounded-lg border font-bold cursor-pointer ${
                      ambidentReagent === r
                        ? 'bg-pink-500/20 border-pink-400 text-pink-200'
                        : 'bg-white/5 border-white/10 text-white/60'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>
            <div className="text-cyan-200 font-semibold">{AMBIDENT_INFO[ambidentReagent]}</div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
          <div className="p-3.5 rounded-xl bg-[#080C1F] border border-white/10 space-y-2.5">
            <label className="flex items-center justify-between gap-3">
              <span className="text-white/75 w-36">Observed α ({alphaObs.toFixed(1)}°)</span>
              <input
                type="range"
                min={-24}
                max={24}
                step={0.5}
                value={alphaObs}
                onChange={(e) => setAlphaObs(Number(e.target.value))}
                className="flex-1 accent-purple-400"
              />
            </label>
            <label className="flex items-center justify-between gap-3">
              <span className="text-white/75 w-36">Path Length l ({pathDm.toFixed(1)} dm)</span>
              <input
                type="range"
                min={0.5}
                max={4.0}
                step={0.5}
                value={pathDm}
                onChange={(e) => setPathDm(Number(e.target.value))}
                className="flex-1 accent-cyan-400"
              />
            </label>
            <label className="flex items-center justify-between gap-3">
              <span className="text-white/75 w-36">Conc. c ({concGml.toFixed(2)} g/mL)</span>
              <input
                type="range"
                min={0.05}
                max={0.5}
                step={0.05}
                value={concGml}
                onChange={(e) => setConcGml(Number(e.target.value))}
                className="flex-1 accent-sky-400"
              />
            </label>
            <label className="flex items-center justify-between gap-3">
              <span className="text-white/75 w-36">Pure [α]_max ({pureSpec}°)</span>
              <input
                type="range"
                min={20}
                max={80}
                step={5}
                value={pureSpec}
                onChange={(e) => setPureSpec(Number(e.target.value))}
                className="flex-1 accent-amber-400"
              />
            </label>
          </div>

          <div className="p-3.5 rounded-xl bg-[#080C1F] border border-white/10 flex flex-col justify-between space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div className="p-2.5 rounded-lg bg-black/40 border border-white/10">
                <div className="text-[10px] font-mono text-white/45 uppercase">Specific Rotation [α]</div>
                <div className="text-lg font-bold font-mono text-purple-300">
                  {specRot >= 0 ? '+' : ''}
                  {specRot.toFixed(1)}°
                </div>
              </div>
              <div className="p-2.5 rounded-lg bg-black/40 border border-white/10">
                <div className="text-[10px] font-mono text-white/45 uppercase">Enantiomeric Excess</div>
                <div className="text-lg font-bold font-mono text-cyan-300">{eeRes.eePct.toFixed(1)}%</div>
              </div>
            </div>
            <div className="p-2.5 rounded-lg bg-black/40 border border-white/10 flex justify-between font-mono">
              <span className="text-emerald-300">Major Enantiomer: {eeRes.majorPct.toFixed(1)}%</span>
              <span className="text-rose-300">Minor: {eeRes.minorPct.toFixed(1)}%</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── VISUALIZER 3: GRIGNARD MOISTURE TRAP & HALOARENE SNAr ──────────────────────────────

export function GrignardAndHaloareneVisualizer() {
  const [subTab, setSubTab] = useState<'snar' | 'grignard'>('snar');
  const [nitroPreset, setNitroPreset] = useState<'none' | 'meta1' | 'para1' | 'op2' | 'oop3'>('op2');
  const [moistureTrace, setMoistureTrace] = useState(true);

  const SNAR_PRESETS: Record<
    'none' | 'meta1' | 'para1' | 'op2' | 'oop3',
    { title: string; conditions: string; note: string }
  > = {
    none: {
      title: 'Chlorobenzene (0 −NO₂)',
      conditions: 'NaOH at 623 K, 300 atm (Dow Process)',
      note: 'Zero Meisenheimer anionic resonance stabilisation → C–Cl resists mild nucleophilic attack.',
    },
    meta1: {
      title: 'm-Nitrochlorobenzene (1 meta −NO₂)',
      conditions: 'Harsh heating still needed — virtually NO resonance boost',
      note: 'Exam Trap: −NO₂ at META positions sits at a node of the Meisenheimer negative charge, giving only minor inductive −I pull.',
    },
    para1: {
      title: 'p-Nitrochlorobenzene (1 para −NO₂)',
      conditions: 'aq. NaOH at 443 K (drops by 180 K!)',
      note: 'Para −NO₂ delocalises the negative charge of the ortho/ipso carbanion directly onto oxygen.',
    },
    op2: {
      title: '2,4-Dinitrochlorobenzene (2 o/p −NO₂)',
      conditions: 'aq. NaOH at 368 K',
      note: 'Two ortho/para nitro groups drop hydrolysis below water’s boiling point.',
    },
    oop3: {
      title: '2,4,6-Trinitrochlorobenzene (Picryl chloride)',
      conditions: 'Warm H₂O at 323 K alone (no NaOH needed!)',
      note: 'Maximum −R withdrawal across all three o,o,p ring carbons yields picric acid effortlessly.',
    },
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-[#050816] p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Flame className="w-4 h-4 text-pink-400" />
          <span className="text-sm font-bold text-white font-heading">
            Haloarene SNAr Activation & Grignard Moisture-Trap Lab
          </span>
        </div>
        <div className="inline-flex p-1 rounded-xl bg-[#080C1F] border border-white/10">
          {[
            { id: 'snar', label: '−NO₂ SNAr Effect' },
            { id: 'grignard', label: 'Grignard RMgX Trap' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setSubTab(t.id as any)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                subTab === t.id
                  ? 'bg-pink-500/20 text-pink-200 border border-pink-400/40'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {subTab === 'snar' ? (
        <div className="space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {([
              { id: 'none', label: 'Chlorobenzene' },
              { id: 'meta1', label: '3-Nitro (Meta Trap!)' },
              { id: 'para1', label: '4-Nitro' },
              { id: 'op2', label: '2,4-Dinitro' },
              { id: 'oop3', label: '2,4,6-Trinitro' },
            ] as const).map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setNitroPreset(p.id)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold border cursor-pointer ${
                  nitroPreset === p.id
                    ? 'bg-pink-500/20 border-pink-400 text-pink-200'
                    : 'bg-white/5 border-white/10 text-white/65 hover:text-white'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="p-3.5 rounded-xl bg-[#080C1F] border border-white/10 space-y-2 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <strong className="text-sm text-white">{SNAR_PRESETS[nitroPreset].title}</strong>
              <span className="px-2.5 py-0.5 rounded bg-pink-500/15 border border-pink-400/35 text-pink-200 font-mono">
                {SNAR_PRESETS[nitroPreset].conditions}
              </span>
            </div>
            <p className="text-white/75 leading-relaxed">{SNAR_PRESETS[nitroPreset].note}</p>
          </div>
        </div>
      ) : (
        <div className="p-4 rounded-xl bg-[#080C1F] border border-white/10 space-y-3 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-semibold text-white">Apparatus Environment for CH₃CH₂–MgBr + Electrophile:</span>
            <button
              type="button"
              onClick={() => setMoistureTrace((m) => !m)}
              className={`px-3 py-1 rounded-lg font-bold border cursor-pointer ${
                moistureTrace
                  ? 'bg-rose-500/20 border-rose-400 text-rose-200'
                  : 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
              }`}
            >
              {moistureTrace ? 'Trace Moisture / –OH Present' : 'Bone-Dry Anhydrous Ether'}
            </button>
          </div>
          <div className="p-3 rounded-lg bg-black/40 border border-white/10">
            {moistureTrace ? (
              <span className="text-rose-200">
                <strong>QUENCHED TO ALKANE:</strong> Strongly basic carbanion-like R–MgBr instantaneously strips H⁺ from H₂O/ROH/RNH₂ → <strong>CH₃CH₃ (ethane gas) + Mg(OH)Br</strong>!
              </span>
            ) : (
              <span className="text-emerald-200">
                <strong>PRODUCTIVE C–C COUPLING:</strong> Intact CH₃CH₂(δ⁻)–Mg(δ⁺)Br attacks aldehydes, ketones, or dry ice (CO₂) to build higher alcohols or carboxylic acids cleanly.
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── VISUALIZER 4: POLYHALOGEN TOXICITY, PHOSGENE GUARD & OZONE CHAIN ────────────────────

export function PolyhalogenToxicityVisualizer() {
  const [subTab, setSubTab] = useState<'chcl3' | 'freon_ddt'>('chcl3');
  const [amberWithEthanol, setAmberWithEthanol] = useState(true);

  return (
    <div className="rounded-2xl border border-white/10 bg-[#050816] p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <ShieldAlert className="w-4 h-4 text-amber-400" />
          <span className="text-sm font-bold text-white font-heading">
            Chloroform–Phosgene Preservation, Freon Ozone Chain & DDT Toxicity
          </span>
        </div>
        <div className="inline-flex p-1 rounded-xl bg-[#080C1F] border border-white/10">
          {[
            { id: 'chcl3', label: 'CHCl₃ & Halomethanes' },
            { id: 'freon_ddt', label: 'Freon-12 (O₃) & DDT' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setSubTab(t.id as any)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                subTab === t.id
                  ? 'bg-amber-500/20 text-amber-200 border border-amber-400/40'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {subTab === 'chcl3' ? (
        <div className="space-y-3 text-xs">
          <div className="p-3.5 rounded-xl bg-[#080C1F] border border-white/10 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-semibold text-white">Chloroform (CHCl₃) Storage Condition:</span>
              <button
                type="button"
                onClick={() => setAmberWithEthanol((s) => !s)}
                className={`px-3 py-1 rounded-lg font-bold border cursor-pointer ${
                  amberWithEthanol
                    ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                    : 'bg-rose-500/20 border-rose-400 text-rose-200'
                }`}
              >
                {amberWithEthanol
                  ? 'Dark Amber Bottle + Brim-Full + 1% EtOH'
                  : 'Clear Glass + Headspace Air + Sunlight'}
              </button>
            </div>
            <div className="p-3 rounded-lg bg-black/40 border border-white/10">
              {amberWithEthanol ? (
                <span className="text-emerald-200">
                  <strong>SAFE:</strong> Dark glass blocks UV photo-oxidation, full bottle excludes O₂, and 1% ethanol neutralises any trace COCl₂ into harmless <strong>diethyl carbonate (C₂H₅O)₂CO</strong>.
                </span>
              ) : (
                <span className="text-rose-200">
                  <strong>HAZARD:</strong> 2 CHCl₃ + O₂ —(hν)→ <strong>2 COCl₂ (lethal phosgene gas!)</strong> + 2 HCl!
                </span>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
            <div className="p-2.5 rounded-lg bg-[#080C1F] border border-white/10">
              <strong className="text-amber-300">CH₂Cl₂ (Dichloromethane):</strong> Paint stripper/metal cleaner; high exposure harms CNS, triggers nausea/numbness and corneal irritation.
            </div>
            <div className="p-2.5 rounded-lg bg-[#080C1F] border border-white/10">
              <strong className="text-amber-300">CHI₃ (Iodoform):</strong> Yellow antiseptic powder whose antibacterial action is caused purely by <strong>liberated free I₂</strong>.
            </div>
            <div className="p-2.5 rounded-lg bg-[#080C1F] border border-white/10">
              <strong className="text-amber-300">CCl₄ (Tetrachloromethane):</strong> Hepatotoxic refrigerant/dry-cleaning solvent; forms phosgene over hot water steam; triggers irregular heartbeat.
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div className="p-3.5 rounded-xl bg-[#080C1F] border border-white/10 space-y-2">
            <div className="text-sm font-bold text-cyan-200">Freon-12 (CCl₂F₂) Stratospheric Ozone Cycle</div>
            <p className="text-white/75">
              Synthesised via <strong>Swarts reaction</strong> (3 CCl₄ + 2 SbF₃ → 3 CCl₂F₂ + 2 SbCl₃). Non-corrosive below, yet rises to the stratosphere where UV breaks the weaker C–Cl bond:
            </p>
            <div className="font-mono text-amber-200 bg-black/40 p-2 rounded-lg border border-white/10">
              1. CF₂Cl₂ —(hν)→ •CF₂Cl + Cl•
              <br />
              2. Cl• + O₃ → ClO• + O₂
              <br />
              3. ClO• + O → Cl• + O₂ (Catalyst Cl• regenerated!)
            </div>
          </div>
          <div className="p-3.5 rounded-xl bg-[#080C1F] border border-white/10 space-y-2">
            <div className="text-sm font-bold text-rose-200">DDT (p,p′-Dichlorodiphenyltrichloroethane)</div>
            <p className="text-white/75">
              Post-WWII organochlorine insecticide effective against malaria mosquitoes, but banned globally due to extreme environmental persistence:
            </p>
            <ul className="list-disc pl-4 space-y-1 text-white/70">
              <li>Lipophilic &amp; not metabolised rapidly → stored in adipose (fatty) tissue.</li>
              <li>Undergoes <strong>biomagnification</strong> up aquatic and terrestrial food chains (thinning raptor eggshells).</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
