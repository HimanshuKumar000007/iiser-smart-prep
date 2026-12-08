import React from 'react';
import { useSafeIsLight } from '../../../../shared/chem-revision/ChemMathView';

export function useCh19DiagramPalette() {
  const isLight = useSafeIsLight();
  return {
    isLight,
    bg: isLight ? '#f8fafc' : '#050919',
    card: isLight ? '#ffffff' : '#0b122b',
    cardAlt: isLight ? '#f1f5f9' : '#101836',
    border: isLight ? '#cbd5e1' : '#334155',
    text: isLight ? '#0f172a' : '#f8fafc',
    muted: isLight ? '#475569' : '#94a3b8',
    amber: isLight ? '#b45309' : '#fbbf24',
    amberBg: isLight ? '#fef3c7' : '#31230a',
    cyan: isLight ? '#0369a1' : '#38bdf8',
    cyanBg: isLight ? '#e0f2fe' : '#0b2538',
    emerald: isLight ? '#047857' : '#34d399',
    emeraldBg: isLight ? '#d1fae5' : '#082c22',
    rose: isLight ? '#be123c' : '#fb7185',
    roseBg: isLight ? '#ffe4e6' : '#3b0c19',
    violet: isLight ? '#6d28d9' : '#a78bfa',
    violetBg: isLight ? '#ede9fe' : '#241447',
  };
}

export const BioGlucoseProofsMutarotationDiagram: React.FC = () => {
  const p = useCh19DiagramPalette();
  return (
    <svg
      viewBox="0 0 640 248"
      className="w-full h-auto block"
      role="img"
      aria-label="Open-chain chemical proofs of D-(+)-glucose vs cyclic hemiacetal pyranose failures and mutarotation equilibrium +112° and +19° to +52.5°"
    >
      <rect width="640" height="248" rx="14" fill={p.bg} />
      <text x="20" y="26" fill={p.text} fontSize="14" fontWeight="700">
        D-(+)-Glucose: Open-Chain Proofs vs Cyclic Pyranose Mutarotation
      </text>

      <rect x="20" y="42" width="302" height="190" rx="10" fill={p.card} stroke={p.emerald} />
      <text x="34" y="63" fill={p.emerald} fontSize="11.2" fontWeight="700">
        Open-Chain Evidence (C₆H₁₂O₆)
      </text>
      <text x="34" y="86" fill={p.text} fontSize="9.5" fontWeight="700">
        1. HI / Red P, Δ → n-Hexane (6 linear carbons)
      </text>
      <text x="34" y="108" fill={p.text} fontSize="9.5" fontWeight="700">
        2. NH₂OH / HCN → Oxime / Cyanohydrin (1 C=O)
      </text>
      <text x="34" y="130" fill={p.cyan} fontSize="9.5" fontWeight="700">
        3. Br₂ / H₂O (mild) → Gluconic acid (C-1 –CHO!)
      </text>
      <text x="34" y="152" fill={p.amber} fontSize="9.5" fontWeight="700">
        4. Conc. HNO₃ → Saccharic acid (–CHO + 1° –OH!)
      </text>
      <text x="34" y="174" fill={p.violet} fontSize="9.5" fontWeight="700">
        5. Ac₂O / Py → Glucose pentaacetate (5 –OH groups)
      </text>
      <rect x="34" y="186" width="274" height="34" rx="6" fill={p.amberBg} stroke={p.amber} />
      <text x="44" y="206" fill={p.amber} fontSize="9.2" fontWeight="700">
        Oxidise Gluconic acid with HNO₃ → Also gives Saccharic acid!
      </text>

      <rect x="334" y="42" width="286" height="190" rx="10" fill={p.cardAlt} stroke={p.rose} />
      <text x="348" y="63" fill={p.rose} fontSize="11.2" fontWeight="700">
        Why Open-Chain Tests Fail &amp; Mutarotation
      </text>
      <text x="348" y="86" fill={p.rose} fontSize="9.4" fontWeight="700">
        ✗ Fails Schiff reagent &amp; NaHSO₃ adduct!
      </text>
      <text x="348" y="102" fill={p.rose} fontSize="9.4" fontWeight="700">
        ✗ Glucose pentaacetate fails NH₂OH! (No free –CHO)
      </text>
      <text x="348" y="122" fill={p.muted} fontSize="9">
        C-5 –OH attacks C-1 –CHO → 6-membered Pyranose Hemiacetal
      </text>
      <rect x="348" y="134" width="258" height="86" rx="6" fill={p.cyanBg} stroke={p.cyan} />
      <text x="477" y="154" textAnchor="middle" fill={p.cyan} fontSize="10" fontWeight="700">
        C-1 Epimers = Anomers (α vs β)
      </text>
      <text x="360" y="174" fill={p.text} fontSize="9.5" fontWeight="700">
        α-D-(+)-Glc ([α] = +112°, OH down at C-1)
      </text>
      <text x="477" y="191" textAnchor="middle" fill={p.emerald} fontSize="10.2" fontWeight="700">
        ⇌ Equilibrium +52.5° (36% α : 64% β) ⇌
      </text>
      <text x="360" y="209" fill={p.text} fontSize="9.5" fontWeight="700">
        β-D-(+)-Glc ([α] = +19°, OH up at C-1)
      </text>
    </svg>
  );
};

