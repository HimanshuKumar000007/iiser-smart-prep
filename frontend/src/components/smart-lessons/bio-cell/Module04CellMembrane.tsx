import React, { useState } from 'react';
import {
  BiologicalComparisonTable,
  ConceptualTrapCard,
} from './bioComponents';

type LabMode = 'mosaic' | 'transport' | 'osmosis' | 'vesicular';

export const Module04CellMembrane: React.FC = () => {
  const [labMode, setLabMode] = useState<LabMode>('osmosis');
  const [cellKind, setCellKind] = useState<'plant' | 'animal'>('plant');
  const [tonicity, setTonicity] = useState<'hypotonic' | 'isotonic' | 'hypertonic'>('hypertonic');
  const [gradDir, setGradDir] = useState<'down' | 'against'>('against');

  const osmosisText: Record<'plant' | 'animal', Record<typeof tonicity, string>> = {
    plant: {
      hypotonic: 'TURGID: Net water enters central vacuole; protoplast swells tightly against rigid cellulose wall (wall pressure prevents bursting!).',
      isotonic: 'FLACCID: Equal bidirectional water flow across membrane; zero net water entry, minimal turgor pressure.',
      hypertonic: 'PLASMOLYSED: Water exits vacuole & cytoplasm; plasma membrane shrinks inward pulling cleanly away from the rigid cell wall!',
    },
    animal: {
      hypotonic: 'SWELLING / LYSIS: Lacking any cell wall, animal RBCs swell rapidly and may burst (haemolysis) in strongly hypotonic solutions.',
      isotonic: 'EQUILIBRIUM VOLUME: Microscopic bidirectional H₂O movement continues equally; normal biconcave shape preserved.',
      hypertonic: 'CRENATION (SHRINKING): Net water leaves cytoplasm → animal cell shrivels.',
    },
  };

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Singer–Nicolson Fluid Mosaic Bilayer &amp; Transport Mechanisms
        </h3>
        <p>
          Proposed by <strong>Singer and Nicolson (1972)</strong>, the plasma membrane is a quasifluid <strong>amphipathic phospholipid bilayer</strong> (polar hydrophilic phosphate heads facing outside/cytosol; nonpolar hydrophobic fatty-acyl tails sequestered inside, stabilised by cholesterol in animal membranes) hosting peripheral and transmembrane <strong>integral proteins</strong> plus surface glycoproteins/glycolipids. Membrane fluidity enables lateral diffusion, endocytosis, secretion, and growth.
        </p>
        <p className="text-sm text-slate-300">
          <strong>Cell Wall Architecture:</strong> Plants build a primary cellulose microfibril wall (capable of growth, cemented to neighbours by a calcium-pectate <strong>middle lamella</strong> and traversed by cytoplasmic <strong>plasmodesmata</strong>) plus thick secondary walls inward as mature support cells differentiate.
        </p>
      </section>

      {/* Flagship Lab 04 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#13111F] to-[#080B18] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
              Flagship Interactive Laboratory • 04
            </span>
            <h4 className="text-base sm:text-lg font-bold text-white font-heading">
              Membrane Transport &amp; Osmosis Simulator
            </h4>
          </div>
          <div className="flex flex-wrap gap-1.5 text-xs font-mono">
            {(
              [
                ['mosaic', 'A: Fluid Mosaic'],
                ['transport', 'B: Transport Gradient'],
                ['osmosis', 'C: Osmosis / Plasmolysis'],
                ['vesicular', 'D: Endo / Exocytosis'],
              ] as const
            ).map(([k, lbl]) => (
              <button
                key={k}
                type="button"
                onClick={() => setLabMode(k)}
                className={`px-2.5 py-1 rounded-lg cursor-pointer border ${
                  labMode === k ? 'bg-amber-500 text-black font-bold border-amber-300' : 'bg-white/5 text-slate-300 border-white/10'
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#060916]/85 p-4 space-y-3 text-xs sm:text-sm">
          {labMode === 'mosaic' && (
            <div className="space-y-2">
              <div className="font-bold text-cyan-300">Fluid Mosaic Bilayer: Amphipathic Lipid + Embedded Proteins</div>
              <p className="text-slate-300">
                Phospholipids orient hydrophilic phosphate heads outward toward aqueous media and hydrophobic tails inward away from water. Integral transmembrane proteins span both leaflets (forming channels/pumps), whereas cytoskeletal anchors may restrict the mobility of specific membrane proteins.
              </p>
            </div>
          )}

          {labMode === 'transport' && (
            <div className="space-y-3">
              <div className="flex gap-2 font-mono text-xs">
                <button type="button" onClick={() => setGradDir('down')} className={`px-3 py-1 rounded-lg cursor-pointer border ${gradDir === 'down' ? 'bg-emerald-500 text-black font-bold border-emerald-300' : 'bg-white/5 text-slate-300 border-white/10'}`}>
                  Down Gradient (Passive)
                </button>
                <button type="button" onClick={() => setGradDir('against')} className={`px-3 py-1 rounded-lg cursor-pointer border ${gradDir === 'against' ? 'bg-rose-500 text-white font-bold border-rose-300' : 'bg-white/5 text-slate-300 border-white/10'}`}>
                  Against Gradient (Active ATP)
                </button>
              </div>
              {gradDir === 'down' ? (
                <p className="text-emerald-200">
                  <strong>Simple &amp; Facilitated Diffusion (0 ATP required!):</strong> Net flux moves down the concentration/electrochemical gradient through lipid bilayer (small nonpolar gases) or integral channel/carrier proteins (polar ions/glucose). At dynamic equilibrium, bidirectional crossing persists with net change = 0.
                </p>
              ) : (
                <p className="text-rose-200">
                  <strong>Active Transport (e.g. Na⁺/K⁺ Pump):</strong> Moves solutes UPhill against their electrochemical gradient using energy! One ATP hydrolysed by Na⁺/K⁺-ATPase pumps <strong>3 Na⁺ outward</strong> and <strong>2 K⁺ inward</strong> per cycle.
                </p>
              )}
            </div>
          )}

          {labMode === 'osmosis' && (
            <div className="space-y-3">
              <div className="flex flex-wrap gap-2 text-xs font-mono">
                <div className="flex gap-1">
                  {(['plant', 'animal'] as const).map((c) => (
                    <button key={c} type="button" onClick={() => setCellKind(c)} className={`px-2.5 py-1 rounded-lg capitalize cursor-pointer border ${cellKind === c ? 'bg-emerald-500 text-black font-bold border-emerald-300' : 'bg-white/5 text-slate-300 border-white/10'}`}>
                      {c} Cell
                    </button>
                  ))}
                </div>
                <div className="flex gap-1">
                  {(['hypotonic', 'isotonic', 'hypertonic'] as const).map((t) => (
                    <button key={t} type="button" onClick={() => setTonicity(t)} className={`px-2.5 py-1 rounded-lg capitalize cursor-pointer border ${tonicity === t ? 'bg-cyan-500 text-black font-bold border-cyan-300' : 'bg-white/5 text-slate-300 border-white/10'}`}>
                      {t}
                    </button>
                  ))}
                </div>
              </div>
              <div className="p-3 rounded-lg bg-white/[0.04] border border-white/10 text-amber-200">
                <strong>Qualitative State:</strong> {osmosisText[cellKind][tonicity]}
              </div>
            </div>
          )}

          {labMode === 'vesicular' && (
            <p className="text-slate-200">
              <strong>Bulk Vesicular Transport:</strong> <strong>Endocytosis</strong> infolds plasma membrane around extracellular solids (<em>phagocytosis</em>) or droplets/receptor-bound ligands (<em>pinocytosis</em> / receptor-mediated). <strong>Exocytosis</strong> fuses secretory vesicles from the Golgi trans face with the plasma membrane to release enzymes, hormones, or cell-wall precursors outward.
            </p>
          )}
        </div>
      </section>

      <BiologicalComparisonTable
        title="Passive vs Active Transport & Plant vs Fungal vs Bacterial Cell Walls"
        headers={['Comparison Axis', 'Category A', 'Category B', 'Category C']}
        rows={[
          ['Transport Type', 'Simple Diffusion (no carrier, down gradient, no ATP)', 'Facilitated Diffusion (carrier/channel, saturable, NO ATP!)', 'Active Transport (carrier pump, uphill against gradient, requires ATP)'],
          ['Cell Wall Material', 'Plantae: Cellulose + Hemicellulose + Pectin', 'Fungi: Chitin + Glucans', 'Bacteria: Peptidoglycan (absent in Mycoplasma)'],
        ]}
      />

      <ConceptualTrapCard>
        <strong>Three Membrane Traps:</strong> (1) Facilitated diffusion uses integral carrier/channel proteins yet still requires <strong>ZERO direct ATP</strong>; (2) Tonicity depends strictly on <em>effectively non-penetrating solutes</em>, not permeable ones; (3) At osmotic equilibrium, individual water molecules continue moving in both directions equally (net flux = 0)!
      </ConceptualTrapCard>
    </div>
  );
};
