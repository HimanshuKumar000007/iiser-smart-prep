import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_01_PHYSICAL_DYNAMIC: ChemTopicData = {
  id: 'ch8-topic-01',
  number: 1,
  title: 'Physical & Dynamic Chemical Equilibrium',
  shortTitle: 'Physical & Dynamic',
  priority: 'High',
  estimatedMinutes: 24,
  recommendedModulesLabel: '5 Modules (1.1–1.5)',
  syllabusCoverage: [
    'Equilibrium in Physical Processes: Solid–Liquid, Liquid–Vapour & Vapour Pressure',
    'Solid–Vapour Sublimation & Solid/Gas Dissolution Equilibria (Henry’s Law p = K_H x)',
    'Reversible vs Irreversible Reactions & Microscopic Reversibility (r_f = r_r)',
    'Concentration & Rate–Time Profiles + Isotope Scrambling Proof of Dynamic Nature',
    'Universal Characteristics of Chemical Equilibria (Closed Vessel, Catalyst Invariance)',
  ],
  overviewSummary:
    'Establishes how closed macroscopic systems freeze measurable state variables (P, T, colour, density, concentration) ONLY because forward and backward microscopic transitions balance at identical non-zero speeds.',
  modules: [
    {
      id: 'mod-8-1-1',
      code: '1.1',
      title: 'Physical Phase Equilibria: Solid–Liquid & Liquid–Vapour Pressure',
      shortTitle: 'Solid–Liquid & Liquid–Vapour',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'At constant temperature and pressure inside a **closed insulated/thermostatted vessel**, melting and freezing ($\\ce{Ice(s) <=> Water(l)}$ at $0^\\circ\\text{C}, 1\\text{ atm}$) or evaporation and condensation ($\\ce{H2O(l) <=> H2O(g)}$) proceed at equal opposing rates, locking a constant **equilibrium vapour pressure ($P_{\\text{vap}}$)**.',
      diagrams: ['physical-phase-equilibrium'],
      interactiveTool: 'physical-vapour-henry-lab',
      tables: [
        {
          title: 'Five Classical Physical Equilibria & What Remains Strictly Constant',
          headers: ['Equilibrium System', 'Dynamic Balance Equation', 'Constant Property', 'Key Dependence'],
          rows: [
            { cells: ['Solid $\\rightleftharpoons$ Liquid', '$\\text{Rate}_{\\text{melting}} = \\text{Rate}_{\\text{freezing}}$', 'Mass of solid & liquid', 'Fixed at $T_{\\text{m}}$ ($0^\\circ\\text{C}$ for ice–water @ $1\\text{ atm}$)'] },
            { cells: ['Liquid $\\rightleftharpoons$ Vapour', '$\\text{Rate}_{\\text{evap}} = \\text{Rate}_{\\text{cond}}$', '**Vapour pressure $P_{\\text{vap}}(T)$**', 'Depends ONLY on $T$ & IMF — **NOT container volume/surface area!**'] },
            { cells: ['Solid $\\rightleftharpoons$ Vapour', '$\\text{Rate}_{\\text{sub}} = \\text{Rate}_{\\text{dep}}$', 'Sublimation $P_{\\text{sub}}(T)$', 'Volatile solids: $\\ce{I2(s)}$, camphor, dry ice $\\ce{CO2(s)}$, naphthalene'] },
            { cells: ['Solid $\\rightleftharpoons$ Solution', '$\\text{Rate}_{\\text{dissol}} = \\text{Rate}_{\\text{cryst}}$', 'Saturated solubility $C_{\\text{sat}}(T)$', 'Dynamic ion/solute exchange ($^{35}\\text{S}$/$^{14}\\text{C}$ isotope trace proof)'] },
            { cells: ['Gas $\\rightleftharpoons$ Solution', 'Henry’s Law ($p = K_H x$)', 'Dissolved $[\\text{gas}]/P_{\\text{gas}}$', 'Rising $T \\implies K_H \\uparrow \\implies$ lower dissolved $\\ce{O2}$ / flat soda!'] },
          ],
        },
      ],
      traps: [
        {
          id: 't-8-1-1',
          trap: 'Thinking equilibrium vapour pressure $P_{\\text{vap}}$ increases if liquid surface area doubles OR drops if the sealed jar has a larger headspace volume.',
          correction: 'At fixed $T$, equilibrium $P_{\\text{vap}}$ depends **ONLY on intermolecular strength and temperature $T$** (evaporation & condensation rates scale identically with surface area; enlarging headspace simply evaporates slightly more liquid until the SAME $P_{\\text{vap}}$ is restored — provided liquid remains!).',
        },
      ],
      rapidSummary: [
        'Liquid water vapour pressure depends strictly on T & IMF, NEVER on jar volume or surface area.',
        'At 100 °C, pure water P_vap reaches 760 mmHg (1 atm), causing bulk boiling; at high altitude P_ext < 760 mmHg so water boils < 100 °C.',
      ],
    },
    {
      id: 'mod-8-1-2',
      code: '1.2',
      title: 'Dissolution Equilibria, Boiling Pressure Effect & Henry’s Law ($p = K_H x$)',
      shortTitle: 'Dissolution & Henry’s Law',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Solubility equilibria pit crystal lattice dissolution or gas solvation against crystallization/escape: **Henry’s Law ($p_{\\text{gas}} = K_H x_{\\text{gas}}$)** dictates that gas solubility increases linearly with partial pressure and drops with heating (larger $K_H$).',
      formulas: [
        {
          id: 'f-8-1-2',
          title: 'Henry’s Gas Solubility Law & Clausius–Clapeyron Vapour Pressure Scaling',
          latex: 'p_{\\text{gas}} = K_H \\, x_{\\text{gas}}, \\qquad \\ln\\left(\\frac{P_2}{P_1}\\right) = \\frac{\\Delta_{\\text{vap}}H}{R}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)',
          symbols: '$x_{\\text{gas}}$: mole fraction dissolved; higher $K_H$ means **LOWER gas solubility** ($\\text{He} > \\text{N}_2 > \\text{O}_2 > \\text{CO}_2$ in $K_H$ order $\\implies$ opposite solubility order!)',
          units: '$p, K_H$ in bar or atm; $x$ dimensionless',
          condition: 'Valid for dilute gas solutions without chemical reaction with solvent ($\\ce{NH3}/\\ce{HCl}$ deviate sharply in water)',
        },
      ],
      rapidSummary: [
        'Fizz escapes soda immediately upon uncapping because P(CO₂) suddenly falls → x(CO₂) plummets to match Henry’s Law.',
        'Dissolving radioactive *sugar into saturated non-radioactive sugar solution spreads radioactivity throughout crystal & solution via dynamic equilibrium!',
      ],
    },
    {
      id: 'mod-8-1-3',
      code: '1.3',
      title: 'Reversible vs Irreversible Chemical Processes & Dynamic Equality ($r_f = r_r$)',
      shortTitle: 'Dynamic Chemical Eq.',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'A **reversible chemical equilibrium** reaches macroscopic steadiness NOT because atoms stop colliding, but because the **forward reaction velocity equals the reverse reaction velocity ($r_f = r_r > 0$)** inside a closed system.',
      diagrams: ['dynamic-rate-conc-profiles'],
      workedExamples: [
        {
          id: 'ex-8-1-3',
          title: 'Rate-Constant Equivalence ($K = k_f / k_r$) & Equal-vs-Plateau Concentration Check',
          prompt:
            'For elementary reversible isomerization $\\ce{A(aq) <=> B(aq)}$, $k_f = 0.90\\text{ s}^{-1}$ and $k_r = 0.30\\text{ s}^{-1}$. Starting with $1.00\\text{ M A}$ and $0\\text{ M B}$, determine $[\\text{A}]_{\\text{eq}},\\;[\\text{B}]_{\\text{eq}}$, and compare $r_f$ vs $r_r$ at equilibrium.',
          steps: [
            'At equilibrium, forward and reverse rates lock equal: $r_f = k_f[\\text{A}]_{\\text{eq}} = r_r = k_r[\\text{B}]_{\\text{eq}}$.',
            'Therefore $K = \\frac{[\\text{B}]_{\\text{eq}}}{[\\text{A}]_{\\text{eq}}} = \\frac{k_f}{k_r} = \\frac{0.90}{0.30} = \\mathbf{3.0}$.',
            'Using conservation $[\\text{A}]_{\\text{eq}} + [\\text{B}]_{\\text{eq}} = 1.00\\text{ M}$: $[\\text{A}]_{\\text{eq}} = \\mathbf{0.25\\text{ M}},\\;[\\text{B}]_{\\text{eq}} = \\mathbf{0.75\\text{ M}}$ ($r_f = r_r = 0.225\\text{ M s}^{-1} > 0$).',
          ],
          finalAnswerLatex: '[\\text{A}]_{\\text{eq}} = 0.25\\text{ M}, \\quad [\\text{B}]_{\\text{eq}} = 0.75\\text{ M} \\quad (r_f = r_r \\ne 0)',
          takeaway: 'Notice how $[\\text{A}]_{\\text{eq}} \\ne [\\text{B}]_{\\text{eq}}$ generically — ONLY **$r_f = r_r$** is mandatory!',
          isQuickCore: true,
        },
      ],
      rapidSummary: [
        'Irreversible open precipitation/gas-escape reactions (e.g. Ag⁺ + Cl⁻, CaCO₃ heated open) go to completion instead of reaching equilibrium.',
        'Equilibrium is purely kinetic-thermodynamic balance: r_f = r_r > 0, ΔG = 0.',
      ],
    },
    {
      id: 'mod-8-1-4',
      code: '1.4',
      title: 'Experimental Proofs of Dynamic Equilibrium & Bidirectional Approach',
      shortTitle: 'Bidirectional Approach & Proof',
      priority: 'Core',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Whether initiating Haber synthesis from $\\ce{N2 + 3H2}$ or pure $\\ce{NH3}$, OR $\\ce{H2 + I2}$ vs pure $\\ce{HI}$ (or Deuterium $\\ce{D2}$ isotopic substitution yielding $\\ce{NH2D}$ & $\\ce{HD}$), the closed vessel converges identically to the **same equilibrium constant $K(T)$**.',
      keyPoints: [
        {
          id: 'kp-8-1-4a',
          text: '**Deuterium Scrambling Proof ($\\ce{N2 + 3H2 <=> 2NH3}$ vs $\\ce{D2}$):** Injecting $\\ce{D2}$ at equilibrium produces $\\ce{NH2D, NHD2, ND3}$ and $\\ce{HD}$ with ZERO change in total $[\\text{NH}_3]$ — proving rapid simultaneous forward cleavage and reverse re-formation!',
        },
      ],
      rapidSummary: [
        'Identical equilibrium ratio K(T) is attained from reactants alone, products alone, or any closed mixture at fixed T.',
      ],
    },
    {
      id: 'mod-8-1-5',
      code: '1.5',
      title: 'General Characteristics of Chemical Equilibria & Role of Catalysts',
      shortTitle: 'Closed Vessel & Catalysts',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Equilibrium demands a **closed system** at constant $T$; a **catalyst accelerates BOTH forward and reverse rates identically** (lowering forward $E_{a,f}$ and reverse $E_{a,r}$ by identical $\\Delta E_a$), attaining the **exact same $K_{\\text{eq}}$ in less time**.',
      traps: [
        {
          id: 't-8-1-5',
          trap: 'Stating that adding Finely Divided Iron / Mo catalyst increases the equilibrium yield of $\\ce{NH3}$ in Haber’s process OR raises $K_c$.',
          correction: 'A catalyst NEVER alters $\\Delta_r H^\\circ,\\;\\Delta_r G^\\circ$, or $K_{\\text{eq}}$, and NEVER shifts equilibrium composition — it purely **reduces time to reach equilibrium** so industrial flow reactors capture good yield faster at lower $T$!',
        },
      ],
      rapidSummary: [
        'Closed vessel + constant T required; macroscopic properties (P, T, colour, [X]) hold fixed.',
        'Catalyst scales k_f and k_r by IDENTICAL factor e^(ΔEa/RT) → k_f/k_r = K unchanged!',
      ],
    },
  ],
  masterSummary: [
    'All physical equilibria lock macroscopic properties at constant T inside closed containers (P_vap depends only on T & IMF, not volume/surface area).',
    'Dynamic chemical equilibrium means r_f = r_r > 0 (concentrations plateau, rarely equal!).',
    'Catalysts cut activation barrier symmetrically so equilibrium arrives faster with zero change in K or yield.',
  ],
  revisionChecklist: [
    'Contrast liquid–vapour P(T) vs container volume invariance and explain Henry’s Law temperature drop.',
    'Sketch rate–time (r_f = r_r) and concentration–time plateau graphs cleanly for K > 1 vs K < 1.',
    'Verify why catalysts speed kinetics without budging ΔG° or K_eq.',
  ],
};