export const BioDisaccharidesPolysaccharidesDiagram: React.FC = () => {
  const p = useCh19DiagramPalette();
  return (
    <svg
      viewBox="0 0 640 248"
      className="w-full h-auto block"
      role="img"
      aria-label="Sucrose C1-C2 non-reducing invert sugar vs Maltose and Lactose reducing disaccharides, plus Starch Amylose/Amylopectin, Glycogen, and Cellulose linkages"
    >
      <rect width="640" height="248" rx="14" fill={p.bg} />
      <text x="20" y="26" fill={p.text} fontSize="14" fontWeight="700">
        Disaccharides (Invert Sugar &amp; Reducing Rule) &amp; Polysaccharides
      </text>

      <rect x="20" y="42" width="296" height="190" rx="10" fill={p.card} stroke={p.amber} />
      <text x="34" y="63" fill={p.amber} fontSize="11" fontWeight="700">
        Disaccharides: Free Hemiacetal Decides!
      </text>
      <rect x="34" y="76" width="268" height="62" rx="6" fill={p.roseBg} stroke={p.rose} />
      <text x="44" y="94" fill={p.rose} fontSize="9.8" fontWeight="700">
        Sucrose: α-D-Glc (C1) — O — β-D-Fru (C2) [NON-REDUCING]
      </text>
      <text x="44" y="111" fill={p.text} fontSize="9.1">
        Both reducing C1 &amp; C2 locked! Hydrolysis → INVERT SUGAR:
      </text>
      <text x="44" y="128" fill={p.amber} fontSize="9.4" fontWeight="700">
        +66.5° → (+52.5° Glc) + (−92.4° Fru) ⇒ −20° laevo net!
      </text>
      <text x="34" y="162" fill={p.emerald} fontSize="9.8" fontWeight="700">
        Maltose: α-D-Glc (C1) — O — α-D-Glc (C4) [REDUCING]
      </text>
      <text x="34" y="178" fill={p.muted} fontSize="8.9">
        Second ring retains free C-1 hemiacetal OH (positive Tollens!)
      </text>
      <text x="34" y="204" fill={p.cyan} fontSize="9.8" fontWeight="700">
        Lactose: β-D-Gal (C1) — O — β-D-Glc (C4) [REDUCING]
      </text>
      <text x="34" y="220" fill={p.muted} fontSize="8.9">
        Milk sugar; glucose residue preserves free C-1 hemiacetal.
      </text>

      <rect x="328" y="42" width="292" height="190" rx="10" fill={p.cardAlt} stroke={p.cyan} />
      <text x="342" y="63" fill={p.cyan} fontSize="11" fontWeight="700">
        Polysaccharides: α-Helix vs β-Sheets
      </text>
      <text x="342" y="88" fill={p.emerald} fontSize="9.7" fontWeight="700">
        Amylose (Starch 15–20%): α-D-Glc (α-1,4 linear)
      </text>
      <text x="342" y="104" fill={p.text} fontSize="8.9">
        Water-SOLUBLE helix; traps I₂ deep BLUE complex!
      </text>
      <text x="342" y="128" fill={p.amber} fontSize="9.7" fontWeight="700">
        Amylopectin (Starch 80–85%): α-1,4 + α-1,6 branched
      </text>
      <text x="342" y="144" fill={p.muted} fontSize="8.9">
        Water-insoluble; branches roughly every 25–30 glucose units.
      </text>
      <text x="342" y="168" fill={p.violet} fontSize="9.7" fontWeight="700">
        Glycogen ("Animal Starch"): Highly branched α-1,6
      </text>
      <text x="342" y="184" fill={p.muted} fontSize="8.9">
        Stored in liver/muscles (more compact than amylopectin).
      </text>
      <line x1="342" y1="194" x2="604" y2="194" stroke={p.border} />
      <text x="342" y="212" fill={p.rose} fontSize="9.7" fontWeight="700">
        Cellulose: β-D-Glc (β-1,4 straight H-bonded chains)
      </text>
      <text x="342" y="226" fill={p.text} fontSize="8.8">
        Plant cell walls; human α-amylases CANNOT hydrolyse β-1,4!
      </text>
    </svg>
  );
};

