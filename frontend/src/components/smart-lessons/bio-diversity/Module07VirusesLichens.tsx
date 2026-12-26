import React, { useState } from 'react';
import {
  BiologicalComparisonTable,
  BiologicalProcessStepper,
  ConceptualTrapCard,
  InteractiveAnatomyDiagram,
  ProcessStage,
} from './bioComponents';
import { BACTERIOPHAGE_HOTSPOTS, VirusAndLichenSvg } from './diagrams/MicrobiologyDiagrams';

const PHAGE_REPLICATION_STAGES: ProcessStage[] = [
  {
    id: 'v1',
    stageName: 'Attachment (Adsorption)',
    structure: 'Phage Tail Fibres + Host Receptor',
    cellularProcess: 'Specific receptor lock-on',
    ploidy: 'Acellular / Host',
    explanation: 'T4 phage tail fibres bind specifically to bacterial surface receptors.',
  },
  {
    id: 'v2',
    stageName: 'Penetration (Genome Entry)',
    structure: 'Contractile Tail Sheath + Empty Capsid',
    cellularProcess: 'dsDNA injected into host cytoplasm',
    ploidy: 'Acellular / Host',
    explanation: 'The protein coat stays outside while viral dsDNA enters the host cell (note: animal viruses often enter via endocytosis differently).',
  },
  {
    id: 'v3',
    stageName: 'Biosynthesis (Hijack)',
    structure: 'Host 70S Ribosomes + Polymerases',
    cellularProcess: 'Replication of viral DNA & capsomere synthesis',
    ploidy: 'Acellular / Host',
    explanation: 'Lytic cycle takes over host transcription/translation immediately; lysogenic temperate phages may instead integrate silently as prophage first.',
  },
  {
    id: 'v4',
    stageName: 'Maturation & Lytic Release',
    structure: 'Self-Assembled Virions + Lysozyme',
    cellularProcess: 'Self-assembly & bacterial cell lysis',
    ploidy: 'Acellular / Host',
    explanation: 'Dozens of newly assembled virions rupture the host bacterium to infect neighbouring cells.',
  },
];

