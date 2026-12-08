import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Sliders, ChevronDown, ChevronRight } from 'lucide-react';
import { ELEMENTS_DATA, parseChemicalFormula } from '../../../chemEngine';
import { useSafeIsLight } from '../../../../shared/chem-revision/ChemMathView';

// ── Shared styling hook for light/dark themed interactive shells ───────────────
function useLabStyles() {
  const isLight = useSafeIsLight();
  return {
    isLight,
    shell: isLight
      ? 'w-full min-w-0 rounded-xl sm:rounded-2xl border border-cyan-200 bg-white p-2.5 sm:p-4 md:p-5 space-y-3 sm:space-y-4 shadow-sm text-slate-900'
      : 'w-full min-w-0 rounded-xl sm:rounded-2xl border border-cyan-500/25 bg-gradient-to-br from-[#0B1224] via-[#090F1E] to-[#060914] p-2.5 sm:p-4 md:p-5 space-y-3 sm:space-y-4 shadow-xl text-white',
    inset: isLight
      ? 'rounded-xl bg-slate-50 border border-slate-200 text-slate-800'
      : 'rounded-xl bg-[#070B18] border border-white/10 text-slate-200',
    btnNeutral: isLight
      ? 'min-h-[38px] bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-800'
      : 'min-h-[38px] bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200',
  };
}

// ============================================================================
// 1. PARTICLE DIFFUSION SIMULATOR (Topic 1 · Mod 1.1)
// ============================================================================
interface SimParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  species: 'A' | 'B';
}

function makeInitialParticles(): SimParticle[] {
  const arr: SimParticle[] = [];
  for (let i = 0; i < 14; i++) {
    arr.push({
      x: 24 + ((i * 23) % 120),
      y: 20 + ((i * 31) % 120),
      vx: ((i % 2 === 0 ? 1 : -1) * (0.9 + (i % 4) * 0.25)),
      vy: ((i % 3 === 0 ? 1 : -1) * (0.8 + (i % 3) * 0.3)),
      species: 'A',
    });
  }
  for (let i = 0; i < 14; i++) {
    arr.push({
      x: 205 + ((i * 29) % 120),
      y: 22 + ((i * 37) % 118),
      vx: ((i % 2 === 0 ? -1 : 1) * (0.85 + (i % 4) * 0.25)),
      vy: ((i % 3 === 0 ? -1 : 1) * (0.9 + (i % 3) * 0.25)),
      species: 'B',
    });
  }
  return arr;
}