export const BioAminoAcidZwitterionPiDiagram: React.FC = () => {
  const p = useCh19DiagramPalette();
  return (
    <svg
      viewBox="0 0 640 244"
      className="w-full h-auto block"
      role="img"
      aria-label="Alpha-amino acid classification, L-configuration, glycine achiral exception, Zwitterion pH migration, and Isoelectric point pI formulas"
    >
      <rect width="640" height="244" rx="14" fill={p.bg} />
      <text x="20" y="26" fill={p.text} fontSize="14" fontWeight="700">
        α-Amino Acids: Classification, Optical Activity &amp; Zwitterion pI Shift
      </text>

      <rect x="20" y="42" width="286" height="186" rx="10" fill={p.card} stroke={p.violet} />
      <text x="34" y="63" fill={p.violet} fontSize="11" fontWeight="700">
        Classes, L-Config &amp; Essential Check
      </text>
      <text x="34" y="88" fill={p.emerald} fontSize="9.6" fontWeight="700">
        Neutral (1 –NH₂, 1 –COOH): Gly, Ala, Val, Leu, Ile
      </text>
      <text x="34" y="109" fill={p.rose} fontSize="9.6" fontWeight="700">
        Acidic (&gt;1 –COOH): Aspartic acid, Glutamic acid (Glu)
      </text>
      <text x="34" y="130" fill={p.cyan} fontSize="9.6" fontWeight="700">
        Basic (&gt;1 –NH₂): Lysine (Lys), Arginine, Histidine
      </text>
      <rect x="34" y="144" width="258" height="38" rx="6" fill={p.amberBg} stroke={p.amber} />
      <text x="44" y="160" fill={p.amber} fontSize="9.4" fontWeight="700">
        Glycine (H₂N–CH₂–COOH): ONLY Achiral α-AA!
      </text>
      <text x="44" y="175" fill={p.text} fontSize="8.8">
        All chiral protein α-AAs share L-config (–NH₂ left in Fischer).
      </text>
      <text x="34" y="204" fill={p.text} fontSize="9.2" fontWeight="700">
        10 Essential AAs (Diet): Val, Leu, Ile, Lys, Met,
      </text>
      <text x="34" y="218" fill={p.muted} fontSize="9">
        Phe, Trp, Thr + semi-essential Arg &amp; His!
      </text>

      <rect x="318" y="42" width="302" height="186" rx="10" fill={p.cardAlt} stroke={p.cyan} />
      <text x="332" y="63" fill={p.cyan} fontSize="11" fontWeight="700">
        pH Charge Flip &amp; Isoelectric Point (pI)
      </text>
      <text x="332" y="88" fill={p.rose} fontSize="9.6" fontWeight="700">
        Low pH (pH &lt; pI): ⁺H₃N–CHR–COOH → Moves to Cathode (−)
      </text>
      <rect x="332" y="102" width="274" height="44" rx="6" fill={p.emeraldBg} stroke={p.emerald} />
      <text x="469" y="120" textAnchor="middle" fill={p.emerald} fontSize="10" fontWeight="700">
        pH = pI: ⁺H₃N–CHR–COO⁻ (ZWITTERION)
      </text>
      <text x="469" y="136" textAnchor="middle" fill={p.text} fontSize="8.9">
        Zero net migration; explains high mp &amp; water solubility!
      </text>
      <text x="332" y="166" fill={p.violet} fontSize="9.6" fontWeight="700">
        High pH (pH &gt; pI): H₂N–CHR–COO⁻ → Moves to Anode (+)
      </text>
      <line x1="332" y1="180" x2="606" y2="180" stroke={p.border} />
      <text x="332" y="198" fill={p.amber} fontSize="9.5" fontWeight="700">
        pI Neutral = (pKa1+pKa2)/2 (~6.0)
      </text>
      <text x="332" y="215" fill={p.text} fontSize="9.3" fontWeight="700">
        Acidic (Glu) = (2.19+4.25)/2 = 3.22 | Basic (Lys) = 9.74
      </text>
    </svg>
  );
};

