// =======================================================================
// IISER SmartPrep — Equilibrium (Chemical & Ionic Equilibrium)
// Premium Formula Vault Data Repository
// Chemistry • NCERT Class 11 Unit 7 (Ch 08) • IISER IAT / JEE Advanced Syllabus
// =======================================================================

export interface FormulaVariable {
  symbol: string;
  meaning: string;
  unit: string;
}

export interface VaultEntry {
  id: string;
  chapterId: number;
  moduleId: number;
  category: string;
  title: string;
  latex: string;
  description: string;
  variables: FormulaVariable[];
  validity?: string[];
  examApplication: string;
  iiserTips?: string;
  commonTrap?: string;
  crossRefs: string[];
  isHighYield: boolean;
}

export interface SyllabusModule {
  id: string;
  number: number;
  title: string;
  shortTitle: string;
  cardCount: number;
  icon: string;
  accent: string;
}

export interface ExamInsight {
  id: string;
  category: string;
  severity: 'critical' | 'high' | 'medium';
  title: string;
  description: string;
  wrongAssumption: string;
  correctRule: string;
  trapScenario: string;
}

export interface VerifiedTestCase {
  id: string;
  title: string;
  module: string;
  given: string;
  formula: string;
  calculation: string;
  result: string;
  unit: string;
  keyTakeaway: string;
}

export interface MasterReferenceTable {
  id: string;
  title: string;
  subtitle: string;
  headers: string[];
  rows: string[][];
  keyTakeaway: string;
}

export const SYLLABUS_MODULES: SyllabusModule[] = [
  {
    id: 'm01',
    number: 1,
    title: 'Physical & Dynamic Chemical Equilibrium + Kp/Kc',
    shortTitle: 'Physical & Kp/Kc',
    cardCount: 5,
    icon: 'Compass',
    accent: 'cyan',
  },
  {
    id: 'm02',
    number: 2,
    title: 'Homogeneous, Heterogeneous Equilibria & ICE Applications',
    shortTitle: 'Homo/Hetero & ICE',
    cardCount: 5,
    icon: 'Scale',
    accent: 'emerald',
  },
  {
    id: 'm03',
    number: 3,
    title: 'Q vs K, Gibbs Energy & Le Chatelier Factors',
    shortTitle: 'Q/K, ΔG & Factors',
    cardCount: 5,
    icon: 'Zap',
    accent: 'amber',
  },
  {
    id: 'm04',
    number: 4,
    title: 'Ionic Equilibrium, Water Kw & Acid–Base Theories',
    shortTitle: 'Acids, Bases & Kw',
    cardCount: 5,
    icon: 'FlaskConical',
    accent: 'purple',
  },
  {
    id: 'm05',
    number: 5,
    title: 'Weak Acid/Base Ionization & Four-Class Salt Hydrolysis',
    shortTitle: 'Ionization & Salts',
    cardCount: 6,
    icon: 'Layers',
    accent: 'rose',
  },
  {
    id: 'm06',
    number: 6,
    title: 'Buffer Solutions, Van Slyke Capacity & Acid–Base Titrations',
    shortTitle: 'Buffers & Titrations',
    cardCount: 5,
    icon: 'Shield',
    accent: 'indigo',
  },
  {
    id: 'm07',
    number: 7,
    title: 'Solubility Equilibria (Ksp), Common Ion & Precipitation',
    shortTitle: 'Solubility & Ksp',
    cardCount: 5,
    icon: 'Sparkles',
    accent: 'teal',
  },
];

export const SEARCH_CHIPS: string[] = [
  'Vapour Pressure',
  'Henry Law',
  'Kc Kp',
  'K1 K2',
  'Heterogeneous',
  'NH4HS',
  'Vapour Density',
  'Q vs K',
  'Van t Hoff',
  'Le Chatelier',
  'Inert Gas',
  'Kw(T)',
  'pH = 6.98',
  'Conjugate',
  'BF3',
  'Ostwald',
  'Polyprotic',
  'WASB',
  'CH3COONH4',
  'Amphiprotic',
  'AlCl3',
  'Buffer',
  'Henderson',
  'Capacity',
  'Phenolphthalein',
  'Ksp',
  'Ag2CrO4',
  'Common Ion',
  'Qsp',
  'Solubility pH',
];

