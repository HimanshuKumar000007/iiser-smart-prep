import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_03_CALORIMETRY: ChemTopicData = {
  id: 'ch7-topic-03',
  number: 3,
  title: 'Calorimetry',
  shortTitle: 'Calorimetry',
  priority: 'Very High',
  estimatedMinutes: 20,
  recommendedModulesLabel: '4 Modules (3.1–3.4)',
  syllabusCoverage: [
    'Fundamental calorimetric conservation (q_rxn + q_cal + q_water = 0) & water equivalent (W)',
    'Bomb calorimeter (constant V) for Δ_cU and conversion to molar Δ_cH',
    'Coffee-cup calorimeter (constant P) for ΔH of neutralization & salt dissolution',
    'Energy unit bridges (L·atm, L·bar, calories, Joules) & limiting-reagent extent division',
  ],
  overviewSummary:
    'Focuses directly on experimental calorimetric calculations—mapping measured thermometer ΔT through apparatus heat capacity and water equivalent to exact molar ΔU (Bomb) and ΔH (Coffee-Cup).',
  modules: [
    {
      id: 'mod-7-3-1',
      code: '3.1',
      title: 'Calorimetric Heat Conservation, Specific Heat vs Water Equivalent ($W$)',
      shortTitle: 'Calorimeter Balance',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'A calorimeter behaves as an adiabatic enclosure trapping every Joule released or absorbed by the reacting molecules inside the vessel + bath water: **$q_{\\text{rxn}} = -(q_{\\text{cal}} + q_{\\text{solution}})$** (opposite sign to thermometer $\\Delta T$!).',
      formulas: [
        {
          id: 'f-7-3-1',
          title: 'Total Calorimeter Energy Balance & Water Equivalent ($W$)',
          latex: 'q_{\\text{rxn}} = -\\left(C_{\\text{cal}} + m_w c_w\\right)\\Delta T, \\qquad W\\text{ (water eq.)} = \\frac{C_{\\text{cal}}}{c_{\\text{water}}} \\;(\\text{g})',
          symbols: '$C_{\\text{cal}}$: heat capacity of calorimeter hardware ($\\text{J K}^{-1}$); $W$: mass of water absorbing identical heat as the vessel ($C_{\\text{total}} = (m_w + W)c_w$)',
          units: '$\\text{J}$ or $\\text{kJ}$',
          condition: 'Temperature rises ($\\Delta T > 0$) $\\implies q_{\\text{rxn}} < 0$ (exothermic); temperature drops ($\\Delta T < 0$) $\\implies q_{\\text{rxn}} > 0$ (endothermic)!',
        },
      ],
      rapidSummary: [
        'Exothermic reaction warms water (+ΔT) → q_rxn MUST carry negative sign (−C_tot ΔT).',
        'Water equivalent W (in grams) converts metal calorimeter hardware into extra grams of water (m_eff = m_water + W).',
      ],
    },
    {
      id: 'mod-7-3-2',
      code: '3.2',
      title: 'Bomb Calorimeter ($V = \\text{const} \\implies \\Delta U$): Combustion Calculations',
      shortTitle: 'Bomb Calorimeter (ΔU)',
      priority: 'Very High',
      estimatedMinutes: 6,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'A sealed steel **bomb calorimeter** burns a weighed sample in pressurized $\\ce{O2}$ at strictly **constant volume**: because $\\Delta V = 0$, measured heat gives **$\\Delta U_{\\text{rxn}} = q_V = -C_{\\text{total}}\\Delta T$**, which converts cleanly to **molar $\\Delta_c U$** ($q_V / n_{\\text{sample}}$) and then **$\\Delta_c H = \\Delta_c U + \\Delta n_g RT$**.',
      diagrams: ['bomb-vs-cup-calorimeters'],
      interactiveTool: 'delta-h-u-calorimeter-lab',
      workedExamples: [
        {
          id: 'ex-7-3-2',
          title: 'NCERT Benchmark: Bomb Combustion of Graphite / Cyanamide ($\\ce{NH2CN}$)',
          prompt:
            'Burning $1.0\\text{ g}$ of graphite ($M = 12\\text{ g/mol}$) in excess $\\ce{O2}$ inside a bomb calorimeter ($C_{\\text{cal}} = 20.7\\text{ kJ K}^{-1}$) at $298\\text{ K}$ raises temperature from $298.0\\text{ K}$ to $299.58\\text{ K}$. Find $\\Delta_c U$ and $\\Delta_c H$ per mole.',
          steps: [
            'Temperature rise: $\\Delta T = 299.58 - 298.0 = +1.58\\text{ K}$.',
            'Heat released by $1.0\\text{ g}$ C: $q_V = -20.7\\times 1.58 = -32.706\\text{ kJ}$ (moles C $= 1/12\\text{ mol}$).',
            'Molar $\\Delta_c U = -32.706 / (1/12) = -32.706 \\times 12 = \\mathbf{-392.5\\text{ kJ/mol}}$.',
            'Balanced reaction: $\\text{C}(s) + \\text{O}_2(g) \\to \\text{CO}_2(g)$ has $\\Delta n_g = 1 - 1 = 0 \\implies \\mathbf{\\Delta_c H = \\Delta_c U = -392.5\\text{ kJ/mol}}$!',
          ],
          finalAnswerLatex: '\\Delta_c U = -392.5\\text{ kJ/mol}, \\qquad \\Delta_c H = -392.5\\text{ kJ/mol}\\;(\\Delta n_g=0)',
          takeaway: 'Never forget dividing $q_V$ by exact **moles of fuel reacted ($m/M$)** before writing `kJ/mol` and BEFORE adding $\\Delta n_g RT$!',
          isQuickCore: true,
        },
      ],
      rapidSummary: [
        'Bomb calorimeter ALWAYS measures q_V = ΔU (NOT ΔH!).',
        '3-step Bomb algorithm: (1) q_rxn = −C_cal ΔT; (2) Δ_c U = q_rxn / (m/M); (3) Δ_c H = Δ_c U + Δn_g RT.',
      ],
    },
    {
      id: 'mod-7-3-3',
      code: '3.3',
      title: 'Coffee-Cup Calorimeter ($P = \\text{const} \\implies \\Delta H$) & Solution Limits',
      shortTitle: 'Coffee-Cup (ΔH)',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'An insulated expanded-polystyrene **coffee-cup calorimeter** stays open to laboratory atmosphere ($P = \\text{const}$), making measured solution temperature shifts measure **$\\Delta H = q_P = -(m_{\\text{sol}} c_s \\Delta T + C_{\\text{cup}}\\Delta T)$** directly for acid–base neutralizations and salt dissolutions.',
      traps: [
        {
          id: 't-7-3-3',
          trap: 'Dividing aqueous neutralization $q_P$ by total solution volume instead of **limiting moles of $\\text{H}_2\\text{O}$ formed ($n_{\\text{lim}}$)**, OR forgetting to add solution masses ($m_A + m_B$).',
          correction: '1) Total heated mass $m_{\\text{sol}} = m_{\\text{acid}} + m_{\\text{base}}$ (approx. total $V_{\\text{mL}} \\times 1\\text{ g/mL}$)! 2) Divide $q_P$ by **$n_{\\text{limiting}}$ moles** of reaction extent ($\\min(n_{\\text{H}^+}, n_{\\text{OH}^-})$)!',
        },
      ],
      rapidSummary: [
        'Coffee-cup calorimeter operates at P = constant → directly returns ΔH = q_P.',
        'Always sum total mass m_total = m₁ + m₂ for aqueous mixing, and divide q_P by limiting reaction moles!',
      ],
    },
    {
      id: 'mod-7-3-4',
      code: '3.4',
      title: 'Calorimetric Unit Conversion Checklist & Calibration Calculations',
      shortTitle: 'Units & Calibration',
      priority: 'Core',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Most careless errors in calorimetry stem from mismatched thermal vs mechanical energy units (`J` vs `kJ` vs `cal`, or `L·atm` vs `L·bar`) when equating $-q_{\\text{rxn}}$ against work or molar heat.',
      tables: [
        {
          title: 'Essential Thermochemical Conversion Factors',
          headers: ['Quantity / Constant', 'SI / L·bar Value', 'Atmosphere / Calorie Equivalent', 'Quick Conversion'],
          rows: [
            { cells: ['Calorie ($1\\text{ cal}$)', '$\\mathbf{4.184\\text{ J}}$', '$1\\text{ kcal} = 4.184\\text{ kJ}$', '$\\text{J} \\div 4.184 = \\text{cal}$'] },
            { cells: ['$1\\text{ L}\\cdot\\text{bar}$ / $1\\text{ L}\\cdot\\text{atm}$', '$\\mathbf{100\\text{ J}}$ ($10^5\\text{ Pa}\\times 10^{-3}\\text{ m}^3$)', '$\\mathbf{101.325\\text{ J}}$ ($1.01325\\text{ bar}$)', '$1\\text{ L}\\cdot\\text{atm} = 24.22\\text{ cal}$'] },
            { cells: ['Gas Constant $R$', '$8.314\\text{ J K}^{-1}\\text{mol}^{-1}$', '$0.08314\\text{ L}\\cdot\\text{bar} \\approx 0.0821\\text{ L}\\cdot\\text{atm}$', '$1.987 \\approx \\mathbf{2.0\\text{ cal K}^{-1}\\text{mol}^{-1}}$'] },
          ],
        },
      ],
      rapidSummary: [
        '1 cal = 4.184 J; 1 L·bar = 100 J; 1 L·atm = 101.325 J; R = 8.314 J/mol·K ≈ 2 cal/mol·K.',
        'Always verify units of C_cal (kJ/K vs J/K) before multiplying by ΔT.',
      ],
    },
  ],
  masterSummary: [
    'Calorimeter balance: q_rxn = −(C_cal + m_w c_w) ΔT; temperature rise (+ΔT) means exothermic reaction (q_rxn < 0).',
    'Bomb calorimeter measures constant-V internal energy ΔU = q_V; convert via ΔH = ΔU + Δn_g RT after dividing by reacted fuel moles.',
    'Coffee-cup calorimeter operates at constant atmospheric pressure → measures ΔH = q_P directly.',
  ],
  revisionChecklist: [
    'Convert between bomb calorimeter ΔT and molar Δ_c U / Δ_c H cleanly.',
    'Compute neutralization Δ_neut H in coffee-cup mixing problems using m_total and limiting reagent moles.',
    'Convert cleanly among J, kJ, cal, L·bar (100 J), and L·atm (101.325 J).',
  ],
};
