import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_02_PROTEINS: ChemTopicData = {
  id: 'ch19-topic-02',
  number: 2,
  title: 'Proteins: Amino Acids, Zwitterions (pI), Peptide Bonds & Structural Hierarchy',
  shortTitle: 'Proteins & Amino Acids',
  priority: 'Very High',
  estimatedMinutes: 14,
  recommendedModulesLabel: '4 Modules (2.1 – 2.4)',
  syllabusCoverage: [
    'α-Amino Acids: Neutral, Acidic & Basic Classification, L-Configuration & Glycine Achiral Exception',
    'Essential (10 Dietary) vs Non-Essential Amino Acids',
    'Dipolar Zwitterion Ions, Amphoteric Electrophoresis & Isoelectric Point (pI) Calculation',
    'Planar Peptide Bonds, Fibrous vs Globular Proteins, 1°/2°/3°/4° Structure & Denaturation',
  ],
  overviewSummary:
    'Synthesises α-amino acid stereochemistry, essential-residue lists, quantitative isoelectric point (pI) electrophoresis calculations, amide-resonance planarity in peptides, α-helix vs β-pleated H-bonding, and denaturation rules.',
  modules: [
    {
      id: 'mod-19-2-1',
      code: '2.1',
      title: '$\\alpha$-Amino Acid Classification, L-Config, Chirality & 10 Essential Amino Acids',
      shortTitle: 'Amino Acid Classes & L-Config',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Proteins hydrolyse solely into **$\\alpha$-amino acids** ($\\ce{R-CH(NH2)-COOH}$, except heterocyclic proline). Depending on the relative count of amino vs carboxyl groups, $\\alpha$-amino acids fall into **Neutral** (equal $\\ce{-NH2}$ & $\\ce{-COOH}$: Gly, Ala, Val, Leu, Ile), **Acidic** ($>1\\;\\ce{-COOH}$: Aspartic acid, Glutamic acid), and **Basic** ($>1\\;\\ce{-NH2}$: Lysine, Arginine, Histidine). Crucial stereochemistry checks: **Glycine ($\\text{R}=\\text{H}$)** is the **ONLY achiral (optically inactive)** proteinogenic amino acid! All other $19$ natural protein amino acids have an asymmetric $\\alpha$-carbon belonging to the **L-configuration** ($\\ce{-NH2}$ on the LEFT in standard Fischer projection). Ten **essential amino acids** cannot be synthesised by the human body and MUST come from diet: *Val, Leu, Ile, Lys, Met, Phe, Trp, Thr, Arg, His* (**PVT TIM HALL**).',
      tables: [
        {
          title: 'NCERT $\\alpha$-Amino Acid Classification & Key Exam Benchmarks',
          headers: ['Class', 'Side-Chain Feature', 'Classic NCERT Examples', 'Essential?', 'Optical / Chirality Note'],
          rows: [
            { cells: ['Neutral', '$1\\;\\ce{-NH2}, 1\\;\\ce{-COOH}$', '**Glycine** (H), **Alanine** ($\\ce{CH3}$), **Valine** ($i\\text{-Pr}$)', 'Val = YES; Gly/Ala = NO', '**Glycine ONLY is ACHIRAL!**'] },
            { cells: ['Acidic', 'Extra side-chain $\\ce{-COOH}$', 'Aspartic acid (Asp), **Glutamic acid (Glu)**', 'No (synthesised in body)', 'Lowest $\\text{pI}$ ($\\sim 2.8–3.2$)'] },
            { cells: ['Basic', 'Extra basic N group', '**Lysine (Lys)**, Arginine (Arg), Histidine (His)', 'Lys, Arg, His = Essential', 'Highest $\\text{pI}$ ($\\sim 7.6–10.8$)'] },
          ],
        },
      ],
      traps: [
        {
          id: 'trap-19-2-1',
          trap: 'Assuming all $20$ natural amino acids are optically active OR thinking natural proteins contain D-amino acids.',
          correction: '**Glycine ($\\ce{H2N-CH2-COOH}$)** lacks $4$ different groups on $\\alpha$-C and is **achiral/optically inactive**! All $19$ chiral protein amino acids possess **L-configuration** (note L-cysteine is *R* under CIP rules due to S priority, yet still L-config!).',
        },
      ],
      rapidSummary: [
        '**Glycine** is the ONLY achiral protein $\\alpha$-amino acid; all $19$ others are **L-configured**.',
        '**Acidic**: Asp, Glu; **Basic**: Lys, Arg, His; **10 Essential** = *PVT TIM HALL* (Phe, Val, Thr, Trp, Ile, Met, His, Arg, Leu, Lys).',
      ],
    },
    {
      id: 'mod-19-2-2',
      code: '2.2',
      title: 'Zwitterion Equilibria, High Melting Point & Isoelectric Point ($\\text{pI}$)',
      shortTitle: 'Zwitterions & pI Solver',
      priority: 'Very High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'In crystalline solid state and neutral aqueous solution, the acidic $\\ce{-COOH}$ transfers a proton internally to the basic $\\ce{-NH2}$, yielding an **internal dipolar salt called a zwitterion ($\\ce{^+H3N-CHR-COO-}$)**. Because opposite charges attract electrostatically like ionic crystals, amino acids are **colourless crystalline solids with high melting points (often decomposing)** and **soluble in water** yet insoluble in non-polar solvents. At low pH ($\\text{pH} < \\text{pI}$), amino acids protonate into **cations** migrating toward the **cathode ($-$)**; at high pH ($\\text{pH} > \\text{pI}$), they deprotonate into **anions** migrating toward the **anode ($+$)**; at the **isoelectric point ($\\text{pI}$)**, net charge is zero and the species does NOT move in an electric field (minimum solubility!). Compute $\\text{pI}$ by averaging the **two $\\text{p}K_a$ values bracketing the neutral zwitterion**.',
      diagrams: ['bio-amino-acid-zwitterion-pi'],
      diagramCaptions: {
        'bio-amino-acid-zwitterion-pi': 'Amphoteric pH equilibria controlling cation/zwitterion/anion dominance, electrophoresis drift, and exact pI formulas.',
      },
      interactiveTool: 'amino-acid-zwitterion-pi-lab',
      formulas: [
        {
          id: 'fm-19-2-2',
          title: 'Exact Isoelectric Point ($\\text{pI}$) Rules for Neutral, Acidic & Basic Amino Acids',
          latex: '\\text{pI}_{\\text{neutral}} = \\frac{\\text{p}K_{a1} + \\text{p}K_{a2}}{2}; \\qquad \\text{pI}_{\\text{acidic}} = \\frac{\\text{p}K_{a1} + \\text{p}K_R}{2}; \\qquad \\text{pI}_{\\text{basic}} = \\frac{\\text{p}K_R + \\text{p}K_{a2}}{2}',
          symbols: 'Glu ($\\text{p}K_{a1}\\;2.19, \\text{p}K_R\\;4.25$) $\\implies \\text{pI}=3.22$; Lys ($\\text{p}K_{a2}\\;8.95, \\text{p}K_R\\;10.53$) $\\implies \\text{pI}=9.74$.',
        },
      ],
      traps: [
        {
          id: 'trap-19-2-2',
          trap: 'Blindly averaging all three $\\text{p}K_a$ values divided by $3$, OR sending cations to the anode.',
          correction: 'NEVER divide by $3$! Always average the **two $\\text{p}K_a$ transitions flanking the neutral zwitterion**: the two lower $\\text{p}K_a$ values for acidic amino acids ($\\sim 3$), and the two higher $\\text{p}K_a$ values for basic amino acids ($\\sim 9.7$). Remember positive cations drift toward the **negative cathode**!',
        },
      ],
      rapidSummary: [
        '**Zwitterion** ($\\ce{^+H3N-CHR-COO-}$) explains salt-like high mp, water solubility, and amphoteric reactivity.',
        'Electrophoresis: $\\text{pH} < \\text{pI} \\implies +$ (**cathode**); $\\text{pH} > \\text{pI} \\implies -$ (**anode**); $\\text{pH} = \\text{pI} \\implies$ **stationary**!',
      ],
    },
    {
      id: 'mod-19-2-3',
      code: '2.3',
      title: 'Peptide Linkages, Polypeptide Math & Fibrous vs Globular Proteins',
      shortTitle: 'Peptides & Fibrous/Globular',
      priority: 'High',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Amide condensation between the $\\alpha$-$\\ce{COOH}$ of one amino acid and $\\alpha$-$\\ce{NH2}$ of another eliminates $\\ce{H2O}$ to form a **peptide bond ($\\ce{-CO-NH-}$)** carrying partial $\\ce{C=N}$ double-bond character that keeps the **peptide unit planar**. Joining $n$ amino acid residues consumes $n-1$ peptide links (e.g., Gly–Ala has $1$ peptide bond and is a *dipeptide*, NOT Gly+Ala = two separate molecules, and differs from constitutional isomer Ala–Gly!). A polypeptide exceeding **$>100$ residues** with molar mass **$>10,000\\text{ u}$** is called a **protein** (exception: **insulin** has $51$ amino acids yet behaves functionally as a protein!). By molecular shape, **fibrous proteins** (keratin in hair/wool/silk, myosin in muscles) stack parallel polypeptide chains via H- and disulfide bridges and are **insoluble in water**, whereas **globular proteins** (insulin, egg albumin) coil tightly into **water-soluble spheres**.',
      chemicalEquations: [
        {
          id: 'eq-19-2-3',
          title: 'Dipeptide Glycylalanine Formation & Resonance-Planar Peptide Linkage',
          ce: 'H2N-CH2-COOH + H2N-CH(CH3)-COOH ->[-H2O] H2N-CH2-CO-NH-CH(CH3)-COOH',
        },
      ],
      traps: [
        {
          id: 'trap-19-2-3',
          trap: 'Counting amino acid count incorrectly: calling a tripeptide “three peptide bonds” instead of “three amino acids joined by TWO peptide bonds”.',
          correction: 'A **$k$-peptide** contains **$k$ amino acid residues** connected by **$k - 1$ peptide bonds**! For example, Gly–Ala–Gly is a **tripeptide** holding **2 peptide bonds**.',
        },
      ],
      rapidSummary: [
        'A **$k$-peptide** contains **$k$ residues and $k-1$ planar peptide ($\\ce{-CO-NH-}$) bonds**.',
        '**Fibrous** (keratin, myosin): water-**insoluble** extended fibres. **Globular** (insulin, albumin): water-**soluble** spheres.',
      ],
    },
    {
      id: 'mod-19-2-4',
      code: '2.4',
      title: 'Protein $1^\\circ/2^\\circ/3^\\circ/4^\\circ$ Architecture & Denaturation Stability',
      shortTitle: 'Protein Structure & Denaturation',
      priority: 'Very High',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Protein structure advances through four levels: (1) **$1^\\circ$ Primary**: exact covalent sequence of amino acids from N-terminus to C-terminus; (2) **$2^\\circ$ Secondary**: regular local folding via backbone $\\ce{N-H \\cdots O=C}$ H-bonds forming either a right-handed **$\\alpha$-helix** (**intramolecular** H-bonding $n \\to n+4$) or stretched **$\\beta$-pleated sheets** (**intermolecular** H-bonding between parallel/antiparallel strands); (3) **$3^\\circ$ Tertiary**: overall 3D spatial folding stabilised by H-bonds, **disulfide ($\\ce{-S-S-}$) covalent linkages**, ionic salt bridges, van der Waals, and hydrophobic forces; (4) **$4^\\circ$ Quaternary**: assembly of $\\ge 2$ folded polypeptide subunits (e.g., **haemoglobin** $\\alpha_2\\beta_2$). Subjecting a native protein to heat or extreme pH triggers **denaturation** (coagulation of boiled egg white; curdling of milk by lactic acid bacteria), which destroys **biological activity by unfolding $2^\\circ$ and $3^\\circ$ structures while leaving the covalent $1^\\circ$ sequence completely intact!**',
      diagrams: ['bio-protein-levels-enzymes'],
      diagramCaptions: {
        'bio-protein-levels-enzymes': '4 levels of protein organisation, intra- vs intermolecular H-bonds, denaturation preservation of 1°, and enzyme Ea drop.',
      },
      traps: [
        {
          id: 'trap-19-2-4',
          trap: 'Saying boiling an egg or adding acid breaks peptide bonds (destroying $1^\\circ$ structure) OR confusing $\\alpha$-helix vs $\\beta$-sheet H-bond type.',
          correction: 'Denaturation leaves **$1^\\circ$ primary peptide sequence intact** — it ONLY breaks weak $2^\\circ$ and $3^\\circ$ globule interactions! Note **$\\alpha$-helix** folds via **intramolecular** H-bonds, whereas **$\\beta$-pleated sheets** link strands via **intermolecular** H-bonds.',
        },
      ],
      rapidSummary: [
        '**$1^\\circ$** = covalent peptide sequence; **$2^\\circ$** = $\\alpha$-helix (**intramolecular** H) vs $\\beta$-sheet (**intermolecular** H).',
        '**$3^\\circ$** = S–S, H-bonds, ionic & vdW 3D fold; **$4^\\circ$** = multi-subunit packing.',
        '**Denaturation** unfolds **$2^\\circ$ & $3^\\circ$ ONLY** — **$1^\\circ$ structure stays untouched**!',
      ],
    },
  ],
  masterSummary: [
    'Glycine is the only achiral natural alpha-amino acid; all 19 others are L-configured.',
    'Zwitterions explain salt-like high melting points, water solubility, and pH-controlled electrophoresis around pI.',
    'A k-peptide contains k amino acid residues joined by k-1 planar -CONH- peptide links.',
    'Denaturation (boiled egg / curdled milk) disrupts 2° and 3° folding and kills activity while leaving 1° covalent sequence intact.',
  ],
  revisionChecklist: [
    'Recall all 10 essential amino acids plus acidic (Asp, Glu) and basic (Lys, Arg, His) examples.',
    'Calculate pI cleanly for neutral (~6.0), acidic (Glu 3.22), and basic (Lys 9.74) amino acids.',
    'Contrast alpha-helix intramolecular H-bonds against beta-pleated intermolecular H-bonds and state what survives denaturation.',
  ],
};
