import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_07_GIBBS_EQUILIBRIUM: ChemTopicData = {
  id: 'ch7-topic-07',
  number: 7,
  title: 'Gibbs Energy Change and Equilibrium',
  shortTitle: 'Gibbs Free Energy & K',
  priority: 'Very High',
  estimatedMinutes: 35,
  recommendedModulesLabel: '5 Modules (7.1–7.5)',
  syllabusCoverage: [
    'Gibbs function G = H − TS derivation from ΔS_total & constant-(T, P) feasibility ΔG = ΔH − TΔS < 0',
    'Maximum useful non-PV electrical/mechanical work: −ΔG_T,P = w_non-PV,max',
    'All 4 (ΔH, ΔS) sign quadrants & thermodynamic crossover inversion temperature T* = ΔH / ΔS',
    'Standard Gibbs energy of formation Δ_rG° & coupled reactions (Ellingham metallurgy & ATP hydrolysis)',
    'Van ’t Hoff reaction isotherm (ΔG = ΔG° + RT ln Q), Δ_rG° = −2.303 RT log₁₀ K, Δ_rG° = −nFE° & Van ’t Hoff T-shift',
  ],
  overviewSummary:
    'Unifies enthalpy and entropy into the single system-level potential G = H − TS—mapping the four (ΔH, ΔS) feasibility quadrants, inversion temperatures, coupled free-energy steps, reaction quotient directionality Q/K, and Δ_rG° = −RT ln K = −nFE°.',
  modules: [
    {
      id: 'mod-7-7-1',
      code: '7.1',
      title: 'Gibbs Function ($G = H - TS$): System-Only Criterion & Useful Work ($-\\Delta G$)',
      shortTitle: 'Gibbs G = H − TS',
      priority: 'Very High',
      estimatedMinutes: 6,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Defining **Gibbs Free Energy $G = H - TS$** folds surroundings entropy ($-\\Delta H_{\\text{sys}}/T$) strictly inside **system** variables at constant temperature and pressure: **$(\\Delta G_{\\text{sys}})_{T,P} = -T\\,\\Delta S_{\\text{total}} < 0$**, directly bounding **maximum non-$PV$ useful work ($w_{\\text{useful,max}} = |\\Delta G|$)**!',
      derivations: [
        {
          id: 'd-7-7-1',
          title: 'Two-Step Proof Connecting $\\Delta G_{\\text{sys}} = -T\\Delta S_{\\text{total}}$',
          steps: [
            'At constant $T$ and $P$, Second Law reads $\\Delta S_{\\text{total}} = \\Delta S_{\\text{sys}} + \\Delta S_{\\text{surr}} = \\Delta S_{\\text{sys}} - \\frac{\\Delta H_{\\text{sys}}}{T} > 0$.',
            'Multiply both sides cleanly by $-T < 0$ (which flips inequality direction!): $-T\\Delta S_{\\text{total}} = \\Delta H_{\\text{sys}} - T\\Delta S_{\\text{sys}} = (\\Delta G_{\\text{sys}})_{T,P} < 0$.',
          ],
          conclusionLatex: '(\\Delta G_{\\text{sys}})_{T,P} = \\Delta H - T\\Delta S = -T\\Delta S_{\\text{total}}, \\qquad -\\Delta G_{T,P} = w_{\\text{non-}PV,\\max}',
        },
      ],
      rapidSummary: [
        'At fixed T & P: ΔG < 0 (spontaneous), ΔG = 0 (equilibrium), ΔG > 0 (non-spontaneous; reverse spontaneous).',
        '−ΔG equals maximum electrical/non-expansion work extractable cleanly by a fuel cell or galvanic battery!',
      ],
    },
    {
      id: 'mod-7-7-2',
      code: '7.2',
      title: 'Four ($\\Delta H, \\Delta S$) Sign Regimes & Crossover Temperature ($T^* = \\Delta H/\\Delta S$)',
      shortTitle: '4-Quadrant Temperature Map',
      priority: 'Very High',
      estimatedMinutes: 7,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Competing enthalpy ($\\Delta H$) and entropic ($-T\\Delta S$) drives split into four clean quadrants: opposing signs lock feasibility cleanly across **all temperatures**, whereas matching signs swap spontaneity across **$T^* = \\Delta H/\\Delta S$**.',
      diagrams: ['gibbs-four-quadrant-map'],
      interactiveTool: 'gibbs-4quadrant-studio',
      tables: [
        {
          title: 'The Four Regimes of $\\Delta G = \\Delta H - T\\Delta S$',
          headers: ['$\\Delta H$', '$\\Delta S$', '$\\Delta G = \\Delta H - T\\Delta S$', 'Spontaneity Behaviour & Benchmark Examples'],
          rows: [
            { cells: ['$-\\;(\\text{Exo})$', '$+$', '**Always $-$ ($<0$)**', '**Spontaneous at ALL $T$** ($2\\ce{O3 -> 3O2}$; combustion; explosives)'] },
            { cells: ['$+\\;(\\text{Endo})$', '$-$', '**Always $+$ ($>0$)**', '**Non-spontaneous at ALL $T$** ($3\\ce{O2 -> 2O3}$; photosynthesis without light)'] },
            { cells: ['$-\\;(\\text{Exo})$', '$-$', '$-$ below $T^*$; $+$ above $T^*$', '**Spontaneous ONLY at LOW $T < \\Delta H/\\Delta S$** (Haber $\\text{NH}_3$; condensation; freezing)'] },
            { cells: ['$+\\;(\\text{Endo})$', '$+$', '$+$ below $T^*$; $-$ above $T^*$', '**Spontaneous ONLY at HIGH $T > \\Delta H/\\Delta S$** ($\\ce{CaCO3 -> CaO + CO2}$; melting/boiling)'] },
          ],
        },
      ],
      workedExamples: [
        {
          id: 'ex-7-7-2',
          title: 'Computing Inversion Temperature $T^*$ for $\\ce{CaCO3(s) -> CaO(s) + CO2(g)}$',
          prompt:
            'Given $\\Delta_r H^\\circ = +178.3\\text{ kJ/mol}$ and $\\Delta_r S^\\circ = +160.4\\text{ J mol}^{-1}\\text{K}^{-1}$ (assumed constant), find the minimum temperature $T^*$ above which limestone decomposes spontaneously at $1\\text{ bar}$.',
          steps: [
            'Both $\\Delta H > 0$ and $\\Delta S > 0$ $\\implies$ spontaneous ONLY at high $T > T^*$ where $\\Delta G = 0$.',
            'Convert $\\Delta H$ to Joules (**critical! $178.3 \\times 1000 = 178,300\\text{ J/mol}$**)!',
            '$T^* = \\frac{\\Delta H}{\\Delta S} = \\frac{178,300\\text{ J/mol}}{160.4\\text{ J mol}^{-1}\\text{K}^{-1}} = \\mathbf{1111.6\\text{ K}}$ ($838.5^\\circ\\text{C}$). Above $1112\\text{ K}$, $\\Delta G < 0$!',
          ],
          finalAnswerLatex: 'T^* = \\frac{178,300}{160.4} \\approx 1112\\text{ K}',
          takeaway: 'Notice the **#1 calculation error** in Thermodynamics exams: dividing $\\text{kJ}$ by $\\text{J K}^{-1}$ gives $1.11\\text{ K}$ instead of $1112\\text{ K}$ — ALWAYS multiply $\\Delta H$ by $1000$!',
          isQuickCore: true,
        },
      ],
      rapidSummary: [
        'Same sign (−− or ++): temperature-dependent crossover at T* = ΔH(J) / ΔS(J/K). Opposite signs (−+ or +−): independent of T.',
        'At equilibrium phase transition (e.g. melting at 273 K, boiling at 373 K), ΔG = 0 strictly, hence ΔS_tr = ΔH_tr / T_tr!',
      ],
    },
    {
      id: 'mod-7-7-3',
      code: '7.3',
      title: 'Standard $\\Delta_r G^\\circ$, Ellingham Coupling & Driven Non-Spontaneous Steps',
      shortTitle: 'Δ_rG° & Coupled Cycles',
      priority: 'High',
      estimatedMinutes: 6,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Like enthalpy, $\\Delta_r G^\\circ = \\sum \\nu_P \\Delta_f G^\\circ(\\text{Prod}) - \\sum \\nu_R \\Delta_f G^\\circ(\\text{React})$ with **$\\Delta_f G^\\circ(\\text{ref element}) \\equiv 0$**, allowing thermochemical **coupling** where a strongly negative $-\\Delta G_2$ pulls a positive $+\\Delta G_1$ metal oxide reduction forward!',
      keyPoints: [
        {
          id: 'kp-7-7-3a',
          text: '**Coupled Reactions ($\\Delta G_{\\text{net}} = \\Delta G_1 + \\Delta G_2 < 0$):** Metal oxide thermal splitting ($\\ce{Fe2O3 -> 2Fe + 3/2 O2}$, $\\Delta G_1 > 0$) cannot happen alone, yet coupling with Carbon/CO oxidation ($\\Delta G_2 \\ll 0$ in blast furnaces — **Ellingham Diagrams**) makes net $\\Delta G_{\\text{net}} < 0$! Identically, ATP $\\to$ ADP + $P_i$ ($-30.5\\text{ kJ/mol}$) powers cellular biosynthesis.',
        },
        {
          id: 'kp-7-7-3b',
          text: '**Why Ellingham $C \\to CO$ Lines Slope DOWN:** Forming $2\\ce{CO}(g)$ from $1\\ce{O2}(g)$ has $\\Delta n_g = +1 \\implies \\Delta S^\\circ > 0 \\implies$ slope $-\\Delta S^\\circ < 0$, making carbon universally capable of reducing almost ANY metal oxide above their Ellingham intersection temperature!',
        },
      ],
      rapidSummary: [
        'Δ_f G° of pure reference elements (and H⁺ aq) = 0; positive Δ_fG° means the compound is unstable relative to elements (e.g. NO +86.6 kJ/mol).',
        'Coupling non-spontaneous +ΔG₁ with strongly spontaneous −ΔG₂ yields net spontaneous ΔG_tot < 0.',
      ],
    },
    {
      id: 'mod-7-7-4',
      code: '7.4',
      title: 'Van ’t Hoff Isotherm ($\\Delta_r G = \\Delta_r G^\\circ + RT\\ln Q$) & Directionality',
      shortTitle: 'ΔG = ΔG° + RT ln Q',
      priority: 'Very High',
      estimatedMinutes: 7,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'A positive $\\Delta_r G^\\circ > 0$ does **NOT** stop a reaction from moving forward initially — actual instantaneous feasibility is governed strictly by **$\\Delta_r G = \\Delta_r G^\\circ + RT \\ln Q$**, driving forward whenever **$Q < K$** ($\\Delta_r G < 0$) until reaching minimum $G$ at **$Q = K$**!',
      formulas: [
        {
          id: 'f-7-7-4',
          title: 'Van ’t Hoff Reaction Isotherm & Kinetic Direction',
          latex: '\\Delta_r G = \\Delta_r G^\\circ + RT \\ln Q = RT \\ln\\left(\\frac{Q}{K}\\right)',
          symbols: '$Q$: instantaneous reaction quotient (partial pressures in $\\text{bar}$ / molarities in $\\text{M}$)',
          units: '$\\text{kJ mol}^{-1}$ (using $R = 8.314 \\times 10^{-3}\\text{ kJ K}^{-1}\\text{mol}^{-1}$)',
          condition: '$Q < K \\implies \\Delta_r G < 0$ (**forward** spontaneous even if $\\Delta_r G^\\circ > 0$!); $Q = K \\implies \\Delta_r G = 0$ (equilibrium); $Q > K \\implies \\Delta_r G > 0$ (**reverse** spontaneous)',
        },
      ],
      traps: [
        {
          id: 't-7-7-4',
          trap: 'Confusing **$\\Delta_r G^\\circ$** (fixed constant deciding $K$!) with instantaneous **$(\\Delta_r G)_{T,P}$** (which vanishes at equilibrium).',
          correction: 'At dynamic chemical equilibrium, **$(\\Delta_r G) = 0$ ALWAYS**, whereas **$\\Delta_r G^\\circ \\ne 0$** (unless $K = 1$ precisely)! A mixture with $\\Delta_r G^\\circ > 0$ ($K < 1$) STILL moves spontaneously forward when starting with pure reactants ($Q = 0 < K$)!',
        },
      ],
      rapidSummary: [
        'At chemical equilibrium: Δ_r G = 0 ALWAYS, while Δ_r G° = −RT ln K is generally NON-ZERO!',
        'Instantaneous direction follows sign of Q/K: Q < K → forward (ΔG < 0); Q > K → reverse (ΔG > 0).',
      ],
    },
    {
      id: 'mod-7-7-5',
      code: '7.5',
      title: 'Equilibrium Bridge ($\\Delta_r G^\\circ = -RT\\ln K = -nFE^\\circ$) & $K(T)$ Van ’t Hoff',
      shortTitle: 'ΔG° = −RT ln K & Cell E°',
      priority: 'Very High',
      estimatedMinutes: 9,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Setting $\\Delta_r G = 0$ and $Q = K$ inside the reaction isotherm links standard thermodynamics cleanly to both **chemical equilibrium constants ($K$)** and **galvanic cell potentials ($E^\\circ_{\\text{cell}}$)**: $\\Delta_r G^\\circ = -2.303\\,RT\\log_{10} K = -nFE^\\circ_{\\text{cell}}$.',
      diagrams: ['gibbs-equilibrium-well'],
      interactiveTool: 'equilibrium-free-energy-lab',
      formulas: [
        {
          id: 'f-7-7-5',
          title: 'Unified Gibbs–Equilibrium–Electrochemistry & Van ’t Hoff Equation',
          latex: '\\begin{aligned} \\Delta_r G^\\circ &= -RT\\ln K = -2.303\\,RT\\log_{10} K = -nFE^\\circ_{\\text{cell}} \\\\ \\log_{10}\\left(\\frac{K_2}{K_1}\\right) &= \\frac{\\Delta_r H^\\circ}{2.303\\,R}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right) \\end{aligned}',
          symbols: '$298\\text{ K}$ shortcut: **$2.303\\,RT = 5.708\\text{ kJ/mol}$** (so every $\\Delta G^\\circ = -5.71\\text{ kJ/mol}$ boosts $K$ by **$10\\times$**!); Faraday $F = 96485 \\approx 96500\\text{ C/mol}$',
          units: '$\\text{kJ mol}^{-1}$ (dimensionless $K$); $E^\\circ$ in Volts',
          condition: '$\\Delta_r G^\\circ < 0 \\iff K > 1 \\iff E^\\circ_{\\text{cell}} > 0$ (products favoured); $\\Delta_r G^\\circ > 0 \\iff 0 < K < 1$ (reactants favoured!)',
        },
      ],
      workedExamples: [
        {
          id: 'ex-7-7-5',
          title: 'Fast Computation of $K$ from $\\Delta_r G^\\circ$ at $298\\text{ K}$ (NCERT Ex. 6.12)',
          prompt:
            'Calculate $K$ at $298\\text{ K}$ when $\\Delta_r G^\\circ = -13.6\\text{ kJ mol}^{-1}$ (or estimate instantly for $-11.4\\text{ kJ/mol}$).',
          steps: [
            'Apply $\\log_{10} K = \\frac{-\\Delta_r G^\\circ}{2.303\\,RT} = \\frac{+13.6 \\times 1000}{2.303 \\times 8.314 \\times 298}$.',
            'Use speed denominator $2.303\\,RT(298\\text{ K}) = \\mathbf{5.706\\text{ kJ/mol}}$: $\\log_{10} K = 13.6 / 5.706 = \\mathbf{2.383}$.',
            '$K = 10^{2.383} = 10^2 \\times 10^{0.383} \\approx \\mathbf{2.42 \\times 10^2}$ (and notice $-11.41\\text{ kJ/mol}$ gives $11.41/5.706 = 2.00 \\implies K = 10^2 = 100$!).',
          ],
          finalAnswerLatex: 'K = 2.42 \\times 10^2 \\qquad (5.71\\text{ kJ/mol factor per power of } 10!)',
          takeaway: 'Memorize **$5.71\\text{ kJ/mol}$ at $298\\text{ K}$**! Seeing $\\Delta_r G^\\circ = -17.1\\text{ kJ/mol}$ immediately reads $17.1/5.71 = 3 \\implies K = 10^3$ in 2 seconds!',
          isQuickCore: true,
        },
      ],
      rapidSummary: [
        'At 298 K: Δ_r G° = −5.708 log₁₀ K (in kJ/mol) — negative ΔG° means K > 1, positive ΔG° means 0 < K < 1.',
        'Integrated Van ’t Hoff: Exothermic reactions (ΔH° < 0) drop K as T increases; Endothermic (ΔH° > 0) raise K as T increases!',
      ],
    },
  ],
  masterSummary: [
    'At constant T & P, (ΔG_sys)_T,P = ΔH − TΔS = −T ΔS_total < 0; maximum non-PV work equals −ΔG.',
    'Four regimes: (−,+) always spont; (+,−) never spont; (−,−) low T (< ΔH/ΔS); (+,+) high T (> ΔH/ΔS).',
    'Instantaneous reaction direction obeys ΔG = ΔG° + RT ln Q; equilibrium locks ΔG = 0 and ΔG° = −2.303 RT log₁₀ K = −nFE°.',
  ],
  revisionChecklist: [
    'Derive ΔG < 0 directly from Second Law ΔS_total > 0 and identify T* = ΔH/ΔS (with matching J units!).',
    'Distinguish Δ_r G (zero at equilibrium) cleanly from Δ_r G° (= −RT ln K ≠ 0).',
    'Apply 5.71 kJ/mol at 298 K and Van ’t Hoff log(K₂/K₁) cleanly in equilibrium numericals.',
  ],
};
