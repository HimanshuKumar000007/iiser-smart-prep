import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_04_ALCOHOLS_AND_PHENOLS: ChemTopicData = {
  id: 'ch16-topic-04',
  number: 4,
  title: 'Alcohols and Phenols: Synthesis, H-Bonding, Acidity & Core Reactions',
  shortTitle: 'Alcohols & Phenols',
  priority: 'Very High',
  estimatedMinutes: 46,
  recommendedModulesLabel: '12 Modules (4.1–4.12)',
  syllabusCoverage: [
    'Preparations of Alcohols: Alkene Hydration ($\\ce{H+/H2O}$) vs Hydroboration–Oxidation (**Anti-Markovnikov Syn**)',
    'Carbonyl Reductions ($\\ce{NaBH4}$ vs $\\ce{LiAlH4}$) & Grignard ($\\ce{RMgX}$) $\\to 1^\\circ / 2^\\circ / 3^\\circ$ Alcohols',
    'Preparations of Phenols: Dow Process, Sulfonate Fusion, Diazonium & **Cumene Hydroperoxide** (Phenol + Acetone)',
    'Physical H-Bonding Trends & *o*-Nitrophenol (Steam-Volatile Chelate) vs *p*-Nitrophenol',
    'Acidity ($\\text{p}K_a$): $\\ce{ROH} < \\ce{H2O} < \\ce{ArOH}$, Metal $\\ce{Na/K/Al}$ Tests, $\\ce{NaOH}$ vs $\\ce{NaHCO3}$ & Nitro/Methyl Effects',
    'Alcohol Reactions: Esterification/Aspirin, Lucas Test, Conc. $\\ce{H2SO4}$ ($443\\text{ K}$ vs $413\\text{ K}$), PCC vs $\\ce{KMnO4}$ & **$\\ce{Cu / 573 K}$**',
    'Phenol Reactions: Bromination ($\\ce{CS2}$ vs $\\ce{H2O}$), Nitration/Picric Acid, **Kolbe**, **Reimer–Tiemann ($:\\ce{CCl2}$)**, $\\ce{Zn}$ Dust, $\\ce{Cr(VI)}$ & $\\ce{FeCl3}$',
  ],
  overviewSummary:
    'Covers the core organic chemistry of alcohols and phenols across preparations, intermolecular vs chelated H-bonding, quantitative pKa rankings, oxidation/dehydration selectivity, and named phenol transformations.',
  modules: [
    {
      id: 'mod-16-4-1',
      code: '4.1',
      title: 'Preparation of Alcohols I: Acid Hydration vs Hydroboration–Oxidation',
      shortTitle: 'Alkene to Alcohol',
      priority: 'Very High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Alkenes convert into two contrasting regioisomeric alcohols cleanly: **(1) Acid-catalysed hydration ($\\ce{H2O/H+}$)** generates a **carbocation intermediate**, giving **Markovnikov** alcohols along with potential **1,2-hydride/methyl rearrangements**! **(2) Hydroboration–Oxidation** treats alkene with **diborane ($\\ce{B2H6}$ in THF)** forming trialkylborane intermediate via concerted **syn anti-Markovnikov addition**, oxidised by **$\\ce{H2O2 / aq. NaOH}$** with **complete retention**—yielding pure terminal $1^\\circ$ alcohol WITHOUT any rearrangement!',
      diagrams: ['alc-hydration-hydroboration-grignard'],
      diagramCaptions: {
        'alc-hydration-hydroboration-grignard': 'Acid hydration (carbocation) vs Hydroboration-Oxidation (anti-Markovnikov syn) and Grignard carbonyl synthesis.',
      },
      chemicalEquations: [
        {
          id: 'eq-16-4-1',
          title: 'Propene Hydration vs Hydroboration–Oxidation Selectivity',
          ce: '3 CH3-CH=CH2 + (BH3)2 -> (CH3-CH2-CH2)3B ->[\\text{H2O2 / OH-}] 3 CH3CH2CH2OH + B(OH)3',
          note: 'Notice that H2O2/OH- supplies the –OH oxygen while BH3 delivers H syn onto the more substituted carbon.',
        },
      ],
      rapidSummary: [
        'Want **rearrangement-free anti-Markovnikov alcohol**? Always pick **Hydroboration–Oxidation** ($\\ce{BH3/THF}$, then $\\ce{H2O2/OH-}$)!',
      ],
    },
    {
      id: 'mod-16-4-2',
      code: '4.2',
      title: 'Preparation of Alcohols II: $\\ce{NaBH4}$ vs $\\ce{LiAlH4}$ & Grignard Carbonyl Routes',
      shortTitle: 'Reductions & Grignard',
      priority: 'Very High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        '**$\\ce{NaBH4}$** is a mild chemoselective hydride donor reducing **aldehydes ($1^\\circ$)** and **ketones ($2^\\circ$)** while leaving carboxylic acids, esters, and isolated $\\ce{C=C}$ double bonds untouched. Stronger **$\\ce{LiAlH4}$** reduces **aldehydes, ketones, carboxylic acids, and esters** efficiently (requires anhydrous ether + acid workup, too costly industrially so acids convert first to esters $\\to \\ce{H2/CuCr2O4}$ or catalyst). Simultaneously, **Grignard reagents ($\\ce{RMgX}$)** add nucleophilically across carbonyls: **Methanal ($\\ce{HCHO}$) $\\to 1^\\circ$ alcohol**, **higher aldehydes ($\\ce{R\\prime CHO}$) $\\to 2^\\circ$ alcohol**, and **ketones ($\\ce{R2C=O}$) or 2 equiv. + ester $\\to 3^\\circ$ alcohol**!',
      tables: [
        {
          title: 'Selective Reducing Agent & Grignard Matrix',
          headers: ['Carbonyl Substrate', '$\\ce{NaBH4}$ / $\\ce{H2O}$', '$\\ce{LiAlH4}$ (dry ether)', '$\\ce{RMgX}$ then $\\ce{H3O+}$'],
          rows: [
            { cells: ['Methanal ($\\ce{HCHO}$)', '$\\ce{CH3OH}$', '$\\ce{CH3OH}$', '**$1^\\circ$ Alcohol** ($\\ce{RCH2OH}$)'] },
            { cells: ['Aldehyde ($\\ce{R\\prime CHO}$)', '$1^\\circ$ Alcohol', '$1^\\circ$ Alcohol', '**$2^\\circ$ Alcohol** ($\\ce{RR\\prime CHOH}$)'] },
            { cells: ['Ketone ($\\ce{R\\prime COR\\prime\\prime}$)', '$2^\\circ$ Alcohol', '$2^\\circ$ Alcohol', '**$3^\\circ$ Alcohol**'] },
            { cells: ['Carboxylic Acid / Ester', '**No Reaction** (NaBH₄ safe!)', '$1^\\circ$ Alcohol ($\\ce{RCH2OH}$)', 'Acid burns $\\ce{RMgX} \\to \\ce{RH}$; Ester $\\to 3^\\circ$'] },
          ],
        },
      ],
      rapidSummary: [
        '**HCHO** gives **$1^\\circ$**, **other RCHO** gives **$2^\\circ$**, and **Ketones** give **$3^\\circ$** alcohol with $\\ce{RMgX}$; **$\\ce{NaBH4}$ stops harmlessly on $\\ce{RCOOH/RCOOR\\prime}$**!',
      ],
    },
    {
      id: 'mod-16-4-3',
      code: '4.3',
      title: 'Preparation of Phenols: Dow, Sulfonic Fusion, Diazonium & Cumene Process',
      shortTitle: 'Prep of Phenols',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Four NCERT routes construct phenol ($\\ce{C6H5OH}$): **(1) Dow Process**: chlorobenzene + fused $\\ce{NaOH}$ ($623\\text{ K}, 300\\text{ atm}$) $\\to$ sodium phenoxide $\\xrightarrow{\\text{HCl}}$ phenol; **(2) Benzenesulfonic acid** (benzene + oleum) melted with $\\ce{NaOH}$ + acidification; **(3) Cold diazonium chloride** warmed with water ($283\\text{ K}+$) releases $\\ce{N2}$ giving phenol; **(4) Cumene Hydroperoxide Process** (dominant worldwide route!): **benzene + propene ($\\ce{H3PO4}$) $\\to$ cumene**, oxidised by **$\\ce{O2}$ air** to cumene hydroperoxide, cleaved with **dil. $\\ce{H2SO4}$** producing **Phenol + Acetone (Propanone)** in high atomic economy!',
      diagrams: ['alc-cumene-hbond-nitrophenols'],
      diagramCaptions: {
        'alc-cumene-hbond-nitrophenols': 'Cumene-to-phenol + propanone industrial sequence alongside o- vs p-nitrophenol H-bonding contrast.',
      },
      chemicalEquations: [
        {
          id: 'eq-16-4-3',
          title: 'Industrial Cumene Hydroperoxide Oxidation & Acid Cleavage',
          ce: 'C6H5-CH(CH3)2 + O2 -> C6H5-C(CH3)2-O-OH ->[\\text{dil. H2SO4, }\\Delta] C6H5OH + CH3COCH3',
        },
      ],
      rapidSummary: [
        'Cumene process manufactures **both Phenol AND Acetone ($\\ce{CH3COCH3}$)** simultaneously via phenyl 1,2-migration!',
      ],
    },
    {
      id: 'mod-16-4-4',
      code: '4.4',
      title: 'Physical Properties: H-Bonding Boiling Jumps & *o/p*-Nitrophenol Steam Volatility',
      shortTitle: 'Physical & H-Bonding',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Extensive intermolecular **$\\ce{O-H\\cdots O}$ hydrogen bonding** drives alcohol & phenol boiling points steeply ABOVE ethers, haloalkanes, and hydrocarbons of matching molar mass (ethanol $351\\text{ K}$ vs methoxymethane $248\\text{ K}$ vs propane $231\\text{ K}$!). Branching shrinks surface area reducing van der Waals pull, so bp falls ($n$-butanol $>$ isobutanol $>$ *tert*-butanol). Lower alcohols dissolve completely in water via $\\ce{ROH\\cdots H2O}$ H-bonds, falling rapidly as hydrophobic alkyl chains lengthen. Crucially, ***o*-nitrophenol forms intramolecular H-bonding (chelation)**, making it **steam-volatile**, whereas ***p*-nitrophenol forms intermolecular chains** (non-volatile, higher bp, easily separated by **steam distillation**!).',
      traps: [
        {
          id: 'trap-16-4-4',
          trap: 'Saying *o*-nitrophenol has a higher boiling point than *p*-nitrophenol or separating them by simple recrystallisation.',
          correction: '***o*-Nitrophenol** folds into a closed intramolecular 6-membered H-bond ring (weak outside attraction $\\implies$ low bp & **steam-volatile**), so **steam distillation** separates it cleanly from *para*!',
        },
      ],
      rapidSummary: [
        'Intramolecular chelation makes ***o*-nitrophenol steam-volatile**, while intermolecular association elevates ***p*-nitrophenol bp**!',
      ],
    },
    {
      id: 'mod-16-4-5',
      code: '4.5',
      title: 'Acidity I: Active Metals, $\\ce{ROH} < \\ce{H2O}$ Paradox & $1^\\circ > 2^\\circ > 3^\\circ$ Alkoxides',
      shortTitle: 'Alcohol Acidity Trends',
      priority: 'Very High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Alcohols react as weak Brønsted acids with **active metals ($\\ce{Na, K, Al}$)** evolving $\\ce{H2}$ gas (notice tert-butyl alcohol reacts cleanly with Al!) and also act as Brønsted **bases** protonating strong mineral acids via O lone pairs. Among alkyl alcohols, **electron-donating $+I$ alkyl groups intensify negative charge on alkoxide $\\ce{RO-}$**, destabilising the conjugate base AND blocking solvation! Thus acid strength drops steadily: **$\\ce{CH3OH} (15.5) > \\ce{H2O} (15.7) > 1^\\circ\\;\\ce{EtOH} (15.9) > 2^\\circ > 3^\\circ\\;t\\text{-BuOH} (18.0)$**. Consequently, adding water onto sodium ethoxide quantitatively regenerates $\\ce{EtOH + NaOH}$ ($\\ce{H2O}$ is the stronger acid than $\\ce{EtOH}$!).',
      chemicalEquations: [
        {
          id: 'eq-16-4-5',
          title: 'Active Metal H2 Evolution & Why H2O Protonates Ethoxide',
          ce: '2ROH + 2Na -> 2RONa + H2 ^; \\qquad C2H5O- + H2O -> C2H5OH + OH-',
          note: 'Water is a stronger acid than ethanol/tert-butanol, so alkoxide bases (RO-) beat OH- cleanly in basicity!',
        },
      ],
      rapidSummary: [
        'Only **methanol ($15.5$)** edges ahead of **water ($15.7$)**; ALL higher alkyl alcohols ($\\ce{EtOH}, i\\text{-PrOH}, t\\text{-BuOH}$) are **WEAKER acids than $\\ce{H2O}$**!',
      ],
    },
    {
      id: 'mod-16-4-6',
      code: '4.6',
      title: 'Acidity II: Phenol ($\\text{p}K_a\\;10.0$) vs Carboxylics, $\\ce{NaOH/NaHCO3}$ & Substituents',
      shortTitle: 'Phenol Acidity & pKa',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        '**Phenol ($\\text{p}K_a = 10.0$) is roughly $10^6$ times stronger an acid than ethanol ($15.9$)** because oxygen attaches to electron-withdrawing $sp^2$ carbon AND, more importantly, the resulting **phenoxide ion ($\\ce{C6H5O-}$) delocalises negative charge cleanly onto *ortho/para* ring carbons** (unlike neutral phenol whose charge-separated structures hurt stability!). Thus phenol dissolves readily in **aq. $\\ce{NaOH}$** (unlike $\\ce{ROH}$!), YET fails to evolve $\\ce{CO2}$ from **aq. $\\ce{NaHCO3}$** ($\\ce{H2CO3}\\;\\text{p}K_a = 6.35$)! Only carboxylic acids and **picric acid ($2,4,6$-trinitrophenol, $\\text{p}K_a = 0.38$!)** decompose $\\ce{NaHCO3}$! Electron-withdrawing **$-\\ce{NO2}$** increases phenol acidity ($p\\;7.15 > o\\;7.23 > m\\;8.35$), whereas electron-donating **$-\\ce{CH3}$** lowers it (*p*-cresol $10.26$).',
      interactiveTool: 'acidity-pka-comparator-lab',
      rapidSummary: [
        'Separation triad: **$\\ce{ROH}$** (fails NaOH & NaHCO₃) vs **$\\ce{PhOH}$** (dissolves **NaOH**, fails **NaHCO₃**) vs **$\\ce{RCOOH}$ / Picric acid** (effervesces **NaHCO₃** $\\ce{CO2}$)!',
      ],
    },
    {
      id: 'mod-16-4-7',
      code: '4.7',
      title: 'Alcohol Reactions I: Esterification ($\\ce{O-H}$ Cleavage), Aspirin & Lucas ($\\ce{C-O}$ Cleavage)',
      shortTitle: 'Esterification & Lucas',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Alcohol reactions split neatly between **$\\ce{O-H}$ cleavage** (rate **$1^\\circ > 2^\\circ > 3^\\circ$** sterically unhindered) and **$\\ce{C-O}$ cleavage** (carbocation rate **$3^\\circ > 2^\\circ > 1^\\circ$**). In **Fischer esterification** ($\\ce{ROH + R\\prime COOH/H+}$ or acetyl chloride / acetic anhydride + pyridine), the alcohol’s **$\\ce{O-H}$ bond** cleaves while the acid loses $\\ce{-OH}$! Acetylating **salicylic acid** ($\\ce{Ac2O/H+}$) produces **Aspirin (acetylsalicylic acid)**. Conversely, **Lucas reagent ($\\ce{conc. HCl + anhyd. ZnCl2}$)** cleaves $\\ce{C-O}$ via carbocations: **instant cloudiness = $3^\\circ$** (plus allyl/benzyl!), **~5 min = $2^\\circ$**, and **zero cold cloudiness = $1^\\circ$ saturated**!',
      chemicalEquations: [
        {
          id: 'eq-16-4-7',
          title: 'Acetylation of Salicylic Acid to Aspirin',
          ce: 'o\\text{-}HO-C6H4-COOH + (CH3CO)2O ->[\\text{H+}] o\\text{-}CH3COO-C6H4-COOH + CH3COOH',
        },
      ],
      rapidSummary: [
        'Isotopic $^{18}\\ce{O}$ trace proves esterification keeps **alcohol oxygen in the ester ($\\ce{R\\prime COO^{18}R}$)** and sends acid $\\ce{-OH}$ into $\\ce{H2O}$!',
      ],
    },
    {
      id: 'mod-16-4-8',
      code: '4.8',
      title: 'Alcohol Reactions II: Dehydration Kinetics ($3^\\circ > 2^\\circ > 1^\\circ$) & $443/413\\text{ K}$ Switch',
      shortTitle: 'Acid Dehydration',
      priority: 'Very High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Heating alcohols with protic acids ($\\ce{H2SO4}$ or $\\ce{H3PO4}$) loses water to build **Zaitsev alkenes** smoothly in ease **$3^\\circ > 2^\\circ > 1^\\circ$** matching carbocation formation: ethanol requires harsh conc. **$\\ce{H2SO4}$ at $443\\text{ K}$** ($1^\\circ$ alcohol at **$413\\text{ K}$** with excess alcohol takes the bimolecular $S_N2$ route to **diethyl ether** instead!), secondary propan-2-ol works under **$85\\%$ $\\ce{H3PO4}$ at $440\\text{ K}$**, and tertiary *tert*-butanol eliminates cleanly with gentle **$20\\%$ $\\ce{H3PO4}$ at $358\\text{ K}$**! Expect **1,2-hydride/methyl rearrangements** whenever a $1^\\circ$ or $2^\\circ$ carbocation can upgrade!',
      diagrams: ['alc-lucas-dehydration-cu573'],
      diagramCaptions: {
        'alc-lucas-dehydration-cu573': 'Lucas turbidity rate, 443 K vs 413 K ethanol switch, PCC/KMnO4 chemoselectivity, and Cu 573 K 3° dehydration trap.',
      },
      rapidSummary: [
        'Dehydration ease **$3^\\circ$ ($20\\%$ $\\ce{H3PO4}, 358\\text{ K}$) $>$ $2^\\circ$ ($85\\%$, $440\\text{ K}$) $>$ $1^\\circ$ (conc. $\\ce{H2SO4}, 443\\text{ K}$)**!',
      ],
    },
    {
      id: 'mod-16-4-9',
      code: '4.9',
      title: 'Alcohol Reactions III: Oxidation (PCC vs $\\ce{KMnO4}$) & Hot Copper ($573\\text{ K}$)',
      shortTitle: 'PCC, KMnO4 & Cu 573 K',
      priority: 'Very High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Oxidation cuts one $\\alpha$-C–H and O–H forming a $\\ce{C=O}$ double bond: **strong acidified $\\ce{KMnO4}$** oxidises **$1^\\circ$ alcohols straight to carboxylic acids**, whereas anhydrous **PCC (pyridinium chlorochromate in $\\ce{CH2Cl2}$)** or $\\ce{CrO3}$ selectively **halts $1^\\circ$ alcohols at the Aldehyde** (preserving $\\ce{C=C}$ double bonds!) and takes $2^\\circ$ alcohols cleanly to ketones. Passing alcohol vapours over **heated copper ($573\\text{ K}$)** triggers **dehydrogenation** for **$1^\\circ$ (aldehyde + $\\ce{H2}$)** and **$2^\\circ$ (ketone + $\\ce{H2}$)**—BUT **$3^\\circ$ alcohols lack an $\\alpha$-H and undergo DEHYDRATION cleanly yielding an ALKENE ($\\ce{(CH3)2C=CH2 + H2O}$)**!',
      interactiveTool: 'alcohol-reagent-oxidiser-lab',
      rapidSummary: [
        'Classic IAT trap: **$\\ce{Cu / 573 K}$** oxidises $1^\\circ \\to$ Aldehyde & $2^\\circ \\to$ Ketone, yet **dehydrates $3^\\circ \\to$ Alkene**!',
      ],
    },
    {
      id: 'mod-16-4-10',
      code: '4.10',
      title: 'Phenol Reactions I: Solvent-Controlled Bromination & Nitration (Picric Acid)',
      shortTitle: 'Bromination & Nitration',
      priority: 'Very High',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Because strongly donating $-\\ce{OH}$ fills the ring via $+R$, phenol needs NO Lewis acid for EAS! In **low-polarity solvent ($\\ce{CS2}$ or $\\ce{CHCl3}$ at $273\\text{ K}$)**, bromine water drops straight to **monobromination (*p*-bromophenol major)**. In **aqueous bromine ($\\ce{Br2/H2O}$)**, trace phenoxide anion triggers instant trisubstitution giving a white precipitate of **2,4,6-tribromophenol**! Dilute **$\\ce{HNO3}$ ($298\\text{ K}$)** gives steam-separable *o/p*-nitrophenol, whereas **conc. $\\ce{HNO3}$** oxidises much ring unless **conc. $\\ce{H2SO4}$ sulfonates first to phenol-2,4-disulfonic acid** followed by nitration into **2,4,6-trinitrophenol (Picric acid)**.',
      interactiveTool: 'phenol-reaction-router-lab',
      rapidSummary: [
        '**$\\ce{Br2 / CS2}$ ($273\\text{ K}$)** $\\to$ *p*-bromophenol; **$\\ce{Br2 / H2O}$** $\\to$ **2,4,6-tribromophenol (white PPT)**!',
      ],
    },
    {
      id: 'mod-16-4-11',
      code: '4.11',
      title: 'Phenol Reactions II: Kolbe–Schmitt (Salicylic Acid) & Reimer–Tiemann ($:\\ce{CCl2}$)',
      shortTitle: 'Kolbe & Reimer–Tiemann',
      priority: 'Very High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Two quintessential NCERT phenol C–C forming reactions: **(1) Kolbe–Schmitt reaction** turns phenol into nucleophilic sodium phenoxide ($\\ce{NaOH}$), heating with weak electrophile **$\\ce{CO2}$ ($400\\text{ K}, 4–7\\text{ atm}$) followed by $\\ce{H+}$** to generate **2-hydroxybenzoic acid (Salicylic acid, *o* major)**! **(2) Reimer–Tiemann reaction** treats phenol with **$\\ce{CHCl3 + aq. NaOH}$ ($340\\text{ K}$)** generating the neutral electrophilic **dichlorocarbene ($:\\ce{CCl2}$, carbon has sextet $6\\text{ e}^-$)**, which attacks the *ortho* site yielding **Salicylaldehyde ($o$-hydroxybenzaldehyde)** after hydrolysis & acidification (switching $\\ce{CHCl3}$ to $\\ce{CCl4}$ yields **Salicylic acid**!).',
      diagrams: ['alc-phenol-kolbe-rt-bromination'],
      diagramCaptions: {
        'alc-phenol-kolbe-rt-bromination': 'Solvent-controlled bromination, Kolbe carboxylation, Reimer-Tiemann dichlorocarbene formylation, Zn dust, and chromate oxidation.',
      },
      chemicalEquations: [
        {
          id: 'eq-16-4-11',
          title: 'Kolbe Synthesis & Reimer–Tiemann (:CCl2 Carbene Formylation)',
          ce: 'C6H5OH ->[\\text{1. NaOH, 2. CO2, 3. H+}] o\\text{-}HO-C6H4-COOH; \\qquad C6H5OH ->[\\text{1. CHCl3 + aq. NaOH, 2. H+}] o\\text{-}HO-C6H4-CHO',
        },
      ],
      rapidSummary: [
        'Intermediate in **Reimer–Tiemann**: neutral electrophile **dichlorocarbene ($:\\ce{CCl2}$)** yielding **Salicylaldehyde**!',
      ],
    },
    {
      id: 'mod-16-4-12',
      code: '4.12',
      title: 'Phenol Reactions III: Zn Dust Reduction, Chromate Oxidation & Neutral $\\ce{FeCl3}$',
      shortTitle: 'Zn Dust, Quinone & FeCl3',
      priority: 'High',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Heating phenol over **zinc dust** strips phenolic oxygen forming **benzene + $\\ce{ZnO}$** (useful aromatically to erase $\\ce{-OH}$). Oxidising phenol with **acidified sodium dichromate ($\\ce{Na2Cr2O7 / H2SO4}$)** yields conjugated diketone ***p*-benzoquinone** (phenols slowly turn pink on prolonged air exposure by similar quinone autoxidation!). Analytically, **neutral aqueous $\\ce{FeCl3}$** reacts cleanly with phenolic enols/phenols yielding a bright **violet–purple coordination complex** (distinguishing phenol instantly from aliphatic alcohols & benzoic acid).',
      rapidSummary: [
        'Quick phenol ID: **neutral $\\ce{FeCl3} \\to$ Violet colour**; **Zn dust / $\\Delta \\to$ Benzene**; **$\\ce{Na2Cr2O7/H2SO4} \\to$ *p*-Benzoquinone**!',
      ],
    },
  ],
  masterSummary: [
    'Hydroboration–oxidation gives rearrangement-free anti-Markovnikov syn 1° alcohols; NaBH4 spares acids/esters while Grignard builds 1° (HCHO), 2° (RCHO), and 3° (ketone) alcohols cleanly.',
    'Phenoxide resonance makes phenol (~10^6× stronger than EtOH, soluble in NaOH yet inert toward NaHCO3); Kolbe yields salicylic acid and Reimer–Tiemann (:CCl2) yields salicylaldehyde.',
  ],
  revisionChecklist: [
    'Distinguish 1° vs 2° vs 3° alcohols chemically using both Lucas reagent and heated Cu at 573 K.',
    'Explain steam distillation separation of o- vs p-nitrophenol and why phenol + Br2/H2O precipitates 2,4,6-tribromophenol.',
  ],
};
