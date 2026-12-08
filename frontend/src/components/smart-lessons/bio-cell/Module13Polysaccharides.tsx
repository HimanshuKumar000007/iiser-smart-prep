import React, { useState } from 'react';
import {
  BiologicalComparisonTable,
  ConceptualTrapCard,
} from './bioComponents';
import { HaworthGlucoseSvg } from './diagrams/BiomoleculeKineticsDiagrams';

type PolyMode = 'amylose' | 'amylopectin' | 'glycogen' | 'cellulose' | 'chitin' | 'inulin';

const POLY_SPECS: Record<
  PolyMode,
  {
    name: string;
    monomer: string;
    bond: string;
    architecture: string;
    biologicalNote: string;
  }
> = {
  amylose: {
    name: 'Amylose (Starch Component)',
    monomer: 'α-D-Glucose',
    bond: 'Linear α(1→4) glycosidic bonds',
    architecture: 'Unbranched helical coil that traps I₂ molecules → intense blue–black iodine complex!',
    biologicalNote: 'Plant storage polysaccharide in chloroplasts & amyloplasts.',
  },
  amylopectin: {
    name: 'Amylopectin (Starch Component)',
    monomer: 'α-D-Glucose',
    bond: 'α(1→4) chains + α(1→6) branches every ~24–30 residues',
    architecture: 'Branched helical trees; produces multiple non-reducing ends for rapid enzymatic release.',
    biologicalNote: 'Major ~70–80% fraction of plant starch.',
  },
  glycogen: {
    name: 'Glycogen (Animal & Fungal Storage)',
    monomer: 'α-D-Glucose',
    bond: 'α(1→4) chains + dense α(1→6) branches every ~8–12 residues',
    architecture: 'Compact, hyper-branched sphere; right end is the single reducing end, left/outer tips are numerous non-reducing ends.',
    biologicalNote: 'Stored in liver & skeletal muscle; dense branching enables explosive glucose mobilization.',
  },
  cellulose: {
    name: 'Cellulose (Plant Cell Wall Polymer)',
    monomer: 'β-D-Glucose (flipped 180° per step)',
    bond: 'Straight β(1→4) glycosidic bonds',
    architecture: 'Rigid flat ribbons tightly cross-linked by extensive inter-chain hydrogen bonds into insoluble microfibrils.',
    biologicalNote: 'Does NOT hold I₂ (no helices) → negative iodine test! Most abundant organic polymer on Earth.',
  },
  chitin: {
    name: 'Chitin (Fungal Cell Walls & Arthropod Exoskeletons)',
    monomer: 'N-acetyl-D-glucosamine (NAG)',
    bond: 'Linear β(1→4) glycosidic bonds',
    architecture: 'Chemically modified aminosugar homopolymer with tough crystalline sheets.',
    biologicalNote: 'Second most abundant biopolymer; nitrogen-containing polysaccharide.',
  },
  inulin: {
    name: 'Inulin (Fructan Reserve)',
    monomer: 'β-D-Fructose',
    bond: 'β(2→1) fructofuranosyl bonds (often terminal glucose)',
    architecture: 'Soluble fructan polymer stored in dahlia tubers and chicory roots.',
    biologicalNote: 'Fructose homopolymer used physiologically in kidney GFR measurements.',
  },
};

