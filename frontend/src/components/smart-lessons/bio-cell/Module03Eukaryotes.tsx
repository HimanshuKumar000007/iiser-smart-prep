import React, { useState } from 'react';
import {
  BiologicalComparisonTable,
  ConceptualTrapCard,
  InteractiveAnatomyDiagram,
} from './bioComponents';
import {
  CELL_EXPLORER_HOTSPOTS,
  EukaryoticCellSvg,
} from './diagrams/CellStructureDiagrams';

export const Module03Eukaryotes: React.FC = () => {
  const [cellMode, setCellMode] = useState<'animal' | 'plant'>('plant');

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Eukaryotic Compartmentalization &amp; Organelle Classification by Membranes
        </h3>
        <p>
          Eukaryotic cells possess an extensive internal division of labour via membrane-bound organelles enclosed in an intact nuclear envelope, linear histone-packaged chromosomes, cytoskeletal filaments, and 80S cytoplasmic ribosomes. Distinct compartments let acidic lysosomal hydrolysis, photosynthetic carbon fixation, and oxidative ATP synthesis proceed concurrently without interfering chemically.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="rounded-xl border border-amber-500/25 bg-amber-500/10 p-3">
            <div className="font-bold text-amber-300 font-mono">Double-Membrane Bound</div>
            <p className="text-slate-200 mt-1">Nucleus, Mitochondria, and Plastids (Chloroplasts, Chromoplasts, Leucoplasts).</p>
          </div>
          <div className="rounded-xl border border-cyan-500/25 bg-cyan-500/10 p-3">
            <div className="font-bold text-cyan-300 font-mono">Single-Membrane Bound</div>
            <p className="text-slate-200 mt-1">Endoplasmic Reticulum, Golgi apparatus, Lysosomes, Vacuoles (Tonoplast), Peroxisomes.</p>
          </div>
          <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-3">
            <div className="font-bold text-emerald-300 font-mono">Non-Membranous Structures</div>
            <p className="text-slate-200 mt-1">Ribosomes (70S/80S), Cytoskeleton, Centrioles/Centrosome, and Nucleolus (inside nucleus).</p>
          </div>
        </div>
      </section>

      {/* Flagship Interactive Lab 03 */}
      <section className="rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-[#0D152C] to-[#080C1C] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-300">
              Flagship Interactive Laboratory • 03
            </span>
            <h4 className="text-base sm:text-lg font-bold text-white font-heading">
              Premium Interactive Eukaryotic Cell Explorer (Plant vs Animal)
            </h4>
          </div>
          <div className="flex gap-1.5 text-xs font-mono">
            <button
              type="button"
              onClick={() => setCellMode('plant')}
              className={`px-3 py-1 rounded-lg cursor-pointer border ${
                cellMode === 'plant' ? 'bg-emerald-500 text-black font-bold border-emerald-300' : 'bg-white/5 text-slate-300 border-white/10'
              }`}
            >
              Plant Cell Mode
            </button>
            <button
              type="button"
              onClick={() => setCellMode('animal')}
              className={`px-3 py-1 rounded-lg cursor-pointer border ${
                cellMode === 'animal' ? 'bg-cyan-500 text-black font-bold border-cyan-300' : 'bg-white/5 text-slate-300 border-white/10'
              }`}
            >
              Animal Cell Mode
            </button>
          </div>
        </div>

        <InteractiveAnatomyDiagram
          title={`Generalized Eukaryotic ${cellMode === 'plant' ? 'Plant' : 'Animal'} Cell — Tap Any Organelle`}
          hotspots={CELL_EXPLORER_HOTSPOTS[cellMode]}
          renderSvg={(sel, _show, onSel) => (
            <EukaryoticCellSvg mode={cellMode} selectedId={sel} onSelect={onSel} />
          )}
        />
      </section>

      <BiologicalComparisonTable
        title="Plant Cell vs Animal Cell & Prokaryote vs Eukaryote"
        headers={['Characteristic', 'Typical Plant Cell', 'Typical Animal Cell', 'Prokaryotic Cell']}
        rows={[
          ['Cell Wall', 'Cellulosic (+ pectin/lignin)', 'Absent', 'Non-cellulosic peptidoglycan (absent in Mycoplasma)'],
          ['Nuclear Envelope & Nucleolus', 'Present', 'Present', 'Absent (unbound nucleoid DNA)'],
          ['Ribosomes', '80S cytoplasm + 70S plastids/mitochondria', '80S cytoplasm + organellar mitoribosomes', '70S throughout cytoplasm'],
          ['Plastids & Central Vacuole', 'Present in appropriate cell types (chloroplasts not in roots!)', 'Absent', 'Absent'],
          ['Centriole-Containing Centrosome', 'Generally absent in higher plant somatic cells', 'Common', 'Absent'],
        ]}
        enablePairCompare
      />

      <ConceptualTrapCard>
        <strong>Check Two Common Misconceptions:</strong> (1) Plant cells possess <strong>mitochondria</strong> alongside chloroplasts; (2) Not every plant cell contains chloroplasts (e.g., subterranean onion root cells contain colourless leucoplasts rather than chloroplasts); (3) The <strong>nucleolus</strong> inside the nucleus is non-membranous!
      </ConceptualTrapCard>
    </div>
  );
};
