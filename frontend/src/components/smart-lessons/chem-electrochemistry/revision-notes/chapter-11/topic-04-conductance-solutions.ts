import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_04_CONDUCTANCE_SOLUTIONS: ChemTopicData = {
  id: 'ch11-topic-04',
  number: 4,
  title: 'Conductance of Electrolytic Solutions',
  shortTitle: 'Conductance & Kohlrausch',
  priority: 'Very High',
  estimatedMinutes: 28,
  recommendedModulesLabel: '6 Modules (4.1–4.6)',
  syllabusCoverage: [
    'Resistance R, Conductance G, Specific Resistivity ρ, Specific Conductivity κ & Cell Constant G* = l/A',
    'Wheatstone AC Conductivity Bridge (Avoiding DC Polarization & Platinized Pt)',
    'Molar Conductivity Λ_m: SI vs Practical Units (10⁻⁴ Factor!) & Opposite Dilution Shifts (κ↓ vs Λ_m↑)',
    'Debye–Hückel–Onsager Linear Strong Curve (Λ_m° − A√C) vs Weak Electrolyte Sharp Rise',
    'Kohlrausch’s Law of Independent Migration (Λ_m° = ν_+ λ_+° + ν_- λ_-°) & Indirect Addition/Subtraction',
    'Evaluating Weak Acid α, K_a, Water K_w & Sparingly Soluble Salt Solubility / K_sp via κ_salt',
  ],
  overviewSummary:
    'Masters SI vs $\\text{cm}$-scale conductivity units, explains why $\\kappa$ falls while $\\Lambda_m$ rises on dilution, and puts Kohlrausch’s Law to work on weak acids and sparingly soluble salts.',
  modules: [
    {
      id: 'mod-11-4-1',
      code: '4.1',
      title: 'Resistance ($R$), Conductance ($G$), Conductivity ($\\kappa$) & Cell Constant ($G^*$)',
      shortTitle: 'G, κ & Cell Constant',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Electrical resistance $R = \\rho\\,(l/A)$ defines **Conductance $G = 1/R$** (Siemens, $\\text{S} = \\Omega^{-1}$) and **Specific Conductivity $\\kappa = 1/\\rho$** (conductance of $1\\text{ cm}^3$ or $1\\text{ m}^3$ solution between unit plates). Dividing cell geometry fixes the **Cell Constant $G^* = l/A = R\\cdot \\kappa$**!',
      formulas: [
        {
          id: 'f-11-4-1',
          title: 'Ohm–Geometry–Conductivity Identity',
          latex: 'G = \\frac{1}{R}, \\qquad G^* = \\frac{l}{A} = R\\cdot\\kappa \\implies \\kappa = \\frac{G^*}{R} = G\\cdot G^*',
          symbols: 'Careful unit factor: **$1\\text{ S cm}^{-1} = 100\\text{ S m}^{-1}$** and $1\\text{ cm}^{-1} = 100\\text{ m}^{-1}$!',
          units: '$G$ in $\\text{S}$; $\\kappa$ in $\\text{S cm}^{-1}$ (practical) or $\\text{S m}^{-1}$ (SI)',
          commonMistake: 'Confusing **Specific Conductance $\\kappa$** (extensive cell measurement normalized per geometry) vs **Cell Constant $G^* = l/A$** ($G^*$ only depends on glass cell geometry, NEVER electrolyte identity!).',
        },
      ],
      rapidSummary: [
        'Determine $G^*$ ONCE using standard $\\ce{KCl}$ of known $\\kappa$, then reuse $\\kappa = G^*/R$ for any unknown solution in that cell!',
      ],
    },
    {
      id: 'mod-11-4-2',
      code: '4.2',
      title: 'Wheatstone AC Conductivity Bridge & Eliminating DC Polarization',
      shortTitle: 'AC Bridge Setup',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Two subtle experimental barriers prevent measuring solution $R$ with a regular DC multimeter: **(1) Direct current (DC) electrolyzes the solution**, changing concentration near electrodes; and **(2) Ionic solutions cannot connect like metallic wires**—requiring a platinized Pt conductivity cell powered by an **AC oscillator ($550\\text{--}5000\\text{ Hz}$)**!',
      diagrams: ['conductance-wheatstone-dilution-curves'],
      diagramCaptions: {
        'conductance-wheatstone-dilution-curves': 'AC Wheatstone setup preventing polarization alongside opposite κ (decreases) vs Λ_m (increases) dilution behaviour.',
      },
      rapidSummary: [
        'AC current flips polarity thousands of times per second so zero net electrolysis alters composition!',
      ],
    },
    {
      id: 'mod-11-4-3',
      code: '4.3',
      title: 'Molar Conductivity ($\\Lambda_m$), Unit Trap ($10^3$ Factor) & Dilution Shift',
      shortTitle: 'Molar Cond. Λ_m',
      priority: 'Very High',
      estimatedMinutes: 6,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        '**Molar Conductivity ($\\Lambda_m$)** measures the total conducting power of all ions produced by **$1\\text{ mole}$ of electrolyte** dissolved in solution. Memorize the exact unit switch between $\\text{S cm}^2\\text{mol}^{-1}$ and SI $\\text{S m}^2\\text{mol}^{-1}$—and the #1 conceptual trap: **on dilution, $\\kappa$ DECREASES whereas $\\Lambda_m$ INCREASES**!',
      interactiveTool: 'conductance-kappa-converter-lab',
      formulas: [
        {
          id: 'f-11-4-3',
          title: 'Molar Conductivity in cgs ($\\text{cm}^2$) vs SI ($\\text{m}^2$) Units',
          latex: '\\Lambda_m\\;(\\text{S cm}^2\\text{mol}^{-1}) = \\frac{\\kappa\\;(\\text{S cm}^{-1}) \\times 1000}{M\\;(\\text{mol L}^{-1})}, \\qquad \\Lambda_m\\;(\\text{S m}^2\\text{mol}^{-1}) = \\frac{\\kappa\\;(\\text{S m}^{-1})}{1000\\,M} = 10^{-4}\\,\\Lambda_m\\;(\\text{S cm}^2\\text{mol}^{-1})',
          symbols: 'Equivalent conductivity $\\Lambda_{\\text{eq}} = \\Lambda_m / n_f$ (where $n_f = |z_+\\nu_+|$ total positive/negative charge per mole!)',
          units: 'CRITICAL CONVERSION: **$1\\text{ S m}^2\\text{mol}^{-1} = 10^4\\text{ S cm}^2\\text{mol}^{-1}$** ($10{,}000$ factor!)',
          commonMistake: 'Putting $1000$ in the NUMERATOR for SI units! Look cleanly: $1\\text{ L} = 10^{-3}\\text{ m}^3$, so $M\\text{ mol L}^{-1} = 1000\\,M\\text{ mol m}^{-3}$—giving $\\kappa / (1000\\,M)$ in SI!',
        },
      ],
      workedExamples: [
        {
          id: 'ex-11-4-3',
          title: 'NCERT Example 3.5 Benchmark: Resistance & $\\Lambda_m$ of $0.05\\text{ M}$ NaOH Column',
          prompt: 'Electrical resistance of a column of $0.05\\text{ M}$ $\\ce{NaOH}$ ($d = 1\\text{ cm}$, $l = 50\\text{ cm}$) is $5.55 \\times 10^3\\,\\Omega$. Calculate $\\rho$, $\\kappa$, and $\\Lambda_m$ in $\\text{S cm}^2\\text{mol}^{-1}$.',
          steps: [
            'Area $A = \\pi r^2 = 3.14 \\times (0.5)^2 = 0.785\\text{ cm}^2$; cell constant $G^* = l/A = 50 / 0.785 = 63.69\\text{ cm}^{-1}$.',
            '$\\kappa = G^* / R = 63.69 / 5550 = 0.01148\\text{ S cm}^{-1}$ ($\\rho = 1/\\kappa = 87.1\\,\\Omega\\text{ cm}$).',
            '$\\Lambda_m = (0.01148 \\times 1000) / 0.05 = 229.6\\text{ S cm}^2\\text{mol}^{-1}$.',
          ],
          finalAnswerLatex: '\\kappa = 0.0115\\text{ S cm}^{-1}, \\qquad \\Lambda_m = 229.6\\text{ S cm}^2\\text{mol}^{-1}',
          takeaway: 'Keep ALL geometry in $\\text{cm}$ when multiplying by $1000 / M$, OR convert everything consistently to SI metres and divide by $1000\\,M$.',
        },
      ],
      rapidSummary: [
        'Dilution adds pure solvent $\\implies$ ions per $\\text{cm}^3$ fall ($\\kappa \\downarrow$) while total conducting volume per mole expands ($\\Lambda_m = \\kappa V \\uparrow$).',
      ],
    },
    {
      id: 'mod-11-4-4',
      code: '4.4',
      title: 'Strong vs Weak Electrolytes on Dilution: Debye–Hückel–Onsager',
      shortTitle: 'Λ_m vs √C Curves',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Plotting $\\Lambda_m$ vs $\\sqrt{C}$ cleanly separates electrolyte families: **Strong electrolytes** ($\\ce{KCl, HCl}$) stay $\\sim 100\\%$ ionized and trace a gentle straight line **$\\Lambda_m = \\Lambda_m^\\circ - A\\sqrt{C}$**, whereas **Weak electrolytes** ($\\ce{CH3COOH}$) climb steeply near $C \\to 0$ as degree of dissociation $\\alpha \\to 1$!',
      diagrams: ['debye-huckel-vs-ostwald-curves'],
      diagramCaptions: {
        'debye-huckel-vs-ostwald-curves': 'Linear extrapolation works cleanly for strong KCl to yield Λ_m°, whereas weak acetic acid curves asymptotically.',
      },
      keyPoints: [
        { id: 'kp-11-4-4a', text: 'In **Debye–Hückel–Onsager** equation $\\Lambda_m = \\Lambda_m^\\circ - A\\sqrt{C}$, slope constant **$A$** depends on solvent viscosity, temperature, and electrolyte **charge stoichiometry ($1:1$ like NaCl vs $2:1$ like $\\ce{CaCl2}$ vs $2:2$ like $\\ce{MgSO4}$)**!' },
        { id: 'kp-11-4-4b', text: 'Because weak electrolyte $\\Lambda_m$ shoots up nearly vertically near $C = 0$, graphic extrapolation FAILS—requiring **Kohlrausch’s Law**!' },
      ],
      rapidSummary: [
        'Equal-charge-type salts (like $\\ce{NaCl}$ & $\\ce{KBr}$, both $1:1$) share the same Onsager slope $A$ in a given solvent & $T$!',
      ],
    },
    {
      id: 'mod-11-4-5',
      code: '4.5',
      title: 'Kohlrausch’s Law of Independent Migration of Ions',
      shortTitle: 'Kohlrausch’s Law',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'At infinite dilution ($C \\to 0$), inter-ionic electrostatic drag vanishes so **every ion contributes a fixed limiting molar conductivity ($\\lambda_i^\\circ$) independent of its counter-ion**: **$\\Lambda_m^\\circ = \\nu_+ \\lambda_+^\\circ + \\nu_- \\lambda_-^\\circ$**!',
      interactiveTool: 'kohlrausch-weak-ksp-lab',
      formulas: [
        {
          id: 'f-11-4-5',
          title: 'Kohlrausch Sum & Indirect Weak-Acid Cycle',
          latex: '\\Lambda_m^\\circ(A_x B_y) = x\\,\\lambda^\\circ_{A^{y+}} + y\\,\\lambda^\\circ_{B^{x-}}, \\qquad \\Lambda_m^\\circ(\\ce{CH3COOH}) = \\Lambda_m^\\circ(\\ce{HCl}) + \\Lambda_m^\\circ(\\ce{CH3COONa}) - \\Lambda_m^\\circ(\\ce{NaCl})',
          symbols: 'Notice **$x$ and $y$ multiply limiting MOLAR ionic conductivities $\\lambda^\\circ$**, e.g. $\\Lambda_m^\\circ(\\ce{Al2(SO4)3}) = 2\\,\\lambda^\\circ_{\\ce{Al^{3+}}} + 3\\,\\lambda^\\circ_{\\ce{SO4^{2-}}}$, whereas for **EQUIVALENT** $\\Lambda_{\\text{eq}}^\\circ = \\lambda_{\\text{eq},+}^\\circ + \\lambda_{\\text{eq},-}^\\circ$ without stoichiometry!',
          units: '$\\text{S cm}^2\\text{mol}^{-1}$',
          commonMistake: 'Using stoichiometric coefficients on **equivalent** ionic conductivities, OR omitting stoichiometric coefficients ($2, 3$) on **molar** $\\lambda_i^\\circ$!',
        },
      ],
      rapidSummary: [
        'Note abnormally huge mobilities of **$H^+$ ($349.6$)** and **$OH^-$ ($199.1\\text{ S cm}^2\\text{mol}^{-1}$)** in water via **Grotthuss proton hopping**!',
      ],
    },
    {
      id: 'mod-11-4-6',
      code: '4.6',
      title: 'Weak Electrolyte $\\alpha$, $K_a$ & Sparingly Soluble Salt $K_{\\text{sp}}$ Calculations',
      shortTitle: 'α, K_a & K_sp Apps',
      priority: 'Very High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Combining finite-$C$ $\\Lambda_m$ with Kohlrausch’s $\\Lambda_m^\\circ$ yields fractional dissociation $\\alpha = \\Lambda_m / \\Lambda_m^\\circ$ and $K_a$ directly—while treating saturated $\\ce{AgCl}$ as infinitely dilute yields **solubility $s = 1000\\,\\kappa_{\\text{salt}} / \\Lambda_m^\\circ$** and **$K_{\\text{sp}}$**!',
      formulas: [
        {
          id: 'f-11-4-6',
          title: 'Degree of Dissociation, Ostwald $K_a$ & $K_{\\text{sp}}$ Pipeline',
          latex: '\\alpha = \\frac{\\Lambda_m}{\\Lambda_m^\\circ}, \\qquad K_a = \\frac{C\\alpha^2}{1 - \\alpha} = \\frac{C\\Lambda_m^2}{\\Lambda_m^\\circ(\\Lambda_m^\\circ - \\Lambda_m)}, \\qquad s = \\frac{1000(\\kappa_{\\text{soln}} - \\kappa_{\\ce{H2O}})}{\\Lambda_m^\\circ}',
          symbols: 'For 1:1 salt ($\\ce{AgCl, BaSO4}$): $K_{\\text{sp}} = s^2$; for $1:2$ ($\\ce{CaF2, PbI2}$): $K_{\\text{sp}} = 4s^3$',
          units: '$s$ in $\\text{mol L}^{-1}$',
          commonMistake: 'Forgetting to subtract water’s own auto-ionization conductivity $\\kappa_{\\ce{H2O}}$ from total solution $\\kappa_{\\text{soln}}$ when finding sparingly soluble $s$!',
        },
      ],
      rapidSummary: [
        'For sparingly soluble salts, ALWAYS subtract $\\kappa_{\\text{water}}$ FIRST: $\\kappa_{\\text{salt}} = \\kappa_{\\text{soln}} - \\kappa_{\\text{water}}$!',
      ],
    },
  ],
  masterSummary: [
    '$G^* = l/A = R\\cdot\\kappa$; practical $\\Lambda_m = 1000\\,\\kappa/M$ vs SI $\\Lambda_m = \\kappa/(1000\\,M)$ ($10^4$ ratio).',
    'On dilution, $\\kappa$ falls (fewer ions per unit volume) while $\\Lambda_m$ rises (larger molar volume & higher $\\alpha$).',
    'Kohlrausch yields $\\Lambda_m^\\circ$ of weak acids indirectly via strong electrolytes, unlocking $\\alpha$, $K_a$, $K_w$, and $K_{\\text{sp}}$.',
  ],
  revisionChecklist: [
    'Verified $1\\text{ S m}^2\\text{mol}^{-1} = 10^4\\text{ S cm}^2\\text{mol}^{-1}$ factor cleanly in Interactive Lab 3.',
    'Explained Grotthuss high $\\lambda^\\circ$ of $\\ce{H+}$ and $\\ce{OH-}$ + AC bridge necessity.',
    'Practised $\\Lambda_m^\\circ(\\text{HAc})$, $K_a$, and $\\ce{AgCl}$ $K_{\\text{sp}}$ calculations in Interactive Lab 4.',
  ],
};
