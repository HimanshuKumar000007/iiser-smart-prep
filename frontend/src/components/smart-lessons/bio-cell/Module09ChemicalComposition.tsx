import React, { useState } from 'react';
import {
  BiologicalComparisonTable,
  ConceptualTrapCard,
} from './bioComponents';

type FractionMode = 'soluble' | 'insoluble' | 'lipid_anomaly' | 'ash';

const FRACTION_INFO: Record<
  FractionMode,
  {
    title: string;
    mwRange: string;
    contents: string;
    whyHere: string;
  }
> = {
  soluble: {
    title: 'Acid-Soluble Pool (Filtrate)',
    mwRange: '18 Da – ~800 Da (micro-molecules)',
    contents: 'Monosaccharides, free amino acids, nucleotides/nucleosides, water, dissolved cytoplasmic inorganic ions (Na⁺, K⁺, Ca²⁺, Cl⁻, SO₄²⁻, PO₄³⁻)',
    whyHere: 'Low molecular weight metabolites dissolve directly in cold trichloroacetic acid (Cl₃CCOOH) and pass freely through cheesecloth/cotton.',
  },
  insoluble: {
    title: 'Acid-Insoluble Pool (Retentate)',
    mwRange: '≥ ~10,000 Da (true polymers) + membrane lipid vesicles',
    contents: 'Proteins, Polysaccharides, Nucleic Acids (DNA & RNA), and Membrane Lipids',
    whyHere: 'True polymers precipitate due to macromolecular size (>10 kDa), whereas lipids stay here due to hydrophobic vesicle formation.',
  },
  lipid_anomaly: {
    title: 'Lipid Partitioning Exception (~800 Da)',
    mwRange: 'Lipids have MW < 800 Da, yet appear in RETENTATE!',
    contents: 'Phospholipids, triacylglycerols, glycolipids, cholesterol from plasma & organelle membranes',
    whyHere: 'Grinding tears biological membranes into water-insoluble hydrophobic vesicles that cannot dissolve in aqueous Cl₃CCOOH!',
  },
  ash: {
    title: 'Inorganic Elemental Ash Analysis',
    mwRange: 'Oxides, sulfates & inorganic salts remaining after complete combustion',
    contents: 'Ca, Mg, Na, K, Fe, PO₄³⁻, SO₄²⁻ (dry tissue burnt → C, H, N, O escape as CO₂ & H₂O vapour)',
    whyHere: 'Demonstrates that living organisms contain the SAME elements as Earth’s crust—just enriched dramatically in C, H, N, O!',
  },
};

