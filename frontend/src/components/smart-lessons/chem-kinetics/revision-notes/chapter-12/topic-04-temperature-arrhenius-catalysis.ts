import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_04_TEMPERATURE_ARRHENIUS_CATALYSIS: ChemTopicData = {
  id: 'ch12-topic-04',
  number: 4,
  title: 'Temperature Dependence of the Rate of a Reaction',
  shortTitle: 'Temp, Arrhenius & Catalysis',
  priority: 'Very High',
  estimatedMinutes: 22,
  recommendedModulesLabel: '5 Modules (4.1–4.5)',
  syllabusCoverage: [
    'Empirical Q₁₀ Rule (~2–3× per 10 K Rise) & Maxwell–Boltzmann High-Energy Tail Expansion',
    'Arrhenius Equation k = A exp(−E_a/RT), Pre-Exponential Factor A, Threshold Energy & Linear Plots',
    'Two-Temperature Arrhenius Solver & Forward/Reverse Barrier Relation (Δ_r H = E_a,f − E_a,b)',
    'Catalysts & Activated Complex Profile: Lowering E_a Without Shifting ΔG, ΔH, or K_eq',
    'Apparent Negative / Zero Activation Energies in Pre-Equilibrium & Radical Reactions',
  ],
  overviewSummary:
    'Explains exponential Boltzmann temperature sensitivity, linearizes Arrhenius data ($\\ln k$ vs $1/T$), connects kinetics to enthalpy ($E_{a,f} - E_{a,b}$), and captures catalyst vs equilibrium boundaries.',
  modules: [
    {
      id: 'mod-12-4-1',
      code: '4.1',
      title: 'Why $+10\\text{ K}$ Doubles Rate: Maxwell–Boltzmann Energy Tail Shift',
      shortTitle: 'Boltzmann Energy Shift',
      priority: 'Very High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'For typical reactions ($E_a \\approx 50\\text{ kJ mol}^{-1}$), a $+10\\text{ K}$ warming near $300\\text{ K}$ raises average collision velocity ($\\propto \\sqrt{T}$) by barely $1.6\\%$, **YET reaction rate DOUBLES or TRIPLES ($Q_{10} \\approx 2\\text{--}3$)**! Why? Heating flattens the **Maxwell–Boltzmann distribution** rightwards so the **active fraction $e^{-E_a / RT}$ beyond threshold $E_a$ doubles**!',
      diagrams: ['maxwell-boltzmann-temp-shift'],
      diagramCaptions: {
        'maxwell-boltzmann-temp-shift': 'Peak flattens and moves right at T+10 K while total area stays 1, roughly doubling the shaded active fraction E ≥ E_a.',
      },
      rapidSummary: [
        'Note what falls at higher $T$: peak height (most-probable energy fraction) DROPS, while peak position and $>E_a$ active tail RISE!',
      ],
    },
    {
      id: 'mod-12-4-2',
      code: '4.2',
      title: 'Arrhenius Equation ($k = A e^{-E_a/RT}$), Asymptotic $T \\to \\infty$ & Linear Plots',
      shortTitle: 'Arrhenius & Plots',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'The Arrhenius equation links the rate constant exponentially to temperature: $k = A e^{-E_a/RT}$, where the pre-exponential factor $A$ shares the exact units of $k$ and $E_a$ is the activation energy ($\\text{J mol}^{-1}$). As $T \\to \\infty$, $e^{-E_a/RT} \\to 1$ and $k$ approaches its upper ceiling $A$. Plotting $\\ln k$ vs $1/T$ gives a straight line with slope $-E_a/R$ and intercept $\\ln A$, whereas plotting $\\log_{10} k$ vs $1/T$ gives slope $-E_a/(2.303\\,R)$ and intercept $\\log_{10} A$.',
      diagrams: ['arrhenius-ln-k-linear-plot'],
      diagramCaptions: {
        'arrhenius-ln-k-linear-plot': 'Extracting -E_a/R slope and ln A y-intercept cleanly from ln k vs 1/T.',
      },
      formulas: [
        {
          id: 'f-12-4-2',
          title: 'Arrhenius Exponential, Linear Regression & High-$T$ Limit',
          latex: 'k = A\\,e^{-E_a / RT}, \\qquad \\ln k = \\ln A - \\frac{E_a}{RT}, \\qquad \\log_{10} k = \\log_{10} A - \\frac{E_a}{2.303\\,R}\\left(\\frac{1}{T}\\right)',
          symbols: 'As **$T \\to \\infty$ or $E_a \\to 0$**, $e^{-E_a/RT} \\to 1$, so **$k \\to A$** (physical ceiling of frequency factor $A$!)',
          units: '**WATCH UNITS**: $E_a$ given in $\\text{kJ mol}^{-1}$ MUST multiply by $1000$ before dividing by $R = 8.314\\text{ J mol}^{-1}\\text{K}^{-1}$!',
          commonMistake: 'Reading slope of $\\log_{10} k$ vs $1/T$ as $-E_a/R$ instead of $-E_a / (2.303\\,R)$, OR comparing $A$ units wrong ($A$ shares the exact units of $k$!).',
        },
      ],
      rapidSummary: [
        'Between two reactions, the one with **LARGER $E_a$** accelerates MORE sharply ($k_2/k_1$ bigger) for any given temperature rise!',
      ],
    },
    {
      id: 'mod-12-4-3',
      code: '4.3',
      title: 'Two-Temperature Solver & Reaction Enthalpy Link ($\\Delta_r H = E_{a,f} - E_{a,b}$)',
      shortTitle: 'Two-T & ΔH Link',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Eliminating pre-exponential factor $A$ across two temperatures $T_1$ and $T_2$ yields $E_a$ cleanly from $\\log_{10}(k_2/k_1)$, while energy-coordinate conservation couples forward and reverse barriers directly via **$\\Delta_r H = E_{a,f} - E_{a,b}$**.',
      interactiveTool: 'arrhenius-boltzmann-lab',
      formulas: [
        {
          id: 'f-12-4-3',
          title: 'Two-Temperature Arrhenius + Forward/Reverse Barrier Conservation',
          latex: '\\log_{10}\\left(\\frac{k_2}{k_1}\\right) = \\frac{E_a}{2.303\\,R}\\left(\\frac{T_2 - T_1}{T_1 T_2}\\right), \\qquad \\Delta_r H = E_{a,f} - E_{a,b}, \\qquad E_{\\text{threshold}} = E_{\\text{reactants}} + E_a',
          symbols: 'Endothermic ($\\Delta H > 0 \\implies E_{a,f} > E_{a,b}$, hence **$E_{a,f} \\ge \\Delta H$ ALWAYS!**); Exothermic ($\\Delta H < 0 \\implies E_{a,f} < E_{a,b}$)',
          units: '$T_1, T_2$ strictly in Kelvin ($\\text{K}$)',
        },
      ],
      workedExamples: [
        {
          id: 'ex-12-4-3',
          title: 'NCERT Benchmark: Rate Doubles ($k_2 = 2k_1$) from $298\\text{ K}$ to $308\\text{ K}$',
          prompt: 'Rate constant doubles when temperature rises from $298\\text{ K}$ to $308\\text{ K}$. Calculate $E_a$ ($R = 8.314\\text{ J K}^{-1}\\text{mol}^{-1}$, $\\log_{10} 2 = 0.3010$).',
          steps: [
            '$0.3010 = \\frac{E_a}{2.303 \\times 8.314}\\left(\\frac{308 - 298}{298 \\times 308}\\right) = \\frac{E_a}{19.147} \\cdot \\frac{10}{91784}$.',
            '$E_a = 0.3010 \\times 19.147 \\times 9178.4 = 52{,}897\\text{ J mol}^{-1} \\approx 52.9\\text{ kJ mol}^{-1}$.',
          ],
          finalAnswerLatex: 'E_a \\approx 52.9\\text{ kJ mol}^{-1}',
          takeaway: 'Memorize $298 \\to 308\\text{ K}$ doubling benchmark $\\approx 53\\text{ kJ mol}^{-1}$ for instant sanity checks!',
        },
      ],
      rapidSummary: [
        'For any endothermic reaction with enthalpy $+\\Delta H$, forward activation energy can NEVER be smaller than $\\Delta H$ ($E_{a,f} \\ge \\Delta H$)!',
      ],
    },
    {
      id: 'mod-12-4-4',
      code: '4.4',
      title: 'Catalysis, Activated Complex vs Intermediate & Equilibrium Preservation',
      shortTitle: 'Catalysis Mechanism',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Adding a small amount of catalyst lowers forward and backward activation barriers equally along a new reaction route—dramatically cutting time to reach equilibrium without shifting **$K_{\\text{eq}}$**, **$\\Delta_r G$**, or **$\\Delta_r H$**.',
      diagrams: ['catalyst-reaction-coordinate-profile'],
      diagramCaptions: {
        'catalyst-reaction-coordinate-profile': 'Lowered activation saddle point preserves reactant and product enthalpy levels exactly.',
      },
      interactiveTool: 'catalyst-profile-lab',
      keyPoints: [
        { id: 'kp-12-4-4a', text: 'A positive **catalyst** provides an **alternative pathway of lower activation energy ($E_a\' < E_a$)** via temporary bonding into a distinct activated complex.' },
        { id: 'kp-12-4-4b', text: 'Because both forward ($E_{a,f}$) and reverse ($E_{a,b}$) barriers drop by the **same amount $\\Delta E_a$**, $k_f$ and $k_b$ accelerate by identical factor $e^{\\Delta E_a / RT}$ $\\implies$ **$K_{\\text{eq}} = k_f / k_b$ and $\\Delta_r G, \\Delta_r H$ remain UNCHANGED!**' },
        { id: 'kp-12-4-4c', text: 'Unlike an isolatable reaction **intermediate** sitting in an energy valley (minimum), an **activated complex ($\\ddagger$)** sits at an unstable **potential energy peak (maximum)** and breaks bonds immediately ($\\sim 10^{-13}\\text{ s}$).' },
      ],
      rapidSummary: [
        'Catalyst does NOT shift $K_{\\text{eq}}$ or catalyze non-spontaneous $\\Delta G > 0$ reactions; it solely speeds approach to equilibrium!',
      ],
    },
    {
      id: 'mod-12-4-5',
      code: '4.5',
      title: 'Edge Barrier Cases: Free-Radical Zero-$E_a$ & Apparent Negative $E_a$',
      shortTitle: 'Zero / Negative E_a',
      priority: 'High',
      estimatedMinutes: 3,
      syllabusTag: 'IISER Extension',
      isExtension: true,
      conceptSnapshot:
        'Barrierless radical recombinations ($2\\,\\ce{CH3^. -> C2H6}$) show $E_a \\approx 0$ (rate almost $T$-invariant), whereas rare termolecular reactions like **$2\\ce{NO + O2 -> 2NO2}$** follow an exothermic pre-equilibrium dimer ($\\ce{2NO <=> N2O2}$, $\\Delta H_1 < 0$) making observed $k_{\\text{obs}} = K_1 k_2$ **decrease slightly on heating (apparent negative $E_a$)**!',
      rapidSummary: [
        'Only exothermic pre-equilibrium complex mechanisms yield negative apparent $E_a$; elementary steps NEVER have negative $E_a$.',
      ],
    },
  ],
  masterSummary: [
    'Heating $+10\\text{ K}$ doubles rate not via speed ($+1.6\\%$) but by doubling molecules in the Boltzmann high-energy tail $> E_a$.',
    'Slope of $\\ln k$ vs $1/T$ equals $-E_a/R$; convert $E_a$ from $\\text{kJ}$ to $\\text{J}$ ($\\times 1000$) before dividing by $8.314$.',
    'Catalysts lower forward & reverse $E_a$ identically, preserving $\\Delta_r H, \\Delta_r G$, and equilibrium constant $K_{\\text{eq}}$.',
  ],
  revisionChecklist: [
    'Avoided $2.303$ omission between $\\ln k$ vs $1/T$ and $\\log_{10} k$ vs $1/T$ plots.',
    'Verified $k_{\\text{cat}} / k_{\\text{uncat}} = e^{\\Delta E_a / RT}$ boost in Interactive Labs 4 & 5.',
    'Checked thermodynamic identity $\\Delta_r H = E_{a,f} - E_{a,b}$ across exothermic and endothermic diagrams.',
  ],
};
