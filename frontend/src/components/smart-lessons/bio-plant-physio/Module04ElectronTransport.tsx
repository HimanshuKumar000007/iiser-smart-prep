import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  BiologicalComparisonTable,
  ConceptualTrapCard,
  BlockMath,
} from './bioComponents';
import { ZSchemeSvg } from './diagrams/PhotosynthesisDiagrams';

const LINEAR_CARRIERS = [
  { name: 'Water Oxidation (PSII OEC)', note: '2H₂O → O₂ + 4H⁺(lumen) + 4e⁻ supplies low-energy electrons to P680⁺.' },
  { name: 'PSII (P680 → P680*)', note: 'Red ~680 nm photon excites P680 to P680*, ejecting electron to pheophytin/acceptor.' },
  { name: 'Plastoquinone (PQ / PQH₂)', note: 'Picks up electrons + stromal protons (H⁺), shuttling across lipid core to Cyt b₆f.' },
  { name: 'Cytochrome b₆f Complex', note: 'Oxidizes PQH₂ and releases H⁺ inside THYLAKOID LUMEN—driving ATP proton gradient!' },
  { name: 'Plastocyanin (PC) → PSI (P700)', note: 'Soluble lumen copper carrier transfers electron to oxidized P700⁺ reaction centre.' },
  { name: 'PSI Excitation (P700*) → Ferredoxin (Fd)', note: 'Second photon (~700 nm) elevates electron free energy above NADP⁺.' },
  { name: 'Ferredoxin–NADP⁺ Reductase (FNR)', note: 'Reduces stromal NADP⁺ + 2e⁻ + H⁺ → NADPH (requires 2 e⁻ per NADPH).' },
];

const CYCLIC_CARRIERS = [
  { name: 'PSI (P700)', note: 'Stroma-lamellae PSI starts with a ground-state electron.' },
  { name: 'P700* Photoexcitation', note: 'Light boosts electron up to primary acceptor without PSII.' },
  { name: 'Ferredoxin (Fd)', note: 'High-energy electron enters cyclic return pathway instead of FNR.' },
  { name: 'PQ / Cytochrome b₆f Proton Pump', note: 'Electron passes downhill via PQ/Cyt b₆f—pumping H⁺ into lumen to make ATP!' },
  { name: 'Plastocyanin (PC) → PSI', note: 'Electron returns directly to P700⁺ → ZERO net NADPH and ZERO O₂ evolved!' },
];

