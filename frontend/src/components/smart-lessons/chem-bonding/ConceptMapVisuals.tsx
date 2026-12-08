'use client';

import React, { useMemo, useState } from 'react';
import katex from 'katex';
import {
  Atom,
  Zap,
  Sparkles,
  Shapes,
  Orbit,
  Link2,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';
import {
  BOND_PARAMETER_TABLE,
  BORN_HABER_PRESETS,
  DIPOLE_COMPARISON_SPECIES,
  HYDRIDE_BOILING_SERIES,
  MO_SPECIES_CATALOG,
  type HybridType,
  computeBornHaberLattice,
  computeCoulsonSFraction,
  computeFormalCharge,
  computeStericAndVsepr,
  computeTwoBondResultantDipole,
  coulombLatticeScale,
  getHybridComposition,
  solveMOSpecies,
} from './bondingEngine';

export function InlineMath({ math }: { math: string }) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(math, {
        displayMode: false,
        throwOnError: false,
        strict: false,
        output: 'html',
      });
    } catch {
      return math;
    }
  }, [math]);

  return (
    <span
      className="inline-block align-baseline px-0.5 font-serif text-inherit"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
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
        output: 'html',
      });
    } catch {
      return latex;
    }
  }, [latex, display]);

  return (
    <span
      className={`inline-block align-middle ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

// =============================================================================
// 1. Kossel-Lewis Formal Charge, Octet Exceptions & Born-Haber Lattice Studio
// =============================================================================

const OCTET_PRESETS = [
  { label: 'O₃ central O⁺', V: 6, L: 2, B: 6, note: 'Complete octet, FC = +1 (paired with −1 terminal O)' },
  { label: 'SO₄²⁻ central S', V: 6, L: 0, B: 12, note: 'Expanded 12e⁻ valence reduces S formal charge to 0!' },
  { label: 'NH₄⁺ nitrogen', V: 5, L: 0, B: 8, note: 'Complete octet, FC = +1' },
  { label: 'BF₃ boron', V: 3, L: 0, B: 6, note: 'Electron-deficient 6e⁻ incomplete octet, FC = 0' },
  { label: 'SF₆ sulfur', V: 6, L: 0, B: 12, note: 'Hypervalent 12e⁻ expanded shell, FC = 0' },
];

export function KosselBornHaberVisualizer() {
  const [subTab, setSubTab] = useState<'born_haber' | 'formal_charge'>('born_haber');
  const [bhIdx, setBhIdx] = useState<number>(0);
  const [q1, setQ1] = useState<number>(1);
  const [q2, setQ2] = useState<number>(1);
  const [r0Pm, setR0Pm] = useState<number>(282);

  const [valenceV, setValenceV] = useState<number>(6);
  const [nonBondL, setNonBondL] = useState<number>(2);
  const [bondE, setBondE] = useState<number>(6);

  const bhPreset = BORN_HABER_PRESETS[bhIdx];
  const bhRes = useMemo(() => computeBornHaberLattice(bhPreset), [bhPreset]);
  const coulombScaleVal = useMemo(() => coulombLatticeScale(q1, q2, r0Pm), [q1, q2, r0Pm]);
  const formalCharge = computeFormalCharge(valenceV, nonBondL, bondE);

  return (
    <div className="bg-[#080C1F] border border-cyan-500/20 rounded-2xl p-4 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3.5">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-300">
            <Zap className="w-4.5 h-4.5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white font-heading">
              Kössel–Lewis Formal Charge &amp; Born–Haber Lattice Stability Studio
            </h4>
            <p className="text-[11px] text-white/50">
              Audit Born–Haber crystal formation cycles, Coulomb U ∝ |q₁q₂|/r₀ scaling, and FC = V − L − B/2
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setSubTab('born_haber')}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition cursor-pointer border ${
              subTab === 'born_haber'
                ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                : 'bg-white/5 border-white/10 text-white/60'
            }`}
          >
            Born–Haber Lattice
          </button>
          <button
            onClick={() => setSubTab('formal_charge')}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition cursor-pointer border ${
              subTab === 'formal_charge'
                ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                : 'bg-white/5 border-white/10 text-white/60'
            }`}
          >
            Formal Charge &amp; Octet
          </button>
        </div>
      </div>

      {subTab === 'born_haber' ? (
        <div className="space-y-4 text-xs">
          <div className="flex flex-wrap gap-1.5">
            {BORN_HABER_PRESETS.map((p, idx) => (
              <button
                key={p.id}
                onClick={() => setBhIdx(idx)}
                className={`px-3 py-1.5 rounded-xl font-mono border cursor-pointer ${
                  bhIdx === idx
                    ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold'
                    : 'bg-white/5 border-white/10 text-white/60'
                }`}
              >
                {p.formula}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div className="lg:col-span-7 p-4 rounded-xl bg-[#050816] border border-white/10 space-y-3">
              <div className="grid grid-cols-3 gap-2 text-center font-mono">
                <div className="p-2.5 rounded-lg bg-white/5 border border-white/10">
                  <span className="text-[10px] text-white/50 block">Gas-Ion Prep Sum</span>
                  <strong className="text-rose-300 text-sm">+{bhRes.endothermicPrepSumKjMol} kJ/mol</strong>
                </div>
                <div className="p-2.5 rounded-lg bg-white/5 border border-emerald-500/30">
                  <span className="text-[10px] text-emerald-400 block">Lattice Formation</span>
                  <strong className="text-emerald-300 text-sm">{bhRes.latticeFormationKjMol} kJ/mol</strong>
                </div>
                <div className="p-2.5 rounded-lg bg-white/5 border border-cyan-500/30">
                  <span className="text-[10px] text-cyan-400 block">Overall ΔfH°</span>
                  <strong className="text-white text-sm">{bhPreset.formationKjMol} kJ/mol</strong>
                </div>
              </div>
              <p className="text-[11px] text-white/70 leading-relaxed">{bhPreset.note}</p>
            </div>

            <div className="lg:col-span-5 p-4 rounded-xl bg-[#050816] border border-white/10 space-y-2.5 font-mono">
              <span className="text-[10px] text-amber-400 font-bold uppercase block">
                Coulomb Lattice Scale (|q₁q₂|/r₀)
              </span>
              <div className="grid grid-cols-3 gap-2 text-[11px]">
                <div>
                  <label className="text-white/50 block">|q₁|</label>
                  <input
                    type="number"
                    min={1}
                    max={3}
                    value={q1}
                    onChange={(e) => setQ1(Math.max(1, Number(e.target.value) || 1))}
                    className="w-full px-2 py-1 rounded bg-slate-900 border border-white/15 text-white"
                  />
                </div>
                <div>
                  <label className="text-white/50 block">|q₂|</label>
                  <input
                    type="number"
                    min={1}
                    max={3}
                    value={q2}
                    onChange={(e) => setQ2(Math.max(1, Number(e.target.value) || 1))}
                    className="w-full px-2 py-1 rounded bg-slate-900 border border-white/15 text-white"
                  />
                </div>
                <div>
                  <label className="text-white/50 block">r₀ (pm)</label>
                  <input
                    type="number"
                    min={150}
                    max={450}
                    step={5}
                    value={r0Pm}
                    onChange={(e) => setR0Pm(Math.max(150, Number(e.target.value) || 282))}
                    className="w-full px-2 py-1 rounded bg-slate-900 border border-white/15 text-white"
                  />
                </div>
              </div>
              <div className="text-xs text-emerald-300 font-bold">
                Scaled Lattice Magnitude ≈ {coulombScaleVal.toFixed(0)} kJ/mol
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-4 text-xs">
          <div className="flex flex-wrap gap-1.5">
            {OCTET_PRESETS.map((p) => (
              <button
                key={p.label}
                onClick={() => {
                  setValenceV(p.V);
                  setNonBondL(p.L);
                  setBondE(p.B);
                }}
                className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 font-mono text-[11px] text-amber-200 cursor-pointer"
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="md:col-span-6 p-4 rounded-xl bg-[#050816] border border-white/10 space-y-2.5 font-mono">
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="text-[10px] text-white/50 block">Valence e⁻ (V)</label>
                  <input
                    type="number"
                    min={1}
                    max={8}
                    value={valenceV}
                    onChange={(e) => setValenceV(Number(e.target.value) || 1)}
                    className="w-full px-2 py-1 rounded bg-slate-900 border border-white/15 text-white"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-white/50 block">Non-bond e⁻ (L)</label>
                  <input
                    type="number"
                    min={0}
                    max={8}
                    step={2}
                    value={nonBondL}
                    onChange={(e) => setNonBondL(Number(e.target.value) || 0)}
                    className="w-full px-2 py-1 rounded bg-slate-900 border border-white/15 text-white"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-white/50 block">Bonding e⁻ (B)</label>
                  <input
                    type="number"
                    min={2}
                    max={14}
                    step={2}
                    value={bondE}
                    onChange={(e) => setBondE(Number(e.target.value) || 2)}
                    className="w-full px-2 py-1 rounded bg-slate-900 border border-white/15 text-white"
                  />
                </div>
              </div>
            </div>

            <div className="md:col-span-6 p-4 rounded-xl bg-[#050816] border border-amber-500/25 flex items-center justify-between font-mono">
              <div>
                <span className="text-[10px] text-white/50 uppercase block">Formal Charge Result</span>
                <div className="text-amber-300 font-bold text-lg">
                  FC = {formalCharge > 0 ? `+${formalCharge}` : formalCharge}
                </div>
                <span className="text-[10px] text-white/60">
                  Total valence around atom = {nonBondL + bondE} e⁻
                </span>
              </div>
              <InlineMath math="FC = V - L - \frac{B}{2}" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// =============================================================================
// 2. VSEPR Steric Shape Predictor & Molecular Dipole Resultant Visualizer
// =============================================================================

const VSEPR_PRESETS = [
  { label: 'NH₃', V: 5, M: 3, q: 0, atoms: 3 },
  { label: 'H₂O', V: 6, M: 2, q: 0, atoms: 2 },
  { label: 'SF₄', V: 6, M: 4, q: 0, atoms: 4 },
  { label: 'ClF₃', V: 7, M: 3, q: 0, atoms: 3 },
  { label: 'XeF₂', V: 8, M: 2, q: 0, atoms: 2 },
  { label: 'XeF₄', V: 8, M: 4, q: 0, atoms: 4 },
  { label: 'I₃⁻', V: 7, M: 2, q: -1, atoms: 2 },
  { label: 'SO₄²⁻', V: 6, M: 0, q: -2, atoms: 4 },
];

export function DipoleAndVseprVisualizer() {
  const [subTab, setSubTab] = useState<'vsepr' | 'dipole'>('vsepr');
  const [V, setV] = useState<number>(6);
  const [M, setM] = useState<number>(4);
  const [q, setQ] = useState<number>(0);
  const [atoms, setAtoms] = useState<number>(4);

  const [muBond, setMuBond] = useState<number>(1.5);
  const [angleDeg, setAngleDeg] = useState<number>(104.5);

  const vseprRes = useMemo(() => computeStericAndVsepr(V, M, q, atoms), [V, M, q, atoms]);
  const muResultant = useMemo(
    () => computeTwoBondResultantDipole(muBond, muBond, angleDeg),
    [muBond, angleDeg]
  );

  return (
    <div className="bg-[#080C1F] border border-emerald-500/20 rounded-2xl p-4 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3.5">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-300">
            <Shapes className="w-4.5 h-4.5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white font-heading">
              VSEPR 3D Shape Predictor &amp; Vector Dipole Simulator
            </h4>
            <p className="text-[11px] text-white/50">
              Compute steric number, bond/lone pairs, 3D molecular geometry, and NH₃ vs NF₃ / CO₂ vector cancellation
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setSubTab('vsepr')}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition cursor-pointer border ${
              subTab === 'vsepr'
                ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                : 'bg-white/5 border-white/10 text-white/60'
            }`}
          >
            VSEPR Predictor
          </button>
          <button
            onClick={() => setSubTab('dipole')}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition cursor-pointer border ${
              subTab === 'dipole'
                ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                : 'bg-white/5 border-white/10 text-white/60'
            }`}
          >
            Dipole Vectors
          </button>
        </div>
      </div>

      {subTab === 'vsepr' ? (
        <div className="space-y-4 text-xs">
          <div className="flex flex-wrap gap-1.5">
            {VSEPR_PRESETS.map((p) => (
              <button
                key={p.label}
                onClick={() => {
                  setV(p.V);
                  setM(p.M);
                  setQ(p.q);
                  setAtoms(p.atoms);
                }}
                className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 font-mono text-[11px] text-emerald-300 cursor-pointer"
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div className="lg:col-span-5 p-4 rounded-xl bg-[#050816] border border-white/10 grid grid-cols-2 gap-2.5 font-mono">
              <div>
                <label className="text-[10px] text-white/50 block">Central Valence V</label>
                <input
                  type="number"
                  min={2}
                  max={8}
                  value={V}
                  onChange={(e) => setV(Number(e.target.value) || 2)}
                  className="w-full px-2 py-1 rounded bg-slate-900 border border-white/15 text-white"
                />
              </div>
              <div>
                <label className="text-[10px] text-white/50 block">Monovalent M (H, F, Cl)</label>
                <input
                  type="number"
                  min={0}
                  max={7}
                  value={M}
                  onChange={(e) => setM(Number(e.target.value) || 0)}
                  className="w-full px-2 py-1 rounded bg-slate-900 border border-white/15 text-white"
                />
              </div>
              <div>
                <label className="text-[10px] text-white/50 block">Net Charge q</label>
                <input
                  type="number"
                  min={-3}
                  max={2}
                  value={q}
                  onChange={(e) => setQ(Number(e.target.value) || 0)}
                  className="w-full px-2 py-1 rounded bg-slate-900 border border-white/15 text-white"
                />
              </div>
              <div>
                <label className="text-[10px] text-white/50 block">Bonded σ Atoms (bp)</label>
                <input
                  type="number"
                  min={2}
                  max={7}
                  value={atoms}
                  onChange={(e) => setAtoms(Number(e.target.value) || 2)}
                  className="w-full px-2 py-1 rounded bg-slate-900 border border-white/15 text-white"
                />
              </div>
            </div>

            <div className="lg:col-span-7 p-4 rounded-xl bg-[#050816] border border-white/10 space-y-2.5">
              {vseprRes.valid ? (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono text-center">
                  <div className="p-2.5 rounded-lg bg-white/5 border border-white/10">
                    <span className="text-[10px] text-white/50 block">SN / Domains</span>
                    <strong className="text-amber-300 text-sm">
                      {vseprRes.stericNumber} ({vseprRes.bondPairs}bp + {vseprRes.lonePairs}lp)
                    </strong>
                  </div>
                  <div className="p-2.5 rounded-lg bg-white/5 border border-white/10">
                    <span className="text-[10px] text-white/50 block">Hybridisation</span>
                    <strong className="text-cyan-300 text-sm">{vseprRes.hybridLabel}</strong>
                  </div>
                  <div className="p-2.5 rounded-lg bg-white/5 border border-white/10">
                    <span className="text-[10px] text-white/50 block">Molecular Shape</span>
                    <strong className="text-emerald-300 text-xs">{vseprRes.molecularShape}</strong>
                  </div>
                  <div className="p-2.5 rounded-lg bg-white/5 border border-white/10">
                    <span className="text-[10px] text-white/50 block">Angles</span>
                    <strong className="text-purple-300 text-xs">{vseprRes.idealAngle}</strong>
                  </div>
                </div>
              ) : (
                <div className="text-rose-300 font-mono">{vseprRes.error}</div>
              )}
              <p className="text-[11px] text-white/60">
                Electron Geometry: <strong className="text-white">{vseprRes.electronGeometry ?? '—'}</strong> · Note how lone pairs compress bond angles and occupy equatorial sites in trigonal bipyramidal systems.
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 text-xs">
          <div className="lg:col-span-5 p-4 rounded-xl bg-[#050816] border border-white/10 space-y-3">
            <div>
              <div className="flex justify-between font-mono text-[11px]">
                <span className="text-cyan-300">Equal Bond Dipoles μ₁ = μ₂</span>
                <strong className="text-white">{muBond.toFixed(1)} D</strong>
              </div>
              <input
                type="range"
                min={0.5}
                max={3.0}
                step={0.1}
                value={muBond}
                onChange={(e) => setMuBond(Number(e.target.value))}
                className="w-full accent-cyan-400"
              />
            </div>

            <div>
              <div className="flex justify-between font-mono text-[11px]">
                <span className="text-amber-300">Bond Angle θ</span>
                <strong className="text-white">{angleDeg.toFixed(1)}°</strong>
              </div>
              <input
                type="range"
                min={60}
                max={180}
                step={0.5}
                value={angleDeg}
                onChange={(e) => setAngleDeg(Number(e.target.value))}
                className="w-full accent-amber-400"
              />
            </div>

            <div className="p-2.5 rounded-lg bg-white/5 font-mono text-emerald-300 font-bold text-center">
              Resultant μ_net = {muResultant.toFixed(2)} D
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-2">
            {DIPOLE_COMPARISON_SPECIES.slice(0, 6).map((d) => (
              <div key={d.id} className="p-2.5 rounded-xl bg-[#050816] border border-white/10 space-y-1">
                <div className="flex justify-between font-mono">
                  <strong className="text-white">{d.formula}</strong>
                  <span className="text-cyan-300 font-bold">{d.dipoleDebye.toFixed(2)} D</span>
                </div>
                <p className="text-[10px] text-white/60 leading-snug">{d.reason}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// =============================================================================
// 3. Valence Bond (σ/π), Hybridisation & Coulson Angle Studio
// =============================================================================

const HYBRID_TYPES: HybridType[] = ['sp', 'sp2', 'sp3', 'sp3d', 'sp3d2'];

export function HybridAndVbtVisualizer() {
  const [hybridType, setHybridType] = useState<HybridType>('sp3');
  const [angleDeg, setAngleDeg] = useState<number>(109.5);

  const info = useMemo(() => getHybridComposition(hybridType), [hybridType]);
  const coulsonRes = useMemo(() => computeCoulsonSFraction(angleDeg), [angleDeg]);

  return (
    <div className="bg-[#080C1F] border border-amber-500/20 rounded-2xl p-4 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3.5">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-300">
            <Link2 className="w-4.5 h-4.5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white font-heading">
              Hybridisation, % s-Character &amp; Bond Parameter Workbench
            </h4>
            <p className="text-[11px] text-white/50">
              Compare sp to sp³d², link bond angle θ via Coulson’s relation, and audit F–F vs Cl–Cl / C–C bond strengths
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {HYBRID_TYPES.map((h) => (
          <button
            key={h}
            onClick={() => setHybridType(h)}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono cursor-pointer border transition ${
              hybridType === h
                ? 'bg-amber-500/20 border-amber-400 text-amber-200 font-bold'
                : 'bg-white/5 border-white/10 text-white/60 hover:text-white'
            }`}
          >
            {h}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 text-xs">
        <div className="lg:col-span-6 p-4 rounded-xl bg-[#050816] border border-white/10 space-y-3">
          <div className="grid grid-cols-3 gap-2 font-mono text-center">
            <div className="p-2.5 rounded-lg bg-white/5 border border-white/10">
              <span className="text-[10px] text-white/50 block">Geometry</span>
              <strong className="text-cyan-300">{info.geometry}</strong>
            </div>
            <div className="p-2.5 rounded-lg bg-white/5 border border-white/10">
              <span className="text-[10px] text-white/50 block">% s-Character</span>
              <strong className="text-amber-300">{info.sPercent.toFixed(1)}%</strong>
            </div>
            <div className="p-2.5 rounded-lg bg-white/5 border border-white/10">
              <span className="text-[10px] text-white/50 block">Ideal Angle</span>
              <strong className="text-emerald-300">{info.idealAngle}</strong>
            </div>
          </div>

          <p className="text-[11px] text-white/70 leading-relaxed">{info.modernNote}</p>

          <div className="pt-2 border-t border-white/10 space-y-1.5">
            <div className="flex justify-between font-mono text-[11px]">
              <span className="text-purple-300">Coulson Angle θ</span>
              <strong className="text-white">{angleDeg.toFixed(1)}°</strong>
            </div>
            <input
              type="range"
              min={92}
              max={180}
              step={0.5}
              value={angleDeg}
              onChange={(e) => setAngleDeg(Number(e.target.value))}
              className="w-full accent-purple-400"
            />
            {coulsonRes.valid && (
              <div className="text-[11px] font-mono text-cyan-300">
                Hybrid index = sp^{coulsonRes.hybridIndexN} (% s = {coulsonRes.sPercent}%)
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-6 overflow-x-auto rounded-xl border border-white/10 bg-[#050816]">
          <table className="w-full text-left text-[11px] font-mono">
            <thead>
              <tr className="border-b border-white/10 text-amber-300 bg-white/5">
                <th className="p-2">Bond</th>
                <th className="p-2">Order</th>
                <th className="p-2">Len (pm)</th>
                <th className="p-2">kJ/mol</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-white/80">
              {BOND_PARAMETER_TABLE.filter((r) => ['C–C', 'C=C', 'C≡C', 'F–F', 'Cl–Cl', 'N≡N'].includes(r.bond)).map((row) => (
                <tr key={row.bond}>
                  <td className="p-2 font-bold text-cyan-300">{row.bond}</td>
                  <td className="p-2">{row.order}</td>
                  <td className="p-2">{row.lengthPm}</td>
                  <td className="p-2 font-bold text-emerald-300">{row.enthalpyKjMol}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// =============================================================================
// 4. Molecular Orbital Theory (N2 vs O2 s-p Crossover) & H-Bonding Studio
// =============================================================================

export function MotAndHBondVisualizer() {
  const [subTab, setSubTab] = useState<'mot' | 'hbond'>('mot');
  const [speciesId, setSpeciesId] = useState<string>('O2');
  const [groupKey, setGroupKey] = useState<'group15' | 'group16' | 'group17'>('group16');

  const moRes = useMemo(() => solveMOSpecies(speciesId), [speciesId]);
  const hydrideSeries = HYDRIDE_BOILING_SERIES[groupKey];
  const refCh4 = HYDRIDE_BOILING_SERIES.group14;

  return (
    <div className="bg-[#080C1F] border border-purple-500/20 rounded-2xl p-4 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3.5">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-purple-500/15 border border-purple-500/30 flex items-center justify-center text-purple-300">
            <Orbit className="w-4.5 h-4.5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white font-heading">
              Molecular Orbital (s–p Crossover) &amp; Hydrogen Bond Boiling Lab
            </h4>
            <p className="text-[11px] text-white/50">
              Compute Bond Order, B₂/O₂ paramagnetism, s–p mixing vs σ_2p below π_2p, and hydride boiling spikes
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setSubTab('mot')}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition cursor-pointer border ${
              subTab === 'mot'
                ? 'bg-purple-500/20 border-purple-400 text-purple-200'
                : 'bg-white/5 border-white/10 text-white/60'
            }`}
          >
            MOT Homonuclear
          </button>
          <button
            onClick={() => setSubTab('hbond')}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition cursor-pointer border ${
              subTab === 'hbond'
                ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                : 'bg-white/5 border-white/10 text-white/60'
            }`}
          >
            H-Bond Spikes
          </button>
        </div>
      </div>

      {subTab === 'mot' ? (
        <div className="space-y-4 text-xs">
          <div className="flex flex-wrap gap-1.5">
            {MO_SPECIES_CATALOG.map((sp) => (
              <button
                key={sp.id}
                onClick={() => setSpeciesId(sp.id)}
                className={`px-2.5 py-1 rounded-lg font-mono text-[11px] border cursor-pointer ${
                  speciesId === sp.id
                    ? 'bg-purple-500/20 border-purple-400 text-purple-200 font-bold'
                    : 'bg-white/5 border-white/10 text-white/60'
                }`}
              >
                {sp.formula}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div className="lg:col-span-5 p-4 rounded-xl bg-[#050816] border border-white/10 space-y-2.5 font-mono">
              <div className="grid grid-cols-2 gap-2 text-center">
                <div className="p-2.5 rounded-lg bg-white/5 border border-white/10">
                  <span className="text-[10px] text-white/50 block">Bond Order</span>
                  <strong className="text-lg text-emerald-300">{moRes.bondOrder}</strong>
                </div>
                <div className="p-2.5 rounded-lg bg-white/5 border border-white/10">
                  <span className="text-[10px] text-white/50 block">Magnetism</span>
                  <strong className={moRes.unpairedElectrons > 0 ? 'text-amber-300' : 'text-cyan-300'}>
                    {moRes.magnetism}
                  </strong>
                </div>
              </div>
              <div className="text-[11px] text-cyan-300">
                Unpaired e⁻: {moRes.unpairedElectrons} | Nb={moRes.bondingElectrons}, Na={moRes.antibondingElectrons}
              </div>
              <div className="text-[11px] text-amber-200 bg-white/5 p-2 rounded-lg break-words">
                {moRes.configString}
              </div>
            </div>

            <div className="lg:col-span-7 p-4 rounded-xl bg-[#050816] border border-white/10 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] text-purple-300 font-bold">
                  Ordering: {MO_SPECIES_CATALOG.find((s) => s.id === speciesId)?.ordering === 'pi-2p-below-sigma' ? 'π2p < σ2p (s–p mixing ≤14e⁻)' : 'σ2p < π2p (no mixing ≥15e⁻)'}
                </span>
                <span className="text-[10px] text-emerald-400 font-mono flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" /> Ground State Valid
                </span>
              </div>
              <p className="text-[11px] text-white/75 leading-relaxed">
                {MO_SPECIES_CATALOG.find((s) => s.id === speciesId)?.note}
              </p>
              <div className="p-2 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-200 text-[11px] flex items-start gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
                <span>{moRes.diagnosticNote}</span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-4 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex gap-1.5">
              {(
                [
                  { k: 'group15', label: 'Group 15 (NH₃ spike)' },
                  { k: 'group16', label: 'Group 16 (H₂O spike)' },
                  { k: 'group17', label: 'Group 17 (HF spike)' },
                ] as const
              ).map((g) => (
                <button
                  key={g.k}
                  onClick={() => setGroupKey(g.k)}
                  className={`px-3 py-1.5 rounded-xl font-mono border cursor-pointer ${
                    groupKey === g.k
                      ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold'
                      : 'bg-white/5 border-white/10 text-white/60'
                  }`}
                >
                  {g.label}
                </button>
              ))}
            </div>
            <span className="text-[11px] font-mono text-white/50">
              Non-H-bonded CH₄ Group 14 baseline: {refCh4[0].boilingPointK} K → {refCh4[3].boilingPointK} K
            </span>
          </div>

          <div className="grid grid-cols-4 gap-3 items-end p-4 rounded-xl bg-[#050816] border border-white/10">
            {hydrideSeries.map((h) => {
              const barPct = Math.round((h.boilingPointK / 380) * 100);
              return (
                <div key={h.formula} className="flex flex-col items-center gap-1.5 font-mono">
                  <span className="text-[11px] text-white/75">{h.boilingPointK} K</span>
                  <div className="w-full h-28 bg-white/5 rounded-lg flex items-end justify-center p-1">
                    <div
                      className={`w-full rounded ${h.hBonded ? 'bg-amber-400' : 'bg-cyan-500/60'}`}
                      style={{ height: `${barPct}%` }}
                    />
                  </div>
                  <strong className={h.hBonded ? 'text-amber-300' : 'text-white'}>{h.formula}</strong>
                  <span className="text-[9px] text-white/40">
                    {h.hBonded ? 'H-BONDED' : 'vdW only'}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