export const Module07VirusesLichens: React.FC = () => {
  const [viewerTab, setViewerTab] = useState<'phage' | 'tmv' | 'viroid' | 'lichen'>('phage');

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section id="bio-mod07-sec-01" className="space-y-3 scroll-mt-24">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Viruses, Viroids, Prions (Enrichment) &amp; Symbiotic Lichens
        </h3>
        <p>
          Whittaker’s five kingdoms omit acellular infective agents and dual symbiotic associations:
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-300">
          <li>
            <strong>Viruses (Obligate Intracellular Parasites):</strong> Inert crystalline outside a cell; inside a host they replicate using host machinery. Named “venom/poisonous fluid” by Pasteur/Ivanowsky (<em>TMV</em> crystallised by W. M. Stanley, 1935). Carry EITHER <strong>RNA or DNA</strong> (never both in one virus): plant viruses commonly carry ssRNA (TMV), whereas bacteriophages usually carry dsDNA inside a protein <strong>capsid</strong> made of capsomeres (some animal viruses add an outer lipid envelope).
          </li>
          <li>
            <strong>Viroids (T. O. Diener, 1971):</strong> Smaller than viruses—<strong>free infectious low-molecular-weight RNA</strong> lacking ANY protein capsid! Causes <strong>Potato Spindle Tuber Disease (PSTVd)</strong>.
          </li>
          <li>
            <strong>Prions (Optional Enrichment):</strong> Abnormally folded infectious <strong>proteins</strong> devoid of nucleic acid (causing neurological spongiform encephalopathies like BSE / mad-cow disease and CJD).
          </li>
          <li>
            <strong>Lichens (Not a Single Organism):</strong> Mutually beneficial symbiosis between a fungal partner (<strong>mycobiont</strong>, absorbs water/minerals and provides shelter) and an algal/cyanobacterial partner (<strong>photobiont</strong>, fixes carbohydrates). Many lichen species are sensitive to atmospheric pollution, particularly <span className="font-mono text-amber-300">SO₂</span>, though tolerance varies among species—making lichens valuable ecological <strong>pollution bioindicators</strong>.
          </li>
        </ul>
      </section>

      <BiologicalComparisonTable
        title="Comparison: Virus vs Viroid vs Cellular Organism vs Lichen"
        headers={['Property', 'Virus', 'Viroid', 'Prokaryote (Cell)', 'Lichen (Symbiosis)']}
        rows={[
          ['Cellular Structure', 'Acellular nucleoprotein', 'Acellular naked RNA only', 'True prokaryotic cell', 'Composite association (fungus + alga/cyanobacterium)'],
          ['Genetic Material', 'DNA OR RNA (never both)', 'Low-MW free RNA only', 'DNA + RNA simultaneously', 'Both partners carry full eukaryotic/prokaryotic DNA + RNA'],
          ['Protein Coat (Capsid)', 'Present (capsomeres)', 'ABSENT', 'Cell envelope + cytoplasm', 'Cellular cell walls in both partners'],
          ['Host Machinery Needed?', 'Yes (100% obligate)', 'Yes (host RNA polymerase)', 'No (most free-living)', 'Autotrophic symbiosis (mycobiont + photobiont)'],
          ['Classic Example', 'TMV, T4 Phage, HIV', 'Potato spindle tuber viroid', 'Nostoc, E. coli', 'Cladonia, Usnea (SO₂ sensitive bioindicators)'],
        ]}
        enablePairCompare
      />

      {/* Interactive Lab 07 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#13111F] to-[#080B18] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
              Interactive Laboratory • 07
            </span>
            <h4 className="text-base sm:text-lg font-bold text-white font-heading">
              Virus, Viroid and Lichen Comparison Studio
            </h4>
          </div>

          <div className="flex flex-wrap gap-1.5 text-xs font-mono">
            {(
              [
                ['phage', 'T4 Bacteriophage'],
                ['tmv', 'TMV Helical'],
                ['viroid', 'Viroid Free RNA'],
                ['lichen', 'Lichen Cross-Section'],
              ] as const
            ).map(([k, lbl]) => (
              <button
                key={k}
                type="button"
                onClick={() => setViewerTab(k)}
                className={`px-2.5 py-1 rounded-lg cursor-pointer border ${
                  viewerTab === k
                    ? 'bg-amber-500 text-black font-bold border-amber-300'
                    : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>
        </div>

        {viewerTab === 'phage' ? (
          <InteractiveAnatomyDiagram
            title="Bacteriophage Anatomy (T-Even Type)"
            hotspots={BACTERIOPHAGE_HOTSPOTS}
            renderSvg={(sel, _show, onSel) => (
              <VirusAndLichenSvg view="phage" selectedId={sel} onSelect={onSel} />
            )}
          />
        ) : (
          <div className="rounded-xl border border-white/10 bg-[#050814] overflow-hidden">
            <VirusAndLichenSvg view={viewerTab} selectedId="" onSelect={() => {}} />
          </div>
        )}
      </section>

      <BiologicalProcessStepper
        title="Bacteriophage Lytic Replication Sequence (Illustrative Pathway)"
        stages={PHAGE_REPLICATION_STAGES}
      />

      <ConceptualTrapCard>
        <strong>Four High-Yield Traps:</strong> (1) Viruses carry <em>either</em> DNA <em>or</em> RNA—never both; (2) Not all viruses carry lipid envelopes (TMV &amp; phages are naked capsids); (3) <strong>Viroids lack protein coats completely</strong>; (4) Lichens are NOT an independent kingdom—they represent mutualism between fungal mycobiont and algal/cyanobacterial photobiont (pollution sensitivity varies among lichen species!).
      </ConceptualTrapCard>
    </div>
  );
};