export const BioProteinLevelsEnzymesDiagram: React.FC = () => {
  const p = useCh19DiagramPalette();
  return (
    <svg
      viewBox="0 0 640 248"
      className="w-full h-auto block"
      role="img"
      aria-label="Protein peptide bonds, fibrous vs globular classes, primary to quaternary structural hierarchy, denaturation preserving 1° sequence, and enzyme activation energy lowering"
    >
      <rect width="640" height="248" rx="14" fill={p.bg} />
      <text x="20" y="26" fill={p.text} fontSize="14" fontWeight="700">
        Protein Hierarchy, Denaturation &amp; Enzyme Biocatalysis
      </text>

      <rect x="20" y="42" width="322" height="190" rx="10" fill={p.card} stroke={p.amber} />
      <text x="34" y="63" fill={p.amber} fontSize="11" fontWeight="700">
        Peptide Link, 1°–4° Structure &amp; Denaturation
      </text>
      <text x="34" y="85" fill={p.text} fontSize="9.3" fontWeight="700">
        Fibrous (Insoluble, parallel H/S–S): Keratin, Myosin
      </text>
      <text x="34" y="102" fill={p.cyan} fontSize="9.3" fontWeight="700">
        Globular (Water-soluble, spherical): Insulin, Albumin
      </text>
      <line x1="34" y1="112" x2="328" y2="112" stroke={p.border} />
      <text x="34" y="128" fill={p.emerald} fontSize="9.3" fontWeight="700">
        1°: Covalent peptide sequence (–CO–NH–, planar!)
      </text>
      <text x="34" y="146" fill={p.text} fontSize="9.1">
        2°: α-Helix (intra-chain H) vs β-Pleated (inter-chain H)
      </text>
      <text x="34" y="164" fill={p.text} fontSize="9.1">
        3°: Further 3D folding (H-bonds, S–S bridges, ionic, vdW)
      </text>
      <text x="34" y="182" fill={p.text} fontSize="9.1">
        4°: Subunit packing (Haemoglobin = 2α + 2β chains)
      </text>
      <rect x="34" y="191" width="294" height="32" rx="6" fill={p.roseBg} stroke={p.rose} />
      <text x="44" y="211" fill={p.rose} fontSize="9.3" fontWeight="700">
        Denaturation breaks 2° &amp; 3° ONLY — 1° remains INTACT!
      </text>

      <rect x="354" y="42" width="266" height="190" rx="10" fill={p.cardAlt} stroke={p.emerald} />
      <text x="368" y="63" fill={p.emerald} fontSize="11" fontWeight="700">
        Enzymes: Specific Globular Catalysts
      </text>
      <text x="368" y="86" fill={p.text} fontSize="9.2" fontWeight="700">
        Maltase: Maltose → 2 Glucose (-ase suffix!)
      </text>
      <text x="368" y="104" fill={p.text} fontSize="9.2" fontWeight="700">
        Invertase (Sucrase): Sucrose → Glc + Fru
      </text>
      <text x="368" y="122" fill={p.text} fontSize="9.2" fontWeight="700">
        Urease: NH₂CONH₂ + H₂O → 2 NH₃ + CO₂
      </text>
      <rect x="368" y="136" width="238" height="48" rx="6" fill={p.emeraldBg} stroke={p.emerald} />
      <text x="487" y="155" textAnchor="middle" fill={p.emerald} fontSize="9.8" fontWeight="700">
        Lowers Ea via Alternate Pathway!
      </text>
      <text x="487" y="172" textAnchor="middle" fill={p.text} fontSize="9.1">
        Sucrose acid Ea 6.22 → Sucrase 2.15 kJ/mol
      </text>
      <text x="368" y="204" fill={p.cyan} fontSize="9" fontWeight="700">
        Optimum: ~310 K (37 °C) &amp; pH 5–7; Lock-and-Key
      </text>
      <text x="368" y="220" fill={p.muted} fontSize="8.8">
        Non-protein cofactors (Zn²⁺, vitamins) activate apoenzymes.
      </text>
    </svg>
  );
};

