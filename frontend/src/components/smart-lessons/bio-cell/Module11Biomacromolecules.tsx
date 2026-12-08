import React, { useState } from 'react';
import {
  BiologicalComparisonTable,
  ConceptualTrapCard,
} from './bioComponents';

type BondType = 'peptide' | 'glycosidic' | 'phosphodiester' | 'ester' | 'cis_fatty' | 'phospholipid';

const BOND_LAB: Record<
  BondType,
  {
    title: string;
    polymers: string;
    mechanism: string;
    geometry: string;
  }
> = {
  peptide: {
    title: 'Peptide Bond (–CO–NH–)',
    polymers: 'Proteins / Polypeptides',
    mechanism: 'Formed conceptually via dehydration between –COOH of amino acid 1 and –NH₂ of amino acid 2 (in vivo driven by activated aminoacyl-tRNA).',
    geometry: 'Partial double-bond character makes the C–N bond planar & rigid; trans geometry minimizes steric clash.',
  },
  glycosidic: {
    title: 'Glycosidic Bond (–C–O–C–)',
    polymers: 'Disaccharides & Polysaccharides',
    mechanism: 'Dehydration linking anomeric carbon (C-1) of one monosaccharide with a hydroxyl oxygen of the next (e.g., α(1→4), β(1→4)).',
    geometry: 'Anomer configuration (α axial vs β equatorial) flips chain shape from helical coil to straight fibre!',
  },
  phosphodiester: {
    title: 'Phosphodiester Bond (3′→5′)',
    polymers: 'Nucleic Acids (DNA & RNA)',
    mechanism: 'Links 3′-OH of one pentose sugar via a phosphate ester bridge to 5′-OH of the next nucleotide (powered in cells by dNTP/NTP pyrophosphate cleavage).',
    geometry: 'Creates negative charge along the sugar–phosphate backbone and fixed 5′ → 3′ strand polarity.',
  },
  ester: {
    title: 'Ester Bond (in Triacylglycerol)',
    polymers: 'Fats & Oils (Triglycerides — NOT Polymers!)',
    mechanism: 'Esterification of 1 glycerol (3 –OH groups) with 3 fatty acids (releasing 3 H₂O molecules).',
    geometry: 'Neutral hydrophobic storage droplets; anhydrous compact energy storage (>2× kcal/g vs carbs).',
  },
  cis_fatty: {
    title: 'Saturated vs cis-Unsaturated Fatty Acids',
    polymers: 'Membrane & Storage Acyl Chains',
    mechanism: 'Saturated chains (e.g., palmitic C16:0, stearic C18:0) lack C=C bonds and pack tightly (solid butter/fats).',
    geometry: 'cis-double bonds (oleic acid, linoleic acid) introduce ~30° kinks that prevent tight van der Waals packing → liquid oils & fluid membranes!',
  },
  phospholipid: {
    title: 'Amphipathic Phospholipids & Cholesterol',
    polymers: 'Membrane Bilayer Architecture',
    mechanism: 'Lecithin (phosphatidylcholine) replaces one fatty acid with a polar phosphate + choline head; cholesterol inserts fused steroid rings.',
    geometry: 'Hydrophilic head faces aqueous water while two hydrophobic tails face inward → spontaneous bilayers.',
  },
};

