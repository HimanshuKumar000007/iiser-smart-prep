import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_09_CARBOXYLIC_REACTIONS: ChemTopicData = {
  id: 'ch17-topic-09',
  number: 9,
  title: 'Chemical Reactions of Carboxylic Acids: Acidity, Acyl Shifts, Decarboxylation & HVZ',
  shortTitle: 'Carboxylic Reactions',
  priority: 'Very High',
  estimatedMinutes: 28,
  recommendedModulesLabel: '7 Modules (9.1–9.7)',
  syllabusCoverage: [
    'Acidity & **Equivalent Carboxylate Resonance** vs Phenoxide ($\\ce{NaHCO3}$ Effervescence Separator!)',
    'Inductive & Aromatic Substituent $\\text{p}K_a$: **$\\ce{CF3COOH > CCl3COOH > FCH2 > ClCH2 > HCOOH > PhCOOH > CH3COOH}$**',
    'Anhydrides ($\\ce{P2O5/\\Delta}$) & Fischer Esterification Mechanism ($\\ce{O-H}$ vs $\\ce{C-OH}$ Bond Cuts)',
    'Acyl Halides ($\\ce{SOCl2/PCl5}$) & Amides ($\\ce{NH3/\\Delta}$ $\\to$ **Phthalimide**!)',
    'Selective Reduction: **$\\ce{B2H6}$ / $\\ce{LiAlH4}$** to $1^\\circ$ Alcohol vs $\\ce{NaBH4}$ Failure',
    'Decarboxylation: **Soda-Lime ($\\ce{NaOH+CaO}, \\Delta$, $-1\\text{ C}$)** & **Kolbe Electrolysis ($2\\,\\ce{RCOO-} \\to \\ce{R-R}$)**',
    '**HVZ (Hell–Volhard–Zelinsky, $\\ce{X2/Red P}$)** $\\alpha$-Halogenation & Deactivating $-R$ *meta*-EAS',
  ],
  overviewSummary:
    'Exhaustively covers carboxylic acidity thermodynamics, NaHCO3 test, acyl chloride/anhydride/ester/amide interconversions, B2H6 chemoselectivity, soda-lime vs Kolbe decarboxylation, HVZ, and benzoic meta-EAS.',
  modules: [
    {
      id: 'mod-17-9-1',
      code: '9.1',
      title: 'Carboxylic Acidity, Equivalent Resonance Hybrids & the $\\ce{NaHCO3}$ Test',
      shortTitle: 'Equivalent Resonance & NaHCO3',
      priority: 'Very High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Carboxylic acids ($\\text{p}K_a \\approx 4–5$) dissolve in weak **aqueous sodium hydrogencarbonate ($\\ce{NaHCO3}$)** liberating brisk **$\\ce{CO2(g) \\uparrow}$ effervescence**, instantly distinguishing ALL carboxylic acids from ordinary **phenols ($\\text{p}K_a \\approx 10.0$)** and alcohols! Why? Losing $\\ce{H+}$ converts $\\ce{RCOOH}$ into a **carboxylate anion ($\\ce{R-COO-}$) stabilised by TWO IDENTICAL (equivalent) resonance hybrids** placing negative charge equally on TWO electronegative oxygens ($\\ce{C-O} = 127\\text{ pm}$)—vastly superior to phenoxide where charge moves onto carbon!',
      diagrams: ['cooh-equivalent-resonance-acidity'],
      diagramCaptions: {
        'cooh-equivalent-resonance-acidity': 'Identical carboxylate resonance hybrids beating phenoxide, halogen inductive pKa progression, and NaHCO3 CO2 test.',
      },
      chemicalEquations: [
        {
          id: 'eq-17-9-1',
          title: 'Active Metals & Bicarbonate CO2 Differentiation Test',
          ce: 'R-COOH + NaHCO3 -> R-COONa + H2O + CO2 ^; \\qquad 2 R-COOH + 2Na -> 2 R-COONa + H2 ^',
        },
      ],
      rapidSummary: [
        'Test triad: **$\\ce{ROH}$** ($\\ce{Na}$ only) $<$ **$\\ce{PhOH}$** ($\\ce{NaOH}$ yes, $\\ce{NaHCO3}$ NO) $<$ **$\\ce{RCOOH}$** ($\\ce{NaHCO3}$ brisk $\\ce{CO2 \\uparrow}$)!',
      ],
    },
    {
      id: 'mod-17-9-2',
      code: '9.2',
      title: 'Substituent Acidity Ladder ($\\text{p}K_a$): $-I$ Halogens & Formic vs Benzoic vs Acetic',
      shortTitle: 'Substituent pKa Shifts',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Electron-withdrawing groups ($-I$ or $-R$) disperse carboxylate negative charge boosting acidity strongly ($\\ce{CF3COOH} \\; 0.23 > \\ce{CCl3COOH} \\; 0.65 > \\ce{FCH2COOH} \\; 2.59 > \\ce{ClCH2COOH} \\; 2.86$), fading sharply with carbon distance ($\\alpha > \\beta > \\gamma$). Conversely, $+I$ alkyl groups intensify charge weakening acids! Pay special attention to two favorite IAT pairs: **(1) Formic acid ($\\ce{HCOOH}, 3.75$) > Benzoic acid ($\\ce{PhCOOH}, 4.19$) > Acetic acid ($4.76$)** because $sp^2$ phenyl acts mildly $-I$ vs $+I$ methyl (and $+R$ donation onto C=O inside $\\ce{PhCOOH}$ is small relative to $sp^2$ C electronegativity vs methyl!); **(2) *o*-Substituted benzoic acids** jump sharply via steric **ortho effect**!',
      interactiveTool: 'carboxylic-pka-acidity-lab',
      rapidSummary: [
        'Benchmark order: **$\\ce{CF3COOH} > \\ce{CCl3COOH} > \\ce{FCH2COOH} > \\ce{ClCH2COOH} > \\ce{HCOOH} > \\ce{PhCOOH} > \\ce{CH3COOH}$**!',
      ],
    },
    {
      id: 'mod-17-9-3',
      code: '9.3',
      title: '$\\ce{C-OH}$ Cleavage I: Anhydrides ($\\ce{P2O5/\\Delta}$) & Fischer Esterification Mechanism',
      shortTitle: 'Anhydrides & Esterification',
      priority: 'High',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Heating carboxylic acids with strong dehydrating agents like **phosphorus pentoxide ($\\ce{P2O5}$) or mineral acid ($\\ce{H2SO4}$)** strips one $\\ce{H2O}$ across two acid molecules forming **acid anhydrides ($\\ce{(CH3CO)2O}$)**. In reversible **acid-catalysed Fischer esterification ($\\ce{RCOOH + R\\prime OH}$)**, acid protonates $\\ce{C=O}$, nucleophilic alcohol adds creating a tetrahedral intermediate, and proton transfer expels $\\ce{H2O}$ containing the **acid’s $-\\ce{OH}$ oxygen** (**$\\ce{C-OH}$ cleaves cleanly!**). Rate falls smoothly with steric crowding (**$\\ce{CH3OH} > 1^\\circ > 2^\\circ > 3^\\circ$**).',
      rapidSummary: [
        'Use **excess alcohol OR remove water continuously** via Dean–Stark / dry HCl gas shifting reversible esterification cleanly right!',
      ],
    },
    {
      id: 'mod-17-9-4',
      code: '9.4',
      title: '$\\ce{C-OH}$ Cleavage II: $\\ce{SOCl2}$ Acyl Chlorides & Thermal Amide / Phthalimide',
      shortTitle: 'Acyl Chlorides & Amides',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Reacting carboxylic acids with **$\\ce{PCl5}$, $\\ce{PCl3}$, or $\\ce{SOCl2}$** cleanly replaces $-\\ce{OH}$ with $-\\ce{Cl}$ forming **acyl chlorides**—with **$\\ce{SOCl2}$ vastly preferred** because gaseous $\\ce{SO2}$ & $\\ce{HCl}$ escape automatically! Treating $\\ce{RCOOH}$ with **ammonia ($\\ce{NH3}$)** first neutralises to **ammonium carboxylate ($\\ce{RCOO-NH4+}$)**; strong dry heating expels $\\ce{H2O}$ forming **primary amide ($\\ce{RCONH2}$)**. Notice dicarboxylic **Phthalic acid + $\\ce{2 NH3}$ $\\to$ diammonium phthalate $\\xrightarrow{\\Delta}$ Phthalamide $\\xrightarrow{\\text{strong }\\Delta, -\\ce{NH3}}$ cyclic Phthalimide**!',
      interactiveTool: 'carboxylic-acyl-hvz-lab',
      chemicalEquations: [
        {
          id: 'eq-17-9-4',
          title: 'Phthalic Acid Thermal Cyclisation to Phthalimide',
          ce: 'o\\text{-}C6H4(COOH)2 ->[\\text{2 NH3}] o\\text{-}C6H4(COO-NH4+)2 ->[\\Delta] o\\text{-}C6H4(CONH2)2 ->[\\text{strong }\\Delta] \\text{Phthalimide} + NH3 ^',
        },
      ],
      rapidSummary: [
        'Acyl chloride ($\\ce{SOCl2}$), Anhydride ($\\ce{P2O5}$), Ester ($\\ce{ROH/H+}$), and Amide ($\\ce{NH3/\\Delta}$) ALL break the **carboxylic $\\ce{C-OH}$ bond**!',
      ],
    },
    {
      id: 'mod-17-9-5',
      code: '9.5',
      title: 'Reduction to $1^\\circ$ Alcohols: Chemoselective $\\ce{B2H6}$ vs $\\ce{LiAlH4}$',
      shortTitle: 'B2H6 vs LiAlH4 Reduction',
      priority: 'High',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Carboxylic acids completely **resist mild $\\ce{NaBH4}$**, requiring **$\\ce{LiAlH4}$ (in dry ether + $\\ce{H3O+}$)** OR **diborane ($\\ce{B2H6}$ / ether + $\\ce{H3O+}$)** to reduce cleanly down to **$1^\\circ$ alcohols ($\\ce{RCH2OH}$)**. Crucially, **diborane ($\\ce{B2H6}$) excels in chemoselectivity**: unlike $\\ce{LiAlH4}$, $\\ce{B2H6}$ reduces $-\\ce{COOH}$ smoothly **without easily reducing ester ($-\\ce{COOR\\prime}$), nitro ($-\\ce{NO2}$), or halo groups**!',
      chemicalEquations: [
        {
          id: 'eq-17-9-5',
          title: 'Direct Carboxylic Reduction by LiAlH4 or Selective Diborane (B2H6)',
          ce: 'R-COOH ->[\\text{1. LiAlH4 / dry ether or B2H6; 2. H3O+}] R-CH2OH',
        },
      ],
      rapidSummary: [
        'Note NCERT order cleanly: **$\\ce{NaBH4}$ does NOT reduce $\\ce{RCOOH}$**; **$\\ce{B2H6}$ selectively targets $\\ce{-COOH}$ safely ahead of esters/nitro**!',
      ],
    },
    {
      id: 'mod-17-9-6',
      code: '9.6',
      title: 'Decarboxylation: Soda-Lime ($-1\\text{ C}$) & Kolbe Electrolysis ($2\\,\\ce{RCOO-} \\to \\ce{R-R}$)',
      shortTitle: 'Soda-Lime & Kolbe',
      priority: 'Very High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        '**(1) Soda-Lime Decarboxylation**: heating sodium carboxylates ($\\ce{RCOONa}$) with **$3:1$ $\\ce{NaOH + CaO}$** strips $\\ce{-COONa}$ as $\\ce{Na2CO3}$, delivering an **alkane with ONE FEWER carbon ($\\ce{R-H}$)** (e.g. sodium acetate $\\to$ **methane**; sodium benzoate $\\to$ **benzene**!). **(2) Kolbe Electrolysis**: electrolysing concentrated aqueous $\\ce{RCOONa/K}$ generates **$R-R$ alkane + $\\ce{2 CO2 \\uparrow}$ at the Anode** (doubles alkyl R, cannot make methane!), while reducing water at the **Cathode** releasing **$\\ce{H2 \\uparrow}$ + $\\ce{OH-}$** making solution **alkaline**!',
      chemicalEquations: [
        {
          id: 'eq-17-9-6',
          title: 'Soda-Lime vs Kolbe Anode Coupling',
          ce: 'R-COONa ->[\\text{NaOH + CaO, }\\Delta] R-H + Na2CO3; \\qquad 2RCOO- ->[\\text{Anode}] R-R + 2CO2 ^ + 2e-',
        },
      ],
      rapidSummary: [
        '**Soda-lime** steps DOWN **$-1\\text{ C}$** ($\\ce{R-H}$); **Kolbe** couples $2\\,\\ce{R}$ chains into even alkanes ($\\ce{R-R}$) while pH rises cleanly!',
      ],
    },
    {
      id: 'mod-17-9-7',
      code: '9.7',
      title: 'HVZ $\\alpha$-Halogenation ($\\ce{X2 / Red P}$) & Aromatic *meta*-EAS ($-R$ Control)',
      shortTitle: 'HVZ & Meta-EAS',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Carboxylic acids containing an **$\\alpha$-hydrogen** react cleanly with **$\\ce{Cl2}$ or $\\ce{Br2}$ in trace Red Phosphorus** followed by water—the **Hell–Volhard–Zelinsky (HVZ) reaction**—strictly substituting the **$\\alpha$-carbon** giving **$\\alpha$-halocarboxylic acids** (formic acid & benzoic acid lack any $\\alpha$-H and FAIL HVZ!). Meanwhile on **benzoic acid**, the ring carboxyl ($-\\ce{COOH}$) is a strong **$-R$ deactivator directing *meta*** (*m*-bromobenzoic acid, *m*-nitrobenzoic acid)—and note **benzoic acid completely FAILS Friedel–Crafts alkylation/acylation** because acidic $-\\ce{COOH}$ locks up $\\ce{AlCl3}$!',
      diagrams: ['cooh-reactions-hvz-decarboxylation'],
      diagramCaptions: {
        'cooh-reactions-hvz-decarboxylation': 'C–OH acyl conversions, selective B2H6 reduction, Soda-lime vs Kolbe decarboxylation, HVZ α-halogenation, and Benzoic meta-EAS.',
      },
      chemicalEquations: [
        {
          id: 'eq-17-9-7',
          title: 'Hell–Volhard–Zelinsky (HVZ) α-Halogenation (≥ 1 α-H Needed)',
          ce: 'R-CH2-COOH ->[\\text{1. X2 / Red P; 2. H2O}] R-CH(X)-COOH',
        },
      ],
      traps: [
        {
          id: 'trap-17-9-7',
          trap: 'Applying HVZ to **HCOOH / PhCOOH** OR attempting **Friedel–Crafts acylation** on benzoic acid with $\\ce{AlCl3}$.',
          correction: 'HVZ demands **$\\ge 1$ $\\alpha$-H atom** (fails $\\ce{HCOOH}$, $\\ce{PhCOOH}$, $\\ce{Me3CCOOH}$); Benzoic acid is **deactivated ($-R$) AND binds $\\ce{AlCl3}$**, blocking Friedel–Crafts completely!',
        },
      ],
      rapidSummary: [
        '**HVZ** uses $\\ce{X2 / Red P}$ $\\to$ **$\\alpha$-halo acid**; **Benzoic EAS** goes ***meta*** in nitration/bromination while **failing Friedel–Crafts cleanly**!',
      ],
    },
  ],
  masterSummary: [
    'Equivalent carboxylate resonance gives RCOOH pKa ~4–5 (effervescing CO2 cleanly with NaHCO3 unlike phenol).',
    'Soda-lime strips –COOH to R–H (−1 C); B2H6 reduces –COOH sparing esters/nitro; HVZ (X2/Red P) hits α-H acids while benzoic fails Friedel–Crafts.',
  ],
  revisionChecklist: [
    'Order CF3COOH, CCl3COOH, FCH2COOH, ClCH2COOH, HCOOH, PhCOOH, CH3COOH cleanly by decreasing acidity.',
    'Explain why phthalic acid forms cyclic phthalimide on strong heating with ammonia.',
  ],
};