export const BioVitaminsSolubilityDiseasesDiagram: React.FC = () => {
  const p = useCh19DiagramPalette();
  return (
    <svg
      viewBox="0 0 640 244"
      className="w-full h-auto block"
      role="img"
      aria-label="Fat-soluble vitamins A, D, E, K stored in liver vs water-soluble B-complex and C excreted in urine except Cobalt-containing Vitamin B12 stored in liver"
    >
      <rect width="640" height="244" rx="14" fill={p.bg} />
      <text x="20" y="26" fill={p.text} fontSize="14" fontWeight="700">
        Vitamins: Solubility Divide, Liver Storage &amp; Deficiency Diseases
      </text>

      <rect x="20" y="42" width="286" height="186" rx="10" fill={p.card} stroke={p.amber} />
      <text x="34" y="63" fill={p.amber} fontSize="11" fontWeight="700">
        Fat-Soluble (A, D, E, K — Stored in Liver!)
      </text>
      <text x="34" y="88" fill={p.text} fontSize="9.5" fontWeight="700">
        Vit A (Retinol): Xerophthalmia, Night blindness
      </text>
      <text x="34" y="114" fill={p.text} fontSize="9.5" fontWeight="700">
        Vit D (Calciferol): Rickets &amp; Osteomalacia
      </text>
      <text x="34" y="140" fill={p.text} fontSize="9.5" fontWeight="700">
        Vit E (Tocopherol): RBC fragility, Muscle weakness
      </text>
      <text x="34" y="166" fill={p.text} fontSize="9.5" fontWeight="700">
        Vit K (Phylloquinone): Slow blood clotting time
      </text>
      <rect x="34" y="182" width="258" height="32" rx="6" fill={p.amberBg} stroke={p.amber} />
      <text x="44" y="202" fill={p.amber} fontSize="9.1" fontWeight="700">
        Soluble in oils/fats → Retained in adipose &amp; liver!
      </text>

      <rect x="318" y="42" width="302" height="186" rx="10" fill={p.cardAlt} stroke={p.cyan} />
      <text x="332" y="63" fill={p.cyan} fontSize="11" fontWeight="700">
        Water-Soluble (B-Complex &amp; C — Urine-Excreted)
      </text>
      <text x="332" y="88" fill={p.text} fontSize="9.5" fontWeight="700">
        B₁ (Thiamine): Beri-beri (loss of appetite)
      </text>
      <text x="332" y="110" fill={p.text} fontSize="9.5" fontWeight="700">
        B₂ (Riboflavin): Cheilosis (lip corner fissuring)
      </text>
      <text x="332" y="132" fill={p.text} fontSize="9.5" fontWeight="700">
        B₆ (Pyridoxine): Convulsions
      </text>
      <text x="332" y="154" fill={p.text} fontSize="9.5" fontWeight="700">
        Vit C (Ascorbic acid): Scurvy (bleeding gums)
      </text>
      <rect x="332" y="168" width="274" height="48" rx="6" fill={p.roseBg} stroke={p.rose} />
      <text x="342" y="186" fill={p.rose} fontSize="9.8" fontWeight="700">
        EXCEPTION: Vit B₁₂ (Cyanocobalamin, Cobalt Co)
      </text>
      <text x="342" y="203" fill={p.text} fontSize="9">
        Water-soluble YET stored in body! → Pernicious anaemia
      </text>
    </svg>
  );
};