export const FORMULA_VAULT_CARDS: VaultEntry[] = [
  // =====================================================================
  // MODULE 1: PHYSICAL & DYNAMIC CHEMICAL EQUILIBRIUM + KP/KC (5 Cards)
  // =====================================================================
  {
    id: 'ch8-m01-01',
    chapterId: 8,
    moduleId: 1,
    category: 'Physical Equilibrium',
    title: 'Liquid–Vapour Equilibrium & P_vap(T) Invariance Law',
    latex: String.raw`\mathrm{Liquid} \rightleftharpoons \mathrm{Vapour},\quad K_p = P_{\text{vap}}(T) \qquad\Big|\quad \ln\frac{P_2}{P_1} = \frac{\Delta_{\text{vap}}H}{R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right)`,
    description:
      'In a closed vessel at constant temperature, evaporation rate equals condensation rate when saturated equilibrium vapour pressure $P_{\\text{vap}}(T)$ is reached. Provided liquid and vapour coexist, $P_{\\text{vap}}$ depends ONLY on temperature $T$ and liquid intermolecular forces—NOT on container volume, liquid mass, or exposed surface area.',
    variables: [
      { symbol: String.raw`P_{\text{vap}}(T)`, meaning: 'Equilibrium vapour pressure ($23.8\\text{ mmHg}$ for $\\mathrm{H_2O}$ at $25^\\circ\\text{C}$; $760\\text{ mmHg}$ at $100^\\circ\\text{C}$)', unit: '$\\mathrm{mmHg}$ or $\\mathrm{bar}$' },
      { symbol: String.raw`\Delta_{\text{vap}}H`, meaning: 'Molar enthalpy of vaporization ($+40.66\\text{ kJ mol}^{-1}$ for $\\mathrm{H_2O}$ at $373\\text{ K}$)', unit: '$\\mathrm{J\\,mol^{-1}}$' },
    ],
    validity: [
      'Doubling piston volume at constant $T$ causes transient evaporation until $P_{\\text{vap}}(T)$ is restored (if all liquid evaporates completely, ideal-gas $P_1 V_1 = P_2 V_2$ takes over!)',
      'Higher boiling point marks lower volatility / lower $P_{\\text{vap}}$ at identical $T$ ($\\mathrm{Ether > Acetone > Alcohol > Water}$)',
    ],
    examApplication:
      'Solves closed-piston humidity/vapour expansion problems and checks whether excess liquid remains at elevated volume.',
    iiserTips:
      'To test if liquid persists after volume expansion from $V_1 \\to V_2$: calculate moles required to fill $V_2$ at $P_{\\text{vap}}(T)$ via $n_{\\text{req}} = P_{\\text{vap}}V_2/(RT)$. If $n_{\\text{req}} < n_{\\text{total}}$, pressure locks at $P_{\\text{vap}}(T)$!',
    commonTrap:
      'Thinking equilibrium vapour pressure halves when closed container volume doubles at constant temperature (so long as even one drop of liquid remains, $P_{\\text{vap}}$ stays strictly identical)!',
    crossRefs: ['ch8-m01-02', 'ch8-m02-01'],
    isHighYield: true,
  },
  {
    id: 'ch8-m01-02',
    chapterId: 8,
    moduleId: 1,
    category: 'Physical Equilibrium',
    title: "Phase Boundaries & Henry's Law of Gas Dissolution",
    latex: String.raw`p_{\text{gas}} = K_H\,x_{\text{gas}} \qquad\Big|\quad \text{Melting }\mathrm{H_2O}(s)\rightleftharpoons\mathrm{H_2O}(l)\;(V_s > V_l,\;P\uparrow \implies T_f\downarrow)`,
    description:
      'Solid–liquid fusion equilibrium fixes normal melting point; because ice has lower density than water ($V_s > V_l$), rising pressure lowers water’s melting point (for almost all other solids, $P\\uparrow \\implies T_f\\uparrow$). For gas–liquid equilibrium, Henry’s law states gas mole fraction $x_{\\text{gas}}$ dissolves proportionally to overlying partial pressure $p_{\\text{gas}}$.',
    variables: [
      { symbol: String.raw`K_H`, meaning: 'Henry’s Law constant (higher $K_H \\implies$ LOWER gas solubility at identical $p_{\\text{gas}}$!)', unit: '$\\mathrm{bar}$ or $\\mathrm{atm}$' },
      { symbol: String.raw`x_{\text{gas}}`, meaning: 'Equilibrium dissolved gas mole fraction inside liquid phase', unit: 'Dimensionless' },
    ],
    validity: [
      'Gas dissolution is EXOTHERMIC ($\\Delta_{\\text{sol}}H < 0$), so heating water drives $K_H\\uparrow$ and lowers $x_{\\mathrm{O_2}}$ (warm rivers hold less dissolved oxygen)',
      'Valid cleanly at low-to-moderate pressures when the gas does NOT ionise/react with solvent (fails for $\\mathrm{NH_3}$ or $\\mathrm{HCl}$ in $\\mathrm{H_2O}$!)',
    ],
    examApplication:
      'Explains bends in deep-sea divers, fizzy soda loss on warming, and opposite $P$-effect on melting ice vs dry ice.',
    iiserTips:
      'Always read $p = K_H x$ vs $C = k_H p$ definitions carefully! In NCERT IUPAC form $p = K_H x$, larger $K_H$ means LOWER solubility ($x = p/K_H$).',
    commonTrap:
      'Saying higher Henry’s constant $K_H$ always increases gas solubility, OR claiming ice melting point rises under skate blade pressure!',
    crossRefs: ['ch8-m01-01', 'ch8-m03-03'],
    isHighYield: true,
  },
  {
    id: 'ch8-m01-03',
    chapterId: 8,
    moduleId: 1,
    category: 'Dynamic Equilibrium',
    title: 'Dynamic Equilibrium Rate Equality & Plateau Law',
    latex: String.raw`r_f = r_r > 0 \qquad\Big|\quad K_c = \frac{k_f}{k_r} = \frac{[\text{Products}]_{\text{eq}}}{[\text{Reactants}]_{\text{eq}}} \qquad (\text{at constant }T,\;\text{rates equal, concentrations constant})`,
    description:
      'Chemical equilibrium is strictly dynamic: microscopic forward conversion ($r_f$) and reverse conversion ($r_r$) proceed continuously at equal speeds, freezing macroscopic concentrations along horizontal plateaus ($dC/dt = 0$). Equality applies ONLY to opposing rates—equilibrium concentrations satisfy $[\\text{Prod}]/[\\text{React}] = K$, NOT $1:1$ equality!',
    variables: [
      { symbol: String.raw`k_f,\,k_r`, meaning: 'Forward and reverse rate constants (dependent on $T$ and catalyst identically in ratio)', unit: 'Rate units' },
      { symbol: String.raw`\text{Reversibility}`, meaning: 'Identical equilibrium ratio is reached whether starting from pure reactants or pure products', unit: 'State check' },
    ],
    validity: [
      'Isotope tracer test proves dynamism: adding trace $\\mathrm{D_2}$ or radioactive $\\mathrm{I^*}$ to a settled equilibrium scrambles into both reactants and products without shifting bulk percentages!',
      'At equilibrium ($Q=K$), reactant and product concentrations sit at constant values that depend only on initial stoichiometry and $K(T)$',
    ],
    examApplication:
      'Interprets concentration-time and rate-time curves (finding which plateau curve belongs to $r_f=r_r$ vs reactants/products).',
    iiserTips:
      'Watch graph questions! Two curves starting one at $0$ and one positive MUST meet at a single curve ONLY on a Rate vs Time plot ($r_f = r_r$); on a Concentration vs Time plot, reactant and product curves may stay apart, touch, or cross arbitrarily before flattening!',
    commonTrap:
      'Declaring $[\\text{Reactants}] = [\\text{Products}]$ at equilibrium or thinking forward/reverse reactions stop completely!',
    crossRefs: ['ch8-m01-04', 'ch8-m03-05'],
    isHighYield: true,
  },
  {
    id: 'ch8-m01-04',
    chapterId: 8,
    moduleId: 1,
    category: 'Mass Action & Algebra',
    title: 'Law of Chemical Equilibrium & K Manipulation Rules',
    latex: String.raw`aA + bB \rightleftharpoons cC + dD \;\implies\; K = \frac{a_C^c\,a_D^d}{a_A^a\,a_B^b} \qquad\Big|\quad K_{\text{rev}} = \frac{1}{K},\quad K_{\times n} = K^n,\quad K_{\text{sum}} = K_1 K_2`,
    description:
      'At fixed $T$, Guldberg–Waage’s Law of Mass Action sets the equilibrium constant $K$ as the stoichiometric product of equilibrium product activities over reactant activities. Because $\\Delta G^\\circ = -RT\\ln K$ is linear, reversing a chemical equation inverts $K$, scaling stoichiometry by $n$ raises $K$ to the $n$-th power, and summing equations MULTIPLIES equilibrium constants.',
    variables: [
      { symbol: String.raw`K_{\text{sum}} = K_1 \times K_2`, meaning: 'Product of equilibrium constants upon summing two coupled steps (subtracting divides $K_1/K_2$)', unit: 'Algebra rule' },
      { symbol: String.raw`K_{\times 1/2} = \sqrt{K}`, meaning: 'Halving every stoichiometric coefficient takes the square root of $K$', unit: 'Scaling rule' },
    ],
    validity: [
      'IUPAC dimensionless equilibrium constant $K^\\circ$ replaces molarity by $[X]/1\\text{ M}$ and partial pressure by $P_X/1\\text{ bar}$',
      '$K$ depends EXCLUSIVELY on temperature $T$ and how the balanced equation is written!',
    ],
    examApplication:
      'Most tested algebra transformation in chemical & ionic equilibrium (combining $K_1, K_2$ steps or finding $K_{\\text{rev}}$ of $2\\mathrm{NO \\rightleftharpoons N_2 + O_2}$).',
    iiserTips:
      'Check if an equation was flipped AND scaled: e.g. $2\\mathrm{NH_3} \\rightleftharpoons \\mathrm{N_2} + 3\\mathrm{H_2}$ reversed AND halved ($\\mathrm{NH_3} \\rightleftharpoons \\frac{1}{2}\\mathrm{N_2} + \\frac{3}{2}\\mathrm{H_2}$) gives $K_{\\text{new}} = 1/\\sqrt{K_{\\text{old}}}$!',
    commonTrap:
      'Adding equilibrium constants $K_1 + K_2$ or multiplying by $1/2$ ($K/2$) instead of taking $K_1\\times K_2$ and $K^{1/2}$!',
    crossRefs: ['ch8-m01-05', 'ch8-m03-01'],
    isHighYield: true,
  },
  {
    id: 'ch8-m01-05',
    chapterId: 8,
    moduleId: 1,
    category: 'Mass Action & Algebra',
    title: 'Kp – Kc – Kx Ideal Gas Conversion Bridge',
    latex: String.raw`K_p = K_c\,(RT)^{\Delta n_g} \qquad K_p = K_x\,(P_{\text{total}})^{\Delta n_g} \qquad \left(\Delta n_g = \sum n_{\text{prod}}(g) - \sum n_{\text{react}}(g)\right)`,
    description:
      'For gas-phase equilibria obeying $P_i = C_i RT = x_i P_{\\text{total}}$, partial-pressure constant $K_p$ connects cleanly to concentration constant $K_c$ and mole-fraction constant $K_x$ through $\\Delta n_g$ (counting GASEOUS stoichiometric moles only!).',
    variables: [
      { symbol: String.raw`\Delta n_g`, meaning: 'Change in gaseous moles across the balanced equation (strictly EXCLUDE $(s), (l), (aq)$!)', unit: 'mol' },
      { symbol: String.raw`R`, meaning: '$0.08314\\text{ L}\\cdot\\text{bar mol}^{-1}\\text{K}^{-1}$ (IUPAC bar) or $0.08206\\text{ L}\\cdot\\text{atm mol}^{-1}\\text{K}^{-1}$ (atm)', unit: '$\\mathrm{L\\cdot bar\\,mol^{-1}\\,K^{-1}}$' },
    ],
    validity: [
      'When $\\Delta n_g = 0$ (e.g. $\\mathrm{H_2 + I_2 \\rightleftharpoons 2HI}$ or $\\mathrm{N_2 + O_2 \\rightleftharpoons 2NO}$): $K_p = K_c = K_x$ identically!',
      'Notice $K_x$ IS pressure-dependent whenever $\\Delta n_g \\neq 0$ ($K_x = K_p P_{\\text{tot}}^{-\\Delta n_g}$), even at constant $T$!',
    ],
    examApplication:
      'Direct calculation of $K_p$ from $K_c$ in $\\mathrm{N_2+3H_2\\rightleftharpoons 2NH_3}$ ($\\Delta n_g = -2$), $\\mathrm{PCl_5}$ ($+1$), and $\\mathrm{2SO_2+O_2\\rightleftharpoons 2SO_3}$ ($-1$).',
    iiserTips:
      'Watch $K_p$ vs $K_c$ magnitude comparison trick: whenever $T > 12.2\\text{ K}$ ($RT > 1$), $\\Delta n_g > 0 \\implies K_p > K_c$; $\\Delta n_g < 0 \\implies K_p < K_c$!',
    commonTrap:
      'Substituting SI thermal $R = 8.314\\text{ J mol}^{-1}\\text{K}^{-1}$ instead of $0.08314\\text{ L}\\cdot\\text{bar}$ inside $K_p = K_c(RT)^{\\Delta n_g}$—creating a $100\\times$ per-power error!',
    crossRefs: ['ch8-m01-04', 'ch8-m02-01'],
    isHighYield: true,
  },

  // =====================================================================
  // MODULE 2: HOMOGENEOUS, HETEROGENEOUS EQUILIBRIA & ICE (5 Cards)
  // =====================================================================
  {
    id: 'ch8-m02-01',
    chapterId: 8,
    moduleId: 2,
    category: 'Heterogeneous Rule',
    title: 'Homogeneous vs Heterogeneous Equilibria & Unit Activity Rule',
    latex: String.raw`\mathrm{CaCO_3}(s) \rightleftharpoons \mathrm{CaO}(s) + \mathrm{CO_2}(g) \implies K_p = P_{\mathrm{CO_2}},\; K_c = [\mathrm{CO_2}] \qquad \left(a_{\text{pure solid}} = a_{\text{pure liquid}} \equiv 1\right)`,
    description:
      'Pure solids and pure immiscible liquids maintain fixed intrinsic density/molar concentration regardless of total amount present, so their thermodynamic activities equal $1$ and disappear from $K_c, K_p, Q$. Adding extra solid to an established equilibrium produces ZERO shift!',
    variables: [
      { symbol: String.raw`a_{(s)},\,a_{(l)} = 1`, meaning: 'Pure condensed phases take unit activity cleanly inside aqueous/gas expressions', unit: 'Dimensionless' },
    ],
    validity: [
      'Aqueous dilution reactions ($\\mathrm{CH_3COOH + H_2O}(l)$ in large excess water) omit $[\\mathrm{H_2O}(l)] \\approx 55.5\\text{ M}$ inside $K_a$',
      'FAMOUS EXCEPTION: Liquid-phase organic esterification ($\\mathrm{CH_3COOH}(l) + \\mathrm{C_2H_5OH}(l) \\rightleftharpoons \\mathrm{CH_3COOC_2H_5}(l) + \\mathrm{H_2O}(l)$) is homogeneous miscible liquid $\\implies$ MUST include $[\\mathrm{H_2O}]$ inside $K_c$!',
    ],
    examApplication:
      'Evaluates $K_p$ of carbonate/hydroxide calcination, $\\mathrm{Fe_3O_4 + H_2 \\rightleftharpoons Fe + H_2O}$ ($K_p = (P_{\\mathrm{H_2O}}/P_{\\mathrm{H_2}})^4$), and organic esterification.',
    iiserTips:
      'Never let $\\mathrm{CaCO_3}(s) \\rightleftharpoons \\mathrm{CaO}(s) + \\mathrm{CO_2}(g)$ fool you if the flask is initially empty and too little $\\mathrm{CaCO_3}(s)$ is loaded: solid MUST remain unconsumed at equilibrium for $P_{\\mathrm{CO_2}} = K_p$ to hold!',
    commonTrap:
      'Expecting adding more solid $\\mathrm{CaCO_3}(s)$ to raise $P_{\\mathrm{CO_2}}$, OR omitting $\\mathrm{H_2O}$ inside non-aqueous esterification $K_c = \\frac{[\\text{Ester}][\\mathrm{H_2O}]}{[\\text{Acid}][\\text{Alcohol}]}$!',
    crossRefs: ['ch8-m01-05', 'ch8-m02-02'],
    isHighYield: true,
  },
  {
    id: 'ch8-m02-02',
    chapterId: 8,
    moduleId: 2,
    category: 'Heterogeneous Rule',
    title: 'Decomposition of Binary & Ternary Volatile Solids (NH4HS, Carbamate)',
    latex: String.raw`\mathrm{NH_4HS}(s) \rightleftharpoons \mathrm{NH_3}(g) + \mathrm{H_2S}(g) \implies K_p = \frac{P_{\text{tot}}^2}{4} \qquad\Big|\quad \mathrm{NH_2COONH_4}(s) \rightleftharpoons 2\mathrm{NH_3}(g) + \mathrm{CO_2}(g) \implies K_p = \frac{4\,P_{\text{tot}}^3}{27}`,
    description:
      'When pure solid ammonium hydrosulfide or ammonium carbamate decomposes into an evacuated flask, evolved gases appear in exact stoichiometric pressure ratios ($1:1$ giving $P_{\\text{tot}}/2$ each, or $2:1$ giving $\\frac{2}{3}P_{\\text{tot}}$ and $\\frac{1}{3}P_{\\text{tot}}$).',
    variables: [
      { symbol: String.raw`P_{\text{tot}}`, meaning: 'Total equilibrium pressure measured above remaining solid in an initially evacuated flask', unit: '$\\mathrm{bar}$ or $\\mathrm{atm}$' },
    ],
    validity: [
      'If initial foreign $\\mathrm{NH_3}(g)$ pressure $P_0$ ALREADY fills the flask before adding $\\mathrm{NH_4HS}(s)$: set $(P_0 + x)(x) = K_p$ so $P_{\\text{tot}} = P_0 + 2x$ (common-ion shifts back!)',
      'Notice the pressure exponent carefully: $K_p$ is independent of $P_{\\text{tot}}$, so adding extra $\\mathrm{NH_3}$ compresses $P_{\\mathrm{H_2S}} = K_p/P_{\\mathrm{NH_3}}$ cleanly!',
    ],
    examApplication:
      'Flagship JEE/IISER quantitative problem contrasting decomposition into vacuum vs decomposition into pre-filled $\\mathrm{NH_3}(g)$.',
    iiserTips:
      'Verify ammonium carbamate cleanly: let $P_{\\mathrm{CO_2}} = p$, then $P_{\\mathrm{NH_3}} = 2p$, $P_{\\text{tot}} = 3p \\implies p = P_{\\text{tot}}/3$, giving $K_p = (2p)^2(p) = 4p^3 = \\frac{4}{27}P_{\\text{tot}}^3$!',
    commonTrap:
      'Using $\\frac{4}{27}P_{\\text{tot}}^3$ when extra $\\mathrm{NH_3}$ or $\\mathrm{CO_2}$ was injected initially—non-vacuum starts break the $2:1$ gas pressure ratio!',
    crossRefs: ['ch8-m02-01', 'ch8-m02-03'],
    isHighYield: true,
  },
  {
    id: 'ch8-m02-03',
    chapterId: 8,
    moduleId: 2,
    category: 'ICE Calculations',
    title: 'Degree of Dissociation (α) & Total Pressure P Formulas (ICE)',
    latex: String.raw`\mathrm{PCl_5}\rightleftharpoons\mathrm{PCl_3}+\mathrm{Cl_2}\!: K_p = \frac{\alpha^2 P}{1 - \alpha^2} \qquad\Big|\quad \mathrm{N_2O_4}\rightleftharpoons 2\mathrm{NO_2}\!: K_p = \frac{4\alpha^2 P}{1 - \alpha^2} \qquad \implies \alpha \propto P^{-1/2}\;(\text{for small }\alpha)`,
    description:
      'Solving an ICE table for 1 mole of dissociating gas at total equilibrium pressure $P$ links dissociation fraction $\\alpha$ ($0 < \\alpha < 1$) directly to $K_p$: both $A \\rightleftharpoons B + C$ and $A \\rightleftharpoons 2B$ yield $1+\\alpha$ total equilibrium gas moles, while coefficients add factor $4$ to $2\\mathrm{NO_2}$.',
    variables: [
      { symbol: String.raw`\alpha`, meaning: 'Degree (fraction) of dissociation of reactant ($\\%\\text{ dissoc} = 100\\alpha$)', unit: 'Dimensionless' },
      { symbol: String.raw`P`, meaning: 'Total equilibrium pressure of the gas mixture ($P_{\\text{total}}$)', unit: '$\\mathrm{bar}$ or $\\mathrm{atm}$' },
    ],
    validity: [
      'When dissociation gives $n$ product molecules from $1$ ($\\mathrm{A}(g) \\rightleftharpoons n\\mathrm{B}(g)$): total moles $= 1 + (n-1)\\alpha$',
      'Small-$\\alpha$ ($\\alpha \\ll 1$) scaling: doubling total pressure $P \\to 4P$ halves dissociation $\\alpha \\to \\alpha/2$ for $A \\rightleftharpoons 2B$ or $B+C$!',
    ],
    examApplication:
      'Direct solver for $\\mathrm{PCl_5}$, $\\mathrm{N_2O_4}$, $\\mathrm{SO_2Cl_2}$, and $\\mathrm{HI}$ ($2\\mathrm{HI \\rightleftharpoons H_2 + I_2}$ gives $K_p = \\frac{\\alpha^2}{4(1-\\alpha)^2}$, strictly $P$-INDEPENDENT!)',
    iiserTips:
      'Check $2\\mathrm{NH_3}(g) \\rightleftharpoons \\mathrm{N_2}(g) + 3\\mathrm{H_2}(g)$ carefully with initial $2\\text{ mol}$ (or $1\\text{ mol}$): with $1\\text{ mol}$ $\\mathrm{NH_3}$ dissociating fraction $\\alpha$, total moles $= 1 + \\alpha$ and $K_p = \\frac{27\\alpha^4 P^2}{16(1-\\alpha)^2(1+\\alpha)^2}$!',
    commonTrap:
      'Using mole fraction numerator $n_{\\text{eq}}$ without dividing by TOTAL equilibrium moles $(1+\\alpha)$ when evaluating $P_i = x_i P$!',
    crossRefs: ['ch8-m02-04', 'ch8-m03-03'],
    isHighYield: true,
  },
  {
    id: 'ch8-m02-04',
    chapterId: 8,
    moduleId: 2,
    category: 'ICE Calculations',
    title: 'Vapour Density / Average Molar Mass Dissociation Formula',
    latex: String.raw`\alpha = \frac{D_{\text{th}} - D_{\text{obs}}}{(n - 1)\,D_{\text{obs}}} = \frac{M_{\text{th}} - M_{\text{obs}}}{(n - 1)\,M_{\text{obs}}} \qquad \left(D = \frac{M}{2},\quad n = \frac{\sum \nu_{\text{prod}}(g)}{\nu_{\text{react}}(g)}\right)`,
    description:
      'Dissociating 1 gas mole into $n$ gas moles increases total moles by factor $i = 1 + (n-1)\\alpha$, dropping the equilibrium average molar mass ($M_{\\text{obs}}$) and vapour density ($D_{\\text{obs}} = M_{\\text{obs}}/2$) proportionally: $D_{\\text{th}}/D_{\\text{obs}} = 1 + (n-1)\\alpha$.',
    variables: [
      { symbol: String.raw`D_{\text{th}},\,D_{\text{obs}}`, meaning: 'Theoretical undissociated vapour density ($M_{\\text{react}}/2$) vs observed equilibrium vapour density', unit: 'Ratio to $\\mathrm{H_2}$' },
      { symbol: String.raw`n`, meaning: 'Number of gaseous molecules produced per 1 reactant molecule ($n=2$ for $\\mathrm{N_2O_4, PCl_5}$, $n=1.5$ for $\\mathrm{2SO_3 \\to 2SO_2+O_2}$)', unit: 'Gas factor' },
    ],
    validity: [
      'Notice $2\\mathrm{SO_3} \\rightleftharpoons 2\\mathrm{SO_2 + O_2}$ produces $3$ molecules per $2$ reactants, so $n = 3/2 = 1.5$ ($n - 1 = 0.5$)!',
      'For polymerisation/association ($n\\mathrm{A} \\rightleftharpoons \\mathrm{A}_n$, e.g. acetic acid vapour dimerisation $n=2$): replace $n$ by $1/n$ giving $\\alpha_{\\text{assoc}} = \\frac{D_{\\text{obs}} - D_{\\text{th}}}{(1 - 1/n)D_{\\text{obs}}}$ ($D_{\\text{obs}} > D_{\\text{th}}$)!',
    ],
    examApplication:
      'Determines degree of dissociation $\\alpha$ and hence $K_p$ directly from gas density / $PV = (m/M_{\\text{obs}})RT$ measurements.',
    iiserTips:
      'Always verify your computed $\\alpha$ checks physical bounds: dissociation ALWAYS reduces density ($D_{\\text{obs}} < D_{\\text{th}}$), whereas dimerisation ALWAYS increases density ($D_{\\text{obs}} > D_{\\text{th}}$)!',
    commonTrap:
      'Taking $n = 3$ instead of $n = 3/2 = 1.5$ for $2\\mathrm{NO_2 + \\dots}$ or $2\\mathrm{SO_3 \\rightleftharpoons 2SO_2 + O_2}$ (divide product gas coefficients by the reactant stoichiometric coefficient!)',
    crossRefs: ['ch8-m02-03', 'ch8-m01-05'],
    isHighYield: true,
  },
  {
    id: 'ch8-m02-05',
    chapterId: 8,
    moduleId: 2,
    category: 'Applications of K',
    title: 'Reaction Extent Classification & Q vs K Shift Predictor',
    latex: String.raw`K > 10^3\;(\text{mostly products}) \quad|\quad 10^{-3} \le K \le 10^3\;(\text{comparable mix}) \quad|\quad K < 10^{-3}\;(\text{mostly reactants})`,
    description:
      'Magnitude of $K$ predicts equilibrium composition directly, while comparing instantaneous reaction quotient $Q$ (evaluated with current concentrations/pressures using the exact mass-action expression) against $K$ determines reaction direction.',
    variables: [
      { symbol: String.raw`Q < K`, meaning: 'Too much reactant relative to equilibrium $\\implies$ spontaneous NET FORWARD shift ($\\Delta_r G < 0$)', unit: '$\\to$ Forward' },
      { symbol: String.raw`Q = K`, meaning: 'Thermodynamic equilibrium established ($\\Delta_r G = 0$)', unit: 'Equilibrium' },
      { symbol: String.raw`Q > K`, meaning: 'Excess product relative to equilibrium $\\implies$ spontaneous NET REVERSE shift ($\\Delta_r G > 0$)', unit: '$\\leftarrow$ Reverse' },
    ],
    validity: [
      '$K$ depends ONLY on temperature $T$ and predicts extent, NEVER reaction rate/kinetics ($\\mathrm{H_2 + \\frac{1}{2}O_2}$ has $K \\sim 10^{41}$ yet zero room-temperature speed without spark!)',
      'When solving extreme-$K$ ICE tables ($K > 10^4$), shift $100\\%$ to products first and work backward using small $x$!',
    ],
    examApplication:
      'Fast two-step Q-vs-K direction test in synthetic mixtures (e.g. Haber process feed $P_{\\mathrm{N_2}}, P_{\\mathrm{H_2}}, P_{\\mathrm{NH_3}}$).',
    iiserTips:
      'Wait on ultra-large $K$ problems like $K_c = 10^8$ mixing $0.1\\text{ M}$ reactants: don’t set up quadratic in $+x$ from reactants! Push $100\\%$ to products ($0.1\\text{ M}$) and solve backward dissociation $\\epsilon$ cleanly!',
    commonTrap:
      'Assuming large $K$ means instantaneous reaction speed, OR forgetting a stoichiometric exponent ($[\\mathrm{NH_3}]^2$) when evaluating $Q$!',
    crossRefs: ['ch8-m03-01', 'ch8-m01-03'],
    isHighYield: true,
  },

  // =====================================================================
  // MODULE 3: Q VS K, GIBBS ENERGY & LE CHATELIER FACTORS (5 Cards)
  // =====================================================================
  {
    id: 'ch8-m03-01',
    chapterId: 8,
    moduleId: 3,
    category: 'Gibbs & Equilibrium',
    title: 'Reaction Quotient, Equilibrium K & Gibbs Free Energy Links',
    latex: String.raw`\Delta_r G = \Delta_r G^\circ + RT\ln Q = RT\ln\frac{Q}{K} \qquad\Big|\quad \Delta_r G^\circ = -RT\ln K = -2.303\,RT\log_{10} K`,
    description:
      'At constant $(T,P)$, equilibrium sits at the convex minimum of the $G$ vs reaction extent ($\\xi$) curve where $dG/d\\xi = \\Delta_r G = 0$ ($Q = K$). Away from equilibrium, the instantaneous sign of $\\ln(Q/K)$ dictates spontaneous progression.',
    variables: [
      { symbol: String.raw`\Delta_r G^\circ`, meaning: 'Standard $1\\text{ bar}/1\\text{ M}$ free energy gap ($= -5.708\\log_{10} K\\;\\mathrm{kJ\\,mol^{-1}}$ at $298\\text{ K}$)', unit: '$\\mathrm{kJ\\,mol^{-1}}$' },
      { symbol: String.raw`RT\ln(Q/K)`, meaning: 'Instantaneous thermodynamic driving force toward equilibrium', unit: '$\\mathrm{kJ\\,mol^{-1}}$' },
    ],
    validity: [
      'Pure reactants ($Q = 0$) give $\\Delta_r G = -\\infty < 0$ EVEN IF $\\Delta_r G^\\circ > 0$ ($K < 1$)!',
      'Equilibrium holds $\\Delta_r G = 0$ ALWAYS, while $\\Delta_r G^\\circ = 0$ occurs ONLY if $K = 1$ precisely',
    ],
    examApplication:
      'Computes $K$ from $\\Delta_r G^\\circ$ (and vice versa) and resolves $\\Delta G$ vs $\\Delta G^\\circ$ conceptual traps.',
    iiserTips:
      'Quick mental check at $298\\text{ K}$: $K = 10^{-\\Delta_r G^\\circ(\\text{kJ})/5.708}$—so every $5.71\\text{ kJ mol}^{-1}$ shifts $K$ cleanly by $10\\times$!',
    commonTrap:
      'Using $R = 0.08314\\text{ L}\\cdot\\text{bar}$ inside $\\Delta_r G^\\circ = -RT\\ln K$ instead of thermal $R = 8.314\\times 10^{-3}\\text{ kJ mol}^{-1}\\text{K}^{-1}$!',
    crossRefs: ['ch8-m01-04', 'ch8-m03-02'],
    isHighYield: true,
  },
  {
    id: 'ch8-m03-02',
    chapterId: 8,
    moduleId: 3,
    category: 'Temperature Dependence',
    title: "Van 't Hoff Equation & Le Chatelier Temperature Law",
    latex: String.raw`\log_{10}\frac{K_2}{K_1} = \frac{\Delta_r H^\circ}{2.303\,R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right) \qquad\Big|\quad \text{Heat (}T\uparrow\text{): Endothermic }K\uparrow,\;\text{Exothermic }K\downarrow`,
    description:
      'Temperature is the ONLY thermodynamic variable that alters the value of $K$. Raising temperature feeds thermal energy to shift endothermic reactions forward ($\\Delta_r H^\\circ > 0 \\implies K\\uparrow$) and pushes exothermic equilibria backward ($\\Delta_r H^\\circ < 0 \\implies K\\downarrow$).',
    variables: [
      { symbol: String.raw`\Delta_r H^\circ`, meaning: 'Standard enthalpy change MUST match units with $R = 8.314\\text{ J mol}^{-1}\\text{K}^{-1}$ ($2.303R = 19.147\\text{ J}$)', unit: '$\\mathrm{J\\,mol^{-1}}$' },
      { symbol: String.raw`\text{Slope }(\ln K\text{ vs }1/T)`, meaning: 'Linear graph with slope $-\\Delta_r H^\\circ / R$ and $y$-intercept $+\\Delta_r S^\\circ / R$', unit: '$\\mathrm{K}$' },
    ],
    validity: [
      'A positive slope on a $\\ln K$ vs $1/T$ plot means $-\\Delta_r H^\\circ/R > 0 \\implies$ EXOTHERMIC reaction!',
      'Assumes $\\Delta_r H^\\circ$ stays approximately constant over $(T_1, T_2)$',
    ],
    examApplication:
      'Extracts $\\Delta_r H^\\circ$ and $\\Delta_r S^\\circ$ from $\\log K$ vs $1/T$ graphs or pairs of $(T_1, K_1), (T_2, K_2)$ data.',
    iiserTips:
      'Verify $K_P$ vs $K_c$ if asked high-precision slopes: $\\frac{d(\\ln K_p)}{d(1/T)} = -\\frac{\\Delta H^\\circ}{R}$, whereas $\\frac{d(\\ln K_c)}{d(1/T)} = -\\frac{\\Delta U^\\circ}{R}$!',
    commonTrap:
      'Reading a downward $\\ln K$ vs $1/T$ graph ($\\text{slope} < 0$) as exothermic—since slope is $-\\Delta H^\\circ/R$, negative slope means $+\\Delta H^\\circ > 0$ (ENDOTHERMIC)!',
    crossRefs: ['ch8-m03-01', 'ch8-m04-01'],
    isHighYield: true,
  },
  {
    id: 'ch8-m03-03',
    chapterId: 8,
    moduleId: 3,
    category: 'Le Chatelier Factors',
    title: 'Compression, Dilution & Concentration Perturbations (Q_new Law)',
    latex: String.raw`V \to \frac{V}{f}\;\;(P_i \to f P_i)\;\implies\; Q_{\text{new}} = Q_{\text{old}}\,f^{\Delta n_g} \qquad\Big|\quad \text{Compression } (f>1):\;\Delta n_g < 0 \implies \text{Forward } (\to)`,
    description:
      'At constant $T$, compressing container volume by factor $f > 1$ scales every gaseous partial pressure and concentration by $f$, multiplying $Q$ by $f^{\\Delta n_g}$ while $K$ stays frozen. To restore $Q = K$: compression shifts toward FEWER total gas moles ($\\Delta n_g < 0 \\to$; $\\Delta n_g > 0 \\leftarrow$; $\\Delta n_g = 0 \\implies$ ZERO shift).',
    variables: [
      { symbol: String.raw`f = V_1/V_2`, meaning: 'Compression factor ($f > 1$ increases total pressure; dilution $V\\uparrow$ gives $f < 1$)', unit: 'Factor' },
      { symbol: String.raw`\Delta n_g`, meaning: 'Gaseous stoichiometric difference governing whether $Q$ rises above or drops below $K$', unit: 'mol' },
    ],
    validity: [
      'Aqueous ionic dilution ($V\\uparrow$) acts identically with $\\Delta n_{\\text{ions}} > 0$: e.g. weak acid $\\mathrm{HA} \\rightleftharpoons \\mathrm{H^+} + \\mathrm{A^-}$ shifts toward MORE solute particles ($\\alpha\\uparrow$)!',
      'Pure solids/liquids added/removed produce ZERO change in $Q$, hence ZERO shift',
    ],
    examApplication:
      'Instant error-free check on pressure increases in $\\mathrm{N_2+3H_2\\rightleftharpoons 2NH_3}$, $\\mathrm{PCl_5\\rightleftharpoons PCl_3+Cl_2}$, and $\\mathrm{H_2+I_2\\rightleftharpoons 2HI}$.',
    iiserTips:
      'Watch tricky colour changes on compressing $\\mathrm{2NO_2}(g,\\text{ brown}) \\rightleftharpoons \\mathrm{N_2O_4}(g,\\text{ colourless})$: initially colour DARKENS (higher density!), then fades slightly as equilibrium shifts right—yet final colour remains DARKER than before compression!',
    commonTrap:
      'Claiming final $[\\mathrm{NO_2}]$ drops below its pre-compression value after Le Chatelier shifts right—partial shift NEVER over-compensates the original $f$-fold squeeze!',
    crossRefs: ['ch8-m03-04', 'ch8-m02-03'],
    isHighYield: true,
  },
  {
    id: 'ch8-m03-04',
    chapterId: 8,
    moduleId: 3,
    category: 'Le Chatelier Factors',
    title: 'Inert Gas Addition Matrix: Constant Volume vs Constant Pressure',
    latex: String.raw`\text{Add Inert Gas (He/Ar) at const }T:\quad \text{Const }V \implies \text{ZERO shift} \quad\Big|\quad \text{Const }P \implies V\uparrow \implies Q = K\,f^{\Delta n_g}\;(f<1)\text{ shifts to }n_g\uparrow`,
    description:
      'Adding a non-reacting inert gas (He, Ne, Ar) raises total pressure at fixed $V$ without altering ANY reactant/product partial pressure or molar concentration ($Q = K \\implies$ ZERO shift). At constant $P$, however, adding inert gas forces container volume $V$ to expand, diluting every reacting partial pressure and shifting equilibrium toward MORE gas moles!',
    variables: [
      { symbol: String.raw`\text{Const }V`, meaning: '$C_i = n_i/V$ and $P_i = x_i P_{\\text{tot}}$ stay invariant ($P_{\\text{tot}}\\uparrow$ cancels $x_i\\downarrow$) $\\implies$ Zero shift', unit: 'No shift' },
      { symbol: String.raw`\text{Const }P`, meaning: 'Molar volume expands ($V_{\\text{new}} > V_{\\text{old}}$) $\\implies$ identical to volume expansion!', unit: 'Shifts to $n_g\\uparrow$' },
    ],
    validity: [
      'When $\\Delta n_g = 0$ (e.g. $\\mathrm{H_2 + I_2 \\rightleftharpoons 2HI}$), adding inert gas causes ZERO shift under BOTH constant-$V$ AND constant-$P$!',
      'At constant-$P$: $\\mathrm{PCl_5 \\rightleftharpoons PCl_3 + Cl_2}$ ($\\Delta n_g=+1$) shifts FORWARD; $\\mathrm{N_2+3H_2\\rightleftharpoons 2NH_3}$ ($\\Delta n_g=-2$) shifts REVERSE!',
    ],
    examApplication:
      'Guaranteed top-5 IIT/IISER conceptual favorite testing whether pressure vs volume stays constant upon injecting Argon.',
    iiserTips:
      'Memorise one phrase for Constant-$P$ Inert Gas: "Constant $P$ = Expansion"! Once $V$ expands, EVERY partial pressure drops, forcing Le Chatelier toward whichever side produces MORE gas moles!',
    commonTrap:
      'Reciting "inert gas never shifts equilibrium" without checking if the cylinder piston is movable ($P=\\text{const}$)!',
    crossRefs: ['ch8-m03-03', 'ch8-m03-05'],
    isHighYield: true,
  },
  {
    id: 'ch8-m03-05',
    chapterId: 8,
    moduleId: 3,
    category: 'Catalysts & Industry',
    title: 'Catalyst Effect on Equilibrium & Industrial Conditions',
    latex: String.raw`\Delta E_{a,f} = \Delta E_{a,r} \implies k_f'\text{ and }k_r'\text{ scale by identical }\lambda \implies K' = \frac{k_f'}{k_r'} = K\;\;(\text{yield unchanged})`,
    description:
      'A catalyst opens a lower-energy alternative pathway lowering forward and reverse activation energies by the exact same amount. It accelerates approach to equilibrium from either side without altering $\\Delta G^\\circ, K_{\\text{eq}}$, or final equilibrium concentrations.',
    variables: [
      { symbol: String.raw`\text{Haber }(\mathrm{NH_3})`, meaning: '$\\Delta H = -92.4\\text{ kJ},\\; \\Delta n_g = -2$: High $P$ ($200\\text{ bar}$), optimum compromise $T$ ($773\\text{ K}$), $\\mathrm{Fe/K_2O/Al_2O_3}$ catalyst', unit: 'Industrial opt.' },
      { symbol: String.raw`\text{Contact }(\mathrm{SO_3})`, meaning: '$2\\mathrm{SO_2}+\\mathrm{O_2}\\rightleftharpoons 2\\mathrm{SO_3}$ ($\\Delta H = -198\\text{ kJ}$): $\\mathrm{V_2O_5}$ catalyst, $720\\text{ K}$, $2\\text{ bar}$', unit: 'Industrial opt.' },
    ],
    validity: [
      'Even an enzyme or heterogeneous catalyst leaves equilibrium composition 100% invariant once settled',
      'Why isn’t Haber run at $298\\text{ K}$ despite maximum $K_p = 6.8\\times 10^5$? Kinetic $\\mathrm{N\\equiv N}$ cleavage rate would be near zero without heat + catalyst!',
    ],
    examApplication:
      'Graph questions comparing catalysed vs uncatalysed time-to-plateau and Assertion–Reason checks on Haber/Contact process conditions.',
    iiserTips:
      'In Concentration vs Time plots comparing with/without catalyst: BOTH curves hit the EXACT SAME horizontal plateau height—only the catalysed curve reaches that plateau EARLIER along the $t$-axis!',
    commonTrap:
      'Drawing the catalysed plateau higher than the uncatalysed plateau or saying catalyst shifts equilibrium forward!',
    crossRefs: ['ch8-m01-03', 'ch8-m03-02'],
    isHighYield: false,
  },

  // =====================================================================
  // MODULE 4: IONIC EQUILIBRIUM, WATER KW & ACID-BASE THEORIES (5 Cards)
  // =====================================================================
  {
    id: 'ch8-m04-01',
    chapterId: 8,
    moduleId: 4,
    category: 'Water Autoionization',
    title: 'Ionic Product of Water Kw(T), pH Scale & Neutrality Criterion',
    latex: String.raw`K_w(T) = [\mathrm{H_3O^+}][\mathrm{OH^-}] \qquad \mathrm{pH} = -\log_{10}[\mathrm{H^+}] \qquad \mathrm{pH} + \mathrm{pOH} = \mathrm{p}K_w(T) \qquad \text{Neutral: }[\mathrm{H^+}] = [\mathrm{OH^-}] \implies \mathrm{pH} = \tfrac{1}{2}\mathrm{p}K_w`,
    description:
      'Water autoionizes endothermically ($2\\mathrm{H_2O} \\rightleftharpoons \\mathrm{H_3O^+} + \\mathrm{OH^-}$, $\\Delta H = +57.1\\text{ kJ/mol}$), so heating strictly INCREASES $K_w(T)$ and lowers neutral pH. At $25^\\circ\\text{C}$, $K_w = 1.0\\times 10^{-14}$ ($\\mathrm{p}K_w = 14$, neutral $\\mathrm{pH}=7.00$); at $100^\\circ\\text{C}$, $K_w \\approx 5.13\\times 10^{-13}$ (neutral $\\mathrm{pH}=6.15$!).',
    variables: [
      { symbol: String.raw`K_w(25^\circ\mathrm{C}) = 10^{-14}`, meaning: 'Baseline $298\\text{ K}$ autoionization product ($\\mathrm{pH} + \\mathrm{pOH} = 14.00$)', unit: '$\\mathrm{M^2}$' },
      { symbol: String.raw`\text{Neutral }(T)`, meaning: 'Defined by $[\\mathrm{H^+}] = [\\mathrm{OH^-}] = \\sqrt{K_w}$, NEVER by $\\mathrm{pH} = 7$ at arbitrary $T$!', unit: 'Criterion' },
    ],
    validity: [
      'At $37^\\circ\\text{C}$ (human blood $T$): $K_w \\approx 2.4\\times 10^{-14} \\implies$ neutral water sits at $\\mathrm{pH} \\approx 6.81$!',
      'At $90^\\circ\\text{C}$ ($K_w = 10^{-12}$ benchmark in NCERT/JEE problems): a solution with $\\mathrm{pH} = 6.5$ is BASIC because neutral $\\mathrm{pH} = 6.0$ ($[\\mathrm{OH^-}] = 10^{-5.5} > [\\mathrm{H^+}]$)!',
    ],
    examApplication:
      'Favorite NCERT + JEE temperature-trap: classifying a solution at $60^\\circ\\text{C}$ or $90^\\circ\\text{C}$ ($\\mathrm{pH}=6.5$) as acidic, neutral, or basic!',
    iiserTips:
      'Check neutrality in 2 seconds at ANY temperature: compare $\\mathrm{pH}$ against $\\frac{1}{2}\\mathrm{p}K_w(T)$, NOT $7$! If $\\mathrm{pH} > \\frac{1}{2}\\mathrm{p}K_w$, the water is BASIC!',
    commonTrap:
      'Calling pure boiling water ($\\mathrm{pH} = 6.15$) acidic, OR using $\\mathrm{pH} + \\mathrm{pOH} = 14$ when $T \\neq 25^\\circ\\text{C}$!',
    crossRefs: ['ch8-m03-02', 'ch8-m04-04'],
    isHighYield: true,
  },
  {
    id: 'ch8-m04-02',
    chapterId: 8,
    moduleId: 4,
    category: 'Acid-Base Theories',
    title: 'Arrhenius, Brønsted–Lowry Conjugate Pairs & Levelling Effect',
    latex: String.raw`\mathrm{HA} + \mathrm{B} \rightleftharpoons \mathrm{A^-} + \mathrm{BH^+} \qquad\Big|\quad K_a(\mathrm{HA})\cdot K_b(\mathrm{A^-}) = K_w \qquad\Big|\quad \mathrm{p}K_a + \mathrm{p}K_b = \mathrm{p}K_w`,
    description:
      'Brønsted–Lowry defines an acid as a proton donor and base as a proton acceptor. Every conjugate acid–base pair differs strictly by ONE $\\mathrm{H^+}$ ($\\mathrm{HA} \\leftrightarrow \\mathrm{A^-}$). Stronger acid means weaker conjugate base ($K_a K_b = K_w$). In water, all acids stronger than $\\mathrm{H_3O^+}$ appear equally strong (levelling effect).',
    variables: [
      { symbol: String.raw`\text{Conjugate Diff}`, meaning: 'Exactly ONE $\\mathrm{H^+}$ difference in formula and $+1$ charge ($\\mathrm{H_2PO_4^-} \\leftrightarrow \\mathrm{HPO_4^{2-}}$)', unit: '$\\pm\\mathrm{H^+}$' },
      { symbol: String.raw`\text{Amphiprotic}`, meaning: 'Can donate OR accept $\\mathrm{H^+}$: $\\mathrm{H_2O, HCO_3^-, HSO_4^-, NH_3, HS^-}$', unit: 'Dual role' },
    ],
    validity: [
      'A conjugate pair NEVER skips 2 protons: $(\\mathrm{H_2CO_3},\\;\\mathrm{CO_3^{2-}})$ and $(\\mathrm{H_2SO_4},\\;\\mathrm{SO_4^{2-}})$ are NOT conjugate pairs!',
      'To distinguish relative strength of $\\mathrm{HClO_4 > HI > HBr > HCl > HNO_3}$, switch to a less basic solvent like glacial $\\mathrm{CH_3COOH}$!',
    ],
    examApplication:
      'Identifies conjugate acids/bases cleanly (including tricky organics like $\\mathrm{NH_4^+ / NH_2^-}$ or $\\mathrm{H_2PO_2^-}$) and computes $K_b$ of $\\mathrm{CH_3COO^-}$ or $\\mathrm{CN^-}$.',
    iiserTips:
      'Quick mental check on any question asking the conjugate acid/base of species $X$: Conjugate Acid $= X + \\mathrm{H^+}$; Conjugate Base $= X - \\mathrm{H^+}$! Note $\\mathrm{H_2PO_2^-}$ has ZERO acidic P–H protons left so it has NO conjugate base in water!',
    commonTrap:
      'Pairing $\\mathrm{H_2SO_4}$ directly with $\\mathrm{SO_4^{2-}}$, OR assuming $\\mathrm{H_3PO_2}$ is triprotic ($\\mathrm{H_3PO_2}$ has $2\\,\\mathrm{P-H}$ bonds $\\implies$ strictly monoprotic)!',
    crossRefs: ['ch8-m04-03', 'ch8-m05-04'],
    isHighYield: true,
  },
  {
    id: 'ch8-m04-03',
    chapterId: 8,
    moduleId: 4,
    category: 'Lewis & Structural Trends',
    title: 'Lewis Acid–Base Theory & Structural Acid Strength Trends',
    latex: String.raw`\text{Lewis Acid (}e^-\text{ acceptor)} + \text{Lewis Base (}e^-\text{ donor)} \to \text{Adduct} \quad\Big|\quad \mathrm{BF_3 < BCl_3 < BBr_3 < BI_3} \quad|\quad \mathrm{HF \ll HCl < HBr < HI}`,
    description:
      'Gilbert Lewis generalized acids as electron-pair acceptors (incomplete octet $\\mathrm{BF_3, AlCl_3}$, empty $d$-orbital $\\mathrm{SiF_4, Fe^{3+}}$, or multiple-bond electrophiles $\\mathrm{CO_2, SO_3}$) and bases as electron-pair donors ($\\mathrm{NH_3, H_2O, F^-, CO}$). Notice every Brønsted base is a Lewis base, while Lewis acids need not possess ionisable $\\mathrm{H^+}$.',
    variables: [
      { symbol: String.raw`\mathrm{BF_3 < BCl_3 < BBr_3}`, meaning: 'Strong $2p\\pi\\text{--}2p\\pi$ $\\mathrm{F \\to B}$ backbonding fills $\\mathrm{BF_3}$’s $2p$ orbital best, making it the WEAKEST Lewis acid!', unit: 'Order' },
      { symbol: String.raw`\mathrm{HF \ll HCl < HBr < HI}`, meaning: 'Descending Group 17 lowers $H\\text{--}X$ bond dissociation energy $\\implies$ stronger aqueous acid ($\mathrm{p}K_a$: $3.2, -7, -9, -10$)', unit: 'Order' },
    ],
    validity: [
      'Same-period hydrides grow acidic left-to-right via electronegativity: $\\mathrm{CH_4 < NH_3 < H_2O < HF}$',
      'Halogen oxoacids rise sharply with central oxidation state / terminal oxygens: $\\mathrm{HOCl < HClO_2 < HClO_3 < HClO_4}$!',
    ],
    examApplication:
      'Guaranteed IISER/JEE conceptual ranking on boron trihalides, Group 16/17 hydrides, and oxoacids ($\\mathrm{H_3PO_2 > H_3PO_3 > H_3PO_4}$ wait—check $\\mathrm{p}K_{a1}$ carefully: $1.2, 1.5, 2.1$!).',
    iiserTips:
      'Notice BOTH paradoxical trends NCERT/JEE love: (1) $\\mathrm{BF_3}$ is the WEAKEST Lewis acid among $\\mathrm{BX_3}$; (2) $\\mathrm{H_3PO_2}$ ($\\mathrm{p}K_a \\approx 1.2$) is slightly STRONGER at its first dissociation than $\\mathrm{H_3PO_4}$ ($\\mathrm{p}K_a \\approx 2.1$) because fewer $\\mathrm{OH}$ lone-pair donors compete!',
    commonTrap:
      'Ranking Lewis acidity as $\\mathrm{BF_3 > BCl_3 > BBr_3}$ from fluorine’s electronegativity—$2p\\text{--}2p$ back-donation completely reverses the order!',
    crossRefs: ['ch8-m04-02', 'ch8-m05-03'],
    isHighYield: true,
  },
  {
    id: 'ch8-m04-04',
    chapterId: 8,
    moduleId: 4,
    category: 'Ultra-Dilute pH',
    title: 'Exact Strong Acid/Base Charge Balance Including Water Kw',
    latex: String.raw`[\mathrm{H^+}] = C + \frac{K_w}{[\mathrm{H^+}]} \;\implies\; [\mathrm{H^+}]^2 - C\,[\mathrm{H^+}] - K_w = 0 \;\implies\; [\mathrm{H^+}] = \frac{C + \sqrt{C^2 + 4K_w}}{2}`,
    description:
      'When a strong monoprotic acid ($\\mathrm{HCl, HNO_3}$) or base ($\\mathrm{NaOH}$) is diluted to $C \\le 10^{-6}\\text{ M}$, water’s self-ionization ($10^{-7}\\text{ M}$) can no longer be neglected. Electroneutrality ($[\\mathrm{H^+}] = [\\mathrm{Cl^-}] + [\\mathrm{OH^-}]$) couples acid concentration $C$ directly with $K_w = 10^{-14}$.',
    variables: [
      { symbol: String.raw`10^{-8}\text{ M HCl}`, meaning: '$[\\mathrm{H^+}] = \\frac{10^{-8}+\\sqrt{10^{-16}+4\\times 10^{-14}}}{2} \\approx 1.05\\times 10^{-7}\\text{ M} \\implies \\mathrm{pH} = 6.98$ (STRICTLY $< 7$!)', unit: 'Benchmark' },
      { symbol: String.raw`10^{-8}\text{ M NaOH}`, meaning: '$[\\mathrm{OH^-}] = 1.05\\times 10^{-7}\\text{ M} \\implies \\mathrm{pOH} = 6.98 \\implies \\mathrm{pH} = 7.02$ (STRICTLY $> 7$!)', unit: 'Benchmark' },
    ],
    validity: [
      'Safe shortcut rule: if $C \\ge 10^{-6}\\text{ M}$, simple $\\mathrm{pH} = -\\log_{10} C$ stays accurate within $0.005$ unit; whenever $C \\le 10^{-6}\\text{ M}$, solve the quadratic!',
      'At extreme dilution ($10^{-10}\\text{ M HCl}$), water wins completely and $\\mathrm{pH} \\to 7.00$ asymptotically from below!',
    ],
    examApplication:
      'Classic IIT/IISER calculation on $10^{-8}\\text{ M HCl}$, $10^{-7}\\text{ M HCl}$ ($\\mathrm{pH} = 6.79$!), or $10^{-8}\\text{ M KOH}$.',
    iiserTips:
      'Memorise the 3 landmark pHs at $25^\\circ\\text{C}$: $10^{-6}\\text{ M HCl} = 6.00$; $10^{-7}\\text{ M HCl} = 6.79$ (NOT $6.70$ or $7.00$!); $10^{-8}\\text{ M HCl} = 6.98$! An acid in pure water at $25^\\circ\\text{C}$ NEVER crosses above $7.00$!',
    commonTrap:
      'Simply adding $C + 10^{-7}$ linearly ($10^{-7} + 10^{-8} = 1.1\\times 10^{-7} \\implies 6.96$)—Le Chatelier suppresses water autoionization below $10^{-7}$ ($[\\mathrm{OH^-}] = 0.95\\times 10^{-7}$), giving $6.98$, NOT $6.96$!',
    crossRefs: ['ch8-m04-01', 'ch8-m04-05'],
    isHighYield: true,
  },
  {
    id: 'ch8-m04-05',
    chapterId: 8,
    moduleId: 4,
    category: 'Strong Mixing pH',
    title: 'Strong Acid / Strong Base Mixtures & Sequential Dilution pH',
    latex: String.raw`[\mathrm{H^+}]_{\text{mix}} = \frac{\sum N_i V_i\;\text{(acid)} - \sum N_j V_j\;\text{(base)}}{\sum V_{\text{total}}} \quad\Big|\quad \text{Equal-Vol }\mathrm{pH}_1,\,\mathrm{pH}_2\;(\text{acids})\!: [\mathrm{H^+}] = \frac{10^{-\mathrm{pH}_1} + 10^{-\mathrm{pH}_2}}{2}`,
    description:
      'Mixing multiple strong acids and strong bases cancels $\\mathrm{H^+}$ and $\\mathrm{OH^-}$ gram-equivalents ($N\\times V$) first; divide remaining excess normality by TOTAL mixed volume $\\sum V$. For mixing equal volumes of two strong acids ($\\mathrm{pH}=2$ and $\\mathrm{pH}=4$), average molarities linearly before taking $-\\log_{10}$ (result sits close to $\\mathrm{pH} = 2.30$, NEVER $3.0$!).',
    variables: [
      { symbol: String.raw`N_i = n_{\text{factor}} \cdot M_i`, meaning: 'Normality ($1\\text{ M }\mathrm{H_2SO_4}$ gives $2\\text{ N}$ for strong neutralization calculations)', unit: '$\\mathrm{eq\\,L^{-1}}$' },
      { symbol: String.raw`\text{Equal-Vol Rule}`, meaning: 'When mixing equal volumes of strong acids differing by $\\Delta\\mathrm{pH} \\ge 2$, $\\mathrm{pH}_{\\text{mix}} \\approx \\mathrm{pH}_{\\text{lower}} + 0.301$', unit: 'Quick rule' },
    ],
    validity: [
      'Equal-volume dilution trick: $10\\times$ dilution shifts strong acid $\\mathrm{pH}$ UP by $+1$ (so long as $\\mathrm{pH} < 6$), and strong base DOWN by $-1$!',
      'When equal volumes of two acids with $\\mathrm{pH}=3$ and $\\mathrm{pH}=5$ mix, dominant $10^{-3}$ simply halves to $0.5\\times 10^{-3} \\implies \\mathrm{pH} = 3 + \\log_{10} 2 = 3.30$!',
    ],
    examApplication:
      'Fast MCQ solver for mixed beaker normatives ($\\mathrm{H_2SO_4 + HCl + NaOH + Ba(OH)_2}$) and equal-volume pH shortcuts.',
    iiserTips:
      'If equal volumes of $\\mathrm{pH}=2$ ($\\mathrm{HCl}$) and $\\mathrm{pH}=12$ ($\\mathrm{NaOH}$) mix, BOTH are $10^{-2}\\text{ M}$ so they neutralize identically to $\\mathrm{pH}=7.00$; if $\\mathrm{pH}=2$ ($10^{-2}\\text{ M}$) mixes with $\\mathrm{pH}=11$ ($10^{-3}\\text{ M }\\mathrm{OH^-}$), residual $[\\mathrm{H^+}] = (10^{-2}-10^{-3})/2 = 4.5\\times 10^{-3}\\text{ M}$!',
    commonTrap:
      'Averaging pH values directly ($(\\mathrm{pH}_1 + \\mathrm{pH}_2)/2$) when mixing two solutions—pH is logarithmic, ONLY concentrations/moles average linearly!',
    crossRefs: ['ch8-m04-04', 'ch8-m06-02'],
    isHighYield: true,
  },

  // =====================================================================
  // MODULE 5: IONIZATION OF WEAK ACIDS & SALT HYDROLYSIS (6 Cards)
  // =====================================================================
  {
    id: 'ch8-m05-01',
    chapterId: 8,
    moduleId: 5,
    category: 'Weak Ionization',
    title: "Ostwald's Dilution Law & 5% Quadratic Validity Check",
    latex: String.raw`K_a = \frac{C\,\alpha^2}{1 - \alpha} \quad\Big|\quad \alpha \le 0.05\;\left(C \ge 400\,K_a\right) \implies \alpha \approx \sqrt{\frac{K_a}{C}},\;\;[\mathrm{H^+}] = \sqrt{K_a\,C} \quad\Big|\quad \text{Exact: }[\mathrm{H^+}] = \frac{-K_a + \sqrt{K_a^2 + 4K_a C}}{2}`,
    description:
      'Weak monoprotic acids ($\\mathrm{HA}$) and bases ($\\mathrm{BOH}$) ionise partially according to Ostwald’s law $K_a = C\\alpha^2/(1-\\alpha)$. Diluting lowers concentration $C$, driving degree of ionization $\\alpha$ UP while total $[\\mathrm{H^+}]$ falls. Neglecting $(1-\\alpha)\\approx 1$ is strictly valid ONLY when $\\alpha \\le 5\\%$.',
    variables: [
      { symbol: String.raw`\alpha`, meaning: 'Fraction ionised ($\\alpha = [\\mathrm{A^-}]/C$; identical $\\sqrt{K_b/C}$ for weak base $\\mathrm{NH_3}$)', unit: 'Dimensionless' },
      { symbol: String.raw`\mathrm{pH}\text{ (weak)}`, meaning: '$\\frac{1}{2}(\\mathrm{p}K_a - \\log_{10} C)$ when $\\alpha \\le 5\\%$ and $[\\mathrm{H^+}] \\gg 10^{-7}$', unit: 'pH units' },
    ],
    validity: [
      'Check $0.01\\text{ M }\\mathrm{CH_3COOH}$ ($K_a = 1.8\\times 10^{-5}$): $\\sqrt{K_a/C} = \\sqrt{1.8\\times 10^{-3}} = 4.24\\% < 5\\% \\implies$ safe!',
      'Check $0.01\\text{ M }\\mathrm{ClCH_2COOH}$ ($K_a = 1.4\\times 10^{-3}$): $\\sqrt{K_a/C} = 37\\% \\gg 5\\% \\implies$ MUST solve quadratic ($[\\mathrm{H^+}] = 3.1\\times 10^{-3}\\text{ M}$, NOT $3.7\\times 10^{-3}$)!',
    ],
    examApplication:
      'High-frequency NCERT/IISER trap testing when $\\sqrt{K_a C}$ breaks down ($C < 400 K_a$) and comparing $100\\times$ dilution shift ($\\mathrm{pH}$ rises ONLY $+1$ unit for weak acid vs $+2$ for strong acid!).',
    iiserTips:
      'Compare dilution factor $100\\times$: for strong acid $\\mathrm{HCl}$, $\\Delta\\mathrm{pH} = +2.00$; for weak acid $\\mathrm{HA}$ ($\\alpha \\ll 1$), $[\\mathrm{H^+}] = \\sqrt{K_a C}$ drops only $10\\times$ so $\\Delta\\mathrm{pH} = +1.00$ while $\\alpha$ jumps $10\\times$!',
    commonTrap:
      'Blithely applying $\\alpha = \\sqrt{K_a/C}$ to moderately strong weak acids ($\\mathrm{HCOOH}, \\mathrm{HF}, \\mathrm{HSO_4^-}$) giving impossible $\\alpha > 1$ or $20\\%$ pH errors!',
    crossRefs: ['ch8-m05-02', 'ch8-m04-04'],
    isHighYield: true,
  },
  {
    id: 'ch8-m05-02',
    chapterId: 8,
    moduleId: 5,
    category: 'Weak Mixtures',
    title: 'Mixture of Two Weak Acids & Common-Ion Weak Suppression',
    latex: String.raw`\text{2 Weak Acids: }[\mathrm{H^+}] = \sqrt{K_{a1}C_1 + K_{a2}C_2} \qquad\Big|\quad \text{HA }(C_1) + \text{Strong Acid }(C_{\text{strong}})\!: [\mathrm{A^-}] \approx \frac{K_a C_1}{C_{\text{strong}}}`,
    description:
      'When two weak acids ($\\mathrm{HA_1}$ and $\\mathrm{HA_2}$) share one flask, shared $[\\mathrm{H^+}]$ suppresses BOTH ionizations simultaneously, giving total $[\\mathrm{H^+}] = \\sqrt{K_{a1}C_1 + K_{a2}C_2}$. When a weak acid coexists with strong acid $C_{\\text{strong}}$, common $\\mathrm{H^+}$ pushes weak dissociation back sharply ($\\alpha_{\\text{new}} = K_a/C_{\\text{strong}}$).',
    variables: [
      { symbol: String.raw`\alpha_{\text{1}} = \frac{K_{a1}}{[\mathrm{H^+}]_{\text{tot}}}`, meaning: 'Suppressed ionization degree of weak acid 1 inside a coupled acid mixture', unit: 'Fraction' },
      { symbol: String.raw`0.1\,\mathrm{M\;H_2SO_4}`, meaning: 'Step 1 releases $0.1\\text{ M }\mathrm{H^+}$, suppressing Step 2 ($\mathrm{HSO_4^-}$, $K_{a2}=1.2\\times 10^{-2}$) to yield $[\\mathrm{H^+}]_{\\text{tot}} \\approx 0.11\\text{ M}$ (NOT $0.20\\text{ M}$!)', unit: 'Benchmark' },
    ],
    validity: [
      'Notice the ultra-dilute limit ($K_a C_1 \\sim K_w$ like $10^{-6}\\text{ M }\\mathrm{CH_3COOH}$): solve exact $[\\mathrm{H^+}] = \\sqrt{K_a C_1 + K_w}$ (replacing acid 2 by water $K_w$!)',
      'Exact Step-2 quadratic for $C\\text{ M }\\mathrm{H_2SO_4}$: $K_{a2} = \\frac{(C + x)x}{C - x}$ where $x = [\\mathrm{SO_4^{2-}}]$',
    ],
    examApplication:
      'Frequently tests why $\\mathrm{H_2S}$ precipitation of Group II/IV sulfides depends on $\\mathrm{HCl}$ ($[\\mathrm{S^{2-}}]$ suppression) and solves exact $[\\mathrm{H^+}]$ of $0.1\\text{ M }\\mathrm{H_2SO_4}$.',
    iiserTips:
      'Check how cleanly $\\mathrm{HCl + CH_3COOH}$ suppresses acetate: in $0.1\\text{ M }\\mathrm{CH_3COOH} + 0.1\\text{ M HCl}$, acetate drops from $1.34\\times 10^{-3}\\text{ M}$ all the way down to $\\frac{1.8\\times 10^{-5}(0.1)}{0.1} = 1.8\\times 10^{-5}\\text{ M}$ ($= K_a$ directly)!',
    commonTrap:
      'Computing pH of $\\mathrm{HA_1 + HA_2}$ by calculating $[\\mathrm{H^+}]_1 + [\\mathrm{H^+}]_2$ separately and adding them ($\\sqrt{K_1C_1} + \\sqrt{K_2C_2}$ is ALWAYS wrong — sum INSIDE the square root)!',
    crossRefs: ['ch8-m05-01', 'ch8-m05-03'],
    isHighYield: true,
  },
  {
    id: 'ch8-m05-03',
    chapterId: 8,
    moduleId: 5,
    category: 'Polyprotic Acids',
    title: 'Polyprotic Acids (H2A, H3PO4): Stepwise Constants & [A²⁻] = Ka2 Rule',
    latex: String.raw`K_{a1} \gg K_{a2} \gg K_{a3} \quad\Big|\quad \text{Pure }\mathrm{H_2A}: [\mathrm{H^+}] \approx [\mathrm{HA^-}] \approx \sqrt{K_{a1}C},\;\; [\mathrm{A^{2-}}] \approx K_{a2} \quad\Big|\quad K_{a1}K_{a2} = \frac{[\mathrm{H^+}]^2[\mathrm{A^{2-}}]}{[\mathrm{H_2A}]}`,
    description:
      'Removing a second proton from an already negative anion ($\\mathrm{HA^-} \\to \\mathrm{A^{2-}} + \\mathrm{H^+}$) faces stronger electrostatic attraction, guaranteeing $K_{a1} \\gg K_{a2}$ by $10^4$–$10^5$. Consequently, pH of pure polyprotic $\\mathrm{H_2S, H_2CO_3, H_3PO_4}$ depends essentially on Step 1 alone, while the dianion concentration $[\\mathrm{A^{2-}}]$ equals $K_{a2}$ independently of concentration $C$!',
    variables: [
      { symbol: String.raw`[\mathrm{S^{2-}}]\text{ in sat. }\mathrm{H_2S}`, meaning: 'Pure sat. $\\mathrm{H_2S}$ ($0.1\\text{ M}$): $[\\mathrm{S^{2-}}] \\approx K_{a2} \\sim 10^{-19}\\text{ M}$ (or suppressed as $\\frac{K_{a1}K_{a2}(0.1)}{[\\mathrm{H^+}]^2}$ with added $\\mathrm{HCl}$!)', unit: '$\\mathrm{M}$' },
      { symbol: String.raw`\text{Group II vs IV}`, meaning: 'Acidic $\\mathrm{HCl}$ keeps $[\\mathrm{S^{2-}}]$ low enough to precipitate ONLY Group II sulfides ($\mathrm{CuS, PbS}$); $\\mathrm{NH_4OH}$ raises $[\\mathrm{S^{2-}}]$ for Group IV ($\mathrm{ZnS, NiS}$)!', unit: 'Salt analysis' },
    ],
    validity: [
      'Overall diprotic product: $K_{\\text{overall}} = K_{a1}K_{a2}$ relates $[\\mathrm{H^+}], [\\mathrm{S^{2-}}], [\\mathrm{H_2S}]$ in BOTH pure $\\mathrm{H_2S}$ AND external-pH buffered solutions!',
      'Be cautious on $\\mathrm{pH}$ vs $K_{a2}$: $[\\mathrm{A^{2-}}] \\approx K_{a2}$ holds ONLY for a pure aqueous $\\mathrm{H_2A}$ solution with no foreign acid/base added!',
    ],
    examApplication:
      'Bridges Ionic Equilibrium directly to Qualitative Salt Analysis ($\\mathrm{H_2S}$ sulfide control) and carbonic acid oceans ($\\mathrm{CO_2/HCO_3^-/CO_3^{2-}}$).',
    iiserTips:
      'If external buffer or $\\mathrm{HCl}$ fixes $[\\mathrm{H^+}]$ inside $0.1\\text{ M }\\mathrm{H_2S}$, NEVER say $[\\mathrm{S^{2-}}] = K_{a2}$! Immediately plug $[\\mathrm{H^+}]$ into $K_{a1}K_{a2} = \\frac{[\\mathrm{H^+}]^2[\\mathrm{S^{2-}}]}{0.1}$!',
    commonTrap:
      'Using $[\\mathrm{S^{2-}}] = K_{a2}$ when $\\mathrm{HCl}$ or buffer is present, OR forgetting $1/1000$–$1/10000$ ratio between $K_{a1}$ and $K_{a2}$!',
    crossRefs: ['ch8-m05-02', 'ch8-m07-05'],
    isHighYield: true,
  },
  {
    id: 'ch8-m05-04',
    chapterId: 8,
    moduleId: 5,
    category: 'Salt Hydrolysis',
    title: 'WASB (Basic) & SAWB (Acidic) Salt Hydrolysis Formulas',
    latex: String.raw`\text{WASB (}\mathrm{CH_3COONa}\text{): }K_h = \frac{K_w}{K_a},\; \mathrm{pH} = \frac{\mathrm{p}K_w + \mathrm{p}K_a + \log C}{2}\;(>7) \quad\Big|\quad \text{SAWB (}\mathrm{NH_4Cl}\text{): }K_h = \frac{K_w}{K_b},\; \mathrm{pH} = \frac{\mathrm{p}K_w - \mathrm{p}K_b - \log C}{2}\;(<7)`,
    description:
      'Ions descending from strong electrolytes ($\\mathrm{Na^+, K^+, Ca^{2+}, Cl^-, NO_3^-, ClO_4^-}$) do not hydrolyse ($\\mathrm{SASB} = \\mathrm{pH\\,7}$). Weak-acid anions hydrolyse water producing $\\mathrm{OH^-}$ ($\\mathrm{WASB}$, basic $\\mathrm{pH} > 7$); weak-base cations hydrolyse producing $\\mathrm{H_3O^+}$ ($\\mathrm{SAWB}$, acidic $\\mathrm{pH} < 7$).',
    variables: [
      { symbol: String.raw`h = \sqrt{\frac{K_h}{C}}`, meaning: 'Degree of hydrolysis ($h \\ll 1$, rises upon dilution just like Ostwald $\\alpha$)', unit: 'Fraction' },
      { symbol: String.raw`\mathrm{WASB}: [\mathrm{OH^-}] = \sqrt{K_h C}`, meaning: '$[\\mathrm{OH^-}] = \\sqrt{K_w C / K_a}$; symmetrically $[\\mathrm{H^+}] = \\sqrt{K_w C / K_b}$ for $\\mathrm{SAWB}$', unit: '$\\mathrm{M}$' },
    ],
    validity: [
      'Check $h \\le 5\\%$! If $K_h$ is unusually large (e.g. very weak acid $\\mathrm{HCN}$, $K_a = 6.2\\times 10^{-10}$, dilute $C$), solve exact $K_h = C h^2 / (1 - h)$!',
      'At equivalence of a Weak Acid + Strong Base titration, you obtain a PURE $\\mathrm{WASB}$ solution of salt concentration $C_{\\text{salt}} = \\frac{n_{\\text{salt}}}{V_1 + V_2}$!',
    ],
    examApplication:
      'Core quantitative calculation at equivalence points of titrations ($\\mathrm{CH_3COOH + NaOH}$, $\\mathrm{NH_3 + HCl}$) and salt pH ranking.',
    iiserTips:
      'Quick sign verifier so you NEVER mix up $+$ vs $-$ inside $\\mathrm{pH}$ hydrolysis formulas: a WASB salt ($\\mathrm{NaOAc}$) MUST stay above $7$, and higher $C$ makes it MORE basic ($+\\log C$)! A SAWB salt ($\\mathrm{NH_4Cl}$) stays below $7$, and higher $C$ makes it MORE acidic ($-\\log C$)!',
    commonTrap:
      'Using initial acid concentration $C_a$ instead of diluted salt concentration $\\frac{C_a V_a}{V_a + V_b}$ at a titration equivalence point!',
    crossRefs: ['ch8-m05-05', 'ch8-m06-05'],
    isHighYield: true,
  },
  {
    id: 'ch8-m05-05',
    chapterId: 8,
    moduleId: 5,
    category: 'Salt Hydrolysis',
    title: 'WAWB Salt Hydrolysis (Concentration-Independent pH)',
    latex: String.raw`K_h = \frac{K_w}{K_a K_b} \qquad h = \frac{\sqrt{K_h}}{1 + \sqrt{K_h}} \approx \sqrt{K_h} \qquad \mathrm{pH}_{\text{WAWB}} = \frac{\mathrm{p}K_w + \mathrm{p}K_a - \mathrm{p}K_b}{2}\quad\text{(independent of }C\text{!)}`,
    description:
      'When both cation and anion come from weak electrolytes ($\\mathrm{CH_3COONH_4, NH_4CN, HCOONH_4}$), simultaneous proton transfer $M^+ + A^- + \\mathrm{H_2O} \\rightleftharpoons MOH + HA$ cancels concentration $C$ identically! Hence BOTH hydrolysis fraction $h$ and solution $\\mathrm{pH}$ are independent of dilution (so long as $C$ isn’t ultra-dilute $< 10^{-5}\\text{ M}$).',
    variables: [
      { symbol: String.raw`\mathrm{CH_3COONH_4}`, meaning: 'Since $K_a(\\mathrm{CH_3COOH}) = 1.8\\times 10^{-5} \\approx K_b(\\mathrm{NH_3})$, $\\mathrm{pH} = 7.00$ across all moderate $C$!', unit: 'Exact neutral' },
      { symbol: String.raw`\mathrm{NH_4CN}`, meaning: '$\\mathrm{p}K_a(\\mathrm{HCN})=9.21,\\;\\mathrm{p}K_b(\\mathrm{NH_3})=4.74 \\implies \\mathrm{pH} = \\frac{14+9.21-4.74}{2} = 9.24$ (basic!)', unit: 'Basic WAWB' },
    ],
    validity: [
      'Notice the sign rule effortlessly: if $K_a > K_b$ ($\\mathrm{p}K_a < \\mathrm{p}K_b$, e.g. $\\mathrm{HCOONH_4}$), $\\mathrm{pH} < 7$ (acidic); if $K_a < K_b$ ($\\mathrm{p}K_a > \\mathrm{p}K_b$, e.g. $\\mathrm{NH_4CN}$), $\\mathrm{pH} > 7$ (basic)!',
      'Unlike WASB and SAWB, exact hydrolysis fraction formula $h = \\sqrt{K_h}/(1+\\sqrt{K_h})$ does not need $h \\ll 1$ assumption when $K_h$ is small/moderate!',
    ],
    examApplication:
      'Top NCERT/JEE trap comparing how $\\mathrm{pH}$ changes upon $10\\times$ dilution across $\\mathrm{CH_3COONa}$, $\\mathrm{NH_4Cl}$, and $\\mathrm{CH_3COONH_4}$ ($\\Delta\\mathrm{pH} = 0$!).',
    iiserTips:
      'Always use exact $\\frac{\\sqrt{K_h}}{1+\\sqrt{K_h}}$ for $\\mathrm{NH_4CN}$ if asked $h$! Here $K_h = 10^{-14}/(6.2\\times 10^{-10}\\cdot 1.8\\times 10^{-5}) \\approx 0.90 \\implies \\sqrt{K_h} \\approx 0.95 \\implies h \\approx \\frac{0.95}{1.95} \\approx 49\\%$ (NOT $95\\%$)!',
    commonTrap:
      'Saying $\\mathrm{pH}$ of aqueous $\\mathrm{CH_3COONH_4}$ or $\\mathrm{NH_4F}$ shifts upon adding water, OR plugging $h = \\sqrt{K_h}$ for $\\mathrm{NH_4CN}$ ($h=95\\%$ error)!',
    crossRefs: ['ch8-m05-04', 'ch8-m05-06'],
    isHighYield: true,
  },
  {
    id: 'ch8-m05-06',
    chapterId: 8,
    moduleId: 5,
    category: 'Amphiprotic & Aquo Salts',
    title: 'Amphiprotic Salts (HCO3−, H2PO4−) & Acidic Metal Aquo Ions',
    latex: String.raw`\mathrm{NaHA}\text{ (e.g. }\mathrm{NaHCO_3,\,NaHS,\,K_2HPO_4}\text{): }\mathrm{pH} \approx \frac{\mathrm{p}K_{a1} + \mathrm{p}K_{a2}}{2} \quad\Big|\quad [\mathrm{M(H_2O)}_6]^{3+} \rightleftharpoons [\mathrm{M(H_2O)}_5(\mathrm{OH})]^{2+} + \mathrm{H^+}\;(\text{acidic})`,
    description:
      'Amphiprotic salts ($\\mathrm{HA^-}$ from diprotic $\\mathrm{H_2A}$) simultaneously disproportionate ($2\\mathrm{HA^-} \\rightleftharpoons \\mathrm{H_2A + A^{2-}}$), locking $\\mathrm{pH}$ near the arithmetic mean $\\frac{1}{2}(\\mathrm{p}K_{a1} + \\mathrm{p}K_{a2})$ independent of moderate concentration $C$. Separately, small highly charged cations ($\\mathrm{Al^{3+}, Fe^{3+}, Cr^{3+}, Be^{2+}}$) polarize coordinated water to yield strongly acidic solutions!',
    variables: [
      { symbol: String.raw`\mathrm{NaHCO_3}\;(aq)`, meaning: '$\\mathrm{pH} = \\frac{6.37 + 10.33}{2} = 8.35$ (mildly basic blood bicarbonate salt)', unit: 'Benchmark' },
      { symbol: String.raw`\mathrm{NaH_2PO_4}\text{ vs }\mathrm{Na_2HPO_4}`, meaning: '$\\mathrm{NaH_2PO_4}$ uses $\\frac{\\mathrm{p}K_1+\\mathrm{p}K_2}{2} \\approx 4.68$ (acidic); $\\mathrm{Na_2HPO_4}$ uses $\\frac{\\mathrm{p}K_2+\\mathrm{p}K_3}{2} \\approx 9.76$ (basic)!', unit: 'Polyprotic salts' },
    ],
    validity: [
      'Exact form when $C$ isn’t much larger than $K_{a1}$ or $K_w$: $[\\mathrm{H^+}] = \\sqrt{\\frac{K_{a1}(K_{a2} C + K_w)}{K_{a1} + C}}$',
      'Watch $\\mathrm{HSO_4^-}$ ($\\mathrm{NaHSO_4}$): because $\\mathrm{H_2SO_4}$ Step 1 is strong ($K_{a1} \\to \\infty$), $\\mathrm{HSO_4^-}$ does NOT take $\\mathrm{H^+}$ back—it acts purely as a weak acid ($K_{a2} = 1.2\\times 10^{-2}$)!',
    ],
    examApplication:
      'Solves $\\mathrm{NaH_2PO_4}$ vs $\\mathrm{Na_2HPO_4}$ vs $\\mathrm{NaHCO_3}$ vs $\\mathrm{AlCl_3}$ pH ordering in biological and inorganic contexts.',
    iiserTips:
      'Check which TWO $\\mathrm{p}K_a$ values bracket an amphiprotic ion cleanly: $\\mathrm{H_2PO_4^-}$ sits between $\\mathrm{H_3PO_4}$ ($\\mathrm{p}K_1$) and $\\mathrm{HPO_4^{2-}}$ ($\\mathrm{p}K_2$), whereas $\\mathrm{HPO_4^{2-}}$ sits between $\\mathrm{p}K_2$ and $\\mathrm{p}K_3$!',
    commonTrap:
      'Treating $\\mathrm{AlCl_3(aq)}$ or $\\mathrm{FeCl_3(aq)}$ as neutral SASB salt ($\\mathrm{Cl^-}$ is neutral, yes, yet polarized $[\\mathrm{Al(H_2O)_6}]^{3+}$ has $\\mathrm{p}K_a \\approx 5.0$, giving $\\mathrm{pH}\\approx 3$!), OR applying the amphiprotic formula to $\\mathrm{NaHSO_4}$!',
    crossRefs: ['ch8-m05-03', 'ch8-m05-04'],
    isHighYield: true,
  },

  // =====================================================================
  // MODULE 6: BUFFER SOLUTIONS, CAPACITY & TITRATIONS (5 Cards)
  // =====================================================================
  {
    id: 'ch8-m06-01',
    chapterId: 8,
    moduleId: 6,
    category: 'Buffer Solutions',
    title: 'Henderson–Hasselbalch Equation & Dilution Invariance',
    latex: String.raw`\text{Acidic Buffer: }\mathrm{pH} = \mathrm{p}K_a + \log_{10}\frac{n_{\text{conj base}}}{n_{\text{weak acid}}} \qquad\Big|\quad \text{Basic Buffer: }\mathrm{pOH} = \mathrm{p}K_b + \log_{10}\frac{n_{\text{conj acid}}}{n_{\text{weak base}}}`,
    description:
      'A buffer combines comparable amounts of a weak acid + its conjugate base ($\\mathrm{CH_3COOH + CH_3COONa}$) or weak base + its conjugate acid ($\\mathrm{NH_4OH + NH_4Cl}$), resisting $\\mathrm{pH}$ changes upon small acid/base additions OR water dilution (since volume cancels inside the mole ratio $n_{\\mathrm{A^-}}/n_{\\mathrm{HA}}$!).',
    variables: [
      { symbol: String.raw`\text{Effective Range}`, meaning: '$0.1 \\le [\\mathrm{A^-}]/[\\mathrm{HA}] \\le 10 \\implies \\mathrm{pH} = \\mathrm{p}K_a \\pm 1$ around target midpoint', unit: 'pH window' },
      { symbol: String.raw`n_{\text{conj base}}`, meaning: 'Remember divalent salts! $1\\text{ mol }\\mathrm{(CH_3COO)_2Ca}$ supplies $2\\text{ mol}$ $\\mathrm{CH_3COO^-}$!', unit: 'Equiv moles' },
    ],
    validity: [
      'When $n_{\\text{conj base}} = n_{\\text{weak acid}}$ (half-equivalence point!): $\\mathrm{pH} = \\mathrm{p}K_a$ (or $\\mathrm{pOH} = \\mathrm{p}K_b$)',
      'Moderate dilution keeps buffer $\\mathrm{pH}$ invariant while REDUCING buffer capacity $\\beta$; extreme dilution drops $\\mathrm{pH}$ back toward water $7.0$',
    ],
    examApplication:
      'Universal equation for blood bicarbonate buffer ($\\mathrm{CO_2/HCO_3^-}$), phosphate biological buffers, and ammonia/acetate laboratory buffers.',
    iiserTips:
      'Convert BOTH components cleanly into millimoles of actual conjugate ions first! E.g. $50\\text{ mL } 0.1\\text{ M } \\mathrm{(NH_4)_2SO_4}$ gives $50\\times 0.1\\times 2 = 10\\text{ mmol }\\mathrm{NH_4^+}$—twice the salt molarity!',
    commonTrap:
      'Using $\\mathrm{Ca(OAc)_2}$ or $\\mathrm{(NH_4)_2SO_4}$ salt molarity directly without multiplying by $2$, OR thinking diluting an acetate buffer shifts $\\mathrm{pH}$ toward $7$ like pure weak acid!',
    crossRefs: ['ch8-m06-02', 'ch8-m06-04'],
    isHighYield: true,
  },
  {
    id: 'ch8-m06-02',
    chapterId: 8,
    moduleId: 6,
    category: 'Buffer Formation',
    title: 'In-Situ Partial Neutralization & Exhaustion Switch',
    latex: String.raw`n_{\mathrm{HA}} + n_{\mathrm{OH^-}} \to \begin{cases} n_{\mathrm{HA}} > n_{\mathrm{OH^-}}: & \text{Acidic Buffer } (\mathrm{HA}_{\text{left}} + \mathrm{A^-}_{\text{formed}}) \\ n_{\mathrm{HA}} = n_{\mathrm{OH^-}}: & \text{WASB Hydrolysis } (\mathrm{pH} > 7) \\ n_{\mathrm{OH^-}} > n_{\mathrm{HA}}: & \text{Excess Strong Base } (\text{OH}^-_{\text{left}}/V_{\text{tot}}) \end{cases}`,
    description:
      'You do NOT always need pre-made conjugate salt to create a buffer: partially neutralizing excess weak acid with less than 1 equivalent of strong base (e.g. $20\\text{ mmol HA} + 8\\text{ mmol NaOH} \\to 12\\text{ mmol HA} + 8\\text{ mmol }\\mathrm{A^-}$) creates an in-situ buffer! Always run stoichiometry BEFORE picking the pH formula.',
    variables: [
      { symbol: String.raw`\text{WA} + \text{SB (excess)}`, meaning: 'Excess $\\mathrm{OH^-}$ governs $[\\mathrm{OH^-}] = (n_{\\mathrm{OH^-}} - n_{\\mathrm{HA}})/V_{\\text{tot}}$ completely', unit: 'Excess regime' },
      { symbol: String.raw`\text{SA} + \text{WASB (excess)}`, meaning: '$\\mathrm{A^-} + \\mathrm{H^+} \\to \\mathrm{HA}$ builds a buffer whenever $n_{\\mathrm{H^+}} < n_{\\mathrm{A^-}}$!', unit: 'Reverse route' },
    ],
    validity: [
      'Equivalence ($n_{\\mathrm{HA}} = n_{\\mathrm{OH^-}}$) is NEVER a buffer—Henderson–Hasselbalch breaks down ($\\log 0$!), switching immediately to WASB/SAWB salt hydrolysis',
      'Identical rule builds basic buffers from excess $\\mathrm{NH_4OH} + \\mathrm{HCl}$ ($n_{\\mathrm{NH_3}} > n_{\\mathrm{H^+}}$)!',
    ],
    examApplication:
      'Multi-region titration curve solver across initial weak acid, half-equivalence, buffer zone, equivalence hydrolysis, and post-equivalence excess.',
    iiserTips:
      'Before choosing ANY pH formula on a mixture, write the limiting-reagent ICE table in MILLIMOLES! The two surviving species after $100\\%$ strong-electrolyte reaction instantly name the regime (Buffer vs Pure Salt vs Excess Strong).',
    commonTrap:
      'Mixing $100\\text{ mL }0.1\\text{ M }\\mathrm{CH_3COOH} + 100\\text{ mL }0.1\\text{ M NaOH}$ and calling it a buffer (they are EQUAL millimoles = $10\\text{ mmol}$, leaving pure $\\mathrm{CH_3COONa}$ salt at $\\mathrm{pH}\\approx 8.7$!).',
    crossRefs: ['ch8-m06-01', 'ch8-m05-04'],
    isHighYield: true,
  },
  {
    id: 'ch8-m06-03',
    chapterId: 8,
    moduleId: 6,
    category: 'Buffer Perturbation',
    title: 'Buffer pH Shift Upon Strong Acid or Base Spike',
    latex: String.raw`\mathrm{HA} + \mathrm{OH^-} \to \mathrm{A^-}:\; \mathrm{pH} = \mathrm{p}K_a + \log_{10}\frac{n_{\mathrm{A^-}} + \Delta n_{\mathrm{OH^-}}}{n_{\mathrm{HA}} - \Delta n_{\mathrm{OH^-}}} \qquad\Big|\quad \mathrm{A^-} + \mathrm{H^+} \to \mathrm{HA}:\; \mathrm{pH} = \mathrm{p}K_a + \log_{10}\frac{n_{\mathrm{A^-}} - \Delta n_{\mathrm{H^+}}}{n_{\mathrm{HA}} + \Delta n_{\mathrm{H^+}}}`,
    description:
      'Small strong-base additions neutralize buffer acid $\\mathrm{HA}$ into extra conjugate base $\\mathrm{A^-}$ (raising numerator, lowering denominator slightly); strong-acid additions convert $\\mathrm{A^-}$ back into $\\mathrm{HA}$. Thus strong $\\mathrm{H^+/OH^-}$ are buffered away into weak ratio changes $\\Delta\\mathrm{pH} \\sim 0.02\\text{--}0.20$.',
    variables: [
      { symbol: String.raw`\Delta n_{\mathrm{H^+}},\,\Delta n_{\mathrm{OH^-}}`, meaning: 'Moles or millimoles of strong acid/base spike added (check $< n_{\\text{buffer component}}$!)', unit: 'mmol' },
    ],
    validity: [
      'Wait if the spike EXCEEDS the available buffer component ($\\Delta n_{\\mathrm{H^+}} \\ge n_{\\mathrm{A^-}}$): the buffer collapses and residual free $[\\mathrm{H^+}] = (\\Delta n_{\\mathrm{H^+}} - n_{\\mathrm{A^-}})/V_{\\text{tot}}$!',
      'Notice total component sum stays conserved: $n_{\\mathrm{HA}} + n_{\\mathrm{A^-}} = \\text{const}$!',
    ],
    examApplication:
      'Calculates exact $\\Delta\\mathrm{pH}$ when $1\\text{ mL}$ of $1\\text{ M HCl}$ or $\\mathrm{NaOH}$ drops into $100\\text{ mL}$ buffer vs pure water (contrasting $0.09$ vs $5.00$ pH jump!).',
    iiserTips:
      'Verify signs instantly: adding strong BASE must shift $\\mathrm{pH}$ slightly UP (base numerator $+$, acid denominator $-$); adding strong ACID shifts $\\mathrm{pH}$ slightly DOWN (base numerator $-$, acid denominator $+$)!',
    commonTrap:
      'Subtracting $\\Delta n$ from only one term instead of conserving $n_{\\mathrm{HA}} + n_{\\mathrm{A^-}}$ ($\\mathrm{A^-}$ converted by $\\mathrm{H^+}$ BECOMES extra $\\mathrm{HA}$!), OR forgetting to check buffer exhaustion.',
    crossRefs: ['ch8-m06-01', 'ch8-m06-04'],
    isHighYield: true,
  },
  {
    id: 'ch8-m06-04',
    chapterId: 8,
    moduleId: 6,
    category: 'Buffer Capacity',
    title: 'Van Slyke Buffer Capacity (β) & Maximum Efficiency Condition',
    latex: String.raw`\beta = \frac{dn_{\text{strong base}}}{V\,d(\mathrm{pH})} = 2.303\left([\mathrm{H^+}] + [\mathrm{OH^-}] + \frac{C_{\text{tot}} K_a [\mathrm{H^+}]}{(K_a + [\mathrm{H^+}])^2}\right) \;\approx\; 2.303\,\frac{C_{\mathrm{HA}}\,C_{\mathrm{A^-}}}{C_{\mathrm{HA}} + C_{\mathrm{A^-}}}`,
    description:
      'Buffer capacity $\\beta$ measures moles of strong acid/base per litre needed to change solution $\\mathrm{pH}$ by $1$ unit. Differentiating with respect to $\\mathrm{pH}$ proves $\\beta$ reaches its sharp peak at $\\mathrm{pH} = \\mathrm{p}K_a$ ($C_{\\mathrm{HA}} = C_{\\mathrm{A^-}}$), where $\\beta_{\\max} = \\frac{2.303}{4}C_{\\text{tot}} = 0.576\\,C_{\\text{tot}}$.',
    variables: [
      { symbol: String.raw`C_{\text{tot}} = C_{\mathrm{HA}} + C_{\mathrm{A^-}}`, meaning: 'Total combined concentration of buffer acid and conjugate base', unit: '$\\mathrm{M}$' },
      { symbol: String.raw`\beta_{\max} = 0.576\,C_{\text{tot}}`, meaning: 'Maximum buffer resistance occurring cleanly at half-equivalence ($\\mathrm{pH} = \\mathrm{p}K_a$)', unit: '$\\mathrm{M\\,pH^{-1}}$' },
    ],
    validity: [
      'A $1.0\\text{ M}$ equimolar buffer has $10\\times$ greater capacity $\\beta$ than a $0.1\\text{ M}$ buffer at identical pH!',
      'At extreme acidic/basic pH ($< 2$ or $> 12$), water/strong-ion term $2.303([\\mathrm{H^+}] + [\\mathrm{OH^-}])$ itself acts as high-capacity pH buffer!',
    ],
    examApplication:
      'Selects optimal acid/salt ratio and total concentration to design a target-pH buffer with maximum capacity.',
    iiserTips:
      'To build the best buffer around target $\\mathrm{pH} = 5.0$, pick a weak acid whose $\\mathrm{p}K_a$ sits closest to $5.0$ ($\\mathrm{CH_3COOH}$ $\\mathrm{p}K_a=4.74$ wins over $\\mathrm{HCOOH}$ $3.75$!) AND maximize $C_{\\text{tot}}$ at $1:1$ ratio!',
    commonTrap:
      'Thinking two acetate buffers with $1:1$ ratio at $1.0\\text{ M}$ vs $0.01\\text{ M}$ resist added acid equally just because their $\\mathrm{pH}$ is identical—capacity $\\beta$ scales linearly with $C_{\\text{tot}}$!',
    crossRefs: ['ch8-m06-01', 'ch8-m06-03'],
    isHighYield: false,
  },
  {
    id: 'ch8-m06-05',
    chapterId: 8,
    moduleId: 6,
    category: 'Titrations & Indicators',
    title: 'Acid–Base Indicators & Titration Equivalence Selection Rule',
    latex: String.raw`\mathrm{pH}_{\text{colour change}} = \mathrm{p}K_{\text{In}} \pm 1 \qquad\Big|\quad \text{WA–SB }\;(\mathrm{pH}_{\text{eq}}>7) \to \text{Phenolphthalein } (8.3\text{--}10.0) \quad|\quad \text{SA–WB }\;(\mathrm{pH}_{\text{eq}}<7) \to \text{Methyl Orange } (3.1\text{--}4.4)`,
    description:
      'Acid–base indicators are weak organic dyes ($\\mathrm{HIn} \\rightleftharpoons \\mathrm{H^+} + \\mathrm{In^-}$) showing acidic colour when $[\\mathrm{In^-}]/[\\mathrm{HIn}] \\le 0.1$ and basic colour when $\\ge 10$, transitioning cleanly across $\\mathrm{p}K_{\\text{In}} \\pm 1$. Choose an indicator whose transition interval overlaps the steep vertical jump at equivalence!',
    variables: [
      { symbol: String.raw`\text{Methyl Orange}`, meaning: '$\\mathrm{p}K_{\\text{In}} \\approx 3.7$ (Red $<3.1$, Orange–Yellow $>4.4$) — matches $\\mathrm{SA + SA}$ AND $\\mathrm{SA + WB}$ ($\mathrm{NH_4OH/Na_2CO_3}$)', unit: '$3.1\\text{--}4.4$' },
      { symbol: String.raw`\text{Phenolphthalein}`, meaning: '$\\mathrm{p}K_{\\text{In}} \\approx 9.3$ (Colourless $<8.3$, Pink $>10.0$) — matches $\\mathrm{SA + SA}$ AND $\\mathrm{WA + SB}$ ($\mathrm{CH_3COOH}$)', unit: '$8.3\\text{--}10.0$' },
    ],
    validity: [
      'Strong Acid + Strong Base ($\\mathrm{HCl + NaOH}$) jumps sharply from $\\mathrm{pH}\\,3 \\to 11$, so BOTH Methyl Orange AND Phenolphthalein work accurately!',
      'Weak Acid + Weak Base ($\\mathrm{CH_3COOH + NH_4OH}$) has NO steep vertical jump around $\\mathrm{pH}\\,7$ $\\implies$ NO simple visual indicator works accurately (requires conductometric/pH-meter titration)!',
      'Polybasic carbonate double-indicator titration ($\\mathrm{Na_2CO_3 + HCl}$): Phenolphthalein marks Step 1 ($\\mathrm{CO_3^{2-} \\to HCO_3^-}$, $\\mathrm{pH}\\approx 8.35$, HALF total acid!); Methyl Orange marks full Step 2 ($\\mathrm{HCO_3^- \\to H_2CO_3}$, $\\mathrm{pH}\\approx 3.9$)!',
    ],
    examApplication:
      'High-yield titration curves, Warder’s $\\mathrm{NaOH/Na_2CO_3/NaHCO_3}$ double-indicator titration volumetric problems, and indicator failure matching.',
    iiserTips:
      'Double-indicator mnemonic for $\\mathrm{NaOH + Na_2CO_3 + NaHCO_3}$ with $\\mathrm{HCl}$: Phenolphthalein stops cleanly at $\\mathrm{HCO_3^-}$ (measuring $100\\%\\,\\mathrm{NaOH} + 50\\%\\,\\mathrm{Na_2CO_3}$), while subsequent Methyl Orange measures the remaining $50\\%\\,\\mathrm{Na_2CO_3} + 100\\%\\,\\mathrm{NaHCO_3}$!',
    commonTrap:
      'Using Methyl Orange for $\\mathrm{CH_3COOH + NaOH}$—its colour flips early inside the acidic $\\mathrm{pH\\,4}$ buffer region long before the $\\mathrm{pH\\,8.7}$ equivalence point!',
    crossRefs: ['ch8-m05-04', 'ch8-m06-02'],
    isHighYield: true,
  },

  // =====================================================================
  // MODULE 7: SOLUBILITY EQUILIBRIA OF SPARINGLY SOLUBLE SALTS (5 Cards)
  // =====================================================================
  {
    id: 'ch8-m07-01',
    chapterId: 8,
    moduleId: 7,
    category: 'Solubility Product',
    title: 'General Ksp – Molar Solubility (s) Stoichiometry Law',
    latex: String.raw`\mathrm{A}_m\mathrm{B}_n(s) \rightleftharpoons m\mathrm{A}^{n+}(aq) + n\mathrm{B}^{m-}(aq) \implies K_{sp} = (ms)^m(ns)^n = m^m\,n^n\,s^{m+n}`,
    description:
      'Solubility product $K_{sp}(T)$ equals the equilibrium product of dissolved ion molarities raised to their stoichiometric coefficients. NEVER compare $K_{sp}$ values directly across salts of different stoichiometry (like $1:1$ vs $2:1$): always solve $s = (K_{sp} / m^m n^n)^{1/(m+n)}$ first!',
    variables: [
      { symbol: String.raw`1:1\;\;(\mathrm{AgCl})`, meaning: '$K_{sp} = s^2 \\implies s = \\sqrt{K_{sp}}$ ($K_{sp}=1.8\\times 10^{-10} \\implies s = 1.34\\times 10^{-5}\\text{ M}$)', unit: '$s = K_{sp}^{1/2}$' },
      { symbol: String.raw`2:1 / 1:2\;\;(\mathrm{Ag_2CrO_4, CaF_2})`, meaning: '$K_{sp} = 4s^3 \\implies s = (K_{sp}/4)^{1/3}$ ($\\mathrm{Ag_2CrO_4}$ $1.1\\times 10^{-12} \\implies 6.5\\times 10^{-5}\\text{ M}$!)', unit: '$s = (K_{sp}/4)^{1/3}$' },
      { symbol: String.raw`1:3\text{ vs }2:3`, meaning: '$1:3$ ($\\mathrm{Al(OH)_3, Fe(OH)_3}$): $K_{sp} = 27s^4$; $2:3$ ($\\mathrm{Ca_3(PO_4)_2}$): $K_{sp} = 108s^5$', unit: '$27s^4 / 108s^5$' },
    ],
    validity: [
      'Notice the famous NCERT/IISER paradox: $K_{sp}(\\mathrm{Ag_2CrO_4}) = 1.1\\times 10^{-12} < K_{sp}(\\mathrm{AgCl}) = 1.8\\times 10^{-10}$, YET $\\mathrm{Ag_2CrO_4}$ is nearly 5× MORE soluble ($6.5\\times 10^{-5} > 1.34\\times 10^{-5}\\text{ M}$)!',
      'Watch $\\mathrm{Hg_2Cl_2}$ (calomel)! Because mercury(I) is dimeric $\\mathrm{Hg_2^{2+}} + 2\\mathrm{Cl^-}$, it is a $1:2$ salt ($K_{sp} = 4s^3$), NOT $2:2$ ($s^4$)!',
    ],
    examApplication:
      'Ranks true molar/mass solubilities across mixed-type precipitates ($\\mathrm{AgCl, Ag_2CrO_4, Hg_2Cl_2, Ca_3(PO_4)_2}$).',
    iiserTips:
      'Watch $\\mathrm{Hg_2Cl_2}$ and $\\mathrm{Cu_2Cl_2}$! Dimeric $\\mathrm{Hg_2^{2+}}$ gives 1 cation + 2 $\\mathrm{Cl^-}$ = 3 ions ($4s^3$), whereas ionic $\\mathrm{HgCl_2}$ is soluble and not $\\mathrm{Hg_2Cl_2}$!',
    commonTrap:
      'Saying $\\mathrm{AgCl}$ ($K_{sp}=10^{-10}$) is more soluble than $\\mathrm{Ag_2CrO_4}$ ($K_{sp}=10^{-12}$) without extracting $s$, OR missing the $4s^3$ factor on $\\mathrm{Hg_2Cl_2}$!',
    crossRefs: ['ch8-m07-02', 'ch8-m07-03'],
    isHighYield: true,
  },
  {
    id: 'ch8-m07-02',
    chapterId: 8,
    moduleId: 7,
    category: 'Precipitation Check',
    title: 'Ionic Product Quotient (Qsp) & Mandatory Mixing Dilution Rule',
    latex: String.raw`Q_{sp} = [\mathrm{A}^{n+}]_{\text{mix}}^m [\mathrm{B}^{m-}]_{\text{mix}}^n \quad\Big|\quad Q_{sp} > K_{sp} \implies \text{Precipitates},\quad Q_{sp} < K_{sp} \implies \text{No ppt}\quad\Big|\quad C_{\text{mix}} = C_i \frac{V_i}{V_1 + V_2}`,
    description:
      'To test whether mixing two solutions precipitates salt $\\mathrm{A}_m\\mathrm{B}_n(s)$, ALWAYS dilute EVERY ion concentration into the combined volume $V_{\\text{total}} = V_1 + V_2$ BEFORE computing $Q_{sp}$. Precipitation occurs strictly when $Q_{sp} > K_{sp}$ until equilibrium restores $Q_{sp} = K_{sp}$.',
    variables: [
      { symbol: String.raw`Q_{sp}`, meaning: 'Instantaneous ionic activity product evaluated cleanly at post-mixing molarities', unit: '$\\mathrm{M}^{m+n}$' },
      { symbol: String.raw`V_{\text{total}} = V_1 + V_2`, meaning: 'Equal-volume mixing HALVES both initial ion concentrations ($\div 2$)!', unit: '$\\mathrm{L}$ or $\\mathrm{mL}$' },
    ],
    validity: [
      'Remember $Q_{sp} = K_{sp}$ marks a saturated solution right on the precipitation edge (no excess solid drops out)',
      'If precipitation DOES occur ($Q_{sp} > K_{sp}$), run limiting-reagent stoichiometry cleanly first to leave excess ion concentration $C_{\\text{excess}}$, then solve residual minor ion as $[\\text{minor}] = K_{sp}/C_{\\text{excess}}$!',
    ],
    examApplication:
      'Equal-volume mixing check (NCERT Example: $0.002\\text{ M }\\mathrm{NaIO_3} + 0.002\\text{ M }\\mathrm{Cu(ClO_3)_2}$ -> halved to $0.001\\text{ M}$!) and residual ion calculation.',
    iiserTips:
      'NEVER forget that when $100\\text{ mL}$ of $2\\times 10^{-5}\\text{ M }\\mathrm{AgNO_3}$ meets $100\\text{ mL}$ of $2\\times 10^{-5}\\text{ M }\\mathrm{NaCl}$, initial concentrations drop by half ($10^{-5}\\text{ M}$ each $\\implies Q_{sp} = 10^{-10} < 1.8\\times 10^{-10}$), giving NO precipitate even though raw product $4\\times 10^{-10}$ exceeded $K_{sp}$!',
    commonTrap:
      'Multiplying initial unmixed concentrations directly without dividing by total mixed volume $(V_1 + V_2)$!',
    crossRefs: ['ch8-m07-01', 'ch8-m07-04'],
    isHighYield: true,
  },
  {
    id: 'ch8-m07-03',
    chapterId: 8,
    moduleId: 7,
    category: 'Common-Ion Effect',
    title: 'Common-Ion Solubility Suppression & Exact Quadratic',
    latex: String.raw`\mathrm{AB}(s)\text{ in }C\text{ M } \mathrm{NaB}: \; K_{sp} = s'(C + s') \;\approx\; s'\,C \implies s' \approx \frac{K_{sp}}{C} \qquad \left(\text{Exact: } s' = \frac{-C + \sqrt{C^2 + 4K_{sp}}}{2}\right)`,
    description:
      "Dissolving a sparingly soluble salt inside a solution already containing one of its constituent ions at concentration $C$ shifts dissolution equilibrium strongly backward by Le Chatelier's principle (common-ion effect). For $A_m B_n$ in $C\\text{ M } B^{m-}$: $K_{sp} \\approx (ms')^m (C)^n$.",
    variables: [
      { symbol: String.raw`s'`, meaning: "Suppressed molar solubility inside common-ion solution ($s' \\ll s_{\\text{pure water}}$)", unit: '$\\mathrm{M}$' },
      { symbol: String.raw`\mathrm{CaF_2}\text{ in }C\text{ M NaF}`, meaning: "$K_{sp} = s'(C + 2s')^2 \\approx s' C^2 \\implies s' \\approx K_{sp}/C^2$ (note $\\mathrm{BaCl_2}$ adds common $\\mathrm{Ca/Ba}$ differently: $C(2s')^2$!)", unit: 'Check stoichiometry!' },
    ],
    validity: [
      "Always compare $s'$ against common ion $C$: approximation $C + ns' \\approx C$ holds cleanly when $C \\gg 20\\,s'$; otherwise use exact quadratic (or $10^{-6}\\text{ M}$ water check)!",
      "Watch $1:2$ stoichiometry cleanly! Dissolving $\\mathrm{Mg(OH)_2}$ in $0.1\\text{ M NaOH}$ ($\\mathrm{pH\\,13}$): $K_{sp} = [\\mathrm{Mg^{2+}}][\\mathrm{OH^-}]^2 = s'(0.1)^2 \\implies s' = 100\\,K_{sp}$, whereas in $0.1\\text{ M }\\mathrm{MgCl_2}$: $K_{sp} = (0.1)(2s')^2 = 0.4(s')^2$!",
    ],
    examApplication:
      'Classic NCERT + JEE numerical comparing solubility of $\\mathrm{Ni(OH)_2}$ in $0.1\\text{ M NaOH}$ vs $\\mathrm{AgCl}$ in $0.1\\text{ M NaCl}$ or $\\mathrm{Ag_2CrO_4}$ in $0.1\\text{ M }\\mathrm{AgNO_3}$.',
    iiserTips:
      "NEVER write $4(s')^3$ or $(s')^2$ mechanically when a common ion is present! Write out the exact $[\\text{cation}]^m[\\text{anion}]^n = K_{sp}$ ICE brackets every single time—e.g. for $\\mathrm{Ag_2CrO_4}$ in $0.1\\text{ M }\\mathrm{AgNO_3}$: $[\\mathrm{Ag^+}]=0.1+2s'\\approx 0.1$ and $[\\mathrm{CrO_4^{2-}}]=s'$, so $K_{sp} = (0.1)^2(s') \\implies s' = 100\\,K_{sp}$ (only $1$ power of $s'$, NOT $s'^3$)!",
    commonTrap:
      "Putting $(2s')^2$ instead of $(C)^2$ in common-ion $\\mathrm{Ag_2CrO_4}$ in $\\mathrm{AgNO_3}$ or $\\mathrm{Mg(OH)_2}$ in $\\mathrm{NaOH}$ ($C$ replaces the ion contribution directly)!",
    crossRefs: ['ch8-m07-01', 'ch8-m07-04'],
    isHighYield: true,
  },
  {
    id: 'ch8-m07-04',
    chapterId: 8,
    moduleId: 7,
    category: 'Coupled Solubilities',
    title: 'Fractional Selective Precipitation & Simultaneous Salt Solubility',
    latex: String.raw`\text{Selective Ppt } (\mathrm{Cl^- + I^-}\text{ with }\mathrm{Ag^+}): \text{2nd starts when } [\mathrm{Ag^+}] = \frac{K_{sp2}}{[\mathrm{X_2^-}]} \quad\Big|\quad \text{Simultaneous } \mathrm{AgCl + AgBr}: \; [\mathrm{Ag^+}] = \sqrt{K_{sp1} + K_{sp2}}`,
    description:
      'Slowly dripping a shared precipitant ($\\mathrm{Ag^+}$) into a mixed halide solution precipitates the lowest-threshold salt ($\\mathrm{AgI}$ first), depleting it down to $[\\mathrm{I^-}]_{\\text{left}} = (K_{sp,\\mathrm{AgI}}/K_{sp,\\mathrm{AgCl}})[\\mathrm{Cl^-}]$ just as the second salt begins to precipitate. Conversely, two solids sharing a common cation in pure water ($\\mathrm{AgCl + AgBr}$) couple stoichiometrically via $[\\mathrm{Ag^+}] = [\\mathrm{Cl^-}] + [\\mathrm{Br^-}]$.',
    variables: [
      { symbol: String.raw`s_1 = \frac{K_{sp1}}{\sqrt{K_{sp1}+K_{sp2}}}`, meaning: 'Individual dissolved $[\\mathrm{Cl^-}]$ in simultaneous saturation with $\\mathrm{AgBr}$ (suppresses minor salt sharply)', unit: '$\\mathrm{M}$' },
      { symbol: String.raw`\%\text{ left unppt}`, meaning: '$\\frac{[\\mathrm{X_1^-}]_{\\text{threshold}}}{[\\mathrm{X_1^-}]_0}\\times 100\\%$ measuring completeness of fractional separation', unit: '$\\%$' },
    ],
    validity: [
      'Watch unequal stoichiometry! If comparing $\\mathrm{AgCl}$ ($1:1$) vs $\\mathrm{Ag_2CrO_4}$ ($2:1$) on adding $\\mathrm{AgNO_3}$, compute required $[\\mathrm{Ag^+}]$ explicitly for EACH ($K_{sp}/[\\mathrm{Cl^-}]$ vs $\\sqrt{K_{sp}/[\\mathrm{CrO_4^{2-}}]}$)—the SMALLER threshold $[\\mathrm{Ag^+}]$ precipitates FIRST!',
      'Simultaneous formula $s_{\\mathrm{Ag^+}} = \\sqrt{K_{sp1} + K_{sp2}}$ holds cleanly when BOTH salts are $1:1$ sharing one ion ($s_1 = K_{sp1}/[\\mathrm{Ag^+}]$)!',
    ],
    examApplication:
      'Mohr chloride titration justification ($\\mathrm{AgCl}$ precipitates white BEFORE brick-red $\\mathrm{Ag_2CrO_4}$ turns at equivalence!) and JEE Advanced simultaneous $K_{sp}$ problems.',
    iiserTips:
      'In Mohr titration ($0.1\\text{ M }\\mathrm{Cl^-} + 0.01\\text{ M }\\mathrm{CrO_4^{2-}}$), $[\\mathrm{Ag^+}]$ to start $\\mathrm{AgCl} = 1.8\\times 10^{-9}\\text{ M}$, whereas $[\\mathrm{Ag^+}]$ to start $\\mathrm{Ag_2CrO_4} = \\sqrt{1.1\\times 10^{-12}/0.01} = 1.05\\times 10^{-5}\\text{ M} \\gg 1.8\\times 10^{-9}\\text{ M}$—hence $\\mathrm{AgCl}$ finishes $99.99\\%$ cleanly before red $\\mathrm{Ag_2CrO_4}$ appears!',
    commonTrap:
      'Declaring $\\mathrm{Ag_2CrO_4}$ ($K_{sp}=10^{-12}$) precipitates before $\\mathrm{AgCl}$ ($K_{sp}=10^{-10}$) in Mohr titration—you MUST compare required $[\\mathrm{Ag^+}]$ thresholds, NOT raw $K_{sp}$ values!',
    crossRefs: ['ch8-m07-01', 'ch8-m07-02'],
    isHighYield: true,
  },
  {
    id: 'ch8-m07-05',
    chapterId: 8,
    moduleId: 7,
    category: 'pH & Complexation Effects',
    title: 'Effect of Acid (pH) & Complexation on Salt Solubility',
    latex: String.raw`\mathrm{MX}(s) \rightleftharpoons \mathrm{M^+} + \mathrm{X^-} \xrightarrow{+\mathrm{H^+}} \mathrm{HX}:\quad s(\mathrm{pH}) = \sqrt{K_{sp}\left(1 + \frac{[\mathrm{H^+}]}{K_a}\right)} \qquad\Big|\quad \mathrm{AgCl} + 2\mathrm{NH_3} \rightleftharpoons [\mathrm{Ag(NH_3)_2}]^+ + \mathrm{Cl^-}`,
    description:
      'Lower $\\mathrm{pH}$ (adding strong acid $\\mathrm{HCl/HNO_3}$) boosts solubility ONLY for salts whose anion comes from a WEAK acid ($\\mathrm{F^-, S^{2-}, CO_3^{2-}, CH_3COO^-, CN^-, C_2O_4^{2-}}$) because protonation removes free $\\mathrm{X^-}$. Salts of strong-acid anions ($\\mathrm{AgCl, AgBr, BaSO_4}$) remain essentially pH-independent—yet dissolve via ligand complexation ($\\mathrm{NH_3}$ forming $[\\mathrm{Ag(NH_3)_2}]^+$ or $\\mathrm{CN^-}$)!',
    variables: [
      { symbol: String.raw`1 + \frac{[\mathrm{H^+}]}{K_a}`, meaning: 'Dimensionless alpha-boost multiplying effective dissolution whenever $[\\mathrm{H^+}] \\gtrsim K_a(\\mathrm{HX})$', unit: 'Boost factor' },
      { symbol: String.raw`K_{\text{overall}} = K_{sp} K_f`, meaning: 'Coupled complexation dissolution constant (dissolves $\\mathrm{AgCl}$ cleanly in aqueous $\\mathrm{NH_3}$ since $K_f = 1.6\\times 10^7$)', unit: 'Product rule' },
    ],
    validity: [
      'For $1:2$ salts of weak monoprotic anion ($\\mathrm{CaF_2}$ at fixed $\\mathrm{pH}$): $K_{sp} = s\\,[2s/(1 + [\\mathrm{H^+}]/K_a)]^2 \\implies s = \\left[\\frac{K_{sp}}{4}\\left(1 + \\frac{[\\mathrm{H^+}]}{K_a}\\right)^2\\right]^{1/3}$!',
      'At high $\\mathrm{pH}$ ($\\mathrm{pH} \\gg \\mathrm{p}K_a(\\mathrm{HX})$), $([\\mathrm{H^+}]/K_a) \\to 0$ cleanly reducing to normal pure-water $s = \\sqrt{K_{sp}}$',
    ],
    examApplication:
      'NCERT conceptual test asking which salts ($\\mathrm{CaCO_3, CaF_2, BaSO_4, AgCl, ZnS}$) gain higher solubility in acidic solution, plus $\\mathrm{NH_3}$-driven $\\mathrm{AgCl}$ dissolution.',
    iiserTips:
      'Notice the $\\mathrm{NH_3}$ solubility test separating silver halides cleanly: $\\mathrm{AgCl}$ ($K_{sp}=1.8\\times 10^{-10}$) dissolves completely in dil. $\\mathrm{NH_3}$; $\\mathrm{AgBr}$ ($5\\times 10^{-13}$) sparingly in conc. $\\mathrm{NH_3}$; $\\mathrm{AgI}$ ($8.5\\times 10^{-17}$) stays insoluble because $K_{sp}K_f \\ll 1$!',
    commonTrap:
      'Saying adding $\\mathrm{HNO_3}$ makes $\\mathrm{AgCl}$ or $\\mathrm{BaSO_4}$ dramatically more soluble—since $\\mathrm{HCl}$ and $\\mathrm{H_2SO_4}$ ($K_{a1}$) are strong acids, protonation essentially never occurs!',
    crossRefs: ['ch8-m05-03', 'ch8-m07-01'],
    isHighYield: true,
  },
];

