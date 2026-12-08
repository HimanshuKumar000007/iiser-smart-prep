import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_06_SPONTANEITY: ChemTopicData = {
  id: 'ch7-topic-06',
  number: 6,
  title: 'Spontaneity',
  shortTitle: 'Entropy & Spontaneity',
  priority: 'Very High',
  estimatedMinutes: 30,
  recommendedModulesLabel: '5 Modules (6.1–6.5)',
  syllabusCoverage: [
    'Meaning of spontaneous (unidirectional natural) processes & failure of enthalpy ΔH < 0 alone',
    'Entropy (S) molecular disorder, Boltzmann microstates (S = k_B ln W) & Clausius ΔS = q_rev / T',
    'Quantitative ΔS formulas: ideal gas ΔS(T,V) & ΔS(T,P), phase transition ΔH/T, mixing & Trouton’s rule',
    'Second Law of Thermodynamics: Universe Entropy ΔS_total = ΔS_sys + ΔS_surr > 0 vs reversible = 0',
    'Third Law of Thermodynamics (S → 0 at 0 K) & residual entropy exceptions (CO, N₂O, H₂O ice)',
  ],
  overviewSummary:
    'Explains why endothermic processes still happen naturally—introducing microscopic Boltzmann & macroscopic Clausius entropy, ideal-gas & phase entropy calculations, the Second Law universe criterion, and Third Law zero-kelvin residuals.',
  modules: [
    {
      id: 'mod-7-6-1',
      code: '6.1',
      title: 'What Makes a Process Spontaneous? Limits of Exothermicity ($\\Delta H < 0$)',
      shortTitle: 'Limits of Enthalpy',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'A **spontaneous process** proceeds naturally in one direction once initiated (with **no ongoing external work input** — irreversible in isolation!), and **exothermicity ($\\Delta H < 0$) CANNOT be the sole criterion** because many endothermic processes ($\\Delta H > 0$) run spontaneously!',
      keyPoints: [
        {
          id: 'kp-7-6-1a',
          text: '**Spontaneous ≠ Fast:** Thermodynamics predicts ONLY directional feasibility, NEVER speed/rate! Diamond $\\to$ Graphite is thermodynamically spontaneous at $298\\text{ K}$ ($\\Delta G^\\circ = -2.9\\text{ kJ/mol}$), yet huge $E_a$ keeps diamonds intact forever!',
        },
        {
          id: 'kp-7-6-1b',
          text: '**Endothermic Spontaneous Proofs ($\\Delta H > 0$):** Melting ice at $298\\text{ K}$ ($+6.0\\text{ kJ}$), evaporation of water/acetone, dissolving $\\ce{NH4Cl}$ or $\\ce{NaCl}$ ($+4\\text{ kJ/mol}$), and free vacuum mixing of two ideal gases ($\\Delta H = 0$) — ALL driven forward by **Entropy dispersal ($\\Delta S > 0$)**!',
        },
      ],
      rapidSummary: [
        'Spontaneity means directional feasibility without continuous work (slow diamond decay is still spontaneous!).',
        'Both exothermic enthalpy release AND entropy increase drive nature’s one-way arrow.',
      ],
    },
    {
      id: 'mod-7-6-2',
      code: '6.2',
      title: 'Entropy ($S$): Boltzmann Microstates ($k_B\\ln W$) & Clausius Definition ($q_{\\text{rev}}/T$)',
      shortTitle: 'Boltzmann & Clausius S',
      priority: 'Very High',
      estimatedMinutes: 6,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        '**Entropy ($S$)** quantifies macroscopic energy/matter dispersal as both **accessible quantum microstates ($S = k_B \\ln W$)** and reversible thermal energy per Kelvin (**$\\Delta S = \\int \\delta q_{\\text{rev}}/T$**), acting strictly as an extensive **State Function**.',
      interactiveTool: 'microstate-boltzmann-lab',
      formulas: [
        {
          id: 'f-7-6-2',
          title: 'Clausius State-Function Definition & Boltzmann Statistical Entropy',
          latex: '\\Delta S = \\frac{q_{\\text{rev}}}{T}\\;\\;(\\text{at constant }T), \\qquad S = k_B \\ln W \\quad (R = N_A k_B)',
          symbols: 'Careful: EVEN when a process runs **irreversibly**, $\\Delta S_{\\text{sys}}$ STILL uses the heat along an imaginary **reversible path** connecting identical endpoints!',
          units: '$\\text{J K}^{-1}\\text{mol}^{-1}$ (Wait! Enthalpy is in **kJ**, whereas Entropy is usually in **J** — watch factor of **$1000$**!)',
          condition: '$S_{\\text{gas}} \\gg S_{\\text{liquid}} > S_{\\text{solid}}$; increasing gas moles ($\\Delta n_g > 0$), rising $T$, dissociation, or liquid dissolution sharply increases $\\Delta S_{\\text{sys}}$!',
        },
      ],
      rapidSummary: [
        'Entropy measures dispersal of energy & molecules: Δn_g > 0, gas > liquid > solid, T↑, dissolution → ΔS > 0.',
        'Because S is a state function, ΔS(irreversible A→B) = ΔS(reversible A→B) = q_rev/T — NEVER plug q_irrev/T directly for ΔS_sys!',
      ],
    },
    {
      id: 'mod-7-6-3',
      code: '6.3',
      title: 'Calculating $\\Delta S$ Across Ideal-Gas, Heating, Mixing & Phase Paths',
      shortTitle: 'Entropy Calculations',
      priority: 'Very High',
      estimatedMinutes: 7,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Combining First Law reversible heat ($\\delta q_{\\text{rev}} = n C_V dT + P\\,dV$) divided by $T$ integrates every pure ideal-gas and phase-transition $\\Delta S$ problem cleanly in one equation.',
      formulas: [
        {
          id: 'f-7-6-3',
          title: 'Universal Ideal Gas Entropy & Phase Change Expressions',
          latex: '\\Delta S_{\\text{gas}} = n C_{V,m}\\ln\\frac{T_2}{T_1} + n R\\ln\\frac{V_2}{V_1} = n C_{P,m}\\ln\\frac{T_2}{T_1} + n R\\ln\\frac{P_1}{P_2}',
          symbols: 'Isothermal ($T_1=T_2$): **$nR\\ln(V_2/V_1) = 2.303\\,nR\\log_{10}(P_1/P_2)$**; Phase transition at $T_{\\text{tr}}$: **$\\Delta_{\\text{tr}}S = \\Delta_{\\text{tr}}H / T_{\\text{tr}}$**; Ideal gas mixing: **$-n_{\\text{tot}} R \\sum x_i\\ln x_i > 0$**',
          units: '$\\text{J K}^{-1}$',
          condition: '**Trouton’s Rule:** Most non-associated liquids obey $\\Delta_{\\text{vap}}S^\\circ = \\Delta_{\\text{vap}}H^\\circ / T_b \\approx \\mathbf{85\\text{–}88\\text{ J mol}^{-1}\\text{K}^{-1}}$ (H-bonded $\\text{H}_2\\text{O} \\approx 109\\text{ J/mol K}$ lies higher!)',
        },
      ],
      workedExamples: [
        {
          id: 'ex-7-6-3',
          title: 'Free Expansion vs Reversible Isothermal Expansion Entropy of $1\\text{ mol}$ Ideal Gas',
          prompt:
            'Calculate $\\Delta S_{\\text{sys}},\\;\\Delta S_{\\text{surr}},$ and $\\Delta S_{\\text{total}}$ when $1\\text{ mol}$ of ideal gas expands from $2\\text{ L}$ to $20\\text{ L}$ at $300\\text{ K}$ (a) **reversibly**, vs (b) **irreversibly into vacuum** (insulated free expansion).',
          steps: [
            'Since $\\Delta S_{\\text{sys}}$ depends ONLY on $(2\\text{ L}, 300\\text{ K}) \\to (20\\text{ L}, 300\\text{ K})$, **BOTH paths share identical $\\Delta S_{\\text{sys}}$**: $\\Delta S_{\\text{sys}} = 2.303(1)(8.314)\\log_{10}(20/2) = \\mathbf{+19.15\\text{ J K}^{-1}}$.',
            '(a) Reversible path transfers $q_{\\text{rev}} = -w_{\\text{rev}} = +5.74\\text{ kJ}$ from surroundings $\\implies \\Delta S_{\\text{surr}} = -5744 / 300 = \\mathbf{-19.15\\text{ J K}^{-1}} \\implies \\Delta S_{\\text{total}} = \\mathbf{0}$!',
            '(b) Free vacuum expansion swaps ZERO heat ($q = 0$) with surroundings $\\implies \\Delta S_{\\text{surr}} = \\mathbf{0} \\implies \\Delta S_{\\text{total}} = +19.15 + 0 = \\mathbf{+19.15\\text{ J K}^{-1} > 0}$ (Irreversible)!',
          ],
          finalAnswerLatex: '\\text{Rev}: \\Delta S_{\\text{sys}}=+19.15,\\;\\Delta S_{\\text{tot}}=0; \\qquad \\text{Free Irrev}: \\Delta S_{\\text{sys}}=+19.15,\\;\\Delta S_{\\text{tot}}=+19.15\\text{ J/K}',
          takeaway: 'Notice how **$\\Delta S_{\\text{sys}}$ stays identical** across reversible and free expansions, while **$\\Delta S_{\\text{surr}}$ distinguishes reversible ($=0$ net) from spontaneous ($>0$ net)**!',
          isQuickCore: true,
        },
      ],
      rapidSummary: [
        'Isothermal ΔS = 2.303 nR log(V₂/V₁); Isobaric heating ΔS = 2.303 nC_P log(T₂/T₁); Phase change ΔS = ΔH/T_transition.',
        'Adiabatic reversible (q_rev = 0) → Isentropic (ΔS_sys = 0); Adiabatic IRREVERSIBLE free expansion → ΔS_sys = nR ln(V₂/V₁) > 0!',
      ],
    },
    {
      id: 'mod-7-6-4',
      code: '6.4',
      title: 'Second Law of Thermodynamics: $\\Delta S_{\\text{total}} = \\Delta S_{\\text{sys}} + \\Delta S_{\\text{surr}} > 0$',
      shortTitle: 'Second Law Criterion',
      priority: 'Very High',
      estimatedMinutes: 6,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'A system CAN reduce its own entropy (**$\\Delta S_{\\text{sys}} < 0$**, e.g. crystallizing or rusting $\\ce{4Fe + 3O2 -> 2Fe2O3}$!) provided exothermic heat dumped into the surroundings raises **$+\\Delta S_{\\text{surr}}$** enough so that **$\\Delta S_{\\text{universe}} > 0$**.',
      diagrams: ['universe-entropy-spontaneity'],
      interactiveTool: 'entropy-second-law-lab',
      formulas: [
        {
          id: 'f-7-6-4',
          title: 'Clausius Inequality & Total Universe Entropy',
          latex: '\\Delta S_{\\text{total}} = \\Delta S_{\\text{sys}} + \\Delta S_{\\text{surr}} = \\Delta S_{\\text{sys}} - \\frac{\\Delta H_{\\text{sys}}}{T} \\;\\;\\begin{cases} > 0 & \\text{Spontaneous} \\\\ = 0 & \\text{Equilibrium (Reversible)} \\\\ < 0 & \\text{Non-spontaneous (Reverse runs)} \\end{cases}',
          symbols: 'Because the surroundings behave as an enormous constant-$T$ reservoir, $\\Delta S_{\\text{surr}} = q_{\\text{surr}}/T = -\\Delta H_{\\text{sys}}/T$',
          units: '$\\text{J K}^{-1}$',
          condition: 'For strictly **isolated** systems, $\\Delta S_{\\text{surr}} = 0 \\implies \\Delta S_{\\text{isolated}} > 0$ directly!',
        },
      ],
      rapidSummary: [
        'Second Law: ΔS_universe strictly INCREASES (> 0) for every spontaneous irreversible process and stays ZERO at equilibrium.',
        'At fixed T & P, ΔS_surr = −ΔH_sys / T.',
      ],
    },
    {
      id: 'mod-7-6-5',
      code: '6.5',
      title: 'Third Law of Thermodynamics & Zero-Point Residual Entropy ($\\ce{CO},\\;\\ce{H2O}$)',
      shortTitle: 'Third Law & Residual S₀',
      priority: 'High',
      estimatedMinutes: 6,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'The **Third Law of Thermodynamics (Nernst–Planck)** states that the entropy of any **pure, perfectly ordered crystalline substance vanishes identically at Absolute Zero ($\\lim_{T\\to 0\\text{ K}} S = 0$)** because only ONE microstate ($W = 1$) exists.',
      diagrams: ['phase-entropy-third-law'],
      keyPoints: [
        {
          id: 'kp-7-6-5a',
          text: '**Crucial Consequences of Third Law:** Unlike absolute $U$ or $H$ (which have no zero and can ONLY be quoted as $\\Delta U, \\Delta_f H^\\circ$), **absolute Standard Molar Entropies ($S_m^\\circ$) CAN be measured and ARE ALWAYS POSITIVE ($S_m^\\circ(\\text{element}) > 0$, NEVER $0$ at $298\\text{ K}$!)**',
        },
        {
          id: 'kp-7-6-5b',
          text: '**Residual Entropy Exceptions ($S_0 > 0$):** Frozen orientational disorder in asymmetric low-dipole crystals like **$\\text{C}\\equiv\\text{O}$**, **$\\text{N}\\equiv\\text{N}=\\text{O}$**, $\\ce{NO}$ ($2$ head-tail orientations $\\implies S_0 = R\\ln 2 = 5.76\\text{ J mol}^{-1}\\text{K}^{-1}$), and **Ice $\\ce{H2O}$** ($S_0 = R\\ln(3/2) = 3.37\\text{ J mol}^{-1}\\text{K}^{-1}$)!',
        },
      ],
      traps: [
        {
          id: 't-7-6-5',
          trap: 'Setting $S^\\circ(\\ce{O2(g)}) = 0$ or $S^\\circ(\\text{graphite}) = 0$ at $298\\text{ K}$ by analogy with $\\Delta_f H^\\circ = 0$ and $\\Delta_f G^\\circ = 0$.',
          correction: 'At $298\\text{ K}$, **$S_m^\\circ > 0$ for EVERY element and compound** ($S^\\circ(\\ce{O2}) = 205\\text{ J mol}^{-1}\\text{K}^{-1}$)! ONLY **$\\Delta_f H^\\circ$** and **$\\Delta_f G^\\circ$** of standard reference elements equal zero (plus $H^+(\\text{aq})$ ions by convention)!',
        },
      ],
      rapidSummary: [
        'Third Law gives absolute S° > 0 for ALL elements at 298 K (unlike Δ_fH° = 0 and Δ_fG° = 0)!',
        'Non-zero residual entropy at 0 K occurs in CO (R ln 2), N₂O (R ln 2), NO, and H₂O ice (R ln 3/2).',
      ],
    },
  ],
  masterSummary: [
    'Spontaneity requires ΔS_universe = ΔS_sys + ΔS_surr > 0 (never enthalpy alone; diamond → graphite is spontaneous yet kinetically slow).',
    'ΔS = q_rev / T; for ideal gases ΔS = nC_V ln(T₂/T₁) + nR ln(V₂/V₁), always positive for free adiabatic expansion.',
    'Third Law sets S = 0 for perfect crystals at 0 K, giving non-zero S° > 0 for all elements at 298 K (residual S₀ at 0 K in CO, N₂O, ice).',
  ],
  revisionChecklist: [
    'Distinguish adiabatic reversible (ΔS_sys = 0) vs adiabatic free expansion (ΔS_sys = nR ln(V₂/V₁), ΔS_surr = 0).',
    'Compute ΔS_total = ΔS_sys − ΔH_sys / T (converting ΔH kJ → J before dividing by T!).',
    'Contrast Third-Law S_m° > 0 for O₂/C(graphite) cleanly against Δ_fH° = Δ_fG° = 0.',
  ],
};