export const Module09ChemicalComposition: React.FC = () => {
  const [selected, setSelected] = useState<FractionMode>('soluble');
  const [groupIdx, setGroupIdx] = useState(0);

  const FUNCTIONAL_GROUPS = [
    { name: 'Hydroxyl (–OH)', role: 'Polar H-bonding; abundant in sugars, serine/tyrosine, glycerol' },
    { name: 'Carbonyl (–C=O)', role: 'Aldehyde (glucose) or ketone (fructose) reducing centres' },
    { name: 'Carboxyl (–COOH / –COO⁻)', role: 'Acidic donor in amino acids & fatty acids; forms peptide/ester bonds' },
    { name: 'Amino (–NH₂ / –NH₃⁺)', role: 'Basic group in amino acids & nitrogenous bases; accepts H⁺ at low pH' },
    { name: 'Phosphate (–PO₄²⁻)', role: 'Acidic backbone of nucleotides, ATP high-energy phosphoanhydrides, phospholipids' },
    { name: 'Sulfhydryl (–SH)', role: 'Cysteine thiol that oxidizes to covalent disulfide bridges (–S–S–)' },
    { name: 'Methyl (–CH₃)', role: 'Nonpolar hydrophobic tag; epigenetic cytosine methylation on DNA' },
  ];

  const frac = FRACTION_INFO[selected];

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. Elemental Abundance &amp; Trichloroacetic Acid Fractionation
        </h3>
        <p>
          Both Earth’s crust and living tissue contain the exact same chemical elements—what differs radically is their relative abundance. Living matter selectively enriches <strong>carbon (C), hydrogen (H), nitrogen (N), and oxygen (O)</strong> (with C+H+O+N forming ~96% of living dry/wet mass relationships, water making up 70–90% of cellular mass, and oxygen dominating Earth’s crust at ~46.6% and human tissue at ~65%).
        </p>
        <p>
          To isolate cellular biomolecules, living tissue is ground in cold <strong>trichloroacetic acid (Cl₃CCOOH)</strong> using a mortar and pestle to form a thick slurry, then strained through cheesecloth into two distinct fractions:
        </p>
        <ul className="list-disc pl-5 space-y-1 text-slate-300">
          <li><strong>Acid-soluble pool (filtrate):</strong> Molecules with MW roughly <strong>18–800 Da</strong> (roughly cytoplasmic composition).</li>
          <li><strong>Acid-insoluble pool (retentate):</strong> Four biomolecular classes: <strong>proteins, nucleic acids, polysaccharides, and lipids</strong>.</li>
        </ul>
      </section>

      {/* Interactive Lab 09 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#13111F] to-[#080B18] p-5 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory • 09
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white font-heading">
            Biological Chemical Composition &amp; TCA Fractionation Explorer
          </h4>
        </div>

        <div className="flex flex-wrap gap-2 text-xs font-mono">
          {([
            ['soluble', 'Acid-Soluble Filtrate'],
            ['insoluble', 'Acid-Insoluble Retentate'],
            ['lipid_anomaly', 'Why Lipids Are Here!'],
            ['ash', 'Ash Combustion Test'],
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
          <div className="text-amber-300 font-bold">{frac.title}</div>
          <div><strong className="text-slate-200">Size / Scale:</strong> {frac.mwRange}</div>
          <div><strong className="text-slate-200">Detected Constituents:</strong> {frac.contents}</div>
          <div><strong className="text-emerald-300">Physicochemical Explanation:</strong> {frac.whyHere}</div>
        </div>

        <div className="space-y-2">
          <div className="text-xs font-mono text-sky-300 uppercase">7 Functional Groups Driving Biomolecular Chemistry</div>
          <div className="flex flex-wrap gap-1.5">
            {FUNCTIONAL_GROUPS.map((g, idx) => (
              <button
                key={g.name}
                type="button"
                onClick={() => setGroupIdx(idx)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-mono cursor-pointer border ${
                  groupIdx === idx ? 'bg-sky-500 text-black font-bold border-sky-300' : 'bg-white/5 text-slate-300 border-white/10'
                }`}
              >
                {g.name}
              </button>
            ))}
          </div>
          <div className="rounded-xl border border-white/10 bg-black/30 p-3 text-xs text-slate-200">
            <strong className="text-sky-300">{FUNCTIONAL_GROUPS[groupIdx].name}:</strong> {FUNCTIONAL_GROUPS[groupIdx].role}
          </div>
        </div>
      </section>

      <BiologicalComparisonTable
        title="Acid-Soluble Filtrate vs Acid-Insoluble Retentate"
        headers={['Property', 'Acid-Soluble Pool (Filtrate)', 'Acid-Insoluble Pool (Retentate)']}
        rows={[
          ['Molecular Weight Range', '~18 to 800 Da', '≥ 10,000 Da (except lipids < 800 Da)'],
          ['Biomolecular Constituents', 'Monosaccharides, amino acids, nucleotides, inorganic ions', 'Proteins, polysaccharides, nucleic acids, membrane lipids'],
          ['Cellular Compartment Representation', 'Primarily soluble cytoplasm & vacuolar sap', 'Cytoplasmic macromolecules + membrane vesicles'],
          ['True Polymeric Nature', 'Monomeric / micro-molecular units', '3 polymers (protein, glycan, nucleic acid) + 1 non-polymer (lipid)'],
        ]}
      />

      <ConceptualTrapCard title="Lipids Are NOT Macromolecules (MW < 800 Da)">
        <strong>Common Trap:</strong> Students assume every constituent in the acid-insoluble fraction is a macromolecule.
        <br />
        <strong>Correction:</strong> Lipids have molecular weights below 800 Da and are NOT polymers. They appear in the acid-insoluble retentate solely because disrupted cell membranes aggregate into insoluble hydrophobic vesicles.
      </ConceptualTrapCard>
    </div>
  );
};
