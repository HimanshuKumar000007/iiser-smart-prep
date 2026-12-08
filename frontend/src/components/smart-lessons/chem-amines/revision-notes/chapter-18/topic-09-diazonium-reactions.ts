import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_09_DIAZONIUM_REACTIONS: ChemTopicData = {
  id: 'ch18-topic-09',
  number: 9,
  title: 'Chemical Reactions of Diazonium Salts: $\\ce{N2}$ Displacement & Azo Dye Coupling',
  shortTitle: 'Diazonium Reactions',
  priority: 'Very High',
  estimatedMinutes: 17,
  recommendedModulesLabel: '4 Modules (9.1–9.4)',
  syllabusCoverage: [
    'Loss of $\\ce{N2}$ I: **Sandmeyer ($\\ce{Cu2Cl2/Cu2Br2/CuCN}$)** vs **Gattermann ($\\ce{Cu/HX}$)** vs Warm **$\\ce{KI}$** vs **Balz–Schiemann ($\\ce{HBF4/\\Delta}$)**',
    'Loss of $\\ce{N2}$ II: **Deamination ($\\ce{H3PO2 + H2O}$ or $\\ce{EtOH}$) $\\to \\ce{Ar-H}$**, Warm $\\ce{H2O}$ ($283\\text{ K}$) $\\to \\ce{PhOH}$ & **$\\ce{HBF4/NaNO2/Cu}$ $\\to \\ce{PhNO2}$**',
    'Retention of $\\ce{-N=N-}$ Coupling I: **Alkaline Phenol ($\\text{pH } 9–10$) $\\to$ *p*-Hydroxyazobenzene (ORANGE Dye)**',
    'Retention of $\\ce{-N=N-}$ Coupling II: **Weakly Acidic Aniline ($\\text{pH } 4–5$) $\\to$ *p*-Aminoazobenzene (YELLOW Dye)**',
  ],
  overviewSummary:
    'Covers every diazonium substitution reagent (including H3PO2/ethanol deamination and NaNO2/Cu nitro reinsertion) alongside exact pH control for orange vs yellow azo dyes.',
  modules: [
    {
      id: 'mod-18-9-1',
      code: '9.1',
      title: 'Halogen & Cyanide Replacements: Sandmeyer, Gattermann, $\\ce{KI}$ & Balz–Schiemann',
      shortTitle: 'Sandmeyer, KI & ArF',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Diazonium $-\\ce{N2+}$ serves as an exceptional leaving group escaping effortlessly as inert **$\\ce{N2(g)}$**: **(1) Sandmeyer**: $\\ce{Cu2Cl2/HCl} \\to \\ce{ArCl}$, $\\ce{Cu2Br2/HBr} \\to \\ce{ArBr}$, and **$\\ce{CuCN/KCN} \\to \\ce{ArCN}$** (superior general route adding a carbon convertible straight into $\\ce{ArCOOH}$!); **(2) Gattermann**: $\\ce{Cu}$ powder + $\\ce{HX}$ gives $\\ce{ArCl/ArBr}$ (slightly lower yield than Sandmeyer); **(3) Warm aqueous $\\ce{KI}$** gives **$\\ce{ArI}$ cleanly WITHOUT copper!**; **(4) Balz–Schiemann**: $\\ce{HBF4}$ followed by dry heat yields pure **$\\ce{ArF + BF3 ^ + N2 ^}$**!',
      chemicalEquations: [
        {
          id: 'eq-18-9-1',
          title: 'Sandmeyer Nitrile, Warm KI & Balz–Schiemann Aryl Halide Syntheses',
          ce: 'ArN2+Cl- ->[\\text{CuCN / KCN}] Ar-CN + N2 ^; \\qquad ArN2+Cl- ->[\\text{HBF4, }\\Delta] Ar-F + BF3 ^ + N2 ^',
        },
      ],
      rapidSummary: [
        'Cyanide installation via **Sandmeyer $\\ce{CuCN/KCN}$** bypasses aryl halide inertness cleanly yielding **$\\ce{Ar-CN -> ArCOOH}$**!',
      ],
    },
    {
      id: 'mod-18-9-2',
      code: '9.2',
      title: 'Deamination ($\\ce{H3PO2}$ / $\\ce{EtOH}$ $\\to \\ce{ArH}$), Hydrolysis ($\\ce{ArOH}$) & Nitro ($\\ce{NaNO2/Cu}$)',
      shortTitle: 'H3PO2 Reduction & ArNO2',
      priority: 'Very High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Three critical non-halide replacements: **(1) Mild Deamination ($-\\ce{N2+} \\to -\\ce{H}$)**: treating cold diazonium salt with **hypophosphorous acid ($\\ce{H3PO2 + H2O}$) OR Ethanol ($\\ce{CH3CH2OH}$)** reduces it smoothly back to **arene ($\\ce{Ar-H}$)**—meanwhile $\\ce{H3PO2}$ oxidises cleanly to phosphorous acid ($\\ce{H3PO3}$) and ethanol oxidises cleanly to **ethanal ($\\ce{CH3CHO}$)**! **(2) Warm water ($\\ge 283\\text{ K}$)**: hydrolyses cleanly to **Phenol ($\\ce{ArOH}$)**; **(3) Nitro introduction**: $\\ce{ArN2+BF4-}$ heated with aqueous **$\\ce{NaNO2}$ in presence of Copper** yields **Nitrobenzene ($\\ce{ArNO2}$)**!',
      interactiveTool: 'diazonium-converter-wheel-lab',
      chemicalEquations: [
        {
          id: 'eq-18-9-2',
          title: 'Hypophosphorous & Ethanol Deamination Stoichiometries',
          ce: 'ArN2+Cl- + H3PO2 + H2O -> Ar-H + N2 ^ + H3PO3 + HCl; \\qquad ArN2+Cl- + CH3CH2OH -> Ar-H + N2 ^ + CH3CHO + HCl',
        },
      ],
      rapidSummary: [
        'Track the reducing agent by-products: **$\\ce{H3PO2 -> H3PO3}$** AND **$\\ce{CH3CH2OH -> CH3CHO}$** alongside pure arene $\\ce{Ar-H}$!',
      ],
    },
    {
      id: 'mod-18-9-3',
      code: '9.3',
      title: 'Azo Coupling I: **Alkaline Phenol ($\\text{pH } 9–10$) $\\to$ Orange Dye**',
      shortTitle: 'Phenol Coupling (Orange)',
      priority: 'Very High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'With highly electron-rich aromatic rings, $\\ce{Ar-N+}\\equiv\\ce{N}$ retains BOTH nitrogens and attacks the ***para* ring position** cleanly as a **weak electrophile** via extended conjugated **$-\\ce{N=N-}$ chromophores** (**Azo Coupling Reactions**)! Coupling benzenediazonium chloride with **Phenol** runs strictly in **alkaline medium ($\\text{pH } 9–10$, dilute NaOH, ice-cold)**: base converts phenol cleanly into ultra-activating **phenoxide ion ($\\ce{PhO-}$)**, precipitating vivid **ORANGE *p*-hydroxyazobenzene** (warning: don’t exceed $\\text{pH } 11$ or $\\ce{OH-}$ converts $\\ce{ArN2+}$ into inert diazohydroxide!).',
      diagrams: ['amn-azo-coupling-ph'],
      diagramCaptions: {
        'amn-azo-coupling-ph': 'Electrophilic ArN2+ azo coupling: alkaline pH 9–10 with phenol (Orange Dye) vs mildly acidic pH 4–5 with aniline (Yellow Dye).',
      },
      rapidSummary: [
        'Colour mnemonic: **PhenOl $\\to$ pH $9–10$ Alkaline $\\to$ ORANGE *p*-hydroxyazobenzene**!',
      ],
    },
    {
      id: 'mod-18-9-4',
      code: '9.4',
      title: 'Azo Coupling II: **Weakly Acidic Aniline ($\\text{pH } 4–5$) $\\to$ Yellow Dye**',
      shortTitle: 'Aniline Coupling (Yellow)',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Coupling benzenediazonium chloride with **Aniline** runs cleanly in **mildly acidic medium ($\\text{pH } 4–5$, dilute HCl / sodium acetate, $273–278\\text{ K}$)** producing vivid **YELLOW *p*-aminoazobenzene**! Why mild acid pH $4–5$? Excess strong acid ($<2$) protonates aniline completely into unreactive **anilinium ($\\ce{PhNH3+}$)** stopping coupling, while neutral/basic pH wastes $\\ce{ArN2+}$! Notice the classic switch: if *para* site is blocked (*p*-cresol), coupling occurs neatly *ortho*.',
      chemicalEquations: [
        {
          id: 'eq-18-9-4',
          title: 'Contrasting Phenol (Orange, OH⁻) vs Aniline (Yellow, Mild H⁺) Azo Couplings',
          ce: 'PhN2+Cl- + C6H5OH ->[\\text{aq. OH-, pH 9-10}] p\\text{-}HO-C6H4-N=N-Ph\\;(\\text{Orange})',
        },
      ],
      rapidSummary: [
        '**Aniline coupling** requires **mildly acidic pH $4–5$** producing **YELLOW *p*-aminoazobenzene**!',
      ],
    },
  ],
  masterSummary: [
    'Sandmeyer (Cu2X2/CuCN), Gattermann (Cu/HX), warm KI (ArI), Balz–Schiemann (ArF), H3PO2/EtOH (ArH), warm H2O (ArOH), and HBF4+NaNO2/Cu (ArNO2) replace −N2+ cleanly.',
    'Azo coupling retains −N=N− at the para position: Phenol (pH 9–10, Orange) vs Aniline (pH 4–5, Yellow).',
  ],
  revisionChecklist: [
    'Write balanced equations showing oxidised co-products H3PO3 and CH3CHO during diazonium deamination.',
    'Explain why Phenol coupling requires mild NaOH (pH 9–10) whereas Aniline requires mild acid (pH 4–5).',
  ],
};
