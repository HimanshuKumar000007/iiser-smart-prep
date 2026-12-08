import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_03_NERNST_EQUATION: ChemTopicData = {
  id: 'ch11-topic-03',
  number: 3,
  title: 'Nernst Equation',
  shortTitle: 'Nernst & K_eq',
  priority: 'Very High',
  estimatedMinutes: 24,
  recommendedModulesLabel: '5 Modules (3.1–3.5)',
  syllabusCoverage: [
    'Thermodynamic Derivation from Δ_r G = Δ_r G° + RT ln Q & 298.15 K Simplification (0.0591 V)',
    'Half-Cell Metal Potentials & SHE/Hydrogen Electrode pH Sensor Equations',
    'Cell Equilibrium: E_cell = 0 (Dead Battery), Q = K_c & Computing Giant Equilibrium Constants K',
    'Electrolyte & Gas Concentration Cells (E°_cell = 0, Dilute Anode -> Conc. Cathode) & K_sp Links',
    'Temperature Coefficient (∂E/∂T) & Gibbs–Helmholtz ΔS, ΔH Calculations (IISER Extension)',
  ],
  overviewSummary:
    'Unlocks non-standard EMF under changing ionic concentrations, gas pressures, and pH, links $E^\\circ$ to giant equilibrium constants $K$, and covers all concentration-cell & Gibbs–Helmholtz extensions.',
  modules: [
    {
      id: 'mod-11-3-1',
      code: '3.1',
      title: 'Thermodynamic Nernst Equation Derivation & 298.15 K Form',
      shortTitle: 'Nernst Derivation',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Substituting $\\Delta_r G = -n F E_{\\text{cell}}$ and $\\Delta_r G^\\circ = -n F E^\\circ_{\\text{cell}}$ directly into $\\Delta_r G = \\Delta_r G^\\circ + RT\\ln Q$ gives the universal **Nernst Equation**. Pure solids ($\\ce{Zn(s), Cu(s)}$) and liquid water ($\\ce{H2O(l)}$) enter $Q$ with **unit activity $= 1$**!',
      formulas: [
        {
          id: 'f-11-3-1',
          title: 'General & 298.15 K Nernst Equation',
          latex: 'E_{\\text{cell}} = E^\\circ_{\\text{cell}} - \\frac{RT}{nF}\\ln Q = E^\\circ_{\\text{cell}} - \\frac{2.303\\,RT}{nF}\\log_{10} Q \\xrightarrow{298.15\\text{ K}} E^\\circ_{\\text{cell}} - \\frac{0.0591}{n}\\log_{10} Q',
          symbols: 'Pure Daniell example $\\ce{Zn(s) + Cu^{2+} -> Zn^{2+} + Cu(s)}$ has $n=2$ and $Q = [\\ce{Zn^{2+}}] / [\\ce{Cu^{2+}}]$!',
          units: '$E$ in $\\text{V}$; note $2.303 RT/F = 0.05916\\text{ V}$ (often rounded to $0.059\\text{ V}$ in MCQs)',
          commonMistake: 'Including solid electrode masses in $Q$ or misidentifying $n$: in $\\ce{2Fe^{3+} + 2I- -> 2Fe^{2+} + I2}$, $n=2$, NOT $1$!',
        },
      ],
      rapidSummary: [
        'Raising reactant ion concentration ($[\\text{Cu}^{2+}]\\uparrow$) shrinks $Q$, driving $E_{\\text{cell}}$ **HIGHER**!',
      ],
    },
    {
      id: 'mod-11-3-2',
      code: '3.2',
      title: 'Metal-Ion Half-Cells & Hydrogen Electrode pH Sensor',
      shortTitle: 'Half-Cells & H₂ pH',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Applying Nernst to reduction **$\\ce{2H+(aq) + 2e- -> H2(g)}$** ($E^\\circ = 0$) converts voltage straight into acidity: at $298\\text{ K}$ and $p_{\\ce{H2}} = 1\\text{ bar}$, **$E_{\\ce{H+/H2}} = -0.0591\\,\\text{pH}$**!',
      formulas: [
        {
          id: 'f-11-3-2',
          title: 'Half-Cell Reduction Potential & Hydrogen pH Formula',
          latex: 'E_{M^{n+}/M} = E^\\circ + \\frac{0.0591}{n}\\log_{10}[M^{n+}], \\qquad E_{\\ce{H+/H2}} = -0.0591\\,\\text{pH} - \\frac{0.0591}{2}\\log_{10} p_{\\ce{H2}}',
          symbols: 'At pure neutral water ($\\text{pH} = 7, p_{\\ce{H2}} = 1\\text{ bar}$): $E_{\\ce{H+/H2}} = -0.0591 \\times 7 = -0.414\\text{ V}$!',
          units: 'Pressure $p_{\\ce{H2}}$ MUST be in $\\text{bar}$ (or $\\text{atm}$ if std state $1\\text{ atm}$)',
          commonMistake: 'Dividing $-0.0591\\,\\text{pH}$ by $n=2$! Since $Q = p_{\\ce{H2}} / [\\ce{H+}]^2$, the exponent $2$ cancels $n=2$, leaving full $-0.0591\\,\\text{pH}$!',
        },
      ],
      workedExamples: [
        {
          id: 'ex-11-3-2',
          title: 'NCERT Intext 3.4: Pure Water Contacted with $\\ce{H2}$ at $1\\text{ bar}$ vs $100\\text{ bar}$',
          prompt: 'Calculate the potential of a hydrogen electrode in contact with a solution whose $\\text{pH}$ is $10$ ($p_{\\ce{H2}} = 1\\text{ bar}$, $298\\text{ K}$).',
          steps: [
            'Reduction half-reaction: $\\ce{H+ + e- -> \\frac{1}{2}H2(g)}$ ($E^\\circ = 0.00\\text{ V}$, $n=1$).',
            '$E = 0 - 0.0591 \\log_{10}\\frac{1}{10^{-10}} = -0.0591 \\times 10 = -0.591\\text{ V}$.',
          ],
          finalAnswerLatex: 'E_{\\ce{H+/H2}} = -0.591\\text{ V}',
          takeaway: 'Every $+1$ unit increase in $\\text{pH}$ shifts $E_{\\ce{H+/H2}}$ more negative by $59.1\\text{ mV}$ at $298\\text{ K}$.',
        },
      ],
      rapidSummary: [
        'Rule of thumb: $\\Delta E_{\\ce{H+/H2}} = -59.1\\text{ mV}$ per pH unit rise at $298\\text{ K}$ ($p_{\\ce{H2}} = 1\\text{ bar}$).',
      ],
    },
    {
      id: 'mod-11-3-3',
      code: '3.3',
      title: 'Equilibrium Constant $K_c$ & Gibbs Energy ($\\Delta_r G^\\circ = -nFE^\\circ_{\\text{cell}}$)',
      shortTitle: 'Gibbs & Equilibrium K',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'When a galvanic cell runs until it goes "dead" ($E_{\\text{cell}} = 0$), reaction quotient $Q$ equals thermodynamic equilibrium constant **$K_c$**. Note **$E^\\circ_{\\text{cell}}$ stays non-zero** while actual **$E_{\\text{cell}} = 0$**!',
      diagrams: ['nernst-gibbs-k-triangle'],
      diagramCaptions: {
        'nernst-gibbs-k-triangle': 'Mutual conversion links across standard cell potential E°, Gibbs maximum work ΔG°, and equilibrium K.',
      },
      formulas: [
        {
          id: 'f-11-3-3',
          title: 'Equilibrium Constant & Maximum Useful Electrical Work',
          latex: 'E^\\circ_{\\text{cell}} = \\frac{0.0591}{n}\\log_{10} K_c \\implies \\log_{10} K_c = \\frac{n\\,E^\\circ_{\\text{cell}}}{0.0591}, \\qquad w_{\\max,\\text{elec}} = -\\Delta_r G^\\circ = n F E^\\circ_{\\text{cell}}',
          symbols: 'For Daniell ($E^\\circ = 1.10\\text{ V}, n=2$): $\\log_{10} K_c = 2.20 / 0.0591 \\approx 37.2 \\implies K_c \\approx 2 \\times 10^{37}$, $\\Delta_r G^\\circ \\approx -212.3\\text{ kJ mol}^{-1}$',
          units: '$\\Delta G^\\circ$ in $\\text{J mol}^{-1}$ unless divided by $1000$ for $\\text{kJ mol}^{-1}$!',
        },
      ],
      rapidSummary: [
        'Small positive voltages like $+1.10\\text{ V}$ produce astronomical $K_c \\sim 10^{37}$ because exponent scales linearly with $n E^\\circ / 0.0591$.',
      ],
    },
    {
      id: 'mod-11-3-4',
      code: '3.4',
      title: 'Concentration Cells ($E^\\circ_{\\text{cell}} = 0$) & Solubility Product $K_{\\text{sp}}$ Measurements',
      shortTitle: 'Concentration Cells',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'A **concentration cell** uses two **identical electrodes** (same element & couple $\\implies$ **$E^\\circ_{\\text{cell}} = 0$ identically!**) differing only in ion activity $C_A \\neq C_C$ or gas pressure. Spontaneous current ALWAYS dissolves the **dilute anode ($C_A < C_C$)** until both concentrations equalize!',
      interactiveTool: 'nernst-concentration-cell-lab',
      formulas: [
        {
          id: 'f-11-3-4',
          title: 'Electrolyte & Electrode Concentration Cell EMF',
          latex: 'E_{\\text{conc}} = \\frac{0.0591}{z}\\log_{10}\\left(\\frac{C_{\\text{cathode}}}{C_{\\text{anode}}}\\right) > 0 \\iff C_{\\text{cathode}} > C_{\\text{anode}}',
          symbols: 'For sparingly soluble salt coupling like $\\ce{Ag | AgCl(s), Cl-(0.1 M) || Ag+(1 M) | Ag}$: Nernst solves $[\\ce{Ag+}]_{\\text{anode}} = K_{\\text{sp}}/0.1 \\implies K_{\\text{sp}}$!',
          units: 'Volts ($\\text{V}$)',
          commonMistake: 'Reversing $C_{\\text{cathode}} / C_{\\text{anode}}$ inside $\\log$: remember **Dilute side = Anode**, **Concentrated side = Cathode** for positive spontaneous voltage!',
        },
      ],
      rapidSummary: [
        'Concentration cell golden rule: **Dilute = Anode** (dissolves to raise concentration), **Concentrated = Cathode** (plates out to lower concentration)!',
      ],
    },
    {
      id: 'mod-11-3-5',
      code: '3.5',
      title: 'Temperature Coefficient ($\\partial E / \\partial T$) — $\\Delta S$ & $\\Delta H$ (Extension)',
      shortTitle: 'Gibbs–Helmholtz EMF',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'IISER Extension',
      isExtension: true,
      conceptSnapshot:
        'Differentiating $\\Delta G = -nFE$ with respect to $T$ at constant pressure ($\\partial \\Delta G / \\partial T)_P = -\\Delta S$ directly measures entropy and enthalpy changes purely from a voltmeter vs thermometer slope!',
      formulas: [
        {
          id: 'f-11-3-5',
          title: 'Electrochemical Entropy & Enthalpy from Slope',
          latex: '\\Delta_r S = nF\\left(\\frac{\\partial E}{\\partial T}\\right)_P, \\qquad \\Delta_r H = -nFE + nFT\\left(\\frac{\\partial E}{\\partial T}\\right)_P',
          symbols: 'Positive slope $(\\partial E / \\partial T)_P > 0 \\implies \\Delta_r S > 0$ (heating boosts voltage)',
          units: '$\\Delta S$ in $\\text{J K}^{-1}\\text{mol}^{-1}$, $\\Delta H$ in $\\text{J mol}^{-1}$',
          isExtension: true,
        },
      ],
      rapidSummary: [
        'Extension formula: $\\Delta S = nF(\\partial E / \\partial T)_P$ lets electrochemistry measure entropy without calorimetry.',
      ],
    },
  ],
  masterSummary: [
    'Pure solids & water equal $1$ in $Q$; at $298.15\\text{ K}$ use $(0.0591 / n)\\log_{10} Q$.',
    'At equilibrium, actual $E_{\\text{cell}} = 0$ and $Q = K_c$ (NOT $E^\\circ_{\\text{cell}} = 0$ except in concentration cells!).',
    'Concentration cells operate spontaneously whenever $C_{\\text{cathode}} > C_{\\text{anode}}$.',
  ],
  revisionChecklist: [
    'Derived $E_{\\ce{H+/H2}} = -0.0591\\,\\text{pH}$ at $p_{\\ce{H2}} = 1\\text{ bar}$ cleanly.',
    'Checked unit conversion ($\\text{kJ}$ vs $\\text{J}$) in $\\Delta G^\\circ = -nFE^\\circ$.',
    'Simulated $E_{\\text{cell}}, K_c$, pH sensor, and concentration cells in Interactive Lab 2.',
  ],
};
