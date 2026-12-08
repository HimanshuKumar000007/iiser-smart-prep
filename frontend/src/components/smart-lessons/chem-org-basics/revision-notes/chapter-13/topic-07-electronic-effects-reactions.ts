import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_07_ELECTRONIC_EFFECTS_REACTIONS: ChemTopicData = {
  id: 'ch13-topic-07',
  number: 7,
  title: 'Electronic Effects ($I, E, R, H$), Reaction Types & Acid–Base Trends',
  shortTitle: 'Electronic Effects',
  priority: 'Very High',
  estimatedMinutes: 22,
  recommendedModulesLabel: '5 Modules (7.1–7.5)',
  syllabusCoverage: [
    'Inductive Effect ($+I / -I$) Distance Decay vs Electromeric ($+E / -E$) Temporary Polarisation',
    'Resonance ($+R / -R$) Rules, Aromatic Ring Directives & Canonical Stability Hierarchy',
    'Hyperconjugation (Baker–Nathan No-Bond Resonance) & Carbocation/Alkene Heats of Hydrogenation',
    'Four Core Organic Reaction Types: Substitution, Addition, Elimination & Rearrangement',
    'Quantitative Acid–Base Strength ($pK_a$ / $pK_b$) Trends Including Ortho Effect & Gas vs Aqueous Amines',
  ],
  overviewSummary:
    'Unifies inductive, electromeric, resonance, and hyperconjugative displacement mechanisms alongside reaction classification and real IAT acid–base anomalies (haloarenes, ortho-benzoic acids, and aqueous amine order).',
  modules: [
    {
      id: 'mod-13-7-1',
      code: '7.1',
      title: 'Inductive ($+I / -I$) vs Temporary Electromeric ($+E / -E$)',
      shortTitle: 'Inductive & Electromeric',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'The **Inductive Effect ($I$)** permanently polarises $\\sigma$-bonds whenever electronegativity differs along a saturated chain and attenuates rapidly, becoming negligible beyond **C-3 / C-4**. In contrast, the **Electromeric Effect ($E$)** is a **temporary**, complete $\\pi$-pair transfer observed ONLY in the presence of an attacking reagent.',
      diagrams: ['org-electronic-effects-hyperconj'],
      diagramCaptions: {
        'org-electronic-effects-hyperconj': 'Side-by-side rules and group series for Inductive (I), Electromeric (E), Resonance (R/M), and Hyperconjugation (H).',
      },
      keyPoints: [
        {
          id: 'kp-13-7-1a',
          text: '**$-I$ Series:** $\\ce{-NF3+ > -NR3+ > -NO2 > -SO3H > -CN > -CHO > -COOH > -F > -Cl > -Br > -I > -OR > -OH > -C#CH > -NH2 > -C6H5 > H}$.',
        },
        {
          id: 'kp-13-7-1b',
          text: '**$+I$ Alkyl Series:** $\\ce{-C(CH3)3 > -CH(CH3)2 > -CH2CH3 > -CH3 > -D > -H}$ (note heavier isotope D pushes $\\sigma$-density marginally more than H!).',
        },
        {
          id: 'kp-13-7-1c',
          text: '**$+E$ vs $-E$:** When $\\pi$-electrons shift **towards** the atom receiving the reagent (e.g. $\\ce{H+}$ adding to alkene), it is **$+E$**; when they move **away** to the more electronegative atom (e.g. $\\ce{CN-}$ attacking carbonyl $\\ce{>C=O}$), it is **$-E$**!',
        },
      ],
      rapidSummary: [
        '$I, R, H$ operate permanently in the ground state; $E$ vanishes the instant the reagent departs.',
      ],
    },
    {
      id: 'mod-13-7-2',
      code: '7.2',
      title: 'Resonance ($+R / -R$) Rules & Canonical Contributor Stability',
      shortTitle: 'Resonance Rules',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        '**Resonance ($R$ / Mesomeric)** delocalises $\\pi$ or lone-pair electrons through conjugated $p$-orbitals **without losing magnitude over distance**. Real molecules are fixed **resonance hybrids** possessing lower energy (**resonance energy**) than any single hypothetical Lewis contributor.',
      tables: [
        {
          title: 'Canonical Form Stability Evaluation Order',
          headers: ['Rank Rule', 'Most Stable', 'Less Stable Example'],
          rows: [
            { cells: ['1. Max covalent bonds & Full Octets', 'Acetyl cation $\\ce{CH3-C#O+}$ ($8\\,e^-$ C & O!)', '$\\ce{CH3-C+=O}$ ($6\\,e^-$ C)'] },
            { cells: ['2. Neutral vs Charge-Separated', 'Uncharged $2\\pi$ / aromatic contributor', 'Dipolar zwitterionic contributor'] },
            { cells: ['3. Negative charge on higher EN atom', '$\\ce{CH2=CH-O-}$ (charge on O)', '$\\ce{-CH2-CH=O}$ (charge on C)'] },
            { cells: ['4. Least charge separation & no like-charge neighbours', 'Opposite charges adjacent', 'Wide separation or adjacent $++/--$'] },
          ],
        },
      ],
      keyPoints: [
        {
          id: 'kp-13-7-2a',
          text: '**Haloarene Dichotomy (`–Cl`, `–Br`, `–I`):** Halogens pull electrons more via **$-I > +R$** (deactivating the benzene ring overall), yet **$+R$ lone-pair donation selectively enriches ortho & para carbons**, keeping them **ortho/para-directing**!',
        },
      ],
      rapidSummary: [
        'Canonical atoms NEVER move; resonance hybrid is NOT an oscillating equilibrium; $-\\ce{NO2}$ exerts $-R & -I$ (meta director).',
      ],
    },
    {
      id: 'mod-13-7-3',
      code: '7.3',
      title: 'Hyperconjugation ($\\sigma$-$p$ / $\\sigma$-$\\pi^*$ Overlap) & Reverse Effect',
      shortTitle: 'Hyperconjugation',
      priority: 'Very High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        '**Hyperconjugation** is a permanent orbital interaction overlapping filled **$\\alpha$-C–H $\\sigma$-bonds** with an adjacent empty **$2p$ orbital** (carbocation), half-filled $p$ (free radical), or antibonding **$\\pi^*$ orbital** (alkene / toluene). More $\\alpha$-H hydrogens produce more no-bond canonical forms and stronger thermodynamic stability!',
      interactiveTool: 'electronic-hyperconjugation-lab',
      keyPoints: [
        {
          id: 'kp-13-7-3a',
          text: '**Alkene Stability & Heat of Hydrogenation ($\\Delta H_{\\text{hyd}}$):** 2,3-dimethylbut-2-ene ($12\\,\\alpha\\text{-H}$) > 2-methylbut-2-ene ($9$) > *trans*-but-2-ene ($6$, lower steric clash than *cis*) > *cis*-but-2-ene ($6$) > but-1-ene ($2$). Higher stability $\\implies$ **smaller** $|\\Delta H_{\\text{hyd}}|$!',
        },
        {
          id: 'kp-13-7-3b',
          text: '**Baker–Nathan / Reverse Order:** $\\ce{-CD3}$ exhibits weaker hyperconjugation than $\\ce{-CH3}$ ($\\ce{C-D}$ bond is stronger with lower zero-point energy than $\\ce{C-H}$), whereas $-\\ce{CCl3}$ exhibits **reverse hyperconjugation** pulling $\\pi$-density meta on benzene!',
          isExtension: true,
        },
      ],
      rapidSummary: [
        'Hyperconjugation requires $\\ge 1$ $sp^3$ **$\\alpha$-H** adjacent to $sp^2$ C; explains propene dipole ($0.37\\text{ D}$) & shorter C–C single bond ($149\\text{ pm}$).',
      ],
    },
    {
      id: 'mod-13-7-4',
      code: '7.4',
      title: 'Classification of Organic Reactions (Sub / Add / Elim / Rearr)',
      shortTitle: 'Reaction Types',
      priority: 'Core',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Organic transformations sort into four primary classes: **Substitution** ($\\sigma$ swap at saturated/aromatic C, e.g. $S_N 1/S_N 2/S_E\\text{Ar}$), **Addition** ($\\pi$ bond opens into two new $\\sigma$ bonds on alkenes/alkynes/carbonyls), **Elimination** (two groups leave adjacent carbons forming $\\pi$ bond), and **Rearrangement** (atom skeleton migration).',
      chemicalEquations: [
        {
          id: 'eq-13-7-4',
          title: 'Substitution vs Elimination Structural Balance',
          ce: 'CH3CH2Br + OH- ->[H2O] CH3CH2OH + Br- \\quad \\text{(Sub)}; \\qquad CH3CH2Br + alc.KOH ->[\\Delta] H2C=CH2 + KBr + H2O \\quad \\text{(Elim)}',
          note: 'Aqueous polar media favours nucleophilic substitution, while alcoholic heat drives β-elimination.',
        },
      ],
      rapidSummary: [
        'Addition decreases IHD by 1 ($\\pi \\to 2\\sigma$); Elimination increases IHD by 1 ($2\\sigma \\to \\pi$).',
      ],
    },
    {
      id: 'mod-13-7-5',
      code: '7.5',
      title: 'Quantitative Acid–Base ($pK_a / pK_b$) Predictions & Classic Exceptions',
      shortTitle: 'Acidity & Basicity',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'IISER Extension',
      conceptSnapshot:
        'Acid strength rises whenever **$-I / -R$ groups stabilise the conjugate base $\\ce{A-}$** (lower $pK_a$); base strength rises whenever **$+I / +R$ donate into a neutral nitrogen lone pair** — provided steric **inhibition of resonance (SIR)** or **aqueous solvation** does not invert the gas-phase trend!',
      tables: [
        {
          title: 'Classic IAT Acid–Base Benchmark Trends',
          headers: ['System', 'Verified Ranking', 'Governing Electronic + Solvation Driver'],
          rows: [
            { cells: ['Fluoro vs Trichloroacetic', '$\\ce{CF3COOH > CCl3COOH > HCOOH > CH3COOH}$', '$-I$ additive drop lowers conjugate carboxylate charge density'] },
            { cells: ['Benzoic Ortho Effect', '**$o$-Substituted Benzoic Acids > Benzoic Acid** (nearly ALWAYS!)', 'Bulky ortho group twists $\\ce{-COOH}$ out of ring resonance, stabilising ion & fighting +R deactivation ($o$-toluic > benzoic!)'] },
            { cells: ['Aqueous Methylamines ($298\\text{ K}$)', '**$\\ce{(CH3)2NH > CH3NH2 > (CH3)3N > NH3}$** ($2^\\circ > 1^\\circ > 3^\\circ$!)', 'Competition of $+I$ vs $\\ce{H}$-bond solvation of $\\ce{R3NH+}$; gas phase is $3^\\circ > 2^\\circ > 1^\\circ$!'] },
            { cells: ['Aqueous Ethylamines ($298\\text{ K}$)', '**$\\ce{(C2H5)2NH > (C2H5)3N > C2H5NH2 > NH3}$** ($2^\\circ > 3^\\circ > 1^\\circ$!)', 'Bulky ethyl $+I$ pushes $3^\\circ$ above $1^\\circ$, though $2^\\circ$ still leads overall solvation + $+I$'] },
          ],
        },
      ],
      rapidSummary: [
        'Aqueous $pK_b$ alert: Methyl = **$2^\\circ > 1^\\circ > 3^\\circ$**, Ethyl = **$2^\\circ > 3^\\circ > 1^\\circ$**, Ortho-benzoic = almost always stronger acid than *p/m/unsubstituted*!',
      ],
    },
  ],
  masterSummary: [
    'Priority order in resonance stability: Full octet & max covalent bonds > uncharged > − on EN atom > minimal separation.',
    'Haloarenes are net ring-deactivating (−I > +R) yet direct electrophiles to ortho & para positions (+R).',
    'Hyperconjugation explains alkene & 3° carbocation stability via number of α-hydrogens.',
  ],
  revisionChecklist: [
    'Contrast gas-phase amine basicity ($3^\\circ > 2^\\circ > 1^\\circ$) vs aqueous $\\ce{CH3}$ ($2^\\circ > 1^\\circ > 3^\\circ$) and $\\ce{C2H5}$ ($2^\\circ > 3^\\circ > 1^\\circ$).',
    'Explain why $\\ce{PhOH}$ ($pK_a \\approx 10$) dissolves in $\\ce{NaOH}$ but fails to liberate $\\ce{CO2}$ from $\\ce{NaHCO3}$, whereas picric acid and $\\ce{RCOOH}$ do!',
  ],
};