export const MASTER_REFERENCE_TABLES: MasterReferenceTable[] = [
  {
    id: 't01',
    title: 'Equilibrium Constant Algebra & Temperature Shift Reference',
    subtitle: 'All $K$ transformations derive linearly from $\\Delta_r G^\\circ = -RT\\ln K$.',
    headers: ['Operation / Equation', 'New Constant ($K_{\\text{new}}$)', 'Condition / Benchmark'],
    rows: [
      ['Reverse equation ($P \\rightleftharpoons R$)', '$1/K$', '$\\Delta G^\\circ_{\\text{rev}} = -\\Delta G^\\circ$'],
      ['Multiply equation by $n$', '$K^n$', 'Halving equation takes $\\sqrt{K}$; doubling takes $K^2$'],
      ['Add Eq 1 + Eq 2', '$K_1 \\times K_2$', 'NEVER add $K_1 + K_2$! Subtracting divides $K_1 / K_2$'],
      ['Pressure–Molarity Bridge', '$K_p = K_c (RT)^{\\Delta n_g}$', 'Gases ONLY; use $R = 0.08314\\text{ L}\\cdot\\text{bar}$ or $0.08206\\text{ L}\\cdot\\text{atm}$'],
      ['Mole-Fraction Bridge', '$K_p = K_x (P_{\\text{tot}})^{\\Delta n_g}$', '$K_x$ stays constant ONLY if $\\Delta n_g = 0$!'],
      ['Temperature Change ($T_1 \\to T_2$)', '$\\log_{10}(K_2/K_1) = \\frac{\\Delta H^\\circ}{2.303R}(\\frac{1}{T_1}-\\frac{1}{T_2})$', 'Endothermic ($+$): $T\\uparrow \\implies K\\uparrow$; Exothermic ($-$): $T\\uparrow \\implies K\\downarrow$'],
    ],
    keyTakeaway:
      'Only Temperature alters $K$: catalysts, added solids/liquids, pressure squeezes, and inert gas additions leave $K(T)$ 100% unchanged.',
  },
  {
    id: 't02',
    title: 'Master Le Chatelier Perturbation & Colour / Yield Matrix',
    subtitle: 'Compare how $Q$ vs $K$ responds to every laboratory stress.',
    headers: ['Imposed Stress', 'Impact on $K$', 'Direction of Shift', 'Special Zero-Shift Exception'],
    rows: [
      ['Add Reactant (or Remove Product)', 'Unchanged', 'Forward ($\\to$)', 'Adding/removing pure solid $(s)$ or liquid $(l)$ gives ZERO shift'],
      ['Compress Container Volume ($V\\downarrow, P\\uparrow$)', 'Unchanged', 'Toward FEWER gas moles ($n_g\\downarrow$)', '$\\Delta n_g = 0$ (e.g. $\\mathrm{H_2+I_2 \\rightleftharpoons 2HI}$) shifts ZERO!'],
      ['Inert Gas at Constant Volume ($V=\\text{const}$)', 'Unchanged', 'ZERO SHIFT ($Q=K$)', 'Holds for ALL reactions regardless of $\\Delta n_g$'],
      ['Inert Gas at Constant Pressure ($P=\\text{const}$)', 'Unchanged', 'Toward MORE gas moles ($n_g\\uparrow$)', 'Zero shift ONLY when $\\Delta n_g = 0$'],
      ['Raise Temperature ($T\\uparrow$)', 'Changes $K(T)$!', 'Endothermic direction ($\\Delta H > 0$)', 'Strictly NO exception when $\\Delta_r H^\\circ \\neq 0$'],
      ['Add Catalyst or Inhibitor', 'Unchanged', 'ZERO SHIFT ($k_f, k_r$ rise equally)', 'Shortens time to reach plateau only'],
    ],
    keyTakeaway:
      'Separate every perturbation into two instant questions: (1) Did $T$ change? (only then $K$ moves); (2) Did active partial pressures/molarities alter $Q$?',
  },
  {
    id: 't03',
    title: 'ICE Dissociation (α) & Vapour Density Benchmark Equations',
    subtitle: 'Pre-solved equilibrium formulas from initial $1\\text{ mol}$ gas at total pressure $P$.',
    headers: ['Equilibrium System', '$\\Delta n_g$', '$K_p$ Expression in $(\\alpha, P)$', 'Small-$\\alpha$ Scaling & Vapour Density $n$'],
    rows: [
      ['$\\mathrm{PCl_5}(g) \\rightleftharpoons \\mathrm{PCl_3}(g) + \\mathrm{Cl_2}(g)$', '$+1$', '$K_p = \\frac{\\alpha^2 P}{1 - \\alpha^2}$', '$\\alpha \\propto P^{-1/2}$; $n = 2$ ($D_{\\text{th}}/D_{\\text{obs}} = 1+\\alpha$)'],
      ['$\\mathrm{N_2O_4}(g) \\rightleftharpoons 2\\mathrm{NO_2}(g)$', '$+1$', '$K_p = \\frac{4\\alpha^2 P}{1 - \\alpha^2}$', '$\\alpha \\propto P^{-1/2}$; $n = 2$ ($D_{\\text{th}}/D_{\\text{obs}} = 1+\\alpha$)'],
      ['$2\\mathrm{HI}(g) \\rightleftharpoons \\mathrm{H_2}(g) + \\mathrm{I_2}(g)$', '$0$', '$K_p = K_c = \\frac{\\alpha^2}{4(1 - \\alpha)^2}$', 'Completely $P$-independent ($n = 1 \\implies D_{\\text{obs}} = D_{\\text{th}}$)'],
      ['$2\\mathrm{SO_3}(g) \\rightleftharpoons 2\\mathrm{SO_2}(g) + \\mathrm{O_2}(g)$', '$+1$', '$K_p = \\frac{\\alpha^3 P}{(1-\\alpha)^2(2+\\alpha)}$', '$\\alpha \\propto P^{-1/3}$; $n = 3/2 = 1.5$ ($1 + 0.5\\alpha$)'],
      ['$\\mathrm{NH_4HS}(s) \\rightleftharpoons \\mathrm{NH_3}(g) + \\mathrm{H_2S}(g)$', '$+2$', '$K_p = \\frac{1}{4}P_{\\text{tot}}^2$', 'Vacuum decomposition; solid mass drops invisibly'],
      ['$\\mathrm{NH_2COONH_4}(s) \\rightleftharpoons 2\\mathrm{NH_3} + \\mathrm{CO_2}$', '$+3$', '$K_p = \\frac{4}{27}P_{\\text{tot}}^3$', 'Vacuum decomposition ($2:1$ gas pressure split)'],
    ],
    keyTakeaway:
      'Remember $n$ in the vapour density formula $\\alpha = (D_{\\text{th}} - D_{\\text{obs}})/((n-1)D_{\\text{obs}})$ is product gas moles PER ONE reactant molecule ($3/2$ for $2\\mathrm{SO_3}$!).',
  },
  {
    id: 't04',
    title: 'Complete Aqueous Solution pH Solver Decision Matrix ($298\\text{ K}$)',
    subtitle: 'Identify the exact formula for any pure acid/base, mixture, ultra-dilute solution, or salt.',
    headers: ['Solution Type / Regime', 'Exact pH / [H+] Formula', 'Validity Boundary & Trap'],
    rows: [
      ['Strong Acid ($C \\ge 10^{-6}\\text{ M}$)', '$\\mathrm{pH} = -\\log_{10} C$ ($N_a$)', 'Check $\\mathrm{H_2SO_4}$ step-2 ($0.1\\text{ M} \\to 0.11\\text{ M }\\mathrm{H^+}$)'],
      ['Ultra-Dilute Strong Acid ($C \\le 10^{-6}\\text{ M}$)', '$[\\mathrm{H^+}] = \\frac{C + \\sqrt{C^2 + 4K_w}}{2}$', '$10^{-8}\\text{ M HCl} \\implies \\mathrm{pH} = 6.98$ (NEVER $> 7$!)'],
      ['Weak Monoprotic Acid ($\\mathrm{HA}$)', '$[\\mathrm{H^+}] = \\sqrt{K_a C}$ ($\\alpha \\le 5\\%$) vs Quadratic', 'If $C < 400K_a$ ($\\alpha > 5\\%$), use $\\frac{-K_a+\\sqrt{K_a^2+4K_aC}}{2}$'],
      ['Two Weak Acids ($C_1, K_1 + C_2, K_2$)', '$[\\mathrm{H^+}] = \\sqrt{K_{a1}C_1 + K_{a2}C_2}$', 'If acid 2 is water: $[\\mathrm{H^+}] = \\sqrt{K_a C + K_w}$'],
      ['WASB Salt ($\\mathrm{CH_3COONa, KCN}$)', '$\\mathrm{pH} = \\frac{1}{2}(\\mathrm{p}K_w + \\mathrm{p}K_a + \\log C) > 7$', 'Increases pH as salt $C\\uparrow$; $K_h = K_w/K_a$'],
      ['SAWB Salt ($\\mathrm{NH_4Cl, PyH^+Cl^-}$)', '$\\mathrm{pH} = \\frac{1}{2}(\\mathrm{p}K_w - \\mathrm{p}K_b - \\log C) < 7$', 'Decreases pH as salt $C\\uparrow$; $K_h = K_w/K_b$'],
      ['WAWB Salt ($\\mathrm{CH_3COONH_4, NH_4CN}$)', '$\\mathrm{pH} = \\frac{1}{2}(\\mathrm{p}K_w + \\mathrm{p}K_a - \\mathrm{p}K_b)$', 'Strictly INDEPENDENT of concentration $C$!'],
      ['Amphiprotic Salt ($\\mathrm{NaHCO_3, NaH_2PO_4}$)', '$\\mathrm{pH} \\approx \\frac{1}{2}(\\mathrm{p}K_{a1} + \\mathrm{p}K_{a2})$', 'Independent of moderate $C$; fails for $\\mathrm{NaHSO_4}$'],
    ],
    keyTakeaway:
      'Whenever an aqueous salt comes from two weak ions ($\\mathrm{CH_3COONH_4}$) or an amphiprotic polyanion ($\\mathrm{NaHCO_3}$), moderate dilution NEVER shifts its $\\mathrm{pH}$.',
  },
  {
    id: 't05',
    title: 'Benchmark Acid/Base Constants, $K_w(T)$ & Structural Acid Orders',
    subtitle: 'Reference values frequently used directly or conceptually in IISER & NCERT exams.',
    headers: ['System / Trend', 'Reference Benchmark / Order', 'Governing Reason'],
    rows: [
      ['Pure Water $K_w(T)$ ($25^\\circ\\text{C} \\to 100^\\circ\\text{C}$)', '$1.0\\times 10^{-14}\\;(\\mathrm{pH\\,7.00}) \\to 5.13\\times 10^{-13}\\;(\\mathrm{pH\\,6.15})$', 'Endothermic autoionization ($\\Delta H = +57.1\\text{ kJ}$); BOTH neutral'],
      ['Reference Weak Acid / Base ($298\\text{ K}$)', '$\\mathrm{CH_3COOH}$ ($K_a=1.8\\times 10^{-5}$), $\\mathrm{NH_3}$ ($K_b=1.8\\times 10^{-5}$)', 'Identical $\\mathrm{p}K = 4.74$; mixture gives exact $\\mathrm{pH} = 7.00$'],
      ['Lewis Acid Strength ($\\mathrm{BX_3}$)', '$\\mathrm{BF_3 < BCl_3 < BBr_3 < BI_3}$', '$2p\\pi\\text{--}2p\\pi$ $\\mathrm{F\\to B}$ backbonding stabilizes empty $\\mathrm{B}(2p)$'],
      ['Hydrohalic Acid Strength in Water', '$\\mathrm{HF \\ll HCl < HBr < HI}$ ($\\mathrm{p}K_a$: $3.2, -7, -9, -10$)', 'Rapidly falling $H\\text{--}X$ bond dissociation energy down group'],
      ['Chlorine Oxoacid Series', '$\\mathrm{HOCl < HClO_2 < HClO_3 < HClO_4}$', 'More terminal $\\mathrm{O}$ stabilize conjugate anion via delocalization'],
      ['Aqueous Alkylamine Basicity', '$\\mathrm{NH_3 < R_3N < RNH_2 < R_2NH}$ ($\\mathrm{R = CH_3}$)', 'Combined $+I$, steric hindrance & $\\mathrm{H_2O}$ solvation shells'],
    ],
    keyTakeaway:
      'Watch ethylamine vs methylamine subtlety in JEE/NCERT: for $\\mathrm{R = CH_3}$, basicity in water is $2^\\circ > 1^\\circ > 3^\\circ > \\mathrm{NH_3}$; for $\\mathrm{R = C_2H_5}$, it flips $2^\\circ > 3^\\circ > 1^\\circ > \\mathrm{NH_3}$!',
  },
  {
    id: 't06',
    title: 'Acid–Base Titration Zones, Equivalence Hydrolysis & Indicators',
    subtitle: 'Track $\\mathrm{pH}$ formula across all 4 titration points for $100\\text{ mL}$ weak vs strong.',
    headers: ['Titration Type', 'Start $\\to$ Buffer $\\to$ Equivalence', 'Equivalence $\\mathrm{pH}$ ($298\\text{ K}$)', 'Best Visual Indicator'],
    rows: [
      ['Strong Acid ($\\mathrm{HCl}$) + Strong Base ($\\mathrm{NaOH}$)', 'Excess SA $\\to$ Sharp jump $\\mathrm{pH\\,3\\text{--}11}$', 'Exact $7.00$ (SASB)', 'Both Methyl Orange ($3.1\\text{--}4.4$) & Phenolphthalein ($8.3\\text{--}10$)'],
      ['Weak Acid ($\\mathrm{CH_3COOH}$) + Strong Base', '$\\sqrt{K_a C} \\to$ H–H ($\\mathrm{pH}=\\mathrm{p}K_a$ at $\\frac{1}{2}V$) $\\to$ WASB', 'Basic ($> 7$, $\\sim 8.7$)', 'Phenolphthalein ($8.3\\text{--}10.0$) ONLY'],
      ['Weak Base ($\\mathrm{NH_4OH}$) + Strong Acid', '$\\sqrt{K_b C} \\to$ H–H ($\\mathrm{pOH}=\\mathrm{p}K_b$ at $\\frac{1}{2}V$) $\\to$ SAWB', 'Acidic ($< 7$, $\\sim 5.3$)', 'Methyl Orange ($3.1\\text{--}4.4$) / Methyl Red ONLY'],
      ['Weak Acid + Weak Base', 'Flat S-inflection around $7$', '$\\frac{1}{2}(14 + \\mathrm{p}K_a - \\mathrm{p}K_b)$', 'NO standard colour indicator (use pH meter / conductometry)'],
      ['$\\mathrm{Na_2CO_3} + \\mathrm{HCl}$ (Step 1 $\\to$ Step 2)', '$\\mathrm{CO_3^{2-} \\to HCO_3^-}$ (endpt 1) $\\to \\mathrm{H_2CO_3}$ (endpt 2)', '$\\approx 8.35$ (1st), $\\approx 3.9$ (2nd)', 'Phenolphthalein (half titr.), then Methyl Orange (full)'],
    ],
    keyTakeaway:
      'At EXACT half-equivalence of ANY weak acid/base titration, $\\mathrm{pH} = \\mathrm{p}K_a$ (or $\\mathrm{pOH} = \\mathrm{p}K_b$) AND buffer capacity $\\beta$ reaches its peak!',
  },
  {
    id: 't07',
    title: 'Solubility Product ($K_{sp}$) Expressions & Classic Salt Benchmarks',
    subtitle: 'Compare stoichiometric powers $m^m n^n s^{m+n}$ and water vs common-ion/acid solubility.',
    headers: ['Salt Type & Formula', '$K_{sp}$ in Pure $s$', 'True $s$ Formula', 'Famous Benchmark ($298\\text{ K}$)'],
    rows: [
      ['$1:1$ ($\\mathrm{AgCl, BaSO_4, ZnS}$)', '$s^2$', '$K_{sp}^{1/2}$', '$\\mathrm{AgCl}$: $K_{sp}=1.8\\times 10^{-10} \\implies s = 1.34\\times 10^{-5}\\text{ M}$'],
      ['$1:2$ / $2:1$ ($\\mathrm{CaF_2, Ag_2CrO_4, Hg_2Cl_2}$)', '$4s^3$', '$(K_{sp}/4)^{1/3}$', '$\\mathrm{Ag_2CrO_4}$: $K_{sp}=1.1\\times 10^{-12} \\implies s = 6.5\\times 10^{-5}\\text{ M}$ ($> \\mathrm{AgCl}$!)'],
      ['$1:3$ ($\\mathrm{Al(OH)_3, Fe(OH)_3, Cr(OH)_3}$)', '$27s^4$', '$(K_{sp}/27)^{1/4}$', '$\\mathrm{Fe(OH)_3}$ ($10^{-38}$): very tiny pure $s \\sim 2\\times 10^{-10}\\text{ M}$'],
      ['$3:2$ / $2:3$ ($\\mathrm{Ca_3(PO_4)_2, Bi_2S_3}$)', '$108s^5$', '$(K_{sp}/108)^{1/5}$', 'Always factor $3^3\\cdot 2^2 = 27\\times 4 = 108$'],
      ['Common Ion ($\\mathrm{AB}$ in $C\\text{ M }\\mathrm{B^-}$)', "$s'(C + s') \\approx s'C$", "$s' = K_{sp}/C$ (or quadratic)", '$\\mathrm{AgCl}$ in $0.1\\text{ M NaCl}$ drops $s$ to $1.8\\times 10^{-9}\\text{ M}$'],
      ['Acidified Weak Anion ($\\mathrm{CaF_2}$ at low $\\mathrm{pH}$)', 'Boosted by $(1 + [\\mathrm{H^+}]/K_a)^2$', 'Higher $s$ at low $\\mathrm{pH}$', 'NO acid boost for strong-acid salts ($\\mathrm{AgCl, BaSO_4}$)!'],
    ],
    keyTakeaway:
      'Two classic pitfalls solved here: (1) $\\mathrm{Ag_2CrO_4}$ is $5\\times$ more soluble than $\\mathrm{AgCl}$ despite smaller $K_{sp}$; (2) dimeric $\\mathrm{Hg_2Cl_2}$ follows $4s^3$, NOT $s^4$!',
  },
  {
    id: 't08',
    title: 'Quick Thermodynamic & Ionic Equilibrium Constant Sheet ($298\\text{ K}$)',
    subtitle: 'Must-know numerical values eliminating calculator dependence in competitive exams.',
    headers: ['Constant / Relation', 'Value', 'Where Applied'],
    rows: [
      ['Gas Constant $R$ (L·bar / L·atm / J)', '$0.08314$ / $0.08206$ / $8.314$', 'Use $0.08314$ in $K_p=K_c(RT)^{\\Delta n_g}$; $8.314$ in $\\Delta G^\\circ$ & Van ’t Hoff'],
      ['$2.303\\,RT$ at $298.15\\text{ K}$', '$5.708\\text{ kJ mol}^{-1}$', '$\\Delta_r G^\\circ = -5.708\\log_{10} K$; every $5.71\\text{ kJ}$ = $10\\times$ change in $K$'],
      ['$\\log_{10} 2,\\;\\log_{10} 3,\\;\\log_{10} 5,\\;\\log_{10} 7$', '$0.301,\\;0.477,\\;0.699,\\;0.845$', 'Instant manual $\\mathrm{pH} = -\\log(C)$ without calculator'],
      ['$K_w(25^\\circ\\text{C}),\\;\\mathrm{p}K_w$', '$1.0\\times 10^{-14},\\;14.00$', '$K_a K_b = K_w$ for any conjugate pair; neutral $\\mathrm{pH}=7.00$'],
      ['$[\\mathrm{H^+}]$ in $10^{-7},\\;10^{-8}\\text{ M HCl}$', '$1.62\\times 10^{-7}\\;(6.79),\\;1.05\\times 10^{-7}\\;(6.98)$', 'Ultra-dilute water charge balance benchmarks'],
      ['$0.1\\text{ M }\\mathrm{CH_3COOH}$ ($K_a=1.8\\times 10^{-5}$)', '$[\\mathrm{H^+}] = 1.34\\times 10^{-3}\\text{ M}$ ($\\mathrm{pH}=2.87$)', '$\\alpha = 1.34\\% < 5\\%$; benchmark acetic/ammonia pair'],
    ],
    keyTakeaway:
      'Knowing $\\log_{10}(1.8) \\approx 0.255$ and $\\log_{10}(1.34) \\approx 0.127$ lets you solve acetic acid & ammonia buffer/hydrolysis problems cleanly to 2 decimal places!',
  },
];

