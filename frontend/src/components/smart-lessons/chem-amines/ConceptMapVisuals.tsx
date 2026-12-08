'use client';

import React, { useMemo, useState } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import { Scale, Filter, ShieldCheck, Palette } from 'lucide-react';
import {
  AMINE_PKB_BENCHMARKS,
  computeAmineSolutionPH,
} from './chemAminesEngine';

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

// ─── VISUALIZER 1: AMINE BASICITY PARADOX & GABRIEL / HOFFMANN PREP ──────────────────────

export function AmineBasicityAndPrepVisualizer() {
  const [subTab, setSubTab] = useState<'basicity' | 'prep'>('basicity');
  const [seriesFilter, setSeriesFilter] = useState<'all' | 'ethyl' | 'methyl'>('all');
  const [selectedId, setSelectedId] = useState<string>(AMINE_PKB_BENCHMARKS[4].id);
  const [concM, setConcM] = useState<number>(0.1);
  const [gabrielTarget, setGabrielTarget] = useState<'1°' | '3°' | 'aryl'>('1°');

  const visibleAmines = useMemo(() => {
    if (seriesFilter === 'ethyl') {
      return AMINE_PKB_BENCHMARKS.filter((a) => ['et2nh', 'et3n', 'etnh2', 'nh3', 'aniline'].includes(a.id));
    }
    if (seriesFilter === 'methyl') {
      return AMINE_PKB_BENCHMARKS.filter((a) => ['me2nh', 'menh2', 'me3n', 'nh3', 'aniline'].includes(a.id));
    }
    return AMINE_PKB_BENCHMARKS;
  }, [seriesFilter]);

  const activeAmine =
    AMINE_PKB_BENCHMARKS.find((a) => a.id === selectedId) || AMINE_PKB_BENCHMARKS[0];

  const phData = useMemo(
    () => computeAmineSolutionPH(concM, activeAmine.pKb),
    [concM, activeAmine.pKb]
  );

  return (
    <div className="rounded-2xl border border-white/10 bg-[#050816] p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Scale className="w-4 h-4 text-sky-400" />
          <span className="text-sm font-bold text-white font-heading">
            Gas vs Aqueous Amine pKb Explorer & Gabriel / Hoffmann Lab
          </span>
        </div>
        <div className="inline-flex p-1 rounded-xl bg-[#080C1F] border border-white/10">
          {[
            { id: 'basicity', label: 'Aqueous pKb & pH' },
            { id: 'prep', label: 'Gabriel & Hoffmann' },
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

      {subTab === 'basicity' ? (
        <div className="space-y-3 text-xs">
          <div className="flex flex-wrap gap-1.5">
            {([
              { id: 'all', label: 'All Amines' },
              { id: 'methyl', label: 'Methyl Series (2° > 1° > 3°)' },
              { id: 'ethyl', label: 'Ethyl Series (2° > 3° > 1°)' },
            ] as const).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setSeriesFilter(f.id)}
                className={`px-2.5 py-1 rounded-lg font-semibold border cursor-pointer ${
                  seriesFilter === f.id
                    ? 'bg-sky-500/20 border-sky-400 text-sky-200'
                    : 'bg-white/5 border-white/10 text-white/65 hover:text-white'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
            <div className="lg:col-span-7 space-y-1.5 max-h-56 overflow-y-auto pr-1">
              {visibleAmines.map((item) => {
                const isSel = item.id === activeAmine.id;
                const barPct = Math.max(10, Math.min(100, ((10.5 - item.pKb) / 8.0) * 100));
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    className={`w-full text-left p-2 rounded-xl border transition-colors cursor-pointer ${
                      isSel
                        ? 'bg-sky-500/15 border-sky-400/60'
                        : 'bg-[#080C1F] border-white/10 hover:border-white/25'
                    }`}
                  >
                    <div className="flex justify-between mb-1">
                      <span className="font-semibold text-white">
                        {item.formula} ({item.degree}) — {item.name}
                      </span>
                      <span className="font-mono text-cyan-300 font-bold">pKb {item.pKb.toFixed(2)}</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-cyan-400 to-sky-500"
                        style={{ width: `${barPct}%` }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-5 p-3.5 rounded-xl bg-[#080C1F] border border-white/10 flex flex-col justify-between space-y-2.5">
              <div>
                <div className="text-[10px] font-mono uppercase text-white/45">
                  Selected: {activeAmine.degree} • {activeAmine.formula}
                </div>
                <p className="text-white/80 mt-1 leading-relaxed">{activeAmine.aqueousReason}</p>
                <div className="text-[11px] font-mono text-amber-200/90 mt-1.5">
                  {activeAmine.gasOrderNote}
                </div>
              </div>

              <div className="p-2.5 rounded-lg bg-black/40 border border-white/10 space-y-2">
                <label className="flex items-center justify-between gap-2">
                  <span className="text-white/70">Conc. ({concM.toFixed(2)} M)</span>
                  <input
                    type="range"
                    min={0.01}
                    max={0.5}
                    step={0.01}
                    value={concM}
                    onChange={(e) => setConcM(Number(e.target.value))}
                    className="flex-1 accent-cyan-400"
                  />
                </label>
                <div className="grid grid-cols-3 gap-1.5 text-center font-mono">
                  <div className="p-1.5 rounded bg-white/5">
                    <div className="text-[9px] text-white/45">pH</div>
                    <div className="text-cyan-300 font-bold">{phData.pH.toFixed(2)}</div>
                  </div>
                  <div className="p-1.5 rounded bg-white/5">
                    <div className="text-[9px] text-white/45">pOH</div>
                    <div className="text-sky-300 font-bold">{phData.pOH.toFixed(2)}</div>
                  </div>
                  <div className="p-1.5 rounded bg-white/5">
                    <div className="text-[9px] text-white/45">% Ionised</div>
                    <div className="text-emerald-300 font-bold">{phData.percentIonised.toFixed(2)}%</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
          <div className="p-3.5 rounded-xl bg-[#080C1F] border border-white/10 space-y-2.5">
            <div className="text-sm font-bold text-white">Gabriel Phthalimide Substrate Test</div>
            <div className="flex flex-wrap gap-1.5">
              {([
                { id: '1°', label: '1° R–X (CH₃CH₂Br)' },
                { id: '3°', label: '3° R–X ((CH₃)₃CBr)' },
                { id: 'aryl', label: 'Aryl (C₆H₅Br)' },
              ] as const).map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setGabrielTarget(g.id)}
                  className={`px-2.5 py-1 rounded-lg border font-bold cursor-pointer ${
                    gabrielTarget === g.id
                      ? 'bg-sky-500/20 border-sky-400 text-sky-200'
                      : 'bg-white/5 border-white/10 text-white/65'
                  }`}
                >
                  {g.label}
                </button>
              ))}
            </div>
            <div className="p-2.5 rounded-lg bg-black/40 border border-white/10">
              {gabrielTarget === '1°' ? (
                <span className="text-emerald-200">
                  <strong>CLEAN SN2 SUCCESS:</strong> Potassium phthalimide attacks CH₃CH₂Br → hydrolysis delivers pure Ethanamine (CH₃CH₂NH₂) with zero 2°/3° contamination!
                </span>
              ) : gabrielTarget === '3°' ? (
                <span className="text-rose-200">
                  <strong>FAILS VIA E2 ELIMINATION:</strong> Potassium phthalimide acts as a base on hindered 3° bromide, forming 2-methylpropene instead of tert-butylamine!
                </span>
              ) : (
                <span className="text-rose-200">
                  <strong>ANILINE CANNOT BE MADE:</strong> C₆H₅Br has sp² partial double-bond C–Br character and refuses backside SN2 attack by phthalimide anion!
                </span>
              )}
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-[#080C1F] border border-white/10 space-y-2">
            <div className="text-sm font-bold text-white">Hoffmann Bromamide (-1 C Step-Down)</div>
            <div className="font-mono text-cyan-300 bg-black/40 p-2 rounded-lg border border-white/10">
              R–CO–NH₂ + Br₂ + 4 NaOH → R–NH₂ + Na₂CO₃ + 2 NaBr + 2 H₂O
            </div>
            <p className="text-white/75 leading-relaxed">
              Removes the carbonyl carbon as carbonate, dropping chain length cleanly by 1 carbon (e.g. Benzamide → Aniline, Propanamide → Ethanamine) while preserving stereochemistry!
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── VISUALIZER 2: HINSBERG, CARBYLAMINE & HNO2 TESTS ────────────────────────────────────

export function HinsbergAndTestsVisualizer() {
  const [degree, setDegree] = useState<'1°_aliph' | '1°_aryl' | '2°' | '3°'>('1°_aliph');

  const TEST_PROFILE: Record<
    '1°_aliph' | '1°_aryl' | '2°' | '3°',
    {
      label: string;
      hinsberg: string;
      kohSolubility: string;
      carbylamine: string;
      hno2: string;
    }
  > = {
    '1°_aliph': {
      label: '1° Aliphatic Amine (e.g. C₂H₅NH₂)',
      hinsberg: 'Forms N-ethylbenzenesulfonamide (PhSO₂–NH–C₂H₅)',
      kohSolubility: 'SOLUBLE in aq. KOH (acidic N–H proton remaining!)',
      carbylamine: 'POSITIVE — Intolerable foul isocyanide (C₂H₅NC)',
      hno2: 'Quantitative N₂↑ gas evolution + Ethanol (C₂H₅OH)',
    },
    '1°_aryl': {
      label: '1° Aromatic Amine (Aniline, C₆H₅NH₂)',
      hinsberg: 'Forms N-phenylbenzenesulfonamide (PhSO₂–NH–C₆H₅)',
      kohSolubility: 'SOLUBLE in aq. KOH (acidic sulfonamide N–H!)',
      carbylamine: 'POSITIVE — Foul phenyl isocyanide (C₆H₅NC)',
      hno2: 'Forms STABLE arenediazonium chloride (ArN₂⁺Cl⁻) at 273–278 K (gives orange dye with β-naphthol!)',
    },
    '2°': {
      label: '2° Secondary Amine (e.g. (C₂H₅)₂NH)',
      hinsberg: 'Forms N,N-diethylbenzenesulfonamide (PhSO₂–N(C₂H₅)₂)',
      kohSolubility: 'INSOLUBLE precipitate in aq. KOH (zero N–H left!)',
      carbylamine: 'NEGATIVE (fails test cleanly)',
      hno2: 'Separates as yellow oily N-nitrosamine (R₂N–N=O, Liebermann test)',
    },
    '3°': {
      label: '3° Tertiary Amine (e.g. (C₂H₅)₃N)',
      hinsberg: 'DOES NOT REACT with Benzenesulfonyl Chloride (PhSO₂Cl)',
      kohSolubility: 'Remains unchanged & insoluble in KOH (dissolves cleanly in HCl!)',
      carbylamine: 'NEGATIVE',
      hno2: 'Dissolves simply as soluble triethylammonium nitrite salt (no N₂ gas)',
    },
  };

  const active = TEST_PROFILE[degree];

  return (
    <div className="rounded-2xl border border-white/10 bg-[#050816] p-4 sm:p-5 space-y-4">
      <div className="flex items-center gap-2">
        <Filter className="w-4 h-4 text-teal-400" />
        <span className="text-sm font-bold text-white font-heading">
          1° / 2° / 3° Amine Separation Lab (Hinsberg, Carbylamine & Cold HNO₂)
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5 text-xs">
        {(['1°_aliph', '1°_aryl', '2°', '3°'] as const).map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => setDegree(d)}
            className={`px-3 py-1.5 rounded-lg font-bold border cursor-pointer ${
              degree === d
                ? 'bg-teal-500/20 border-teal-400 text-teal-200'
                : 'bg-white/5 border-white/10 text-white/65 hover:text-white'
            }`}
          >
            {TEST_PROFILE[d].label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
        <div className="p-3 rounded-xl bg-[#080C1F] border border-white/10">
          <div className="text-[10px] font-mono uppercase text-cyan-300 mb-1">
            Hinsberg Step 1 (PhSO₂Cl)
          </div>
          <p className="text-white/85">{active.hinsberg}</p>
        </div>
        <div className="p-3 rounded-xl bg-[#080C1F] border border-white/10">
          <div className="text-[10px] font-mono uppercase text-teal-300 mb-1">
            Hinsberg Step 2 (aq. KOH Filter)
          </div>
          <p className="text-white/85">{active.kohSolubility}</p>
        </div>
        <div className="p-3 rounded-xl bg-[#080C1F] border border-white/10">
          <div className="text-[10px] font-mono uppercase text-amber-300 mb-1">
            Carbylamine Test (CHCl₃ + alc. KOH)
          </div>
          <p className="text-white/85">{active.carbylamine}</p>
        </div>
        <div className="p-3 rounded-xl bg-[#080C1F] border border-white/10">
          <div className="text-[10px] font-mono uppercase text-purple-300 mb-1">
            Cold HNO₂ (NaNO₂ + HCl, 273 K)
          </div>
          <p className="text-white/85">{active.hno2}</p>
        </div>
      </div>
    </div>
  );
}

// ─── VISUALIZER 3: ANILINE EAS & ACETANILIDE PROTECTION ───────────────────────────────────

export function AnilineEasProtectionVisualizer() {
  const [protectedForm, setProtectedForm] = useState(false);
  const [rxn, setRxn] = useState<'bromination' | 'nitration' | 'fc'>('nitration');

  return (
    <div className="rounded-2xl border border-white/10 bg-[#050816] p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-purple-400" />
          <span className="text-sm font-bold text-white font-heading">
            Aniline EAS Over-Activation & Acetanilide Masking Studio
          </span>
        </div>
        <button
          type="button"
          onClick={() => setProtectedForm((p) => !p)}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
            protectedForm
              ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
              : 'bg-rose-500/20 border-rose-400 text-rose-200'
          }`}
        >
          {protectedForm
            ? 'Protection ON: Acetanilide (–NHCOCH₃)'
            : 'Protection OFF: Unmasked Aniline (–NH₂)'}
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5 text-xs">
        {([
          { id: 'nitration', label: 'Nitration (HNO₃ / H₂SO₄)' },
          { id: 'bromination', label: 'Bromination (Br₂)' },
          { id: 'fc', label: 'Friedel–Crafts (AlCl₃)' },
        ] as const).map((r) => (
          <button
            key={r.id}
            type="button"
            onClick={() => setRxn(r.id)}
            className={`px-3 py-1.5 rounded-lg font-semibold border cursor-pointer ${
              rxn === r.id
                ? 'bg-purple-500/20 border-purple-400 text-purple-200'
                : 'bg-white/5 border-white/10 text-white/65'
            }`}
          >
            {r.label}
          </button>
        ))}
      </div>

      <div className="p-3.5 rounded-xl bg-[#080C1F] border border-white/10 text-xs space-y-2">
        {rxn === 'nitration' && (
          protectedForm ? (
            <div className="text-emerald-200 space-y-1">
              <div><strong>CLEAN PARA PRODUCT:</strong> Acetanilide + HNO₃/H₂SO₄ (288 K) → p-Nitroacetanilide (major) —(OH⁻/H⁺)→ <strong>p-Nitroaniline</strong> (~90% yield)!</div>
              <p className="text-white/70">Amide carbonyl pulls N lone pair partly away via –NH–COCH₃ resonance, keeping it non-basic enough not to form anilinium ions.</p>
            </div>
          ) : (
            <div className="text-rose-200 space-y-1">
              <div><strong>47% META TRAP:</strong> Free Aniline + HNO₃/H₂SO₄ → <strong>51% para + 47% META + 2% ortho</strong> + tarry oxidation!</div>
              <p className="text-white/70">Strong acid protonates basic aniline into meta-directing anilinium ion (C₆H₅NH₃⁺), ruining regioselectivity.</p>
            </div>
          )
        )}

        {rxn === 'bromination' && (
          protectedForm ? (
            <div className="text-emerald-200 space-y-1">
              <div><strong>MONOBROMO PARA SELECTIVITY:</strong> Acetanilide + Br₂/CH₃COOH → p-Bromoacetanilide —(H₃O⁺)→ <strong>4-Bromoaniline (major)</strong>!</div>
            </div>
          ) : (
            <div className="text-rose-200 space-y-1">
              <div><strong>TRI-BROMO WHITE PRECIPITATE:</strong> Aniline + Br₂/H₂O → instant white ppt of <strong>2,4,6-Tribromoaniline</strong> (strong +R activation).</div>
            </div>
          )
        )}

        {rxn === 'fc' && (
          <div className="text-amber-200 space-y-1">
            <div>
              <strong>FRIEDEL–CRAFTS FAILS ON ANILINE:</strong> Lewis base –NH₂ reacts directly with AlCl₃ to form the ionic complex{' '}
              <strong>C₆H₅NH₂⁺–AlCl₃⁻</strong>, deactivating the benzene ring completely!
            </div>
            <p className="text-white/70">Even Acetanilide reacts slowly in Friedel–Crafts; nitro/azo intermediates are usually preferred instead.</p>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── VISUALIZER 4: ARENEDIAZONIUM CONVERTER & AZO DYE pH LAB ──────────────────────────────

export function DiazoniumConverterAndAzoVisualizer() {
  const [subTab, setSubTab] = useState<'converter' | 'azo'>('converter');
  const [reagentId, setReagentId] = useState<'cucl' | 'ki' | 'hbf4' | 'h2o' | 'h3po2'>('h3po2');
  const [azoPartner, setAzoPartner] = useState<'phenol' | 'aniline'>('phenol');
  const [couplingPH, setCouplingPH] = useState<number>(9.5);

  const DIAZO_ROUTES: Record<
    'cucl' | 'ki' | 'hbf4' | 'h2o' | 'h3po2',
    { title: string; target: string; note: string }
  > = {
    cucl: {
      title: 'Sandmeyer (Cu₂Cl₂ / HCl or CuCN / KCN)',
      target: 'Ar–Cl, Ar–Br, or Ar–CN + N₂↑',
      note: 'Gattermann alternative uses Cu powder + HX cleanly; CuCN unlocks benzoic acids (H₃O⁺) and benzylamines (LiAlH₄).',
    },
    ki: {
      title: 'Aqueous KI (Gentle Warming)',
      target: 'Ar–I (Iodobenzene) + N₂↑ + KCl',
      note: 'Requires NO copper catalyst! Simply warming aqueous benzenediazonium chloride with KI displaces N₂.',
    },
    hbf4: {
      title: 'Balz–Schiemann (HBF₄ followed by Δ)',
      target: 'Ar–F (Fluorobenzene) + N₂↑ + BF₃',
      note: 'Isolates insoluble ArN₂⁺BF₄⁻ fluoroborate salt which pyrolyses safely to Ar–F (or with NaNO₂/Cu yields Ar–NO₂!).',
    },
    h2o: {
      title: 'Warm Aqueous Hydrolysis (> 283 K)',
      target: 'Ar–OH (Phenol) + N₂↑ + HCl',
      note: 'Shows why diazotisation must stay ice-cold (273–278 K) until needed.',
    },
    h3po2: {
      title: 'Mild Reductive Deamination (H₃PO₂ + H₂O or EtOH)',
      target: 'Ar–H (Substituted Benzene) + N₂↑ + H₃PO₃',
      note: 'Key retro-synthetic move: strip temporary o/p-directing –NH₂ off after bromination to obtain 1,3,5-tribromobenzene cleanly!',
    },
  };

  const isAzoOptimal =
    azoPartner === 'phenol'
      ? couplingPH >= 8.5 && couplingPH <= 10.5
      : couplingPH >= 4.0 && couplingPH <= 5.5;

  return (
    <div className="rounded-2xl border border-white/10 bg-[#050816] p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Palette className="w-4 h-4 text-amber-400" />
          <span className="text-sm font-bold text-white font-heading">
            Arenediazonium Converter (ArN₂⁺Cl⁻ → Ar–Y) & Azo Coupling pH Lab
          </span>
        </div>
        <div className="inline-flex p-1 rounded-xl bg-[#080C1F] border border-white/10">
          {[
            { id: 'converter', label: 'ArN₂⁺ → Ar–Y Toolkit' },
            { id: 'azo', label: 'Azo Dye Coupling pH' },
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

      {subTab === 'converter' ? (
        <div className="space-y-3 text-xs">
          <div className="flex flex-wrap gap-1.5">
            {([
              { id: 'cucl', label: 'CuCl/CuCN (Sandmeyer)' },
              { id: 'ki', label: 'aq. KI' },
              { id: 'hbf4', label: 'HBF₄ / Δ (ArF)' },
              { id: 'h2o', label: 'H₂O, 283 K+' },
              { id: 'h3po2', label: 'H₃PO₂ / EtOH (Ar–H)' },
            ] as const).map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => setReagentId(r.id)}
                className={`px-2.5 py-1.5 rounded-lg font-bold border cursor-pointer ${
                  reagentId === r.id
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
              <strong className="text-sm text-white">{DIAZO_ROUTES[reagentId].title}</strong>
              <span className="font-mono text-amber-300 font-bold">{DIAZO_ROUTES[reagentId].target}</span>
            </div>
            <p className="text-white/75 leading-relaxed">{DIAZO_ROUTES[reagentId].note}</p>
          </div>
        </div>
      ) : (
        <div className="space-y-3 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex gap-1.5">
              {([
                { id: 'phenol', label: 'ArN₂⁺ + Phenol (Target pH 9–10)' },
                { id: 'aniline', label: 'ArN₂⁺ + Aniline (Target pH 4–5)' },
              ] as const).map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setAzoPartner(p.id);
                    setCouplingPH(p.id === 'phenol' ? 9.5 : 4.5);
                  }}
                  className={`px-2.5 py-1 rounded-lg border font-semibold cursor-pointer ${
                    azoPartner === p.id
                      ? 'bg-pink-500/20 border-pink-400 text-pink-200'
                      : 'bg-white/5 border-white/10 text-white/65'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
            <span className="font-mono font-bold text-amber-300">pH {couplingPH.toFixed(1)}</span>
          </div>

          <input
            type="range"
            min={1.0}
            max={12.0}
            step={0.5}
            value={couplingPH}
            onChange={(e) => setCouplingPH(Number(e.target.value))}
            className="w-full accent-amber-400"
          />

          <div
            className={`p-3 rounded-xl border ${
              isAzoOptimal
                ? 'bg-emerald-500/15 border-emerald-400/50 text-emerald-200'
                : 'bg-rose-500/15 border-rose-400/50 text-rose-200'
            }`}
          >
            {isAzoOptimal ? (
              azoPartner === 'phenol' ? (
                <span>
                  <strong>ORANGE DYE FORMED:</strong> Weakly alkaline pH 9–10 converts phenol into strongly nucleophilic phenoxide (ArO⁻) while preserving electrophilic ArN₂⁺ → <strong>p-Hydroxyazobenzene</strong>!
                </span>
              ) : (
                <span>
                  <strong>YELLOW DYE FORMED:</strong> Weakly acidic pH 4–5 keeps aniline free as nucleophilic ArNH₂ without excessive conversion to ArNH₃⁺ → <strong>p-Aminoazobenzene</strong>!
                </span>
              )
            ) : (
              <span>
                <strong>COUPLING FAILS AT pH {couplingPH.toFixed(1)}:</strong>{' '}
                {couplingPH > 10.5
                  ? 'Excess OH⁻ converts electrophilic ArN₂⁺ into inactive diazohydroxide / diazoate (Ar–N=N–O⁻)!'
                  : azoPartner === 'phenol'
                    ? 'Too acidic — neutral phenol is not nucleophilic enough to attack weak ArN₂⁺ without phenoxide formation.'
                    : 'Either too acidic (protonates PhNH₂ → inactive PhNH₃⁺) or outside the optimal mildly acidic window.'}
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