export const BioNucleicAcidsChargaffHelixDiagram: React.FC = () => {
  const p = useCh19DiagramPalette();
  return (
    <svg
      viewBox="0 0 640 248"
      className="w-full h-auto block"
      role="img"
      aria-label="Nucleic acid building blocks pentose sugars, purines A/G vs pyrimidines C/T/U, 3' to 5' phosphodiester backbone, and Watson-Crick Chargaff double helix A=T 2 H-bonds and G≡C 3 H-bonds"
    >
      <rect width="640" height="248" rx="14" fill={p.bg} />
      <text x="20" y="26" fill={p.text} fontSize="14" fontWeight="700">
        Nucleic Acids: Sugars, Bases, 3′→5′ Phosphodiester &amp; Chargaff Helix
      </text>

      <rect x="20" y="42" width="302" height="190" rx="10" fill={p.card} stroke={p.violet} />
      <text x="34" y="63" fill={p.violet} fontSize="11" fontWeight="700">
        Pentoses, Bases &amp; 3′→5′ Backbone
      </text>
      <text x="34" y="86" fill={p.cyan} fontSize="9.5" fontWeight="700">
        Sugars: β-D-Ribose (RNA) vs 2-Deoxy-β-D-ribose (DNA)
      </text>
      <text x="34" y="106" fill={p.emerald} fontSize="9.5" fontWeight="700">
        Purines (2 rings): Adenine (A) &amp; Guanine (G)
      </text>
      <text x="34" y="126" fill={p.amber} fontSize="9.5" fontWeight="700">
        Pyrimidines (1 ring): Cytosine (C), T [DNA only], U [RNA]
      </text>
      <line x1="34" y1="140" x2="306" y2="140" stroke={p.border} />
      <text x="34" y="160" fill={p.text} fontSize="9.4" fontWeight="700">
        Nucleoside = Pentose C-1′ + Base (N-glycosidic)
      </text>
      <text x="34" y="180" fill={p.text} fontSize="9.4" fontWeight="700">
        Nucleotide = Nucleoside + 5′-Phosphate ester
      </text>
      <text x="34" y="202" fill={p.rose} fontSize="9.5" fontWeight="700">
        Chain Link: 5′ and 3′ –OH joined by PHOSPHODIESTER
      </text>

      <rect x="334" y="42" width="286" height="190" rx="10" fill={p.cardAlt} stroke={p.cyan} />
      <text x="348" y="63" fill={p.cyan} fontSize="11" fontWeight="700">
        Watson–Crick Antiparallel DNA Helix
      </text>
      <rect x="348" y="78" width="258" height="72" rx="6" fill={p.cyanBg} stroke={p.cyan} />
      <text x="477" y="98" textAnchor="middle" fill={p.text} fontSize="10" fontWeight="700">
        5′ —— Sugar–Phosphate —— 3′
      </text>
      <text x="477" y="117" textAnchor="middle" fill={p.emerald} fontSize="10.2" fontWeight="700">
        A = T (2 H-bonds)    |    G ≡ C (3 H-bonds)
      </text>
      <text x="477" y="137" textAnchor="middle" fill={p.text} fontSize="10" fontWeight="700">
        3′ —— Phosphate–Sugar —— 5′
      </text>
      <text x="348" y="172" fill={p.amber} fontSize="9.5" fontWeight="700">
        Chargaff Law: [A] = [T] &amp; [G] = [C] ⇒ A+G = T+C
      </text>
      <text x="348" y="192" fill={p.text} fontSize="9.1">
        Higher G≡C content raises DNA helix melting temp (Tm)!
      </text>
      <text x="348" y="210" fill={p.muted} fontSize="8.9">
        1 helical turn = ~10 base pairs (3.4 nm pitch).
      </text>
    </svg>
  );
};