export const EXAM_INSIGHTS: ExamInsight[] = [
  {
    id: 'trap-01',
    category: 'Physical Equilibrium',
    severity: 'critical',
    title: 'Assuming Closed-Container Vapour Pressure Halves When Volume Doubles',
    description:
      'Equilibrium vapour pressure depends strictly on temperature and liquid nature as long as condensed liquid remains.',
    wrongAssumption: 'Doubling piston volume above liquid water at $25^\\circ\\text{C}$ halves $P_{\\text{vap}}$ from $23.8\\text{ mmHg}$ to $11.9\\text{ mmHg}$.',
    correctRule: 'Liquid evaporates smoothly to restore $P_{\\text{vap}}(T) = 23.8\\text{ mmHg}$ identically (unless ALL liquid vaporizes completely first)!',
    trapScenario: 'Closed liquid–vapour piston expansion problems checking final pressure.',
  },
  {
    id: 'trap-02',
    category: 'Dynamic Equilibrium',
    severity: 'high',
    title: 'Equating [Reactants] = [Products] at Dynamic Equilibrium',
    description:
      'Equilibrium locks forward and reverse reaction RATES equal ($r_f = r_r > 0$), holding macroscopic concentrations steady along plateaus.',
    wrongAssumption: 'Concentration vs time curves must converge together ($[R] = [P]$) when equilibrium arrives.',
    correctRule: 'ONLY forward and reverse RATES become equal ($r_f = r_r$); equilibrium concentrations stay constant with ratio satisfying $K = [P]/[R]$ ($[P] = [R]$ ONLY if $K=1$)!',
    trapScenario: 'Interpreting plateau diagrams and statement-based NCERT equilibrium assertions.',
  },
  {
    id: 'trap-03',
    category: 'Catalyst & Kinetics',
    severity: 'critical',
    title: 'Expecting a Catalyst to Raise Equilibrium Yield or Equilibrium Constant K',
    description:
      'By microscopic reversibility, a catalyst lowers activation barriers of both forward and reverse directions equally.',
    wrongAssumption: 'Iron catalyst shifts Haber ammonia synthesis further toward $\\mathrm{NH_3}$ at equilibrium.',
    correctRule: 'Catalyst leaves $K(T)$ and equilibrium yield 100% unchanged; it merely speeds attainment of the identical plateau!',
    trapScenario: 'Concentration-time graphs comparing catalysed vs uncatalysed curves and Haber yield options.',
  },
  {
    id: 'trap-04',
    category: 'Kp–Kc Conversion',
    severity: 'critical',
    title: 'Using R = 8.314 J or Counting Solids Inside Kp = Kc(RT)^Δn_g',
    description:
      'Inside $K_p = K_c(RT)^{\\Delta n_g}$, pressure is expressed in $\\mathrm{bar}$ (or $\\mathrm{atm}$) paired with molar concentration ($\\mathrm{mol\\,L^{-1}}$).',
    wrongAssumption: 'Plugging $R = 8.314$ or counting $\\mathrm{CaCO_3}(s)$ and $\\mathrm{H_2O}(l)$ inside $\\Delta n_g$.',
    correctRule: 'Count ONLY $(g)$ species in $\\Delta n_g = n_{\\text{prod}}(g) - n_{\\text{react}}(g)$, and strictly use $R = 0.08314\\text{ L}\\cdot\\text{bar}$ (or $0.08206\\text{ L}\\cdot\\text{atm}$)!',
    trapScenario: 'Evaluating $K_p/K_c$ ratios for $\\mathrm{NH_3}$ synthesis or solid carbonate decomposition.',
  },
  {
    id: 'trap-05',
    category: 'K Algebra',
    severity: 'critical',
    title: 'Adding Equilibrium Constants (K1 + K2) When Summing Two Steps',
    description:
      'Since $\\Delta_r G^\\circ = -RT\\ln K$ is extensive/additive, summing chemical equations translates into multiplying arguments of logarithms.',
    wrongAssumption: 'Adding Eq 1 ($K_1$) and Eq 2 ($K_2$) yields $K_{\\text{net}} = K_1 + K_2$, and halving divides by $2$ ($K/2$).',
    correctRule: 'Reversing gives $1/K$; scaling by $n$ gives $K^n$ (halving takes $\\sqrt{K}$); summing equations MULTIPLIES $K_{\\text{net}} = K_1 \\times K_2$!',
    trapScenario: 'Linking successive polyprotic $K_{a1}, K_{a2}$ steps or gas-phase NO/NH3 oxidation equilibria.',
  },
  {
    id: 'trap-06',
    category: 'Heterogeneous Rule',
    severity: 'high',
    title: 'Keeping Solids in Kp OR Omitting H2O(l) in Non-Aqueous Esterification',
    description:
      'Pure solid or excess aqueous solvent water stays essentially fixed at activity $1$, whereas water formed in a neat organic esterification mix dilutes freely.',
    wrongAssumption: 'Adding more solid $\\mathrm{CaCO_3}$ shifts $\\mathrm{CO_2}$ upward, OR omitting $[\\mathrm{H_2O}]$ from esterification $K_c$.',
    correctRule: 'Pure solids give ZERO shift ($P_{\\mathrm{CO_2}} = K_p$); neat esterification $\\mathrm{Acid + ROH \\rightleftharpoons Ester + H_2O}$ MUST include $[\\mathrm{H_2O}]$ inside $K_c$!',
    trapScenario: 'Comparing $\\mathrm{NH_4HS}(s)$ solid-gas dissociation against organic acetic acid + ethanol esterification.',
  },
  {
    id: 'trap-07',
    category: 'Vapour Density',
    severity: 'high',
    title: 'Taking Wrong Product Coefficient n in Vapour Density Formula (2SO3 → 2SO2 + O2)',
    description:
      'In $\\alpha = (D_{\\text{th}} - D_{\\text{obs}})/((n-1)D_{\\text{obs}})$, $n$ represents total gas molecules produced PER SINGLE reactant molecule.',
    wrongAssumption: 'Writing $n = 3$ for $2\\mathrm{SO_3}(g) \\rightleftharpoons 2\\mathrm{SO_2}(g) + \\mathrm{O_2}(g)$ because product coefficients sum to $2+1=3$.',
    correctRule: 'Divide by reactant stoichiometry $2$: $n = 3/2 = 1.5$, so denominator uses $(1.5 - 1)D_{\\text{obs}} = 0.5\\,D_{\\text{obs}}$!',
    trapScenario: 'Quantitative molar-mass dissociation questions on $2\\mathrm{SO_3}$ or $2\\mathrm{NO_2 \\rightleftharpoons 2NO + O_2}$.',
  },
  {
    id: 'trap-08',
    category: 'Gibbs Equilibrium',
    severity: 'critical',
    title: 'Confusing Δ_rG = 0 (at Equilibrium) with Δ_rG° = 0',
    description:
      'Real instantaneous slope $\\Delta_r G$ hits zero at every chemical equilibrium, whereas standard $\\Delta_r G^\\circ$ measures the $1\\text{ bar}/1\\text{ M}$ endpoint gap.',
    wrongAssumption: 'At chemical equilibrium, $\\Delta_r G^\\circ = 0$ identically regardless of $K$.',
    correctRule: 'At equilibrium, $\\Delta_r G = 0$ ALWAYS, whereas standard $\\Delta_r G^\\circ = -RT\\ln K$ is non-zero whenever $K \\neq 1$!',
    trapScenario: 'MCQ assertions pairing $\\Delta G = 0$, $\\Delta G^\\circ = 0$, and non-spontaneity when $\\Delta G^\\circ > 0$.',
  },
  {
    id: 'trap-09',
    category: 'Inert Gas Addition',
    severity: 'critical',
    title: 'Treating Constant-V and Constant-P Inert Gas Addition Identically',
    description:
      'Inert gas only alters equilibrium if container volume is free to expand under constant external pressure.',
    wrongAssumption: 'Adding Helium/Argon at constant pressure $P$ causes zero shift just like constant volume $V$.',
    correctRule: 'Const $V \\implies$ ZERO shift; Const $P \\implies$ container expands $V\\uparrow \\implies$ equilibrium shifts toward MORE gas moles ($\\Delta n_g = 0$ still zero shift)!',
    trapScenario: 'Highest-frequency Le Chatelier MCQ testing $\\mathrm{PCl_5}$ and $\\mathrm{N_2 + 3H_2}$ with added Argon.',
  },
  {
    id: 'trap-10',
    category: 'Compression Shift',
    severity: 'high',
    title: 'Expecting Le Chatelier Reverse/Forward Shift to Drop [NO2] Below Initial Value',
    description:
      'Compressing $2\\mathrm{NO_2} \\rightleftharpoons \\mathrm{N_2O_4}$ to half volume doubles EVERY concentration immediately before partial shift compensates.',
    wrongAssumption: 'Because $2\\mathrm{NO_2} \\to \\mathrm{N_2O_4}$ shifts forward upon compression, final $[\\mathrm{NO_2}]$ ends LOWER than before compression.',
    correctRule: 'Le Chatelier opposes only PART of the imposed squeeze: new equilibrium $[\\mathrm{NO_2}]$ sits BETWEEN original $[\\mathrm{NO_2}]$ and $2\\times$ compressed value (never below original)!',
    trapScenario: 'Plotting sudden vertical spike followed by partial decay curve on compression ($[\\mathrm{NO_2}]_{\\text{final}} > [\\mathrm{NO_2}]_{\\text{orig}}$).',
  },
  {
    id: 'trap-11',
    category: "Van 't Hoff Graph",
    severity: 'high',
    title: 'Misreading Positive vs Negative Slope on ln K vs 1/T Graphs',
    description:
      'Since $\\ln K = -\\frac{\\Delta H^\\circ}{R}\\left(\\frac{1}{T}\\right) + \\frac{\\Delta S^\\circ}{R}$, the horizontal coordinate is $1/T$ (cooling moves right, heating moves left).',
    wrongAssumption: 'A downward sloping $\\ln K$ vs $1/T$ line corresponds to an exothermic reaction.',
    correctRule: 'Slope $= -\\Delta H^\\circ/R$: downward negative slope means $+\\Delta H^\\circ > 0$ (ENDOTHERMIC); upward positive slope means $-\\Delta H^\\circ < 0$ (EXOTHERMIC)!',
    trapScenario: 'Identifying exothermic vs endothermic reactions directly from straight-line $\\log K$ vs $1/T$ plots.',
  },
  {
    id: 'trap-12',
    category: 'Water Kw(T)',
    severity: 'critical',
    title: 'Labeling Pure Hot Water (pH 6.15 at 100 °C) Acidic',
    description:
      'Heating shifts endothermic water autoionization forward, increasing BOTH $[\\mathrm{H^+}]$ and $[\\mathrm{OH^-}]$ equally ($\\sqrt{K_w}$).',
    wrongAssumption: 'Since $100^\\circ\\text{C}$ water has $\\mathrm{pH} = 6.15 < 7$, pure boiling water is acidic.',
    correctRule: 'Neutrality is $[\\mathrm{H^+}] = [\\mathrm{OH^-}]$, i.e. $\\mathrm{pH} = \\frac{1}{2}\\mathrm{p}K_w(T)$ ($6.15$ is strictly NEUTRAL at $100^\\circ\\text{C}$; $\\mathrm{pH\\,6.5}$ at $100^\\circ\\text{C}$ is BASIC)!',
    trapScenario: 'NCERT / IISER temperature test on $K_w(T)$ neutrality and blood pH at $37^\\circ\\text{C}$.',
  },
  {
    id: 'trap-13',
    category: 'Acid–Base Pairs',
    severity: 'high',
    title: 'Calling (H2CO3, CO3²⁻) or (H3PO4, PO4³⁻) a Conjugate Pair, or H3PO2 Triprotic',
    description:
      'Brønsted conjugates differ by ONE single proton; similarly, only protons bonded to oxygen ($\\mathrm{P-O-H}$) ionise as acids in phosphorus oxoacids.',
    wrongAssumption: 'Conjugate base of $\\mathrm{H_2CO_3}$ is $\\mathrm{CO_3^{2-}}$; $\\mathrm{H_3PO_2}$ is triprotic.',
    correctRule: 'Conjugate base of $\\mathrm{H_2CO_3}$ is $\\mathrm{HCO_3^-}$ (one $\\mathrm{H^+}$ step!); $\\mathrm{H_3PO_2}$ has TWO $\\mathrm{P-H}$ bonds and only ONE ionisable $\\mathrm{OH}$ group (monobasic)!',
    trapScenario: 'Conjugate acid–base MCQ pairs and equivalent-weight calculations on $\\mathrm{H_3PO_2 / H_3PO_3}$.',
  },
  {
    id: 'trap-14',
    category: 'Lewis & Hydride Trends',
    severity: 'critical',
    title: 'Reversing BF3 < BCl3 < BBr3 Lewis Acidity or HF << HCl < HBr < HI',
    description:
      'Orbital overlap efficiency ($2p\\pi\\text{--}2p\\pi$ in $\\mathrm{BF_3}$) and $\\mathrm{H-X}$ bond dissociation energy override naive Pauling electronegativity arguments.',
    wrongAssumption: 'Electronegative fluorine makes $\\mathrm{BF_3}$ the strongest Lewis acid AND makes $\\mathrm{HF}$ the strongest hydrohalic acid.',
    correctRule: 'Lewis acidity order is $\\mathrm{BF_3 < BCl_3 < BBr_3 < BI_3}$, and aqueous hydrohalic acidity is $\\mathrm{HF \\ll HCl < HBr < HI}$!',
    trapScenario: 'Periodic acid–base ranking MCQs mixing $\\mathrm{BX_3}$ and $\\mathrm{HX}$ series.',
  },
  {
    id: 'trap-15',
    category: 'Ultra-Dilute pH',
    severity: 'critical',
    title: 'Reporting pH = 8.0 for 10⁻⁸ M HCl (or Naively Adding 10⁻⁸ + 10⁻⁷ → 6.96)',
    description:
      'Both water autoionization and acid dissociation share $[\\mathrm{H^+}]$ simultaneously via charge balance $[\\mathrm{H^+}] = C + K_w/[\\mathrm{H^+}]$.',
    wrongAssumption: '$-\\log(10^{-8}) = 8$, or $[\\mathrm{H^+}] = 10^{-8} + 10^{-7} = 1.1\\times 10^{-7} \\implies \\mathrm{pH} = 6.96$.',
    correctRule: 'Solve $[\\mathrm{H^+}] = \\frac{C + \\sqrt{C^2 + 4K_w}}{2} = 1.051\\times 10^{-7}\\text{ M} \\implies \\mathrm{pH} = 6.98$ (and $10^{-8}\\text{ M NaOH} \\implies 7.02$)!',
    trapScenario: 'Ultra-dilute $10^{-7}, 10^{-8}, 10^{-9}\\text{ M HCl / NaOH}$ calculations with close choices ($6.96$ vs $6.98$ vs $8.00$).',
  },
  {
    id: 'trap-16',
    category: 'Ostwald Approximation',
    severity: 'critical',
    title: 'Blindly Using √(Ka C) Without Checking α ≤ 5% Threshold',
    description:
      'Dropping $-\\alpha$ in $K_a = C\\alpha^2/(1-\\alpha)$ overestimates ionization whenever $C < 400 K_a$ ($\\alpha > 0.05$).',
    wrongAssumption: '$0.01\\text{ M HF}$ ($K_a = 6.8\\times 10^{-4}$) has $[\\mathrm{H^+}] = \\sqrt{6.8\\times 10^{-6}} = 2.61\\times 10^{-3}\\text{ M}$ ($\\alpha=26\\%$).',
    correctRule: 'Since $\\alpha = 26\\% \\gg 5\\%$, solve exact quadratic $[\\mathrm{H^+}] = \\frac{-K_a + \\sqrt{K_a^2 + 4K_a C}}{2} = 2.29\\times 10^{-3}\\text{ M}$!',
    trapScenario: 'Weak acid calculations for $\\mathrm{HF, HCOOH, ClCH_2COOH, HSO_4^-}$ or dilute $\\mathrm{CH_3COOH}$ ($10^{-4}\\text{ M}$).',
  },
  {
    id: 'trap-17',
    category: 'Strong/Weak Mixtures',
    severity: 'high',
    title: 'Doubling [H+] in H2SO4 (0.1 M → 0.2 M) or Adding Two Weak [H+] Linearly',
    description:
      'Only the FIRST proton of $\\mathrm{H_2SO_4}$ is strong ($K_{a1} \\gg 1$); $\\mathrm{HSO_4^-}$ ($K_{a2} = 1.2\\times 10^{-2}$) is weak and suppressed by Step-1 $\\mathrm{H^+}$. Separately, mixed weak acids share common $\\mathrm{H^+}$.',
    wrongAssumption: '$0.1\\text{ M }\\mathrm{H_2SO_4}$ has $\\mathrm{pH} = -\\log(0.2) = 0.70$, and weak mixture $[\\mathrm{H^+}] = \\sqrt{K_1C_1} + \\sqrt{K_2C_2}$.',
    correctRule: '$0.1\\text{ M }\\mathrm{H_2SO_4}$ yields $[\\mathrm{H^+}] \\approx 0.11\\text{ M}$ ($\\mathrm{pH} = 0.96$); mixed weak acids obey $[\\mathrm{H^+}] = \\sqrt{K_{a1}C_1 + K_{a2}C_2}$!',
    trapScenario: 'Comparing $0.1\\text{ M HCl}$ vs $0.1\\text{ M }\\mathrm{H_2SO_4}$ pH or mixed organic acid flasks.',
  },
  {
    id: 'trap-18',
    category: 'Polyprotic Acids',
    severity: 'high',
    title: 'Using [S²⁻] = Ka2 in H2S When External HCl or Buffer Controls [H+]',
    description:
      'In PURE aqueous $\\mathrm{H_2S}$, $[\\mathrm{H^+}] \\approx [\\mathrm{HS^-}]$ cancels inside $K_{a2} = [\\mathrm{H^+}][\\mathrm{S^{2-}}]/[\\mathrm{HS^-}]$. Any external acid breaks $[\\mathrm{H^+}] = [\\mathrm{HS^-}]$.',
    wrongAssumption: 'Even in $0.1\\text{ M HCl}$ saturated with $\\mathrm{H_2S}$, $[\\mathrm{S^{2-}}] = K_{a2}$.',
    correctRule: 'Whenever external acid/buffer fixes $[\\mathrm{H^+}]$, use overall $K_{a1}K_{a2} = \\frac{[\\mathrm{H^+}]^2[\\mathrm{S^{2-}}]}{[\\mathrm{H_2S}]}$ ($[\\mathrm{S^{2-}}]$ plunges by $10^7\\text{--}10^{10}\\times$)!',
    trapScenario: 'Group II vs Group IV sulfide selective precipitation with $\\mathrm{HCl} + \\mathrm{H_2S}$.',
  },
  {
    id: 'trap-19',
    category: 'Salt Hydrolysis',
    severity: 'critical',
    title: 'Thinking CH3COONH4 pH Changes on Dilution OR AlCl3(aq) Is Neutral',
    description:
      'Both cation and anion hydrolyse identically in WAWB salts canceling $C$, while high charge-to-radius cations polarize coordinated aqua ligands strongly.',
    wrongAssumption: 'Diluting $0.1\\text{ M }\\mathrm{CH_3COONH_4}$ raises/lowers pH; $\\mathrm{AlCl_3}$ or $\\mathrm{FeCl_3}$ stays $\\mathrm{pH} = 7$.',
    correctRule: '$\\mathrm{pH}_{\\text{WAWB}} = \\frac{1}{2}(\\mathrm{p}K_w + \\mathrm{p}K_a - \\mathrm{p}K_b)$ stays INVARIANT upon moderate dilution; $\\mathrm{AlCl_3(aq)}$ is strongly ACIDIC ($\\mathrm{pH} \\sim 3$)!',
    trapScenario: 'Sorting aqueous salts ($\\mathrm{NaCl, NH_4Cl, NaCN, CH_3COONH_4, AlCl_3}$) by $\\mathrm{pH}$ and dilution sensitivity.',
  },
  {
    id: 'trap-20',
    category: 'WAWB Large Kh',
    severity: 'medium',
    title: 'Approximating h = √Kh Directly for Highly Hydrolysed NH4CN',
    description:
      'For very weak acids/bases ($\\mathrm{HCN}$, $K_a = 6.2\\times 10^{-10}$), $K_h = K_w/(K_a K_b) \\approx 0.90$ violates $h \\ll 1$.',
    wrongAssumption: 'Saying $h(\\mathrm{NH_4CN}) = \\sqrt{0.90} = 95\\%$ from the small-$h$ approximation.',
    correctRule: 'Always use the exact WAWB relation $h = \\frac{\\sqrt{K_h}}{1 + \\sqrt{K_h}} = \\frac{0.95}{1.95} \\approx 49\\%$!',
    trapScenario: 'Percentage hydrolysis calculations on $\\mathrm{NH_4CN}$ or $\\mathrm{C_6H_5NH_3^+\\,CN^-}$.',
  },
  {
    id: 'trap-21',
    category: 'Buffer Traps',
    severity: 'critical',
    title: 'Missing Salt Multiplier in Ca(OAc)2 OR Applying H–H at Exact Equivalence',
    description:
      'One mole of divalent salt $\\mathrm{(CH_3COO)_2Ca}$ delivers TWO moles of conjugate base $\\mathrm{CH_3COO^-}$; additionally, exact neutralization leaves zero unreacted weak acid.',
    wrongAssumption: '$0.1\\text{ M }\\mathrm{Ca(OAc)_2} + 0.1\\text{ M HOAc}$ has $1:1$ ratio ($\\mathrm{pH} = \\mathrm{p}K_a$), and $10\\text{ mmol HOAc} + 10\\text{ mmol NaOH}$ is a buffer.',
    correctRule: '$\\mathrm{Ca(OAc)_2}$ doubles $[\\mathrm{OAc^-}]$ to $0.2\\text{ M}$ ($\\mathrm{pH} = \\mathrm{p}K_a + \\log 2$); exact $10+10\\text{ mmol}$ equivalence jumps to pure WASB salt hydrolysis!',
    trapScenario: 'JEE numerical problems mixing divalent buffer salts or hitting exact equivalence volume.',
  },
  {
    id: 'trap-22',
    category: 'Titration Indicators',
    severity: 'high',
    title: 'Picking Methyl Orange for WA–SB Titration or Ignoring Weak–Weak Failure',
    description:
      'Visual end point matches equivalence ONLY when the steep vertical pH jump spans the indicator’s narrow $\\mathrm{p}K_{\\text{In}} \\pm 1$ window.',
    wrongAssumption: 'Any common indicator ($\\mathrm{MO}$ or Phenolphthalein) works for $\\mathrm{CH_3COOH + NaOH}$ or $\\mathrm{CH_3COOH + NH_4OH}$.',
    correctRule: 'WA–SB requires Phenolphthalein ($8.3\\text{--}10.0$); SA–WB requires Methyl Orange ($3.1\\text{--}4.4$); WA–WB lacks any steep jump and needs conductometry/pH meter!',
    trapScenario: 'Selecting right indicator across all four acid–base pairs plus $\\mathrm{Na_2CO_3}$ double titration.',
  },
  {
    id: 'trap-23',
    category: 'Solubility & Ksp',
    severity: 'critical',
    title: 'Comparing Ksp Numbers Across Different Stoichiometries (AgCl vs Ag2CrO4) or Hg2Cl2',
    description:
      '$K_{sp}$ dimensions differ across $1:1$ ($\\mathrm{M^2}$), $2:1$ ($\\mathrm{M^3}$), and $1:3$ ($\\mathrm{M^4}$) salts; dimeric mercury(I) stays $\\mathrm{Hg_2^{2+}}$ intact.',
    wrongAssumption: '$\\mathrm{AgCl}$ ($1.8\\times 10^{-10}$) is more soluble than $\\mathrm{Ag_2CrO_4}$ ($1.1\\times 10^{-12}$), and $\\mathrm{Hg_2Cl_2}$ gives $K_{sp} = (2s)^2(2s)^2$.',
    correctRule: '$s(\\mathrm{Ag_2CrO_4}) = 6.5\\times 10^{-5} > s(\\mathrm{AgCl}) = 1.34\\times 10^{-5}\\text{ M}$; dimeric calomel $\\mathrm{Hg_2Cl_2}$ dissolves into $1\\,\\mathrm{Hg_2^{2+}} + 2\\,\\mathrm{Cl^-}$ giving $K_{sp} = 4s^3$!',
    trapScenario: 'True solubility ranking among $\\mathrm{AgCl, Ag_2CrO_4, Hg_2Cl_2, PbI_2, Al(OH)_3}$.',
  },
  {
    id: 'trap-24',
    category: 'Precipitation Qsp',
    severity: 'critical',
    title: 'Skipping Post-Mixing Volume Dilution (V1 + V2) Before Testing Qsp > Ksp',
    description:
      'Pouring two solutions together expands total volume immediately before ions collide to nucleate crystals.',
    wrongAssumption: 'Testing $[A^+]_{\\text{initial}}[B^-]_{\\text{initial}} > K_{sp}$ directly without accounting for dilution.',
    correctRule: 'ALWAYS compute $[A^+]_{\\text{mix}} = C_1 V_1/(V_1+V_2)$ and $[B^-]_{\\text{mix}} = C_2 V_2/(V_1+V_2)$ BEFORE evaluating $Q_{sp} > K_{sp}$!',
    trapScenario: 'Equal-volume mixing borderline checks where initial $C_1 C_2 > K_{sp}$ yet $C_1 C_2/4 < K_{sp}$.',
  },
  {
    id: 'trap-25',
    category: 'Solubility & pH',
    severity: 'high',
    title: 'Thinking Acid Boosts AgCl or BaSO4 Solubility Like CaF2 / ZnS',
    description:
      'HCl or HNO3 dissolves a sparingly soluble salt ONLY if free $\\mathrm{H^+}$ consumes the released anion to pull dissolution forward.',
    wrongAssumption: 'Lowering $\\mathrm{pH}$ raises solubility of EVERY sparingly soluble salt including $\\mathrm{AgCl}$ and $\\mathrm{BaSO_4}$.',
    correctRule: 'Since $\\mathrm{HCl}$ and $\\mathrm{HNO_3/HSO_4^-}$ ($K_{a1}$ strong) stay ionized, $\\mathrm{AgCl, AgBr, BaSO_4}$ show virtually NO acid boost; ONLY weak-acid anions ($\\mathrm{F^-, S^{2-}, CO_3^{2-}, OH^-}$) gain enhanced solubility in acid!',
    trapScenario: 'Identify which precipitates dissolve completely in dilute mineral acid vs aqueous $\\mathrm{NH_3}$.',
  },
];

