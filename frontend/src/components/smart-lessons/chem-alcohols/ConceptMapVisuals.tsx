'use client';

import React, { useMemo, useState } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import { Compass, Flame, Sparkles, Scissors } from 'lucide-react';
import {
  FUNCTIONAL_GROUP_GEOMETRIES,
  ACIDITY_PKA_SERIES,
  evaluateWilliamsonSynthesisPair,
  predictEtherHICleavage,
} from './chemAlcoholsEngine';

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

// ─── VISUALIZER 1: FUNCTIONAL GROUP GEOMETRY & pKa ACIDITY LADDER ────────────────────────

export function StructureAndAcidityVisualizer() {
  const [subTab, setSubTab] = useState<'geometry' | 'acidity'>('acidity');
  const [geomId, setGeomId] = useState<'methanol' | 'phenol' | 'ether'>('phenol');
  const [pkaFilter, setPkaFilter] = useState<'ALL' | 'Phenol Family' | 'Alcohol / Water'>('ALL');
  const [selectedAcidId, setSelectedAcidId] = useState<string>('phenol');

  const activeGeom =
    FUNCTIONAL_GROUP_GEOMETRIES.find((g) => g.id === geomId) || FUNCTIONAL_GROUP_GEOMETRIES[0];

  const visibleAcids = useMemo(
    () =>
      pkaFilter === 'ALL'
        ? ACIDITY_PKA_SERIES
        : ACIDITY_PKA_SERIES.filter((a) => a.category === pkaFilter),
    [pkaFilter]
  );

  const activeAcid =
    ACIDITY_PKA_SERIES.find((a) => a.id === selectedAcidId) || ACIDITY_PKA_SERIES[5];

  return (
    <div className="rounded-2xl border border-white/10 bg-[#050816] p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Compass className="w-4 h-4 text-sky-400" />
          <span className="text-sm font-bold text-white font-heading">
            Alcohol / Phenol / Ether Bond Geometry & pKa Acidity Ladder
          </span>
        </div>
        <div className="inline-flex p-1 rounded-xl bg-[#080C1F] border border-white/10">
          {[
            { id: 'acidity', label: 'pKa Acidity Comparator' },
            { id: 'geometry', label: 'C–O Geometry & Angle' },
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

      {subTab === 'geometry' ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
          <div className="p-3.5 rounded-xl bg-[#080C1F] border border-white/10 space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {FUNCTIONAL_GROUP_GEOMETRIES.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setGeomId(g.id)}
                  className={`px-3 py-1.5 rounded-lg font-bold border cursor-pointer ${
                    geomId === g.id
                      ? 'bg-sky-500/20 border-sky-400 text-sky-200'
                      : 'bg-white/5 border-white/10 text-white/65 hover:text-white'
                  }`}
                >
                  {g.formula}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-2.5 rounded-lg bg-black/40 border border-white/10">
                <div className="text-[10px] font-mono uppercase text-white/45">C–O Bond Length</div>
                <div className="text-lg font-bold font-mono text-cyan-300">
                  {activeGeom.coBondLength_pm} pm
                </div>
              </div>
              <div className="p-2.5 rounded-lg bg-black/40 border border-white/10">
                <div className="text-[10px] font-mono uppercase text-white/45">Bond Angle</div>
                <div className="text-lg font-bold font-mono text-amber-300">
                  {activeGeom.angleDeg}°
                </div>
              </div>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-[#080C1F] border border-white/10 space-y-2 flex flex-col justify-between">
            <div>
              <div className="text-sm font-bold text-white">{activeGeom.name}</div>
              <p className="text-white/75 mt-1 leading-relaxed">{activeGeom.explanation}</p>
            </div>
            <div className="p-2 rounded-lg bg-black/40 border border-white/10 text-[11px] text-cyan-200 font-mono">
              Order: 108.9° (Methanol) &lt; 109.0° (Phenol) &lt; 109.5° (Ideal Tetrahedral) &lt; 111.7° (Ether)
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-3 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {(['ALL', 'Phenol Family', 'Alcohol / Water'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setPkaFilter(cat)}
                  className={`px-2.5 py-1 rounded-lg font-semibold border cursor-pointer ${
                    pkaFilter === cat
                      ? 'bg-teal-500/20 border-teal-400 text-teal-200'
                      : 'bg-white/5 border-white/10 text-white/60 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <span className="text-[11px] font-mono text-white/45">
              Lower pKa = Stronger Acid (10× per pKa unit)
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
            <div className="lg:col-span-7 space-y-1.5 max-h-56 overflow-y-auto pr-1">
              {visibleAcids.map((item) => {
                const isSel = item.id === activeAcid.id;
                const strengthBar = Math.max(8, Math.min(100, ((19 - item.pKa) / 19) * 100));
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedAcidId(item.id)}
                    className={`w-full text-left p-2 rounded-xl border transition-colors cursor-pointer ${
                      isSel
                        ? 'bg-teal-500/15 border-teal-400/60'
                        : 'bg-[#080C1F] border-white/10 hover:border-white/25'
                    }`}
                  >
                    <div className="flex justify-between mb-1">
                      <span className="font-semibold text-white">{item.name}</span>
                      <span className="font-mono text-cyan-300 font-bold">pKa {item.pKa}</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-cyan-400 to-emerald-400"
                        style={{ width: `${strengthBar}%` }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-5 p-3.5 rounded-xl bg-[#080C1F] border border-white/10 flex flex-col justify-between space-y-2">
              <div>
                <div className="text-[10px] font-mono uppercase text-white/45">{activeAcid.category}</div>
                <div className="text-base font-bold text-white">{activeAcid.name}</div>
                <div className="text-xl font-mono font-bold text-teal-300 mt-1">
                  pKa = {activeAcid.pKa}
                </div>
                <p className="text-white/75 mt-2 leading-relaxed">{activeAcid.driver}</p>
              </div>
              <div className="p-2 rounded-lg bg-black/40 border border-white/10 text-[11px] text-amber-200">
                <strong>Wet-Lab Rule:</strong> Dissolves in aq. NaOH if pKa &lt; 15.7 (Phenols YES; EtOH NO). Fizzes NaHCO₃ only if pKa &lt; ~6.3 (Acetic &amp; Picric acids)!
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── VISUALIZER 2: ALCOHOL REACTIONS & COMMERCIAL ALCOHOLS ─────────────────────────────────

export function AlcoholReactionsAndCommercialVisualizer() {
  const [subTab, setSubTab] = useState<'degree' | 'commercial'>('degree');
  const [degree, setDegree] = useState<'1°' | '2°' | '3°'>('3°');
  const [commercialTarget, setCommercialTarget] = useState<'methanol' | 'ethanol'>('ethanol');

  const DEGREE_LAB: Record<
    '1°' | '2°' | '3°',
    {
      example: string;
      lucas: string;
      cu573: string;
      dehydrationTemp: string;
      pcc: string;
    }
  > = {
    '1°': {
      example: 'Ethanol (CH₃CH₂OH)',
      lucas: 'No turbidity at 298 K (clouds only on strong heating)',
      cu573: 'Dehydrogenates → Ethanal (CH₃CHO)',
      dehydrationTemp: 'conc. H₂SO₄ at 443 K → Ethene (at 413 K → Diethyl ether!)',
      pcc: 'PCC stops cleanly at Aldehyde (CH₃CHO); KMnO₄ goes further to CH₃COOH',
    },
    '2°': {
      example: 'Propan-2-ol (CH₃CH(OH)CH₃)',
      lucas: 'Cloudy oily turbidity appears within ~5 minutes',
      cu573: 'Dehydrogenates → Propanone / Acetone (CH₃COCH₃)',
      dehydrationTemp: '85% H₃PO₄ at 440 K → Propene',
      pcc: 'Both PCC and CrO₃ oxidise 2° alcohol cleanly to Ketone (Propanone)',
    },
    '3°': {
      example: '2-Methylpropan-2-ol ((CH₃)₃COH)',
      lucas: 'Instantaneous white cloudiness on shaking with conc. HCl + ZnCl₂!',
      cu573: 'DEHYDRATION (NO α-H!): Converts to 2-Methylpropene + H₂O (NOT oxidised!)',
      dehydrationTemp: 'Mild 20% H₃PO₄ at 358 K → 2-Methylpropene rapidly (stable 3° R⁺)',
      pcc: 'Resists mild neutral/alkaline oxidation completely (lacks α-C–H proton)',
    },
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-[#050816] p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Flame className="w-4 h-4 text-purple-400" />
          <span className="text-sm font-bold text-white font-heading">
            Alcohol Degree Diagnostic Matrix & Commercial Syntheses
          </span>
        </div>
        <div className="inline-flex p-1 rounded-xl bg-[#080C1F] border border-white/10">
          {[
            { id: 'degree', label: '1° / 2° / 3° Reagents' },
            { id: 'commercial', label: 'MeOH & EtOH Industry' },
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

      {subTab === 'degree' ? (
        <div className="space-y-3 text-xs">
          <div className="flex flex-wrap gap-1.5">
            {(['1°', '2°', '3°'] as const).map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setDegree(d)}
                className={`px-3 py-1.5 rounded-lg font-bold border cursor-pointer ${
                  degree === d
                    ? 'bg-purple-500/20 border-purple-400 text-purple-200'
                    : 'bg-white/5 border-white/10 text-white/65 hover:text-white'
                }`}
              >
                {d} Alcohol ({DEGREE_LAB[d].example})
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            <div className="p-3 rounded-xl bg-[#080C1F] border border-white/10">
              <div className="text-[10px] font-mono uppercase text-cyan-300 mb-1">
                Lucas Reagent (conc. HCl + ZnCl₂)
              </div>
              <p className="text-white/85">{DEGREE_LAB[degree].lucas}</p>
            </div>
            <div className="p-3 rounded-xl bg-[#080C1F] border border-white/10">
              <div className="text-[10px] font-mono uppercase text-amber-300 mb-1">
                Heated Copper Catalyst (573 K)
              </div>
              <p className="text-white/85">{DEGREE_LAB[degree].cu573}</p>
            </div>
            <div className="p-3 rounded-xl bg-[#080C1F] border border-white/10">
              <div className="text-[10px] font-mono uppercase text-purple-300 mb-1">
                Acidic Dehydration Condition
              </div>
              <p className="text-white/85">{DEGREE_LAB[degree].dehydrationTemp}</p>
            </div>
            <div className="p-3 rounded-xl bg-[#080C1F] border border-white/10">
              <div className="text-[10px] font-mono uppercase text-emerald-300 mb-1">
                PCC vs KMnO₄ Oxidation
              </div>
              <p className="text-white/85">{DEGREE_LAB[degree].pcc}</p>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-3 text-xs">
          <div className="flex gap-1.5">
            {([
              { id: 'methanol', label: 'Methanol (Wood Spirit)' },
              { id: 'ethanol', label: 'Ethanol (Fermentation)' },
            ] as const).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setCommercialTarget(item.id)}
                className={`px-3 py-1.5 rounded-lg font-bold border cursor-pointer ${
                  commercialTarget === item.id
                    ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                    : 'bg-white/5 border-white/10 text-white/65'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="p-3.5 rounded-xl bg-[#080C1F] border border-white/10 space-y-2">
            {commercialTarget === 'methanol' ? (
              <>
                <div className="font-mono text-cyan-300">
                  CO + 2 H₂ —(ZnO–Cr₂O₃, 200–300 atm, 573–673 K)→ CH₃OH
                </div>
                <p className="text-white/75">
                  Historically obtained by destructive distillation of wood (&quot;wood spirit&quot;). Highly toxic colourless liquid (bp 337 K); small ingestion causes permanent optic nerve damage (blindness) and larger doses cause death.
                </p>
              </>
            ) : (
              <>
                <div className="font-mono text-emerald-300">
                  C₁₂H₂₂O₁₁ + H₂O —(Invertase)→ Glucose + Fructose —(Zymase)→ 4 C₂H₅OH + 4 CO₂↑
                </div>
                <p className="text-white/75">
                  Yeast stops fermenting naturally once ethanol exceeds ~14%. Commercial industrial ethanol is <strong>denatured</strong> using blue CuSO₄ and foul-smelling pyridine (or methanol) so it stays unfit for consumption.
                </p>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── VISUALIZER 3: PHENOL NAMED REACTIONS EXPLORER ────────────────────────────────────────

export function PhenolNamedReactionsVisualizer() {
  const [rxnId, setRxnId] = useState<'br2' | 'kolbe' | 'reimer' | 'nitration' | 'zn_chromate'>('reimer');

  const PHENOL_RXNS: Record<
    'br2' | 'kolbe' | 'reimer' | 'nitration' | 'zn_chromate',
    { title: string; equation: string; mechanism: string; trap: string }
  > = {
    br2: {
      title: 'Solvent-Tuned Bromination (CS₂ vs H₂O)',
      equation: 'PhOH + Br₂ —(CS₂, 273 K)→ p-Bromophenol (major);    vs    PhOH + 3 Br₂ —(H₂O)→ 2,4,6-Tribromophenol↓ (white ppt)',
      mechanism: 'Water ionises weakly acidic PhOH into hyper-activating phenoxide (PhO⁻), tri-substituting rapidly; non-polar CS₂ suppresses ionisation to monobrominate selectively.',
      trap: 'No FeBr₃ Lewis acid is ever needed for phenol bromination because +R –OH activates the ring intensely!',
    },
    kolbe: {
      title: 'Kolbe–Schmitt Reaction (→ Salicylic Acid)',
      equation: 'PhONa⁺ + CO₂ —(400 K, 4–7 atm, then H⁺)→ 2-Hydroxybenzoic Acid (Salicylic Acid)',
      mechanism: 'Strongly nucleophilic phenoxide anion attacks weakly electrophilic CO₂ ortho-selectively; subsequent acetylation with Ac₂O gives Aspirin.',
      trap: 'Uses sodium phenoxide (NaOH + PhOH), NOT neutral phenol directly with CO₂!',
    },
    reimer: {
      title: 'Reimer–Tiemann Reaction (→ Salicylaldehyde)',
      equation: 'PhOH + CHCl₃ + aq. NaOH —(340 K, then H⁺)→ 2-Hydroxybenzaldehyde (Salicylaldehyde)',
      mechanism: 'Base alpha-eliminates CHCl₃ into neutral electrophile singlet dichlorocarbene (:CCl₂), which adds ortho before hydrolysis to –CHO.',
      trap: 'Exam goldmine: replacing CHCl₃ with CCl₄ in Reimer–Tiemann switches product from Salicylaldehyde to Salicylic Acid!',
    },
    nitration: {
      title: 'Dilute vs Concentrated Nitration',
      equation: 'PhOH + dil. HNO₃ (298 K) → o-Nitrophenol (steam volatile) + p-Nitrophenol',
      mechanism: 'o-Nitrophenol has intramolecular H-bonding (distils easily with steam), whereas intermolecularly H-bonded p-nitrophenol stays behind in the flask.',
      trap: 'Conc. HNO₃ oxidises phenol harshly; picric acid is made far better via sulfonation first → phenol-2,4-disulfonic acid + conc. HNO₃.',
    },
    zn_chromate: {
      title: 'Zinc Dust Deoxygenation & Chromic Oxidation',
      equation: 'PhOH + Zn dust —(Δ)→ C₆H₆ (Benzene) + ZnO;     PhOH + Na₂Cr₂O₇/H₂SO₄ → p-Benzoquinone',
      mechanism: 'Zn dust strips aromatic C–O cleanly back to parent benzene; chromic acid oxidises phenol in air/acid to conjugated diketone p-benzoquinone.',
      trap: 'Phenols slowly turn dark pink/red on prolonged standing in air due to quinone oxidation products.',
    },
  };

  const active = PHENOL_RXNS[rxnId];

  return (
    <div className="rounded-2xl border border-white/10 bg-[#050816] p-4 sm:p-5 space-y-4">
      <div className="flex items-center gap-2">
        <Sparkles className="w-4 h-4 text-pink-400" />
        <span className="text-sm font-bold text-white font-heading">
          Phenol Named-Reaction & Solvent Control Studio
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {([
          { id: 'br2', label: 'Br₂ (CS₂ vs H₂O)' },
          { id: 'nitration', label: 'Nitration & Steam Sep.' },
          { id: 'kolbe', label: 'Kolbe (CO₂)' },
          { id: 'reimer', label: 'Reimer–Tiemann (:CCl₂)' },
          { id: 'zn_chromate', label: 'Zn Dust & Na₂Cr₂O₇' },
        ] as const).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setRxnId(item.id)}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
              rxnId === item.id
                ? 'bg-pink-500/20 border-pink-400 text-pink-200'
                : 'bg-white/5 border-white/10 text-white/65 hover:text-white'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="p-3.5 rounded-xl bg-[#080C1F] border border-white/10 space-y-2 text-xs">
        <div className="text-sm font-bold text-white">{active.title}</div>
        <div className="font-mono text-cyan-300 bg-black/40 p-2.5 rounded-lg border border-white/10">
          {active.equation}
        </div>
        <p className="text-white/75 leading-relaxed">{active.mechanism}</p>
        <div className="p-2 rounded-lg bg-rose-500/10 border border-rose-500/25 text-rose-200">
          <strong>Pitfall Check:</strong> {active.trap}
        </div>
      </div>
    </div>
  );
}

// ─── VISUALIZER 4: WILLIAMSON PAIR VALIDATOR & ETHER HI CLEAVAGE ─────────────────────────

export function WilliamsonAndEtherHIVisualizer() {
  const [subTab, setSubTab] = useState<'williamson' | 'hi'>('williamson');

  const [alkoxide, setAlkoxide] = useState<'1°' | '2°' | '3°' | 'phenoxide'>('3°');
  const [halide, setHalide] = useState<'methyl_1°' | '2°' | '3°' | 'aryl'>('methyl_1°');

  const [leftGrp, setLeftGrp] = useState<'CH3_1°' | '3°_benzyl_allyl' | 'aryl'>('aryl');
  const [rightGrp, setRightGrp] = useState<'CH3_1°' | '3°_benzyl_allyl' | 'aryl'>('CH3_1°');

  const willRes = useMemo(
    () => evaluateWilliamsonSynthesisPair(alkoxide, halide),
    [alkoxide, halide]
  );

  const hiRes = useMemo(
    () => predictEtherHICleavage(leftGrp, rightGrp),
    [leftGrp, rightGrp]
  );

  return (
    <div className="rounded-2xl border border-white/10 bg-[#050816] p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Scissors className="w-4 h-4 text-amber-400" />
          <span className="text-sm font-bold text-white font-heading">
            Williamson SN2 Pair Validator & Hot Conc. HI Cleavage Predictor
          </span>
        </div>
        <div className="inline-flex p-1 rounded-xl bg-[#080C1F] border border-white/10">
          {[
            { id: 'williamson', label: 'Williamson SN2' },
            { id: 'hi', label: 'Hot HI Cleavage' },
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

      {subTab === 'williamson' ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
          <div className="p-3.5 rounded-xl bg-[#080C1F] border border-white/10 space-y-3">
            <div>
              <div className="text-[10px] font-mono uppercase text-white/45 mb-1">
                Alkoxide / Phenoxide Nucleophile (RO⁻Na⁺)
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(['1°', '2°', '3°', 'phenoxide'] as const).map((a) => (
                  <button
                    key={a}
                    type="button"
                    onClick={() => setAlkoxide(a)}
                    className={`px-2.5 py-1 rounded-lg border font-bold cursor-pointer ${
                      alkoxide === a
                        ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                        : 'bg-white/5 border-white/10 text-white/65'
                    }`}
                  >
                    {a === 'phenoxide' ? 'ArO⁻Na⁺' : `${a} R–O⁻`}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="text-[10px] font-mono uppercase text-white/45 mb-1">
                Halide Electrophile (R′–X)
              </div>
              <div className="flex flex-wrap gap-1.5">
                {([
                  { id: 'methyl_1°', label: 'Methyl / 1° R–X' },
                  { id: '2°', label: '2° R–X' },
                  { id: '3°', label: '3° R–X' },
                  { id: 'aryl', label: 'Aryl Ar–X' },
                ] as const).map((h) => (
                  <button
                    key={h.id}
                    type="button"
                    onClick={() => setHalide(h.id)}
                    className={`px-2.5 py-1 rounded-lg border font-bold cursor-pointer ${
                      halide === h.id
                        ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                        : 'bg-white/5 border-white/10 text-white/65'
                    }`}
                  >
                    {h.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-[#080C1F] border border-white/10 space-y-2 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase text-white/45">Outcome</span>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${
                    willRes.succeeds
                      ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                      : 'bg-rose-500/20 border-rose-400 text-rose-200'
                  }`}
                >
                  {willRes.succeeds ? 'Williamson Succeeds' : 'Fails / E2 Dominates'}
                </span>
              </div>
              <div className="text-sm font-bold text-white mt-1.5">{willRes.majorProduct}</div>
              <p className="text-white/75 mt-1.5 leading-relaxed">{willRes.mechanismNote}</p>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
          <div className="p-3.5 rounded-xl bg-[#080C1F] border border-white/10 space-y-3">
            <div>
              <div className="text-[10px] font-mono uppercase text-white/45 mb-1">Left Group (R–)</div>
              <div className="flex flex-wrap gap-1.5">
                {([
                  { id: 'CH3_1°', label: 'CH₃ / 1° Alkyl' },
                  { id: '3°_benzyl_allyl', label: '3° / Benzyl / Allyl' },
                  { id: 'aryl', label: 'Aryl (C₆H₅–)' },
                ] as const).map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setLeftGrp(g.id)}
                    className={`px-2.5 py-1 rounded-lg border font-semibold cursor-pointer ${
                      leftGrp === g.id
                        ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                        : 'bg-white/5 border-white/10 text-white/65'
                    }`}
                  >
                    {g.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="text-[10px] font-mono uppercase text-white/45 mb-1">Right Group (–R′)</div>
              <div className="flex flex-wrap gap-1.5">
                {([
                  { id: 'CH3_1°', label: 'CH₃ / 1° Alkyl' },
                  { id: '3°_benzyl_allyl', label: '3° / Benzyl / Allyl' },
                  { id: 'aryl', label: 'Aryl (C₆H₅–)' },
                ] as const).map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setRightGrp(g.id)}
                    className={`px-2.5 py-1 rounded-lg border font-semibold cursor-pointer ${
                      rightGrp === g.id
                        ? 'bg-purple-500/20 border-purple-400 text-purple-200'
                        : 'bg-white/5 border-white/10 text-white/65'
                    }`}
                  >
                    {g.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-[#080C1F] border border-white/10 space-y-2 flex flex-col justify-between">
            <div>
              <div className="text-[10px] font-mono uppercase text-white/45">
                1 eq. Hot Conc. HI Cleavage Products
              </div>
              <div className="text-sm font-bold text-amber-200 mt-1">{hiRes.products}</div>
              <p className="text-white/75 mt-1.5 leading-relaxed">{hiRes.pathway}</p>
            </div>
            <div className="p-2 rounded-lg bg-black/40 border border-white/10 text-[11px] text-cyan-200 font-mono">
              Anisole EAS Reminder: –OCH₃ directs o/p cleanly (90% p-bromoanisole in CH₃COOH without FeBr₃).
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