export const ParticleDiffusionSimulator: React.FC = () => {
  const st = useLabStyles();
  const [running, setRunning] = useState(false);
  const [partitionOpen, setPartitionOpen] = useState(true);
  const [tempLevel, setTempLevel] = useState<'cold' | 'warm' | 'hot'>('warm');
  const [particles, setParticles] = useState<SimParticle[]>(makeInitialParticles);
  const [inView, setInView] = useState(true);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);

  const speedFactor = tempLevel === 'cold' ? 0.55 : tempLevel === 'warm' ? 1.1 : 2.1;

  // Pause animation automatically when scrolled off-screen on mobile
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      (entries) => setInView(entries[0]?.isIntersecting ?? true),
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!running || !inView) {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      return;
    }

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let lastTime = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(40, now - lastTime);
      lastTime = now;
      if (prefersReduced && dt < 28) {
        rafRef.current = requestAnimationFrame(tick);
        return;
      }

      setParticles((prev) =>
        prev.map((p) => {
          const mult = speedFactor * (prefersReduced ? 0.5 : 1);
          let nx = p.x + p.vx * mult;
          let ny = p.y + p.vy * mult;
          let nvx = p.vx;
          let nvy = p.vy;

          if (!partitionOpen) {
            if (p.species === 'A' && nx > 168) {
              nx = 168;
              nvx = -Math.abs(nvx);
            }
            if (p.species === 'B' && nx < 182) {
              nx = 182;
              nvx = Math.abs(nvx);
            }
          }
          if (nx < 12) {
            nx = 12;
            nvx = Math.abs(nvx);
          } else if (nx > 348) {
            nx = 348;
            nvx = -Math.abs(nvx);
          }
          if (ny < 12) {
            ny = 12;
            nvy = Math.abs(nvy);
          } else if (ny > 148) {
            ny = 148;
            nvy = -Math.abs(nvy);
          }
          return { ...p, x: nx, y: ny, vx: nvx, vy: nvy };
        })
      );
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [running, inView, partitionOpen, speedFactor]);

  const leftA = particles.filter((p) => p.species === 'A' && p.x < 175).length;
  const rightA = 14 - leftA;
  const leftB = particles.filter((p) => p.species === 'B' && p.x < 175).length;
  const rightB = 14 - leftB;

  const handleReset = () => {
    setRunning(false);
    setParticles(makeInitialParticles());
  };

  return (
    <div ref={containerRef} className={st.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[10.5px] font-mono font-bold uppercase text-cyan-400">
            <Sliders className="w-3.5 h-3.5" /> Interactive Lab 01 · Qualitative Educational Model
          </span>
          <h4 className="text-base font-bold font-heading">Particle Diffusion &amp; Temperature Simulator</h4>
        </div>
        <div className="flex items-center gap-1.5 text-xs">
          <button
            type="button"
            onClick={() => setRunning((r) => !r)}
            className="px-3 py-1.5 rounded-lg bg-amber-500 text-black font-bold flex items-center gap-1.5 cursor-pointer"
          >
            {running ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{running ? 'Pause' : 'Start'}</span>
          </button>
          <button
            type="button"
            onClick={handleReset}
            className={`px-3 py-1.5 rounded-lg flex items-center gap-1 cursor-pointer ${st.btnNeutral}`}
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-center">
        <div className="lg:col-span-5 order-2 lg:order-1 space-y-3 text-sm">
          <div className="space-y-1.5">
            <div className="font-mono text-[11px] uppercase opacity-75">Qualitative Temperature</div>
            <div className="grid grid-cols-3 gap-1.5">
              {(['cold', 'warm', 'hot'] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setTempLevel(lvl)}
                  className={`py-1.5 rounded-lg font-bold capitalize border cursor-pointer ${
                    tempLevel === lvl
                      ? 'bg-cyan-500 text-black border-cyan-400'
                      : st.btnNeutral
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          <label className={`flex items-center gap-2 p-2.5 cursor-pointer ${st.inset}`}>
            <input
              type="checkbox"
              checked={partitionOpen}
              onChange={(e) => setPartitionOpen(e.target.checked)}
              className="accent-amber-400"
            />
            <span>Remove central partition (allow mixing)</span>
          </label>

          <div className={`p-3 space-y-1 font-mono text-[11px] ${st.inset}`}>
            <div>
              Left Chamber: <strong className="text-amber-400">{leftA} Blue (A)</strong> ·{' '}
              <strong className="text-rose-400">{leftB} Rose (B)</strong>
            </div>
            <div>
              Right Chamber: <strong className="text-amber-400">{rightA} Blue (A)</strong> ·{' '}
              <strong className="text-rose-400">{rightB} Rose (B)</strong>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 order-1 lg:order-2">
          <svg
            viewBox="0 0 360 160"
            className={`w-full rounded-xl border ${
              st.isLight ? 'bg-slate-50 border-slate-300' : 'bg-[#050814] border-white/10'
            }`}
            role="img"
            aria-label="Particle diffusion simulator viewport"
          >
            <line
              x1="175"
              y1="4"
              x2="175"
              y2="156"
              stroke={partitionOpen ? 'rgba(148,163,184,0.25)' : '#f59e0b'}
              strokeWidth={partitionOpen ? 1 : 3}
              strokeDasharray={partitionOpen ? '4 4' : 'none'}
            />
            {particles.map((p, i) => (
              <circle
                key={i}
                cx={p.x}
                cy={p.y}
                r="5.5"
                fill={p.species === 'A' ? '#38bdf8' : '#fb7185'}
              />
            ))}
          </svg>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 2. STATES OF MATTER & PISTON COMPRESSION EXPLORER (Topic 1 · Mod 1.2)
// ============================================================================
export const StatesOfMatterExplorer: React.FC = () => {
  const st = useLabStyles();
  const [stateKind, setStateKind] = useState<'solid' | 'liquid' | 'gas'>('gas');
  const [pistonCompression, setPistonCompression] = useState(20); // 0 to 55%

  const maxAllowed = stateKind === 'gas' ? 55 : stateKind === 'liquid' ? 5 : 2;
  const effectiveCompression = Math.min(pistonCompression, maxAllowed);
  const pistonX = 270 - effectiveCompression * 2.1;

  const baseCoords =
    stateKind === 'solid'
      ? Array.from({ length: 12 }, (_, i) => ({ x: 56 + (i % 4) * 20, y: 42 + Math.floor(i / 4) * 20 }))
      : stateKind === 'liquid'
      ? Array.from({ length: 12 }, (_, i) => ({ x: 46 + (i % 4) * 26 + ((i % 2) * 5), y: 48 + Math.floor(i / 4) * 20 }))
      : Array.from({ length: 10 }, (_, i) => ({
          x: 28 + ((i * 53) % Math.max(40, pistonX - 38)),
          y: 24 + ((i * 37) % 80),
        }));

  return (
    <div className={st.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10.5px] font-mono font-bold uppercase text-cyan-400">
            Interactive Lab 02 · Particle Mobility &amp; Compressibility
          </span>
          <h4 className="text-base font-bold font-heading">States of Matter &amp; Piston Compression Explorer</h4>
        </div>
        <button
          type="button"
          onClick={() => {
            setStateKind('gas');
            setPistonCompression(20);
          }}
          className={`px-3 py-1 rounded-lg text-xs flex items-center gap-1 cursor-pointer ${st.btnNeutral}`}
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5">
        <div className="lg:col-span-5 order-2 lg:order-1 space-y-3 text-sm">
          <div className="flex gap-1.5">
            {(['solid', 'liquid', 'gas'] as const).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setStateKind(s)}
                className={`flex-1 py-2 rounded-xl font-bold capitalize border cursor-pointer ${
                  stateKind === s ? 'bg-amber-500 text-black border-amber-400' : st.btnNeutral
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          <div>
            <div className="flex justify-between font-mono mb-1">
              <span>Applied Piston Compression</span>
              <span className="text-cyan-400 font-bold">{effectiveCompression}% (Max {maxAllowed}%)</span>
            </div>
            <input
              type="range"
              min={0}
              max={55}
              value={pistonCompression}
              onChange={(e) => setPistonCompression(Number(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </div>

          <div className={`p-3 space-y-1 ${st.inset}`}>
            <div><strong>Shape:</strong> {stateKind === 'solid' ? 'Definite' : 'Takes container shape'}</div>
            <div><strong>Volume:</strong> {stateKind === 'gas' ? 'Compressible (expands to fill)' : 'Nearly fixed'}</div>
            <div><strong>Particle Motion:</strong> {stateKind === 'solid' ? 'Vibrate about mean lattice positions' : stateKind === 'liquid' ? 'Slide closely past neighbours' : 'High-speed random translation'}</div>
          </div>
        </div>

        <div className="lg:col-span-7 order-1 lg:order-2">
          <svg
            viewBox="0 0 320 120"
            className={`w-full rounded-xl border ${st.isLight ? 'bg-slate-50 border-slate-300' : 'bg-[#050814] border-white/10'}`}
            role="img"
            aria-label="States of matter cylinder with piston"
          >
            <rect x="16" y="14" width="276" height="92" rx="6" fill="none" stroke="#64748b" strokeWidth="1.5" />
            <rect x={pistonX} y="16" width="10" height="88" fill="#f59e0b" />
            <line x1={pistonX + 10} y1="60" x2="310" y2="60" stroke="#f59e0b" strokeWidth="3" />
            {baseCoords.map((p, i) => (
              <circle
                key={i}
                cx={Math.min(pistonX - 10, p.x)}
                cy={p.y}
                r="7"
                fill={stateKind === 'solid' ? '#38bdf8' : stateKind === 'liquid' ? '#fbbf24' : '#34d399'}
              />
            ))}
          </svg>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 3. MATTER CLASSIFICATION TREE (Topic 1 · Mod 1.4 — All 13 Examples)
// ============================================================================
interface ClassificationNodeExample {
  name: string;
  formula: string;
  branch: 'Element' | 'Compound' | 'Homogeneous Mixture' | 'Heterogeneous Mixture';
  explanation: string;
}

const CLASSIFICATION_EXAMPLES: ClassificationNodeExample[] = [
  { name: 'Iron (Fe)', formula: 'Fe(s)', branch: 'Element', explanation: 'Contains exclusively atoms with atomic number Z = 26.' },
  { name: 'Dioxygen (O₂)', formula: 'O₂(g)', branch: 'Element', explanation: 'Molecules made strictly of two oxygen atoms (atomicity 2); still an element.' },
  { name: 'Ozone (O₃)', formula: 'O₃(g)', branch: 'Element', explanation: 'Triatomic allotrope of oxygen (only one kind of atom, Z = 8).' },
  { name: 'Water (H₂O)', formula: 'H₂O(l)', branch: 'Compound', explanation: 'Pure molecular substance with chemically bonded H & O in fixed 1:8 mass ratio.' },
  { name: 'Sodium Chloride (NaCl)', formula: 'NaCl(s)', branch: 'Compound', explanation: 'Ionic crystal lattice of alternating Na⁺ and Cl⁻ ions in 1:1 ratio — represented by a formula unit, NOT discrete molecules.' },
  { name: 'Carbon Dioxide (CO₂)', formula: 'CO₂(g)', branch: 'Compound', explanation: 'Discrete linear molecules of 1 C and 2 O atoms in fixed 3:8 mass ratio.' },
  { name: 'Clean Air', formula: 'N₂ + O₂ + Ar + ...', branch: 'Homogeneous Mixture', explanation: 'Uniform single gas phase whose composition can vary slightly by humidity and altitude.' },
  { name: 'Brass (Cu + Zn Alloy)', formula: 'Cu + Zn solid soln.', branch: 'Homogeneous Mixture', explanation: 'Solid substitutional alloy with uniform metallic appearance and variable Cu:Zn composition.' },
  { name: 'Salt Solution', formula: 'NaCl(aq) in H₂O', branch: 'Homogeneous Mixture', explanation: 'Single transparent aqueous phase; dissolved Na⁺/Cl⁻ ions dispersed uniformly.' },
  { name: 'Milk', formula: 'Fat globules + casein colloid', branch: 'Heterogeneous Mixture', explanation: 'Colloidal dispersion: looks creamy to the naked eye, yet light-scattering & microscopy reveal distinct dispersed droplets (heterogeneous!).' },
  { name: 'Smoke', formula: 'Carbon soot + air', branch: 'Heterogeneous Mixture', explanation: 'Solid particulates suspended in gas; non-uniform phases.' },
  { name: 'Soil', formula: 'Minerals + humus + water', branch: 'Heterogeneous Mixture', explanation: 'Visible grains and distinct regions differing widely in composition.' },
  { name: 'Oil and Water', formula: 'CₓHᵧ(l) + H₂O(l)', branch: 'Heterogeneous Mixture', explanation: 'Immiscible liquids forming two distinct visible layers separated by density.' },
];

export const MatterClassificationTree: React.FC = () => {
  const st = useLabStyles();
  const [expandedPure, setExpandedPure] = useState(true);
  const [expandedMix, setExpandedMix] = useState(true);
  const [selectedBranch, setSelectedBranch] = useState<'All' | ClassificationNodeExample['branch']>('All');
  const [activeEx, setActiveEx] = useState<ClassificationNodeExample>(CLASSIFICATION_EXAMPLES[4]); // NaCl highlighted initially

  const shownExamples =
    selectedBranch === 'All'
      ? CLASSIFICATION_EXAMPLES
      : CLASSIFICATION_EXAMPLES.filter((e) => e.branch === selectedBranch);

  return (
    <div className={st.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10.5px] font-mono font-bold uppercase text-cyan-400">
            Interactive Lab 03 · All 13 Syllabus Examples
          </span>
          <h4 className="text-base font-bold font-heading">Expandable Matter Classification Hierarchy</h4>
        </div>
        <button
          type="button"
          onClick={() => {
            setExpandedPure(true);
            setExpandedMix(true);
            setSelectedBranch('All');
            setActiveEx(CLASSIFICATION_EXAMPLES[4]);
          }}
          className={`px-3 py-1 rounded-lg text-xs flex items-center gap-1 cursor-pointer ${st.btnNeutral}`}
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset
        </button>
      </div>

      {/* Interactive SVG + Branch Selector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 text-sm">
        <div className="lg:col-span-5 order-2 lg:order-1 space-y-2">
          <div className={`p-3 space-y-2 ${st.inset}`}>
            <button
              type="button"
              onClick={() => setSelectedBranch('All')}
              className={`w-full py-1.5 rounded-lg font-mono font-bold text-center border cursor-pointer ${
                selectedBranch === 'All' ? 'bg-amber-500 text-black border-amber-400' : st.btnNeutral
              }`}
            >
              MATTER (All 13 Examples)
            </button>

            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1.5">
                <button
                  type="button"
                  onClick={() => setExpandedPure((p) => !p)}
                  className={`w-full px-2 py-1.5 rounded-lg font-bold border flex items-center justify-between cursor-pointer ${st.btnNeutral}`}
                >
                  <span>Pure</span>
                  {expandedPure ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
                </button>
                {expandedPure && (
                  <div className="space-y-1 pl-2">
                    <button
                      type="button"
                      onClick={() => setSelectedBranch('Element')}
                      className={`w-full px-2 py-1 rounded text-left border cursor-pointer ${
                        selectedBranch === 'Element' ? 'bg-cyan-500 text-black font-bold border-cyan-400' : st.btnNeutral
                      }`}
                    >
                      Elements
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedBranch('Compound')}
                      className={`w-full px-2 py-1 rounded text-left border cursor-pointer ${
                        selectedBranch === 'Compound' ? 'bg-cyan-500 text-black font-bold border-cyan-400' : st.btnNeutral
                      }`}
                    >
                      Compounds
                    </button>
                  </div>
                )}
              </div>

              <div className="space-y-1.5">
                <button
                  type="button"
                  onClick={() => setExpandedMix((p) => !p)}
                  className={`w-full px-2 py-1.5 rounded-lg font-bold border flex items-center justify-between cursor-pointer ${st.btnNeutral}`}
                >
                  <span>Mixtures</span>
                  {expandedMix ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
                </button>
                {expandedMix && (
                  <div className="space-y-1 pl-2">
                    <button
                      type="button"
                      onClick={() => setSelectedBranch('Homogeneous Mixture')}
                      className={`w-full px-2 py-1 rounded text-left border cursor-pointer ${
                        selectedBranch === 'Homogeneous Mixture' ? 'bg-emerald-500 text-black font-bold border-emerald-400' : st.btnNeutral
                      }`}
                    >
                      Homogeneous
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedBranch('Heterogeneous Mixture')}
                      className={`w-full px-2 py-1 rounded text-left border cursor-pointer ${
                        selectedBranch === 'Heterogeneous Mixture' ? 'bg-rose-500 text-white font-bold border-rose-400' : st.btnNeutral
                      }`}
                    >
                      Heterogeneous
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {shownExamples.map((ex) => (
              <button
                key={ex.name}
                type="button"
                onClick={() => setActiveEx(ex)}
                className={`px-2.5 py-1 rounded-lg font-mono text-[11px] border cursor-pointer ${
                  activeEx.name === ex.name ? 'bg-amber-500 text-black border-amber-400 font-bold' : st.btnNeutral
                }`}
              >
                {ex.name}
              </button>
            ))}
          </div>
        </div>

        <div className={`lg:col-span-7 order-1 lg:order-2 p-3 sm:p-4 space-y-2.5 ${st.inset}`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-base font-bold font-heading">{activeEx.name}</span>
            <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-400 font-mono text-[11px] font-bold">
              {activeEx.branch}
            </span>
          </div>
          <div className="text-xs font-mono text-amber-400">Representative formula/components: {activeEx.formula}</div>
          <p className="text-xs leading-relaxed opacity-90">{activeEx.explanation}</p>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 4. ATOMIC & MOLECULAR IDENTITY EXPLORER (Topic 2 · Mod 2.6)
// ============================================================================
const SPECIES_IDENTITY_CATALOG = [
  { formula: 'He', category: 'Element (Monoatomic)', note: 'Single unbonded atom; atomicity = 1.' },
  { formula: 'N2', category: 'Element (Diatomic Molecule)', note: 'Two identical N atoms; molecule of an element.' },
  { formula: 'O3', category: 'Element (Triatomic Molecule)', note: 'Three O atoms (ozone); molecule of an element, NOT a compound.' },
  { formula: 'P4', category: 'Element (Polyatomic Molecule)', note: 'Tetrahedral white phosphorus; atomicity = 4.' },
  { formula: 'S8', category: 'Element (Polyatomic Molecule)', note: 'Puckered 8-membered sulfur crown; atomicity = 8.' },
  { formula: 'H2O', category: 'Molecular Compound', note: 'Discrete molecules; 2 H + 1 O = 3 atoms/molecule.' },
  { formula: 'NH3', category: 'Molecular Compound', note: 'Pyramidal molecules; 1 N + 3 H = 4 atoms/molecule.' },
  { formula: 'CH4', category: 'Molecular Compound', note: 'Tetrahedral molecules; 1 C + 4 H = 5 atoms/molecule.' },
  { formula: 'NaCl', category: 'Ionic Compound (Formula Unit)', note: '3D crystal lattice of alternating Na⁺ and Cl⁻ ions; no isolated molecule.' },
  { formula: 'Al2(SO4)3', category: 'Ionic Compound (Formula Unit)', note: '2 Al³⁺ ions + 3 SO₄²⁻ polyatomic ions = 17 atoms per formula unit.' },
];

export const AtomicIdentityExplorer: React.FC = () => {
  const st = useLabStyles();
  const [selectedFormula, setSelectedFormula] = useState('O3');
  const [coeff, setCoeff] = useState(2);

  const meta = SPECIES_IDENTITY_CATALOG.find((s) => s.formula === selectedFormula) ?? SPECIES_IDENTITY_CATALOG[0];
  const parsed = useMemo(() => parseChemicalFormula(selectedFormula), [selectedFormula]);

  return (
    <div className={st.shell}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div>
          <span className="text-[10.5px] font-mono font-bold uppercase text-cyan-400">
            Interactive Lab 04 · Entities, Atomicity &amp; Formula Units
          </span>
          <h4 className="text-base font-bold font-heading">Atomic, Molecular &amp; Ionic Identity Explorer</h4>
        </div>
        <button
          type="button"
          onClick={() => {
            setSelectedFormula('O3');
            setCoeff(2);
          }}
          className={`px-3 py-1 rounded-lg text-xs flex items-center gap-1 cursor-pointer ${st.btnNeutral}`}
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 text-sm">
        <div className="lg:col-span-5 order-2 lg:order-1 space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {SPECIES_IDENTITY_CATALOG.map((item) => (
              <button
                key={item.formula}
                type="button"
                onClick={() => setSelectedFormula(item.formula)}
                className={`px-2.5 py-1 rounded-lg font-mono border cursor-pointer ${
                  selectedFormula === item.formula
                    ? 'bg-amber-500 text-black border-amber-400 font-bold'
                    : st.btnNeutral
                }`}
              >
                {item.formula}
              </button>
            ))}
          </div>

          <div>
            <div className="flex justify-between font-mono mb-1">
              <span>Leading Coefficient (Entities Shown)</span>
              <span className="text-amber-400 font-bold">{coeff} × {selectedFormula}</span>
            </div>
            <input
              type="range"
              min={1}
              max={5}
              value={coeff}
              onChange={(e) => setCoeff(Number(e.target.value))}
              className="w-full accent-amber-400 cursor-pointer"
            />
          </div>
        </div>

        <div className="lg:col-span-7 order-1 lg:order-2 space-y-2.5">
          <div className={`p-3.5 space-y-1.5 ${st.inset}`}>
            <div className="flex items-center justify-between">
              <span className="text-base font-extrabold font-mono text-cyan-400">
                {coeff > 1 ? coeff : ''}
                {selectedFormula}
              </span>
              <span className="px-2 py-0.5 rounded bg-amber-500/15 text-amber-400 font-mono text-[10.5px] font-bold">
                {meta.category}
              </span>
            </div>
            <p className="opacity-90">{meta.note}</p>
            <div className="pt-1 font-mono text-[11px] flex flex-wrap gap-3">
              <span>
                Atoms / entity: <strong className="text-amber-400">{parsed.totalAtoms}</strong>
              </span>
              <span>
                Total atoms in {coeff} entities: <strong className="text-emerald-400">{parsed.totalAtoms * coeff}</strong>
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 font-mono">
            {Object.entries(parsed.counts).map(([sym, cnt]) => (
              <div key={sym} className={`p-2.5 ${st.inset}`}>
                <div className="text-[10px] opacity-65">{ELEMENTS_DATA[sym]?.name ?? sym}</div>
                <div className="font-bold">
                  {cnt} / entity <span className="text-cyan-400">({cnt * coeff} total)</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
