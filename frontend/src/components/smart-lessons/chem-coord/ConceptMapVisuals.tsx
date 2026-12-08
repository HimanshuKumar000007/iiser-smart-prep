'use client';

import React, { useState, useMemo } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import {
  WERNER_COBALT_SERIES,
  LIGAND_REGISTRY,
  NOMENCLATURE_BENCHMARKS,
  parseAndNameCoordinationCompound,
  solveOctahedralCFT,
  solveTetrahedralCFT,
  SPECTROCHEMICAL_SERIES_ORDER,
  CARBONYL_SYNERGIC_SERIES,
  METAL_CARBONYL_DB,
  computeOverallFormationConstant,
  COORD_APPLICATIONS_CATALOG,
} from './coordinationEngine';
import { CrystalFieldDiagram } from './CrystalFieldDiagram';
import {
  Layers,
  GitBranch,
  Atom,
  FlaskConical,
  AlertTriangle,
  Sparkles,
  CheckCircle2,
  Scale,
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

// ─── 1. Werner's Theory, Ligand Library & IUPAC Namer Studio ────────────────────
export function WernerAndIupacVisualizer() {
  const [mode, setMode] = useState<'werner' | 'iupac' | 'ligands'>('werner');
  const [selectedWernerId, setSelectedWernerId] = useState<string>('w1');
  const [formulaInput, setFormulaInput] = useState<string>('[Co(NH3)5Cl]Cl2');
  const [selectedLigandId, setSelectedLigandId] = useState<string>('NO2');

  const wernerItem = useMemo(
    () => WERNER_COBALT_SERIES.find((w) => w.id === selectedWernerId) || WERNER_COBALT_SERIES[0],
    [selectedWernerId]
  );

  const iupacResult = useMemo(
    () => parseAndNameCoordinationCompound(formulaInput),
    [formulaInput]
  );

  const selectedLigand = useMemo(
    () => LIGAND_REGISTRY.find((l) => l.id === selectedLigandId) || LIGAND_REGISTRY[0],
    [selectedLigandId]
  );

  return (
    <div className="rounded-2xl border border-white/10 bg-[#080C1F] p-4 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-cyan-500/15 border border-cyan-500/30 text-cyan-400">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Werner’s Series, Ligand Denticity &amp; IUPAC Nomenclature Studio
            </h4>
            <p className="text-[11px] text-white/50">
              Simulate AgCl precipitation in Co(III) ammines, ambidentate/chelating ligands, or live IUPAC naming
            </p>
          </div>
        </div>

        <div className="flex flex-wrap bg-white/5 p-1 rounded-xl border border-white/10 self-start">
          <button
            onClick={() => setMode('werner')}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition cursor-pointer ${
              mode === 'werner' ? 'bg-cyan-500/20 text-cyan-300' : 'text-white/50 hover:text-white'
            }`}
          >
            Werner Series
          </button>
          <button
            onClick={() => setMode('iupac')}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition cursor-pointer ${
              mode === 'iupac' ? 'bg-emerald-500/20 text-emerald-300' : 'text-white/50 hover:text-white'
            }`}
          >
            IUPAC Namer
          </button>
          <button
            onClick={() => setMode('ligands')}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition cursor-pointer ${
              mode === 'ligands' ? 'bg-amber-500/20 text-amber-300' : 'text-white/50 hover:text-white'
            }`}
          >
            Ligands &amp; κ
          </button>
        </div>
      </div>

      {mode === 'werner' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {WERNER_COBALT_SERIES.map((w) => (
              <button
                key={w.id}
                onClick={() => setSelectedWernerId(w.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition cursor-pointer border ${
                  w.id === wernerItem.id
                    ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300'
                    : 'bg-white/5 border-white/10 text-white/60 hover:text-white'
                }`}
              >
                {w.composition}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <div className="p-3.5 rounded-xl bg-[#050816] border border-white/10 space-y-1.5">
              <span className="text-[10px] font-mono text-white/40 uppercase">Modern Formula</span>
              <div className="text-lg font-bold font-mono text-cyan-300">{wernerItem.formula}</div>
              <p className="text-[11px] text-white/60">Colour: {wernerItem.colour}</p>
            </div>
            <div className="p-3.5 rounded-xl bg-[#050816] border border-white/10 space-y-1.5">
              <span className="text-[10px] font-mono text-white/40 uppercase">Valency Partition</span>
              <div className="text-[11px] font-mono text-white/80 space-y-0.5">
                <div>
                  Secondary Valency (CN):{' '}
                  <span className="text-emerald-300 font-bold">
                    {wernerItem.coordinatedNH3} NH₃ + {wernerItem.coordinatedCl} Cl⁻ = 6
                  </span>
                </div>
                <div>
                  Primary Valency (Ionizable Cl⁻):{' '}
                  <span className="text-amber-300 font-bold">{wernerItem.externalCl}</span>
                </div>
                <div>Oxidation State: Co³⁺ (+3)</div>
              </div>
            </div>
            <div className="p-3.5 rounded-xl bg-[#050816] border border-white/10 space-y-1.5">
              <span className="text-[10px] font-mono text-white/40 uppercase">Cold AgNO₃ Test &amp; Ions</span>
              <div className="text-lg font-bold font-mono text-amber-300">
                {wernerItem.precipitableAgClMoles} mol AgCl / mol
              </div>
              <p className="text-[11px] text-white/70">
                Total ions: <strong>{wernerItem.totalIonsInWater}</strong> · {wernerItem.conductivityLevel}
              </p>
            </div>
          </div>
        </div>
      )}

      {mode === 'iupac' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {NOMENCLATURE_BENCHMARKS.map((b) => (
              <button
                key={b.formula}
                onClick={() => setFormulaInput(b.formula)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-mono transition cursor-pointer border ${
                  formulaInput === b.formula
                    ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300 font-bold'
                    : 'bg-white/5 border-white/10 text-white/60 hover:text-white'
                }`}
              >
                {b.formula}
              </button>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              value={formulaInput}
              onChange={(e) => setFormulaInput(e.target.value)}
              placeholder="e.g. K4[Fe(CN)6] or [Co(NH3)5Cl]Cl2"
              className="flex-1 px-3 py-2 rounded-xl bg-[#050816] border border-white/15 text-xs font-mono text-white focus:outline-none focus:border-emerald-400"
            />
          </div>

          {iupacResult.valid ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div className="p-3.5 rounded-xl bg-[#050816] border border-emerald-500/30 space-y-2">
                <span className="text-[10px] font-mono text-emerald-300 uppercase font-bold">
                  Generated IUPAC Name
                </span>
                <div className="text-base font-bold text-white">{iupacResult.iupacName}</div>
                <div className="flex flex-wrap gap-2 text-[11px] font-mono text-white/70">
                  <span className="px-2 py-0.5 rounded bg-white/5">
                    Sphere: <strong className="text-cyan-300">{iupacResult.entityType}</strong>
                  </span>
                  <span className="px-2 py-0.5 rounded bg-white/5">
                    O.S.: <strong className="text-amber-300">{iupacResult.oxidationState}</strong>
                  </span>
                  <span className="px-2 py-0.5 rounded bg-white/5">
                    CN: <strong className="text-emerald-300">{iupacResult.coordinationNumber}</strong>
                  </span>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-[#050816] border border-white/10 space-y-1.5">
                <span className="text-[10px] font-mono text-white/40 uppercase">Rule Derivation Steps</span>
                <ul className="list-disc pl-4 space-y-1 text-[11px] text-white/75">
                  {iupacResult.steps.map((s, idx) => (
                    <li key={idx}>{s}</li>
                  ))}
                </ul>
              </div>
            </div>
          ) : (
            <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-300">
              {iupacResult.error}
            </div>
          )}
        </div>
      )}

      {mode === 'ligands' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {LIGAND_REGISTRY.filter((l) => l.isAmbidentate || l.isChelating || l.id === 'NH3' || l.id === 'CN').map(
              (l) => (
                <button
                  key={l.id}
                  onClick={() => setSelectedLigandId(l.id)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold transition cursor-pointer border ${
                    l.id === selectedLigand.id
                      ? 'bg-amber-500/20 border-amber-400 text-amber-300'
                      : 'bg-white/5 border-white/10 text-white/60 hover:text-white'
                  }`}
                >
                  {l.formula}
                </button>
              )
            )}
          </div>

          <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-2 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h5 className="text-sm font-bold text-white">
                {selectedLigand.formula} ({selectedLigand.name})
              </h5>
              <div className="flex gap-1.5 text-[10px] font-mono">
                <span className="px-2 py-0.5 rounded bg-cyan-500/15 text-cyan-300">
                  Denticity = {selectedLigand.defaultDenticity}
                </span>
                <span className="px-2 py-0.5 rounded bg-purple-500/15 text-purple-300">
                  Charge = {selectedLigand.charge}
                </span>
                {selectedLigand.needsBisTrisPrefix && (
                  <span className="px-2 py-0.5 rounded bg-amber-500/15 text-amber-300">
                    Uses bis/tris
                  </span>
                )}
              </div>
            </div>
            <p className="text-[11px] text-white/70">
              Donor atoms: <strong className="text-white">{selectedLigand.donorAtoms.join(', ')}</strong>
            </p>
            {selectedLigand.ambidentateModes && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                {selectedLigand.ambidentateModes.map((m) => (
                  <div key={m.label} className="p-2 rounded-lg bg-white/5 border border-white/10">
                    <div className="font-mono font-bold text-cyan-300 text-[11px]">{m.label}</div>
                    <div className="text-[11px] text-white/60">IUPAC: {m.iupacName}</div>
                  </div>
                ))}
              </div>
            )}
            {selectedLigand.chelateNote && (
              <p className="text-[11px] text-emerald-300">{selectedLigand.chelateNote}</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── 2. Structural, Geometrical & Optical Isomerism Studio ──────────────────────
interface IsomerCase {
  id: string;
  category: 'Structural' | 'Geometrical' | 'Optical';
  title: string;
  pairOrFormula: string;
  geometry: string;
  stereoisomerCount: string;
  chiralNote: string;
  trap: string;
}

const ISOMER_STUDIO_CASES: IsomerCase[] = [
  {
    id: 'struct_ion',
    category: 'Structural',
    title: 'Ionization vs Hydrate vs Linkage',
    pairOrFormula: '[Co(NH₃)₅SO₄]Br  ↔  [Co(NH₃)₅Br]SO₄',
    geometry: 'Octahedral (CN = 6)',
    stereoisomerCount: 'Differing counterions (BaCl₂ vs AgNO₃)',
    chiralNote: 'Purple [Co(NH₃)₅Br]SO₄ gives white BaSO₄ precipitate; Red [Co(NH₃)₅SO₄]Br gives pale-yellow AgBr precipitate.',
    trap: 'Solvate/hydrate isomers [Cr(H₂O)₆]Cl₃ (violet), [Cr(H₂O)₅Cl]Cl₂·H₂O (blue-green), and [Cr(H₂O)₄Cl₂]Cl·2H₂O differ in lattice vs coordinated H₂O.',
  },
  {
    id: 'struct_coord',
    category: 'Structural',
    title: 'Linkage & Coordination Sphere Isomerism',
    pairOrFormula: '[Co(NH₃)₅(NO₂)]Cl₂ (κN)  ↔  [Co(NH₃)₅(ONO)]Cl₂ (κO)',
    geometry: 'Octahedral (CN = 6)',
    stereoisomerCount: 'Yellow (κN) vs Red (κO)',
    chiralNote: 'Coordination isomerism swaps ligands between cationic & anionic complex spheres, e.g. [Co(NH₃)₆][Cr(CN)₆] vs [Cr(NH₃)₆][Co(CN)₆].',
    trap: 'Ambidentate ligands (NO₂⁻, SCN⁻, CN⁻) give linkage isomerism by switching donor atom.',
  },
  {
    id: 'geom_sqpl',
    category: 'Geometrical',
    title: 'Square-Planar MA₂B₂ vs Tetrahedral MA₂B₂',
    pairOrFormula: 'cis/trans-[Pt(NH₃)₂Cl₂]  vs  [NiCl₂(NH₃)₂] (Td)',
    geometry: 'Square Planar vs Tetrahedral (CN = 4)',
    stereoisomerCount: 'Square planar: 2 (cis & trans) · Tetrahedral: 1 (NO cis-trans)',
    chiralNote: 'All 4 ligand positions in a tetrahedron are mutually adjacent (109.5°), so Td MA₂B₂ CANNOT show geometrical isomerism; Mabcd (Td) is optically active!',
    trap: 'Square-planar Mabcd has THREE geometrical isomers (zero optical because the molecular plane is a mirror plane σ).',
  },
  {
    id: 'geom_oct',
    category: 'Geometrical',
    title: 'Octahedral MA₄B₂ (cis/trans) & MA₃B₃ (fac/mer)',
    pairOrFormula: '[Co(NH₃)₄Cl₂]⁺ (cis/trans)  &  [Co(NH₃)₃(NO₂)₃] (fac/mer)',
    geometry: 'Octahedral (CN = 6)',
    stereoisomerCount: 'MA₄B₂: 2 (cis, trans) · MA₃B₃: 2 (facial, meridional)',
    chiralNote: 'In fac-MA₃B₃, three identical donors share one triangular octahedral face (all 90°); in mer-MA₃B₃, they lie along one equatorial meridian (two at 180°).',
    trap: 'Neither MA₄B₂ nor MA₃B₃ shows optical isomerism because both cis/trans and fac/mer retain mirror symmetry planes.',
  },
  {
    id: 'opt_en',
    category: 'Optical',
    title: 'Octahedral Chelates: [M(en)₂Cl₂]⁺ & [M(en)₃]³⁺',
    pairOrFormula: 'cis-[Co(en)₂Cl₂]⁺ (d/l pair) vs trans-[Co(en)₂Cl₂]⁺ (inactive)',
    geometry: 'Octahedral Bidentate Chelates',
    stereoisomerCount: '[Co(en)₂Cl₂]⁺: 3 total (2 chiral cis + 1 achiral trans) · [Co(en)₃]³⁺: 2 (d/l)',
    chiralNote: 'cis-[M(en)₂Cl₂]⁺ lacks any symmetry plane σ or inversion centre i (chiral d & l enantiomers). trans-[M(en)₂Cl₂]⁺ has a molecular symmetry plane through M and the two en rings.',
    trap: 'Counting trans-[Co(en)₂Cl₂]⁺ as optically active is a classic IAT error — ONLY cis is chiral!',
  },
];

export function CoordIsomerismStudioVisualizer() {
  const [selectedId, setSelectedId] = useState<string>('opt_en');
  const activeCase = useMemo(
    () => ISOMER_STUDIO_CASES.find((c) => c.id === selectedId) || ISOMER_STUDIO_CASES[0],
    [selectedId]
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
              Coordination Isomerism, Stereocount &amp; Chirality Workbench
            </h4>
            <p className="text-[11px] text-white/50">
              Compare structural isomers, cis/trans, fac/mer, and d/l optical activity across CN = 4 and CN = 6
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {ISOMER_STUDIO_CASES.map((c) => (
          <button
            key={c.id}
            onClick={() => setSelectedId(c.id)}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition cursor-pointer border ${
              c.id === activeCase.id
                ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300'
                : 'bg-white/5 border-white/10 text-white/60 hover:text-white'
            }`}
          >
            {c.category}: {c.title.split(':')[0]}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-xs">
        <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono uppercase text-emerald-300 font-bold">
              {activeCase.geometry}
            </span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/70">
              {activeCase.category}
            </span>
          </div>
          <div className="text-sm font-bold font-mono text-white">{activeCase.pairOrFormula}</div>
          <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 font-mono text-emerald-300 text-[11px]">
            Count / Diagnostic: {activeCase.stereoisomerCount}
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-2.5">
          <p className="text-[11px] text-white/80 leading-relaxed">{activeCase.chiralNote}</p>
          <div className="p-2.5 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-200 text-[11px] flex items-start gap-1.5">
            <AlertTriangle className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
            <span>
              <strong className="text-rose-300">IAT Trap:</strong> {activeCase.trap}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── 3. VBT Hybridisation, CFT Splitting & CFSE Simulator ───────────────────────
export function CrystalFieldAndVbtVisualizer() {
  const [geometry, setGeometry] = useState<'octahedral' | 'tetrahedral'>('octahedral');
  const [dElectrons, setDElectrons] = useState<number>(6);
  const [spinState, setSpinState] = useState<'high' | 'low'>('high');

  const cftResult = useMemo(
    () =>
      geometry === 'octahedral'
        ? solveOctahedralCFT(dElectrons, spinState)
        : solveTetrahedralCFT(dElectrons),
    [geometry, dElectrons, spinState]
  );

  const vbtHint = useMemo(() => {
    if (geometry === 'tetrahedral') {
      return 'CN = 4 Tetrahedral uses sp³ hybridisation (always high-spin since Δₜ ≈ 4/9 Δₒ < P; note strong-field d⁸ like [Ni(CN)₄]²⁻ or Pt(II) rearranges to square-planar dsp²!)';
    }
    if (dElectrons <= 3) {
      return `CN = 6 d^${dElectrons} ALWAYS uses inner-orbital d²sp³ regardless of ligand strength (2 empty 3d orbitals already free!).`;
    }
    if (dElectrons >= 8) {
      return `CN = 6 d^${dElectrons} uses outer-orbital sp³d² in octahedral geometry (fewer than two empty 3d orbitals remain).`;
    }
    return spinState === 'low'
      ? `Low-spin strong-field (Δₒ > P) forces pairing into t₂g, freeing two inner 3d orbitals → inner-orbital d²sp³ complex (e.g. [Co(NH₃)₆]³⁺, [Fe(CN)₆]⁴⁻).`
      : `High-spin weak-field (Δₒ < P) keeps electrons unpaired → outer-orbital sp³d² complex (e.g. [CoF₆]³⁻, [Fe(H₂O)₆]²⁺).`;
  }, [geometry, dElectrons, spinState]);

  return (
    <div className="rounded-2xl border border-white/10 bg-[#080C1F] p-4 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-purple-500/15 border border-purple-500/30 text-purple-400">
            <Atom className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              CFT Splitting, CFSE Calculator, Spin States &amp; VBT Bridge
            </h4>
            <p className="text-[11px] text-white/50">
              Select dⁿ (0–10), octahedral vs tetrahedral geometry, and Δₒ vs pairing energy P
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex bg-white/5 p-1 rounded-xl border border-white/10">
            <button
              onClick={() => setGeometry('octahedral')}
              className={`px-3 py-1 rounded-lg text-xs font-mono font-bold cursor-pointer transition ${
                geometry === 'octahedral' ? 'bg-purple-500/20 text-purple-300' : 'text-white/50 hover:text-white'
              }`}
            >
              Octahedral (Δₒ)
            </button>
            <button
              onClick={() => setGeometry('tetrahedral')}
              className={`px-3 py-1 rounded-lg text-xs font-mono font-bold cursor-pointer transition ${
                geometry === 'tetrahedral' ? 'bg-cyan-500/20 text-cyan-300' : 'text-white/50 hover:text-white'
              }`}
            >
              Tetrahedral (Δₜ)
            </button>
          </div>

          {geometry === 'octahedral' && dElectrons >= 4 && dElectrons <= 7 && (
            <div className="flex bg-white/5 p-1 rounded-xl border border-white/10">
              <button
                onClick={() => setSpinState('high')}
                className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold cursor-pointer transition ${
                  spinState === 'high' ? 'bg-amber-500/20 text-amber-300' : 'text-white/50 hover:text-white'
                }`}
              >
                High Spin (Δₒ &lt; P)
              </button>
              <button
                onClick={() => setSpinState('low')}
                className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold cursor-pointer transition ${
                  spinState === 'low' ? 'bg-emerald-500/20 text-emerald-300' : 'text-white/50 hover:text-white'
                }`}
              >
                Low Spin (Δₒ &gt; P)
              </button>
            </div>
          )}
        </div>
      </div>

      {/* d^n buttons */}
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="text-[11px] font-mono text-white/50 mr-1">Select dⁿ:</span>
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((d) => (
          <button
            key={d}
            onClick={() => setDElectrons(d)}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold cursor-pointer transition border ${
              dElectrons === d
                ? 'bg-purple-500/20 border-purple-400 text-purple-200'
                : 'bg-white/5 border-white/10 text-white/60 hover:text-white'
            }`}
          >
            d^{d}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
        <CrystalFieldDiagram
          geometry={geometry}
          dElectrons={dElectrons}
          spinState={spinState}
          deltaLabel={geometry === 'octahedral' ? 'Δₒ' : 'Δₜ ≈ 4/9 Δₒ'}
        />

        <div className="space-y-3 text-xs">
          <div className="p-3.5 rounded-xl bg-[#050816] border border-white/10 grid grid-cols-2 gap-2.5 font-mono">
            <div>
              <span className="text-[10px] text-white/40 uppercase block">Occupation</span>
              <span className="text-sm font-bold text-cyan-300">{cftResult.occupationFormula}</span>
            </div>
            <div>
              <span className="text-[10px] text-white/40 uppercase block">CFSE</span>
              <span className="text-sm font-bold text-amber-300">{cftResult.cfseString}</span>
            </div>
            <div>
              <span className="text-[10px] text-white/40 uppercase block">Unpaired e⁻</span>
              <span className="text-sm font-bold text-emerald-300">{cftResult.unpairedElectrons}</span>
            </div>
            <div>
              <span className="text-[10px] text-white/40 uppercase block">μ_so &amp; Type</span>
              <span className="text-sm font-bold text-purple-300">
                {Number.isFinite(cftResult.muSpinOnlyBM) ? cftResult.muSpinOnlyBM.toFixed(2) : '0.00'} BM (
                {cftResult.magnetism})
              </span>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/20 text-[11px] text-white/80 leading-relaxed">
            <strong className="text-purple-300">VBT Hybridisation Link:</strong> {vbtHint}
          </div>

          <div className="p-3 rounded-xl bg-[#050816] border border-white/10 space-y-1.5">
            <span className="text-[10px] font-mono text-white/50 uppercase font-bold">
              Spectrochemical Series Strip (Weak → Strong Field)
            </span>
            <div className="flex flex-wrap gap-1">
              {SPECTROCHEMICAL_SERIES_ORDER.map((s) => (
                <span
                  key={s.ligand}
                  title={s.spinBiasNote}
                  className={`px-1.5 py-0.5 rounded text-[10px] font-mono border ${
                    s.tier.startsWith('Weak')
                      ? 'bg-amber-500/10 border-amber-500/25 text-amber-300'
                      : s.tier.startsWith('Borderline')
                        ? 'bg-cyan-500/10 border-cyan-500/25 text-cyan-300'
                        : 'bg-emerald-500/10 border-emerald-500/25 text-emerald-300'
                  }`}
                >
                  {s.ligand}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── 4. Metal Carbonyl Synergic Bonding, βₙ Stability & Applications Studio ───
export function MetalCarbonylsAndAppsVisualizer() {
  const [subTab, setSubTab] = useState<'carbonyls' | 'stability' | 'apps'>('carbonyls');
  const [selectedCarbonylIdx, setSelectedCarbonylIdx] = useState<number>(0);
  const [kValues, setKValues] = useState<[number, number, number, number]>([10000, 1000, 300, 60]);
  const [appDomain, setAppDomain] = useState<
    'All' | 'Qualitative Analysis' | 'Metallurgy & Medical' | 'Biological & Catalysis'
  >('All');

  const betaStats = useMemo(() => computeOverallFormationConstant(kValues), [kValues]);
  const activeCarbonyl = CARBONYL_SYNERGIC_SERIES[selectedCarbonylIdx] || CARBONYL_SYNERGIC_SERIES[0];
  const filteredApps = useMemo(
    () =>
      appDomain === 'All'
        ? COORD_APPLICATIONS_CATALOG
        : COORD_APPLICATIONS_CATALOG.filter((a) => a.domain === appDomain),
    [appDomain]
  );

  return (
    <div className="rounded-2xl border border-white/10 bg-[#080C1F] p-4 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400">
            <FlaskConical className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-bold text-white font-heading">
              Metal Carbonyl Synergic Bonding, Stability (βₙ) &amp; Applications Studio
            </h4>
            <p className="text-[11px] text-white/50">
              Analyze CO σ+π* back-bonding, ν_CO trends, EAN = 36, stepwise β₄, and EDTA/Cisplatin/Metalloporphyrins
            </p>
          </div>
        </div>

        <div className="flex flex-wrap bg-white/5 p-1 rounded-xl border border-white/10 self-start">
          <button
            onClick={() => setSubTab('carbonyls')}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-bold cursor-pointer transition ${
              subTab === 'carbonyls' ? 'bg-amber-500/20 text-amber-300' : 'text-white/50 hover:text-white'
            }`}
          >
            Metal Carbonyls
          </button>
          <button
            onClick={() => setSubTab('stability')}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-bold cursor-pointer transition ${
              subTab === 'stability' ? 'bg-cyan-500/20 text-cyan-300' : 'text-white/50 hover:text-white'
            }`}
          >
            Stability βₙ
          </button>
          <button
            onClick={() => setSubTab('apps')}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-bold cursor-pointer transition ${
              subTab === 'apps' ? 'bg-emerald-500/20 text-emerald-300' : 'text-white/50 hover:text-white'
            }`}
          >
            Applications
          </button>
        </div>
      </div>

      {subTab === 'carbonyls' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {CARBONYL_SYNERGIC_SERIES.map((c, idx) => (
              <button
                key={c.formula}
                onClick={() => setSelectedCarbonylIdx(idx)}
                className={`px-3 py-1 rounded-xl text-xs font-mono font-bold cursor-pointer transition border ${
                  idx === selectedCarbonylIdx
                    ? 'bg-amber-500/20 border-amber-400 text-amber-300'
                    : 'bg-white/5 border-white/10 text-white/60 hover:text-white'
                }`}
              >
                {c.formula}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-base font-bold font-mono text-amber-300">{activeCarbonyl.formula}</span>
                <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 font-mono text-[10px] font-bold">
                  EAN = {activeCarbonyl.ean} (18 e⁻ Kr)
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-[11px] font-mono text-white/75">
                <div>Geometry: {activeCarbonyl.geometry}</div>
                <div>Metal O.S.: {activeCarbonyl.metalOx}</div>
                <div>Terminal CO: {activeCarbonyl.terminalCO}</div>
                <div>Bridging μ₂-CO: {activeCarbonyl.bridgingCO}</div>
                <div>M–M bonds: {activeCarbonyl.mmBonds}</div>
              </div>
              <p className="text-[11px] text-cyan-300 pt-1 border-t border-white/10">
                {activeCarbonyl.nuCoNote}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-2">
              <span className="text-[10px] font-mono text-white/40 uppercase font-bold">
                Mononuclear 3d Benchmarks (All EAN = 36)
              </span>
              <div className="space-y-1.5">
                {METAL_CARBONYL_DB.map((m) => (
                  <div key={m.id} className="p-2 rounded-lg bg-white/5 flex items-center justify-between">
                    <span className="font-mono font-bold text-white">{m.formula}</span>
                    <span className="text-[11px] text-white/70">{m.geometry}</span>
                    <span className="text-[10px] font-mono text-amber-300">EAN = {m.ean}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {subTab === 'stability' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-3">
            <div className="flex items-center gap-2 text-cyan-300 font-mono font-bold text-[11px] uppercase">
              <Scale className="w-4 h-4" />
              <span>Stepwise → Overall Stability (β₄ = K₁ · K₂ · K₃ · K₄)</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {kValues.map((kVal, idx) => (
                <label key={idx} className="space-y-1">
                  <span className="text-[10px] font-mono text-white/50 block">K_{idx + 1}</span>
                  <input
                    type="number"
                    min={1}
                    value={kVal}
                    onChange={(e) => {
                      const next = [...kValues] as [number, number, number, number];
                      next[idx] = Math.max(1, Number(e.target.value) || 1);
                      setKValues(next);
                    }}
                    className="w-full px-2.5 py-1.5 rounded-lg bg-black/40 border border-white/15 font-mono text-xs text-white"
                  />
                </label>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#050816] border border-white/10 space-y-2.5">
            <span className="text-[10px] font-mono text-white/40 uppercase">Computed Overall β₄</span>
            <div className="text-xl font-bold font-mono text-emerald-300">
              {betaStats.valid ? `β₄ = ${betaStats.beta.toExponential(2)}` : betaStats.error}
            </div>
            {betaStats.valid && (
              <div className="font-mono text-amber-300 text-xs">
                log₁₀(β₄) = {betaStats.log10Beta.toFixed(2)}  (Instability constant K_inst = 1/β₄)
              </div>
            )}
            <p className="text-[11px] text-white/70 leading-relaxed">
              Chelate Effect: Replacing monodentate NH₃ with bidentate en or hexadentate EDTA⁴⁻ releases net solvent/ligand particles (ΔS° &gt;&gt; 0), driving ΔG° much more negative.
            </p>
          </div>
        </div>
      )}

      {subTab === 'apps' && (
        <div className="space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {(['All', 'Qualitative Analysis', 'Metallurgy & Medical', 'Biological & Catalysis'] as const).map(
              (dom) => (
                <button
                  key={dom}
                  onClick={() => setAppDomain(dom)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold cursor-pointer transition border ${
                    appDomain === dom
                      ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300'
                      : 'bg-white/5 border-white/10 text-white/60 hover:text-white'
                  }`}
                >
                  {dom}
                </button>
              )
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            {filteredApps.map((a) => (
              <div key={a.id} className="p-3.5 rounded-xl bg-[#050816] border border-white/10 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-white">{a.title}</span>
                  <span className="text-[10px] font-mono text-emerald-300 bg-emerald-500/10 px-2 py-0.5 rounded">
                    {a.complexFormula}
                  </span>
                </div>
                <p className="text-[11px] text-white/65">{a.roleSummary}</p>
                <p className="text-[11px] text-amber-300 flex items-start gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                  <span>{a.iatKeyDetail}</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
