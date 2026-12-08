import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_05_AROMATIC_HYDROCARBONS: ChemTopicData = {
  id: 'ch14-topic-05',
  number: 5,
  title: 'Aromatic Hydrocarbons — Benzene, Hückel $(4n+2)\\pi$ Rule & EAS',
  shortTitle: 'Aromatics & EAS',
  priority: 'Very High',
  estimatedMinutes: 24,
  recommendedModulesLabel: '6 Modules (5.1–5.6)',
  syllabusCoverage: [
    'Benzene Structure: X-Ray Equal `139 pm` Bonds, Resonance Energy (`150 kJ/mol`) & *o*-Xylene Ozonolysis',
    'Hückel $(4n+2)\\pi$ Rule: Aromatic vs Anti-Aromatic ($4n\\pi$) vs Non-Aromatic Tub Classification',
    'Benzene Preparations (Alkyne Trimer, Benzoate Decarboxylation, Phenol + Zn Dust, Reforming)',
    'Electrophilic Aromatic Substitution (EAS): Arenium $\\sigma$-Complex Nitration, Halogenation & Reversible Sulfonation',
    'Friedel–Crafts Alkylation vs Acylation (Carbocation Rearrangement & Aniline/Nitro Failures)',
    'Directing Influence ($+R$ *o/p*, $-R$ *m*, Halogens $-I > +R$), Side-Chain $\\ce{KMnO4}$ & BHC',
  ],
  overviewSummary:
    'Covers benzene’s delocalised stability, Hückel (4n+2)π screening, classic ring syntheses, and full EAS mechanisms including Friedel–Crafts traps, haloarene dichotomy, and exhaustive additions.',
  modules: [
    {
      id: 'mod-14-5-1',
      code: '5.1',
      title: 'Structure of Benzene, Bond Equivalence & $150\\text{ kJ mol}^{-1}$ Resonance',
      shortTitle: 'Benzene Structure',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Kekulé first proposed oscillating alternating single ($154\\text{ pm}$) and double ($134\\text{ pm}$) bonds, yet X-ray diffraction reveals all six C–C bonds sit strictly equal at **$139\\text{ pm}$** ($sp^2$ planar hexagon, $120^\\circ$)! Six continuous unhybridised $2p$ electrons smear above and below the ring, imparting **$\\approx 150\\text{ kJ mol}^{-1}$** **resonance stabilisation energy**!',
      diagrams: ['hc-aromatic-huckel-matrix'],
      diagramCaptions: {
        'hc-aromatic-huckel-matrix': 'Thermodynamic hydrogenation proof of benzene’s 150 kJ/mol resonance stabilisation paired with Hückel (4n+2)π vs 4nπ rules.',
      },
      keyPoints: [
        {
          id: 'kp-14-5-1a',
          text: '**Ozonolysis of *o*-Xylene Proof:** Gives **glyoxal ($\\ce{OHC-CHO}$)** + **methylglyoxal ($\\ce{CH3COCHO}$)** + **dimethylglyoxal (butane-2,3-dione)** in $3:2:1$ ratio — proving the ring is an equal resonance hybrid of **BOTH** Kekulé contributors!',
        },
        {
          id: 'kp-14-5-1b',
          text: '**Why Substitution Beats Addition:** $\\Delta H_{\\text{hyd}}(\\text{cyclohexene}) = -120\\text{ kJ/mol}$, so hypothetical 1,3,5-cyclohexatriene would release $-360\\text{ kJ/mol}$; benzene releases only **$-208\\text{ kJ/mol}$** ($152\\text{ kJ/mol}$ saved)! Keeping that $6\\pi$ cloud intact makes benzene prefer substitution.',
        },
      ],
      rapidSummary: [
        'All 6 C–C links in benzene = **$139\\text{ pm}$**; Resonance stabilisation $\\approx 150\\text{ kJ mol}^{-1}$ ($360 - 208$).',
      ],
    },
    {
      id: 'mod-14-5-2',
      code: '5.2',
      title: 'Hückel $(4n+2)\\pi$ Aromaticity vs Anti- & Non-Aromaticity',
      shortTitle: 'Hückel Aromaticity',
      priority: 'Very High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'To qualify as **aromatic**, a ring must be **(1) cyclic, (2) planar, (3) continuously conjugated ($p$ orbital on every ring atom), and (4) hold $(4n+2)\\pi$ delocalised electrons** ($n = 0,1,2\\dots \\implies 2, 6, 10, 14\\,\\pi$). Planar $4n\\pi$ rings ($4, 8\\,\\pi$) become fiercely unstable **anti-aromatic** — unless flexible enough to bend non-planar into **non-aromatic** shapes!',
      interactiveTool: 'huckel-eas-directing-studio',
      tables: [
        {
          title: 'IAT Hückel Classification Benchmarks',
          headers: ['Species', 'π Count', 'Planar Conjugated Loop?', 'Classification'],
          rows: [
            { cells: ['Cyclopropenyl cation ($\\ce{C3H3+}$)', '$2\\pi$', 'Yes ($n=0$)', '**Aromatic** (ultra-stable carbocation!)'] },
            { cells: ['Cyclopentadienyl anion ($\\ce{C5H5-}$)', '$6\\pi$', 'Yes ($n=1$)', '**Aromatic** ($\\ce{C5H6}$ $pK_a \\approx 16$!)'] },
            { cells: ['Tropylium cation ($\\ce{C7H7+}$)', '$6\\pi$', 'Yes ($n=1$)', '**Aromatic** (ionic $\\ce{C7H7Br}$!)'] },
            { cells: ['Cyclopentadienyl cation ($\\ce{C5H5+}$)', '$4\\pi$', 'Yes ($4n$)', '**Anti-Aromatic** (destabilised!)'] },
            { cells: ['Cyclooctatetraene ($\\ce{C8H8}$, COT)', '$8\\pi$', 'No — **Tub-shaped!**', '**Non-Aromatic** (puckers to dodge $8\\pi$ penalty!)'] },
          ],
        },
      ],
      rapidSummary: [
        'Tropylium $\\ce{C7H7+}$ ($6\\pi$) & $\\ce{C5H5-}$ ($6\\pi$) are aromatic; COT bends out of plane to stay non-aromatic rather than anti-aromatic.',
      ],
    },
    {
      id: 'mod-14-5-3',
      code: '5.3',
      title: 'Four Signature Lab & Industrial Syntheses of Benzene',
      shortTitle: 'Benzene Preparations',
      priority: 'Core',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Memorise the four clean conversions feeding into benzene: (1) **$3\\,\\ce{HC#CH ->[\\text{Fe tube, }873\\text{ K}] C6H6}$** (ethyne trimerisation); (2) **Sodium benzoate + Soda lime ($\\ce{NaOH/CaO, \\Delta}$)** decarboxylation; (3) **Phenol + Zn dust ($\\Delta$)** deoxygenation giving $\\ce{C6H6 + ZnO}$; and (4) **Reforming *n*-hexane** ($\\ce{Cr2O3/V2O5}$ at $773\\text{ K}$).',
      chemicalEquations: [
        {
          id: 'eq-14-5-3',
          title: 'Phenol Reduction & Sodium Benzoate Decarboxylation',
          ce: 'C6H5OH + Zn ->[\\Delta] C6H6 + ZnO; \\qquad C6H5COONa + NaOH ->[CaO, \\Delta] C6H6 + Na2CO3',
          note: 'Zn dust is a classic lab test reagent stripping phenolic –OH cleanly down to aromatic benzene!',
        },
      ],
      rapidSummary: [
        'Phenol + **Zn dust** + heat gives **Benzene + $\\ce{ZnO}$** (frequently tested in multi-step organic roadmaps!).',
      ],
    },
    {
      id: 'mod-14-5-4',
      code: '5.4',
      title: 'Electrophilic Aromatic Substitution (EAS) Mechanism & KIE Trap',
      shortTitle: 'EAS Mechanism',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Benzene runs EAS cleanly in three steps: (1) generate electrophile $E^+$, (2) slow **rate-determining attack** disrupting aromaticity to form a resonance-stabilised **arenium ion ($\\sigma$-complex carbocation)**, and (3) fast proton loss restoring the stable $6\\pi$ benzene sextet!',
      diagrams: ['hc-eas-mechanism-directing'],
      diagramCaptions: {
        'hc-eas-mechanism-directing': 'Arenium σ-complex pathway, Friedel–Crafts alkylation rearrangement vs acylation, and substituent o/p/m directives.',
      },
      keyPoints: [
        {
          id: 'kp-14-5-4a',
          text: '**Nitration (`HNO₃ + conc. H₂SO₄`, $323\\text{–}333\\text{ K}$):** Sulfuric acid acts as a stronger acid protonating nitric acid to generate linear **$NO_2^+$** (nitronium electrophile); water byproduct reduces efficiency unless $\\ce{H2SO4}$ traps it.',
        },
        {
          id: 'kp-14-5-4b',
          text: '**Sulfonation (`Fuming H₂SO₄` / oleum):** Electrophile is neutral **$\\ce{SO3}$**. Unlike nitration/halogenation, **sulfonation is reversible** (desulfonates in dilute steam/H⁺, making $-\\ce{SO3H}$ a handy removable blocking group!) and exhibits a marked **C–H/C–D kinetic isotope effect ($k_H > k_D$)** because proton loss can become partially rate-limiting!',
          isExtension: true,
        },
      ],
      rapidSummary: [
        'Nitration & Halogenation show **NO C–H/C–D isotope effect** ($k_H/k_D \\approx 1$, since step 2 $\\sigma$-complex formation is slow RDS), whereas **Sulfonation shows $k_H > k_D$**!',
      ],
    },
    {
      id: 'mod-14-5-5',
      code: '5.5',
      title: 'Friedel–Crafts Alkylation vs Acylation Traps & Failures',
      shortTitle: 'Friedel–Crafts Traps',
      priority: 'Very High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Reacting benzene with **$\\ce{R-Cl}$ + anhyd. $\\ce{AlCl3}$** (**Friedel–Crafts Alkylation**) forms carbocations that suffer **TWO major flaws**: (1) **polyalkylation** (alkyl group activates the ring faster!) and (2) **carbocation rearrangement** (`1-chloropropane` rearranges $1^\\circ \\to 2^\\circ$ giving **isopropylbenzene (cumene)** cleanly!). **Friedel–Crafts Acylation ($\\ce{RCOCl / AlCl3}$)** stops cleanly at **mono-acylated ketone** with **no rearrangement**!',
      traps: [
        {
          id: 'trap-14-5-5',
          trap: 'Trying Friedel–Crafts alkylation/acylation on **Nitrobenzene**, **Benzoic acid**, **Aniline**, or using **Chlorobenzene / Vinyl chloride** as alkylating agent.',
          correction: '1. Strongly deactivated $-\\ce{NO2}$ / $-\\ce{COOH}$ rings fail completely (in fact nitrobenzene serves as the **inert solvent**!). 2. **Aniline ($\\ce{PhNH2}$)** acid–base coordinates directly with Lewis acid $\\ce{AlCl3}$ forming insoluble salt $\\ce{PhNH2+AlCl3-}$, which turns into a strongly deactivating meta director! 3. Aryl/vinyl halides ($\\ce{C_{sp2}-Cl}$) have partial double-bond strength and **never** ionise with $\\ce{AlCl3}$!',
        },
      ],
      rapidSummary: [
        'Need pure *n*-propylbenzene? Run **Friedel–Crafts Acylation** ($\\ce{CH3CH2COCl/AlCl3} \\to$ propiophenone), then reduce `C=O` $\\to$ `CH₂` via **Clemmensen / Wolff–Kishner**!',
      ],
    },
    {
      id: 'mod-14-5-6',
      code: '5.6',
      title: 'EAS Directives, Side-Chain Oxidation & BHC / Gammexane Additions',
      shortTitle: 'Directives & Exhaustive Reactions',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Electron-releasing groups ($+R$ / $+I$: $-\\ce{NH2, -OH, -OR, -NHCOCH3, -CH3}$) activate benzene and steer EAS cleanly **ortho & para**; electron-withdrawing groups ($-R$ / $-I$: $-\\ce{NO2, -CN, -CHO, -COOH, -SO3H}$) deactivate benzene and leave **meta** least destabilised. Under harsh heat/UV/Ni, benzene CAN break aromaticity to undergo **exhaustive addition**!',
      chemicalEquations: [
        {
          id: 'eq-14-5-6',
          title: 'Exhaustive Benzene Chlorination (BHC) & Alkylated Ring Oxidation',
          ce: 'C6H6 + 3Cl2 ->[\\text{UV, }500\\text{ K}] C6H6Cl6\\text{ (BHC/Gammexane)}; \\qquad C6H6 + 3H2 ->[Ni, \\Delta] C6H12\\text{ (Cyclohexane)}',
          note: 'Hot alkaline KMnO4 oxidises ANY alkyl side chain with ≥1 benzylic H (methyl, ethyl, isopropyl!) cleanly down to Benzoic Acid!',
        },
      ],
      rapidSummary: [
        'Benzene + $3\\,\\ce{Cl2}$ (excess + dark + anhyd. $\\ce{AlCl3}$) = **Hexachlorobenzene ($\\ce{C6Cl6}$, substitution)**; vs Benzene + $3\\,\\ce{Cl2}$ (UV, $500\\text{ K}$) = **BHC / Gammexane ($\\ce{C6H6Cl6}$, addition)**!',
      ],
    },
  ],
  masterSummary: [
    'Benzene has equal $139\\text{ pm}$ C–C links and $\\approx 150\\text{ kJ mol}^{-1}$ resonance energy.',
    'Halogens ($-\\ce{Cl, -Br}$) are net **ring-deactivating** yet **$o/p$-directing**; aniline/nitrobenzene fail Friedel–Crafts.',
    'Benzene + $\\ce{Cl2/AlCl3}$ (dark) runs EAS, whereas $\\ce{Cl2}$ + UV ($500\\text{ K}$) gives hexachlorocyclohexane (BHC).',
  ],
  revisionChecklist: [
    'Predict Hückel classification for cyclopropenyl cation, Cp⁻, COT, furan, and pyridine.',
    'Trace why `Benzene + n-PrCl + AlCl₃` forms isopropylbenzene (cumene) cleanly instead of *n*-propylbenzene.',
  ],
};