export const NUMERICAL_TESTS: VerifiedTestCase[] = [
  {
    id: 'test-01',
    title: 'Piston Expansion Above Liquid Water (Does All Liquid Evaporate?)',
    module: '1 • Physical & Kp/Kc',
    given: '$0.05\\text{ mol}$ liquid water sits inside a piston at $27^\\circ\\text{C}$ ($P_{\\text{vap}} = 0.036\\text{ bar}$). Volume expands to $10\\text{ L}$ ($R=0.08314\\text{ L}\\cdot\\text{bar}$). Find final $P$.',
    formula: String.raw`n_{\text{vap,max}} = \frac{P_{\text{vap}}(T)\,V_2}{R\,T} \quad\text{vs}\quad n_{\text{total}}`,
    calculation: String.raw`n_{\text{vap,max}} = \frac{0.036 \times 10}{0.08314 \times 300} = 0.0144\text{ mol} < 0.05\text{ mol} \implies 0.0356\text{ mol liquid stays intact!}`,
    result: 'Final pressure stays locked at $P = 0.036\\text{ bar}$ ($P_{\\text{vap}}$ invariant!)',
    unit: '$\\mathrm{bar}$',
    keyTakeaway: 'Always check whether $n_{\\text{total}}$ suffices to saturate $V_2$ before locking $P = P_{\\text{vap}}(T)$.',
  },
  {
    id: 'test-02',
    title: 'Combining Equilibrium Equations to Compute K_net',
    module: '1 • Physical & Kp/Kc',
    given: 'At $T$, $\\mathrm{N_2+O_2 \\rightleftharpoons 2NO}$ ($K_1 = 4.0\\times 10^{-31}$) and $\\mathrm{2NH_3 \\rightleftharpoons N_2+3H_2}$ ($K_2 = 2.5\\times 10^{-9}$). Find $K$ for $\\mathrm{NH_3 + \\frac{1}{2}O_2 + \\dots}$ -> compute $K$ for $\\mathrm{NO + \\frac{5}{2}H_2 \\rightleftharpoons NH_3 + H_2O}$? Wait simpler: $\\mathrm{2NH_3 + O_2 \\rightleftharpoons 2NO + 3H_2}$.',
    formula: String.raw`K_{\text{net}} = K_1 \times K_2`,
    calculation: String.raw`(\mathrm{N_2+O_2 \rightleftharpoons 2NO}) + (\mathrm{2NH_3 \rightleftharpoons N_2+3H_2}) \implies K_{\text{net}} = (4.0\times 10^{-31})(2.5\times 10^{-9}) = 1.0\times 10^{-39}`,
    result: '$K_{\\text{net}} = 1.0\\times 10^{-39}$ (and halved equation gives $\\sqrt{10^{-39}} = 3.16\\times 10^{-20}$)',
    unit: 'Dimensionless',
    keyTakeaway: 'Summing steps multiplies equilibrium constants; halving stoichiometry takes the square root.',
  },
  {
    id: 'test-03',
    title: 'Kp from Kc for Haber Ammonia Synthesis at 500 K',
    module: '1 • Physical & Kp/Kc',
    given: 'At $500\\text{ K}$, $\\mathrm{N_2}(g) + 3\\mathrm{H_2}(g) \\rightleftharpoons 2\\mathrm{NH_3}(g)$ has $K_c = 6.0\\times 10^{-2}\\;\\mathrm{M^{-2}}$ ($R = 0.08314\\text{ L}\\cdot\\text{bar mol}^{-1}\\text{K}^{-1}$).',
    formula: String.raw`K_p = K_c\,(RT)^{\Delta n_g} \qquad (\Delta n_g = 2 - (1+3) = -2)`,
    calculation: String.raw`RT = 0.08314 \times 500 = 41.57\text{ bar M}^{-1};\qquad K_p = 0.060 \times (41.57)^{-2} = \frac{0.060}{1728.1} = 3.47\times 10^{-5}\text{ bar}^{-2}`,
    result: '$K_p = 3.47\\times 10^{-5}\\text{ bar}^{-2}$ ($\\ll K_c$)',
    unit: '$\\mathrm{bar^{-2}}$',
    keyTakeaway: 'Negative $\\Delta n_g = -2$ places $(RT)^2$ in the denominator, making $K_p$ over $1700\\times$ smaller than $K_c$!',
  },
  {
    id: 'test-04',
    title: 'NH4HS(s) Decomposition into Vacuum vs Pre-Filled NH3 Flask',
    module: '2 • Homo/Hetero & ICE',
    given: 'At $298\\text{ K}$, $\\mathrm{NH_4HS}(s) \\rightleftharpoons \\mathrm{NH_3}(g) + \\mathrm{H_2S}(g)$ has $K_p = 0.090\\text{ bar}^2$. Find $P_{\\text{tot}}$ starting from (a) vacuum, (b) $0.80\\text{ bar }\\mathrm{NH_3}$.',
    formula: String.raw`(a)\;P_{\mathrm{NH_3}}=P_{\mathrm{H_2S}}=p \implies p^2=K_p;\qquad (b)\;(0.80+x)(x)=K_p`,
    calculation: String.raw`(a)\;p=\sqrt{0.090}=0.30\text{ bar} \implies P_{\text{tot}}=0.60\text{ bar};\quad (b)\;x^2+0.80x-0.090=0 \implies (x+0.90)(x-0.10)=0 \implies x=0.10\text{ bar}`,
    result: '(a) $P_{\\text{tot}} = 0.60\\text{ bar}$; (b) $P_{\\text{tot}} = 0.80 + 2(0.10) = 1.00\\text{ bar}$ ($P_{\\mathrm{H_2S}}=0.10$)',
    unit: '$\\mathrm{bar}$',
    keyTakeaway: 'Initial $\\mathrm{NH_3}$ cuts decomposed $\\mathrm{H_2S}$ threefold via common-ion pressure shift while $(0.90)(0.10) = 0.090$ preserves $K_p$!',
  },
  {
    id: 'test-05',
    title: 'Degree of Dissociation α & Kp of PCl5 at 2 bar Total Pressure',
    module: '2 • Homo/Hetero & ICE',
    given: 'At $500\\text{ K}$ and $P = 2.0\\text{ bar}$, $\\mathrm{PCl_5}(g) \\rightleftharpoons \\mathrm{PCl_3}(g) + \\mathrm{Cl_2}(g)$ shows $D_{\\text{obs}} = 69.5$ ($M_{\\mathrm{PCl_5}} = 208.5\\text{ g mol}^{-1} \\implies D_{\\text{th}} = 104.25$). Find $\\alpha$ and $K_p$.',
    formula: String.raw`\alpha = \frac{D_{\text{th}} - D_{\text{obs}}}{(2 - 1)D_{\text{obs}}} \qquad K_p = \frac{\alpha^2 P}{1 - \alpha^2}`,
    calculation: String.raw`\alpha = \frac{104.25 - 69.5}{69.5} = \frac{34.75}{69.5} = 0.50\;\;(50\%);\qquad K_p = \frac{(0.50)^2 (2.0)}{1 - 0.25} = \frac{0.50}{0.75} = 0.667\text{ bar}`,
    result: '$\\alpha = 0.50$ ($50\\%$), $K_p = 0.667\\text{ bar}$',
    unit: '$\\mathrm{bar}$',
    keyTakeaway: 'When $D_{\\text{obs}} = \\frac{2}{3} D_{\\text{th}}$ for a $1 \\to 2$ split, $\\alpha$ hits exact $0.50$!',
  },
  {
    id: 'test-06',
    title: 'Reaction Direction from Instantaneous ΔG = RT ln(Q/K)',
    module: '3 • Q/K, ΔG & Factors',
    given: 'For $\\mathrm{2SO_2 + O_2 \\rightleftharpoons 2SO_3}$ at $1000\\text{ K}$, $K_p = 3.5\\text{ bar}^{-1}$. Current pressures are $P_{\\mathrm{SO_2}}=0.5, P_{\\mathrm{O_2}}=0.5, P_{\\mathrm{SO_3}}=1.0\\text{ bar}$. Predict shift and $\\Delta_r G$.',
    formula: String.raw`Q_p = \frac{P_{\mathrm{SO_3}}^2}{P_{\mathrm{SO_2}}^2 P_{\mathrm{O_2}}} \qquad \Delta_r G = RT\ln\frac{Q_p}{K_p}`,
    calculation: String.raw`Q_p = \frac{1.0^2}{(0.5)^2(0.5)} = 8.0 > K_p\,(3.5) \implies \text{Reverse } (\leftarrow);\quad \Delta_r G = +8.314(1000)\ln(8/3.5) = +6.87\text{ kJ mol}^{-1}`,
    result: '$Q_p = 8.0 > 3.5 \\implies$ shifts REVERSE ($\\Delta_r G = +6.87\\text{ kJ mol}^{-1} > 0$)',
    unit: '$\\mathrm{kJ\\,mol^{-1}}$',
    keyTakeaway: 'Any $Q > K$ forces $\\ln(Q/K) > 0 \\implies \\Delta_r G > 0$, pushing reaction cleanly reverse until $Q=K$.',
  },
  {
    id: 'test-07',
    title: 'Water Neutral pH at 60 °C vs Unbuffered Test Solution Classification',
    module: '4 • Acids, Bases & Kw',
    given: 'At $60^\\circ\\text{C}$, $K_w = 9.6\\times 10^{-14}$. Find neutral $\\mathrm{pH}$ and classify a sample at $60^\\circ\\text{C}$ having $\\mathrm{pH} = 6.80$ ($\\log 9.6 = 0.98$).',
    formula: String.raw`\mathrm{p}K_w = -\log_{10} K_w \qquad \mathrm{pH}_{\text{neutral}} = \frac{1}{2}\mathrm{p}K_w`,
    calculation: String.raw`\mathrm{p}K_w = 14 - 0.98 = 13.02 \implies \mathrm{pH}_{\text{neutral}} = 6.51;\qquad \mathrm{pH} = 6.80 > 6.51 \implies [\mathrm{OH^-}] > [\mathrm{H^+}]`,
    result: 'Neutral $\\mathrm{pH} = 6.51$; the $\\mathrm{pH}\\,6.80$ water at $60^\\circ\\text{C}$ is BASIC!',
    unit: 'pH / Nature',
    keyTakeaway: 'At $60^\\circ\\text{C}$, $\\mathrm{pH}\\,6.80$ has $[\\mathrm{H^+}]=1.6\\times 10^{-7}$ vs $[\\mathrm{OH^-}]=6.0\\times 10^{-7}$, making it clearly alkaline!',
  },
  {
    id: 'test-08',
    title: 'Exact Charge-Balance pH of Ultra-Dilute 10⁻⁷ M & 10⁻⁸ M HCl',
    module: '4 • Acids, Bases & Kw',
    given: 'Aqueous $\\mathrm{HCl}$ solutions at $25^\\circ\\text{C}$ ($K_w = 1.0\\times 10^{-14}$) of $C = 10^{-7}\\text{ M}$ and $C = 10^{-8}\\text{ M}$.',
    formula: String.raw`[\mathrm{H^+}] = \frac{C + \sqrt{C^2 + 4K_w}}{2}`,
    calculation: String.raw`10^{-7}\text{ M}: \frac{1 + \sqrt{5}}{2}\times 10^{-7} = 1.618\times 10^{-7} \implies \mathrm{pH}=6.79;\quad 10^{-8}\text{ M}: \frac{0.1 + \sqrt{4.01}}{2}\times 10^{-7} = 1.051\times 10^{-7} \implies \mathrm{pH}=6.98`,
    result: '$\\mathrm{pH}(10^{-7}\\text{ M}) = 6.79$ and $\\mathrm{pH}(10^{-8}\\text{ M}) = 6.98$',
    unit: 'pH units',
    keyTakeaway: 'Golden ratio $\\phi = (1+\\sqrt{5})/2 = 1.618$ fixes exact $10^{-7}\\text{ M HCl}$ at $\\mathrm{pH} = 6.791$!',
  },
  {
    id: 'test-09',
    title: 'Equal-Volume Mixture pH of pH 2 HCl + pH 12 NaOH vs pH 2 HCl + pH 4 HNO3',
    module: '4 • Acids, Bases & Kw',
    given: '(a) $50\\text{ mL }\\mathrm{HCl}\\;(\\mathrm{pH}=2) + 50\\text{ mL }\\mathrm{HNO_3}\\;(\\mathrm{pH}=4)$; (b) $50\\text{ mL }\\mathrm{HCl}\\;(\\mathrm{pH}=2) + 50\\text{ mL }\\mathrm{NaOH}\\;(\\mathrm{pH}=11)$.',
    formula: String.raw`[\mathrm{H^+}]_{\text{mix}} = \frac{n_{\mathrm{H^+}} - n_{\mathrm{OH^-}}}{V_{\text{total}}}`,
    calculation: String.raw`(a)\;\frac{10^{-2}+10^{-4}}{2} = 5.05\times 10^{-3} \implies \mathrm{pH} = 2.30;\qquad (b)\;\frac{10^{-2}-10^{-3}}{2} = 4.5\times 10^{-3} \implies \mathrm{pH} = 2.35`,
    result: '(a) $\\mathrm{pH} = 2.30$; (b) $\\mathrm{pH} = 2.35$',
    unit: 'pH units',
    keyTakeaway: 'Never average pHs ($\\frac{2+4}{2}=3$ or $\\frac{2+11}{2}=6.5$)—ALWAYS convert back to molar $\\mathrm{H^+}$/$\\mathrm{OH^-}$ first!',
  },
  {
    id: 'test-10',
    title: 'Ostwald Validity Test: 0.01 M Formic Acid (Quadratic vs √KaC)',
    module: '5 • Ionization & Salts',
    given: '$0.01\\text{ M }\\mathrm{HCOOH}$ ($K_a = 1.8\\times 10^{-4}$ at $298\\text{ K}$). Compare $\\sqrt{K_a C}$ against exact quadratic $\\mathrm{pH}$.',
    formula: String.raw`\alpha_{\text{est}} = \sqrt{\frac{K_a}{C}} \qquad [\mathrm{H^+}]_{\text{exact}} = \frac{-K_a + \sqrt{K_a^2 + 4K_a C}}{2}`,
    calculation: String.raw`\alpha_{\text{est}} = \sqrt{0.018} = 13.4\% > 5\%;\qquad [\mathrm{H^+}]_{\text{exact}} = \frac{-1.8\times 10^{-4} + \sqrt{3.24\times 10^{-8} + 7.2\times 10^{-6}}}{2} = 1.255\times 10^{-3}\text{ M}`,
    result: '$[\\mathrm{H^+}] = 1.26\\times 10^{-3}\\text{ M}$ ($\\mathrm{pH} = 2.90$, vs naive $2.87$)',
    unit: '$\\mathrm{M},\\;\\mathrm{pH}$',
    keyTakeaway: 'Notice $13.4\\% > 5\\%$ triggers exact quadratic automatically—even faster for $K_a/C \\sim 0.018$.',
  },
  {
    id: 'test-11',
    title: 'Exact Proton Concentration of 0.1 M H2SO4 (Coupled Step 2)',
    module: '5 • Ionization & Salts',
    given: '$C = 0.10\\text{ M }\\mathrm{H_2SO_4}$ where Step 1 is $100\\%$ strong ($0.10\\text{ M }\\mathrm{H^+} + 0.10\\text{ M }\\mathrm{HSO_4^-}$) and $K_{a2} = 1.2\\times 10^{-2}$. Find total $[\\mathrm{H^+}]$.',
    formula: String.raw`K_{a2} = \frac{(0.10 + x)\,x}{0.10 - x} \implies x^2 + (0.10 + K_{a2})x - 0.10\,K_{a2} = 0`,
    calculation: String.raw`x^2 + 0.112x - 0.0012 = 0 \implies x = \frac{-0.112 + \sqrt{0.01254 + 0.0048}}{2} = 0.0098\text{ M} \implies [\mathrm{H^+}] = 0.1098\text{ M}`,
    result: '$[\\mathrm{H^+}] \\approx 0.110\\text{ M}$ ($\\mathrm{pH} = 0.96$, NOT $0.70$!)',
    unit: '$\\mathrm{M}$',
    keyTakeaway: 'Common $0.10\\text{ M }\\mathrm{H^+}$ suppresses $\\mathrm{HSO_4^-}$ dissociation down to only $\\sim 10\\%$ ($0.010\\text{ M}$)!',
  },
  {
    id: 'test-12',
    title: 'Sulfide Ion [S²⁻] Suppression in 0.1 M H2S + 0.2 M HCl (Group II Ppt)',
    module: '5 • Ionization & Salts',
    given: 'Saturated $0.1\\text{ M }\\mathrm{H_2S}$ ($K_{a1} = 1.0\\times 10^{-7}$, $K_{a2} = 1.2\\times 10^{-13}$) acidified to $0.20\\text{ M HCl}$. Find $[\\mathrm{S^{2-}}]$.',
    formula: String.raw`K_{a1} K_{a2} = \frac{[\mathrm{H^+}]^2[\mathrm{S^{2-}}]}{[\mathrm{H_2S}]}`,
    calculation: String.raw`1.2\times 10^{-20} = \frac{(0.20)^2 [\mathrm{S^{2-}}]}{0.10} \implies [\mathrm{S^{2-}}] = \frac{1.2\times 10^{-21}}{0.04} = 3.0\times 10^{-20}\text{ M}`,
    result: '$[\\mathrm{S^{2-}}] = 3.0\\times 10^{-20}\\text{ M}$ (low enough to block $\\mathrm{ZnS}$, $K_{sp}=10^{-21}$, from precipitating!)',
    unit: '$\\mathrm{M}$',
    keyTakeaway: 'Group IV $\\mathrm{ZnS}$ stays soluble in acidic $\\mathrm{H_2S}$ ($Q_{sp} = 0.1\\times 3\\times 10^{-20} = 3\\times 10^{-21}$? Note $[\\mathrm{Zn^{2+}}] = 0.01\\text{ M} \\implies Q_{sp} = 3\\times 10^{-22} < K_{sp}$), whereas Group II $\\mathrm{CuS}$ ($10^{-36}$) drops cleanly!',
  },
  {
    id: 'test-13',
    title: 'Four-Class Salt Comparison: 0.1 M CH3COONa, NH4Cl & CH3COONH4 (pH + h)',
    module: '5 • Ionization & Salts',
    given: 'At $298\\text{ K}$, $\\mathrm{p}K_a(\\mathrm{CH_3COOH}) = 4.74$, $\\mathrm{p}K_b(\\mathrm{NH_3}) = 4.74$, salt concentration $C = 0.10\\text{ M}$. Find pH of all three.',
    formula: String.raw`\mathrm{WASB}:\frac{14+4.74+\log C}{2}\quad|\quad \mathrm{SAWB}:\frac{14-4.74-\log C}{2}\quad|\quad \mathrm{WAWB}:\frac{14+4.74-4.74}{2}`,
    calculation: String.raw`\mathrm{NaOAc}: \frac{18.74-1}{2}=8.87;\quad \mathrm{NH_4Cl}: \frac{9.26+1}{2}=5.13;\quad \mathrm{NH_4OAc}: \frac{14+4.74-4.74}{2}=7.00`,
    result: '$8.87$ (Basic), $5.13$ (Acidic), $7.00$ (Neutral, invariant on dilution)',
    unit: 'pH units',
    keyTakeaway: 'Notice symmetry ($7.00 \\pm 1.87$): equal $\\mathrm{p}K_a = \\mathrm{p}K_b = 4.74$ mirrors WASB and SAWB evenly around $7.00$!',
  },
  {
    id: 'test-14',
    title: 'In-Situ Partial Neutralization Buffer + Equivalence Switch Test',
    module: '6 • Buffers & Titrations',
    given: '$50\\text{ mL}$ of $0.20\\text{ M }\\mathrm{CH_3COOH}$ ($\\mathrm{p}K_a = 4.74$) titrated with $0.20\\text{ M NaOH}$: find pH after (a) $25\\text{ mL}$, (b) $50\\text{ mL}$ NaOH.',
    formula: String.raw`(a)\;\text{Buffer: }\mathrm{pH}=\mathrm{p}K_a+\log\frac{n_{\mathrm{A^-}}}{n_{\mathrm{HA}}};\qquad (b)\;\text{Equiv Salt: }C_{\text{salt}} = \frac{n_{\text{salt}}}{V_{\text{tot}}}`,
    calculation: String.raw`(a)\;10\text{ mmol HA}+5\text{ mmol OH}^- \to 5\text{ mmol HA}+5\text{ mmol A}^- \implies \mathrm{pH}=4.74;\quad (b)\;V_{\text{tot}}=100\text{ mL},\;C_{\text{salt}}=0.10\text{ M} \implies \mathrm{pH}=8.87`,
    result: '(a) $\\mathrm{pH} = 4.74$ (Max buffer capacity!); (b) $\\mathrm{pH} = 8.87$ (Phenolphthalein)',
    unit: 'pH units',
    keyTakeaway: 'Half-neutralization hits exact $\\mathrm{p}K_a$; full neutralization switches from Henderson–Hasselbalch to WASB salt hydrolysis!',
  },
  {
    id: 'test-15',
    title: 'Divalent Conjugate Buffer: Ca(CH3COO)2 + HCl Spike Resistance',
    module: '6 • Buffers & Titrations',
    given: 'Buffer has $1.0\\text{ L}$ containing $0.10\\text{ mol }\\mathrm{CH_3COOH}$ ($\\mathrm{p}K_a = 4.74$) + $0.05\\text{ mol }\\mathrm{Ca(CH_3COO)_2}$. Add $0.02\\text{ mol HCl}$. Find initial and final pH ($\\log 2=0.301, \\log 1.5=0.176$).',
    formula: String.raw`\mathrm{Ca(OAc)_2} \to 2\,\mathrm{OAc^-}\;(0.10\text{ mol});\qquad \mathrm{pH}_{\text{after}} = \mathrm{p}K_a + \log_{10}\frac{n_{\mathrm{A^-}} - 0.02}{n_{\mathrm{HA}} + 0.02}`,
    calculation: String.raw`\mathrm{pH}_0 = 4.74 + \log(0.10/0.10) = 4.74;\qquad \mathrm{pH}_{\text{after}} = 4.74 + \log_{10}\left(\frac{0.08}{0.12}\right) = 4.74 - 0.176 = 4.56`,
    result: '$4.74 \\to 4.56$ (only $\\Delta\\mathrm{pH} = -0.18$ vs pure water $\\mathrm{pH}\\,1.70$!)',
    unit: 'pH units',
    keyTakeaway: 'Wait for stoichiometric multiplier $2$ on $\\mathrm{Ca(CH_3COO)_2}$ before entering Henderson–Hasselbalch!',
  },
  {
    id: 'test-16',
    title: 'Warder Double-Indicator Titration (NaOH + Na2CO3 Mixture with HCl)',
    module: '6 • Buffers & Titrations',
    given: '$25\\text{ mL}$ of an alkaline mix requires $15.0\\text{ mL}$ of $0.10\\text{ M HCl}$ to Phenolphthalein endpoint ($V_1$), plus an extra $5.0\\text{ mL}$ ($V_2$) to reach Methyl Orange endpoint. Find $\\mathrm{mmol}$ of $\\mathrm{NaOH}$ and $\\mathrm{Na_2CO_3}$.',
    formula: String.raw`n_{\mathrm{Na_2CO_3}} = M_{\mathrm{HCl}}\,V_2 \qquad n_{\mathrm{NaOH}} = M_{\mathrm{HCl}}\,(V_1 - V_2)`,
    calculation: String.raw`n_{\mathrm{Na_2CO_3}} = 0.10 \times 5.0 = 0.50\text{ mmol};\qquad n_{\mathrm{NaOH}} = 0.10 \times (15.0 - 5.0) = 1.00\text{ mmol}`,
    result: '$1.00\\text{ mmol NaOH}$ and $0.50\\text{ mmol }\\mathrm{Na_2CO_3}$',
    unit: 'mmol',
    keyTakeaway: 'Between $V_1$ and $V_2$, only $\\mathrm{HCO_3^- \\to H_2CO_3}$ occurs—so $V_2$ equals HALF-total carbonate ($\\mathrm{mmol\\,CO_3^{2-}}$ identically)!',
  },
  {
    id: 'test-17',
    title: 'Molar Solubility Comparison: AgCl vs Ag2CrO4 Paradox',
    module: '7 • Solubility & Ksp',
    given: 'At $298\\text{ K}$, $K_{sp}(\\mathrm{AgCl}) = 1.8\\times 10^{-10}$ ($1:1$) and $K_{sp}(\\mathrm{Ag_2CrO_4}) = 1.1\\times 10^{-12}$ ($2:1$). Compare molar solubilities $s$.',
    formula: String.raw`s(\mathrm{AgCl}) = \sqrt{K_{sp}} \qquad\text{vs}\qquad s(\mathrm{Ag_2CrO_4}) = \left(\frac{K_{sp}}{4}\right)^{1/3}`,
    calculation: String.raw`s(\mathrm{AgCl}) = 1.34\times 10^{-5}\text{ M};\qquad s(\mathrm{Ag_2CrO_4}) = \left(2.75\times 10^{-13}\right)^{1/3} = 6.50\times 10^{-5}\text{ M}`,
    result: '$s(\\mathrm{Ag_2CrO_4}) = 6.50\\times 10^{-5}\\text{ M}$ is $4.85\\times$ higher than $s(\\mathrm{AgCl})$!',
    unit: '$\\mathrm{M}$',
    keyTakeaway: 'Never declare $\\mathrm{AgCl}$ more soluble from $10^{-10} > 10^{-12}$—cube root vs square root flips the order!',
  },
  {
    id: 'test-18',
    title: 'Equal-Volume Mixing Qsp Check (Volume Dilution Saves From Precipitate?)',
    module: '7 • Solubility & Ksp',
    given: 'Mix $100\\text{ mL}$ of $2.0\\times 10^{-5}\\text{ M }\\mathrm{AgNO_3}$ with $100\\text{ mL}$ of $2.0\\times 10^{-5}\\text{ M NaCl}$ ($K_{sp}(\\mathrm{AgCl}) = 1.8\\times 10^{-10}$). Will $\\mathrm{AgCl}(s)$ precipitate?',
    formula: String.raw`[\mathrm{Ag^+}]_{\text{mix}} = \frac{C_1 V_1}{V_1 + V_2} \qquad Q_{sp} = [\mathrm{Ag^+}]_{\text{mix}}[\mathrm{Cl^-}]_{\text{mix}}`,
    calculation: String.raw`[\mathrm{Ag^+}]_{\text{mix}} = [\mathrm{Cl^-}]_{\text{mix}} = 1.0\times 10^{-5}\text{ M} \implies Q_{sp} = (1.0\times 10^{-5})^2 = 1.0\times 10^{-10} < 1.8\times 10^{-10}`,
    result: 'NO precipitate ($Q_{sp} = 1.0\\times 10^{-10} < K_{sp}$ after halving!)',
    unit: '$\\mathrm{M^2}$',
    keyTakeaway: 'Halving both ions divides $Q_{sp}$ by $4$, turning an apparent $4\\times 10^{-10}$ precipitate into a clear solution!',
  },
  {
    id: 'test-19',
    title: 'Common-Ion Suppression of Ni(OH)2 in 0.10 M NaOH (NCERT Classic)',
    module: '7 • Solubility & Ksp',
    given: 'Determine molar solubility $s\'$ of $\\mathrm{Ni(OH)_2}(s)$ ($K_{sp} = 2.0\\times 10^{-15}$) inside $0.10\\text{ M NaOH}$ solution.',
    formula: String.raw`K_{sp} = [\mathrm{Ni^{2+}}][\mathrm{OH^-}]^2 = s'(0.10 + 2s')^2 \approx s'(0.10)^2`,
    calculation: String.raw`s' = \frac{2.0\times 10^{-15}}{(0.10)^2} = \frac{2.0\times 10^{-15}}{10^{-2}} = 2.0\times 10^{-13}\text{ M}\;\;(\text{vs pure water } 7.9\times 10^{-6}\text{ M})`,
    result: '$s\' = 2.0\\times 10^{-13}\\text{ M}$ (suppressed nearly $4\\times 10^7$-fold!)',
    unit: '$\\mathrm{M}$',
    keyTakeaway: 'Check $2s\' = 4\\times 10^{-13} \\ll 0.10\\text{ M}$, validating $(0.10+2s\')^2 \\approx 0.01$ cleanly!',
  },
  {
    id: 'test-20',
    title: 'Simultaneous Water Solubility of Two 1:1 Salts Sharing Ag+',
    module: '7 • Solubility & Ksp',
    given: 'Solid $\\mathrm{AgCl}$ ($K_{sp1} = 1.8\\times 10^{-10}$) and solid $\\mathrm{AgSCN}$ ($K_{sp2} = 1.1\\times 10^{-12}$) saturate pure water simultaneously. Find $[\\mathrm{Ag^+}], [\\mathrm{Cl^-}], [\\mathrm{SCN^-}]$.',
    formula: String.raw`[\mathrm{Ag^+}] = [\mathrm{Cl^-}] + [\mathrm{SCN^-}] \implies [\mathrm{Ag^+}] = \sqrt{K_{sp1} + K_{sp2}}`,
    calculation: String.raw`[\mathrm{Ag^+}] = \sqrt{1.8\times 10^{-10} + 0.011\times 10^{-10}} = 1.346\times 10^{-5}\text{ M};\quad [\mathrm{SCN^-}] = \frac{1.1\times 10^{-12}}{1.346\times 10^{-5}} = 8.17\times 10^{-8}\text{ M}`,
    result: '$[\\mathrm{Ag^+}]=1.35\\times 10^{-5}$, $[\\mathrm{Cl^-}]=1.34\\times 10^{-5}$, $[\\mathrm{SCN^-}]=8.17\\times 10^{-8}\\text{ M}$',
    unit: '$\\mathrm{M}$',
    keyTakeaway: 'More soluble $\\mathrm{AgCl}$ controls $[\\mathrm{Ag^+}]$, suppressing $\\mathrm{AgSCN}$ solubility from $1.05\\times 10^{-6}$ down to $8.2\\times 10^{-8}\\text{ M}$!',
  },
];