export const Module04ElectronTransport: React.FC = () => {
  const [mode, setMode] = useState<'linear' | 'cyclic'>('linear');
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  const list = mode === 'linear' ? LINEAR_CARRIERS : CYCLIC_CARRIERS;
  const safeIdx = Math.min(stepIdx, list.length - 1);
  const current = list[safeIdx];

  useEffect(() => {
    if (!playing) return;
    const t = window.setInterval(() => {
      setStepIdx((prev) => {
        if (prev + 1 >= list.length) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1700);
    return () => window.clearInterval(t);
  }, [playing, list.length]);

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Non-Cyclic Z-Scheme vs Cyclic Photophosphorylation Around PSI
        </h3>
        <p>
          Connecting PSII and PSI in series forms the famous <strong>Z-scheme</strong> (named for its characteristic zigzag silhouette when redox carriers are plotted by electron free energy). Electrons climb steeply twice upon photon absorption (PSII and PSI) and flow energetically downhill between them through <strong>Plastoquinone (PQ) → Cytochrome b₆f → Plastocyanin (PC)</strong>, finally reaching <strong>Ferredoxin (Fd)</strong> and stromal <strong>Ferredoxin–NADP⁺ Reductase (FNR)</strong>:
        </p>
        <div className="rounded-xl border border-white/10 bg-[#050814] p-3 text-center">
          <BlockMath math={String.raw`\mathrm{NADP^+} + 2e^- + \mathrm{H^+_{\text{stroma}}} \xrightarrow{\text{FNR}} \mathrm{NADPH}`} />
        </div>
        <p className="text-sm text-slate-300">
          When stromal NADP⁺ is scarce or the Calvin cycle demands extra ATP relative to NADPH (notice C₃ requires 3 ATP : 2 NADPH, whereas linear electron flow alone supplies less), plants run <strong>cyclic photophosphorylation</strong> in unstacked stroma lamellae: electrons from PSI–Fd loop back to PQ/Cyt b₆f and return via PC to P700⁺, augmenting proton-gradient ATP synthesis with <strong>no net NADPH and no O₂ evolution</strong>.
        </p>
      </section>

      {/* Flagship Lab 04: Photosynthetic Z-Scheme Simulator */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#13111F] to-[#080B18] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
              Flagship Interactive Laboratory • 04
            </span>
            <h4 className="text-base sm:text-lg font-bold text-white font-heading">
              Photosynthetic Z-Scheme &amp; Cyclic Flow Simulator
            </h4>
          </div>
          <div className="flex gap-2 text-xs font-mono">
            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                setMode('linear');
                setStepIdx(0);
              }}
              className={`px-3 py-1.5 rounded-xl cursor-pointer border ${
                mode === 'linear' ? 'bg-amber-500 text-black font-bold border-amber-300' : 'bg-white/5 text-slate-300 border-white/10'
              }`}
            >
              Mode A: Linear Z-Scheme
            </button>
            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                setMode('cyclic');
                setStepIdx(0);
              }}
              className={`px-3 py-1.5 rounded-xl cursor-pointer border ${
                mode === 'cyclic' ? 'bg-purple-500 text-white font-bold border-purple-300' : 'bg-white/5 text-slate-300 border-white/10'
              }`}
            >
              Mode B: Cyclic Around PSI
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex gap-1.5 text-xs font-mono">
            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                setStepIdx((i) => Math.max(0, i - 1));
              }}
              disabled={safeIdx === 0}
              className="p-1.5 rounded-lg bg-white/5 border border-white/10 disabled:opacity-30 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              className="px-3 py-1.5 rounded-lg bg-sky-500 text-black font-bold flex items-center gap-1 cursor-pointer"
            >
              {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{playing ? 'Pause' : 'Play'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                setStepIdx((i) => Math.min(list.length - 1, i + 1));
              }}
              disabled={safeIdx === list.length - 1}
              className="p-1.5 rounded-lg bg-white/5 border border-white/10 disabled:opacity-30 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                setStepIdx(0);
              }}
              className="p-1.5 rounded-lg bg-white/5 border border-white/10 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
          <span className="text-xs font-mono text-slate-400">
            Stage {safeIdx + 1} / {list.length}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-center rounded-xl border border-white/10 bg-[#060916]/85 p-4">
          <ZSchemeSvg mode={mode} stepIdx={safeIdx} />
          <div className="space-y-3 text-xs">
            <div className="text-amber-300 font-bold text-sm">{current.name}</div>
            <p className="text-slate-200">{current.note}</p>
            <div className="grid grid-cols-3 gap-2 font-mono text-center pt-1">
              <div className="rounded-lg bg-black/40 p-2 border border-white/10">
                <div className="text-slate-400">O₂ Evolution</div>
                <strong className={mode === 'linear' ? 'text-emerald-300' : 'text-rose-300'}>
                  {mode === 'linear' ? 'Yes (at PSII)' : 'None directly'}
                </strong>
              </div>
              <div className="rounded-lg bg-black/40 p-2 border border-white/10">
                <div className="text-slate-400">NADPH Made</div>
                <strong className={mode === 'linear' ? 'text-sky-300' : 'text-rose-300'}>
                  {mode === 'linear' ? 'Yes (2 NADPH/4e⁻)' : 'None directly'}
                </strong>
              </div>
              <div className="rounded-lg bg-black/40 p-2 border border-white/10">
                <div className="text-slate-400">Proton / ATP</div>
                <strong className="text-amber-300">Yes (via Cyt b₆f)</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      <BiologicalComparisonTable
        title="Non-Cyclic (Linear) vs Cyclic Photophosphorylation"
        headers={['Characteristic', 'Linear Flow (Non-Cyclic)', 'Cyclic Flow']}
        rows={[
          ['Photosystems Participating', 'Both PSII (P680) and PSI (P700)', 'Only PSI (P700)'],
          ['Primary Electron Source', 'Water oxidation (2H₂O → O₂ + 4H⁺ + 4e⁻)', 'Recirculated electrons from excited PSI'],
          ['Net NADPH Synthesized', 'Yes (2 NADPH per 4e⁻ transferred)', 'No'],
          ['ATP Synthesized (via H⁺ Gradient)', 'Yes', 'Yes'],
          ['Molecular O₂ Released', 'Yes (from H₂O at PSII)', 'No'],
        ]}
      />

      <ConceptualTrapCard title="Z-Scheme Vertical Axis Is Redox Free Energy, Not Wavelength">
        <strong>Common Trap:</strong> Reading the vertical axis of the Z-scheme as wavelength, or forgetting that electron flow and lumen H⁺ translocation are distinct physical streams.
        <br />
        <strong>Correction:</strong> The Z-scheme vertical axis tracks electron free energy / negative redox potential. Cyclic flow omits PSII and FNR, producing ATP without NADPH or O₂.
      </ConceptualTrapCard>
    </div>
  );
};
