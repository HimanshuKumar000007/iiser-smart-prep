import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_04_CHEMICAL_REACTIONS: ChemTopicData = {
  id: 'ch17-topic-04',
  number: 4,
  title: 'Chemical Reactions of Aldehydes & Ketones: Addition, Diagnostics, Aldol & Cannizzaro',
  shortTitle: 'Carbonyl Reactions',
  priority: 'Very High',
  estimatedMinutes: 30,
  recommendedModulesLabel: '7 Modules (4.1–4.7)',
  syllabusCoverage: [
    'Nucleophilic Addition Reactivity Order (**Methanal > Ethanal > Propanone > Benzaldehyde / Acetophenone**)',
    '$\\ce{HCN}$ Cyanohydrins, **$\\ce{NaHSO3}$ Bisulfite Separation** & Dry $\\ce{HCl}$ Hemiacetal / Acetal Protection',
    'Ammonia Derivatives ($\\ce{NH2-Z}$ at Optimal **pH ~3.5**, **2,4-DNP Orange Test**, Semicarbazide Selectivity)',
    'Deoxygenation Switch: **Clemmensen ($\\ce{Zn-Hg/HCl}$ Acid)** vs **Wolff–Kishner ($\\ce{NH2NH2/KOH}$ Base)**',
    'Diagnostic Redox & Haloform Tests: **Tollens’ Silver Mirror**, **Fehling’s ($\\ce{RCHO}$ Only!)** & **Iodoform ($\\ce{CH3CO-}$)**',
    '$\\alpha$-Hydrogen Enolates: **Aldol & Cross-Aldol Condensation** ($\\beta$-Hydroxy $\\to \\alpha,\\beta$-Enone)',
    '**Cannizzaro ($\\alpha$-H Free, $50\\%$ $\\ce{KOH}$)** & Cross-Cannizzaro + Ring *meta*-EAS',
  ],
  overviewSummary:
    'The high-weight heart of carbonyl chemistry: reactivity orders, pH ~3.5 Schiff/2,4-DNP condensation, acid- vs base-sensitive Clemmensen/Wolff–Kishner reduction, Tollens/Fehling/iodoform diagnostics, and Aldol vs Cannizzaro.',
  modules: [
    {
      id: 'mod-17-4-1',
      code: '4.1',
      title: 'Nucleophilic Addition Reactivity: Why Aldehydes Beat Ketones & Benzaldehyde',
      shortTitle: 'Addition Reactivity',
      priority: 'Very High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'A nucleophile attacks perpendicular (~$107^\\circ$ Bürgi–Dunitz) converting trigonal planar $sp^2$ $\\ce{C=O}$ into a tetrahedral **$sp^3$ alkoxide intermediate**. **Aldehydes beat ketones cleanly** for TWO converging reasons: **(1) Sterics**: two bulky R groups crowd the crowded tetrahedral adduct transition state; **(2) Electronics**: two $+I$ alkyl groups push electron density onto carbonyl carbon reducing its $\\delta+$ electrophilicity! Meanwhile **aromatic carbonyls ($\\ce{PhCHO}$)** slow dramatically because $+R$ benzene resonance donates $\\pi$-density right onto $\\ce{C=O}$!',
      diagrams: ['co-nucleophilic-addition-ph'],
      diagramCaptions: {
        'co-nucleophilic-addition-ph': 'Reactivity ranking (HCHO > CH3CHO > Me2CO > PhCOCH3), cyanohydrin/acetal adducts, and why NH2–Z condensation peaks at pH ~3.5.',
      },
      formulas: [
        {
          id: 'fm-17-4-1',
          title: 'Overall Carbonyl Electrophilic Reactivity Hierarchy',
          latex: '\\ce{HCHO} > \\ce{CH3CHO} > \\ce{CH3CH2CHO} > \\ce{CH3COCH3} > \\ce{PhCHO} > \\ce{PhCOCH3} > \\ce{PhCOPh}',
          symbols: 'Watch $\\ce{PhCHO}$ vs $\\ce{CH3COCH3}$: steric relief still leaves benzaldehyde competitive against bulky ketones like di-*t*-butyl ketone!',
        },
      ],
      rapidSummary: [
        'Rule of thumb: **smaller steric bulk + less $+I/+R$ donation = faster $\\ce{Nu-}$ attack** (**$\\ce{HCHO}$ fastest**)!',
      ],
    },
    {
      id: 'mod-17-4-2',
      code: '4.2',
      title: 'Key Carbonyl Adducts: Cyanohydrins, Bisulfite Purification & Acetals',
      shortTitle: 'HCN, NaHSO3 & Acetals',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        '**(1) $\\ce{HCN}$ (base-catalysed $\\ce{CN-}$)**: forms $\\alpha$-hydroxy nitriles (**cyanohydrins**, hydrolysing cleanly to $\\alpha$-hydroxy acids like lactic acid!). **(2) $\\ce{NaHSO3}$**: all aldehydes & sterically unhindered methyl ketones precipitate white crystalline bisulfite adducts; acid or alkali cleanly regenerates the pure carbonyl (classic separation from bulky non-methyl ketones!). **(3) Dry $\\ce{HCl}$ + Alcohols ($\\ce{ROH}$)** / Ethylene glycol: forms **hemiacetals $\\to$ stable cyclic/acyclic Acetals (Ketals)** which are **completely resistant to bases, $\\ce{RMgX}$, and $\\ce{LiAlH4}$** until cleaved back by dilute aqueous acid!',
      chemicalEquations: [
        {
          id: 'eq-17-4-2',
          title: 'Cyanohydrin Formation & Base-Proof Acetal Protection',
          ce: 'R2C=O + HCN ->[\\text{trace OH-}] R2C(OH)CN; \\qquad R-CHO + HOCH2CH2OH <=>[\\text{dry HCl}] R-CH(OCH2)2 + H2O',
        },
      ],
      rapidSummary: [
        'Use **Ethylene glycol / dry $\\ce{HCl}$** to mask ketones/aldehydes cleanly as cyclic ketals during **Grignard or $\\ce{LiAlH4}$** steps elsewhere on the molecule!',
      ],
    },
    {
      id: 'mod-17-4-3',
      code: '4.3',
      title: 'Condensation with $\\ce{NH2-Z}$ at Optimal pH ~3.5 (2,4-DNP & Semicarbazide)',
      shortTitle: 'NH2–Z & Optimal pH 3.5',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Ammonia derivatives ($\\ce{NH2-Z}$: hydroxylamine $\\to$ **oxime**, hydrazine $\\to$ **hydrazone**, **2,4-DNP $\\to$ bright orange/red Brady test precipitate**, semicarbazide $\\to$ **semicarbazone**) add across $\\ce{C=O}$ followed by acid-assisted $\\ce{H2O}$ loss producing $\\ce{>C=N-Z}$. Reactivity obeys a **sharp bell-shaped pH curve peaking near pH $3.0–4.5$**: too acidic ($<2$) protonates $\\ce{NH2-Z}$ into inactive $\\ce{NH3+-Z}$; too neutral/basic ($>5$) cannot expel $\\ce{-OH}$ from the tetrahedral intermediate! Furthermore, in **semicarbazide ($\\ce{H2N-NH-CO-NH2}$)**, ONLY the distal hydrazinic $-\\ce{NH2}$ reacts (the amide $-\\ce{NH2}$ lone pair is trapped in resonance with $\\ce{C=O}$!).',
      interactiveTool: 'carbonyl-adduct-ph-lab',
      traps: [
        {
          id: 'trap-17-4-3',
          trap: 'Saying 2,4-DNP turns orange with carboxylic acids/esters OR reacting semicarbazide through its amide $-\\ce{NH2}$.',
          correction: '**2,4-DNP** identifies true **aldehydes & ketones ONLY** (fails esters/acids/amides); **semicarbazide** attacks purely from the **$-\\ce{NH-NH2}$ end** (amide $\\ce{-NH2}$ is resonance-disabled!).',
        },
      ],
      rapidSummary: [
        'Optimal $\\text{pH} \\sim 3.5$ balances unprotonated free **$:\\ce{NH2-Z}$ nucleophile** with acid-activated **$\\ce{>C=OH+}$**!',
      ],
    },
    {
      id: 'mod-17-4-4',
      code: '4.4',
      title: 'Deoxygenation Choices ($\\ce{>C=O -> >CH2}$): Clemmensen vs Wolff–Kishner',
      shortTitle: 'Clemmensen vs Wolff',
      priority: 'Very High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Two classic methods strip carbonyl oxygen completely down to a $\\ce{-CH2-}$ methylene: **(1) Clemmensen reduction ($\\ce{Zn-Hg / conc. HCl}$)**: strongly **acidic** medium—destroys acid-sensitive alcohols ($S_N$/elimination!), alkenes, or acetals, YET **preserves base-sensitive esters or $\\ce{-Br}$ links**! **(2) Wolff–Kishner reduction ($\\ce{NH2NH2}$, then $\\ce{KOH}$ in ethylene glycol at $453–473\\text{ K}$)**: strongly **basic** medium—causes $E2$ on alkyl halides or hydrolyses esters, YET **preserves acid-sensitive $-\\ce{OH}$ alcohols, $\\ce{C=C}$, and acetals cleanly**! Contrast milder $\\ce{NaBH4/LiAlH4}$ which stop cleanly at alcohols ($\\ce{>CH-OH}$).',
      diagrams: ['co-clemmensen-wolff-diagnostics'],
      diagramCaptions: {
        'co-clemmensen-wolff-diagnostics': 'Acid-safe vs base-safe deoxygenation switches paired with Tollens’, Fehling’s, and Iodoform reactivity matrix.',
      },
      chemicalEquations: [
        {
          id: 'eq-17-4-4',
          title: 'Acidic Clemmensen vs Basic Wolff–Kishner Deoxygenation',
          ce: 'R2C=O ->[\\text{Zn-Hg / conc. HCl}] R2CH2; \\qquad R2C=O ->[\\text{1. NH2NH2, 2. KOH / Glycol, 473 K}] R2CH2 + N2 ^',
        },
      ],
      rapidSummary: [
        'Has **$-\\ce{OH}$**? Pick **Wolff–Kishner**! Has **$-\\ce{Br}$ / Ester**? Pick **Clemmensen**! Want **alcohol** instead? Pick **$\\ce{NaBH4}$**!',
      ],
    },
    {
      id: 'mod-17-4-5',
      code: '4.5',
      title: 'Lab Diagnostics: Tollens’ Silver Mirror, Fehling’s ($\\ce{RCHO}$ Only) & Iodoform',
      shortTitle: 'Tollens, Fehling, Iodoform',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Three indispensable qualitative IAT separators: **(1) Tollens’ Reagent ($\\ce{[Ag(NH3)2]+OH-}$, warm)**: oxidises **ALL aldehydes—both aliphatic AND aromatic benzaldehyde—to carboxylates**, depositing shiny **Silver Mirror ($\\ce{Ag \\downarrow}$)** (also positive for formic acid $\\ce{HCOOH}$ and $\\alpha$-hydroxy ketones!). **(2) Fehling’s Solution (alkaline $\\ce{Cu^2+}$ Tartrate)**: gentle oxidant reducing cleanly **to red-brown $\\ce{Cu2O \\downarrow}$ ONLY with ALIPHATIC aldehydes**—**aromatic benzaldehyde FAILS Fehling’s!** **(3) Haloform / Iodoform Test ($\\ce{I2 + aq. NaOH}$)**: produces **yellow $\\ce{CHI3 \\downarrow}$** strictly with **methyl ketones ($\\ce{CH3-CO-R}$)**, **ethanal ($\\ce{CH3CHO}$)**, and methyl secondary alcohols ($\\ce{CH3-CH(OH)-}$)!',
      interactiveTool: 'carbonyl-diagnostics-lab',
      rapidSummary: [
        '**Benzaldehyde** passes Tollens’ yet **FAILS Fehling’s**; **Ethanal ($\\ce{CH3CHO}$)** is the ONLY aldehyde testing positive across Tollens’, Fehling’s, AND Iodoform!',
      ],
    },
    {
      id: 'mod-17-4-6',
      code: '4.6',
      title: '$\\alpha$-Hydrogen Acidity: Aldol & Cross-Aldol Condensation',
      shortTitle: 'Aldol & Cross-Aldol',
      priority: 'Very High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Carbonyl electron-withdrawal ($-I + -R$) makes **$\\alpha$-hydrogens distinctly acidic ($\\text{p}K_a \\approx 17–20$)** because removing $\\alpha$-H yields a **resonance-stabilised enolate anion**! Thus any aldehyde/ketone possessing at least **ONE $\\alpha$-H** reacts with **dilute $\\ce{NaOH}$ ($293\\text{ K}$)** forming a **$\\beta$-hydroxy aldehyde (aldol) or $\\beta$-hydroxy ketone (ketol)**, which eliminates water cleanly on gentle warming producing a conjugated **$\\alpha,\\beta$-unsaturated enal/enone** ($2\\,\\ce{CH3CHO} \\to \\text{but-2-enal}$; $2\\,\\ce{CH3COCH3} \\to \\text{mesityl oxide}$). Heating two different $\\alpha$-H carbonyls builds **4 cross-aldol products**, whereas pairing a non-enolisable aldehyde (**$\\ce{PhCHO}$** or $\\ce{HCHO}$) with one enolisable partner gives a clean major enone (**Claisen–Schmidt**)!',
      diagrams: ['co-aldol-vs-cannizzaro'],
      diagramCaptions: {
        'co-aldol-vs-cannizzaro': 'Enolate Aldol condensation pathway (≥1 α-H) vs intermolecular hydride Cannizzaro disproportionation (0 α-H).',
      },
      rapidSummary: [
        'Diketones / keto-aldehydes undergo **intramolecular Aldol** preferentially closing strain-free **5- and 6-membered cyclic enones**!',
      ],
    },
    {
      id: 'mod-17-4-7',
      code: '4.7',
      title: 'Cannizzaro Self-Redox (Zero $\\alpha$-H), Cross-Cannizzaro & Ring *meta*-EAS',
      shortTitle: 'Cannizzaro & Meta-EAS',
      priority: 'Very High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Aldehydes lacking any **$\\alpha$-hydrogen** (**$\\ce{HCHO}$, benzaldehyde, $\\ce{(CH3)3C-CHO}$, furfural, chloral**) cannot form enolates; heated in **concentrated $50\\%$ alkali ($\\ce{KOH / NaOH}$)** they undergo self-oxidation–reduction (**Cannizzaro disproportionation** via direct hydride $\\ce{H-}$ shift!), yielding a **$1:1$ mixture of primary alcohol + carboxylic acid salt**! In **Cross-Cannizzaro** ($\\ce{HCHO + PhCHO}$), the MORE electrophilic aldehyde (**$\\ce{HCHO}$**) accepts $\\ce{OH-}$ and transfers $\\ce{H-}$—so **$\\ce{HCHO}$ ALWAYS oxidises to Formate ($\\ce{HCOO-}$)** while $\\ce{PhCHO}$ reduces cleanly to **Benzyl alcohol**! On aromatic rings, $-\\ce{CHO} / -\\ce{COR}$ strongly deactivate via $-R$ directing incoming EAS cleanly ***meta*** (**3-nitrobenzaldehyde**).',
      interactiveTool: 'aldol-cannizzaro-studio',
      chemicalEquations: [
        {
          id: 'eq-17-4-7',
          title: 'Self vs Cross-Cannizzaro Disproportionation (0 α-H Required)',
          ce: '2 HCHO + KOH ->[\\text{conc.}] CH3OH + HCOOK; \\qquad HCHO + PhCHO + KOH ->[\\text{conc.}] PhCH2OH + HCOOK',
        },
      ],
      rapidSummary: [
        '**No $\\alpha$-H + conc. $\\ce{KOH}$** = Cannizzaro! In cross-Cannizzaro with formaldehyde, **$\\ce{HCHO}$ ALWAYS becomes Formate ($\\ce{HCOO-}$)**!',
      ],
    },
  ],
  masterSummary: [
    'Reactivity HCHO > RCHO > R2CO > ArCOR parallels small sterics and high δ+; NH2–Z peaks cleanly at pH ~3.5.',
    'Ethanal is triple-positive (Tollens’, Fehling’s, Iodoform); Benzaldehyde fails Fehling’s; ≥1 α-H → Aldol while 0 α-H → Cannizzaro.',
  ],
  revisionChecklist: [
    'Pick Clemmensen vs Wolff–Kishner depending on acid-sensitive (–OH, acetal) vs base-sensitive (–Br, ester) functional groups.',
    'Explain why HCHO acts strictly as reducing agent forming HCOOK in Cross-Cannizzaro with Benzaldehyde.',
  ],
};
