'use client';

import React, { useMemo, useState } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import { Hexagon, Layers, Pill, Dna } from 'lucide-react';
import {
  SUGAR_DIAGNOSTICS,
  AMINO_ACID_BENCHMARKS,
  computeIsoelectricPoint,
  VITAMIN_BENCHMARKS,
  analyzeDnaSequence,
} from './chemBiomoleculesEngine';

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

// ─── VISUALIZER 1: CARBOHYDRATE LINKAGES & GLUCOSE PROOFS ─────────────────────────────────

export function CarbohydrateAndGlucoseVisualizer() {
  const [subTab, setSubTab] = useState<'sugars' | 'proofs'>('sugars');
  const [sugarId, setSugarId] = useState(SUGAR_DIAGNOSTICS[2].id);
  const [proofId, setProofId] = useState<'hi' | 'br2' | 'hno3' | 'ac2o' | 'schiff'>('br2');

  const activeSugar =
    SUGAR_DIAGNOSTICS.find((s) => s.id === sugarId) || SUGAR_DIAGNOSTICS[0];

  const GLUCOSE_PROOFS: Record<
    'hi' | 'br2' | 'hno3' | 'ac2o' | 'schiff',
    { reagent: string; product: string; proof: string }
  > = {
    hi: {
      reagent: 'HI + Red Phosphorus (Prolonged Heating)',
      product: 'n-Hexane (CH₃–(CH₂)₄–CH₃)',
      proof: 'Confirms all 6 carbon atoms in glucose sit in a continuous unbranched straight chain.',
    },
    br2: {
      reagent: 'Bromine Water (Br₂ / H₂O, Mild Oxidant)',
      product: 'Gluconic Acid (Monocarboxylic Acid)',
      proof: 'Mild oxidant selectively oxidises C-1 only, proving the carbonyl group is an ALDEHYDE (–CHO), not an internal ketone.',
    },
    hno3: {
      reagent: 'Concentrated HNO₃ (Strong Oxidant)',
      product: 'Saccharic Acid (Dicarboxylic Acid)',
      proof: 'Oxidises BOTH C-1 (–CHO) and C-6 (–CH₂OH), proving the presence of a TERMINAL primary alcohol group.',
    },
    ac2o: {
      reagent: 'Acetic Anhydride ((CH₃CO)₂O)',
      product: 'Glucose Pentaacetate',
      proof: 'Confirms five separate hydroxyl (–OH) groups on five distinct carbon atoms (stable molecule).',
    },
    schiff: {
      reagent: 'Schiff’s Reagent / NaHSO₃ (Fails!)',
      product: 'No Pink Colour / No Bisulfite Adduct',
      proof: 'Proves C-1 aldehyde is locked internally inside the 6-membered cyclic α/β pyranose hemiacetal ring!',
    },
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-[#050816] p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Hexagon className="w-4 h-4 text-sky-400" />
          <span className="text-sm font-bold text-white font-heading">
            Sugar Reducing Status, Glycosidic Linkages & Glucose Proof Explorer
          </span>
        </div>
        <div className="inline-flex p-1 rounded-xl bg-[#080C1F] border border-white/10">
          {[
            { id: 'sugars', label: 'Reducing & Linkages' },
            { id: 'proofs', label: 'D-Glucose Proofs' },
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

      {subTab === 'sugars' ? (
        <div className="space-y-3 text-xs">
          <div className="flex flex-wrap gap-1.5">
            {SUGAR_DIAGNOSTICS.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSugarId(s.id)}
                className={`px-2.5 py-1.5 rounded-lg font-semibold border cursor-pointer ${
                  sugarId === s.id
                    ? 'bg-sky-500/20 border-sky-400 text-sky-200'
                    : 'bg-white/5 border-white/10 text-white/65 hover:text-white'
                }`}
              >
                {s.name.split(' ')[0]} ({s.category.slice(0, 4)})
              </button>
            ))}
          </div>

          <div className="p-3.5 rounded-xl bg-[#080C1F] border border-white/10 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <strong className="text-sm text-white">{activeSugar.name}</strong>
              <span
                className={`px-2.5 py-0.5 rounded-full font-bold border ${
                  activeSugar.reducing
                    ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                    : 'bg-rose-500/20 border-rose-400 text-rose-200'
                }`}
              >
                {activeSugar.reducing ? 'REDUCING (Tollens’ / Fehling’s +)' : 'NON-REDUCING'}
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              <div className="p-2 rounded-lg bg-black/40 border border-white/10">
                <strong className="text-cyan-300">Linkage / Form:</strong> {activeSugar.linkage}
              </div>
              <div className="p-2 rounded-lg bg-black/40 border border-white/10">
                <strong className="text-sky-300">Hydrolysis:</strong> {activeSugar.hydrolysisProducts}
              </div>
            </div>
            <p className="text-amber-200/90 leading-relaxed">{activeSugar.examFact}</p>
          </div>
        </div>
      ) : (
        <div className="space-y-3 text-xs">
          <div className="flex flex-wrap gap-1.5">
            {([
              { id: 'hi', label: 'HI / Red P' },
              { id: 'br2', label: 'Br₂ / H₂O' },
              { id: 'hno3', label: 'conc. HNO₃' },
              { id: 'ac2o', label: 'Ac₂O' },
              { id: 'schiff', label: 'Schiff / NaHSO₃ (Fails!)' },
            ] as const).map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setProofId(p.id)}
                className={`px-2.5 py-1.5 rounded-lg font-bold border cursor-pointer ${
                  proofId === p.id
                    ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                    : 'bg-white/5 border-white/10 text-white/65 hover:text-white'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="p-3.5 rounded-xl bg-[#080C1F] border border-white/10 space-y-2">
            <div className="flex flex-wrap justify-between gap-2">
              <strong className="text-sm text-white">{GLUCOSE_PROOFS[proofId].reagent}</strong>
              <span className="font-mono text-cyan-300 font-bold">{GLUCOSE_PROOFS[proofId].product}</span>
            </div>
            <p className="text-white/75 leading-relaxed">{GLUCOSE_PROOFS[proofId].proof}</p>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── VISUALIZER 2: AMINO ACID ZWITTERION, pI & PROTEIN FOLDING ────────────────────────────

export function AminoAcidZwitterionAndProteinVisualizer() {
  const [subTab, setSubTab] = useState<'pi' | 'proteins'>('pi');
  const [aaId, setAaId] = useState(AMINO_ACID_BENCHMARKS[0].id);
  const [ambientPH, setAmbientPH] = useState<number>(6.0);

  const activeAA =
    AMINO_ACID_BENCHMARKS.find((a) => a.id === aaId) || AMINO_ACID_BENCHMARKS[0];
  const pI = useMemo(() => computeIsoelectricPoint(activeAA), [activeAA]);

  const migrationState = useMemo(() => {
    const diff = ambientPH - pI;
    if (Math.abs(diff) <= 0.35) {
      return {
        label: 'Net Zero Charge — Zwitterion State (No Electrophoresis Drift)',
        badge: 'text-emerald-200 bg-emerald-500/20 border-emerald-400',
      };
    }
    if (diff < 0) {
      return {
        label: 'Net Positive Cation (+1/+2) — Migrates Toward CATHODE (−)',
        badge: 'text-sky-200 bg-sky-500/20 border-sky-400',
      };
    }
    return {
      label: 'Net Negative Anion (−1/−2) — Migrates Toward ANODE (+)',
      badge: 'text-purple-200 bg-purple-500/20 border-purple-400',
    };
  }, [ambientPH, pI]);

  return (
    <div className="rounded-2xl border border-white/10 bg-[#050816] p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-teal-400" />
          <span className="text-sm font-bold text-white font-heading">
            Amino Acid Zwitterion / pI Calculator & Protein Architecture
          </span>
        </div>
        <div className="inline-flex p-1 rounded-xl bg-[#080C1F] border border-white/10">
          {[
            { id: 'pi', label: 'pI & Zwitterion pH' },
            { id: 'proteins', label: '1°–4° & Denaturation' },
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

      {subTab === 'pi' ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
          <div className="p-3.5 rounded-xl bg-[#080C1F] border border-white/10 space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {AMINO_ACID_BENCHMARKS.map((aa) => (
                <button
                  key={aa.id}
                  type="button"
                  onClick={() => {
                    setAaId(aa.id);
                    setAmbientPH(Number(computeIsoelectricPoint(aa).toFixed(1)));
                  }}
                  className={`px-2.5 py-1 rounded-lg border font-semibold cursor-pointer ${
                    aaId === aa.id
                      ? 'bg-teal-500/20 border-teal-400 text-teal-200'
                      : 'bg-white/5 border-white/10 text-white/65 hover:text-white'
                  }`}
                >
                  {aa.name} ({aa.category})
                </button>
              ))}
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between">
                <span className="text-white/75">Solution pH</span>
                <span className="font-mono font-bold text-cyan-300">pH {ambientPH.toFixed(1)}</span>
              </div>
              <input
                type="range"
                min={1.0}
                max={12.5}
                step={0.1}
                value={ambientPH}
                onChange={(e) => setAmbientPH(Number(e.target.value))}
                className="w-full accent-teal-400"
              />
            </div>

            <div className="flex flex-wrap gap-2 text-[11px] font-mono text-white/65">
              <span>pKa1 = {activeAA.pKa1}</span>
              <span>•</span>
              <span>pKa2 = {activeAA.pKa2}</span>
              {activeAA.pKR !== undefined && (
                <>
                  <span>•</span>
                  <span className="text-amber-300">pKR = {activeAA.pKR}</span>
                </>
              )}
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-[#080C1F] border border-white/10 flex flex-col justify-between space-y-2.5">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-bold text-white">
                  {activeAA.name} ({activeAA.symbol})
                </div>
                <div className="text-[11px] text-white/55">
                  {activeAA.essential ? 'Essential in diet' : 'Non-essential'} •{' '}
                  {activeAA.opticallyActive ? 'Chiral (L-series)' : 'ACHIRAL (Glycine Exception!)'}
                </div>
              </div>
              <div className="text-right">
                <div className="text-[10px] font-mono uppercase text-white/45">Isoelectric pI</div>
                <div className="text-xl font-bold font-mono text-teal-300">{pI.toFixed(2)}</div>
              </div>
            </div>

            <div className={`p-2.5 rounded-lg border font-semibold ${migrationState.badge}`}>
              {migrationState.label}
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div className="p-3.5 rounded-xl bg-[#080C1F] border border-white/10 space-y-1.5">
            <strong className="text-cyan-300">Fibrous vs Globular Proteins</strong>
            <p className="text-white/75">
              • <strong>Fibrous</strong> (Keratin, Myosin): thread-like polypeptide bundles held by H- &amp; S–S bonds; water-insoluble.
            </p>
            <p className="text-white/75">
              • <strong>Globular</strong> (Insulin, Albumins, Enzymes): folded into compact spheres; water-soluble.
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#080C1F] border border-white/10 space-y-1.5">
            <strong className="text-amber-300">Denaturation Integrity Rule</strong>
            <p className="text-white/75">
              Heating egg white or adding acid/curdling milk destroys <strong>2° (α-helix/β-sheet) &amp; 3°</strong> H-bonded folds and loses biological activity while keeping the <strong>1° amide peptide sequence 100% intact!</strong>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── VISUALIZER 3: VITAMIN SOLUBILITY & DEFICIENCY MATRIX ─────────────────────────────────

export function VitaminDeficiencyVisualizer() {
  const [filter, setFilter] = useState<'ALL' | 'Fat-Soluble' | 'Water-Soluble'>('ALL');
  const [selectedId, setSelectedId] = useState('B12');

  const list = useMemo(
    () =>
      filter === 'ALL'
        ? VITAMIN_BENCHMARKS
        : VITAMIN_BENCHMARKS.filter((v) => v.solubility === filter),
    [filter]
  );

  const active = VITAMIN_BENCHMARKS.find((v) => v.id === selectedId) || VITAMIN_BENCHMARKS[4];

  return (
    <div className="rounded-2xl border border-white/10 bg-[#050816] p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Pill className="w-4 h-4 text-purple-400" />
          <span className="text-sm font-bold text-white font-heading">
            Vitamin Solubility, Liver Storage & Deficiency Matrix
          </span>
        </div>
        <div className="flex gap-1.5 text-xs">
          {(['ALL', 'Fat-Soluble', 'Water-Soluble'] as const).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`px-2.5 py-1 rounded-lg font-semibold border cursor-pointer ${
                filter === f
                  ? 'bg-purple-500/20 border-purple-400 text-purple-200'
                  : 'bg-white/5 border-white/10 text-white/60 hover:text-white'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5 text-xs">
        {list.map((v) => (
          <button
            key={v.id}
            type="button"
            onClick={() => setSelectedId(v.id)}
            className={`px-3 py-1 rounded-lg font-bold border cursor-pointer ${
              selectedId === v.id
                ? 'bg-purple-500/25 border-purple-400 text-white'
                : 'bg-[#080C1F] border-white/10 text-white/65 hover:text-white'
            }`}
          >
            {v.name}
          </button>
        ))}
      </div>

      <div className="p-3.5 rounded-xl bg-[#080C1F] border border-white/10 text-xs space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <strong className="text-base text-white">{active.name}</strong>{' '}
            <span className="text-purple-300 font-mono">({active.chemicalName})</span>
          </div>
          <div className="flex gap-1.5 font-mono">
            <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-cyan-300">
              {active.solubility}
            </span>
            <span
              className={`px-2 py-0.5 rounded border font-bold ${
                active.storedInLiver
                  ? 'bg-amber-500/15 border-amber-400/40 text-amber-200'
                  : 'bg-emerald-500/15 border-emerald-400/40 text-emerald-200'
              }`}
            >
              {active.storedInLiver ? 'Stored in Liver/Adipose' : 'Excreted in Urine'}
            </span>
          </div>
        </div>
        <p className="text-rose-200">
          <strong>Deficiency Disease:</strong> {active.deficiency}
        </p>
      </div>
    </div>
  );
}

// ─── VISUALIZER 4: DNA CHARGAFF H-BOND LAB & HORMONE BOARD ────────────────────────────────

export function DnaChargaffAndHormoneVisualizer() {
  const [subTab, setSubTab] = useState<'dna' | 'hormones'>('dna');
  const [strandInput, setStrandInput] = useState('ATGCGGCATTAA');
  const [hormoneClass, setHormoneClass] = useState<'steroid' | 'peptide' | 'amino'>('amino');

  const dna = useMemo(() => analyzeDnaSequence(strandInput), [strandInput]);

  const HORMONE_GROUPS: Record<
    'steroid' | 'peptide' | 'amino',
    { title: string; examples: string; physiology: string }
  > = {
    steroid: {
      title: 'Steroid Hormones (Cholesterol-Derived Four-Ring Core)',
      examples: 'Testosterone, Estradiol, Progesterone, Corticosteroids (Glucocorticoids & Mineralocorticoids)',
      physiology: 'Control secondary sex characteristics, pregnancy, inflammation, and salt/water retention (hypofunction → Addison’s disease!).',
    },
    peptide: {
      title: 'Polypeptide / Protein Hormones',
      examples: 'Insulin, Glucagon, Endorphins, Pituitary Hormones',
      physiology: 'Secreted by pancreas Islets: Insulin lowers blood glucose sharply (deficit → Diabetes mellitus), while Glucagon elevates blood glucose.',
    },
    amino: {
      title: 'Amino Acid Derivatives (Tyrosine-Derived)',
      examples: 'Thyroxine (Iodinated Tyrosine), Epinephrine / Adrenaline & Norepinephrine',
      physiology: 'Thyroxine maintains BMR (iodine deficiency → Goitre / Hypothyroidism); Adrenaline drives rapid fight-or-flight response.',
    },
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-[#050816] p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Dna className="w-4 h-4 text-pink-400" />
          <span className="text-sm font-bold text-white font-heading">
            dsDNA Chargaff Pairing Lab & Hormone Classification Board
          </span>
        </div>
        <div className="inline-flex p-1 rounded-xl bg-[#080C1F] border border-white/10">
          {[
            { id: 'dna', label: 'DNA Chargaff & H-Bonds' },
            { id: 'hormones', label: 'Hormone Classes' },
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

      {subTab === 'dna' ? (
        <div className="space-y-3 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <label className="flex-1 min-w-[200px] flex items-center gap-2">
              <span className="font-mono text-white/65 shrink-0">5′→3′ Strand:</span>
              <input
                type="text"
                value={strandInput}
                onChange={(e) => setStrandInput(e.target.value)}
                placeholder="Type A, T, G, C..."
                className="w-full px-3 py-1.5 rounded-lg bg-[#080C1F] border border-white/15 font-mono text-cyan-200 uppercase focus:outline-none focus:border-pink-400"
              />
            </label>
            <button
              type="button"
              onClick={() => setStrandInput('GCGCGGCGGC')}
              className="px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-amber-200 cursor-pointer"
            >
              GC-Rich (High Tm)
            </button>
            <button
              type="button"
              onClick={() => setStrandInput('AATTATATAA')}
              className="px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-sky-200 cursor-pointer"
            >
              AT-Rich (Low Tm)
            </button>
          </div>

          <div className="p-3.5 rounded-xl bg-[#080C1F] border border-white/10 space-y-2.5">
            <div className="font-mono text-sm space-y-1 overflow-x-auto">
              <div>
                <span className="text-white/45">5′-</span>
                <span className="text-cyan-300 tracking-widest">{dna.cleaned}</span>
                <span className="text-white/45">-3′</span>
              </div>
              <div>
                <span className="text-white/45">3′-</span>
                <span className="text-pink-300 tracking-widest">{dna.complement3to5}</span>
                <span className="text-white/45">-5′</span>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center font-mono">
              <div className="p-2 rounded-lg bg-black/40 border border-white/10">
                <div className="text-[10px] text-white/45">A = T Pairs</div>
                <div className="text-sky-300 font-bold">{dna.aCount + dna.tCount} (2 H)</div>
              </div>
              <div className="p-2 rounded-lg bg-black/40 border border-white/10">
                <div className="text-[10px] text-white/45">G ≡ C Pairs</div>
                <div className="text-pink-300 font-bold">{dna.gCount + dna.cCount} (3 H)</div>
              </div>
              <div className="p-2 rounded-lg bg-black/40 border border-white/10">
                <div className="text-[10px] text-white/45">Total H-Bonds</div>
                <div className="text-amber-300 font-bold">{dna.totalHBonds}</div>
              </div>
              <div className="p-2 rounded-lg bg-black/40 border border-white/10">
                <div className="text-[10px] text-white/45">GC Content</div>
                <div className="text-emerald-300 font-bold">{dna.gcPercent.toFixed(1)}%</div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-3 text-xs">
          <div className="flex flex-wrap gap-1.5">
            {([
              { id: 'amino', label: 'Amino Acid Derivatives (Thyroxine, Adrenaline)' },
              { id: 'peptide', label: 'Polypeptides (Insulin, Glucagon)' },
              { id: 'steroid', label: 'Steroids (Sex, Adrenal Cortex)' },
            ] as const).map((h) => (
              <button
                key={h.id}
                type="button"
                onClick={() => setHormoneClass(h.id)}
                className={`px-2.5 py-1.5 rounded-lg font-semibold border cursor-pointer ${
                  hormoneClass === h.id
                    ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                    : 'bg-white/5 border-white/10 text-white/65 hover:text-white'
                }`}
              >
                {h.label}
              </button>
            ))}
          </div>

          <div className="p-3.5 rounded-xl bg-[#080C1F] border border-white/10 space-y-2">
            <div className="text-sm font-bold text-white">{HORMONE_GROUPS[hormoneClass].title}</div>
            <div className="text-cyan-200">
              <strong>Examples:</strong> {HORMONE_GROUPS[hormoneClass].examples}
            </div>
            <p className="text-white/75 leading-relaxed">{HORMONE_GROUPS[hormoneClass].physiology}</p>
          </div>
        </div>
      )}
    </div>
  );
}
