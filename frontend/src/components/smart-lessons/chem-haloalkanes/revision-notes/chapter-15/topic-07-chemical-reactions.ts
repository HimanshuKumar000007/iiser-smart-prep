import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_07_CHEMICAL_REACTIONS: ChemTopicData = {
  id: 'ch15-topic-07',
  number: 7,
  title: 'Chemical Reactions: SN1/SN2, Ambident Nucleophiles, Chirality, Elimination, Grignard & Haloarenes',
  shortTitle: 'Chemical Reactions',
  priority: 'Very High',
  estimatedMinutes: 30,
  recommendedModulesLabel: '7 Modules (7.1–7.7)',
  syllabusCoverage: [
    'Nucleophilic Substitution: **Bimolecular $S_N2$** (Backside Inversion, 1-Step) vs **Unimolecular $S_N1$** (Carbocation, 2-Step)',
    'Ambident Nucleophiles: **$\\ce{KCN}$ (Nitrile) vs $\\ce{AgCN}$ (Isocyanide)** and **$\\ce{KNO2}$ (Nitrite) vs $\\ce{AgNO2}$ (Nitro)**',
    'Optical Isomerism & Stereochemistry: Chirality, Polarimetry ($[\\alpha]$), Enantiomeric Excess, Walden Inversion vs Racemisation',
    'Dehydrohalogenation ($\\beta$-Elimination / Zaitsev Rule) & $S_N$ vs $E2$ Competition',
    'Reactions with Metals: **Grignard ($\\ce{RMgX}$, Anhydrous Ether Trace-Water Hazard)**, Wurtz, Wurtz–Fittig & Fittig',
    'Haloarene Inertness in Mild $S_N$ vs Harsh **Dow Process ($623\\text{ K}, 300\\text{ atm}$)** & **$o/p$-Nitro $S_N\\text{Ar}$ Activation**',
    'Electrophilic Aromatic Substitution of Haloarenes: **$-I > +R$ Rate Deactivation vs $+R$ $o/p$-Directing**',
  ],
  overviewSummary:
    'The high-weight heart of Chapter 15: masters SN1 vs SN2 kinetics/stereochemistry, ionic vs covalent ambident traps, polarimetry math, Zaitsev E2 elimination, moisture-sensitive Grignard reagents, and haloarene SNAr activation.',
  modules: [
    {
      id: 'mod-15-7-1',
      code: '7.1',
      title: 'Nucleophilic Substitution Mechanics: $S_N2$ Concerted Inversion vs $S_N1$ Carbocation',
      shortTitle: 'SN2 vs SN1 Kinetics',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        '**$S_N2$ (Substitution Nucleophilic Bimolecular)** proceeds in a **single concerted transition state** (no intermediate!): rate $= k[\\ce{R-X}][\\ce{Nu-}]$. Backside attack forces steric sensitivity: **$1^\\circ > 2^\\circ > 3^\\circ$** (methyl fastest; bulky *tert*-butyl blocked; neopentyl also sluggish!). **$S_N1$ (Unimolecular)** occurs in **two steps**: slow rate-determining $\\ce{C-X}$ ionisation forming a **planar $sp^2$ carbocation**, followed by rapid nucleophile capture ($\\text{Rate} = k[\\ce{R-X}]$). Reactivity tracks carbocation stability: **Benzylic/Allylic/$3^\\circ > 2^\\circ > 1^\\circ > \\ce{CH3X}$**!',
      diagrams: ['hx-sn2-vs-sn1-coordinates'],
      diagramCaptions: {
        'hx-sn2-vs-sn1-coordinates': 'Single-peak SN2 umbrella inversion vs two-step SN1 carbocation intermediate + kinetic reactivity orders.',
      },
      interactiveTool: 'sn1-sn2-ambident-predictor-lab',
      tables: [
        {
          title: 'Head-to-Head Comparison: $S_N2$ vs $S_N1$',
          headers: ['Feature', '$S_N2$ Mechanism', '$S_N1$ Mechanism'],
          rows: [
            { cells: ['Rate Law & Molecularity', '$\\text{Rate} = k[\\ce{RX}][\\ce{Nu-}]$, 2nd order', '$\\text{Rate} = k[\\ce{RX}]$, 1st order'] },
            { cells: ['Steps & Intermediate', '1 concerted step, pentacoordinate TS (No C⁺)', '2 steps, planar $sp^2$ carbocation ($R^+$) intermediate'] },
            { cells: ['Alkyl Reactivity', '$\\ce{CH3X} > 1^\\circ > 2^\\circ \\gg 3^\\circ$ (Sterics rule)', '$3^\\circ \\approx \\text{Allyl/Benzyl} > 2^\\circ \\gg 1^\\circ$ (R⁺ stability rules)'] },
            { cells: ['Solvent & Nucleophile', 'Polar **aprotic** (DMSO, acetone) + Strong $\\ce{Nu-}$', 'Polar **protic** ($\\ce{H2O, EtOH}$) + Weak/solvolytic $\\ce{Nu}$'] },
            { cells: ['Stereochemical Outcome', '100% **Walden Inversion** (umbrella flip)', '**Racemisation** (+ slight inversion via tight ion pair)'] },
          ],
        },
      ],
      rapidSummary: [
        'Leaving group accelerates **BOTH** $S_N1$ & $S_N2$: **$\\ce{R-I} > \\ce{R-Br} > \\ce{R-Cl} \\gg \\ce{R-F}$**; Allylic & Benzylic excel in **BOTH**!',
      ],
    },
    {
      id: 'mod-15-7-2',
      code: '7.2',
      title: 'Ambident Nucleophiles: $\\ce{KCN}$ vs $\\ce{AgCN}$ and $\\ce{KNO2}$ vs $\\ce{AgNO2}$',
      shortTitle: 'Ambident Reagents',
      priority: 'Very High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        '**Ambident nucleophiles** carry **two nucleophilic donor atoms** (e.g. $\\ce{^-:C#N:}$ and $\\ce{^-:O-N=O}$). **Ionic salts ($\\ce{KCN, NaCN, KNO2}$)** dissociate completely, exposing the negatively charged harder/more nucleophilic site ($\\ce{C}$ in $\\ce{CN-}$, $\\ce{O}$ in $\\ce{NO2-}$) to produce **alkyl cyanides ($\\ce{R-CN}$)** and **alkyl nitrites ($\\ce{R-O-N=O}$)**. Conversely, **covalent silver salts ($\\ce{AgCN, AgNO2}$)** keep $\\ce{Ag}$ bonded to $\\ce{C}$ or $\\ce{O}$, forcing nucleophilic attack strictly through the **free nitrogen lone pair** to form **isocyanides ($\\ce{R-NC}$)** and **nitroalkanes ($\\ce{R-NO2}$)**!',
      chemicalEquations: [
        {
          id: 'eq-15-7-2',
          title: 'Contrasting Ambident Selectivity of Cyanide & Nitrite Salts',
          ce: 'R-X + KCN -> R-CN; \\quad R-X + AgCN -> R-NC; \\qquad R-X + KNO2 -> R-ONO; \\quad R-X + AgNO2 -> R-NO2',
        },
      ],
      traps: [
        {
          id: 'trap-15-7-2',
          trap: 'Writing $\\ce{R-CN}$ for $\\ce{AgCN}$ or $\\ce{R-NO2}$ for $\\ce{KNO2}$.',
          correction: '**K** pairs cleanly to **C** ($\\ce{R-CN}$) or **O** ($\\ce{R-O-N=O}$); **Ag** covalently blocks C/O so **Nitrogen** always attacks yielding **$\\ce{R-NC}$** and **$\\ce{R-NO2}$**!',
        },
      ],
      rapidSummary: [
        'Shortcut: **$\\ce{KCN -> -CN}$**, **$\\ce{AgCN -> -NC}$**; **$\\ce{KNO2 -> -ONO}$**, **$\\ce{AgNO2 -> -NO2}$**!',
      ],
    },
    {
      id: 'mod-15-7-3',
      code: '7.3',
      title: 'Optical Activity, Chirality, Enantiomers & Polarimetry Math',
      shortTitle: 'Chirality & Polarimetry',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'A tetrahedral carbon bonded to **four different groups** is an **asymmetric (chiral) carbon**; molecules lacking a plane/centre of symmetry are **chiral** and exist as non-superimposable mirror-image **enantiomers** ($+$ dextrorotatory / $-$ laevorotatory) with identical bp, mp, and solubility yet opposite plane-polarised light rotation. An equimolar ($50:50$) mixture has zero net rotation (**racemic mixture**, $(\\pm)$ or $(dl)$). **$S_N2$** produces **complete inversion**, whereas **$S_N1$** planar carbocation capture leads predominantly to **racemisation**.',
      formulas: [
        {
          id: 'fm-15-7-3',
          title: 'Specific Rotation & Optical Purity (Enantiomeric Excess)',
          latex: '[\\alpha]^T_\\lambda = \\frac{\\alpha_{\\text{obs}}}{l\\,(\\text{dm}) \\times c\\,(\\text{g mL}^{-1})}, \\qquad \\%\\text{ ee} = \\left|\\frac{\\alpha_{\\text{mix}}}{[\\alpha]_{\\text{pure}} \\cdot l \\cdot c}\\right| \\times 100\\%',
          symbols: 'Careful on units: path length $l$ is in **decimetres** ($10\\text{ cm} = 1\\text{ dm}$), concentration $c$ in $\\text{g mL}^{-1}$!',
          condition: '$S_N2$ preserves enantiomeric excess with inverted sign; $S_N1$ flattens $\\text{ee} \\to 0$ (racemic) via flat carbocation.',
        },
      ],
      interactiveTool: 'polarimetry-enantiomeric-lab',
      rapidSummary: [
        '**$S_N2$** = **Inversion**; **$S_N1$** = **Racemisation**; **Retention** leaves spatial configuration untouched (e.g., breaking an adjacent bond not on chiral C, or neat $\\ce{SOCl2}$ $S_Ni$).',
      ],
    },
    {
      id: 'mod-15-7-4',
      code: '7.4',
      title: '$\\beta$-Elimination (Dehydrohalogenation): Zaitsev Rule & $S_N$ vs $E2$ Switch',
      shortTitle: 'Zaitsev Elimination (E2)',
      priority: 'Very High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Heating a haloalkane carrying a $\\beta$-hydrogen with **alcoholic $\\ce{KOH}$ / ethoxide** triggers concerted **anti-periplanar $\\beta$-elimination ($E2$)** yielding an alkene! When two alkenes can form, **Zaitsev’s (Saytzeff) rule** predicts the **more highly alkylated (more stable) alkene dominates** ($\\text{2-bromopentane} \\to 81\\%$ **pent-2-ene** vs $19\\%$ pent-1-ene). Remember the solvent/base switch: **aqueous KOH $\\to$ Substitution ($S_N$ alcohol)**; **alcoholic KOH / heat $\\to$ Elimination (alkene)**; bulky $3^\\circ$ alkoxides ($\\ce{t-BuO-}$) favour **Hofmann (less substituted)** alkene or $E2$ even on $1^\\circ$/$2^\\circ$ halides!',
      chemicalEquations: [
        {
          id: 'eq-15-7-4',
          title: 'Zaitsev Dehydrohalogenation of 2-Bromopentane',
          ce: 'CH3-CH2-CH2-CH(Br)-CH3 ->[\\text{alc. KOH, }\\Delta] CH3-CH2-CH=CH-CH3\\;(81\\%) + CH3-CH2-CH2-CH=CH2\\;(19\\%)',
        },
      ],
      rapidSummary: [
        '**Alc. KOH + $\\Delta$**: Elimination rate **$3^\\circ > 2^\\circ > 1^\\circ$** (forms more substituted **Zaitsev** alkene unless bulky $\\ce{t-BuO-}$ forces Hofmann!).',
      ],
    },
    {
      id: 'mod-15-7-5',
      code: '7.5',
      title: 'Reaction with Metals: Grignard Reagents ($\\ce{RMgX}$), Wurtz, Wurtz–Fittig & Fittig',
      shortTitle: 'Grignard & Metal Couplings',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Treating haloalkanes with magnesium turnings in **strictly dry (anhydrous) diethyl ether** synthesises **Grignard reagents ($\\ce{R^{\\delta-}-Mg^{\\delta+}X}$)**, reversing carbon’s normal electrophilic polarity (*umpolung*) into a powerful **carbanion nucleophile AND strong base**! Consequently, even **trace moisture, alcohols, carboxylic acids, primary/secondary amines, or terminal alkynes** instantly protonate $\\ce{RMgX}$ into the corresponding alkane ($\\ce{RH}$)! Coupling haloalkanes with **Na / dry ether** yields symmetrical **Wurtz** alkanes; pairing **aryl halide + alkyl halide + Na** is **Wurtz–Fittig** (gives alkylarene); pairing **2 Ar–X + Na** is **Fittig** (gives diphenyl)!',
      diagrams: ['hx-elimination-grignard-couplings'],
      diagramCaptions: {
        'hx-elimination-grignard-couplings': 'Aqueous SN vs Alcoholic Zaitsev E2 switch, anhydrous Grignard Umpolung reactivity, and Na couplings (Wurtz/Wurtz-Fittig/Fittig).',
      },
      chemicalEquations: [
        {
          id: 'eq-15-7-5',
          title: 'Grignard Formation, Protonolysis & Ar/R Na Couplings',
          ce: 'R-Br + Mg ->[\\text{dry ether}] R-MgBr ->[\\text{H2O / ROH / R-NH2}] R-H + Mg(OH)Br',
          note: 'Wurtz-Fittig: Ar-X + 2Na + R-X ->[dry ether] Ar-R + 2NaX; Fittig: 2 Ar-X + 2Na ->[dry ether] Ar-Ar + 2NaX.',
        },
      ],
      traps: [
        {
          id: 'trap-15-7-5',
          trap: 'Preparing a Grignard reagent from $\\ce{HO-CH2-CH2-Br}$ directly or running $\\ce{RMgX}$ synthesis in wet ether.',
          correction: 'Any **active proton ($\\ce{-OH, -NH, -SH, -COOH, -C#CH}$)** in the solvent OR within the same substrate immediately destroys $\\ce{RMgX}$!',
        },
      ],
      rapidSummary: [
        'Grignard glassware must be bone-dry because **$\\ce{RMgX}$ reacts explosively/quantitatively with any active-H proton donor** yielding $\\ce{R-H}$!',
      ],
    },
    {
      id: 'mod-15-7-6',
      code: '7.6',
      title: 'Why Haloarenes Resist Mild $S_N$ & How Nitro Groups Unlock $S_N\\text{Ar}$',
      shortTitle: 'Haloarene Inertness & SNAr',
      priority: 'Very High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Aryl halides are **extraordinarily unreactive** toward nucleophilic substitution for four synergistic reasons: **(1) $+R$ resonance** bestows partial double-bond character on $\\ce{C-X}$ ($169\\text{ pm}$ vs $178\\text{ pm}$); **(2) $sp^2$ carbon** holds electrons tighter, resisting heterolysis; **(3) extreme phenyl cation instability** blocks $S_N1$; **(4) $\\pi$-cloud electrostatic repulsion** blocks backside $S_N2$! Therefore chlorobenzene requires **Dow’s severe conditions ($\\ce{NaOH}$, $623\\text{ K}$, $300\\text{ atm}$)** to give phenol. Yet placing strong electron-withdrawing **$\\ce{-NO2}$ groups strictly at *ortho* and *para*** stabilises the anionic **Meisenheimer intermediate**, plummeting hydrolysis temperature stepwise: $1\\;\\ce{NO2}$ ($443\\text{ K}$) $\\to 2\\;\\ce{NO2}$ ($368\\text{ K}$) $\\to 3\\;\\ce{NO2}$ (picryl chloride: **warm water alone, $323\\text{ K}$**)! Crucially, ***meta*-$\\ce{NO2}$ gives NO resonance stabilisation!**',
      diagrams: ['hx-haloarene-snar-directing'],
      diagramCaptions: {
        'hx-haloarene-snar-directing': 'Haloarene SN resistance, o/p-NO2 Meisenheimer SNAr activation vs dead meta-NO2, and -I/+R EAS directing rules.',
      },
      interactiveTool: 'snar-nitro-activator-lab',
      rapidSummary: [
        'Dow **623 K/300 atm** $\\to$ *p*-nitro **443 K** $\\to$ 2,4-dinitro **368 K** $\\to$ 2,4,6-trinitro (**warm $\\ce{H2O}$**); ***meta*-$\\ce{NO2}$ cannot delocalise the carbanion**!',
      ],
    },
    {
      id: 'mod-15-7-7',
      code: '7.7',
      title: 'Electrophilic Aromatic Substitution (EAS) on Haloarenes: $-I > +R$ Paradox',
      shortTitle: 'Haloarene EAS Directing',
      priority: 'Very High',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Halogens present the classic EAS split personality: strongly electronegative halogens pull $\\sigma$-electrons away (**$-I > +R$**), lowering total benzene ring $\\pi$-density so haloarenes react **SLOWER than benzene (ring-deactivating)**. Yet whenever an electrophile DOES attack, halogen’s $+R$ lone-pair donation selectively stabilises the **arenium $\\sigma$-complex at *ortho* and *para* positions** (**$o/p$-directing**, major *para* isomer due to minimal sterics in chlorination, nitration, sulfonation, and Friedel–Crafts acylation/alkylation)!',
      chemicalEquations: [
        {
          id: 'eq-15-7-7',
          title: 'Classic EAS Functionalisation of Chlorobenzene (*para* Major)',
          ce: 'C6H5Cl ->[\\text{HNO3 + H2SO4, }\\Delta] p\\text{-}ClC6H4NO2\\;(\\text{major}) + o\\text{-}ClC6H4NO2\\;(\\text{minor})',
          note: 'Same o/p preference holds for Cl2/FeCl3, conc. H2SO4, and CH3COCl/AlCl3 (Friedel-Crafts acylation gives 4-chloroacetophenone).',
        },
      ],
      rapidSummary: [
        'Golden Rule: **Rate** $\\leftarrow$ **$-I > +R$ (Deactivating)**; **Orientation** $\\leftarrow$ **$+R$ (*ortho*/*para*-directing, *para* major)**!',
      ],
    },
  ],
  masterSummary: [
    'Master SN2 (1°/CH3, polar aprotic, single TS inversion) vs SN1 (3°/allyl/benzyl, polar protic, planar carbocation racemisation) and ambident K/Ag switches.',
    'Recognise aqueous vs alcoholic KOH selectivity, bone-dry ether necessity for RMgX, Fittig/Wurtz-Fittig couplings, o/p-NO2 SNAr activation, and halogen −I/+R EAS.',
  ],
  revisionChecklist: [
    'Predict whether KCN/AgCN or KNO2/AgNO2 produces C-, N-, or O-bonded products on bromoethane.',
    'Explain why m-chloronitrobenzene resists warm NaOH while o/p-nitrochlorobenzene hydrolyses readily.',
  ],
};
