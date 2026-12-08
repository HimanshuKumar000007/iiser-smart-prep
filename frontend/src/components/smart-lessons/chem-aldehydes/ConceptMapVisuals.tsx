'use client';

import React, { useMemo, useState } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import { Atom, FlaskConical, Scale, Hammer } from 'lucide-react';
import {
  CARBONYL_DIAGNOSTICS,
  CARBOXYLIC_PKA_BENCHMARKS,
  classifyAlphaReaction,
} from './chemAldehydesEngine';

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

// ─── VISUALIZER 1: CARBONYL PREPARATIONS, REACTIVITY & pH CONDENSATION ───────────────────

export function CarbonylPrepAndAdductVisualizer() {
  const [subTab, setSubTab] = useState<'prep' | 'adduct'>('prep');
  const [prepId, setPrepId] = useState<'rosenmund' | 'dibal' | 'etard' | 'gattermann' | 'cd'>('rosenmund');
  const [condensationPH, setCondensationPH] = useState<number>(3.5);

  const PREP_CARDS: Record<
    'rosenmund' | 'dibal' | 'etard' | 'gattermann' | 'cd',
    { title: string; equation: string; keyPoint: string }
  > = {
    rosenmund: {
      title: 'Rosenmund Reduction (Acyl Chloride → Aldehyde)',
      equation: 'R–COCl + H₂ —(Pd / BaSO₄, S or quinoline)→ R–CHO + HCl',
      keyPoint: 'BaSO₄ + S poison prevents over-reduction to 1° alcohol. Fails for HCHO because HCOCl is unstable.',
    },
    dibal: {
      title: 'DIBAL-H Selective Reduction (Nitriles & Esters → Aldehyde)',
      equation: 'R–CN or R–COOR′ —(1. DIBAL-H / -78 °C, 2. H₂O)→ R–CHO',
      keyPoint: 'Stephen (SnCl₂/HCl) also stops R–CN at RCHO; DIBAL-H cleanly reduces BOTH nitriles and esters at low temperature.',
    },
    etard: {
      title: 'Etard Reaction (Toluene → Benzaldehyde)',
      equation: 'C₆H₅–CH₃ + 2 CrO₂Cl₂ (CS₂) → [Brown Cr Adduct] —(H₃O⁺)→ C₆H₅–CHO',
      keyPoint: 'Chromyl chloride traps benzylic oxidation mid-way, avoiding over-oxidation to benzoic acid.',
    },
    gattermann: {
      title: 'Gattermann–Koch Synthesis (Benzene → Benzaldehyde)',
      equation: 'C₆H₆ + CO + HCl —(Anhyd. AlCl₃ / CuCl)→ C₆H₅–CHO',
      keyPoint: 'Formylates an unsubstituted aromatic ring cleanly using carbon monoxide + HCl.',
    },
    cd: {
      title: 'Dialkylcadmium Route (Acyl Chloride → Ketone)',
      equation: '2 R–COCl + R′₂Cd → 2 R–CO–R′ + CdCl₂',
      keyPoint: 'Milder organocadmium reagent stops selectively at Ketone (unlike RMgX, which adds again to give a 3° alcohol!).',
    },
  };

  const phStatus = useMemo(() => {
    if (condensationPH < 2.5) {
      return {
        rateLabel: 'TOO ACIDIC (Rate Drops!)',
        tone: 'text-rose-300 border-rose-400/50 bg-rose-500/15',
        reason: 'Low pH protonates almost all NH₂–Z into non-nucleophilic ⁺NH₃–Z, stalling attack on C=O.',
      };
    }
    if (condensationPH <= 4.5) {
      return {
        rateLabel: 'OPTIMAL pH (~3.5 Peak Rate)',
        tone: 'text-emerald-300 border-emerald-400/50 bg-emerald-500/15',
        reason: 'Just enough H⁺ protonates C=O oxygen (enhancing δ+ electrophilicity) & dehydrates the carbinolamine while leaving ample free nucleophilic NH₂–Z!',
      };
    }
    return {
      rateLabel: 'TOO BASIC / WEAK ACID (Rate Drops!)',
      tone: 'text-amber-300 border-amber-400/50 bg-amber-500/15',
      reason: 'Insufficient H⁺ to activate C=O or promote –OH elimination during dehydration to the >C=N–Z imine.',
    };
  }, [condensationPH]);

  return (
    <div className="rounded-2xl border border-white/10 bg-[#050816] p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Atom className="w-4 h-4 text-sky-400" />
          <span className="text-sm font-bold text-white font-heading">
            Named Carbonyl Syntheses & pH-Optimal Imine Condensation Studio
          </span>
        </div>
        <div className="inline-flex p-1 rounded-xl bg-[#080C1F] border border-white/10">
          {[
            { id: 'prep', label: 'Named Syntheses' },
            { id: 'adduct', label: 'pH & Reactivity' },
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

      {subTab === 'prep' ? (
        <div className="space-y-3 text-xs">
          <div className="flex flex-wrap gap-1.5">
            {([
              { id: 'rosenmund', label: 'Rosenmund (Pd/BaSO₄)' },
              { id: 'dibal', label: 'DIBAL-H / Stephen' },
              { id: 'etard', label: 'Etard (CrO₂Cl₂)' },
              { id: 'gattermann', label: 'Gattermann–Koch' },
              { id: 'cd', label: 'RCOCl + R₂Cd' },
            ] as const).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setPrepId(item.id)}
                className={`px-2.5 py-1.5 rounded-lg font-semibold border cursor-pointer ${
                  prepId === item.id
                    ? 'bg-sky-500/20 border-sky-400 text-sky-200'
                    : 'bg-white/5 border-white/10 text-white/65 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="p-3.5 rounded-xl bg-[#080C1F] border border-white/10 space-y-2">
            <div className="text-sm font-bold text-white">{PREP_CARDS[prepId].title}</div>
            <div className="font-mono text-cyan-300 bg-black/40 p-2 rounded-lg border border-white/10">
              {PREP_CARDS[prepId].equation}
            </div>
            <p className="text-white/75 leading-relaxed">{PREP_CARDS[prepId].keyPoint}</p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
          <div className="p-3.5 rounded-xl bg-[#080C1F] border border-white/10 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-white">C=O + H₂N–Z Condensation pH</span>
              <span className="font-mono font-bold text-cyan-300">pH {condensationPH.toFixed(1)}</span>
            </div>
            <input
              type="range"
              min={1.0}
              max={8.0}
              step={0.5}
              value={condensationPH}
              onChange={(e) => setCondensationPH(Number(e.target.value))}
              className="w-full accent-sky-400"
            />
            <div className={`p-2.5 rounded-lg border ${phStatus.tone}`}>
              <div className="font-bold">{phStatus.rateLabel}</div>
              <p className="mt-1 opacity-90">{phStatus.reason}</p>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-[#080C1F] border border-white/10 space-y-2 flex flex-col justify-between">
            <div>
              <div className="text-[10px] font-mono uppercase text-white/45">
                Nucleophilic Addition Reactivity Order
              </div>
              <div className="text-sm font-bold text-cyan-200 mt-1">
                HCHO &gt; CH₃CHO &gt; PhCHO &gt; CH₃COCH₃ &gt; PhCOCH₃
              </div>
              <p className="text-white/75 mt-1.5 leading-relaxed">
                Two factors disfavour ketones relative to aldehydes: (1) two bulky alkyl groups crowd the 120° → 109.5° transition state; (2) two +I alkyls neutralise C(δ+) electrophilicity.
              </p>
            </div>
            <div className="p-2 rounded-lg bg-black/40 border border-white/10 text-[11px] text-amber-200">
              NaHSO₃ forms isolable crystalline adducts cleanly with Aldehydes &amp; unhindered Methyl Ketones!
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── VISUALIZER 2: TOLLENS / FEHLING / IODOFORM & ALDOL vs CANNIZZARO ───────────────────

export function CarbonylDiagnosticsAndAldolVisualizer() {
  const [subTab, setSubTab] = useState<'tests' | 'alpha'>('tests');
  const [subId, setSubId] = useState(CARBONYL_DIAGNOSTICS[0].id);
  const [alphaH, setAlphaH] = useState(3);
  const [strongHeat, setStrongHeat] = useState(true);

  const diag =
    CARBONYL_DIAGNOSTICS.find((d) => d.id === subId) || CARBONYL_DIAGNOSTICS[0];

  const alphaRes = useMemo(
    () => classifyAlphaReaction(alphaH, strongHeat),
    [alphaH, strongHeat]
  );

  return (
    <div className="rounded-2xl border border-white/10 bg-[#050816] p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <FlaskConical className="w-4 h-4 text-teal-400" />
          <span className="text-sm font-bold text-white font-heading">
            Tollens’ / Fehling’s / Iodoform Matrix & Aldol vs Cannizzaro Simulator
          </span>
        </div>
        <div className="inline-flex p-1 rounded-xl bg-[#080C1F] border border-white/10">
          {[
            { id: 'tests', label: 'Diagnostic Wet Tests' },
            { id: 'alpha', label: 'Aldol vs Cannizzaro' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setSubTab(t.id as any)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                subTab === t.id
                  ? 'bg-teal-500/20 text-teal-200 border border-teal-400/40'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {subTab === 'tests' ? (
        <div className="space-y-3 text-xs">
          <div className="flex flex-wrap gap-1.5">
            {CARBONYL_DIAGNOSTICS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSubId(item.id)}
                className={`px-2.5 py-1.5 rounded-lg font-semibold border cursor-pointer ${
                  subId === item.id
                    ? 'bg-teal-500/20 border-teal-400 text-teal-200'
                    : 'bg-white/5 border-white/10 text-white/65 hover:text-white'
                }`}
              >
                {item.formula} ({item.name.split(' ')[0]})
              </button>
            ))}
          </div>

          <div className="p-3.5 rounded-xl bg-[#080C1F] border border-white/10 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <strong className="text-sm text-white">
                {diag.name} — {diag.formula}
              </strong>
              <span className="text-[11px] font-mono text-amber-200">
                All give orange-red 2,4-DNP hydrazone
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {[
                { label: 'Tollens’ (Ag⁺ Mirror)', pass: diag.tollens },
                { label: 'Fehling’s (Red Cu₂O)', pass: diag.fehling },
                { label: 'Iodoform (Yellow CHI₃)', pass: diag.iodoform },
              ].map((t) => (
                <div
                  key={t.label}
                  className={`p-2.5 rounded-lg border font-semibold flex items-center justify-between ${
                    t.pass
                      ? 'bg-emerald-500/15 border-emerald-400/40 text-emerald-200'
                      : 'bg-rose-500/10 border-rose-400/30 text-rose-200'
                  }`}
                >
                  <span>{t.label}</span>
                  <span className="font-mono">{t.pass ? 'POSITIVE' : 'NEGATIVE'}</span>
                </div>
              ))}
            </div>

            <p className="text-white/75 leading-relaxed">{diag.reason}</p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
          <div className="p-3.5 rounded-xl bg-[#080C1F] border border-white/10 space-y-3">
            <label className="flex items-center justify-between gap-3">
              <span className="text-white/75 font-semibold">
                α-Hydrogens on Substrate ({alphaH})
              </span>
              <input
                type="range"
                min={0}
                max={6}
                step={1}
                value={alphaH}
                onChange={(e) => setAlphaH(Number(e.target.value))}
                className="flex-1 accent-teal-400"
              />
            </label>
            <div className="flex items-center justify-between">
              <span className="text-white/70">Reaction Heating (Δ):</span>
              <button
                type="button"
                onClick={() => setStrongHeat((h) => !h)}
                className={`px-3 py-1 rounded-lg border font-semibold cursor-pointer ${
                  strongHeat
                    ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                    : 'bg-white/5 border-white/10 text-white/60'
                }`}
              >
                {strongHeat ? 'Heated (Dehydrates Aldol)' : 'Cold / Mild'}
              </button>
            </div>
            <div className="text-[11px] font-mono text-white/55">
              Zero α-H Examples: HCHO, C₆H₅CHO, (CH₃)₃CCHO (Chloral CCl₃CHO behaves analogously under base cleavage).
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-[#080C1F] border border-white/10 space-y-2 flex flex-col justify-between">
            <div>
              <div className="text-[10px] font-mono uppercase text-white/45">
                Triggered Alkaline Carbonyl Reaction
              </div>
              <div className="text-base font-bold text-teal-200 mt-1">{alphaRes.pathway}</div>
              <p className="text-white/75 mt-1.5 leading-relaxed">{alphaRes.productsSummary}</p>
            </div>
            <div className="p-2 rounded-lg bg-black/40 border border-white/10 text-[11px] text-cyan-200">
              Cross-Aldol of 2 different aldehydes (both carrying α-H) yields up to 4 isomeric products!
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── VISUALIZER 3: CARBOXYLIC SIDE-CHAIN KMnO4 & pKa RANKER ───────────────────────────────

export function CarboxylicPrepAndAcidityVisualizer() {
  const [subTab, setSubTab] = useState<'pka' | 'sidechain'>('pka');
  const [selectedId, setSelectedId] = useState(CARBOXYLIC_PKA_BENCHMARKS[4].id);
  const [alkylSide, setAlkylSide] = useState<'methyl' | 'propyl' | 'isopropyl' | 'tbutyl'>('isopropyl');

  const activeAcid =
    CARBOXYLIC_PKA_BENCHMARKS.find((a) => a.id === selectedId) || CARBOXYLIC_PKA_BENCHMARKS[0];

  return (
    <div className="rounded-2xl border border-white/10 bg-[#050816] p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Scale className="w-4 h-4 text-purple-400" />
          <span className="text-sm font-bold text-white font-heading">
            Carboxylic pKa Inductive Ranker & Benzylic Side-Chain Oxidation
          </span>
        </div>
        <div className="inline-flex p-1 rounded-xl bg-[#080C1F] border border-white/10">
          {[
            { id: 'pka', label: 'Carboxylic pKa Scale' },
            { id: 'sidechain', label: 'KMnO₄ Side-Chain Cleavage' },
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

      {subTab === 'pka' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 text-xs">
          <div className="lg:col-span-7 space-y-1.5 max-h-56 overflow-y-auto pr-1">
            {CARBOXYLIC_PKA_BENCHMARKS.map((item) => {
              const isSel = item.id === activeAcid.id;
              const barPct = Math.max(12, Math.min(100, ((6 - item.pKa) / 6) * 100));
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`w-full text-left p-2 rounded-xl border transition-colors cursor-pointer ${
                    isSel
                      ? 'bg-purple-500/15 border-purple-400/60'
                      : 'bg-[#080C1F] border-white/10 hover:border-white/25'
                  }`}
                >
                  <div className="flex justify-between mb-1">
                    <span className="font-semibold text-white">{item.name}</span>
                    <span className="font-mono text-pink-300 font-bold">pKa {item.pKa}</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-pink-500 to-purple-400"
                      style={{ width: `${barPct}%` }}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-5 p-3.5 rounded-xl bg-[#080C1F] border border-white/10 flex flex-col justify-between space-y-2">
            <div>
              <div className="text-[10px] font-mono uppercase text-white/45">Selected Acid</div>
              <div className="text-base font-bold text-white">{activeAcid.name}</div>
              <div className="text-xl font-mono font-bold text-pink-300 mt-1">
                pKa = {activeAcid.pKa}
              </div>
              <p className="text-white/75 mt-2 leading-relaxed">{activeAcid.note}</p>
            </div>
            <div className="p-2 rounded-lg bg-black/40 border border-white/10 text-[11px] text-amber-200">
              <strong>Compare to Phenol:</strong> RCOO⁻ spreads charge onto 2 identical oxygens (pKa ~4.7) vs PhO⁻ onto ring carbons (pKa 10.0).
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-3 text-xs">
          <div className="flex flex-wrap gap-1.5">
            {([
              { id: 'methyl', label: 'Toluene (–CH₃)' },
              { id: 'propyl', label: 'Propylbenzene (–CH₂CH₂CH₃)' },
              { id: 'isopropyl', label: 'Cumene (–CH(CH₃)₂)' },
              { id: 'tbutyl', label: 'tert-Butylbenzene (–C(CH₃)₃)' },
            ] as const).map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setAlkylSide(s.id)}
                className={`px-2.5 py-1.5 rounded-lg font-semibold border cursor-pointer ${
                  alkylSide === s.id
                    ? 'bg-purple-500/20 border-purple-400 text-purple-200'
                    : 'bg-white/5 border-white/10 text-white/65'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>

          <div className="p-3.5 rounded-xl bg-[#080C1F] border border-white/10">
            {alkylSide === 'tbutyl' ? (
              <div className="text-rose-200">
                <strong>NO BENZYLIC OXIDATION:</strong> Quaternary benzylic carbon C(CH₃)₃ carries <strong>zero α-C–H bonds</strong>, so vigorous alkaline KMnO₄/Δ leaves the hydrocarbon intact!
              </div>
            ) : (
              <div className="text-emerald-200">
                <strong>OXIDISES TO BENZOIC ACID (C₆H₅COOH):</strong> Because at least 1 benzylic C–H bond is present, hot KMnO₄/KOH cleaves the entire alkyl tail cleanly to benzoate → C₆H₅COOH upon acidification!
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── VISUALIZER 4: CARBOXYLIC DERIVATIVES, HVZ & REDUCTION SELECTIVITY ────────────────────

export function CarboxylicReactionsAndHVZVisualizer() {
  const [subTab, setSubTab] = useState<'reagents' | 'hvz'>('reagents');
  const [reagent, setReagent] = useState<'socl2' | 'nahco3' | 'lialh4' | 'nabh4' | 'caosoda'>('nabh4');
  const [hvzSubstrate, setHvzSubstrate] = useState<'propanoic' | 'formic' | 'pivalic'>('propanoic');

  const RXN_MAP: Record<
    'socl2' | 'nahco3' | 'lialh4' | 'nabh4' | 'caosoda',
    { reagentLabel: string; product: string; detail: string }
  > = {
    socl2: {
      reagentLabel: 'SOCl₂ (Thionyl Chloride)',
      product: 'R–COCl + SO₂↑ + HCl↑',
      detail: 'Cleanest acyl chloride synthesis because gaseous SO₂ and HCl escape cleanly without extra separation.',
    },
    nahco3: {
      reagentLabel: 'aq. NaHCO₃ (Bicarbonate Test)',
      product: 'R–COO⁻Na⁺ + H₂O + CO₂↑ (Brisk Effervescence)',
      detail: 'Classic diagnostic separating carboxylic acids (pKa < 6.3) cleanly from alcohols and unsubstituted phenols!',
    },
    lialh4: {
      reagentLabel: 'LiAlH₄ / ether or B₂H₆',
      product: 'R–CH₂–OH (1° Alcohol)',
      detail: 'Diborane (B₂H₆) is uniquely chemoselective for –COOH, whereas LiAlH₄ reduces nearly every carbonyl/ester/acid present.',
    },
    nabh4: {
      reagentLabel: 'NaBH₄ (Sodium Borohydride)',
      product: 'NO REDUCTION OF –COOH!',
      detail: 'Crucial selectivity rule: NaBH₄ reduces aldehydes/ketones cleanly in the presence of –COOH or esters without touching –COOH.',
    },
    caosoda: {
      reagentLabel: 'NaOH + CaO, Δ (Soda-Lime)',
      product: 'R–H (Alkane with -1 C) + Na₂CO₃',
      detail: 'Removes the carboxyl carbon completely as carbonate; Kolbe electrolysis instead doubles R· into R–R at the anode.',
    },
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-[#050816] p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Hammer className="w-4 h-4 text-amber-400" />
          <span className="text-sm font-bold text-white font-heading">
            Carboxylic Reactions, Selective Reductions & HVZ α-Halogenation
          </span>
        </div>
        <div className="inline-flex p-1 rounded-xl bg-[#080C1F] border border-white/10">
          {[
            { id: 'reagents', label: 'Cleavage & Reductions' },
            { id: 'hvz', label: 'HVZ & Benzoic EAS' },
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

      {subTab === 'reagents' ? (
        <div className="space-y-3 text-xs">
          <div className="flex flex-wrap gap-1.5">
            {([
              { id: 'socl2', label: 'SOCl₂' },
              { id: 'nahco3', label: 'NaHCO₃ Test' },
              { id: 'lialh4', label: 'LiAlH₄ / B₂H₆' },
              { id: 'nabh4', label: 'NaBH₄ (Trap!)' },
              { id: 'caosoda', label: 'NaOH + CaO / Δ' },
            ] as const).map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => setReagent(r.id)}
                className={`px-2.5 py-1.5 rounded-lg font-bold border cursor-pointer ${
                  reagent === r.id
                    ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                    : 'bg-white/5 border-white/10 text-white/65'
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>

          <div className="p-3.5 rounded-xl bg-[#080C1F] border border-white/10 space-y-2">
            <div className="flex flex-wrap justify-between gap-2">
              <strong className="text-sm text-white">R–COOH + {RXN_MAP[reagent].reagentLabel}</strong>
              <span className="font-mono text-amber-300 font-bold">{RXN_MAP[reagent].product}</span>
            </div>
            <p className="text-white/75 leading-relaxed">{RXN_MAP[reagent].detail}</p>
          </div>
        </div>
      ) : (
        <div className="space-y-3 text-xs">
          <div className="flex flex-wrap gap-1.5">
            {([
              { id: 'propanoic', label: 'Propanoic Acid (CH₃CH₂COOH • 2 α-H)' },
              { id: 'formic', label: 'Formic Acid (HCOOH • 0 α-H)' },
              { id: 'pivalic', label: '2,2-Dimethylpropanoic ((CH₃)₃CCOOH • 0 α-H)' },
            ] as const).map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setHvzSubstrate(s.id)}
                className={`px-2.5 py-1.5 rounded-lg font-semibold border cursor-pointer ${
                  hvzSubstrate === s.id
                    ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                    : 'bg-white/5 border-white/10 text-white/65'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>

          <div className="p-3.5 rounded-xl bg-[#080C1F] border border-white/10 space-y-2">
            {hvzSubstrate === 'propanoic' ? (
              <div className="text-emerald-200">
                <strong>HVZ SUCCEEDS:</strong> CH₃CH₂COOH + Br₂ / Red P → H₂O →{' '}
                <strong>2-Bromopropanoic acid (CH₃CH(Br)COOH)</strong> strictly at the α-carbon!
              </div>
            ) : (
              <div className="text-rose-200">
                <strong>HVZ FAILS:</strong> No α-hydrogen attached to C2! Hell–Volhard–Zelinsky requires enolisable α-C–H (note: HCOOH instead oxidises cleanly with halogens to CO₂ + HX!).
              </div>
            )}
            <div className="p-2 rounded-lg bg-black/40 border border-white/10 text-[11px] text-cyan-200">
              Benzoic Acid EAS Reminder: –COOH directs Br₂/FeBr₃ &amp; HNO₃/H₂SO₄ strictly META and completely blocks Friedel–Crafts alkylation/acylation (binds AlCl₃).
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