export const Module11Biomacromolecules: React.FC = () => {
  const [selected, setSelected] = useState<BondType>('peptide');
  const [isHydrolysis, setIsHydrolysis] = useState(false);
  const current = BOND_LAB[selected];

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Polymeric Assembly vs Hydrolysis &amp; Lipid Chemical Architecture
        </h3>
        <p>
          Three of the four acid-insoluble cellular fractions—<strong>proteins, polysaccharides, and nucleic acids</strong>—are true macromolecular polymers built from repeating monomers. At the conceptual stoichiometry level, linking monomers removes one water molecule (<strong>dehydration / condensation</strong>), while breaking bonds consumes water (<strong>hydrolysis</strong>). Critically, living cells drive endergonic polymer synthesis using activated precursors (aminoacyl-tRNAs, UDP-glucose, NTPs/dNTPs) rather than bare equilibrium dehydration.
        </p>
        <p>
          <strong>Lipids</strong> are chemically heterogeneous hydrophobic molecules (generally water-insoluble) rather than repeating polymers: simple <strong>fatty acids</strong> (1–19 C chains with terminal –COOH; saturated like <strong>palmitic 16C</strong> vs <strong>cis</strong>-unsaturated like <strong>arachidonic 20C</strong>), <strong>triacylglycerols</strong> (glycerol + 3 fatty acids via ester bonds), amphipathic <strong>phospholipids</strong> (e.g., <strong>lecithin</strong> in membranes), and 4-ringed <strong>steroids</strong> (e.g., <strong>cholesterol</strong>).
        </p>
      </section>

      {/* Interactive Lab 11 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#13111F] to-[#080B18] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
              Interactive Laboratory • 11
            </span>
            <h4 className="text-base sm:text-lg font-bold text-white font-heading">
              Biomolecule Linkage &amp; Lipid Packing Studio
            </h4>
          </div>
          <button
            type="button"
            onClick={() => setIsHydrolysis((v) => !v)}
            className="px-3 py-1.5 rounded-xl bg-white/10 border border-white/15 text-xs font-mono text-emerald-300 cursor-pointer hover:bg-white/15"
          >
            Reaction: {isHydrolysis ? 'Hydrolysis (+ H₂O)' : 'Condensation (− H₂O)'}
          </button>
        </div>

        <div className="flex flex-wrap gap-2 text-xs font-mono">
          {([
            ['peptide', 'Peptide Bond'],
            ['glycosidic', 'Glycosidic Bond'],
            ['phosphodiester', 'Phosphodiester Bond'],
            ['ester', 'Ester (TAG)'],
            ['cis_fatty', 'cis-Double Bond Kink'],
            ['phospholipid', 'Phospholipid + Cholesterol'],
          ] as const).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setSelected(id)}
              className={`px-3 py-1.5 rounded-xl cursor-pointer border ${
                selected === id ? 'bg-amber-500 text-black font-bold border-amber-300' : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="rounded-xl border border-white/10 bg-[#060916]/85 p-4 space-y-2 text-xs sm:text-sm">
          <div className="text-amber-300 font-bold">{current.title}</div>
          <div><strong className="text-slate-200">Found In:</strong> {current.polymers}</div>
          <div><strong className="text-slate-200">Bond Chemistry:</strong> {current.mechanism}</div>
          <div><strong className="text-sky-300">Structural Consequence:</strong> {current.geometry}</div>
          <div className="rounded-lg bg-black/35 p-2.5 font-mono text-emerald-300">
            {isHydrolysis
              ? 'Polymer + H₂O → Cleaved Monomers / Fatty Acids + Glycerol (Catabolic Digestion)'
              : 'Monomer A–OH + H–Monomer B → Polymer Bond + H₂O (Conceptual Stoichiometry; ATP-activated in vivo)'}
          </div>
        </div>
      </section>

      <BiologicalComparisonTable
        title="Biomacromolecules vs Biological Lipids"
        headers={['Class', 'Building Blocks', 'Covalent Linkage', 'True Polymer?']}
        rows={[
          ['Proteins', '20 standard L-α-amino acids', 'Peptide bond (–CO–NH–)', 'Yes (Heteropolymer)'],
          ['Polysaccharides', 'Monosaccharides (glucose, NAG, fructose)', 'Glycosidic bond (α or β)', 'Yes (Homo- or Heteropolymer)'],
          ['Nucleic Acids (DNA/RNA)', 'Nucleotides (base + pentose + phosphate)', '3′→5′ phosphodiester bond', 'Yes (Heteropolymer)'],
          ['Triglycerides / Phospholipids', 'Glycerol + Fatty acids (+ Phosphate/Choline)', 'Ester / Phosphoester bonds', 'NO — small amphipathic/hydrophobic molecules (<800 Da)'],
        ]}
      />

      <ConceptualTrapCard title="cis-Unsaturation Boosts Fluidity; Triglycerides Are NOT Polymers">
        <strong>Common Trap:</strong> Students think unsaturated fatty acids pack tighter or treat triglycerides as repeating polymers.
        <br />
        <strong>Correction:</strong> cis-double bonds kink the hydrocarbon tail so molecules cannot pack closely—raising membrane fluidity and keeping vegetable oils liquid at room temperature. Triglycerides are discrete 3-acyl esters, not repeating polymers.
      </ConceptualTrapCard>
    </div>
  );
};
