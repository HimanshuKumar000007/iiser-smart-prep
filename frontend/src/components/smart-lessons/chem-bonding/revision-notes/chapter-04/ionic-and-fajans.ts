import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_02_IONIC_FAJANS: ChemTopicData = {
  id: 'ch4-topic-02',
  number: 2,
  title: 'Ionic or Electrovalent Bond & Fajans’ Rules',
  shortTitle: 'Ionic Bond & Fajans',
  priority: 'Very High',
  estimatedMinutes: 25,
  recommendedModulesLabel: '5 Modules (2.1–2.5)',
  syllabusCoverage: [
    'Favourable energetic conditions for ionic compound formation',
    'Lattice enthalpy (U) scaling & Born–Haber thermochemical cycle calculations',
    'Ionic crystal properties & solubility (Hydration vs Lattice enthalpy balance)',
    'Polarizing power, polarizability & Fajans Rules for covalent character',
    'Melting point, halide colour & carbonate thermal stability predictions',
  ],
  overviewSummary:
    'Explains why ionic crystals stabilize despite endothermic ionization costs via Lattice Enthalpy and the Born–Haber loop, and quantifies covalent distortion through Fajans’ Rules.',
  modules: [
    {
      id: 'mod-4-2-1',
      code: '2.1',
      title: 'Energetic Conditions Favouring Electrovalent Bond Formation',
      shortTitle: 'Ionic Conditions',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Forming gaseous ions from isolated atoms is almost always **endothermic** (since $IE_1 + \\Delta_{eg}H_1 > 0$ even for NaCl: $+496 - 349 = +147\\text{ kJ/mol}$!); ionic bonding succeeds ONLY because 3D crystalline **Lattice Enthalpy** releases massive energy.',
      keyPoints: [
        {
          id: 'kp-4-2-1a',
          text: '**Three Pillars of Easy Ionic Formation:** (1) Low $\\Delta_i H$ of metal (Grp 1/2); (2) Highly negative $\\Delta_{eg}H$ of non-metal (Grp 16/17); (3) High magnitude of crystalline Lattice Enthalpy $|U|$ ($|q_1 q_2| / r_0$ large).',
        },
        {
          id: 'kp-4-2-1b',
          text: '**Why MgO ($\\text{Mg}^{2+}\\text{O}^{2-}$) Beats Mg⁺O⁻:** Even though $IE_2(\\text{Mg}) = +1451$ and $\\Delta_{eg}H_2(\\text{O}) = +744\\text{ kJ/mol}$ are strongly endothermic, the $4\\times$ higher product $|q_1 q_2| = 4$ quadruples lattice release ($\\approx -3790\\text{ kJ/mol}$)!',
        },
      ],
      rapidSummary: [
        'Electrostatic transfer in vacuum is NEVER self-sufficient; crystal Madelung lattice energy drives ionic bond stability.',
        'Large Δχ (≳ 2.1, e.g. s-block + halogens/O) promotes ionic lattices.',
      ],
    },
    {
      id: 'mod-4-2-2',
      code: '2.2',
      title: 'Lattice Enthalpy & Born–Haber Cycle Calculations',
      shortTitle: 'Lattice & Born–Haber',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        '**Lattice Enthalpy ($\\Delta_{\\text{lattice}}H^\\circ$)** is the energy required to completely separate one mole of a solid ionic compound into gaseous constituent ions (or conversely the exothermic release on crystal assembly).',
      formulas: [
        {
          id: 'f-4-2-2',
          title: 'Coulomb Lattice Scaling & Born–Haber Hess Law',
          latex: '|U| \\propto \\frac{|q_+ \\cdot q_-|}{r_+ + r_-}, \\qquad \\Delta_f H^\\circ = \\Delta_{\\text{sub}}H + \\frac{1}{2}\\Delta_{\\text{diss}}H + \\Delta_i H + \\Delta_{eg}H + U_{\\text{form}}',
          symbols: '$q_+, q_-$: ion charges; $r_+ + r_- = r_0$: interionic separation; $U_{\\text{form}} < 0$',
          units: '$\\text{kJ mol}^{-1}$',
          condition: 'Charge product $|q_+ q_-|$ dominates first; interionic distance $r_0$ acts second',
        },
      ],
      diagrams: ['born-haber-cycle-nacl'],
      interactiveTool: 'born-haber-fajans-lab',
      workedExamples: [
        {
          id: 'ex-4-2-2',
          title: 'Born–Haber Cycle Lattice Enthalpy of $\\ce{NaCl(s)}$',
          prompt:
            'Given $\\Delta_{\\text{sub}}H(\\text{Na})=+108$, $\\frac{1}{2}\\Delta_{\\text{bond}}H(\\ce{Cl2})=+121$, $IE_1(\\text{Na})=+496$, $\\Delta_{eg}H_1(\\text{Cl})=-349$, and $\\Delta_f H^\\circ(\\ce{NaCl})=-411\\text{ kJ/mol}$, compute Lattice Formation & Lattice Dissociation enthalpies.',
          steps: [
            'Sum gaseous preparation steps: $108 + 121 + 496 - 349 = +376\\text{ kJ/mol}$.',
            '$U_{\\text{formation}} = \\Delta_f H^\\circ - \\sum_{\\text{prep}} = -411 - (+376) = -787\\text{ kJ/mol}$.',
            'NCERT defines lattice dissociation enthalpy positively ($\\ce{NaCl(s) -> Na+(g) + Cl-(g)}$): $\\Delta_{\\text{lattice}}H^\\circ = +787\\text{ kJ/mol}$.',
          ],
          finalAnswerLatex: '\\Delta_{\\text{lattice}}H^\\circ(\\text{dissoc}) = +787\\text{ kJ/mol} \\;(-787\\text{ formation})',
          takeaway: 'Remember: **$+787\\text{ kJ/mol}$** in NCERT denotes crystal *dissociation*; watch the sign wording carefully in thermodynamics vs bonding questions!',
          isQuickCore: true,
        },
      ],
      traps: [
        {
          id: 't-4-2-2',
          trap: 'Applying $\\frac{1}{2}$ before $\\Delta_{\\text{bond}}H(\\ce{X2})$ for $MX_2$ salts like $\\ce{MgCl2}$.',
          correction: 'Match stoichiometry carefully: $\\ce{MgCl2}$ requires **1 full mole of $\\ce{Cl2}$** ($\\Delta_{\\text{diss}}H$), **BOTH** $IE_1 + IE_2$, and **$2 \\times \\Delta_{eg}H_1(\\text{Cl})$**!',
        },
      ],
      rapidSummary: [
        'Lattice energy order: MgO (+2/−2) > LiF (small) > NaF > NaCl > NaBr > KI.',
        'NCERT sign convention quotes lattice enthalpy positive (endothermic separation of 1 mol solid into gas ions).',
      ],
    },
    {
      id: 'mod-4-2-3',
      code: '2.3',
      title: 'Properties of Ionic Solids & Hydration vs Lattice Solubility',
      shortTitle: 'Ionic Solubility',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Ionic crystals form hard, brittle 3D non-directional lattices with high melting points — conducting electricity ONLY when molten or dissolved, where solubility hinges on the narrow difference between Lattice Breaking and Ion Hydration.',
      formulas: [
        {
          id: 'f-4-2-3',
          title: 'Enthalpy of Solution Cycle',
          latex: '\\Delta_{\\text{sol}}H^\\circ = \\Delta_{\\text{lattice}}H^\\circ + \\Delta_{\\text{hyd}}H^\\circ',
          symbols: '$\\Delta_{\\text{lattice}}H^\\circ > 0$ (cost to separate ions), $\\Delta_{\\text{hyd}}H^\\circ < 0$ (energy released hydrating gas ions)',
          units: '$\\text{kJ mol}^{-1}$',
          condition: 'Note unequal sensitivity: $|U| \\propto \\frac{1}{r_+ + r_-}$ while $|\\Delta_{\\text{hyd}}H| \\propto \\frac{1}{r_+} + \\frac{1}{r_-}$!',
        },
      ],
      workedExamples: [
        {
          id: 'ex-4-2-3',
          title: 'Why Solubility Reverses Across Alkali Fluorides vs Group 2 Sulfates',
          prompt:
            'Explain why Group 2 sulfates ($\\ce{BeSO4 > MgSO4 > CaSO4 > SrSO4 > BaSO4}$) decrease in water solubility down the group, whereas Group 2 hydroxides ($\\ce{Be(OH)2 < ... < Ba(OH)2}$) INCREASE in solubility.',
          steps: [
            'In sulfates ($\\text{large } \\ce{SO4^2-}$ anion), $r_+ + r_-$ barely changes down the group so Lattice Enthalpy stays nearly constant, while small-cation $|\\Delta_{\\text{hyd}}H|$ plunges sharply ($\\text{Be}^{2+} \\gg \\text{Ba}^{2+}$) $\\implies$ solubility falls.',
            'In hydroxides ($\\text{small } \\ce{OH-}$ anion), $r_+$ controls $r_+ + r_-$ strongly so Lattice Enthalpy drops FASTER than hydration down the group $\\implies$ solubility rises ($\\text{Ba(OH)}_2$ most soluble)!',
          ],
          finalAnswerLatex: '\\ce{SO4^2-}: \\Delta_{\\text{hyd}}H\\text{ dominates} \\;(\\downarrow), \\qquad \\ce{OH-}/\\ce{F-}: \\Delta_{\\text{lattice}}H\\text{ dominates} \\;(\\uparrow)',
          takeaway: 'Same size difference principle makes **LiF sparingly soluble** in water while **CsF is highly soluble**, whereas **Li₂CO₃ is least soluble** among Group 1 carbonates!',
          isQuickCore: true,
        },
      ],
      rapidSummary: [
        'Solid ionic salts are insulators (ions locked); molten & aqueous solutions conduct via mobile ions.',
        'Large mismatch between cation & anion radii generally raises aqueous solubility.',
      ],
    },
    {
      id: 'mod-4-2-4',
      code: '2.4',
      title: "Polarization, Polarizability & Fajans' Rules",
      shortTitle: "Fajans' Rules",
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'No real ionic bond is 100% ionic: a high-charge-density cation pulls the loose electron cloud of a neighbouring anion toward the internuclear region, introducing **partial covalent character**.',
      definitions: [
        {
          term: 'Polarizing Power ($\\phi = \\text{Ionic Potential}$)',
          definition:
            'Ability of a cation to distort an anion’s electron cloud: $\\phi = \\frac{\\text{Cation Charge } (+q)}{\\text{Cation Radius } (r_+)}$ (higher charge, smaller cation $\\implies$ higher polarizing power).',
        },
        {
          term: 'Polarizability',
          definition:
            'Ease with which an anion’s outer electron cloud gets deformed (increases with larger anion radius $r_-$ and higher negative charge $-q$).',
        },
      ],
      tables: [
        {
          title: "Summary of Fajans' 4 Factors Increasing Covalent Character",
          headers: ['Fajans Factor', 'Direction Raising Covalent %', 'Classic Benchmark Comparison'],
          rows: [
            { cells: ['1. Cation Size ($r_+$)', 'Smaller cation $\\implies$ Higher $\\phi$', '$\\text{LiCl} > \\text{NaCl} > \\text{KCl} > \\text{RbCl} > \\text{CsCl}$'] },
            { cells: ['2. Anion Size ($r_-$)', 'Larger anion $\\implies$ Easier distortion', '$\\text{LiI} > \\text{LiBr} > \\text{LiCl} > \\text{LiF}$ (and $\\text{AlF}_3$ ionic vs $\\text{AlCl}_3$ covalent!)'] },
            { cells: ['3. Magnitude of Charges', 'Higher $|q_+|$ or $|q_-|$', '$\\text{AlCl}_3 > \\text{MgCl}_2 > \\text{NaCl}$; $\\text{SnCl}_4 > \\text{SnCl}_2$; $\\text{PbCl}_4 > \\text{PbCl}_2$'] },
            { cells: ['4. Electronic Shell ($18e^-$ vs $8e^-$)', 'Pseudo-noble $(n-1)d^{10}$ screens poorly', '$\\mathbf{\\ce{CuCl} > \\ce{NaCl}}$, $\\mathbf{\\ce{AgCl} > \\ce{KCl}}$, $\\ce{HgCl2} > \\ce{CaCl2}$ (despite similar radii!)'] },
          ],
        },
      ],
      rapidSummary: [
        'Covalent % increases with: Small Cation + Large Anion + High Charge + Pseudo-noble d¹⁰ configuration.',
        'Compare Cu⁺ (2,8,18, 96 pm) vs Na⁺ (2,8, 95 pm): CuCl is covalent & water-insoluble while NaCl is ionic & soluble!',
      ],
    },
    {
      id: 'mod-4-2-5',
      code: '2.5',
      title: "Exam Applications of Fajans' Rules: m.p., Colour & Thermal Stability",
      shortTitle: 'Fajans Consequences',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Increasing covalent character weakens 3D non-directional ionic lattices — lowering melting point, deepening charge-transfer colour, reducing water solubility, and lowering decomposition temperature of oxyacid salts.',
      workedExamples: [
        {
          id: 'ex-4-2-5',
          title: 'Predicting Melting Points, Halide Colours & Carbonate Stability',
          prompt:
            'Predict which member has (a) higher melting point: $\\text{FeCl}_2$ vs $\\text{FeCl}_3$; (b) deeper colour: $\\text{AgCl}$ vs $\\text{AgBr}$ vs $\\text{AgI}$; (c) higher decomposition temperature: $\\text{MgCO}_3$ vs $\\text{BaCO}_3$.',
          steps: [
            '(a) Higher cation charge $\\ce{Fe^3+}$ induces greater covalent character in $\\ce{FeCl3}$ (m.p. sublimes $\\sim 306^\\circ\\text{C}$) than ionic $\\ce{FeCl2}$ (m.p. $677^\\circ\\text{C}$).',
            '(b) Larger halide polarizability ($\\ce{F- < Cl- < Br- < I-}$) narrows ligand-to-metal charge-transfer (LMCT) energy gap into visible light: AgF (white soluble) < AgCl (white) < AgBr (pale yellow) < AgI (bright yellow).',
            '(c) Tiny high-$\\phi$ $\\ce{Mg^2+}$ polarizes $\\ce{CO3^2-}$ strongly, pulling one $\\ce{O^2-}$ toward itself to form $\\ce{MgO + CO2}$ at low T; bulky $\\ce{Ba^2+}$ stabilizes $\\ce{BaCO3}$ up to $> 1300^\\circ\\text{C}$!',
          ],
          finalAnswerLatex: '(a)\\; \\text{m.p. } \\ce{FeCl2 > FeCl3}, \\quad (b)\\; \\text{AgI deepest}, \\quad (c)\\; T_{\\text{decomp}}: \\ce{BaCO3 > MgCO3}',
          takeaway: 'Thermal stability of carbonates, nitrates, and hydroxides of Groups 1 & 2 **INCREASES down the group** ($1/\\phi$ shrinks cation polarization!).',
          isQuickCore: true,
        },
      ],
      traps: [
        {
          id: 't-4-2-5',
          trap: 'Ranking $\\text{AlCl}_3$ higher melting than $\\text{NaCl}$ or $\\text{MgCl}_2$ because $\\text{Al}^{3+}$ charge is $+3$.',
          correction: 'Covalent polarization converts anhydrous $\\text{AlCl}_3$ into molecular $\\text{Al}_2\\text{Cl}_6$ dimers (sublimes at $180^\\circ\\text{C}$!), much lower than ionic $\\text{NaCl}$ ($801^\\circ\\text{C}$)! Notice **m.p. NaCl > MgCl₂ > AlCl₃** while **lattice energy AlF₃ > MgF₂ > NaF**!',
        },
      ],
      rapidSummary: [
        'Higher covalent character → lower m.p. (SnCl₄ liquid vs SnCl₂ solid; NaCl 801°C > AlCl₃ 180°C), lower ionic conductivity, deeper colour.',
        'Group 1 & 2 carbonate/nitrate thermal stability increases cleanly down the group (smaller cation destabilizes polyatomic anion!).',
      ],
    },
  ],
  masterSummary: [
    'Born–Haber equation links sublimation, bond dissociation, IE, Δ_egH, Δ_fH° cleanly to Lattice Enthalpy U.',
    'Lattice magnitude |U| ∝ |q₁q₂| / (r_+ + r_-); hydration enthalpy competes with U to decide water solubility.',
    'Fajans covalent character rises with small high-charge cation, large high-charge anion, and d¹⁰ pseudo-noble shell.',
  ],
  revisionChecklist: [
    'Compute unknown Born–Haber step (including stoichiometric factors for MX₂ or M₂O₃).',
    'Explain opposite solubility trends of Group 2 sulfates vs Group 2 hydroxides quantitatively.',
    'Compare melting points (CaCl₂ vs SnCl₄, NaCl vs AlCl₃), AgX colours, and carbonate stability using Fajans.',
  ],
};