export const Module13Polysaccharides: React.FC = () => {
  const [anomer, setAnomer] = useState<'alpha' | 'beta'>('alpha');
  const [poly, setPoly] = useState<PolyMode>('glycogen');
  const currPoly = POLY_SPECS[poly];

  return (
    <div className="space-y-6 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#CBD5E1]">
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-white font-heading">
          1. α vs β Glucose Anomers, Reducing Sugars &amp; Storage vs Structural Polymers
        </h3>
        <p>
          Monosaccharides (glucose, fructose, galactose, ribose) serve as rapid metabolic fuels and building units. Disaccharides illustrate reducing vs non-reducing chemistry: <strong>maltose</strong> (α-D-Glu(1→4)Glu) and <strong>lactose</strong> (β-D-Gal(1→4)Glu) leave one free hemiacetal anomeric carbon and are <strong>reducing sugars</strong>, whereas <strong>sucrose</strong> links C-1 of glucose to C-2 of fructose—locking both anomeric carbons so sucrose is <strong>non-reducing</strong>!
        </p>
        <p>
          Inside glycogen or starch, the single end bearing a free anomeric carbon is the <strong>reducing end</strong> (conventionally the right end), while all remaining branch tips are <strong>non-reducing ends</strong>—which is why glycogen’s dense branching maximizes enzymes acting simultaneously at dozens of non-reducing tips.
        </p>
      </section>

      {/* Interactive Lab 13 */}
      <section className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-[#13111F] to-[#080B18] p-5 space-y-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
            Interactive Laboratory • 13
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white font-heading">
            Polysaccharide Structure, Anomer &amp; Branching Studio
          </h4>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
          <div className="rounded-xl border border-white/10 bg-[#060916]/85 p-3 space-y-2">
            <div className="flex justify-center gap-2 text-xs font-mono">
              <button
                type="button"
                onClick={() => setAnomer('alpha')}
                className={`px-3 py-1 rounded-xl cursor-pointer border ${
                  anomer === 'alpha' ? 'bg-amber-500 text-black font-bold border-amber-300' : 'bg-white/5 text-slate-300 border-white/10'
                }`}
              >
                α-D-Glucose (C1-OH Down)
              </button>
              <button
                type="button"
                onClick={() => setAnomer('beta')}
                className={`px-3 py-1 rounded-xl cursor-pointer border ${
                  anomer === 'beta' ? 'bg-amber-500 text-black font-bold border-amber-300' : 'bg-white/5 text-slate-300 border-white/10'
                }`}
              >
                β-D-Glucose (C1-OH Up)
              </button>
            </div>
            <HaworthGlucoseSvg anomer={anomer} />
          </div>

          <div className="rounded-xl border border-white/10 bg-[#060916]/85 p-4 space-y-3 text-xs">
            <div className="flex flex-wrap gap-1.5 font-mono">
              {(['amylose', 'amylopectin', 'glycogen', 'cellulose', 'chitin', 'inulin'] as const).map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setPoly(id)}
                  className={`px-2.5 py-1 rounded-lg capitalize cursor-pointer border ${
                    poly === id ? 'bg-sky-500 text-black font-bold border-sky-300' : 'bg-white/5 text-slate-300 border-white/10'
                  }`}
                >
                  {id}
                </button>
              ))}
            </div>
            <div className="space-y-1.5 pt-1 text-slate-200">
              <div className="text-amber-300 font-bold text-sm">{currPoly.name}</div>
              <div><strong>Monomer:</strong> {currPoly.monomer}</div>
              <div><strong>Glycosidic Linkage:</strong> {currPoly.bond}</div>
              <div><strong>3D Architecture:</strong> {currPoly.architecture}</div>
              <div className="text-emerald-300">{currPoly.biologicalNote}</div>
            </div>
          </div>
        </div>
      </section>

      <BiologicalComparisonTable
        title="Major Biological Polysaccharides Compared"
        headers={['Polysaccharide', 'Monomer Unit', 'Linkage & Branching', 'Function & Key Test']}
        rows={[
          ['Starch (Amylose + Amylopectin)', 'α-D-Glucose', 'α(1→4) coils + α(1→6) branches (~1/24)', 'Plant storage; helical amylose stains blue–black with I₂'],
          ['Glycogen', 'α-D-Glucose', 'α(1→4) + hyper-dense α(1→6) (~1/10)', 'Animal & fungal rapid-mobilization reserve; reddish-brown with I₂'],
          ['Cellulose', 'β-D-Glucose', 'Unbranched straight β(1→4) chains + inter-chain H-bonds', 'Plant cell walls; negative I₂ test (no helical pocket)'],
          ['Chitin', 'N-acetyl-D-glucosamine (NAG)', 'Unbranched β(1→4)', 'Fungal walls & arthropod exoskeleton (homopolymer)'],
          ['Inulin', 'β-D-Fructose', 'β(2→1)', 'Plant reserve polymer in Dahlia; fructose homopolymer'],
        ]}
      />

      <ConceptualTrapCard title="Chitin Is a Homopolymer; α vs β Flips Digestibility & Function">
        <strong>Common Trap:</strong> Students misclassify chitin as a heteropolymer because of its acetylamino group, or forget why humans digest starch but not cellulose.
        <br />
        <strong>Correction:</strong> Chitin is a homopolymer of a modified sugar (NAG). Human α-amylase hydrolyses α(1→4) starch bonds cleanly, whereas β(1→4) cellulose microfibrils require microbial cellulases.
      </ConceptualTrapCard>
    </div>
  );
};