export const BioRnaCentralDogmaDiagram: React.FC = () => {
  const p = useCh19DiagramPalette();
  return (
    <svg
      viewBox="0 0 640 232"
      className="w-full h-auto block"
      role="img"
      aria-label="Three functional RNA types mRNA, rRNA, tRNA and DNA replication, transcription, translation, plus DNA fingerprinting VNTR permanence"
    >
      <rect width="640" height="232" rx="14" fill={p.bg} />
      <text x="20" y="26" fill={p.text} fontSize="14" fontWeight="700">
        RNA Subtypes, Central Information Flow &amp; DNA Fingerprinting
      </text>

      <rect x="20" y="42" width="290" height="174" rx="10" fill={p.card} stroke={p.emerald} />
      <text x="34" y="63" fill={p.emerald} fontSize="11" fontWeight="700">
        Single-Stranded RNA Triplet Roles
      </text>
      <text x="34" y="88" fill={p.cyan} fontSize="9.8" fontWeight="700">
        1. mRNA (Messenger RNA): Carries codon message
      </text>
      <text x="34" y="104" fill={p.muted} fontSize="8.9">
        Direct copy of template gene coding the amino-acid sequence.
      </text>
      <text x="34" y="128" fill={p.amber} fontSize="9.8" fontWeight="700">
        2. rRNA (Ribosomal RNA): Ribosome scaffold/catalyst
      </text>
      <text x="34" y="144" fill={p.muted} fontSize="8.9">
        Most abundant cellular RNA (~80%); catalyses peptide bond!
      </text>
      <text x="34" y="168" fill={p.violet} fontSize="9.8" fontWeight="700">
        3. tRNA (Transfer RNA): Cloverleaf adaptor
      </text>
      <text x="34" y="184" fill={p.muted} fontSize="8.9">
        Matches anticodon to mRNA codon, delivering specific α-AA.
      </text>
      <text x="34" y="204" fill={p.rose} fontSize="9.1" fontWeight="700">
        RNA uses Uracil (U) paired to A — NO Thymine!
      </text>

      <rect x="322" y="42" width="298" height="174" rx="10" fill={p.cardAlt} stroke={p.amber} />
      <text x="336" y="63" fill={p.amber} fontSize="11" fontWeight="700">
        Biological Roles &amp; DNA Fingerprinting
      </text>
      <rect x="336" y="78" width="270" height="36" rx="6" fill={p.cyanBg} stroke={p.cyan} />
      <text x="471" y="100" textAnchor="middle" fill={p.cyan} fontSize="10" fontWeight="700">
        DNA ⇌ DNA (Replication) → mRNA → Protein!
      </text>
      <text x="336" y="136" fill={p.text} fontSize="9.4" fontWeight="700">
        DNA = Genetic reserve of heredity (two daughter helices)
      </text>
      <text x="336" y="156" fill={p.text} fontSize="9.4" fontWeight="700">
        RNA = Synthesises protein chains from mRNA codons
      </text>
      <line x1="336" y1="168" x2="594" y2="168" stroke={p.border} />
      <text x="336" y="187" fill={p.emerald} fontSize="9.5" fontWeight="700">
        DNA Fingerprinting: Non-coding base sequence repeats
      </text>
      <text x="336" y="203" fill={p.muted} fontSize="8.9">
        Unique per person (identical in all tissues; unalterable!).
      </text>
    </svg>
  );
};

