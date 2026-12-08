import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_02_MEASUREMENT_DU_DH: ChemTopicData = {
  id: 'ch7-topic-02',
  number: 2,
  title: 'Measurement of ΔU and ΔH',
  shortTitle: 'ΔU, ΔH & Work Formulas',
  priority: 'Very High',
  estimatedMinutes: 30,
  recommendedModulesLabel: '5 Modules (2.1–2.5)',
  syllabusCoverage: [
    'First Law of Thermodynamics (ΔU = q + w) & physical meaning of ΔU = q_V at constant volume',
    'Enthalpy H = U + PV definition & why ΔH = q_P at constant atmospheric pressure',
    'Exact ΔH = ΔU + Δn_g RT derivation & comparing H vs U magnitudes cleanly',
    'Reversible isothermal (w = −2.303 nRT log V₂/V₁), multi-stage, irreversible & adiabatic (w = nC_V ΔT) formulas',
    'Heat capacities C_V, C_P, Mayer’s Relation (C_P,m − C_V,m = R) & atomicity γ = C_P/C_V table',
  ],
  overviewSummary:
    'Derives the mathematical relationships uniting internal energy ΔU, enthalpy ΔH, constant-volume/constant-pressure heat transfer, reversible/irreversible gas work integrals, and ideal-gas heat capacities.',
  modules: [
    {
      id: 'mod-7-2-1',
      code: '2.1',
      title: 'First Law of Thermodynamics ($\\Delta U = q + w$) & Constant-Volume Heat ($q_V$)',
      shortTitle: 'First Law & q_V',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Energy can neither be created nor destroyed (**$\\Delta U_{\\text{universe}} = 0$**); when a chemical system performs ONLY $PV$-work inside a rigid constant-volume container ($\\Delta V = 0 \\implies w = 0$), heat exchanged equals **$q_V = \\Delta U$** exactly.',
      formulas: [
        {
          id: 'f-7-2-1',
          title: 'First Law Balance & Constant-Volume Proof',
          latex: '\\Delta U = q + w = q - \\int P_{\\text{ext}}\\,dV \\;\\;\\xrightarrow{\\Delta V = 0}\\;\\; \\Delta U = q_V',
          symbols: 'For reactions releasing gases inside sealed bombs, work stays zero because walls cannot displace',
          units: '$\\text{J}$ or $\\text{kJ}$',
          condition: 'Notice an ideal gas free expansion against vacuum ($P_{\\text{ext}} = 0$) in an insulated flask yields $w=0,\\;q=0,\\;\\Delta U = 0,\\;\\Delta T = 0$!',
        },
      ],
      rapidSummary: [
        'ΔU = q + w universally; at constant volume (no non-PV work), ΔU = q_V (state function!).',
        'For an ideal gas, U depends ONLY on Temperature (U = f(T)); any isothermal step gives ΔU = 0.',
      ],
    },
    {
      id: 'mod-7-2-2',
      code: '2.2',
      title: 'Enthalpy ($H = U + PV$) & Constant-Pressure Heat Flow ($q_P = \\Delta H$)',
      shortTitle: 'Enthalpy H = U + PV',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Because open-beaker lab chemistry runs at constant atmospheric pressure ($P = P_{\\text{ext}} = \\text{const}$) where volume swells or shrinks freely, defining composite state function **Enthalpy $H = U + PV$** converts constant-pressure heat cleanly into **$\\Delta H = q_P$**!',
      derivations: [
        {
          id: 'd-7-2-2',
          title: 'Derivation of $q_P = \\Delta H$ at Constant Pressure ($PV$-Work Only)',
          steps: [
            'From First Law at fixed $P = P_{\\text{ext}}$: $\\Delta U = U_2 - U_1 = q_P - P(V_2 - V_1)$.',
            'Rearrange terms cleanly isolating $q_P$: $q_P = (U_2 + P V_2) - (U_1 + P V_1)$.',
            'Substitute $H \\equiv U + PV$: $q_P = H_2 - H_1 = \\Delta H$ (with $\\Delta H < 0$ exothermic and $\\Delta H > 0$ endothermic).',
          ],
          conclusionLatex: '\\Delta H = \\Delta U + P\\Delta V = q_P \\qquad (P = \\text{constant, } PV\\text{ work only})',
        },
      ],
      rapidSummary: [
        'H = U + PV is a strict State Function & Extensive Property.',
        'At constant atmospheric pressure (open flasks, coffee cups), measured heat transfer equals ΔH = q_P directly.',
      ],
    },
    {
      id: 'mod-7-2-3',
      code: '2.3',
      title: 'Exact Bridge Between $\\Delta H$ & $\\Delta U$: $\\Delta H = \\Delta U + \\Delta n_g RT$',
      shortTitle: 'ΔH = ΔU + Δn_g RT',
      priority: 'Very High',
      estimatedMinutes: 6,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Because solids and liquids have negligible molar volumes compared to gases, $P\\Delta V$ in reactions arises virtually exclusively from the net change in **gaseous moles** ($\\Delta n_g = n_{g,\\text{products}} - n_{g,\\text{reactants}}$), simplifying $\\Delta H = \\Delta U + \\Delta n_g RT$.',
      formulas: [
        {
          id: 'f-7-2-3',
          title: 'Ideal-Gas $\\Delta H$ vs $\\Delta U$ Relation & Units Trap',
          latex: '\\Delta H = \\Delta U + \\Delta n_g R T, \\qquad \\Delta n_g = \\sum n_{\\text{prod}}(g) - \\sum n_{\\text{react}}(g)',
          symbols: 'Include **ONLY $(g)$ species** in $\\Delta n_g$ (omit $(s)$, $(l)$, $(aq)$ completely!)',
          units: 'If $\\Delta U, \\Delta H$ are in **kJ**, convert **$R = 8.314 \\times 10^{-3}\\text{ kJ mol}^{-1}\\text{K}^{-1}$** (or **$2\\times 10^{-3}\\text{ kcal}$**)!',
          condition: '$\\Delta H = \\Delta U$ whenever $\\Delta n_g = 0$ (e.g. $\\text{H}_2(g)+\\text{Cl}_2(g)\\to 2\\text{HCl}(g)$) OR for pure condensed-phase reactions!',
        },
      ],
      workedExamples: [
        {
          id: 'ex-7-2-3',
          title: 'Calculating $\\Delta H - \\Delta U$ for Combustion of Benzene & Water Vaporization Trap',
          prompt:
            'Find $\\Delta H - \\Delta U$ at $298\\text{ K}$ for: (a) $\\text{C}_6\\text{H}_6(l) + \\frac{15}{2}\\text{O}_2(g) \\to 6\\text{CO}_2(g) + 3\\text{H}_2\\text{O}(l)$, and (b) $\\text{H}_2\\text{O}(l) \\to \\text{H}_2\\text{O}(g)$ at $373\\text{ K}$.',
          steps: [
            '(a) Liquid benzene & liquid water carry $n_g = 0$: $\\Delta n_g = 6 - \\frac{15}{2} = \\mathbf{-1.5}$.',
            '$\\Delta H - \\Delta U = (-1.5)(8.314\\times 10^{-3})(298) = \\mathbf{-3.72\\text{ kJ mol}^{-1}}$ ($\\Delta H < \\Delta U$!).',
            '(b) Vaporization ($l \\to g$) gives $\\Delta n_g = 1 - 0 = \\mathbf{+1} \\implies \\Delta H - \\Delta U = +1(8.314\\times 10^{-3})(373) = \\mathbf{+3.10\\text{ kJ mol}^{-1}}$.',
          ],
          finalAnswerLatex: '(a)\\;\\Delta H - \\Delta U = -3.72\\text{ kJ/mol}, \\qquad (b)\\;+3.10\\text{ kJ/mol}',
          takeaway: 'Remember to divide $RT$ by **$1000$** before adding to $\\text{kJ}$! At $298\\text{ K}$, **$RT \\approx 2.48\\text{ kJ/mol}$** — a huge 5-second mental shortcut!',
          isQuickCore: true,
        },
      ],
      rapidSummary: [
        'Δn_g counts STRICTLY gaseous stoichiometry: Products(g) − Reactants(g) — ignore solids, liquids, and aqueous ions!',
        'Speed anchor: 1 RT at 298 K = 2.478 kJ/mol (≈ 2.5 kJ/mol or 0.59 kcal/mol).',
      ],
    },
    {
      id: 'mod-7-2-4',
      code: '2.4',
      title: 'Reversible Isothermal ($\\ln$), Irreversible & Adiabatic ($TV^{\\gamma-1}$) Gas Work',
      shortTitle: 'Isothermal & Adiabatic Work',
      priority: 'Very High',
      estimatedMinutes: 8,
      syllabusTag: 'IISER Extension',
      conceptSnapshot:
        'A slow **reversible isothermal** process traces $P_{\\text{ext}} = nRT/V$ to achieve maximum expansion magnitude ($|w_{\\text{rev}}| > |w_{\\text{irrev}}|$), whereas a **reversible adiabatic ($q=0$)** expansion cools the gas ($T_2 < T_1$) following $PV^\\gamma = \\text{const}$.',
      diagrams: ['pv-work-isothermal-adiabatic'],
      interactiveTool: 'pv-work-iupac-lab',
      formulas: [
        {
          id: 'f-7-2-4',
          title: 'Ideal Gas Work Integrals Across Key Reversible & Irreversible Paths',
          latex: '\\begin{aligned} w_{\\text{iso,rev}} &= -nRT\\ln\\frac{V_2}{V_1} = -2.303\\,nRT\\log_{10}\\frac{V_2}{V_1} = -2.303\\,nRT\\log_{10}\\frac{P_1}{P_2} \\\\ w_{\\text{adiab,rev}} &= \\Delta U = n C_{V,m}(T_2 - T_1) = \\frac{nR(T_2 - T_1)}{\\gamma - 1}, \\qquad T_1 V_1^{\\gamma-1} = T_2 V_2^{\\gamma-1} \\end{aligned}',
          symbols: 'Expansion: $|w_{\\text{iso,rev}}| > |w_{\\text{adiab,rev}}| > |w_{\\text{irrev}}|$ (and reverse work ON gas in compression: $w_{\\text{irrev}} > w_{\\text{adiab}} > w_{\\text{iso,rev}}$!)',
          units: '$\\text{J}$ or $\\text{kJ}$',
          condition: 'Caution for adiabatic expansion vs vacuum (free adiabatic expansion): $w = 0, q = 0 \\implies \\Delta U = 0 \\implies T_2 = T_1$ ($PV^\\gamma = k$ ONLY applies to **reversible** adiabatic paths!)',
        },
      ],
      traps: [
        {
          id: 't-7-2-4',
          trap: 'Assuming $TV^{\\gamma-1} = \\text{const}$ applies to an **irreversible** adiabatic expansion against constant $P_{\\text{ext}}$ or vacuum.',
          correction: 'For **irreversible** adiabatic against constant $P_{\\text{ext}}$, use Energy Balance directly: $\\Delta U = w \\implies n C_{V,m}(T_2 - T_1) = -P_{\\text{ext}}\\left(\\frac{nRT_2}{P_{\\text{ext}}} - V_1\\right)$ — NEVER apply $TV^{\\gamma-1} = \\text{const}$!',
        },
      ],
      rapidSummary: [
        'Reversible Isothermal Ideal Gas: ΔU = ΔH = 0, so w = −2.303 nRT log(V₂/V₁) and q = −w.',
        'Adiabatic (q=0): w = ΔU = nC_V,m(T₂ − T₁); TV^(γ−1) = const holds ONLY if reversible!',
      ],
    },
    {
      id: 'mod-7-2-5',
      code: '2.5',
      title: 'Heat Capacities ($C_V,\\;C_P$), Mayer’s Relation ($C_P - C_V = R$) & Equipartition $\\gamma$',
      shortTitle: 'Mayer Relation & γ',
      priority: 'Very High',
      estimatedMinutes: 6,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'At constant volume ALL absorbed heat lifts $U$ ($C_V = (\\partial U/\\partial T)_V$), whereas at constant pressure extra heat must perform expansion work ($P\\Delta V = R\\Delta T$ for $1\\text{ mol}$ ideal gas), yielding **Mayer’s Identity: $C_{P,m} - C_{V,m} = R$**.',
      derivations: [
        {
          id: 'd-7-2-5',
          title: 'Two-Line Ideal Gas Proof of $C_{P,m} - C_{V,m} = R$',
          steps: [
            'For 1 mole ideal gas, $q_V = C_{V,m}\\Delta T = \\Delta U$ and $q_P = C_{P,m}\\Delta T = \\Delta H$.',
            'Since $H = U + PV = U + RT$, differentiate wrt $T$: $\\Delta H = \\Delta U + R\\Delta T$.',
            'Substitute $C_{P,m}\\Delta T = C_{V,m}\\Delta T + R\\Delta T \\implies C_{P,m} - C_{V,m} = R \\approx 8.314\\text{ J mol}^{-1}\\text{K}^{-1}$ (or $2\\text{ cal}$)!',
          ],
          conclusionLatex: 'C_{P,m} - C_{V,m} = R, \\qquad \\gamma = \\frac{C_P}{C_V} = 1 + \\frac{2}{f}',
        },
      ],
      tables: [
        {
          title: 'Ideal Gas Molar Heat Capacities & Poisson Ratio $\\gamma$ at 298 K (No Vib.)',
          headers: ['Gas Type', 'DOF ($f$)', '$C_{V,m}$', '$C_{P,m}$', '$\\gamma = C_P/C_V$', 'Examples'],
          rows: [
            { cells: ['Monatomic', '$3\\text{ trans}$', '$\\frac{3}{2}R\\;(12.5)$', '$\\frac{5}{2}R\\;(20.8)$', '$\\frac{5}{3} = \\mathbf{1.67}$', '$\\text{He, Ne, Ar}$'] },
            { cells: ['Diatomic / Linear', '$3+2 = 5$', '$\\frac{5}{2}R\\;(20.8)$', '$\\frac{7}{2}R\\;(29.1)$', '$\\frac{7}{5} = \\mathbf{1.40}$', '$\\text{H}_2, \\text{N}_2, \\text{O}_2, \\text{CO}_2$'] },
            { cells: ['Non-linear Polyatomic', '$3+3 = 6$', '$3R\\;(24.9)$', '$4R\\;(33.3)$', '$\\frac{4}{3} = \\mathbf{1.33}$', '$\\text{CH}_4, \\text{H}_2\\text{O}(g), \\text{NH}_3$'] },
          ],
        },
      ],
      rapidSummary: [
        'Mayer’s Relation: C_P,m − C_V,m = R (or for n moles: C_P − C_V = nR; specific heats: c_P − c_V = R/M).',
        'Equipartition γ = C_P/C_V = 1.67 (monatomic) > 1.40 (diatomic/linear) > 1.33 (non-linear polyatomic).',
      ],
    },
  ],
  masterSummary: [
    'q_V = ΔU (V = const) and q_P = ΔH (P = const); linked via ΔH = ΔU + Δn_g RT (count ONLY gas moles!).',
    'Reversible Isothermal Ideal Gas: w = −2.303 nRT log(V₂/V₁) = −q; Adiabatic: q = 0, w = ΔU.',
    'Mayer’s Relation: C_P,m − C_V,m = R; check units cleanly (8.314 J vs 8.314×10⁻³ kJ vs 2 cal).',
  ],
  revisionChecklist: [
    'Compute ΔH from ΔU (and vice versa) accurately adjusting Δn_g for liquid/solid water.',
    'Compare |w_rev| vs |w_irrev| vs |w_adiab| during expansion and compression.',
    'State exact C_V, C_P, and γ values for He, O₂, CO₂ (linear!), and CH₄.',
  ],
};
