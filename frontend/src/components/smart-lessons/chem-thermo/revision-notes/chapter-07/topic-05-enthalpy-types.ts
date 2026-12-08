import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_05_ENTHALPY_TYPES: ChemTopicData = {
  id: 'ch7-topic-05',
  number: 5,
  title: 'Enthalpies for Different Types of Reactions',
  shortTitle: 'Enthalpy Types & Hess',
  priority: 'Very High',
  estimatedMinutes: 40,
  recommendedModulesLabel: '7 Modules (5.1–5.7)',
  syllabusCoverage: [
    'Standard enthalpy of formation (Δ_fH°): 1 mol compound from stable reference elements (Δ_fH° = 0)',
    'Hess’s Law of Constant Heat Summation: indirect Δ_fH° / cycle solving',
    'Enthalpy of combustion (Δ_cH° < 0): 1 mol fuel rule & Δ_rH = Σ Δ_cH(reactants) − Σ Δ_cH(products)',
    'Enthalpies of atomization (Δ_aH°), ionization, electron gain & Born–Haber lattice energy cycles',
    'Bond dissociation vs mean bond enthalpy (Σ BE_react − Σ BE_prod) & Resonance energy',
    'Enthalpies of phase transformations (fusion, vaporization, sublimation) & Trouton’s approximation',
    'Enthalpy of solution (Δ_latH + Δ_hydH), infinite dilution & neutralization (−57.1 kJ/eq vs weak/HF!)',
  ],
  overviewSummary:
    'Covers every specialized NCERT reaction enthalpy definition, sign convention, Hess’s Law pathway summation, bond-energy vs resonance calculation, Born–Haber crystal cycle, and neutralization anomalies.',
  modules: [
    {
      id: 'mod-7-5-1',
      code: '5.1',
      title: 'Standard Enthalpy of Formation ($\\Delta_f H^\\circ$) & The Elements-$=0$ Rule',
      shortTitle: 'Enthalpy of Formation',
      priority: 'Very High',
      estimatedMinutes: 6,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        '**$\\Delta_f H^\\circ$** is the enthalpy change when **strictly $1\\text{ mole}$** of a compound forms directly from its **constituent elements in their most stable reference states** ($298\\text{ K}, 1\\text{ bar}$, where $\\Delta_f H^\\circ(\\text{ref element}) \\equiv 0$).',
      formulas: [
        {
          id: 'f-7-5-1',
          title: 'General $\\Delta_r H^\\circ$ From Tabulated $\\Delta_f H^\\circ$ Values',
          latex: '\\Delta_r H^\\circ = \\sum \\nu_P\\,\\Delta_f H^\\circ(\\text{Products}) - \\sum \\nu_R\\,\\Delta_f H^\\circ(\\text{Reactants})',
          symbols: 'Products minus Reactants! Reference states ($\\text{O}_2(g), \\text{H}_2(g), \\text{C}_{\\text{graphite}}, \\text{Br}_2(l), \\text{P}_4(\\text{white})$) contribute ZERO',
          units: '$\\text{kJ mol}^{-1}$',
          condition: 'Caution: Neither $\\ce{2HCl}$ ($2\\text{ mol}$ product) nor $\\ce{CO(g) + 0.5 O2 -> CO2(g)}$ ($\\text{CO}$ is NOT an element!) equals $\\Delta_f H^\\circ$ directly!',
        },
      ],
      traps: [
        {
          id: 't-7-5-1',
          trap: 'Calling $\\Delta_r H$ of $\\ce{H2(g) + Br2(g) -> 2HBr(g)}$ the enthalpy of formation $\\Delta_f H^\\circ(\\ce{HBr})$.',
          correction: 'Two violations at once! $\\ce{Br2}$ must be **liquid ($\\text{Br}_2(l)$)** in standard reference state AND coefficient of $\\ce{HBr}$ must be **1 mole** ($\\frac{1}{2}\\ce{H2(g)} + \\frac{1}{2}\\ce{Br2(l)} \\to \\ce{HBr(g)}$)!',
        },
      ],
      rapidSummary: [
        'Δ_f H° = 1 mole formed strictly from elements in reference states (Δ_rH° = Σ Δ_fH°(P) − Σ Δ_fH°(R)).',
        'Notice CaO(s) + CO₂(g) → CaCO₃(s) is NOT Δ_fH°(CaCO₃) because CaO and CO₂ are compounds, not elements!',
      ],
    },
    {
      id: 'mod-7-5-2',
      code: '5.2',
      title: "Hess's Law of Constant Heat Summation: Cycle & Indirect Solvers",
      shortTitle: "Hess's Law",
      priority: 'Very High',
      estimatedMinutes: 6,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Because enthalpy $H$ is a state function, **total $\\Delta_r H$ for a net transformation equals the algebraic sum of enthalpy steps along ANY sequence of balanced chemical steps connecting identical initial and final states**.',
      diagrams: ['hess-law-cycle'],
      interactiveTool: 'hess-cycle-combiner-lab',
      workedExamples: [
        {
          id: 'ex-7-5-2',
          title: 'Indirect Determination of $\\Delta_f H^\\circ(\\ce{CO(g)})$ & Methane Formation',
          prompt:
            'Given combustion heats: $\\ce{C(graphite) + O2 -> CO2}$ ($-393.5$), $\\ce{H2 + 0.5 O2 -> H2O(l)}$ ($-285.8$), and $\\ce{CH4 + 2O2 -> CO2 + 2H2O(l)}$ ($-890.3\\text{ kJ}$), find $\\Delta_f H^\\circ(\\ce{CH4(g)})$.',
          steps: [
            'Target equation: $\\ce{C(graphite) + 2H2(g) -> CH4(g)}$.',
            'Keep C combustion ($\\times 1$: $-393.5$), double $\\ce{H2}$ combustion ($\\times 2$: $2\\times(-285.8) = -571.6$), and **flip $\\ce{CH4}$ combustion** ($\\times(-1)$: $+890.3$).',
            'Sum algebraically ($\\text{O}_2, \\text{CO}_2, 2\\text{H}_2\\text{O}$ cancel cleanly!): $-393.5 - 571.6 + 890.3 = \\mathbf{-74.8\\text{ kJ/mol}}$.',
          ],
          finalAnswerLatex: '\\Delta_f H^\\circ(\\ce{CH4(g)}) = -74.8\\text{ kJ/mol}',
          takeaway: 'Notice **combustion sums reverse Formation sums**: $\\Delta_r H^\\circ = \\sum \\Delta_c H^\\circ(\\text{Reactants}) - \\sum \\Delta_c H^\\circ(\\text{Products})$ — instant 10-second IAT shortcut!',
          isQuickCore: true,
        },
      ],
      rapidSummary: [
        'Hess’s Law is direct proof that H is a state function (route-independent).',
        'Algebraically scale, add, and flip known thermochemical equations preserving phase labels until target equation emerges.',
      ],
    },
    {
      id: 'mod-7-5-3',
      code: '5.3',
      title: 'Enthalpy of Combustion ($\\Delta_c H^\\circ < 0$), Fuel Calorific Value & Shortcut',
      shortTitle: 'Combustion (Δ_cH°)',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        '**Standard Enthalpy of Combustion ($\\Delta_c H^\\circ$)** is ALWAYS **exothermic ($<0$)** for complete oxidation of **strictly $1\\text{ mole}$** of substance with excess $\\ce{O2}$ to $\\ce{CO2(g)}$, $\\ce{H2O(l)}$, $\\ce{SO2(g)}$ — letting you solve any reaction instantaneously via **Reactants minus Products**!',
      formulas: [
        {
          id: 'f-7-5-3',
          title: 'Reaction Enthalpy from Combustion Heats & Calorific Value',
          latex: '\\Delta_r H^\\circ = \\sum \\nu_R\\,\\Delta_c H^\\circ(\\text{Reactants}) - \\sum \\nu_P\\,\\Delta_c H^\\circ(\\text{Products}), \\qquad \\text{Calorific Value} = \\frac{|\\Delta_c H^\\circ|}{M}',
          symbols: 'Combustion tables use **REACTANTS − PRODUCTS** (opposite sign order vs Formation Tables!)',
          units: '$\\text{kJ mol}^{-1}$; Calorific value in $\\text{kJ g}^{-1}$',
          condition: 'Remember Hydrogen boasts the highest fuel calorific value ($\\approx 143\\text{ kJ/g}$) over methane ($55.6$), LPG, and glucose ($15.6\\text{ kJ/g}$)!',
        },
      ],
      rapidSummary: [
        'Combustion Δ_cH° is defined per 1 mole of substance oxidized completely (always < 0 except N₂/F₂ oxides).',
        'Crucial contrast: Δ_rH = Σ Δ_fH(Prod) − Σ Δ_fH(React) vs Σ Δ_cH(React) − Σ Δ_cH(Prod)!',
      ],
    },
    {
      id: 'mod-7-5-4',
      code: '5.4',
      title: 'Enthalpies of Atomization ($\\Delta_a H^\\circ$), Ionization, Electron Gain & Born–Haber',
      shortTitle: 'Atomization & Born–Haber',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        '**$\\Delta_a H^\\circ$** converts **$1\\text{ mole}$** of bonds/solid cleanly into gaseous isolated atoms ($\\ce{Na(s) -> Na(g)}$ equals $\\Delta_{\\text{sub}}H$; **$\\frac{1}{2}\\ce{Cl2(g) -> Cl(g)}$** equals $\\frac{1}{2}\\Delta_{\\text{bond}}H$!), feeding directly into the **Born–Haber lattice cycle**.',
      keyPoints: [
        {
          id: 'kp-7-5-4a',
          text: '**Diatomic $\\Delta_a H^\\circ$ vs Bond Dissociation Trap:** For homonuclear diatomics, **$\\Delta_a H^\\circ(\\ce{H2}) = \\text{Bond Energy}(\\ce{H–H}) = 435\\text{ kJ/mol}$** produces **2 moles** of $\\ce{H(g)}$, whereas **$1\\text{ mol}$** $\\ce{CH4(g) -> C(g) + 4H(g)}$ gives $\\Delta_a H^\\circ(\\ce{CH4}) = 1665\\text{ kJ/mol} \\implies$ **mean $\\text{C–H}$ bond enthalpy $= 1665/4 = 416\\text{ kJ/mol}$**!',
        },
        {
          id: 'kp-7-5-4b',
          text: '**Born–Haber Sign Reminder:** $\\Delta_{\\text{lattice}}H^\\circ(\\ce{NaCl}) = +788\\text{ kJ/mol}$ in NCERT defines separating solid salt **into** gaseous $\\text{Na}^+(g)+\\text{Cl}^-(g)$ ($U_{\\text{form}} = -788$), summing cleanly with $\\Delta_{\\text{sub}}H + \\frac{1}{2}\\Delta_{\\text{diss}}H + IE_1 + \\Delta_{eg}H_1 = \\Delta_f H^\\circ$!',
        },
      ],
      rapidSummary: [
        'For monatomic solid metals, Δ_a H° = Δ_sub H°; for diatomics X₂, Δ_a H°(X₂) = Bond Dissociation Enthalpy = Δ_bond H(X–X).',
        'All first steps of Born–Haber (sublimation, ½ dissociation, IE) are positive; only Δ_egH₁ (halogens) and lattice formation are negative.',
      ],
    },
    {
      id: 'mod-7-5-5',
      code: '5.5',
      title: 'Mean Bond Enthalpies ($\\text{Broken} - \\text{Formed}$) & Resonance Stabilization',
      shortTitle: 'Bond Enthalpies & Resonance',
      priority: 'Very High',
      estimatedMinutes: 6,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'For gas-phase reactions, $\\Delta_r H^\\circ$ approximates the endothermic cost to **snap every reactant bond** minus the exothermic payout upon **forming every product bond** — leaving any gap between experimental hydrogenation/combustion and idealized localized bonds as **Resonance Energy**.',
      diagrams: ['bond-enthalpy-neutralization'],
      formulas: [
        {
          id: 'f-7-5-5',
          title: 'Gas-Phase Bond Energy Estimator & Resonance Energy Formula',
          latex: '\\Delta_r H^\\circ \\approx \\sum BE(\\text{reactant bonds broken}) - \\sum BE(\\text{product bonds formed}), \\qquad E_{\\text{res}} = \\Delta H^\\circ_{\\text{calc (localized)}} - \\Delta H^\\circ_{\\text{observed}}',
          symbols: 'STRICTLY for **ideal gases**! If a solid or liquid ($\\ce{H2O(l)}$ or $\\ce{C(s)}$) appears, first include phase $\\Delta_{\\text{vap}}H / \\Delta_{\\text{sub}}H$!',
          units: '$\\text{kJ mol}^{-1}$',
          condition: 'Resonance stabilization makes real Benzene ($\\Delta H_{\\text{hyd}} = -208\\text{ kJ}$) MORE stable / LESS exothermic than 3×Cyclohexene ($-360\\text{ kJ}$) by $152\\text{ kJ/mol}$!',
        },
      ],
      traps: [
        {
          id: 't-7-5-5',
          trap: 'Using Bond Energies directly when reactants contain **graphite $\\ce{C(s)}$** OR products contain **liquid water $\\ce{H2O(l)}$**, OR writing `Products − Reactants`.',
          correction: 'Bond Enthalpies apply ONLY to breaking **gaseous covalent molecules into gaseous atoms** ($\\text{C(s)} \\to \\text{C(g)}$ costs $+717\\text{ kJ/mol}$ sublimation; $\\text{H}_2\\text{O}(g)\\to(l)$ releases $-44\\text{ kJ/mol}$!) AND ALWAYS take **`Broken (Reactants) − Formed (Products)`**!',
        },
      ],
      rapidSummary: [
        'Three sign rules: Δ_rH = Σ Δ_fH(Prod) − Σ Δ_fH(React) = Σ Δ_cH(React) − Σ Δ_cH(Prod) = Σ BE(React broken) − Σ BE(Prod formed)!',
        'Never plug liquids/solids directly into BE formulas without adding phase-change enthalpies.',
      ],
    },
    {
      id: 'mod-7-5-6',
      code: '5.6',
      title: 'Enthalpies of Phase Transformations ($\\Delta_{\\text{fus}},\\;\\Delta_{\\text{vap}},\\;\\Delta_{\\text{sub}}$)',
      shortTitle: 'Phase Enthalpies',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Melting, boiling, and subliming overcome intermolecular cohesive forces cleanly at constant temperature and $1\\text{ bar}$: all three are **strictly endothermic ($>0$)**, tied by **$\\Delta_{\\text{sub}} H^\\circ = \\Delta_{\\text{fus}} H^\\circ + \\Delta_{\\text{vap}} H^\\circ$** at identical temperature.',
      tables: [
        {
          title: 'Phase Transformation Benchmark Magnitudes ($\\text{H}_2\\text{O}$ Reference)',
          headers: ['Transition', 'Symbol', '$\\text{H}_2\\text{O}$ Benchmark Value', 'Physical Magnitude Note'],
          rows: [
            { cells: ['Fusion ($s \\to l$, $273\\text{ K}$)', '$\\Delta_{\\text{fus}} H^\\circ$', '$+6.01\\text{ kJ/mol}$', 'Partial loosening of 3D H-bond ice crystal ($\\sim 15\\%$ broken)'] },
            { cells: ['Vaporization ($l \\to g$, $373\\text{ K}$)', '$\\Delta_{\\text{vap}} H^\\circ$', '$+40.66\\text{ kJ/mol}$ ($44.0$ at $298\\text{ K}$)', 'Huge! Severs ALL liquid H-bonds + performs $PV$ expansion ($\\Delta_{\\text{vap}}H \\gg \\Delta_{\\text{fus}}H$)'] },
            { cells: ['Sublimation ($s \\to g$)', '$\\Delta_{\\text{sub}} H^\\circ$', '$\\approx 51.0\\text{ kJ/mol}$ ($273\\text{ K}$)', 'Sum of fusion + vaporization ($\\ce{CO2}$ dry ice, $\\ce{I2}$, camphor, naphthalene)'] },
          ],
        },
      ],
      rapidSummary: [
        'Δ_sub H° = Δ_fus H° + Δ_vap H° (by Hess’s Law at constant T); ALWAYS Δ_vap H ≫ Δ_fus H.',
        'At 298 K, Δ_vap H°(H₂O) = +44.0 kJ/mol vs +40.66 kJ/mol at 373 K (drops slightly as T rises!).',
      ],
    },
    {
      id: 'mod-7-5-7',
      code: '5.7',
      title: 'Enthalpy of Solution ($\\Delta_{\\text{lat}}H + \\Delta_{\\text{hyd}}H$), Dilution & Neutralization ($-57.1\\text{ kJ}$ vs $\\text{HF}$)',
      shortTitle: 'Solution & Neutralization',
      priority: 'Very High',
      estimatedMinutes: 7,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Dissolving an ionic crystal trades endothermic **lattice breakup ($+\\Delta_{\\text{lat}}H$)** against exothermic **ion hydration ($-\\Delta_{\\text{hyd}}H$)**, while neutralizing strong acid + strong base universally liberates **$-57.1\\text{ kJ/eq}$** (**EXCEPTION: $\\ce{HF + NaOH} = -68.6\\text{ kJ/eq}$**!).',
      interactiveTool: 'bond-bornhaber-neut-lab',
      keyPoints: [
        {
          id: 'kp-7-5-7a',
          text: '**Hydrated vs Anhydrous Salts ($\\ce{CuSO4}$):** Dissolving anhydrous $\\ce{CuSO4(s)}$ releases heat ($-66.5\\text{ kJ/mol}$, includes hydration), whereas dissolving pre-hydrated $\\ce{CuSO4\\cdot 5H2O(s)}$ absorbs heat ($+11.7\\text{ kJ/mol}$) — difference equals enthalpy of hydration ($-78.2\\text{ kJ/mol}$)!',
        },
        {
          id: 'kp-7-5-7b',
          text: '**Neutralization Magnitudes:** Strong $\\ce{HCl + NaOH}$ gives $-57.1\\text{ kJ/eq}$ ($\\ce{H+ + OH- -> H2O}$); **weak acid** ($\\text{CH}_3\\text{COOH}\\;-55.2$, $\\text{HCN}\\;-12.1$) drops in magnitude because endothermic acid dissociation consumes $-1.9$ to $+45\\text{ kJ/eq}$ — **EXCEPT weak $\\ce{HF}$ ($-68.6\\text{ kJ/eq}$)** because compact $\\text{F}^-$ hydration ($-515\\text{ kJ/mol}$) is massively exothermic!',
        },
      ],
      rapidSummary: [
        'Δ_sol H° = Δ_lattice H° (>0) + Δ_hyd H° (<0); NaCl = +788 − 784 = +4 kJ/mol (endothermic yet entropy-spontaneous!).',
        'Neutralization: Strong acid+base = −57.1 kJ/eq; weak acid < 57.1 kJ/eq EXCEPT HF (−68.6 kJ/eq)!',
      ],
    },
  ],
  masterSummary: [
    'Match formula sign order cleanly: Formation (Prod − React) vs Combustion & Bond Energies (React − Prod).',
    'Δ_fH° demands strictly 1 mole formed from reference elements (graphite, rhombic S, white P₄, Br₂(l), I₂(s)).',
    'Δ_solH° = Δ_latH° + Δ_hydH°; Neutralization of strong acid/base = −57.1 kJ/eq (HF exception = −68.6 kJ/eq!).',
  ],
  revisionChecklist: [
    'Solve indirect Hess formation & combustion problems rapidly using React − Prod combustion shortcut.',
    'Compute Resonance Energy cleanly from hydrogenated or combustion heats (observed vs Kekulé).',
    'Explain why CH₃COOH < 57.1 kJ yet HF > 57.1 kJ (68.6 kJ) in neutralization calorimetry.',
  ],
};