export const BioHormonesEndocrineAxesDiagram: React.FC = () => {
  const p = useCh19DiagramPalette();
  return (
    <svg
      viewBox="0 0 640 242"
      className="w-full h-auto block"
      role="img"
      aria-label="Hormone chemical classification into steroids, polypeptides, and amino-acid derivatives plus pancreas insulin/glucagon, thyroid thyroxine, adrenal cortex and epinephrine"
    >
      <rect width="640" height="242" rx="14" fill={p.bg} />
      <text x="20" y="26" fill={p.text} fontSize="14" fontWeight="700">
        Hormones: Chemical Classes &amp; Endocrine Homeostasis
      </text>

      <rect x="20" y="42" width="276" height="184" rx="10" fill={p.card} stroke={p.rose} />
      <text x="34" y="63" fill={p.rose} fontSize="11" fontWeight="700">
        Three Chemical Classes
      </text>
      <text x="34" y="88" fill={p.amber} fontSize="9.8" fontWeight="700">
        1. Steroids (Lipid-derived)
      </text>
      <text x="34" y="104" fill={p.text} fontSize="9">
        Cortisol/Corticoids, Testosterone, Estradiol, Progesterone
      </text>
      <text x="34" y="130" fill={p.cyan} fontSize="9.8" fontWeight="700">
        2. Polypeptides / Proteins
      </text>
      <text x="34" y="146" fill={p.text} fontSize="9">
        Insulin (51 AA!), Glucagon, Pituitary Oxytocin/Vasopressin
      </text>
      <text x="34" y="172" fill={p.emerald} fontSize="9.8" fontWeight="700">
        3. Amino-Acid Derivatives (Tyrosine)
      </text>
      <text x="34" y="188" fill={p.text} fontSize="9">
        Thyroxine (Iodine-containing!), Epinephrine (Adrenaline)
      </text>
      <text x="34" y="212" fill={p.muted} fontSize="8.8">
        Trace intercellular messengers poured straight into blood!
      </text>

      <rect x="308" y="42" width="312" height="184" rx="10" fill={p.cardAlt} stroke={p.emerald} />
      <text x="322" y="63" fill={p.emerald} fontSize="11" fontWeight="700">
        Key Organ Axes &amp; Disorders
      </text>
      <text x="322" y="88" fill={p.cyan} fontSize="9.6" fontWeight="700">
        Pancreas: Insulin (↓ glucose) ⇌ Glucagon (↑ glucose)
      </text>
      <text x="322" y="110" fill={p.amber} fontSize="9.6" fontWeight="700">
        Thyroid: Thyroxine (T₄, I₂) → Controls Basal Metabolism
      </text>
      <text x="322" y="126" fill={p.rose} fontSize="8.9">
        Low diet I₂ → Enlarged thyroid (Simple Goitre / Hypo-)!
      </text>
      <text x="322" y="150" fill={p.violet} fontSize="9.6" fontWeight="700">
        Adrenal Medulla: Adrenaline (Stress pulse &amp; glycogenolysis)
      </text>
      <text x="322" y="174" fill={p.text} fontSize="9.4" fontWeight="700">
        Adrenal Cortex: Glucocorticoids (carb/stress) &amp;
      </text>
      <text x="322" y="190" fill={p.text} fontSize="9.4" fontWeight="700">
        Mineralocorticoids (salt-water Na⁺/K⁺); Low → Addison&apos;s!
      </text>
      <text x="322" y="212" fill={p.muted} fontSize="8.8">
        Sex steroids control male/female secondary characteristics &amp; pregnancy.
      </text>
    </svg>
  );
};

export function renderChapter19Diagram(key: string): React.ReactNode {
  switch (key) {
    case 'bio-glucose-proofs-mutarotation':
      return <BioGlucoseProofsMutarotationDiagram />;
    case 'bio-disaccharides-polysaccharides':
      return <BioDisaccharidesPolysaccharidesDiagram />;
    case 'bio-amino-acid-zwitterion-pi':
      return <BioAminoAcidZwitterionPiDiagram />;
    case 'bio-protein-levels-enzymes':
      return <BioProteinLevelsEnzymesDiagram />;
    case 'bio-vitamins-solubility-diseases':
      return <BioVitaminsSolubilityDiseasesDiagram />;
    case 'bio-nucleic-acids-chargaff-helix':
      return <BioNucleicAcidsChargaffHelixDiagram />;
    case 'bio-rna-central-dogma':
      return <BioRnaCentralDogmaDiagram />;
    case 'bio-hormones-endocrine-axes':
      return <BioHormonesEndocrineAxesDiagram />;
    default:
      return null;
  }
}
