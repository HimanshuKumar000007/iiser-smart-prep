import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_02_ELECTRON_TRANSFER: ChemTopicData = {
  id: 'ch9-topic-02',
  number: 2,
  title: 'Redox Reactions in Terms of Electron Transfer',
  shortTitle: 'Electron Transfer',
  priority: 'Very High',
  estimatedMinutes: 20,
  recommendedModulesLabel: '4 Modules (2.1–2.4)',
  syllabusCoverage: [
    'Electronic Concept (OIL RIG): Oxidation as Electron Loss & Reduction as Electron Gain',
    'Half-Reactions, Electron Conservation Principle & Oxidizing/Reducing Agents',
    'Competitive Electron Transfer Series Across Metals (Zn vs Cu vs Ag Experiments)',
    'Boundaries of Complete Ionic Electron Transfer vs Covalent Shift Polarity',
  ],
  overviewSummary:
    'Reframes ionic redox reactions into clean electronic half-reactions (OIL RIG), enforcing strict electron conservation and extracting the competitive metal reactivity ladder from classic displacement experiments.',
  modules: [
    {
      id: 'mod-9-2-1',
      code: '2.1',
      title: 'Electronic Concept (OIL RIG), Half-Reactions & Agent Terminology',
      shortTitle: 'OIL RIG Half-Reactions',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'In electronic language (**OIL RIG**): **Oxidation Is Loss** of electrons (**de-electronation**: $\\ce{Na -> Na+ + e-}$), whereas **Reduction Is Gain** of electrons (**electronation**: $\\ce{Cl2 + 2e- -> 2Cl-}$). Every redox equation sums two half-reactions whose **$e^-$ counts cancel cleanly**!',
      diagrams: ['electron-transfer-oilrig'],
      keyPoints: [
        {
          id: 'kp-9-2-1a',
          text: '**Agent Role Lock:** An **Oxidizing Agent (Oxidant)** *accepts electrons* (becomes **reduced**); a **Reducing Agent (Reductant)** *donates electrons* (becomes **oxidized**)! Note $\\ce{H2O2}$ or $\\ce{SO2}$ sit mid-way and can act as **both oxidant and reductant**.',
        },
      ],
      rapidSummary: [
        'OIL RIG: Oxidation Is Loss of electrons (Na → Na⁺ + e⁻); Reduction Is Gain (Cl₂ + 2e⁻ → 2Cl⁻).',
        'Total electrons lost by reductant MUST strictly equal total electrons gained by oxidant!',
      ],
    },
    {
      id: 'mod-9-2-2',
      code: '2.2',
      title: 'Competitive Electron Transfer & Metal Displacement Experiments ($\\ce{Zn / Cu / Ag}$)',
      shortTitle: 'Metal Reactivity Series',
      priority: 'Very High',
      estimatedMinutes: 6,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Dipping metallic rods directly into aqueous cation baths reveals an unmistakable **electron-releasing tendency ladder ($\\ce{Zn > Cu > Ag}$)**: **$\\ce{Zn}$ spontaneously releases $2e^-$ to $\\ce{Cu^{2+}}$** (fading blue $\\text{CuSO}_4$ with dark red $\\text{Cu}$ deposit, $K_c \\approx 10^{37}$), and **$\\ce{Cu}$ transfers $e^-$ to $\\ce{Ag+}$** (deep blue $\\text{Cu}^{2+}$ forms!), **yet $\\ce{Ag}$ fails on both!**',
      tables: [
        {
          title: 'NCERT Three-Beaker Competitive Displacement Observations',
          headers: ['Metal Rod in Salt Solution', 'Reaction Occurrence', 'Visible Observation', 'Electron-Donor Ordering'],
          rows: [
            { cells: ['$\\ce{Zn(s)}$ in blue $\\ce{CuSO4(aq)}$', '**Yes** ($\\ce{Zn + Cu^{2+} -> Zn^{2+} + Cu}$)', 'Blue fades colourless; reddish $\\ce{Cu}$ coats Zn', '$\\ce{Zn > Cu}$ ($e^-$ release)'] },
            { cells: ['$\\ce{Cu(s)}$ in colourless $\\ce{AgNO3(aq)}$', '**Yes** ($\\ce{Cu + 2Ag+ -> Cu^{2+} + 2Ag}$)', 'Colourless turns **blue**; shiny $\\ce{Ag}$ plates', '$\\ce{Cu > Ag}$ ($e^-$ release)'] },
            { cells: ['$\\ce{Cu(s)}$ in $\\ce{ZnSO4(aq)}$ OR $\\ce{Co}$ in $\\ce{NiSO4}$', '**No** / Partial Eq', 'Zero Zn deposits on Cu ($K_c \\approx 10^{-37}$!)', 'Reverse transfer thermodynamically blocked'] },
          ],
        },
      ],
      rapidSummary: [
        'Reducing strength (electron-donating ease): Zn > Cu > Ag; Oxidizing strength (electron-accepting pull): Ag⁺ > Cu²⁺ > Zn²⁺!',
      ],
    },
    {
      id: 'mod-9-2-3',
      code: '2.3',
      title: 'Electron Conservation Balancing in Simple Ionic Redox Pairs',
      shortTitle: 'Electron Balance Principle',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Unbound free electrons NEVER float cleanly in chemical equations: balancing $\\ce{Cu(s) + Ag+(aq)}$ requires **$2\\text{ Ag}^+$ ions** to absorb the $2e^-$ released by a single $\\ce{Cu}$ atom ($\\ce{Cu + 2Ag+ -> Cu^{2+} + 2Ag}$), conserving both **charge ($+2 = +2$) and electrons ($2e^-$)**!',
      traps: [
        {
          id: 't-9-2-3',
          trap: 'Writing **$\\ce{Cu + Ag+ -> Cu^{2+} + Ag}$** with matching atom symbols while ignoring net charge inequality ($+1 \\ne +2$).',
          correction: 'Electron conservation MUST balance net charge identically on both sides! Each $\\ce{Cu -> Cu^{2+} + 2e-}$ feeds **TWO $\\ce{Ag+ + e- -> Ag}$** units ($+2$ LHS $= +2$ RHS).',
        },
      ],
      rapidSummary: [
        'Half-reaction coefficients are chosen strictly as LCM of lost and gained electrons!',
      ],
    },
    {
      id: 'mod-9-2-4',
      code: '2.4',
      title: 'Why Covalent Molecular Redox Needs Apparent Electron Shifts (Oxidation Numbers)',
      shortTitle: 'Covalent Shift Bridge',
      priority: 'Core',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Reactions like $\\ce{H2(g) + Cl2(g) -> 2HCl(g)}$ or $\\ce{CH4 + 2O2 -> CO2 + 2H2O}$ share **polar covalent electron pairs rather than complete ion separation**: we track **apparent charge transfer** via **Oxidation Numbers** assigned to the more electronegative atom cleanly!',
      rapidSummary: [
        'Complete e⁻ transfer fits ionic solids (2Na + Cl₂) cleanly; covalent bond shifts (H₂ + Cl₂, CH₄ + O₂) require formal Oxidation Number bookkeeping!',
      ],
    },
  ],
  masterSummary: [
    'OIL RIG: Oxidation loses electrons (reducing agent); Reduction gains electrons (oxidizing agent).',
    'Competitive electron transfer builds the electrochemical activity series (Zn > Cu > Ag reducing power).',
    'Because covalent reactions lack full ionic transfer, Oxidation Numbers assign shared electrons cleanly to electronegative partners.',
  ],
  revisionChecklist: [
    'Split any simple ionic redox reaction into Oxidation + Reduction half-reactions and verify net charge balance.',
    'State electron-donating order vs cation oxidizing power for Zn, Cu, Fe, Ni, Co, Ag.',
  ],
};
