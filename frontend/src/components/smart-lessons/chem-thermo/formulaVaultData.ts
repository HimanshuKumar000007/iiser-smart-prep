// =======================================================================
// IISER SmartPrep — Chemical Thermodynamics
// Premium Formula Vault Data Repository
// Chemistry • NCERT Class 11 Unit 6 (Ch 07) • IISER IAT / JEE Advanced Syllabus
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
    title: 'Thermodynamic Terms & Process Classes',
    shortTitle: 'Thermo Terms',
    cardCount: 4,
    icon: 'Compass',
    accent: 'cyan',
  },
  {
    id: 'm02',
    number: 2,
    title: 'Measurement of ΔU and ΔH (First Law & Gas Work)',
    shortTitle: 'ΔU, ΔH & Work',
    cardCount: 6,
    icon: 'Gauge',
    accent: 'emerald',
  },
  {
    id: 'm03',
    number: 3,
    title: 'Calorimetry (Bomb, Coffee-Cup & Mixtures)',
    shortTitle: 'Calorimetry',
    cardCount: 4,
    icon: 'Flame',
    accent: 'amber',
  },
  {
    id: 'm04',
    number: 4,
    title: 'Reaction Enthalpy (Δ_rH°, Formation, Combustion & Kirchhoff)',
    shortTitle: 'Reaction Enthalpy',
    cardCount: 5,
    icon: 'Sigma',
    accent: 'purple',
  },
  {
    id: 'm05',
    number: 5,
    title: 'Enthalpies for Different Types of Reactions (Hess & Cycles)',
    shortTitle: 'Hess & Cycles',
    cardCount: 6,
    icon: 'Layers',
    accent: 'rose',
  },
  {
    id: 'm06',
    number: 6,
    title: 'Spontaneity, Entropy & Second/Third Laws',
    shortTitle: 'Entropy & 2nd Law',
    cardCount: 6,
    icon: 'Shuffle',
    accent: 'indigo',
  },
  {
    id: 'm07',
    number: 7,
    title: 'Gibbs Energy Change, Equilibrium & Van ’t Hoff Law',
    shortTitle: 'Gibbs & Equilibrium',
    cardCount: 6,
    icon: 'Scale',
    accent: 'teal',
  },
];

export const SEARCH_CHIPS: string[] = [
  'Intensive',
  'First Law',
  'IUPAC Work',
  'Isothermal',
  'Adiabatic',
  'Free Expansion',
  'Bomb Calorimeter',
  'Coffee-Cup',
  'Delta H = Delta U',
  'Mayer',
  'Kirchhoff',
  'Reference State',
  'Hess Law',
  'Bond Enthalpy',
  'Resonance Energy',
  'Born-Haber',
  'Neutralization',
  'HF Anomaly',
  'Hydration',
  'Second Law',
  'Trouton Rule',
  'Third Law',
  'Residual Entropy',
  'Carnot',
  'Gibbs Quadrants',
  'T*',
  'Delta G0',
  '5.71 kJ',
  'Van t Hoff',
  'Ellingham',
];

export const FORMULA_VAULT_CARDS: VaultEntry[] = [
  // =====================================================================
  // MODULE 1: THERMODYNAMIC TERMS & PROCESS CLASSES (4 Cards)
  // =====================================================================
  {
    id: 'ch7-m01-01',
    chapterId: 7,
    moduleId: 1,
    category: 'Thermodynamic Terms',
    title: 'System, Surroundings & Boundary Exchange Classification',
    latex: String.raw`\text{Universe} = \text{System} + \text{Surroundings} \quad\Big|\quad \text{Open: }\Delta m,\,\Delta E \neq 0 \quad|\quad \text{Closed: }\Delta m = 0,\;\Delta E \neq 0 \quad|\quad \text{Isolated: }\Delta m = 0,\;\Delta E = 0`,
    description:
      'Thermodynamics divides the universe across a real or imaginary boundary: an open system exchanges both matter and energy (open beaker, living cell); a closed system blocks matter while allowing heat/work through diathermal or movable walls (sealed bomb/ampoule); an isolated system blocks both matter and energy (sealed insulated thermos flask).',
    variables: [
      { symbol: String.raw`\text{Diathermal Wall}`, meaning: 'Conducting wall allowing thermal heat flow ($q \\neq 0$)', unit: 'Heat permeable' },
      { symbol: String.raw`\text{Adiabatic Wall}`, meaning: 'Thermally insulated wall enforcing zero heat exchange ($q = 0$)', unit: 'Thermally sealed' },
    ],
    validity: [
      'Even a rigid sealed calorimeter with an electrical stirrer is ONLY closed/adiabatic if work enters, never truly isolated unless $w=0$ and $q=0$',
      'Earth functions mostly as a closed system for bulk matter but open for solar/radiative energy',
    ],
    examApplication:
      'Sets physical constraints ($q=0$, $w=0$, or $\\Delta m=0$) cleanly in bomb vessels, Dewar flasks, and piston cylinders.',
    iiserTips:
      'A chemical reaction inside a rigid sealed thermos (adiabatic + rigid) exchanges ZERO heat ($q=0$) and ZERO $PV$ work ($w=0$), forcing $\\Delta U = 0$ even as internal $T$ or $P$ changes!',
    commonTrap:
      'Calling an insulated thermos undergoing an exothermic neutralization $\\Delta T = 0$—adiabatic means $q = 0$, NOT constant temperature ($\\Delta T \\neq 0$)!',
    crossRefs: ['ch7-m02-01', 'ch7-m03-01'],
    isHighYield: false,
  },
  {
    id: 'ch7-m01-02',
    chapterId: 7,
    moduleId: 1,
    category: 'Thermodynamic Terms',
    title: 'State Functions vs Path Functions & Cyclic Integrals',
    latex: String.raw`\oint dX = 0 \;\;(\text{State: } U,\,H,\,S,\,G,\,T,\,P,\,V) \qquad\text{vs}\qquad \oint \delta Y \neq 0 \;\;(\text{Path: } q,\,w) \qquad\Big|\quad q + w = \Delta U\text{ (State)}`,
    description:
      'A state function depends solely on the initial and final equilibrium states and never on the route taken (exact differential $dX$); a path function ($q, w$, heat capacity $C_{\\text{process}}$) depends explicitly on the thermodynamic path (inexact $\\delta q, \\delta w$).',
    variables: [
      { symbol: String.raw`U, H, S, G, A`, meaning: 'Core thermodynamic state potentials (cyclic integral identically vanishes)', unit: 'State variables' },
      { symbol: String.raw`q, w`, meaning: 'Energy in transit during a process (NEVER write $\\Delta q$ or $\\Delta w$)', unit: 'Path integrals' },
    ],
    validity: [
      'Special path exceptions where $q$ behaves like a state function: constant $V$ ($q_V = \\Delta U$) and constant $P$ ($q_P = \\Delta H$)',
      'Because $U$ is a state function, $(q + w)$ is strictly path-independent even though $q$ and $w$ vary wildly between reversible and irreversible paths!',
    ],
    examApplication:
      'Favorite conceptual MCQ testing whether $(q+w)$, $q/T_{\\text{rev}}$, $w_{\\text{adiab}}$, or $\\oint dq$ depend on path.',
    iiserTips:
      'Two famous state-like combinations built from path quantities: (1) $q + w = \\Delta U$, (2) $\\delta q_{\\text{rev}}/T = dS$, and (3) adiabatic work $w_{\\text{adiab}} = \\Delta U$ (when $q=0$)!',
    commonTrap:
      'Calling $q_P$ or $w_{\\text{adiab}}$ unconstrained path functions—under their fixed constraint ($P=\\text{const}$ or $q=0$), their numerical values equal state changes $\\Delta H$ and $\\Delta U$!',
    crossRefs: ['ch7-m02-01', 'ch7-m06-01'],
    isHighYield: true,
  },
  {
    id: 'ch7-m01-03',
    chapterId: 7,
    moduleId: 1,
    category: 'Thermodynamic Terms',
    title: 'Extensive vs Intensive Properties & Ratio Composition Rules',
    latex: String.raw`\frac{\text{Extensive}_1}{\text{Extensive}_2} = \text{Intensive}\quad\Big|\quad C = n\,C_m\;\text{(Extensive)}\quad\text{vs}\quad C_m,\,c,\,\rho,\,T,\,P,\,E^\circ_{\text{cell}} = -\frac{\Delta G^\circ}{nF}\;\text{(Intensive)}`,
    description:
      'Extensive properties scale proportionally with system size/mass ($m, V, n, U, H, S, G, C$), whereas intensive properties remain invariant when a homogeneous system is halved ($T, P, \\rho$, concentration $M$, refractive index, surface tension, viscosity, $E^\\circ_{\\text{cell}}$).',
    variables: [
      { symbol: String.raw`C = \frac{q}{\Delta T}`, meaning: 'Total heat capacity of the sample ($\\mathrm{J\\,K^{-1}}$) $\\implies$ EXTENSIVE', unit: '$\\mathrm{J\\,K^{-1}}$' },
      { symbol: String.raw`C_m = \frac{C}{n}`, meaning: 'Molar heat capacity (ratio of two extensives) $\\implies$ INTENSIVE', unit: '$\\mathrm{J\\,mol^{-1}\\,K^{-1}}$' },
    ],
    validity: [
      'Multiplying a reaction equation by $k$ multiplies extensive $\\Delta_r H^\\circ, \\Delta_r S^\\circ, \\Delta_r G^\\circ$ by $k$, while intensive $E^\\circ_{\\text{cell}} = -\\Delta G^\\circ/(nF)$ stays unchanged!',
      'Wait on $K_{\\text{eq}}$: $K_{\\text{eq}}$ does NOT scale with sample size (intensive to system mass), yet scaling a chemical equation by $k$ raises $K_{\\text{eq}}$ to power $K^k$!',
    ],
    examApplication:
      'Spot the odd intensive/extensive property among $C$, $C_m$, $E^\\circ_{\\text{cell}}$, $\\Delta_r G^\\circ$, viscosity, and $\\Delta_r H^\\circ$.',
    iiserTips:
      'Watch $E^\\circ$ carefully in electrochemistry-thermo bridges: $2\\mathrm{H^+} + 2e^- \\to \\mathrm{H_2}$ and $4\\mathrm{H^+} + 4e^- \\to 2\\mathrm{H_2}$ have identical $E^\\circ = 0.00\\text{ V}$, even though $\\Delta G^\\circ$ doubles!',
    commonTrap:
      'Labeling Heat Capacity ($C$) as intensive (confusing it with Specific Heat $c$ or Molar Heat Capacity $C_m$) or doubling $E^\\circ_{\\text{cell}}$ when scaling reaction stoichiometry.',
    crossRefs: ['ch7-m04-01', 'ch7-m07-04'],
    isHighYield: true,
  },
  {
    id: 'ch7-m01-04',
    chapterId: 7,
    moduleId: 1,
    category: 'Thermodynamic Terms',
    title: 'Process Constraints & Reversible vs Irreversible Equilibrium',
    latex: String.raw`\text{Isothermal } (dT=0) \quad|\quad \text{Isobaric } (dP=0) \quad|\quad \text{Isochoric } (dV=0) \quad|\quad \text{Adiabatic } (\delta q=0) \quad|\quad \text{Reversible } (P_{\text{ext}} = P_{\text{int}} \pm dP)`,
    description:
      'A quasi-static reversible process shifts slowly through continuous equilibrium states ($|P_{\\text{ext}} - P_{\\text{int}}| = dP \\to 0$) so infinitesimal changes reverse its direction; real finite-step irreversible processes jump against constant $P_{\\text{ext}}$ and generate positive universe entropy.',
    variables: [
      { symbol: String.raw`\text{Isothermal Ideal Gas}`, meaning: 'Since $U(T)$ and $H(T)$ depend only on $T$, $dT=0 \\implies \\Delta U = 0,\\; \\Delta H = 0$', unit: '$q = -w$' },
      { symbol: String.raw`\text{Adiabatic } (\delta q = 0)`, meaning: 'First Law simplifies directly to $\\Delta U = w_{\\text{adiab}}$', unit: '$q = 0$' },
    ],
    validity: [
      'A cyclic process restores initial state ($\\Delta U = 0, \\Delta H = 0, \\Delta S = 0, \\Delta G = 0$), with $q_{\\text{net}} = -w_{\\text{net}}$ equal to enclosed $PV$ loop area',
      'On a $P$–$V$ diagram, an adiabatic curve has steeper slope than an isotherm at any crossing point: $(dP/dV)_{\\text{adiab}} = \\gamma\\,(dP/dV)_{\\text{iso}}$ since $\\gamma > 1$',
    ],
    examApplication:
      'Foundation for solving multi-step $PV$ cycles, $T$–$V$ indicator diagrams, and comparing isothermal vs adiabatic curves.',
    iiserTips:
      'Why does isothermal melting/boiling have $\\Delta U \\neq 0$ even at constant $T$? Because the $\\Delta U = nC_V\\Delta T = 0$ rule holds ONLY for an IDEAL GAS without phase change—latent intermolecular bonds break during phase transition!',
    commonTrap:
      'Applying $\\Delta U = 0$ to isothermal phase transitions like $\\mathrm{H_2O}(l, 373\\text{ K}) \\to \\mathrm{H_2O}(g, 373\\text{ K})$—here $\\Delta H = +40.66\\text{ kJ}$ and $\\Delta U = \\Delta H - RT \\approx +37.56\\text{ kJ} \\neq 0$!',
    crossRefs: ['ch7-m02-02', 'ch7-m02-03'],
    isHighYield: true,
  },

  // =====================================================================
  // MODULE 2: MEASUREMENT OF ΔU AND ΔH (6 Cards)
  // =====================================================================
  {
    id: 'ch7-m02-01',
    chapterId: 7,
    moduleId: 2,
    category: 'First Law & PV Work',
    title: 'IUPAC First Law of Thermodynamics & PV Work Sign Convention',
    latex: String.raw`\Delta U = q + w \qquad w_{\text{irrev}} = -P_{\text{ext}}\Delta V = -\int_{V_1}^{V_2} P_{\text{ext}}\,dV \qquad \Big|\quad 1\,\mathrm{L\cdot bar} = 100\,\mathrm{J},\quad 1\,\mathrm{L\cdot atm} = 101.325\,\mathrm{J}`,
    description:
      'Under IUPAC Chemistry sign convention, energy entering the system increases $U$: $+q$ is heat absorbed by the system and $+w$ is work done ON the system (compression, $\\Delta V < 0$); gas expansion ($\\Delta V > 0$) transfers energy out so $w = -P_{\\text{ext}}\\Delta V < 0$.',
    variables: [
      { symbol: String.raw`\Delta U`, meaning: 'Change in internal energy ($U_{\\text{final}} - U_{\\text{initial}}$)', unit: '$\\mathrm{J}$ or $\\mathrm{kJ}$' },
      { symbol: String.raw`P_{\text{ext}}`, meaning: 'Constant external opposing pressure during irreversible volume change $\\Delta V = V_2 - V_1$', unit: '$\\mathrm{bar}$ or $\\mathrm{atm}$' },
    ],
    validity: [
      'Physics uses $\\Delta U = q - W$ (where $W = +P_{\\text{ext}}\\Delta V$); NCERT/IISER Chemistry strictly uses $\\Delta U = q + w$ ($w = -P_{\\text{ext}}\\Delta V$)',
      'Always convert mechanical units carefully: $R = 8.314\\text{ J} = 0.08314\\text{ L}\\cdot\\text{bar} = 0.08206\\text{ L}\\cdot\\text{atm} = 1.987\\text{ cal}$',
    ],
    examApplication:
      'Baseline equation for every piston expansion, compression, and reaction-volume $PV$ work numerical.',
    iiserTips:
      'In chemical reactions forming or consuming gases at constant $T, P$: $w = -P\\Delta V = -\\Delta n_g RT$! If $2\\,\\mathrm{H_2O}(l) \\to 2\\,\\mathrm{H_2}(g)+\\mathrm{O_2}(g)$, $\\Delta n_g = +3$, so work is $-3RT \\approx -7.43\\text{ kJ}$ at $298\\text{ K}$!',
    commonTrap:
      'Substituting Physics work sign $+P_{\\text{ext}}\\Delta V$ into Chemistry $\\Delta U = q + w$ or mixing up $100\\text{ J/L}\\cdot\\text{bar}$ with $101.325\\text{ J/L}\\cdot\\text{atm}$!',
    crossRefs: ['ch7-m02-02', 'ch7-m02-04'],
    isHighYield: true,
  },
  {
    id: 'ch7-m02-02',
    chapterId: 7,
    moduleId: 2,
    category: 'Isothermal Work',
    title: 'Reversible vs Irreversible Isothermal Gas Work & Free Expansion',
    latex: String.raw`w_{\text{rev,iso}} = -2.303\,nRT\log_{10}\frac{V_2}{V_1} = -2.303\,nRT\log_{10}\frac{P_1}{P_2} \qquad\Big|\quad \text{Vacuum Free Expansion: } P_{\text{ext}}=0 \implies w=0`,
    description:
      'For an ideal gas expanded or compressed reversibly at constant $T$, setting $P_{\\text{ext}} = P_{\\text{gas}} = nRT/V$ gives maximum work extracted on expansion ($w_{\\text{rev}} < 0$) and minimum work required on compression ($w_{\\text{rev}} > 0$). During irreversible free expansion against vacuum ($P_{\\text{ext}} = 0$), $w=0$, $q=0$, $\\Delta U = 0$, and $T_2 = T_1$.',
    variables: [
      { symbol: String.raw`nRT`, meaning: 'Ideal gas $PV$ product with $R = 8.314\\text{ J mol}^{-1}\\text{K}^{-1}$', unit: '$\\mathrm{J}$' },
      { symbol: String.raw`|w_{\text{rev}}| \text{ vs } |w_{\text{irrev}}|`, meaning: 'Expansion ($V_2>V_1$): $|w_{\\text{rev}}| > |w_{\\text{irrev}}|$; Compression ($V_2<V_1$): $w_{\\text{irrev}} > w_{\\text{rev}} > 0$', unit: 'Magnitude order' },
    ],
    validity: [
      'In single-step irreversible expansion from $P_1, V_1$ to $P_2, V_2$ against final pressure $P_2$: $w_{\\text{irrev}} = -P_2(V_2 - V_1) = -nRT(1 - P_2/P_1)$',
      'With $N$ finite intermediate pressure steps between $P_1$ and $P_2$, work rises monotonically toward the smooth reversible integral as $N \\to \\infty$',
    ],
    examApplication:
      'Compares $q, w, \\Delta U, \\Delta H$ across reversible vs single-step irreversible vs free vacuum expansion of ideal gases.',
    iiserTips:
      'Be careful of algebraic vs magnitude ordering on a number line! In EXPANSION ($w<0$), $w_{\\text{rev}} < w_{\\text{irrev}} < 0$ algebraically, whereas $|w_{\\text{rev}}| > |w_{\\text{irrev}}|$!',
    commonTrap:
      'Claiming free adiabatic expansion cools an ideal gas—ONLY real gases (van der Waals intermolecular attraction, Joule–Thomson $\\mu_{JT} > 0$) experience a temperature change on adiabatic throttling/free expansion; ideal gas maintains $\\Delta T = 0$!',
    crossRefs: ['ch7-m02-01', 'ch7-m06-03'],
    isHighYield: true,
  },
  {
    id: 'ch7-m02-03',
    chapterId: 7,
    moduleId: 2,
    category: 'Adiabatic Processes',
    title: 'Adiabatic Reversible & Irreversible Ideal Gas Equations',
    latex: String.raw`P_1 V_1^\gamma = P_2 V_2^\gamma \quad|\quad T_1 V_1^{\gamma-1} = T_2 V_2^{\gamma-1} \quad|\quad w_{\text{adiab}} = \Delta U = nC_{V,m}(T_2 - T_1) = \frac{P_2V_2 - P_1V_1}{\gamma - 1}`,
    description:
      'In an adiabatic path ($q = 0$), every joule of work alters internal kinetic energy directly: $\\Delta U = w = nC_{V,m}(T_2 - T_1)$, so expansion cools the gas ($T_2 < T_1$) and compression heats it ($T_2 > T_1$). Polytropic Poisson laws ($PV^\\gamma = \\text{const}$) apply strictly to REVERSIBLE adiabats.',
    variables: [
      { symbol: String.raw`\gamma = \frac{C_{P,m}}{C_{V,m}}`, meaning: 'Adiabatic index ($\\frac{5}{3}=1.67$ monatomic, $\\frac{7}{5}=1.40$ diatomic/linear, $\\frac{4}{3}=1.33$ polyatomic)', unit: 'Dimensionless' },
      { symbol: String.raw`T_2\text{ (Irrev Adiab)}`, meaning: 'Solve $-P_{\\text{ext}}(\\frac{nRT_2}{P_2} - \\frac{nRT_1}{P_1}) = nC_{V,m}(T_2 - T_1)$ directly via First Law!', unit: '$\\mathrm{K}$' },
    ],
    validity: [
      'Expansion from identical $(P_1,V_1)$ to $V_2$: $T_{2,\\text{adiab,irrev}} > T_{2,\\text{adiab,rev}}$ and $|w_{\\text{iso,rev}}| > |w_{\\text{adiab,rev}}| > |w_{\\text{adiab,irrev}}|$',
      'Pressure–Temperature reversible form: $T_1^\\gamma P_1^{1-\\gamma} = T_2^\\gamma P_2^{1-\\gamma}$',
    ],
    examApplication:
      'Multi-concept JEE/IISER problems solving $T_{\\text{final}}$ of an irreversible adiabatic expansion against constant external pressure $P_{\\text{ext}}$.',
    iiserTips:
      'For ANY irreversible adiabatic process (even without Poisson $PV^\\gamma$!), simply equate $\\Delta U_{\\text{ideal}} = nC_V(T_2-T_1)$ directly to $-P_{\\text{ext}}(V_2-V_1)$—one linear equation gives $T_2$ immediately!',
    commonTrap:
      'Using $T_1 V_1^{\\gamma-1} = T_2 V_2^{\\gamma-1}$ for an IRREVERSIBLE adiabatic expansion against constant $P_{\\text{ext}}$—Poisson laws hold strictly ONLY when $P_{\\text{ext}} = P_{\\text{gas}}$ reversibly!',
    crossRefs: ['ch7-m02-05', 'ch7-m06-03'],
    isHighYield: true,
  },
  {
    id: 'ch7-m02-04',
    chapterId: 7,
    moduleId: 2,
    category: 'Enthalpy Bridge',
    title: 'Enthalpy Definition (H = U + PV) & Ideal Gas ΔH – ΔU Bridge',
    latex: String.raw`H = U + PV \qquad \Delta H = q_P \qquad \Delta H = \Delta U + \Delta n_g RT \qquad \left(\Delta n_g = \sum n_{\text{prod}}(g) - \sum n_{\text{react}}(g)\right)`,
    description:
      'Enthalpy $H = U + PV$ tracks total heat absorbed at constant pressure ($q_P = \\Delta H$). For chemical reactions involving solids, liquids, and ideal gases at constant $T$, volume changes of condensed phases are negligible, leaving $\\Delta(PV) \\approx \\Delta n_g RT$.',
    variables: [
      { symbol: String.raw`\Delta n_g`, meaning: 'Change in moles of GASEOUS species ONLY (never count $(s), (l), (aq)$)', unit: 'mol' },
      { symbol: String.raw`RT_{298}`, meaning: '$8.314\\times 10^{-3}\\times 298.15 \\approx 2.479\\text{ kJ mol}^{-1}$ per mole gas change', unit: '$\\mathrm{kJ\\,mol^{-1}}$' },
    ],
    validity: [
      'When process alters BOTH $P$ and $V$ cleanly without phase/chemical reaction: $\\Delta H = \\Delta U + \\Delta(PV) = \\Delta U + P_2 V_2 - P_1 V_1$',
      'Notice the sign cases: $\\Delta n_g = 0 \\implies \\Delta H = \\Delta U$; $\\Delta n_g < 0 \\implies \\Delta H < \\Delta U$ (more negative exothermic $\\Delta H$ than $\\Delta U$!)',
    ],
    examApplication:
      'Bridges bomb calorimeter $\\Delta U$ measurements to constant-pressure $\\Delta H^\\circ$ values in combustion and Haber synthesis.',
    iiserTips:
      'At $298\\text{ K}$, note liquid vs gaseous water combustion stoichiometry! For $\\mathrm{CH_4}(g) + 2\\,\\mathrm{O_2}(g) \\to \\mathrm{CO_2}(g) + 2\\,\\mathrm{H_2O}(l)$: $\\Delta n_g = 1 - 3 = -2$, giving $\\Delta H - \\Delta U = -4.96\\text{ kJ/mol}$; if $\\mathrm{H_2O}(g)$, $\\Delta n_g = 0$!',
    commonTrap:
      'Forgetting the factor $10^{-3}$ on $R = 8.314\\text{ J}$ when $\\Delta U$ is in $\\mathrm{kJ}$, OR counting liquid $\\mathrm{H_2O}(l)$ in $\\Delta n_g$!',
    crossRefs: ['ch7-m03-01', 'ch7-m04-04'],
    isHighYield: true,
  },
  {
    id: 'ch7-m02-05',
    chapterId: 7,
    moduleId: 2,
    category: 'Heat Capacities',
    title: "Mayer's Relation, Equipartition Degrees of Freedom (f) & Mixing",
    latex: String.raw`C_{P,m} - C_{V,m} = R \qquad C_{V,m} = \frac{f}{2}R \qquad \gamma = \frac{C_{P,m}}{C_{V,m}} = 1 + \frac{2}{f} \qquad C_{V,\text{mix}} = \frac{n_1 C_{V,1} + n_2 C_{V,2}}{n_1 + n_2}`,
    description:
      'For any ideal gas, Mayer’s relation fixes $C_{P,m} - C_{V,m} = R$ ($8.314\\text{ J mol}^{-1}\\text{K}^{-1}$). Classical equipartition (ignoring room-$T$ vibration) gives $f=3$ (monatomic: $\\mathrm{He, Ar}$), $f=5$ (diatomic/linear: $\\mathrm{N_2, O_2, CO_2, C_2H_2}$), and $f=6$ (non-linear polyatomic: $\\mathrm{H_2O, CH_4, NH_3, SO_2}$).',
    variables: [
      { symbol: String.raw`f`, meaning: 'Active translational + rotational degrees of freedom at room $T$ ($3, 5, 6$)', unit: 'Modes' },
      { symbol: String.raw`\gamma_{\text{mix}}`, meaning: '$\\frac{\\sum n_i C_{P,i}}{\\sum n_i C_{V,i}} = 1 + \\frac{R}{C_{V,\\text{mix}}}$ (compute via weighted $C_V$, NEVER average $\\gamma$ directly!)', unit: 'Ratio' },
    ],
    validity: [
      'Real substances satisfy the universal thermodynamic difference $C_P - C_V = \\frac{TV\\alpha^2}{\\kappa_T} \\ge 0$ (liquids/solids have $C_P \\approx C_V$; at $4^\\circ\\text{C}$ water $\\alpha=0 \\implies C_P = C_V$ exactly!)',
      'General gas thermodynamic values: monatomic $\\gamma = 1.67$, diatomic/linear $\\gamma = 1.40$, non-linear polyatomic $\\gamma = 1.33$',
    ],
    examApplication:
      'Mixture $\\gamma_{\\text{mix}}$ calculations (e.g., $1\\text{ mol }\\mathrm{He} + 1\\text{ mol }\\mathrm{O_2}$) and distinguishing linear triatomic $\\mathrm{CO_2}$ ($f=5, C_V=2.5R$) from bent $\\mathrm{H_2O/SO_2}$ ($f=6, C_V=3R$).',
    iiserTips:
      'NEVER compute $\\gamma_{\\text{mix}} = \\frac{\\gamma_1 + \\gamma_2}{2}$! Always find $C_{V,\\text{mix}} = \\frac{n_1 C_{V,1} + n_2 C_{V,2}}{n_1 + n_2}$ first, then $\\gamma_{\\text{mix}} = 1 + R / C_{V,\\text{mix}}$ (so $1\\text{ mol }\\mathrm{He} + 1\\text{ mol }\\mathrm{O_2}$ gives $C_{V,\\text{mix}} = 2R \\implies \\gamma_{\\text{mix}} = 1.50$)!',
    commonTrap:
      'Assigning $f=6$ to $\\mathrm{CO_2}$ or $\\mathrm{C_2H_2}$ just because they have $\\ge 3$ atoms—linear molecules have ZERO rotational moment around the bond axis, keeping $f_{\\text{rot}} = 2 \\implies f = 5$ at $298\\text{ K}$!',
    crossRefs: ['ch7-m02-03', 'ch7-m04-03'],
    isHighYield: true,
  },
  {
    id: 'ch7-m02-06',
    chapterId: 7,
    moduleId: 2,
    category: 'Real Gas Throttling',
    title: 'Joule–Thomson Throttling (Isoenthalpic), μ_JT & Inversion Temperature',
    latex: String.raw`\text{Throttling: }\Delta H = 0 \qquad \mu_{JT} = \left(\frac{\partial T}{\partial P}\right)_H = \frac{1}{C_{P,m}}\left(\frac{2a}{RT} - b\right) \qquad T_{\text{inv}} = \frac{2a}{Rb}`,
    description:
      'During porous-plug Joule–Thomson throttling ($q=0$, adiabatic steady flow), total enthalpy stays conserved ($\\Delta H = 0$). Real gases cool upon expansion ($\\Delta P < 0 \\implies \\Delta T < 0$) whenever $\\mu_{JT} > 0$, i.e., when initial $T < T_{\\text{inv}}$. Because $\\mathrm{H_2}$ and $\\mathrm{He}$ have tiny attraction $a$ ($T_{\\text{inv}} \\approx 202\\text{ K},\\;40\\text{ K}$), they HEAT UP upon throttling at room temperature ($298\\text{ K} > T_{\\text{inv}}$)!',
    variables: [
      { symbol: String.raw`\mu_{JT}`, meaning: 'Joule–Thomson coefficient ($>0$ cooling on expansion, $<0$ warming, $=0$ ideal gas)', unit: '$\\mathrm{K\\,bar^{-1}}$' },
      { symbol: String.raw`T_{\text{inv}}`, meaning: 'Inversion temperature switching warming to cooling for a van der Waals gas', unit: '$\\mathrm{K}$' },
    ],
    validity: [
      'Joule–Thomson expansion is strictly ISOENTHALPIC ($\\Delta H = 0$), IRREVERSIBLE ($\\Delta S > 0$), and adiabatic ($q=0$), NOT isothermal or isentropic!',
      'At $298\\text{ K}$, $\\mathrm{N_2, O_2, CO_2}$ sit well below $T_{\\text{inv}}$ (cool on throttling — Linde air liquefaction), while $\\mathrm{H_2, He}$ sit above $T_{\\text{inv}}$ and require pre-cooling below $202\\text{ K} / 40\\text{ K}$!',
    ],
    examApplication:
      'Advanced conceptual IISER / JEE question comparing ideal vs real gas cooling and identifying $\\Delta H = 0$ (NOT $\\Delta U = 0$) in porous-plug throttling.',
    iiserTips:
      'Compare Free Vacuum Expansion ($\\Delta U = 0$, ideal $\\Delta T = 0$) vs Joule–Thomson Porous-Plug Throttling ($\\Delta H = 0$, real $\\Delta T \\neq 0$ unless $T = T_{\\text{inv}}$)!',
    commonTrap:
      'Saying Joule–Thomson throttling keeps internal energy $U$ or entropy $S$ constant—throttling keeps ENTHALPY $H$ constant while increasing universe entropy!',
    crossRefs: ['ch7-m02-02', 'ch7-m02-04'],
    isHighYield: false,
  },

  // =====================================================================
  // MODULE 3: CALORIMETRY (4 Cards)
  // =====================================================================
  {
    id: 'ch7-m03-01',
    chapterId: 7,
    moduleId: 3,
    category: 'Calorimetry',
    title: 'Constant-Volume Bomb Calorimetry (Measures q_V = ΔU)',
    latex: String.raw`q_{\text{rxn},V} = -C_{\text{cal}}\,\Delta T \qquad \Delta_c U^\circ = \left(-C_{\text{cal}}\,\Delta T\right)\frac{M_{\text{fuel}}}{m_{\text{sample}}} \qquad \Delta_c H^\circ = \Delta_c U^\circ + \Delta n_g RT`,
    description:
      'A sealed steel bomb calorimeter enforces strictly rigid constant volume ($\\Delta V = 0 \\implies w = 0$), so total heat evolved by combusting sample mass $m_{\\text{sample}}$ enters the surrounding calorimeter water jacket directly as $\\Delta U = q_V = -C_{\\text{cal}}\\Delta T$ (negative when thermometer rises $\\Delta T > 0$).',
    variables: [
      { symbol: String.raw`C_{\text{cal}}`, meaning: 'Calorimeter constant / total heat capacity ($C_{\\text{bomb}} + m_{\\mathrm{H_2O}} c_{\\mathrm{H_2O}}$)', unit: '$\\mathrm{kJ\\,K^{-1}}$' },
      { symbol: String.raw`\Delta_c U^\circ`, meaning: 'Molar internal energy of combustion obtained by dividing by burnt sample moles $n = m/M$', unit: '$\\mathrm{kJ\\,mol^{-1}}$' },
    ],
    validity: [
      'Thermometer rise ($\\Delta T > 0$) means exothermic reaction ($\\Delta U < 0$), hence the mandatory minus sign!',
      'To convert $\\Delta_c U^\\circ$ into standard enthalpy $\\Delta_c H^\\circ$, write the balanced combustion reaction (with $\\mathrm{H_2O}(l)$ at $298\\text{ K}$!) to evaluate $\\Delta n_g$',
    ],
    examApplication:
      'Top NCERT / IISER quantitative problem (benzene/graphite/sucrose combustion in bomb calorimeter followed by $\\Delta H$ conversion).',
    iiserTips:
      'In exam problems that give $q_{\\text{cal}}$ per gram or for $m_{\\text{sample}}$ grams: NEVER forget step 2—scale up by $\\times (M / m)$ to get $\\mathrm{kJ\\,mol^{-1}}$ BEFORE adding $\\Delta n_g RT$!',
    commonTrap:
      'Reporting positive $\\Delta_c U$ when $\\Delta T > 0$, OR adding $\\Delta n_g RT$ directly to the unscaled sample heat instead of the molar combustion value!',
    crossRefs: ['ch7-m02-04', 'ch7-m03-02'],
    isHighYield: true,
  },
  {
    id: 'ch7-m03-02',
    chapterId: 7,
    moduleId: 3,
    category: 'Calorimetry',
    title: 'Constant-Pressure Coffee-Cup Calorimetry (Measures q_P = ΔH)',
    latex: String.raw`q_{\text{rxn},P} = -\left(m_{\text{sol}}\,c_{\text{sol}} + C_{\text{cup}}\right)\Delta T \qquad \Delta_r H^\circ = \frac{q_{\text{rxn},P}}{n_{\text{limiting}}}`,
    description:
      'An open atmospheric Styrofoam coffee-cup calorimeter operates at constant pressure ($P_{\\text{ext}} = 1\\text{ atm}$), so observed temperature change gives $q_P = \\Delta H$ directly. Heat absorbed by the aqueous solution + vessel equals $-q_{\\text{rxn}}$; dividing by limiting-reagent moles (or equivalents for neutralization!) produces molar $\\Delta_r H$.',
    variables: [
      { symbol: String.raw`m_{\text{sol}}`, meaning: 'Total combined solution mass ($V_{\\text{total}} \\times \\rho_{\\text{sol}}$, usually $1\\text{ g mL}^{-1}$)', unit: '$\\mathrm{g}$' },
      { symbol: String.raw`n_{\text{limiting}}`, meaning: 'Moles of limiting reactant or $\\mathrm{H_2O}$ equivalents formed in neutralization', unit: 'mol' },
    ],
    validity: [
      'For strong acid + strong base ($\\mathrm{H^+} + \\mathrm{OH^-} \\to \\mathrm{H_2O}$), ALWAYS compute equivalents from whichever ion is LIMITING ($n_{\\mathrm{H^+}}$ vs $n_{\\mathrm{OH^-}}$), NOT total solution volume alone!',
      'Endothermic dissolution ($\\mathrm{NH_4NO_3}$ / $\\mathrm{KCl}$) cools the solution ($\\Delta T < 0 \\implies \\Delta_{\\text{sol}}H > 0$)',
    ],
    examApplication:
      'Used in thermometric acid–base titrations, salt dissolution tests, and metal–acid displacement calorimetry.',
    iiserTips:
      'Watch $100\\text{ mL } 0.2\\text{ M } \\mathrm{H_2SO_4} + 100\\text{ mL } 0.2\\text{ M } \\mathrm{NaOH}$: $n_{\\mathrm{H^+}} = 0.04\\text{ eq}$ while $n_{\\mathrm{OH^-}} = 0.02\\text{ eq}$! Limiting reagent is $0.02\\text{ eq}$, while total solution mass heated is $200\\text{ g}$!',
    commonTrap:
      'Using only one solution volume instead of TOTAL mixed volume ($V_1 + V_2$) in $m_{\\text{sol}}$, OR forgetting the stoichiometric $2$ for $\\mathrm{H_2SO_4}$ when finding $n_{\\text{limiting}}$!',
    crossRefs: ['ch7-m03-01', 'ch7-m05-06'],
    isHighYield: true,
  },
  {
    id: 'ch7-m03-03',
    chapterId: 7,
    moduleId: 3,
    category: 'Calorimetry',
    title: 'Method of Mixtures & Multi-Phase Ice–Steam Equilibrium',
    latex: String.raw`\sum_{i} m_i\,c_i\,(T_f - T_i) + \sum_{\text{phase}} n_j\,\Delta_{\text{tr}}H_j = 0 \qquad \text{(Isolated vessel } \sum q = 0\text{)}`,
    description:
      'When hot and cold bodies or phase-changing ice/steam mix inside an adiabatic container, net heat exchange vanishes: heat lost by hotter components equals heat absorbed by colder warming + latent fusion/vaporization steps. If calculated $T_f$ crosses $0^\\circ\\text{C}$ or $100^\\circ\\text{C}$, cap $T_f$ at the phase boundary and compute the fraction melted/condensed.',
    variables: [
      { symbol: String.raw`L_f(\text{ice})`, meaning: 'Specific latent heat of fusion ($334\\text{ J g}^{-1} \\approx 80\\text{ cal g}^{-1} \\approx 6.01\\text{ kJ mol}^{-1}$)', unit: '$\\mathrm{J\\,g^{-1}}$' },
      { symbol: String.raw`L_v(\text{steam})`, meaning: 'Specific latent heat of vaporization ($2257\\text{ J g}^{-1} \\approx 540\\text{ cal g}^{-1} \\approx 40.66\\text{ kJ mol}^{-1}$)', unit: '$\\mathrm{J\\,g^{-1}}$' },
    ],
    validity: [
      'Always test available heat budget first! E.g. compute $q_{\\text{max,cool}}$ required to bring hot water to $0^\\circ\\text{C}$ vs $q_{\\text{melt}}$ required to melt all ice to $0^\\circ\\text{C}$ liquid',
      'If $q_{\\text{avail}} < q_{\\text{melt}}$, final $T_f = 0^\\circ\\text{C}$ with unmelted ice remaining: $m_{\\text{melted}} = q_{\\text{avail}}/L_f$!',
    ],
    examApplication:
      'Classic JEE / IISER boundary-check problem mixing ice at $-10^\\circ\\text{C}$ with steam at $100^\\circ\\text{C}$ (also computes total $\\Delta S_{\\text{total}} > 0$ afterward!).',
    iiserTips:
      'Remember the crisp Calorie shortcuts in $\\mathrm{CGS}$ for water: $c_{\\text{water}} = 1\\text{ cal g}^{-1}\\text{K}^{-1}$, $c_{\\text{ice}} \\approx 0.5\\text{ cal g}^{-1}\\text{K}^{-1}$, $L_f = 80\\text{ cal g}^{-1}$, $L_v = 540\\text{ cal g}^{-1}$!',
    commonTrap:
      'Blindly plugging into $m_1(T_f-T_1) + m_2(T_f-T_2) = 0$ without checking whether partial ice remains unmelted ($0^\\circ\\text{C}$) or steam partially condenses ($100^\\circ\\text{C}$)!',
    crossRefs: ['ch7-m03-04', 'ch7-m06-04'],
    isHighYield: false,
  },
  {
    id: 'ch7-m03-04',
    chapterId: 7,
    moduleId: 3,
    category: 'Calorimetry',
    title: 'Water Equivalent (W_eq) & Thermal Unit Conversion Table',
    latex: String.raw`W_{\text{eq}} = \frac{C_{\text{vessel}}}{c_{\text{water}}} \quad\implies\quad q_{\text{absorbed}} = \left(m_{\text{water}} + W_{\text{eq}}\right) c_{\text{water}}\,\Delta T \qquad\Big|\quad 1\,\mathrm{cal} = 4.184\,\mathrm{J}`,
    description:
      'The water equivalent $W_{\\text{eq}}$ (in grams) is the mass of pure liquid water that absorbs the same heat per Kelvin as the calorimeter vessel itself ($W_{\\text{eq}} = C_{\\text{vessel}} / c_{\\text{water}}$). In CGS where $c_{\\text{water}} = 1\\text{ cal g}^{-1}\\text{K}^{-1}$, $W_{\\text{eq}}$ numerically equals $C_{\\text{vessel}}$ in $\\mathrm{cal\\,K^{-1}}$.',
    variables: [
      { symbol: String.raw`W_{\text{eq}}`, meaning: 'Equivalent water mass added directly to actual water mass inside the calorimeter', unit: '$\\mathrm{g}$' },
      { symbol: String.raw`1\,\mathrm{kcal}`, meaning: 'Thermochemical kilocalorie $= 4.184\\text{ kJ}$ (nutritional Calorie $\\mathrm{Cal} = 1\\text{ kcal}$)', unit: '$\\mathrm{kJ}$' },
    ],
    validity: [
      'Unit quick-checks: $R = 8.314\\text{ J mol}^{-1}\\text{K}^{-1} \\approx 1.987\\text{ cal mol}^{-1}\\text{K}^{-1} \\approx 2\\text{ cal mol}^{-1}\\text{K}^{-1}$',
      '$1\\text{ atm}\\cdot\\text{L} = 101.325\\text{ J} = 24.22\\text{ cal}$; $1\\text{ bar}\\cdot\\text{L} = 100.0\\text{ J}$',
    ],
    examApplication:
      'Appears whenever bomb/cup calibration starts with combusting benzoic acid (known $\\Delta_c U^\\circ = -26.43\\text{ kJ g}^{-1}$) to find $C_{\\text{cal}}$ or $W_{\\text{eq}}$.',
    iiserTips:
      'Always read whether calorimeter calibration specifies $W_{\\text{eq}}$ in grams (multiply by $c_{\\text{water}} = 4.184\\text{ J g}^{-1}\\text{K}^{-1}$!) or $C_{\\text{cal}}$ directly in $\\mathrm{kJ\\,K^{-1}}$!',
    commonTrap:
      'Adding $W_{\\text{eq}}$ in grams directly into a heat capacity $C_{\\text{vessel}}$ without multiplying by $4.184\\text{ J g}^{-1}\\text{K}^{-1}$!',
    crossRefs: ['ch7-m03-01', 'ch7-m02-01'],
    isHighYield: false,
  },

  // =====================================================================
  // MODULE 4: REACTION ENTHALPY (5 Cards)
  // =====================================================================
  {
    id: 'ch7-m04-01',
    chapterId: 7,
    moduleId: 4,
    category: 'Reaction Enthalpy',
    title: 'Standard Reaction Enthalpy (Δ_rH°) & Stoichiometric Manipulation',
    latex: String.raw`\Delta_r H^\circ = \sum \nu_P\, H_m^\circ(\text{Prod}) - \sum \nu_R\, H_m^\circ(\text{React}) \qquad\Big|\quad (aA \to bB):\; \Delta H_{\text{rev}} = -\Delta H,\quad \Delta H_{\times k} = k\,\Delta H`,
    description:
      'Standard reaction enthalpy $\\Delta_r H^\\circ$ measures enthalpy change when reactants in specified stoichiometry convert completely into products in their pure unmixed standard states at $1\\text{ bar}$ pressure and specified $T$ (usually $298.15\\text{ K}$). Reversing an equation flips $\\Delta H$ sign; multiplying stoichiometry by $k$ scales $\\Delta H$ by $k$.',
    variables: [
      { symbol: String.raw`\nu_i`, meaning: 'Stoichiometric coefficient in the balanced thermochemical equation', unit: 'mol' },
      { symbol: String.raw`1\text{ bar}`, meaning: 'Modern IUPAC standard pressure ($10^5\\text{ Pa}$; $1\\text{ bar} = 0.987\\text{ atm}$)', unit: 'Pressure' },
    ],
    validity: [
      'A quoted $\\Delta_r H$ ALWAYS depends on how the balanced equation is written: $\\mathrm{H_2 + \\frac{1}{2}O_2 \\to H_2O}$ ($-285.8\\text{ kJ}$) vs $2\\mathrm{H_2 + O_2 \\to 2H_2O}$ ($-571.6\\text{ kJ}$)',
      'Phase tags $(s), (l), (g), (aq)$ are MANDATORY in thermochemical equations!',
    ],
    examApplication:
      'Linear manipulation of enthalpy cycles and interpreting why $\\Delta_r H$ units are written $\\mathrm{kJ\\,mol^{-1}}$ (meaning "per mole of reaction as written").',
    iiserTips:
      'Notice the meaning of "$\\text{kJ mol}^{-1}$" on $\\Delta_r H^\\circ$: it means kJ per mole of reaction advancement ($\\xi = 1\\text{ mol}$), NOT per mole of one arbitrarily chosen substance!',
    commonTrap:
      'Ignoring coefficient scaling or mixing enthalpy equations written per gram with equations written per reaction mole!',
    crossRefs: ['ch7-m04-02', 'ch7-m05-01'],
    isHighYield: true,
  },
  {
    id: 'ch7-m04-02',
    chapterId: 7,
    moduleId: 4,
    category: 'Formation Enthalpy',
    title: 'Standard Enthalpy of Formation (Δ_fH°) & Reference Allotropes',
    latex: String.raw`\Delta_r H^\circ = \sum \nu_P\,\Delta_f H^\circ(\text{Prod}) - \sum \nu_R\,\Delta_f H^\circ(\text{React}) \qquad\Big|\quad \Delta_f H^\circ(\text{reference element}) \equiv 0`,
    description:
      '$\\Delta_f H^\\circ$ is the enthalpy change when 1 mole of a compound forms directly from its constituent elements in their most stable reference allotrope/physical states at $1\\text{ bar}$ ($298.15\\text{ K}$). By definition, the reference state of every element takes $\\Delta_f H^\\circ = 0$.',
    variables: [
      { symbol: String.raw`\Delta_f H^\circ = 0`, meaning: '$\\mathrm{C(graphite)}$, $\\mathrm{S(rhombic\\;\\alpha)}$, $\\mathrm{P_4(white)}$ (NCERT ref!), $\\mathrm{Br_2(l)}$, $\\mathrm{I_2(s)}$, $\\mathrm{H_2(g), O_2(g)}$', unit: '$\\mathrm{kJ\\,mol^{-1}}$' },
      { symbol: String.raw`\Delta_f H^\circ \neq 0`, meaning: '$\\mathrm{C(diamond)} = +1.89\\text{ kJ}$, $\\mathrm{S(monoclinic)} > 0$, $\\mathrm{Br_2(g)} = +30.9\\text{ kJ}$, $\\mathrm{O_3(g)} = +142.7\\text{ kJ}$', unit: 'Non-ref state' },
    ],
    validity: [
      'A formation reaction MUST have strictly ONE mole of product on the right AND purely elements in standard states on the left: $\\mathrm{CO + \\frac{1}{2}O_2 \\to CO_2}$ is NOT $\\Delta_f H^\\circ(\\mathrm{CO_2})$!',
      'More negative $\\Delta_f H^\\circ$ indicates higher enthalpic stability relative to constituent elements (e.g. $\\mathrm{HF}$ most stable hydrogen halide vs endothermic $\\mathrm{HI} = +26\\text{ kJ/mol}$!)',
    ],
    examApplication:
      'Identifying which balanced thermochemical equation defines $\\Delta_f H^\\circ$ and computing $\\Delta_r H^\\circ$ via $\\text{Products} - \\text{Reactants}$.',
    iiserTips:
      'Watch White Phosphorus vs Red/Black Phosphorus in NCERT! Although black/red phosphorus are slightly more thermodynamically stable, NCERT & standard tables fix $\\mathrm{P_4(white)}$ as the $\\Delta_f H^\\circ = 0$ reference state!',
    commonTrap:
      'Setting $\\Delta_f H^\\circ = 0$ for $\\mathrm{C(diamond)}$, $\\mathrm{Br_2(g)}$, $\\mathrm{I_2(g)}$, or calling $\\mathrm{CaO(s) + CO_2(g) \\to CaCO_3(s)}$ the formation enthalpy of $\\mathrm{CaCO_3}$!',
    crossRefs: ['ch7-m04-01', 'ch7-m04-04'],
    isHighYield: true,
  },
  {
    id: 'ch7-m04-03',
    chapterId: 7,
    moduleId: 4,
    category: 'Temperature Dependence',
    title: "Kirchhoff's Equation (Variation of Reaction Enthalpy with T)",
    latex: String.raw`\Delta_r H^\circ(T_2) = \Delta_r H^\circ(T_1) + \int_{T_1}^{T_2} \Delta_r C_P\,dT \;\approx\; \Delta_r H^\circ(T_1) + \frac{\Delta_r C_P\,(T_2 - T_1)}{1000}\;\;(\text{in kJ})`,
    description:
      'Kirchhoff’s equation shifts $\\Delta_r H$ or $\\Delta_r U$ cleanly across temperatures whenever reactants and products differ in total heat capacity: $\\Delta_r C_P = \\sum \\nu_P C_{P,m}(\\text{Prod}) - \\sum \\nu_R C_{P,m}(\\text{React})$. Analogously, $\\Delta_r U(T_2) = \\Delta_r U(T_1) + \\Delta_r C_V (T_2 - T_1)$.',
    variables: [
      { symbol: String.raw`\Delta_r C_P`, meaning: 'Change in constant-pressure heat capacity across balanced reaction', unit: '$\\mathrm{J\\,K^{-1}\\,mol^{-1}}$' },
      { symbol: String.raw`1000`, meaning: 'Divisor converting $\\Delta_r C_P\\,\\Delta T$ from Joules into $\\mathrm{kJ\\,mol^{-1}}$', unit: '$\\mathrm{J\\,kJ^{-1}}$' },
    ],
    validity: [
      'Valid cleanly when NO phase transition (melting/boiling) occurs between $T_1$ and $T_2$ (if a phase transition intervenes, add/subtract $\\Delta_{\\text{tr}}H$ at $T_{\\text{tr}}$!)',
      'Equivalent entropy temperature shift: $\\Delta_r S^\\circ(T_2) = \\Delta_r S^\\circ(T_1) + \\Delta_r C_P \\ln(T_2/T_1)$',
    ],
    examApplication:
      'Shifting $\\Delta_r H^\\circ$ or $\\Delta_{\\text{vap}}H^\\circ$ from $298\\text{ K}$ to $373\\text{ K}$ or $1000\\text{ K}$ using $C_P$ tables or ideal-gas $fR/2$ values.',
    iiserTips:
      'Water vaporization bridge! Why is $\\Delta_{\\text{vap}}H(\\mathrm{H_2O}, 298\\text{ K}) = +44.0\\text{ kJ/mol}$ higher than $+40.66\\text{ kJ/mol}$ at $373\\text{ K}$? Because $\\Delta C_P = C_P(g) - C_P(l) \\approx 33.6 - 75.3 = -41.7\\text{ J K}^{-1}$, so $44.0 + (-41.7\\times 75)/1000 \\approx 40.9\\text{ kJ/mol}$!',
    commonTrap:
      'Forgetting to divide $\\Delta_r C_P (T_2 - T_1)$ by $1000$, adding $3000\\text{ kJ}$ instead of $3\\text{ kJ}$ to $\\Delta_r H(T_1)$!',
    crossRefs: ['ch7-m02-05', 'ch7-m04-05'],
    isHighYield: true,
  },
  {
    id: 'ch7-m04-04',
    chapterId: 7,
    moduleId: 4,
    category: 'Combustion Enthalpy',
    title: 'Standard Enthalpy of Combustion (Δ_cH°) & Reactant-Minus-Product Rule',
    latex: String.raw`\Delta_r H^\circ = \sum \nu_R\,\Delta_c H^\circ(\text{React}) - \sum \nu_P\,\Delta_c H^\circ(\text{Prod}) \qquad \left(\text{always } \Delta_c H^\circ < 0\text{ for fuels}\right)`,
    description:
      'Enthalpy of combustion $\\Delta_c H^\\circ$ is the heat released when 1 mole of a substance undergoes complete oxidation in excess $\\mathrm{O_2}$ to final oxides ($\\mathrm{CO_2(g), H_2O(l), N_2(g), SO_2(g)}$). Because every species burns down to the SAME reference oxides, reaction enthalpy reverses sign order: Reactants MINUS Products!',
    variables: [
      { symbol: String.raw`\Delta_c H^\circ(\text{H}_2\text{, C})`, meaning: '$\\Delta_c H^\\circ(\\mathrm{H_2}) = \\Delta_f H^\\circ(\\mathrm{H_2O},l) = -285.8\\text{ kJ}$; $\\Delta_c H^\\circ(\\mathrm{C_{graph}}) = \\Delta_f H^\\circ(\\mathrm{CO_2}) = -393.5\\text{ kJ}$', unit: '$\\mathrm{kJ\\,mol^{-1}}$' },
      { symbol: String.raw`\Delta_c H^\circ(\text{oxides}) = 0`, meaning: 'Complete combustion products ($\\mathrm{CO_2, H_2O}(l)$) cannot burn further ($\\Delta_c H^\\circ = 0$)', unit: 'Zero term' },
    ],
    validity: [
      'Notice the classic flip: Formation sums Prod − React, whereas Combustion sums React − Prod!',
      'Lower (more negative) $\\Delta_c H^\\circ$ per $\\mathrm{CH_2}$ isomer or more exothermic hydrogenation marks lower internal energy / higher thermodynamic stability of the starting alkane/alkene!',
    ],
    examApplication:
      'Solving enthalpy of hydrogenation, isomerization ($\\text{cis/trans}$ 2-butene, diamond/graphite), and formation of methane/benzene cleanly from combustion heats.',
    iiserTips:
      'Remember this double-duty trick for $\\Delta_c H^\\circ$ of graphite and $\\mathrm{H_2}$: to find $\\Delta_f H^\\circ(\\mathrm{C}_x\\mathrm{H}_y)$ quickly, form $\\mathrm{C}_x\\mathrm{H}_y$ from $x\\,\\mathrm{C}(s) + \\frac{y}{2}\\mathrm{H_2}(g)$, then apply React − Prod cleanly: $x\\,\\Delta_c H(\\mathrm{C}) + \\frac{y}{2}\\Delta_c H(\\mathrm{H_2}) - \\Delta_c H(\\mathrm{C}_x\\mathrm{H}_y)$!',
    commonTrap:
      'Using $\\text{Prod} - \\text{React}$ on combustion enthalpies, OR taking $\\Delta_c H^\\circ(\\mathrm{H_2O}, g)$ when NCERT combustion is defined at $298\\text{ K}$ producing $\\mathrm{H_2O}(l)$!',
    crossRefs: ['ch7-m04-02', 'ch7-m05-03'],
    isHighYield: true,
  },
  {
    id: 'ch7-m04-05',
    chapterId: 7,
    moduleId: 4,
    category: 'Phase & Fuel Benchmarks',
    title: 'Phase Transition Enthalpy Cycle & Fuel Calorific Value',
    latex: String.raw`\Delta_{\text{sub}}H^\circ = \Delta_{\text{fus}}H^\circ + \Delta_{\text{vap}}H^\circ \qquad \text{Calorific Value} = \frac{|\Delta_c H^\circ|}{M}\;\;(\mathrm{kJ\,g^{-1}} \text{ or }\mathrm{kJ\,kg^{-1}})`,
    description:
      'Since enthalpy is a state function, subliming 1 mole of solid directly into gas at identical $(T,P)$ equals the sum of melting ($\\Delta_{\\text{fus}}H^\\circ$) plus vaporizing ($\\Delta_{\\text{vap}}H^\\circ$). Fuel efficiency per gram compares Calorific Value ($|\\Delta_c H^\\circ|/M$, ranking $\\mathrm{H_2} \\approx 143\\text{ kJ/g} > \\mathrm{CH_4} \\approx 55.6 > \\mathrm{LPG} \\approx 50 > \\text{Ethanol} \\approx 30$).',
    variables: [
      { symbol: String.raw`\Delta_{\text{sub}}H^\circ`, meaning: 'Molar sublimation enthalpy ($\\mathrm{CO_2}$ dry ice, $\\mathrm{I_2}$, naphthalene, camphor — ALWAYS positive)', unit: '$\\mathrm{kJ\\,mol^{-1}}$' },
      { symbol: String.raw`\Delta_{\text{vap}}H^\circ > \Delta_{\text{fus}}H^\circ`, meaning: 'Vaporization breaks ALL residual liquid contacts ($\\mathrm{H_2O}$: $40.66\\text{ vs }6.01\\text{ kJ/mol}$, nearly $7\\times$ larger)', unit: 'Ordering rule' },
    ],
    validity: [
      'Reverse transitions strictly invert sign: freezing $\\Delta_{\\text{freeze}}H = -\\Delta_{\\text{fus}}H < 0$; condensation $\\Delta_{\\text{cond}}H = -\\Delta_{\\text{vap}}H < 0$',
      'In hydrocarbons, $\\Delta_c H^\\circ$ per mole rises by $\\sim -658\\text{ kJ/mol}$ per extra $-\\mathrm{CH_2}-$ group, whereas calorific value ($\\mathrm{kJ/g}$) DECREASES slightly as mass percentage of $\\mathrm{H}$ drops toward pure $\\mathrm{C}$ ($32.8\\text{ kJ/g}$)!',
    ],
    examApplication:
      'Compares molar combustion vs per-gram fuel efficiency ($\\mathrm{H_2}$ vs $\\mathrm{CH_4}$ vs $\\mathrm{C_2H_5OH}$) and checks phase-enthalpy cycles.',
    iiserTips:
      'Why does $\\mathrm{H_2}$ have the highest gravimetric calorific value ($\\sim 143\\text{ kJ g}^{-1}$) while $\\mathrm{CH_4}$ is highest among hydrocarbons ($\\sim 55.6\\text{ kJ g}^{-1}$)? High $\\mathrm{H/C}$ weight ratio! Always watch whether an option asks per mole (octane wins) or per gram ($\\mathrm{H_2} > \\mathrm{CH_4}$ wins)!',
    commonTrap:
      'Using $\\Delta_{\\text{fus}}H + \\Delta_{\\text{vap}}H$ at two different temperatures without adjusting by Kirchhoff $\\Delta C_P\\Delta T$ when precision is required!',
    crossRefs: ['ch7-m04-03', 'ch7-m06-04'],
    isHighYield: false,
  },

  // =====================================================================
  // MODULE 5: ENTHALPIES FOR DIFFERENT TYPES OF REACTIONS (6 Cards)
  // =====================================================================
  {
    id: 'ch7-m05-01',
    chapterId: 7,
    moduleId: 5,
    category: "Hess's Law",
    title: "Hess's Law of Constant Heat Summation & Linear Cycles",
    latex: String.raw`\Delta_r H_{\text{overall}} = \Delta H_1 + \Delta H_2 + \dots + \Delta H_n \qquad\Big|\quad \oint_{\text{cycle}} dH = 0`,
    description:
      'Formulated by Germain Hess (1840) as a direct corollary of enthalpy being a state function: the total enthalpy change of a chemical conversion is identical whether it occurs in one single step or across any sequence of intermediate chemical/physical steps.',
    variables: [
      { symbol: String.raw`\sum c_k \Delta H_k`, meaning: 'Linear combination adding intermediate thermochemical steps scaled by $c_k$', unit: '$\\mathrm{kJ\\,mol^{-1}}$' },
    ],
    validity: [
      'Allows experimental determination of otherwise unmeasurable enthalpies: incomplete carbon combustion $\\mathrm{C + \\frac{1}{2}O_2 \\to CO}$ ($-110.5\\text{ kJ}$ from $-393.5 - (-283.0)$), lattice energy, resonance energy, and allotropic diamond $\\leftrightarrow$ graphite ($-1.9\\text{ kJ/mol}$)',
      'Every intermediate species ($\\mathrm{CO}, \\mathrm{H_2O}, e^-$) must cancel in BOTH formula AND physical phase state!',
    ],
    examApplication:
      'Multi-step algebraic thermochemical cancellation for enthalpy of formation, isomerisation, or allotropic transitions.',
    iiserTips:
      'Fastest cancellation rule: scan for a species appearing ONLY in the target equation and ONE given equation—lock that multiplier immediately before touching shared $\\mathrm{O_2}$, $\\mathrm{CO_2}$, or $\\mathrm{H_2O}$!',
    commonTrap:
      'Forgetting to convert $\\mathrm{H_2O}(g) \\to \\mathrm{H_2O}(l)$ ($-44\\text{ kJ/mol}$) when chaining two equations that have different water phases!',
    crossRefs: ['ch7-m04-01', 'ch7-m05-04'],
    isHighYield: true,
  },
  {
    id: 'ch7-m05-02',
    chapterId: 7,
    moduleId: 5,
    category: 'Bond Enthalpies',
    title: 'Mean Bond Enthalpy (BE) & Atomization Pre-Steps (Gas-Phase Only)',
    latex: String.raw`\Delta_r H^\circ \approx \sum BE(\text{bonds broken in reactants}) - \sum BE(\text{bonds formed in products}) \qquad (\text{STRICTLY ALL-GAS!})`,
    description:
      'Bond dissociation enthalpy $\\Delta_{\\text{bond}}H^\\circ$ (gaseous) is always positive (endothermic). Breaking reactant bonds absorbs energy ($+$) and forming product bonds releases energy ($-$). Mean bond enthalpies apply across polyatomics ($\\mathrm{C-H}$ mean in $\\mathrm{CH_4} = \\frac{1}{4}\\Delta_a H^\\circ(\\mathrm{CH_4})$).',
    variables: [
      { symbol: String.raw`\Delta_a H^\circ`, meaning: 'Standard enthalpy of atomization: $1\\text{ mol}$ substance $\\to$ isolated gaseous atoms ($\\mathrm{C}(s)\\to\\mathrm{C}(g) = +717\\text{ kJ}$, $\\mathrm{H_2}(g)\\to 2\\mathrm{H}(g) = +436\\text{ kJ}$)', unit: '$\\mathrm{kJ\\,mol^{-1}}$' },
      { symbol: String.raw`BE_{\text{broken}} - BE_{\text{formed}}`, meaning: 'Note the Reactants MINUS Products sign convention—opposite of $\\Delta_f H^\\circ$!', unit: '$\\mathrm{kJ\\,mol^{-1}}$' },
    ],
    validity: [
      'ALWAYS sublime solids ($+\\Delta_{\\text{sub}}H$) and vaporize liquids ($+\\Delta_{\\text{vap}}H$) to the GASEOUS state BEFORE counting bonds!',
      'Average bond enthalpy in $\\mathrm{CH_4}$ ($416\\text{ kJ/mol}$) is an average over four unequal sequential steps ($\\mathrm{CH_4 \\to CH_3 \\to CH_2 \\to CH \\to C}$)!',
    ],
    examApplication:
      'Estimating $\\Delta_f H^\\circ$ of gaseous hydrocarbons, $\\mathrm{NH_3}$, hydrazines, or ring strain / resonance discrepancies.',
    iiserTips:
      'NEVER miss carbon graphite atomization ($+717\\text{ kJ/mol}$ per $\\mathrm{C}(s)$) when calculating $\\Delta_f H^\\circ(\\text{alkane})$ from $BE$ tables—graphite has $\\mathrm{C-C}$ solid network bonds that must be broken to $\\mathrm{C}(g)$ first!',
    commonTrap:
      'Writing $\\sum BE_{\\text{formed}} - \\sum BE_{\\text{broken}}$ (reversing the sign!) or skipping $\\Delta_{\\text{sub}}H(\\mathrm{C,graphite})$ and $\\Delta_{\\text{vap}}H(\\mathrm{Br_2, H_2O})$!',
    crossRefs: ['ch7-m04-04', 'ch7-m05-03'],
    isHighYield: true,
  },
  {
    id: 'ch7-m05-03',
    chapterId: 7,
    moduleId: 5,
    category: 'Resonance Energy',
    title: 'Resonance Stabilization Energy from Hydrogenation or Combustion',
    latex: String.raw`E_{\text{resonance}} = \left|\Delta H^\circ_{\text{calc (Kekulé/localized)}}\right| - \left|\Delta H^\circ_{\text{obs (actual)}}\right| = \Delta_f H^\circ_{\text{obs}} - \Delta_f H^\circ_{\text{calc}}`,
    description:
      'Delocalised aromatic or conjugated molecules are lower in enthalpy (less exothermic to hydrogenate or burn) than hypothetical localised single/double-bond Kekulé structures. Benzene releases only $-208\\text{ kJ/mol}$ upon complete hydrogenation compared to $-360\\text{ kJ/mol}$ predicted for 3 cyclohexene double bonds ($3\\times -120$), proving a resonance stabilization energy of $152\\text{ kJ/mol}$.',
    variables: [
      { symbol: String.raw`\Delta_{\text{hydro}}H^\circ(\text{1 C=C})`, meaning: 'Cyclohexene $\\to$ cyclohexane benchmark ($-119.5 \\approx -120\\text{ kJ mol}^{-1}$)', unit: '$\\mathrm{kJ\\,mol^{-1}}$' },
      { symbol: String.raw`E_{\text{res}}(\mathrm{C_6H_6})`, meaning: 'Experimental aromatic stabilization of benzene ($\\sim 150$–$152\\text{ kJ mol}^{-1}$)', unit: '$\\mathrm{kJ\\,mol^{-1}}$' },
    ],
    validity: [
      'When computed via Combustion or Bond Enthalpies: actual molecule releases LESS heat on burning or absorbs MORE atomization energy than localized structure',
      'Watch algebraic sign carefully: resonance energy as "stabilization" is reported positive ($+152\\text{ kJ/mol}$) or as enthalpy lowering ($-152\\text{ kJ/mol}$)',
    ],
    examApplication:
      'Determines resonance energy of $\\mathrm{CO_2}$, $\\mathrm{N_2O}$, $\\mathrm{C_6H_6}$, or 1,3-butadiene cleanly from bond enthalpy / combustion / hydrogenation data.',
    iiserTips:
      'Think geometrically on an energy ladder: actual Benzene sits BELOW localized 1,3,5-cyclohexatriene! Therefore Benzene drops LESS height when falling down to Cyclohexane ($208$ vs $360$), AND drops LESS when burning to $\\mathrm{CO_2 + H_2O}$!',
    commonTrap:
      'Writing $\\mathrm{RE} = \\Delta_f H_{\\text{calc}} - \\Delta_f H_{\\text{obs}}$ with inverted sign or using liquid benzene $\\Delta_f H$ in gas bond enthalpy calculations without adding $\\Delta_{\\text{vap}}H(\\mathrm{C_6H_6}) = +33.9\\text{ kJ/mol}$!',
    crossRefs: ['ch7-m05-02', 'ch7-m04-04'],
    isHighYield: true,
  },
  {
    id: 'ch7-m05-04',
    chapterId: 7,
    moduleId: 5,
    category: 'Born–Haber Cycle',
    title: 'Born–Haber Ionic Crystal Cycle & Lattice Enthalpy (U)',
    latex: String.raw`\Delta_f H^\circ(MX_s) = \Delta_{\text{sub}}H^\circ(M) + \mathrm{IE}_{\text{sum}}(M) + \frac{1}{2}BE(X_2) + \Delta_{eg}H^\circ(X) + \Delta_{\text{lat}}H^\circ_{\text{form}}`,
    description:
      'The Born–Haber cycle equates the direct formation enthalpy of an ionic crystal ($\\Delta_f H^\\circ$) to subliming the metal ($+$), ionising gaseous metal atoms ($+$), atomising gaseous non-metal ($+$), adding electrons to form gaseous anions ($\\Delta_{eg}H$, negative for first halide $e^-$ affinity, POSITIVE for $\\mathrm{O^{2-}/N^{3-}}$ second steps!), and assembling ions into the lattice ($\\Delta_{\\text{lat}}H_{\\text{form}} < 0$).',
    variables: [
      { symbol: String.raw`\Delta_{\text{lat}}H_{\text{diss}} = -\Delta_{\text{lat}}H_{\text{form}}`, meaning: 'NCERT defines Lattice Enthalpy ($>0$) as breaking $1\\text{ mol }MX(s) \\to M^+(g) + X^-(g)$', unit: '$\\mathrm{kJ\\,mol^{-1}}$' },
      { symbol: String.raw`U \propto \frac{|z_+ z_-|}{r_+ + r_-}`, meaning: 'Kapustinskii/Born–Landé lattice magnitude rises sharply with ionic charge product and small radius', unit: 'Scaling law' },
    ],
    validity: [
      'WATCH NCERT CONVENTION: In Born–Haber Hess sum using $\\Delta_{\\text{lat}}H > 0$ (dissociation energy), SUBTRACT $\\Delta_{\\text{lat}}H$ (or add $\\Delta_{\\text{lat}}H_{\\text{form}} < 0$)!',
      'Watch stoichiometry cleanly! For $\\mathrm{MgCl_2}$ or $\\mathrm{Al_2O_3}$: $\\mathrm{Mg}$ uses $\\mathrm{IE_1 + IE_2}$ ($+$ BOTH!) and TWO $e^-$ gains $2\\times \\Delta_{eg}H(\\mathrm{Cl})$; for $\\mathrm{MgO}$, $\\Delta_{eg}H_1(\\mathrm{O}) + \\Delta_{eg}H_2(\\mathrm{O}) \\approx -141 + 744 = +603\\text{ kJ/mol}$ net positive!',
    ],
    examApplication:
      'Solves lattice enthalpy or unknown electron gain enthalpy (e.g. $\\Delta_{eg}H(\\mathrm{F})$ or $\\Delta_{eg}H_2(\\mathrm{O})$) for $\\mathrm{NaCl, MgCl_2, CaO, MgO}$.',
    iiserTips:
      'Why does $\\mathrm{MgO}$ exist despite $\\mathrm{IE_1+IE_2} > 2180\\text{ kJ}$ AND $\\Delta_{eg}H_{\\text{sum}}(\\mathrm{O\\to O^{2-}}) > +600\\text{ kJ}$? Massive $-3800\\text{ kJ/mol}$ $2+ / 2-$ lattice assembly energy rescues the cycle!',
    commonTrap:
      'Forgetting stoichiometry $2$ in $\\frac{1}{2}\\mathrm{Cl_2}$ vs $\\mathrm{Cl_2}$ for $\\mathrm{MX_2}$ salts, OR confusing positive NCERT lattice dissociation enthalpy ($+788\\text{ kJ}$) with negative formation energy ($-788\\text{ kJ}$)!',
    crossRefs: ['ch7-m05-01', 'ch7-m05-05'],
    isHighYield: true,
  },
  {
    id: 'ch7-m05-05',
    chapterId: 7,
    moduleId: 5,
    category: 'Solution & Hydration',
    title: 'Enthalpy of Solution & Hydrated vs Anhydrous Salt Cycle',
    latex: String.raw`\Delta_{\text{sol}}H^\circ = \Delta_{\text{lat}}H^\circ_{\text{diss}}\,(>0) + \Delta_{\text{hyd}}H^\circ\,(<0) \qquad\Big|\quad \Delta_{\text{hyd}}H^\circ(\text{salt}\to\text{hydrate}) = \Delta_{\text{sol}}H^\circ_{\text{anhyd}} - \Delta_{\text{sol}}H^\circ_{\text{hydrate}}`,
    description:
      'Dissolving 1 mole of ionic solid in infinite solvent proceeds via two conceptual steps: breaking the crystal lattice into gaseous ions ($+\\Delta_{\\text{lat}}H > 0$) followed by hydrating those ions ($+\\Delta_{\\text{hyd}}H < 0$). Similarly, the enthalpy of hydration from anhydrous salt to its solid crystal hydrate equals the difference of their solution enthalpies.',
    variables: [
      { symbol: String.raw`\Delta_{\text{hyd}}H^\circ`, meaning: 'Exothermic ion–dipole hydration enthalpy (increases sharply with charge density $q/r$)', unit: '$\\mathrm{kJ\\,mol^{-1}}$' },
      { symbol: String.raw`\Delta_{\text{sol}}H^\circ`, meaning: 'Can be negative ($\\mathrm{CaCl_2, NaOH, CuSO_4}$) or slightly positive ($\\mathrm{NaCl, KCl, NH_4Cl}$)', unit: '$\\mathrm{kJ\\,mol^{-1}}$' },
    ],
    validity: [
      'Example: $\\mathrm{CuSO_4}(s)$ ($-66.5\\text{ kJ}$) vs $\\mathrm{CuSO_4\\cdot 5H_2O}(s)$ ($+11.7\\text{ kJ}$) $\\implies \\Delta_{\\text{hyd}}H^\\circ = -66.5 - (+11.7) = -78.2\\text{ kJ/mol}$',
      'Endothermic salts ($\\Delta_{\\text{sol}}H > 0$ like $\\mathrm{NaCl} = +4\\text{ kJ/mol}$) STILL dissolve spontaneously because ion release creates huge $+\\Delta S_{\\text{sol}}$!',
    ],
    examApplication:
      'Top NCERT / JEE test comparing $\\mathrm{CuSO_4} / \\mathrm{BaCl_2}$ anhydrous vs hydrated dissolution and predicting solubility trends.',
    iiserTips:
      'Draw a two-arrow triangle converging on the SAME aqueous solution $\\mathrm{Cu^{2+}}(aq)+\\mathrm{SO_4^{2-}}(aq)$: Path 1 (anhydrous $\\to$ solution) $=$ Path 2 (anhydrous $\\to$ hydrate $+$ hydrate $\\to$ solution), immediately yielding $\\Delta_{\\text{hyd}}H = \\Delta_{\\text{sol}}H_{\\text{anhyd}} - \\Delta_{\\text{sol}}H_{\\text{hyd}}$ with zero guesswork!',
    commonTrap:
      'Adding instead of subtracting $\\Delta_{\\text{sol}}H_{\\text{hydrate}}$ ($+11.7$), getting $-54.8$ instead of $-78.2\\text{ kJ/mol}$ for $\\mathrm{CuSO_4}$ hydration!',
    crossRefs: ['ch7-m05-04', 'ch7-m06-01'],
    isHighYield: true,
  },
  {
    id: 'ch7-m05-06',
    chapterId: 7,
    moduleId: 5,
    category: 'Neutralization & Dilution',
    title: 'Enthalpy of Neutralization & the HF Exothermic Anomaly',
    latex: String.raw`\mathrm{H^+(aq)} + \mathrm{OH^-(aq)} \to \mathrm{H_2O(l)},\quad \Delta_{\text{neut}}H^\circ = -57.1\;\mathrm{kJ\,eq^{-1}}\;(-13.7\;\mathrm{kcal\,eq^{-1}})`,
    description:
      'Any dilute strong acid + strong base releases nearly constant $-57.1\\text{ kJ per gram-equivalent}$ ($-13.7\\text{ kcal}$) because spectator ions remain unassociated and only $\\mathrm{H^+ + OH^- \\to H_2O}$ occurs. Weak acids/bases usually release less heat due to endothermic ionization enthalpy ($\\Delta_{\\text{ion}}H > 0$), EXCEPT $\\mathrm{HF}$!',
    variables: [
      { symbol: String.raw`\Delta_{\text{neut}}H^\circ_{\text{weak}}`, meaning: '$-57.1 + \\Delta_{\\text{ion}}H_{\\text{acid/base}}$ (e.g. $\\mathrm{CH_3COOH + NaOH} \\approx -55.2\\text{ kJ/eq} \\implies \\Delta_{\\text{ion}}H \\approx +1.9\\text{ kJ}$)', unit: '$\\mathrm{kJ\\,eq^{-1}}$' },
      { symbol: String.raw`\mathrm{HF + NaOH}`, meaning: 'Anomalously releases $-68.6\\text{ kJ eq}^{-1}$ ($|{\\Delta H}| > 57.1$) due to intense $\\mathrm{F^-}$ hydration!', unit: 'Anomaly' },
    ],
    validity: [
      'Diprotic/tribasic strong stoichiometry: $1\\text{ mol }\\mathrm{H_2SO_4} + 2\\text{ mol }\\mathrm{NaOH}$ forms $2\\text{ mol }\\mathrm{H_2O} \\implies 2\\times (-57.1) = -114.2\\text{ kJ}$!',
      'Weak electrolyte neutralization $\\mathrm{NH_4OH + CH_3COOH}$ incurs BOTH acid + base ionization costs ($\\sim -51\\text{ kJ/eq}$), while $\\mathrm{H_2SO_4 + Ba(OH)_2}$ adds $\\mathrm{BaSO_4}(s)$ lattice precipitation heat!',
    ],
    examApplication:
      'Direct NCERT/JEE questions calculating weak-acid enthalpy of ionization from neutralization calorimetry and spotting the $\\mathrm{HF}$ outlier.',
    iiserTips:
      'Look closely for $\\mathrm{Ba(OH)_2 + H_2SO_4}$ in tricky MCQs: in addition to $2\\times (-57.1) = -114.2\\text{ kJ}$ from $2\\text{ eq}$ of water formed, insoluble $\\mathrm{BaSO_4}(s)$ precipitates exothermically ($\\sim -19\\text{ kJ}$ extra)!',
    commonTrap:
      'Claiming weak $\\mathrm{HF}$ releases LESS than $57.1\\text{ kJ/eq}$ just because $K_a(\\mathrm{HF})$ is small—huge negative $\\Delta_{\\text{hyd}}H(\\mathrm{F^-}) \\approx -515\\text{ kJ/mol}$ overcomes $\\mathrm{H-F}$ bond breaking, yielding $-68.6\\text{ kJ/eq}$!',
    crossRefs: ['ch7-m03-02', 'ch7-m05-05'],
    isHighYield: true,
  },

  // =====================================================================
  // MODULE 6: SPONTANEITY & ENTROPY (6 Cards)
  // =====================================================================
  {
    id: 'ch7-m06-01',
    chapterId: 7,
    moduleId: 6,
    category: 'Entropy & Second Law',
    title: 'Entropy Change, Clausius Inequality & Second Law Spontaneity',
    latex: String.raw`dS = \frac{\delta q_{\text{rev}}}{T} \qquad \Delta S_{\text{total}} = \Delta S_{\text{sys}} + \Delta S_{\text{surr}} > 0\;\;(\text{spontaneous}) \qquad \Delta S_{\text{surr}} = \frac{q_{\text{surr}}}{T_{\text{surr}}} = -\frac{\Delta H_{\text{sys}}}{T}`,
    description:
      'Entropy $S$ quantifies microscopic energy dispersal and randomness as a strict state function ($dS = \\delta q_{\\text{rev}}/T$). By the Second Law, any spontaneous natural process strictly increases total universe entropy ($\\Delta S_{\\text{total}} > 0$), while a reversible equilibrium step maintains $\\Delta S_{\\text{total}} = 0$.',
    variables: [
      { symbol: String.raw`\Delta S_{\text{sys}}`, meaning: 'System entropy computed ALWAYS via a reversible connecting path ($\\mathrm{J\\,K^{-1}\\,mol^{-1}}$)', unit: '$\\mathrm{J\\,K^{-1}\\,mol^{-1}}$' },
      { symbol: String.raw`\Delta S_{\text{surr}}`, meaning: 'Surroundings heat reservoir acts reversibly at constant $T,P$: $\\Delta S_{\\text{surr}} = -\\Delta H_{\\text{sys}}/T$', unit: '$\\mathrm{J\\,K^{-1}\\,mol^{-1}}$' },
    ],
    validity: [
      'Clausius inequality for arbitrary real paths: $\\Delta S_{\\text{sys}} \\ge \\int \\frac{\\delta q_{\\text{actual}}}{T}$ ($=$ for reversible, $>$ for irreversible)',
      'Because surroundings are huge, transferring actual heat $q_{\\text{sys}}$ alters surroundings reversibly: $\\Delta S_{\\text{surr}} = -q_{\\text{actual,sys}}/T$',
    ],
    examApplication:
      'Computes $\\Delta S_{\\text{total}}$ to decide spontaneity of isothermal chemical reactions, freezing below $0^\\circ\\text{C}$, and irreversible gas expansions.',
    iiserTips:
      'Why does liquid water freeze spontaneously at $-10^\\circ\\text{C}$ even though $\\Delta S_{\\text{sys}} < 0$ (liquid becomes ordered ice)? Exothermic heat $-\\Delta_{\\text{fus}}H$ dumps MORE positive entropy into the $-10^\\circ\\text{C}$ surroundings: $|\\Delta S_{\\text{surr}}| > |\\Delta S_{\\text{sys}}|$ so $\\Delta S_{\\text{total}} > 0$!',
    commonTrap:
      'Requiring $\\Delta S_{\\text{sys}} > 0$ alone for spontaneity—exothermic ordering reactions like freezing or crystallization easily have $\\Delta S_{\\text{sys}} < 0$ while $\\Delta S_{\\text{total}} > 0$!',
    crossRefs: ['ch7-m06-02', 'ch7-m07-01'],
    isHighYield: true,
  },
  {
    id: 'ch7-m06-02',
    chapterId: 7,
    moduleId: 6,
    category: 'Process Entropy',
    title: 'Ideal Gas Entropy Formulas (T, V and T, P Variables)',
    latex: String.raw`\Delta S_{\text{sys}} = nC_{V,m}\ln\frac{T_2}{T_1} + nR\ln\frac{V_2}{V_1} = nC_{P,m}\ln\frac{T_2}{T_1} - nR\ln\frac{P_2}{P_1}`,
    description:
      'Combining First Law $dq_{\\text{rev}} = nC_{V,m}dT + P\\,dV$ with $PV=nRT$ and dividing by $T$ yields the universal state-function formula for $\\Delta S_{\\text{sys}}$ of any ideal gas process between $(T_1, V_1, P_1)$ and $(T_2, V_2, P_2)$—valid identically for BOTH reversible and irreversible steps!',
    variables: [
      { symbol: String.raw`nC_{V,m}\ln(T_2/T_1)`, meaning: 'Thermal heating term at constant volume ($= 2.303\\,nC_{V,m}\\log_{10}(T_2/T_1)$)', unit: '$\\mathrm{J\\,K^{-1}}$' },
      { symbol: String.raw`nR\ln(V_2/V_1)`, meaning: 'Isothermal expansion/compression volume dispersion term ($>0$ for $V_2>V_1$)', unit: '$\\mathrm{J\\,K^{-1}}$' },
    ],
    validity: [
      'Condensed-phase heating ($S(s)$ or liquid at constant $P$): $\\Delta S = nC_{P,m}\\ln(T_2/T_1) = mc\\ln(T_2/T_1)$',
      'Watch the MINUS sign in the pressure form: $-nR\\ln(P_2/P_1) = +nR\\ln(P_1/P_2)$ (compression $P_2 > P_1$ lowers entropy!)',
    ],
    examApplication:
      'Universal calculator for heating, cooling, compressing, or expanding ideal gases, copper blocks, or liquid water.',
    iiserTips:
      'Check quick special limits: Constant $T \\implies nR\\ln(V_2/V_1)$; Constant $V \\implies nC_V\\ln(T_2/T_1)$; Constant $P \\implies nC_P\\ln(T_2/T_1)$!',
    commonTrap:
      'Writing $+nR\\ln(P_2/P_1)$ with a PLUS sign—higher pressure means smaller volume ($V_2 < V_1$), which DECREASES entropy, so it MUST be $-nR\\ln(P_2/P_1)$!',
    crossRefs: ['ch7-m06-01', 'ch7-m06-03'],
    isHighYield: true,
  },
  {
    id: 'ch7-m06-03',
    chapterId: 7,
    moduleId: 6,
    category: 'Mixing & Free Expansion',
    title: 'Entropy of Mixing, Irreversible Free Expansion & Reversible Adiabat',
    latex: String.raw`\Delta_{\text{mix}}S_{\text{ideal}} = -n_{\text{tot}}R\sum_i x_i\ln x_i > 0 \quad\Big|\quad \text{Free Exp.: }\Delta S_{\text{sys}} = \Delta S_{\text{tot}} = nR\ln\frac{V_2}{V_1} > 0 \quad\Big|\quad \text{Rev. Adiab: }\Delta S_{\text{sys}} = 0`,
    description:
      'Mixing non-reacting ideal gases ($\\Delta_{\\text{mix}}H = 0$, constant $T, P$) increases entropy spontaneously because each component expands from $V_i$ to $V_{\\text{total}}$ ($x_i < 1 \\implies -\\ln x_i > 0$). In adiabatic free expansion vs vacuum ($q=0, w=0, \\Delta T=0$), $\\Delta S_{\\text{surr}} = 0$, yet $\\Delta S_{\\text{sys}} = nR\\ln(V_2/V_1) > 0$, proving irreversibility!',
    variables: [
      { symbol: String.raw`x_i`, meaning: 'Mole fraction of ideal gas $i$ in the final mixture ($\\sum x_i = 1$)', unit: 'Dimensionless' },
      { symbol: String.raw`\text{Reversible Adiabat}`, meaning: 'Since $q_{\\text{rev}} = 0$ at every infinitesimal step, $\\Delta S_{\\text{sys}} = \\Delta S_{\\text{surr}} = 0$ (Isentropic)', unit: '$\\Delta S = 0$' },
    ],
    validity: [
      'Equimolar 1:1 mixing of 2 different ideal gases ($n_{\\text{tot}}=2$, $x_1=x_2=0.5$): $\\Delta_{\\text{mix}}S = 2R\\ln 2 = +11.53\\text{ J K}^{-1}$, and $\\Delta_{\\text{mix}}G = -T\\Delta_{\\text{mix}}S = -2RT\\ln 2 < 0$',
      'Mixing TWO IDENTICAL gases at identical $(T, P)$ gives $\\Delta_{\\text{mix}}S = 0$ (Gibbs Paradox — indistinguishable molecules!)',
    ],
    examApplication:
      'Tests the sharpest IISER distinction: comparing $\\Delta S_{\\text{sys}}$, $\\Delta S_{\\text{surr}}$, and $\\Delta S_{\\text{total}}$ between reversible isothermal, reversible adiabatic, and irreversible free expansion!',
    iiserTips:
      'Verify Isentropic consistency using $\\Delta S = nC_V\\ln(T_2/T_1) + nR\\ln(V_2/V_1) = 0$: exponentiating immediately reproduces $T_1 V_1^{R/C_V} = T_2 V_2^{R/C_V} \\implies T V^{\\gamma-1} = \\text{const}$!',
    commonTrap:
      'Setting $\\Delta S_{\\text{sys}} = 0$ for irreversible free expansion just because $q = 0$! Remember $q = 0$ sets $\\Delta S_{\\text{surr}} = 0$, NEVER $\\Delta S_{\\text{sys}}$!',
    crossRefs: ['ch7-m02-02', 'ch7-m02-03'],
    isHighYield: true,
  },
  {
    id: 'ch7-m06-04',
    chapterId: 7,
    moduleId: 6,
    category: 'Phase Entropy',
    title: "Phase Transition Entropy & Trouton's Rule (vs Water / Formic Acid)",
    latex: String.raw`\Delta_{\text{tr}}S = \frac{\Delta_{\text{tr}}H}{T_{\text{tr}}\;(\text{in K})} \qquad \text{Trouton's Rule (normal liquids): }\Delta_{\text{vap}}S^\circ = \frac{\Delta_{\text{vap}}H^\circ}{T_b} \approx 85\text{–}88\;\mathrm{J\,mol^{-1}\,K^{-1}}`,
    description:
      'Reversible equilibrium phase changes (melting at $T_f$, boiling at $T_b$) occur at constant $T$ and $P$ ($\\Delta G = 0$), so $\\Delta_{\\text{tr}}S = \\Delta_{\\text{tr}}H / T_{\\text{tr}}$. Normal non-associated liquids share a universal boiling entropy jump of $\\sim 85$–$88\\text{ J mol}^{-1}\\text{K}^{-1}$ (Trouton’s Rule).',
    variables: [
      { symbol: String.raw`T_{\text{tr}}`, meaning: 'Equilibrium transition temperature STRICTLY IN KELVIN ($T_f$ or $T_b$)', unit: '$\\mathrm{K}$' },
      { symbol: String.raw`\Delta_{\text{vap}}S^\circ(\mathrm{H_2O})`, meaning: '$40\\,660 / 373.15 \\approx 109\\text{ J mol}^{-1}\\text{K}^{-1}$ ($>88$ due to liquid H-bond order!)', unit: '$\\mathrm{J\\,mol^{-1}\\,K^{-1}}$' },
    ],
    validity: [
      'Notice the two opposite Trouton deviations: liquid H-bonded $\\mathrm{H_2O, NH_3, EtOH}$ give HIGHER $\\Delta_{\\text{vap}}S^\\circ > 100$ (liquid is abnormally ordered!), whereas dimerizing $\\mathrm{HCOOH/CH_3COOH}$ vapours give LOWER $\\Delta_{\\text{vap}}S^\\circ < 65$ (vapour stays H-bonded dimers!)',
      'Order of phase entropies for $1\\text{ mol}$ substance: $\\Delta_{\\text{sub}}S > \\Delta_{\\text{vap}}S \\gg \\Delta_{\\text{fus}}S > 0$',
    ],
    examApplication:
      'Quickly computes normal boiling point $T_b$ or $\\Delta_{\\text{vap}}H$ for organic hydrocarbons and identifies H-bonding Trouton outliers.',
    iiserTips:
      'Ice fusion entropy benchmark: $\\Delta_{\\text{fus}}H(\\mathrm{H_2O}) = 6010\\text{ J mol}^{-1}$ at $273.15\\text{ K} \\implies \\Delta_{\\text{fus}}S = +22.0\\text{ J mol}^{-1}\\text{K}^{-1}$ (about $5\\times$ smaller than $\\Delta_{\\text{vap}}S = 109$)!',
    commonTrap:
      'Plugging Celsius ($100^\\circ\\text{C}$ instead of $373.15\\text{ K}$) OR leaving $\\Delta H$ in kJ while expecting $\\mathrm{J\\,mol^{-1}\\,K^{-1}}$!',
    crossRefs: ['ch7-m04-05', 'ch7-m06-05'],
    isHighYield: true,
  },
  {
    id: 'ch7-m06-05',
    chapterId: 7,
    moduleId: 6,
    category: 'Third Law',
    title: 'Boltzmann Statistical Entropy, Third Law & Residual Entropy',
    latex: String.raw`S = k_B\ln W \qquad\Big|\quad \text{Third Law: }\lim_{T\to 0\text{ K}} S_{\text{perfect crystal}} = 0 \qquad\Big|\quad S_0(\text{disordered crystal}) = R\ln w\;\;(\mathrm{CO}: R\ln 2,\;\text{Ice}: R\ln\tfrac{3}{2})`,
    description:
      'Boltzmann defines absolute entropy from accessible microstates $W$ ($k_B = R/N_A = 1.38\\times 10^{-23}\\text{ J K}^{-1}$). The Third Law (Nernst–Planck) anchors absolute entropy $S = 0$ ONLY for pure, perfectly ordered crystals at $0\\text{ K}$, allowing absolute standard molar entropies $S_m^\\circ > 0$ for all substances (even elements!) at $298\\text{ K}$.',
    variables: [
      { symbol: String.raw`W`, meaning: 'Total microstates $w^{N_A}$ (e.g. $2$ random head-tail orientations $\\mathrm{CO}$ vs $\\mathrm{OC}$ $\\implies S_0 = k_B\\ln 2^{N_A} = R\\ln 2$)', unit: 'Microstates' },
      { symbol: String.raw`S_m^\circ(298\text{ K})`, meaning: 'Absolute molar entropy of ANY element/compound at $298\\text{ K}$ ($\\mathrm{O_2} = 205$, $\\mathrm{C_{graph}} = 5.7\\text{ J K}^{-1}\\text{mol}^{-1}$, NEVER zero!)', unit: '$\\mathrm{J\\,mol^{-1}\\,K^{-1}}$' },
    ],
    validity: [
      'Known $0\\text{ K}$ residual entropy crystals ($S_0 > 0$): $\\mathrm{CO, NO, N_2O}$ ($R\\ln 2 = 5.76\\text{ J K}^{-1}\\text{mol}^{-1}$), $\\mathrm{H_2O}$ ice (Pauling $R\\ln(3/2) = 3.37\\text{ J K}^{-1}\\text{mol}^{-1}$), $\\mathrm{CH_3D}$ ($R\\ln 4$)',
      'Reaction entropy sum always uses ALL species: $\\Delta_r S^\\circ = \\sum \\nu_P S_m^\\circ(P) - \\sum \\nu_R S_m^\\circ(R)$ (elements NOT omitted!)',
    ],
    examApplication:
      'Direct NCERT/IISER question finding residual entropy of $\\mathrm{CO}$, $\\mathrm{N_2O}$, $\\mathrm{CFCl_3}$ crystals or trapping students into setting $S_m^\\circ(\\mathrm{O_2})=0$.',
    iiserTips:
      'Distinguish the two zero rules effortlessly: $\\Delta_f H^\\circ = 0$ and $\\Delta_f G^\\circ = 0$ for pure reference elements at $298\\text{ K}$, whereas $S_m^\\circ = 0$ applies ONLY to perfect crystals at $0\\text{ K}$ ($S_m^\\circ > 0$ for ALL elements at $298\\text{ K}$)!',
    commonTrap:
      'Setting $S_m^\\circ(\\mathrm{H_2}) = 0$ or $S_m^\\circ(\\mathrm{C_{graphite}}) = 0$ when computing $\\Delta_r S^\\circ = \\sum S_P^\\circ - \\sum S_R^\\circ$ at $298\\text{ K}$!',
    crossRefs: ['ch7-m04-02', 'ch7-m07-02'],
    isHighYield: true,
  },
  {
    id: 'ch7-m06-06',
    chapterId: 7,
    moduleId: 6,
    category: 'Thermal Cycles',
    title: 'Carnot Engine Efficiency & Refrigerator Coefficient of Performance',
    latex: String.raw`\eta_{\text{Carnot}} = \frac{|w_{\text{net}}|}{q_h} = 1 - \frac{T_c}{T_h} \qquad\Big|\quad \oint \frac{\delta q_{\text{rev}}}{T} = \frac{q_h}{T_h} + \frac{q_c}{T_c} = 0 \qquad\Big|\quad \mathrm{COP}_{\text{fridge}} = \frac{q_c}{|w|} = \frac{T_c}{T_h - T_c}`,
    description:
      'A reversible Carnot cycle (isothermal expansion at $T_h$ $\\to$ adiabatic expansion $T_h\\to T_c$ $\\to$ isothermal compression at $T_c$ $\\to$ adiabatic compression $T_c\\to T_h$) achieves the theoretical maximum thermal-to-work conversion efficiency allowed by the Second Law.',
    variables: [
      { symbol: String.raw`T_h,\,T_c`, meaning: 'Hot source and cold sink temperatures STRICTLY in Kelvin ($T_h > T_c$)', unit: '$\\mathrm{K}$' },
      { symbol: String.raw`\eta`, meaning: 'Thermal efficiency ($0 < \\eta < 1$; cannot reach $100\\%$ unless $T_c = 0\\text{ K}$)', unit: 'Fraction' },
    ],
    validity: [
      'Clausius cycle theorem proves $\\frac{q_h}{T_h} = \\frac{|q_c|}{T_c}$ reversibly, while any real engine gives $\\eta_{\\text{real}} < \\eta_{\\text{Carnot}}$',
      'Refrigerator work minimum to extract heat $q_c$ at $T_c$ and reject to room $T_h$: $w_{\\text{min}} = q_c (T_h - T_c)/T_c$',
    ],
    examApplication:
      'Solves minimum refrigerator electrical work to freeze water at $273\\text{ K}$ or compares maximum efficiency between reservoir pairs.',
    iiserTips:
      'Notice the quick bridge $\\mathrm{COP} = \\frac{1 - \\eta}{\\eta}$! Checking that $T_h, T_c$ are in Kelvin prevents 90% of Carnot mistakes.',
    commonTrap:
      'Plugging degrees Celsius ($27^\\circ\\text{C}, 127^\\circ\\text{C}$) directly into $1 - T_c/T_h$ instead of $1 - 300/400 = 25\\%$!',
    crossRefs: ['ch7-m01-02', 'ch7-m06-01'],
    isHighYield: false,
  },

  // =====================================================================
  // MODULE 7: GIBBS ENERGY CHANGE, EQUILIBRIUM & VAN 'T HOFF (6 Cards)
  // =====================================================================
  {
    id: 'ch7-m07-01',
    chapterId: 7,
    moduleId: 7,
    category: 'Gibbs Criterion',
    title: 'Gibbs Free Energy (ΔG), Universe Entropy Bridge & Useful Work',
    latex: String.raw`G = H - TS \qquad \Delta G = \Delta H - T\Delta S = -T\,\Delta S_{\text{total}} \quad(\text{const }T,P) \qquad\Big|\quad -\Delta G_{T,P} = w_{\text{useful,max}} = nFE_{\text{cell}}`,
    description:
      'Gibbs free energy shifts the Second Law entirely onto system properties at constant $(T, P)$: multiplying $\\Delta S_{\\text{total}} = \\Delta S_{\\text{sys}} - \\Delta H_{\\text{sys}}/T$ by $(-T)$ yields $\\Delta G = \\Delta H - T\\Delta S = -T\\Delta S_{\\text{total}}$, so $\\Delta G < 0$ guarantees spontaneous progression, $\\Delta G = 0$ marks equilibrium, and $-\\Delta G$ equals maximum non-expansion useful work.',
    variables: [
      { symbol: String.raw`\Delta G`, meaning: 'System Gibbs energy change ($< 0$ exergonic/spontaneous, $> 0$ endergonic, $= 0$ equilibrium)', unit: '$\\mathrm{kJ\\,mol^{-1}}$' },
      { symbol: String.raw`w_{\text{useful,max}}`, meaning: 'Maximum electrical/biological/shaft work extractable beyond unavoidable $PV$ expansion', unit: '$\\mathrm{kJ}$' },
    ],
    validity: [
      'Standard Gibbs of formation $\\Delta_f G^\\circ = 0$ for reference elements at $298\\text{ K}, 1\\text{ bar}$, giving $\\Delta_r G^\\circ = \\sum \\nu_P\\Delta_f G^\\circ_P - \\sum \\nu_R\\Delta_f G^\\circ_R$',
      'Differential Maxwell identity: $dG = V\\,dP - S\\,dT$ (giving $(\\partial G/\\partial P)_T = V > 0$ and $(\\partial G/\\partial T)_P = -S < 0$)',
    ],
    examApplication:
      'Computes $\\Delta_r G^\\circ$ at constant $(T,P)$, fuel-cell efficiency $\\eta_{\\text{cell}} = \\Delta G / \\Delta H$, and electrochemical work.',
    iiserTips:
      'Remember $dG = V\\,dP - S\\,dT$! For 1 mol ideal gas isothermally compressed/expanded from $P_1 \\to P_2$, integrating $V\\,dP = (nRT/P)\\,dP$ instantly gives $\\Delta G = nRT\\ln(P_2/P_1) = nRT\\ln(V_1/V_2)$!',
    commonTrap:
      'Mixing units between $\\Delta H$ ($\\mathrm{kJ}$) and $\\Delta S$ ($\\mathrm{J\\,K^{-1}}$) inside $\\Delta G = \\Delta H - T\\Delta S$—ALWAYS divide $\\Delta S$ by $1000$!',
    crossRefs: ['ch7-m06-01', 'ch7-m07-02'],
    isHighYield: true,
  },
  {
    id: 'ch7-m07-02',
    chapterId: 7,
    moduleId: 7,
    category: 'Gibbs Quadrants',
    title: 'Four-Quadrant Spontaneity Regimes & Crossover Temperature T*',
    latex: String.raw`T^* = \frac{\Delta H}{\Delta S} = \frac{1000\,\Delta H\;(\text{kJ})}{\Delta S\;(\text{J/K})} \quad\Big|\quad (-,+)\!:\text{all }T\quad|\quad (+,-)\!:\text{never}\quad|\quad (-,-)\!: T < T^*\quad|\quad (+,+)\!: T > T^*`,
    description:
      'Depending on the algebraic signs of $\\Delta H$ and $\\Delta S$ in $\\Delta G = \\Delta H - T\\Delta S$: opposite-sign pairs are temperature-unconditional ($(-,+)$ always spontaneous; $(+,-)$ never spontaneous without external coupling), whereas matched-sign pairs flip spontaneity at threshold $T^* = \\Delta H / \\Delta S$.',
    variables: [
      { symbol: String.raw`T^*`, meaning: 'Equilibrium crossover temperature ($\Delta G = 0$) when $\\Delta H$ and $\\Delta S$ share identical signs', unit: '$\\mathrm{K}$' },
      { symbol: String.raw`A = U - TS`, meaning: 'Helmholtz free energy ($\\Delta A < 0$ spontaneous at constant $T, V$; $-\\Delta A = w_{\\text{total,max}}$)', unit: '$\\mathrm{kJ\\,mol^{-1}}$' },
    ],
    validity: [
      'Exothermic ordering $(-,-)$, e.g. freezing, Haber ammonia $\\mathrm{N_2 + 3H_2 \\to 2NH_3}$, adsorption: spontaneous ONLY at LOW temperature ($T < T^*$)',
      'Endothermic disordering $(+,+)$, e.g. melting, $\\mathrm{CaCO_3(s) \\to CaO + CO_2}$ ($T^* \\approx 1112\\text{ K}$), water dissociation: spontaneous ONLY at HIGH temperature ($T > T^*$)',
    ],
    examApplication:
      'Highest-yield Chapter 7 calculation: find the minimum decomposition/smelting temperature $T^*$ from $\\Delta H^\\circ$ and $\\Delta S^\\circ$ data.',
    iiserTips:
      'Multiply $\\Delta H$ in kJ by $1000$ BEFORE dividing by $\\Delta S$ in $\\mathrm{J\\,K^{-1}}$! If $\\Delta H = +178\\text{ kJ}$ and $\\Delta S = +160\\text{ J K}^{-1}$, $T^* = 178\\,000 / 160 = 1112.5\\text{ K}$!',
    commonTrap:
      'Claiming $(+,+)$ reactions become spontaneous on cooling, OR dividing $178\\text{ kJ} / 160\\text{ J K}^{-1} = 1.11\\text{ K}$ without the $\\times 1000$ conversion!',
    crossRefs: ['ch7-m07-01', 'ch7-m07-06'],
    isHighYield: true,
  },
  {
    id: 'ch7-m07-03',
    chapterId: 7,
    moduleId: 7,
    category: 'Gibbs & Equilibrium',
    title: "Van 't Hoff Reaction Isotherm (Δ_rG = Δ_rG° + RT ln Q) & Reaction Direction",
    latex: String.raw`\Delta_r G = \Delta_r G^\circ + RT\ln Q = RT\ln\frac{Q}{K} \qquad\Big|\quad Q < K \implies \Delta_r G < 0\;(\to),\quad Q = K \implies \Delta_r G = 0,\quad Q > K \implies \Delta_r G > 0\;(\leftarrow)`,
    description:
      'Instantaneous non-equilibrium composition ($Q$) shifts real $\\Delta_r G$ relative to the $1\\text{ bar}$ standard gap $\\Delta_r G^\\circ$. Even when $\\Delta_r G^\\circ > 0$ ($K < 1$, product-unfavored at standard pressures), starting with pure reactants makes $Q \\approx 0 < K$ so $\\Delta_r G \\ll 0$ drives forward reaction until $Q = K$.',
    variables: [
      { symbol: String.raw`Q`, meaning: 'Reaction quotient evaluated in pressures ($\\mathrm{bar}$, $Q_P$) or molarity ($\\mathrm{M}$, $Q_c$)', unit: 'Dimensionless' },
      { symbol: String.raw`\Delta_r G\text{ vs }\Delta_r G^\circ`, meaning: '$\\Delta_r G = 0$ holds ALWAYS at equilibrium, whereas $\\Delta_r G^\\circ$ is a fixed $T$-dependent constant!', unit: '$\\mathrm{kJ\\,mol^{-1}}$' },
    ],
    validity: [
      'Strictly compare $Q$ against $K$ at identical state definition ($K_P$ using partial pressures in $\\text{bar}$ with $Q_P$ in $\\text{bar}$)',
      'Notice $\\Delta_r G = RT\\ln(Q/K)$ cleanly matches chemical potential gradients ($\\mu_i = \\mu_i^\\circ + RT\\ln a_i$)',
    ],
    examApplication:
      'Calculates instantaneous $\\Delta_r G$ in non-standard gas mixtures and tests Assertion–Reason confusion over $\\Delta_r G^\\circ > 0$ feasibility.',
    iiserTips:
      'Whenever an Assertion–Reason says "A reaction with $\\Delta_r G^\\circ > 0$ can never produce products", mark FALSE immediately! Pure reactants ($Q \\to 0$) yield $\\ln Q \\to -\\infty$, making $\\Delta_r G < 0$ until equilibrium $Q=K$ is reached!',
    commonTrap:
      'Conflating equilibrium criterion $\\Delta_r G = 0$ with standard $\\Delta_r G^\\circ = 0$—remember $\\Delta_r G^\\circ = 0$ happens ONLY when $K = 1$ precisely!',
    crossRefs: ['ch7-m07-04', 'ch7-m07-05'],
    isHighYield: true,
  },
  {
    id: 'ch7-m07-04',
    chapterId: 7,
    moduleId: 7,
    category: 'Gibbs & Equilibrium',
    title: 'Standard Free Energy, Equilibrium Constant (K) & Cell EMF Bridge',
    latex: String.raw`\Delta_r G^\circ = -RT\ln K = -2.303\,RT\log_{10} K = -nFE^\circ_{\text{cell}} \qquad\Big|\quad \text{At }298\,\mathrm{K}:\; 2.303\,RT = 5.708\,\mathrm{kJ\,mol^{-1}}`,
    description:
      'At dynamic chemical or electrochemical equilibrium ($\\Delta_r G = 0, Q = K$), the reaction isotherm locks standard $\\Delta_r G^\\circ$ directly to the equilibrium constant $K$ and standard cell EMF $E^\\circ_{\\text{cell}}$. At $298\\text{ K}$, every $5.708\\text{ kJ mol}^{-1}$ of negative $\\Delta_r G^\\circ$ boosts $K$ by a factor of $10$.',
    variables: [
      { symbol: String.raw`K`, meaning: 'Thermodynamic equilibrium constant ($K_P$ in bar or $K_c$ matching standard state of $\\Delta G^\\circ$)', unit: 'Dimensionless' },
      { symbol: String.raw`n,\,F`, meaning: 'Balanced electrons transferred; Faraday constant $F = 96\\,485\\text{ C mol}^{-1}$ ($\\approx 96\\,500$)', unit: 'mol, $\\mathrm{C\\,mol^{-1}}$' },
    ],
    validity: [
      '$\\Delta_r G^\\circ < 0 \\iff K > 1 \\iff E^\\circ_{\\text{cell}} > 0$; $\\Delta_r G^\\circ > 0 \\iff K < 1 \\iff E^\\circ_{\\text{cell}} < 0$',
      'Combining two half-cells ($E_1^\\circ, E_2^\\circ$) to find a third half-cell $E_3^\\circ$: NEVER add $E^\\circ$ directly! Always sum extensive $\\Delta G_3^\\circ = \\Delta G_1^\\circ + \\Delta G_2^\\circ \\implies n_3 E_3^\\circ = n_1 E_1^\\circ + n_2 E_2^\\circ$!',
    ],
    examApplication:
      'Flagship IISER / JEE calculation linking thermodynamic $\\Delta_r H^\\circ, \\Delta_r S^\\circ \\to \\Delta_r G^\\circ \\to K_{\\text{eq}}$ AND solving coupled Latimer redox half-cells.',
    iiserTips:
      'Mental math miracle at $298\\text{ K}$: $\\log_{10} K = -\\frac{\\Delta_r G^\\circ(\\text{kJ})}{5.708}$! So $\\Delta_r G^\\circ = -11.42\\text{ kJ} \\implies K = 10^2$; $-17.12\\text{ kJ} \\implies K = 10^3$; $-28.54\\text{ kJ} \\implies K = 10^5$!',
    commonTrap:
      'Using $\\Delta_r G^\\circ$ in kJ against $R = 8.314\\text{ J}$ (missing $1000\\times$ scaling in exponent of $K$), OR adding $E_1^\\circ + E_2^\\circ$ directly across half-reactions with $n_1 \\neq n_2$!',
    crossRefs: ['ch7-m01-03', 'ch7-m07-03'],
    isHighYield: true,
  },
  {
    id: 'ch7-m07-05',
    chapterId: 7,
    moduleId: 7,
    category: "Van 't Hoff Equation",
    title: "Van 't Hoff T-Dependence of K & Integrated Isobar Equation",
    latex: String.raw`\frac{d(\ln K)}{dT} = \frac{\Delta_r H^\circ}{RT^2} \qquad \log_{10}\frac{K_2}{K_1} = \frac{\Delta_r H^\circ}{2.303\,R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right) = \frac{\Delta_r H^\circ}{2.303\,R}\frac{T_2 - T_1}{T_1 T_2}`,
    description:
      'Differentiating $\\ln K = -\\Delta_r H^\\circ/(RT) + \\Delta_r S^\\circ/R$ gives the van ’t Hoff equation—quantifying Le Chatelier’s Principle mathematically. A plot of $\\ln K$ vs $1/T$ is linear with slope $-\\Delta_r H^\\circ/R$ and intercept $+\\Delta_r S^\\circ/R$ (positive slope for exothermic $\\Delta H^\\circ < 0$, negative slope for endothermic $\\Delta H^\\circ > 0$).',
    variables: [
      { symbol: String.raw`\Delta_r H^\circ`, meaning: 'Standard reaction enthalpy assumed constant over $[T_1, T_2]$ (use $R = 8.314\\times 10^{-3}$ if in $\\mathrm{kJ}$)', unit: '$\\mathrm{J\\,mol^{-1}}$ or $\\mathrm{kJ\\,mol^{-1}}$' },
      { symbol: String.raw`T_2 > T_1`, meaning: 'Endothermic ($\\Delta H^\\circ > 0$): $K_2 > K_1$; Exothermic ($\\Delta H^\\circ < 0$): $K_2 < K_1$', unit: '$\\mathrm{K}$' },
    ],
    validity: [
      'Clausius–Clapeyron vaporization equation is the exact liquid–vapour equilibrium case ($K_P = P_{\\text{vap}}$): $\\ln\\frac{P_2}{P_1} = \\frac{\\Delta_{\\text{vap}}H}{R}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)$',
      'Matches sign strictly: when $T_2 > T_1$, $(\\frac{1}{T_1} - \\frac{1}{T_2}) > 0$, so sign of $\\Delta_r H^\\circ$ dictates sign of $\\log_{10}(K_2/K_1)$!',
    ],
    examApplication:
      'Determines $\\Delta_r H^\\circ$ from slopes of $\\log K$ vs $1/T$ plots, predicts $K$ at elevated temperatures, and solves boiling-point vapour pressure changes.',
    iiserTips:
      'Watch $K_P$ vs $K_c$ in $\\frac{d(\\ln K_P)}{dT} = \\frac{\\Delta H^\\circ}{RT^2}$ vs $\\frac{d(\\ln K_c)}{dT} = \\frac{\\Delta U^\\circ}{RT^2}$! Wait—check why: $K_P = K_c(RT)^{\\Delta n_g}$ differs by $(RT)^{\\Delta n_g}$, shifting enthalpy by $\\Delta n_g RT$ down to $\\Delta U^\\circ$ when plotted with $K_c$!',
    commonTrap:
      'Flipping $(1/T_1 - 1/T_2)$ into $(1/T_2 - 1/T_1)$ while keeping $+$ in front, contradicting Le Chatelier’s Principle on heating!',
    crossRefs: ['ch7-m07-04', 'ch7-m06-04'],
    isHighYield: true,
  },
  {
    id: 'ch7-m07-06',
    chapterId: 7,
    moduleId: 7,
    category: 'Coupling & Ellingham',
    title: 'Thermodynamic Coupling & Ellingham Carbon Reduction Slopes',
    latex: String.raw`\Delta_r G_{\text{coupled}} = \Delta_r G_1 + \Delta_r G_2 < 0 \qquad\Big|\quad \text{Ellingham: }\Delta_f G^\circ(T) = \Delta_f H^\circ - T\Delta_f S^\circ\quad\text{with }\mathrm{Slope} = -\Delta S^\circ`,
    description:
      'An unfavourable endergonic reaction ($\\Delta G_1 > 0$) becomes thermodynamically driven when mechanistically coupled via a shared intermediate to a strongly exergonic reaction ($\\Delta G_2 \\ll -\\Delta G_1$, e.g. ATP hydrolysis or carbon oxidation in Ellingham metallurgy). On Ellingham $\\Delta G^\\circ$ vs $T$ plots, $2\\mathrm{C} + \\mathrm{O_2} \\to 2\\mathrm{CO}$ ($\\Delta n_g = +1 > 0$) slopes DOWNWARD ($-\\Delta S < 0$), intersecting all metal oxide lines above critical smelting temperature $T_{\\text{min}}$.',
    variables: [
      { symbol: String.raw`2M + \mathrm{O_2} \to 2M\mathrm{O}`, meaning: 'Gas consumed ($\\Delta n_g = -1 < 0 \\implies \\Delta S^\\circ < 0$) $\\implies$ UPWARD slope ($-\\Delta S^\\circ > 0$)', unit: 'Positive slope' },
      { symbol: String.raw`2\mathrm{C}(s) + \mathrm{O_2}(g) \to 2\mathrm{CO}(g)`, meaning: '$1\\text{ mol }\\mathrm{O_2} \\to 2\\text{ mol }\\mathrm{CO}$ ($\\Delta n_g = +1 > 0$) $\\implies$ ONLY negative downward slope ($-\\Delta S^\\circ < 0$)!', unit: 'Negative slope' },
    ],
    validity: [
      '$\\mathrm{C}(s) + \\mathrm{O_2}(g) \\to \\mathrm{CO_2}(g)$ has $\\Delta n_g = 0 \\implies$ nearly HORIZONTAL flat line ($\\Delta S^\\circ \\approx 0$)',
      'Whenever metal melts or boils on an Ellingham diagram, the curve bends UPWARD sharply because metal disorder increases in reactants ($\\Delta_f S^\\circ$ becomes more negative)!',
    ],
    examApplication:
      'Integrates Thermodynamics + Metallurgy / Bioenergetics: finding the temperature above which Carbon reduces $\\mathrm{FeO/ZnO}$ and why $\\mathrm{Mg}$ reduces $\\mathrm{Al_2O_3}$ below $\\sim 1620\\text{ K}$ while $\\mathrm{Al}$ reduces $\\mathrm{MgO}$ above it!',
    iiserTips:
      'Quick Ellingham rule: the metal/reducing-agent whose oxide line sits LOWER on the $\\Delta G^\\circ$ vs $T$ graph has a more negative formation energy and therefore REDUCES any oxide line lying ABOVE it!',
    commonTrap:
      'Saying $2\\mathrm{C} + \\mathrm{O_2} \\to 2\\mathrm{CO}$ slopes upward like metal oxides—because $2\\text{ gas moles}$ replace $1\\text{ gas mole}$, $\\Delta S > 0$ and the Ellingham slope $(-\\Delta S)$ is uniquely NEGATIVE!',
    crossRefs: ['ch7-m07-02', 'ch7-m07-04'],
    isHighYield: true,
  },
];

export const MASTER_REFERENCE_TABLES: MasterReferenceTable[] = [
  {
    id: 't01',
    title: 'Thermodynamic Property Classification & Path/State Summary',
    subtitle: 'Identify intensive vs extensive scaling and path vs state behaviour before plugging numbers.',
    headers: ['Property / Symbol', 'Type', 'Scaling ($k\\times$ sample)', 'State or Path?', 'Key Subtlety'],
    rows: [
      ['Internal Energy $U$, Enthalpy $H$, Entropy $S$, Gibbs $G$', 'Extensive', '$k\\times$', 'State ($\\oint dX = 0$)', '$S_m^\\circ > 0$ at $298\\text{ K}$ even for elements'],
      ['Heat Capacity $C = q/\\Delta T$', 'Extensive', '$k\\times$ ($C = nC_m$)', 'Path-dependent', 'Varies across $V=\\text{const}, P=\\text{const}$, adiabatic'],
      ['Molar $C_m$, Specific $c$, Density $\\rho$, Temp $T$, Pressure $P$', 'Intensive', 'Invariant ($1\\times$)', 'State (except $c_{\\text{proc}}$)', 'Ratio of two extensive quantities is always intensive'],
      ['Standard Cell EMF $E^\\circ_{\\text{cell}} = -\\Delta G^\\circ/(nF)$', 'Intensive', 'Invariant ($1\\times$)', 'State', 'Never double $E^\\circ$ when multiplying half-cells by $2$!'],
      ['Heat $q$ and Work $w$', 'Process Transfer', '$k\\times$', 'Path ($\\oint \\delta q \\neq 0$)', '$q + w = \\Delta U$ restores state independence!'],
      ['Equilibrium Constant $K = e^{-\\Delta G^\\circ/(RT)}$', 'Mass-Invariant', 'Power $K^k$ on eqn $\\times k$', 'State ($T$-only)', 'Depends ONLY on temperature $T$ and equation stoichiometry'],
    ],
    keyTakeaway:
      'Never confuse extensive total heat capacity $C$ ($\\mathrm{J\\,K^{-1}}$) with intensive molar $C_m$ ($\\mathrm{J\\,mol^{-1}\\,K^{-1}}$), and never scale $E^\\circ_{\\text{cell}}$ by stoichiometric multipliers.',
  },
  {
    id: 't02',
    title: 'Master Gas Process Matrix: $q$, $w$, $\\Delta U$, $\\Delta H$ & $\\Delta S$ ($n$ mol Ideal Gas)',
    subtitle: 'All work expressions strictly follow IUPAC Chemistry sign convention ($w = -P_{\\text{ext}}\\Delta V$).',
    headers: ['Process Type', '$\\Delta U$ & $\\Delta H$', 'Work ($w$)', 'Heat ($q$)', '$\\Delta S_{\\text{sys}}$'],
    rows: [
      ['Isothermal Reversible ($T=\\text{const}$)', '$\\Delta U = 0$, $\\Delta H = 0$', '$-2.303\\,nRT\\log_{10}(V_2/V_1)$', '$-w = +2.303\\,nRT\\log_{10}(V_2/V_1)$', '$nR\\ln(V_2/V_1)$'],
      ['Isothermal Irreversible (const $P_{\\text{ext}}$)', '$\\Delta U = 0$, $\\Delta H = 0$', '$-P_{\\text{ext}}(V_2 - V_1)$', '$-w = +P_{\\text{ext}}(V_2 - V_1)$', '$nR\\ln(V_2/V_1)$ ($\\Delta S_{\\text{tot}} > 0$)'],
      ['Free Vacuum Expansion ($P_{\\text{ext}}=0, q=0$)', '$\\Delta U = 0$, $\\Delta H = 0$', '$0$', '$0$', '$nR\\ln(V_2/V_1)$ ($= \\Delta S_{\\text{tot}}$!)'],
      ['Isochoric ($V=\\text{const}$)', '$nC_{V,m}\\Delta T$, $nC_{P,m}\\Delta T$', '$0$', '$q_V = \\Delta U$', '$nC_{V,m}\\ln(T_2/T_1)$'],
      ['Isobaric ($P=\\text{const}$)', '$nC_{V,m}\\Delta T$, $nC_{P,m}\\Delta T$', '$-P\\Delta V = -nR\\Delta T$', '$q_P = \\Delta H$', '$nC_{P,m}\\ln(T_2/T_1)$'],
      ['Adiabatic Reversible ($q=0, PV^\\gamma=\\text{const}$)', '$nC_{V,m}\\Delta T$, $nC_{P,m}\\Delta T$', '$\\Delta U = \\frac{P_2V_2 - P_1V_1}{\\gamma-1}$', '$0$', '$0$ (Isentropic; $\\Delta S_{\\text{tot}} = 0$)'],
      ['Adiabatic Irreversible ($q=0$, const $P_{\\text{ext}}$)', '$nC_{V,m}\\Delta T$, $nC_{P,m}\\Delta T$', '$-P_{\\text{ext}}(V_2 - V_1) = \\Delta U$', '$0$', '$nC_{V,m}\\ln\\frac{T_2}{T_1} + nR\\ln\\frac{V_2}{V_1} > 0$'],
    ],
    keyTakeaway:
      'State variables ($\\Delta U, \\Delta H, \\Delta S_{\\text{sys}}$) depend ONLY on $(T_1,V_1) \\to (T_2,V_2)$—never change their formulas for irreversible paths!',
  },
  {
    id: 't03',
    title: 'Calorimetry Hardware, Unit Conversions & Ideal-Gas Heat Capacity',
    subtitle: 'Crucial conversion constants and Mayer values separating high-precision numericals.',
    headers: ['System / Constant', 'Exact Numerical Value', 'Governing Formula', 'Key Trap to Avoid'],
    rows: [
      ['Bomb Calorimeter ($V=\\text{const}$)', '$w=0 \\implies q_V = \\Delta U$', '$\\Delta U = (-C_{\\text{cal}}\\Delta T)(M/m)$', 'Thermometer rise ($\\Delta T > 0$) means NEGATIVE $\\Delta U$'],
      ['Coffee-Cup Calorimeter ($P=\\text{const}$)', '$q_P = \\Delta H$', '$\\Delta H = -(m_{\\text{sol}}c + C_{\\text{cup}})\\Delta T / n_{\\text{lim}}$', 'Use combined solution mass ($V_1 + V_2$) and limiting equivalents'],
      ['Gas Constant $R$', '$8.314\\text{ J} = 1.987\\text{ cal}$', '$0.08314\\text{ L}\\cdot\\text{bar} = 0.08206\\text{ L}\\cdot\\text{atm}$', 'Multiply by $10^{-3}$ for $\\mathrm{kJ\\,mol^{-1}\\,K^{-1}}$'],
      ['PV Work Conversions', '$1\\text{ L}\\cdot\\text{bar} = 100.0\\text{ J}$', '$1\\text{ L}\\cdot\\text{atm} = 101.325\\text{ J}$; $1\\text{ cal}=4.184\\text{ J}$', 'Distinguish IUPAC $\\text{bar}$ ($100$) vs $\\text{atm}$ ($101.3$)'],
      ['Monatomic ($\\mathrm{He, Ne, Ar}$)', '$C_V = 1.5R,\\; C_P = 2.5R$', '$\\gamma = 5/3 = 1.67$', 'Valid cleanly at all moderate temperatures'],
      ['Diatomic & Linear ($\\mathrm{N_2, CO_2, C_2H_2}$)', '$C_V = 2.5R,\\; C_P = 3.5R$', '$\\gamma = 7/5 = 1.40$', 'Linear triatomic $\\mathrm{CO_2}$ has $f=5$, NOT $6$!'],
      ['Non-Linear Polyatomic ($\\mathrm{CH_4, H_2O, NH_3}$)', '$C_V = 3.0R,\\; C_P = 4.0R$', '$\\gamma = 4/3 = 1.33$', 'Ignore high-$T$ vibrational modes unless explicitly stated'],
    ],
    keyTakeaway:
      'At $298.15\\text{ K}$: $RT = 2.479\\text{ kJ mol}^{-1}$ and $2.303\\,RT = 5.708\\text{ kJ mol}^{-1}$—knowing both by heart halves calculation time.',
  },
  {
    id: 't04',
    title: 'Enthalpy Reference States & Summation Sign Matrix',
    subtitle: 'Compare Formation, Combustion, Bond Energies, and Born–Haber conventions side-by-side.',
    headers: ['Method / Property', 'Equation Order', 'Zero Reference State', 'Critical Restrictions'],
    rows: [
      ['Enthalpy of Formation ($\\Delta_f H^\\circ$)', '$\\sum \\nu_P \\Delta_f H^\\circ_P - \\sum \\nu_R \\Delta_f H^\\circ_R$', '$\\mathrm{C_{graph}, S_{rhomb}, P_4(white), Br_2(l), I_2(s)}$', 'All allotropes like Diamond ($+1.89\\text{ kJ}$) are non-zero'],
      ['Enthalpy of Combustion ($\\Delta_c H^\\circ$)', '$\\sum \\nu_R \\Delta_c H^\\circ_R - \\sum \\nu_P \\Delta_c H^\\circ_P$', 'Final oxides $\\mathrm{CO_2(g), H_2O(l)}$ take $0$', 'Products have water as LIQUID $\\mathrm{H_2O}(l)$ at $298\\text{ K}$'],
      ['Mean Bond Enthalpy ($BE$)', '$\\sum BE_{\\text{broken}} - \\sum BE_{\\text{formed}}$', 'Isolated gaseous atoms', 'STRICTLY gas-phase: sublime solids ($+717\\text{ C}$) & boil liquids first'],
      ['Neutralization ($\\Delta_{\\text{neut}}H^\\circ$)', '$-57.1\\text{ kJ eq}^{-1} + \\Delta_{\\text{ion}}H + \\dots$', '$\\mathrm{H^+(aq)+OH^-(aq)\\to H_2O(l)}$', '$\\mathrm{HF + NaOH}$ releases $-68.6\\text{ kJ eq}^{-1}$ ($\\mathrm{F^-}$ hydration anomaly)'],
      ['Hydration from Solution Heats', '$\\Delta_{\\text{sol}}H(\\text{anhyd}) - \\Delta_{\\text{sol}}H(\\text{hydrate})$', 'Infinite aqueous dilution ($aq$)', 'Subtract hydrated enthalpy ($\\mathrm{CuSO_4\\cdot 5H_2O}$: $+11.7$) from $-66.5$'],
      ['Resonance Energy ($E_{\\text{res}}$)', '$|\\Delta H_{\\text{calc}}| - |\\Delta H_{\\text{obs}}|$', 'Localized Kekulé model', 'Actual Benzene ($-208$) vs $3\\times(-120)=-360 \\implies 152\\text{ kJ/mol}$'],
    ],
    keyTakeaway:
      'Only Enthalpy of Formation (and Gibbs/Entropy $S_m^\\circ$) uses Products MINUS Reactants; Combustion and Bond Enthalpy BOTH use Reactants MINUS Products!',
  },
  {
    id: 't05',
    title: 'Entropy Laws, Phase Benchmarks & Third Law Residual Offsets',
    subtitle: 'High-yield Second and Third Law quantitative checkpoints tested in NCERT & IISER.',
    headers: ['Concept / System', 'Formula / Benchmark Value', 'Physical Cause / Condition'],
    rows: [
      ['Universe Entropy Criterion', '$\\Delta S_{\\text{total}} = \\Delta S_{\\text{sys}} - \\Delta H_{\\text{sys}}/T > 0$', 'Spontaneous at constant $T,P$ ($=0$ at reversible equilibrium)'],
      ['Normal Boiling Trouton Rule', '$\\Delta_{\\text{vap}}S^\\circ = \\Delta_{\\text{vap}}H/T_b \\approx 85$–$88\\text{ J mol}^{-1}\\text{K}^{-1}$', 'Applies to non-associated nonpolar/weakly polar liquids'],
      ['Water Vaporization ($373\\text{ K}$)', '$\\Delta_{\\text{vap}}H = 40.66\\text{ kJ} \\implies \\Delta_{\\text{vap}}S^\\circ = 109\\text{ J mol}^{-1}\\text{K}^{-1}$', 'Higher than $85$ because liquid water retains H-bonded structure'],
      ['Water Fusion ($273\\text{ K}$)', '$\\Delta_{\\text{fus}}H = 6.01\\text{ kJ} \\implies \\Delta_{\\text{fus}}S^\\circ = 22.0\\text{ J mol}^{-1}\\text{K}^{-1}$', 'Ice crystal melts with modest disorder compared to vaporization'],
      ['Formic / Acetic Acid Boiling', '$\\Delta_{\\text{vap}}S^\\circ \\approx 55$–$62\\text{ J mol}^{-1}\\text{K}^{-1}$ ($< 85$)', 'Gas phase contains H-bonded carboxylic acid dimers ($W$ smaller)'],
      ['$0\\text{ K}$ Residual Entropy', '$S_0 = R\\ln w$: $\\mathrm{CO, NO, N_2O} \\to 5.76$; Ice $\\to 3.37\\text{ J K}^{-1}\\text{mol}^{-1}$', 'Frozen dipolar head–tail disorder ($\\mathrm{CO}$: $w=2$; $\\mathrm{H_2O}$: $w=3/2$)'],
    ],
    keyTakeaway:
      'Always keep $S$ and $\\Delta S$ in $\\mathrm{J\\,K^{-1}\\,mol^{-1}}$ consistent with $R = 8.314\\text{ J mol}^{-1}\\text{K}^{-1}$, and convert $\\div 1000$ before adding to $\\Delta H$ in kJ.',
  },
  {
    id: 't06',
    title: 'Four-Quadrant Gibbs Spontaneity Matrix (ΔG = ΔH − TΔS)',
    subtitle: 'Instant regime classification and temperature-inversion behavior at constant $T, P$.',
    headers: ['$\\Delta H$', '$\\Delta S$', '$\\Delta G = \\Delta H - T\\Delta S$', 'Spontaneity Temperature Condition', 'Classic Chemistry Examples'],
    rows: [
      ['$-$ (Exothermic)', '$+$ (Disorder $\\uparrow$)', 'Always $< 0$', 'Spontaneous at ALL temperatures', '$2\\mathrm{H_2O_2}(l)\\to 2\\mathrm{H_2O}+\\mathrm{O_2}$; combustion of octane'],
      ['$+$ (Endothermic)', '$-$ (Order $\\uparrow$)', 'Always $> 0$', 'NEVER spontaneous (reverse runs always)', '$3\\mathrm{O_2}(g)\\to 2\\mathrm{O_3}(g)$ (requires UV coupling)'],
      ['$-$ (Exothermic)', '$-$ (Order $\\uparrow$)', '$< 0$ when $|\\Delta H| > |T\\Delta S|$', 'Spontaneous ONLY at LOW $T$ ($T < T^*$)', 'Freezing water ($<273\\text{ K}$), $\\mathrm{N_2+3H_2\\to 2NH_3}$, gas adsorption'],
      ['$+$ (Endothermic)', '$+$ (Disorder $\\uparrow$)', '$< 0$ when $|T\\Delta S| > |\\Delta H|$', 'Spontaneous ONLY at HIGH $T$ ($T > T^*$)', 'Melting ice ($>273\\text{ K}$), $\\mathrm{CaCO_3\\to CaO+CO_2}$ ($>1112\\text{ K}$)'],
    ],
    keyTakeaway:
      'Remember $T^* = 1000\\,\\Delta H(\\text{kJ}) / \\Delta S(\\text{J K}^{-1})$ ONLY applies when $\\Delta H$ and $\\Delta S$ share the same sign ($(-,-)$ or $(+,+)$)!',
  },
  {
    id: 't07',
    title: 'Equilibrium Free Energy ($\\Delta_r G^\\circ$) to $K$ Conversion Scale ($298\\text{ K}$)',
    subtitle: 'Benchmarked using $\\Delta_r G^\\circ = -5.708\\log_{10} K\\;\\mathrm{kJ\\,mol^{-1}}$ at $298.15\\text{ K}$.',
    headers: ['$\\Delta_r G^\\circ$ ($298\\text{ K}$)', '$\\log_{10} K$', 'Equilibrium Constant $K$', 'Instantaneous Behaviour when $Q = 1$'],
    rows: [
      ['$-57.08\\text{ kJ mol}^{-1}$', '$+10$', '$10^{10}$ (Virtually complete)', 'Strongly spontaneous forward ($\\Delta_r G = \\Delta_r G^\\circ \\ll 0$)'],
      ['$-17.12\\text{ kJ mol}^{-1}$', '$+3$', '$10^3 = 1000$', 'Product-dominated equilibrium'],
      ['$-5.71\\text{ kJ mol}^{-1}$', '$+1$', '$10$', 'Moderately product-favored'],
      ['$0.00\\text{ kJ mol}^{-1}$', '$0$', '$1$', 'Equal standard stability ($Q=1$ is at equilibrium)'],
      ['$+5.71\\text{ kJ mol}^{-1}$', '$-1$', '$0.1$', 'Still converts reactants forward if starting from $Q < 0.1$!'],
      ['$+17.12\\text{ kJ mol}^{-1}$', '$-3$', '$10^{-3}$', 'Reactant-dominated unless driven by removing products ($Q \\ll K$)'],
    ],
    keyTakeaway:
      'Every $-5.71\\text{ kJ mol}^{-1}$ change in $\\Delta_r G^\\circ$ at $298\\text{ K}$ multiplies the equilibrium constant $K$ cleanly by $10$.',
  },
  {
    id: 't08',
    title: 'High-Yield Benchmark Values & Equations (Quick Drill)',
    subtitle: 'Must-know NCERT numerical constants and signature thermodynamic processes.',
    headers: ['Quantity / Process', 'Benchmark Value / Expression', 'Important Distinction'],
    rows: [
      ['Diamond $\\to$ Graphite ($298\\text{ K}$)', '$\\Delta_r H^\\circ = -1.89\\text{ kJ}$, $\\Delta_r G^\\circ = -2.90\\text{ kJ}$', 'Thermodynamically spontaneous, kinetically frozen by giant $E_a$'],
      ['Water Vaporization ($298\\text{ vs }373\\text{ K}$)', '$+44.0\\text{ kJ mol}^{-1}$ ($298\\text{ K}$) vs $+40.66\\text{ kJ mol}^{-1}$ ($373\\text{ K}$)', 'Difference ($-3.3\\text{ kJ}$) follows Kirchhoff $\\Delta C_P\\Delta T$ cleanly'],
      ['$\\mathrm{H_2O}$ Gas Decomposition Enthalpy', '$\\mathrm{H_2}(g)+\\frac{1}{2}\\mathrm{O_2}(g)\\to \\mathrm{H_2O}(l)$: $-285.8\\text{ kJ}$', '$\\mathrm{H_2O}(g)$ formation is $-241.8\\text{ kJ}$ ($44.0\\text{ kJ}$ less exothermic)'],
      ['Strong Acid + Strong Base Neutr.', '$-57.1\\text{ kJ eq}^{-1}$ ($-13.7\\text{ kcal eq}^{-1}$)', 'Weak acids drop below ($-55.2$); $\\mathrm{HF}$ jumps above ($-68.6$)'],
      ['$2\\mathrm{C}(s) + \\mathrm{O_2}(g) \\to 2\\mathrm{CO}(g)$', '$\\Delta H^\\circ = -221\\text{ kJ}$, Ellingham slope $< 0$', 'High-$T$ universal blast-furnace reducer ($T > 983\\text{ K}$ for $\\mathrm{FeO}$)'],
      ['Calorimetry of $1\\text{ g}$ Food/Fuel', '$\\mathrm{Glucose}\\;(-2802/180 \\approx -15.6\\text{ kJ g}^{-1})$', 'Divide molar $|\\Delta_c H|$ by molar mass $M$ for calorific value'],
    ],
    keyTakeaway:
      'Always state physical phases explicitly ($\\mathrm{H_2O}(l)$ vs $(g)$ shifts $\\Delta_r H$ by $\\pm 44\\text{ kJ/mol}$ per mole of water!).',
  },
];

export const EXAM_INSIGHTS: ExamInsight[] = [
  {
    id: 'trap-01',
    category: 'Thermodynamic Terms',
    severity: 'critical',
    title: 'Classifying Heat Capacity (C) as Intensive Instead of Extensive',
    description:
      'Specific heat ($c$) and molar heat capacity ($C_m$) are ratios divided by mass or moles and stay constant regardless of sample size, whereas total heat capacity ($C = nC_m$) scales directly with sample size.',
    wrongAssumption: 'All heat capacities ($C, C_V, C_P$) are intensive material constants.',
    correctRule: 'Total $C = q/\\Delta T$ is EXTENSIVE; only specific heat $c$ ($\\mathrm{J\\,g^{-1}\\,K^{-1}}$) and molar $C_m$ ($\\mathrm{J\\,mol^{-1}\\,K^{-1}}$) are intensive!',
    trapScenario: 'Identify the extensive quantity among temperature, density, $E^\\circ_{\\text{cell}}$, molar $C_m$, and heat capacity $C$.',
  },
  {
    id: 'trap-02',
    category: 'Thermodynamic Terms',
    severity: 'high',
    title: 'Doubling E°_cell When Scaling a Redox Equation by 2',
    description:
      'Because $E^\\circ_{\\text{cell}} = -\\Delta_r G^\\circ / (nF)$ divides an extensive free energy by extensive electron moles $n$, the stoichiometry multiplier cancels identically.',
    wrongAssumption: 'Multiplying $\\mathrm{Zn + Cu^{2+} \\to Zn^{2+} + Cu}$ by $2$ doubles $E^\\circ_{\\text{cell}}$ from $1.10\\text{ V}$ to $2.20\\text{ V}$.',
    correctRule: '$\\Delta_r G^\\circ$ and $n$ BOTH double, keeping $E^\\circ_{\\text{cell}}$ strictly unchanged ($1.10\\text{ V}$, INTENSIVE)!',
    trapScenario: 'Linking $E^\\circ_{\\text{cell}}$ to $\\Delta G^\\circ$ or combining half-cell potentials cleanly.',
  },
  {
    id: 'trap-03',
    category: 'First Law & Work',
    severity: 'critical',
    title: 'Injecting Physics Work Sign (+PΔV) into IUPAC Chemistry ΔU = q + w',
    description:
      'Physics defines $W$ as work done BY the system ($\\Delta U = Q - W$), whereas IUPAC Chemistry defines $w$ as work done ON the system ($\\Delta U = q + w$).',
    wrongAssumption: 'Setting $w = +P_{\\text{ext}}\\Delta V$ during gas expansion and adding it to $q$ inside $\\Delta U = q + w$.',
    correctRule: 'Always keep Chemistry’s IUPAC formula consistent: $\\Delta U = q + w$ with $w = -P_{\\text{ext}}\\Delta V$ (expansion gives $w < 0$)!',
    trapScenario: 'Isothermal or isobaric piston expansion calculating final $\\Delta U$ from given $q$ and $P_{\\text{ext}}\\Delta V$.',
  },
  {
    id: 'trap-04',
    category: 'Unit Conversions',
    severity: 'high',
    title: 'Mixing Up 1 L·bar (100 J) vs 1 L·atm (101.325 J)',
    description:
      'IUPAC adopted $1\\text{ bar} = 10^5\\text{ Pa}$ ($1\\text{ L}\\cdot\\text{bar} = 100.0\\text{ J}$), whereas traditional problems in $\\text{atm}$ require $1\\text{ L}\\cdot\\text{atm} = 101.325\\text{ J}$.',
    wrongAssumption: 'Using $100\\text{ J}$ for $\\text{L}\\cdot\\text{atm}$ work, or ignoring unit conversion altogether.',
    correctRule: 'Check pressure units carefully: $\\times 100$ for $\\mathrm{L\\cdot bar \\to J}$, $\\times 101.325$ for $\\mathrm{L\\cdot atm \\to J}$ ($R = 0.08314\\text{ L}\\cdot\\text{bar}$ vs $0.08206\\text{ L}\\cdot\\text{atm}$)!',
    trapScenario: 'Close numerical MCQ choices differing strictly by $1.3\\%$ ($1000\\text{ J}$ vs $1013\\text{ J}$).',
  },
  {
    id: 'trap-05',
    category: 'Work Comparison',
    severity: 'high',
    title: 'Reversing Reversible vs Irreversible Work Ordering on Compression',
    description:
      'In expansion ($w<0$), reversible gives the largest magnitude extracted ($|w_{\\text{rev}}| > |w_{\\text{irrev}}|$), whereas in compression ($w>0$), irreversible rapid compression wastes energy requiring MORE work input!',
    wrongAssumption: 'Reversible work ALWAYS has larger magnitude than irreversible work for both expansion and compression.',
    correctRule: 'Expansion: $|w_{\\text{rev}}| > |w_{\\text{irrev}}|$ (or algebraically $w_{\\text{rev}} < w_{\\text{irrev}} < 0$); Compression: $w_{\\text{irrev}} > w_{\\text{rev}} > 0$!',
    trapScenario: 'Ranking $|w|$ or algebraic $w$ across $1$-step vs $2$-step vs reversible isothermal compressions.',
  },
  {
    id: 'trap-06',
    category: 'Adiabatic Expansion',
    severity: 'critical',
    title: 'Applying PV^γ = const to Free Vacuum or Irreversible Adiabatic Steps',
    description:
      'Poisson’s polytropic relations ($PV^\\gamma = \\text{const}, TV^{\\gamma-1} = \\text{const}$) derive by substituting $P_{\\text{ext}} = nRT/V$ and hold ONLY for quasistatic reversible paths.',
    wrongAssumption: 'An ideal gas doubling its volume freely into vacuum cools according to $T_2 = T_1(1/2)^{\\gamma-1}$.',
    correctRule: 'Free vacuum expansion has $P_{\\text{ext}}=0 \\implies w=0, q=0 \\implies \\Delta U=0 \\implies T_2 = T_1$! For irreversible constant-$P_{\\text{ext}}$ adiabatic expansion, equate $nC_V(T_2-T_1) = -P_{\\text{ext}}(V_2-V_1)$!',
    trapScenario: 'Calculating final temperature of an ideal gas bursting a membrane into an evacuated bulb.',
  },
  {
    id: 'trap-07',
    category: 'Enthalpy Bridge',
    severity: 'critical',
    title: 'Counting Solids, Liquids or Aqueous Species in Δn_g',
    description:
      'Solid and liquid molar volumes are $\\sim 1000\\times$ smaller than ideal gas molar volumes ($\\sim 24.8\\text{ L}$ at $298\\text{ K}$), so only gaseous stoichiometry drives $P\\Delta V = \\Delta n_g RT$.',
    wrongAssumption: 'In $2\\mathrm{H_2}(g)+\\mathrm{O_2}(g)\\to 2\\mathrm{H_2O}(l)$, taking $\\Delta n_g = 2 - 3 = -1$.',
    correctRule: 'Because $\\mathrm{H_2O}(l)$ is liquid, $\\Delta n_g = 0 - 3 = -3$, giving $\\Delta H = \\Delta U - 3RT$ (and use $R = 8.314\\times 10^{-3}\\text{ kJ}$)!',
    trapScenario: 'Combustion or carbonate decomposition ($\\mathrm{CaCO_3(s) \\to CaO(s) + CO_2(g)}$) converting $\\Delta U$ to $\\Delta H$.',
  },
  {
    id: 'trap-08',
    category: 'Calorimetry',
    severity: 'critical',
    title: 'Omitting the Minus Sign or Reporting ΔH Directly from a Bomb Calorimeter',
    description:
      'A steel bomb calorimeter has fixed rigid walls ($\\Delta V = 0$), measuring internal energy $q_V = \\Delta U$, NOT enthalpy $\\Delta H$; a rising water thermometer confirms exothermic release ($-C_{\\text{cal}}\\Delta T$).',
    wrongAssumption: 'When bomb calorimeter water warms by $\\Delta T > 0$, reporting $+C_{\\text{cal}}\\Delta T / n$ as $\\Delta_c H$.',
    correctRule: 'Bomb gives $\\Delta_c U = -C_{\\text{cal}}\\Delta T / n_{\\text{fuel}}$ ($< 0$), then $\\Delta_c H = \\Delta_c U + \\Delta n_g RT$!',
    trapScenario: 'Classic NCERT Exercise (combustion of graphite / cyanamide / benzene in a bomb calorimeter).',
  },
  {
    id: 'trap-09',
    category: 'Heat Capacities',
    severity: 'high',
    title: 'Giving Linear CO2 or C2H2 f = 6 Degrees of Freedom or Averaging γ Directly',
    description:
      'Symmetry axes eliminate 1 rotational mode in all linear polyatomics ($\\mathrm{CO_2, CS_2, N_2O, C_2H_2}$), leaving $f = 3 + 2 = 5$ at room temperature; separately, adiabatic $\\gamma$ is non-linear and never averages linearly.',
    wrongAssumption: 'Taking $C_{V,m}(\\mathrm{CO_2}) = 3R$ and averaging $\\gamma_{\\text{mix}} = (\\gamma_1 + \\gamma_2)/2$ for a $1:1$ mixture.',
    correctRule: 'Linear $\\mathrm{CO_2}$ has $C_{V,m} = 2.5R\\;(\\gamma=1.40)$; for mixtures compute weighted $C_{V,\\text{mix}} = \\sum n_i C_{V,i} / \\sum n_i$ first, then $\\gamma_{\\text{mix}} = 1 + R/C_{V,\\text{mix}}$!',
    trapScenario: 'Find $\\gamma_{\\text{mix}}$ for $2\\text{ mol }\\mathrm{He} + 1\\text{ mol }\\mathrm{CO_2}$ ($C_{V,\\text{mix}} = \\frac{3R + 2.5R}{3} = \\frac{11}{6}R \\implies \\gamma_{\\text{mix}} = \\frac{17}{11} \\approx 1.55$).',
  },
  {
    id: 'trap-10',
    category: 'Reference Elements',
    severity: 'critical',
    title: 'Treating Diamond, Red Phosphorus, or Br2(g) as Δ_fH° = 0 Reference States',
    description:
      'Only the specified NCERT standard allotrope/phase at $298.15\\text{ K}, 1\\text{ bar}$ has $\\Delta_f H^\\circ = 0$ and $\\Delta_f G^\\circ = 0$.',
    wrongAssumption: 'Claiming $\\Delta_f H^\\circ(\\mathrm{C_{diamond}}) = 0$, $\\Delta_f H^\\circ(\\mathrm{P_4(red)}) = 0$, or $\\Delta_f H^\\circ(\\mathrm{Br_2(g)}) = 0$.',
    correctRule: 'Zero references are strictly $\\mathrm{C(graphite)}$, $\\mathrm{S(rhombic)}$, $\\mathrm{P_4(white)}$ (NCERT), $\\mathrm{Br_2(l)}$, $\\mathrm{I_2(s)}$, and $\\mathrm{O_2(g)}$ (NOT $\\mathrm{O_3}$)!',
    trapScenario: 'Multiple-correct checks asking which substances have $\\Delta_f H^\\circ = 0$ at $298\\text{ K}$.',
  },
  {
    id: 'trap-11',
    category: 'Kirchhoff Equation',
    severity: 'high',
    title: 'Leaving ΔC_P · ΔT in Joules When Shifting ΔH(T) in Kilojoules',
    description:
      'Tabulated $C_P$ values are nearly always given in $\\mathrm{J\\,K^{-1}\\,mol^{-1}}$, whereas $\\Delta_r H^\\circ$ values are tabulated in $\\mathrm{kJ\\,mol^{-1}}$.',
    wrongAssumption: '$\\Delta_r H(500\\text{ K}) = -100 + (-25)(200) = -5100\\text{ kJ mol}^{-1}$.',
    correctRule: 'Divide $\\Delta_r C_P \\Delta T$ by $1000$: $-100 + (-25\\times 200)/1000 = -105\\text{ kJ mol}^{-1}$!',
    trapScenario: 'Predicting $\\Delta_r H^\\circ(373\\text{ K})$ or vaporization enthalpy shift across temperature.',
  },
  {
    id: 'trap-12',
    category: 'Reaction Definitions',
    severity: 'high',
    title: 'Confusing Partial Oxidation CO + ½O2 → CO2 with Δ_fH°(CO2)',
    description:
      'Standard enthalpy of formation MUST start from free uncombined elements ($\\mathrm{C_{graphite}}$ + $\\mathrm{O_2}$), whereas $\\mathrm{CO}$ is already a compound.',
    wrongAssumption: '$\\Delta_r H^\\circ$ of $\\mathrm{CO(g) + \\frac{1}{2}O_2(g) \\to CO_2(g)}$ ($-283\\text{ kJ}$) equals $\\Delta_f H^\\circ(\\mathrm{CO_2})$.',
    correctRule: '$\\Delta_f H^\\circ(\\mathrm{CO_2})$ equals $\\Delta_c H^\\circ(\\mathrm{C_{graphite}}) = -393.5\\text{ kJ mol}^{-1}$; $-283.0\\text{ kJ}$ is solely $\\Delta_c H^\\circ(\\mathrm{CO})$!',
    trapScenario: 'Pick the equation whose $\\Delta_r H^\\circ$ represents $\\Delta_f H^\\circ$ accurately.',
  },
  {
    id: 'trap-13',
    category: 'Sign Conventions',
    severity: 'critical',
    title: 'Using (Products − Reactants) on Combustion Data or Bond Enthalpies',
    description:
      'Only properties measured relative to elements ($\\Delta_f H^\\circ, \\Delta_f G^\\circ, S_m^\\circ$) sum Products minus Reactants; properties descending to common oxides ($\\Delta_c H^\\circ$) or ascending to gaseous atoms ($BE$) sum Reactants minus Products!',
    wrongAssumption: 'Applying $\\sum \\Delta_c H^\\circ_P - \\sum \\Delta_c H^\\circ_R$ or $\\sum BE_{\\text{formed}} - \\sum BE_{\\text{broken}}$.',
    correctRule: '$\\Delta_r H^\\circ = \\sum \\Delta_f H^\\circ_P - \\sum \\Delta_f H^\\circ_R = \\sum \\Delta_c H^\\circ_R - \\sum \\Delta_c H^\\circ_P \\approx \\sum BE_{\\text{broken}} - \\sum BE_{\\text{formed}}$!',
    trapScenario: 'Finding $\\Delta_f H^\\circ(\\mathrm{CH_4})$ or $\\Delta_r H^\\circ$ of ethene hydrogenation from given combustion enthalpies.',
  },
  {
    id: 'trap-14',
    category: 'Bond Enthalpies',
    severity: 'critical',
    title: 'Skipping Atomization of Solid Carbon or Liquid Water in Bond Enthalpy Sums',
    description:
      'Bond dissociation enthalpies exist strictly for isolated gaseous molecules; solids like $\\mathrm{C(graphite)}$ and liquids like $\\mathrm{H_2O}(l)$ or $\\mathrm{Br_2}(l)$ possess extra lattice/intermolecular enthalpy.',
    wrongAssumption: 'Ignoring $\\mathrm{C}(s)\\to\\mathrm{C}(g)$ ($+717\\text{ kJ/mol}$) when finding $\\Delta_f H^\\circ(\\mathrm{CH_4}(g))$ from $BE(\\mathrm{H-H})$ and $BE(\\mathrm{C-H})$.',
    correctRule: 'Include $\\Delta_a H^\\circ(\\mathrm{C,graphite}) = +717\\text{ kJ}$ on the reactant side and subtract $\\Delta_{\\text{vap}}H(\\mathrm{H_2O}) = +44\\text{ kJ}$ when liquid water forms!',
    trapScenario: 'Compute $\\Delta_f H^\\circ(\\mathrm{CH_4})$ or resonance energy of liquid benzene from bond energy tables.',
  },
  {
    id: 'trap-15',
    category: 'Neutralization Anomaly',
    severity: 'high',
    title: 'Assuming Weak-Acid HF Releases Less Heat Than Strong Acids (-57.1 kJ)',
    description:
      'Weak organic acids like $\\mathrm{CH_3COOH}$ release less than $57.1\\text{ kJ eq}^{-1}$ ($\\sim -55.2\\text{ kJ}$) due to ionization cost, yet aqueous $\\mathrm{HF}$ behaves anomalously.',
    wrongAssumption: 'Because $\\mathrm{HF}$ is a weak acid, $|\\Delta_{\\text{neut}}H^\\circ(\\mathrm{HF + NaOH})| < 57.1\\text{ kJ eq}^{-1}$.',
    correctRule: 'Ultra-tiny $\\mathrm{F^-}$ releases massive hydration enthalpy ($\\approx -515\\text{ kJ/mol}$), driving $\\Delta_{\\text{neut}}H^\\circ(\\mathrm{HF + NaOH}) = -68.6\\text{ kJ eq}^{-1}$ ($> 57.1$)!',
    trapScenario: 'Ranking magnitudes of neutralization heats among $\\mathrm{HCl, CH_3COOH, HCN, HF}$ with $\\mathrm{NaOH}$.',
  },
  {
    id: 'trap-16',
    category: 'Born–Haber & Solution',
    severity: 'high',
    title: 'Reversing NCERT Positive Lattice Enthalpy Sign or Solution Hydration Cycle',
    description:
      'NCERT defines Lattice Enthalpy ($\\Delta_{\\text{lat}}H^\\circ > 0$) as the endothermic breakup $MX(s) \\to M^+(g) + X^-(g)$, and Hydration of anhydrous salt adds directly via Hess’s cycle.',
    wrongAssumption: 'Setting $\\Delta_{\\text{sol}}H = \\Delta_{\\text{lat}}H - \\Delta_{\\text{hyd}}H$ with both positive, or computing $\\mathrm{CuSO_4}$ hydration as $-66.5 + 11.7 = -54.8\\text{ kJ}$.',
    correctRule: '$\\Delta_{\\text{sol}}H = (+\\Delta_{\\text{lat}}H_{\\text{diss}}) + (-|\\Delta_{\\text{hyd}}H|)$, and $\\Delta_{\\text{hyd}}H(\\text{salt}\\to\\text{hydrate}) = \\Delta_{\\text{sol}}H_{\\text{anhyd}} - \\Delta_{\\text{sol}}H_{\\text{hydrate}} = -78.2\\text{ kJ}$!',
    trapScenario: 'Computing hydration enthalpy of $\\mathrm{CuSO_4\\cdot 5H_2O}$ or lattice dissociation energy of $\\mathrm{NaCl}$ ($+788\\text{ kJ}$).',
  },
  {
    id: 'trap-17',
    category: 'Entropy & Spontaneity',
    severity: 'critical',
    title: 'Setting ΔS_sys = 0 for Irreversible Free Expansion or Confusing Thermodynamics vs Kinetics',
    description:
      'Because $S$ is a state function, volume doubling gives $\\Delta S_{\\text{sys}} = nR\\ln 2 > 0$ regardless of whether heat is zero ($q=0$ only sets $\\Delta S_{\\text{surr}} = 0$). Separately, $\\Delta G < 0$ predicts feasibility, NOT reaction rate.',
    wrongAssumption: 'Adiabatic free expansion has $\\Delta S_{\\text{sys}} = 0$, and $\\mathrm{C_{diamond} \\to C_{graphite}}$ must have $\\Delta G > 0$ because diamond lasts forever.',
    correctRule: 'Free expansion gives $\\Delta S_{\\text{sys}} = \\Delta S_{\\text{tot}} = +nR\\ln(V_2/V_1) > 0$; Diamond $\\to$ Graphite has $\\Delta G^\\circ = -2.9\\text{ kJ/mol}$ (thermodynamically spontaneous, kinetically frozen)!',
    trapScenario: 'Classical NCERT + IISER conceptual trap contrasting reversible adiabatic vs free expansion and diamond persistence.',
  },
  {
    id: 'trap-18',
    category: 'Phase & Mixing Entropy',
    severity: 'medium',
    title: 'Expecting Water (~109) or Acetic Acid (~60) to Follow Trouton ~85 J/mol·K',
    description:
      'Trouton’s $\\Delta_{\\text{vap}}S^\\circ \\approx 85\\text{ J mol}^{-1}\\text{K}^{-1}$ relies on liquid disorder matching normal van der Waals fluids.',
    wrongAssumption: 'Liquid $\\mathrm{H_2O}$ and $\\mathrm{HCOOH}$ must boil with $\\Delta_{\\text{vap}}S^\\circ \\approx 85\\text{ J mol}^{-1}\\text{K}^{-1}$.',
    correctRule: '3D H-bonding keeps liquid $\\mathrm{H_2O}$ overly ordered ($\\Delta_{\\text{vap}}S^\\circ \\approx 109 > 85$), whereas $\\mathrm{HCOOH/CH_3COOH}$ stay dimeric in vapour ($\\approx 58 < 85$)!',
    trapScenario: 'Explaining abnormally high boiling entropy of water vs low boiling entropy of carboxylic acids.',
  },
  {
    id: 'trap-19',
    category: 'Third Law',
    severity: 'critical',
    title: 'Setting S°_m(element) = 0 at 298 K or S_0(CO) = 0 at 0 K',
    description:
      'Standard enthalpies/Gibbs energies of reference elements vanish by convention at $298\\text{ K}$, whereas Third Law anchors absolute entropy $S = 0$ strictly at $0\\text{ K}$ for perfect crystals.',
    wrongAssumption: '$\\Delta_r S^\\circ$ ignores $S_m^\\circ(\\mathrm{O_2})$ or $S_m^\\circ(\\mathrm{H_2})$ like $\\Delta_f H^\\circ$, and $\\mathrm{CO}$ reaches $S = 0$ at $0\\text{ K}$.',
    correctRule: 'EVERY element has $S_m^\\circ > 0$ at $298\\text{ K}$ (must include in $\\Delta_r S^\\circ$!), while orientation-disordered $\\mathrm{CO/N_2O}$ keep $S_0 = R\\ln 2 = 5.76\\text{ J mol}^{-1}\\text{K}^{-1}$ at $0\\text{ K}$!',
    trapScenario: 'Calculating $\\Delta_r S^\\circ$ of $\\mathrm{2H_2 + O_2 \\to 2H_2O}$ and spotting residual $0\\text{ K}$ entropy solids.',
  },
  {
    id: 'trap-20',
    category: 'Gibbs Calculations',
    severity: 'critical',
    title: 'kJ vs J Factor-of-1000 Error Inside ΔG = ΔH − TΔS or T* = ΔH/ΔS',
    description:
      'NCERT & exam tables universally print $\\Delta H$ in $\\mathrm{kJ\\,mol^{-1}}$ while printing $\\Delta S$ in $\\mathrm{J\\,K^{-1}\\,mol^{-1}}$, creating a silent $10^3$ factor trap.',
    wrongAssumption: 'Computing $T^* = 178 / 160 = 1.11\\text{ K}$ or $\\Delta G = -100 - 298(-200) = +59\\,500\\text{ kJ}$!',
    correctRule: 'ALWAYS convert $\\Delta H\\times 1000$ to Joules (when finding $T^*$) OR divide $\\Delta S / 1000$ to $\\mathrm{kJ\\,K^{-1}}$ inside $\\Delta G = \\Delta H - T\\Delta S$!',
    trapScenario: 'Virtually EVERY quantitative Gibbs energy and decomposition-temperature problem in IISER/JEE.',
  },
  {
    id: 'trap-21',
    category: 'Gibbs Quadrants',
    severity: 'high',
    title: 'Reversing High-T vs Low-T Regime for Matched-Sign (ΔH, ΔS) Pairs',
    description:
      'Increasing temperature $T$ always increases the relative magnitude of the entropic term $-T\\Delta S$.',
    wrongAssumption: 'Cooling an endothermic dissociation ($\\Delta H > 0, \\Delta S > 0$) drives it forward.',
    correctRule: '$(+,+)$ becomes spontaneous ONLY at HIGH temperature ($T > T^*$), whereas $(-,-)$ exothermic association becomes spontaneous ONLY at LOW temperature ($T < T^*$)!',
    trapScenario: 'Adsorption of gases on solids ($-,-$), dimerization of $\\mathrm{NO_2}$, and thermal limestone decomposition ($+,+$).',
  },
  {
    id: 'trap-22',
    category: 'Equilibrium Free Energy',
    severity: 'critical',
    title: 'Equating Δ_rG° = 0 at Chemical Equilibrium Instead of Δ_rG = 0',
    description:
      'Instantaneous $\\Delta_r G$ measures the current driving slope vs composition ($Q$) and hits zero at equilibrium; standard $\\Delta_r G^\\circ$ compares $1\\text{ bar}$ pure states and equals $-RT\\ln K$.',
    wrongAssumption: 'At equilibrium for $\\mathrm{N_2O_4 \\rightleftharpoons 2NO_2}$, $\\Delta_r G^\\circ = 0$ so $K = 1$ always.',
    correctRule: 'At equilibrium, instantaneous $\\Delta_r G = 0$ ALWAYS, while standard $\\Delta_r G^\\circ = -RT\\ln K$ is non-zero whenever $K \\neq 1$!',
    trapScenario: 'Conceptual multiple-choice statement pair distinguishing $\\Delta G$, $\\Delta G^\\circ$, and $E_{\\text{cell}}$ vs $E^\\circ_{\\text{cell}}$.',
  },
  {
    id: 'trap-23',
    category: 'Equilibrium Feasibility',
    severity: 'medium',
    title: 'Believing a Reaction with Δ_rG° > 0 Cannot Proceed Forward at All',
    description:
      'Standard $+\\Delta_r G^\\circ$ merely signals $K < 1$ (reactant-dominated equilibrium), NOT zero reaction yield.',
    wrongAssumption: 'If $\\Delta_r G^\\circ = +15\\text{ kJ/mol}$, no product ever forms when starting with pure reactants.',
    correctRule: 'With pure reactants ($Q \\ll K$), $RT\\ln Q$ is hugely negative so $\\Delta_r G = \\Delta_r G^\\circ + RT\\ln Q < 0$ drives forward reaction cleanly until $Q = K$!',
    trapScenario: 'NCERT exemplar assertion checking esterification or $\\mathrm{N_2 + O_2 \\to 2NO}$ progress when $K < 1$.',
  },
  {
    id: 'trap-24',
    category: "Van 't Hoff Sign",
    severity: 'critical',
    title: 'Inverting the Van ’t Hoff Temperature Slope or (1/T1 − 1/T2) Bracket',
    description:
      'Integrating $d(\\ln K)/dT = \\Delta H^\\circ/(RT^2)$ yields $+\\frac{\\Delta H^\\circ}{R}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)$, directly matching Le Chatelier heating shifts.',
    wrongAssumption: 'Writing $\\ln(K_2/K_1) = -\\frac{\\Delta H^\\circ}{R}(1/T_1 - 1/T_2)$ so exothermic reactions increase $K$ on heating.',
    correctRule: 'With $T_2 > T_1$: exothermic ($\\Delta H^\\circ < 0$) forces $K_2 < K_1$; endothermic ($\\Delta H^\\circ > 0$) forces $K_2 > K_1$! Plot of $\\ln K$ vs $1/T$ has slope $-\\Delta H^\\circ / R$.',
    trapScenario: 'Extracting $\\Delta_r H^\\circ$ from $\\log_{10} K$ values at $300\\text{ K}$ and $400\\text{ K}$ or reading van ’t Hoff slope graphs.',
  },
  {
    id: 'trap-25',
    category: 'Ellingham & Coupling',
    severity: 'medium',
    title: 'Expecting 2C + O2 → 2CO to Slope Upward on Ellingham Diagrams',
    description:
      'All metal oxidations consume $\\mathrm{O_2}(g)$ to form condensed oxide ($\\Delta S < 0 \\implies$ slope $-\\Delta S > 0$), whereas partial carbon oxidation creates TWO moles of $\\mathrm{CO}(g)$ from ONE mole of $\\mathrm{O_2}(g)$.',
    wrongAssumption: 'Every oxidation line on an Ellingham $\\Delta G^\\circ$ vs $T$ plot rises upward with increasing temperature.',
    correctRule: '$2\\mathrm{C}(s)+\\mathrm{O_2}(g)\\to 2\\mathrm{CO}(g)$ has $\\Delta n_g = +1 > 0$ ($\\Delta S^\\circ > 0$), giving a unique NEGATIVE downward slope ($-\\Delta S^\\circ < 0$) able to cut below and reduce metal oxides at high $T$!',
    trapScenario: 'Interpreting Ellingham intersections above $983\\text{ K}$ ($\\mathrm{FeO}$) or $1620\\text{ K}$ ($\\mathrm{MgO/Al_2O_3}$).',
  },
];

export const NUMERICAL_TESTS: VerifiedTestCase[] = [
  {
    id: 'test-01',
    title: 'Isothermal Reversible vs Irreversible Gas Expansion Work & ΔU',
    module: '2 • First Law & Work',
    given: '$2\\text{ mol}$ of an ideal gas expands isothermally at $300\\text{ K}$ from $10\\text{ L}$ to $100\\text{ L}$ (a) reversibly, (b) against $P_{\\text{ext}} = 0$ vacuum ($R = 8.314\\text{ J mol}^{-1}\\text{K}^{-1}$).',
    formula: String.raw`w_{\text{rev}} = -2.303\,nRT\log_{10}\frac{V_2}{V_1} \qquad \Delta U_{\text{iso,ideal}} = 0`,
    calculation: String.raw`w_{\text{rev}} = -2.303(2)(8.314)(300)\log_{10}(10) = -11\,488\text{ J} = -11.49\text{ kJ} \;\implies\; q_{\text{rev}} = +11.49\text{ kJ};\quad \text{Vacuum: }w = 0,\;q = 0`,
    result: '(a) $w = -11.49\\text{ kJ},\\;q = +11.49\\text{ kJ},\\;\\Delta U = 0$; (b) all $0$',
    unit: '$\\mathrm{kJ}$',
    keyTakeaway: 'Reversible isothermal expansion maximizes $|w|$ and $+q$ while $\\Delta U = \\Delta H = 0$ identically.',
  },
  {
    id: 'test-02',
    title: 'Single-Step Irreversible Piston Expansion in L·bar to Joules',
    module: '2 • First Law & Work',
    given: '$1\\text{ mol}$ ideal gas at $5\\text{ bar}$ expands against a constant external pressure of $1\\text{ bar}$ from $4\\text{ L}$ to $20\\text{ L}$. Calculate $w$ and $q$ if $T$ returns to initial $T$.',
    formula: String.raw`w_{\text{irrev}} = -P_{\text{ext}}(V_2 - V_1) \qquad (1\,\mathrm{L\cdot bar} = 100\,\mathrm{J})`,
    calculation: String.raw`w = -(1\text{ bar})(20 - 4\text{ L}) = -16\text{ L}\cdot\text{bar} = -1600\text{ J} = -1.60\text{ kJ}; \qquad \Delta T = 0 \implies \Delta U = 0 \implies q = -w = +1.60\text{ kJ}`,
    result: '$w = -1.60\\text{ kJ}$, $q = +1.60\\text{ kJ}$, $\\Delta U = 0$',
    unit: '$\\mathrm{kJ}$',
    keyTakeaway: 'Compare this irreversible $-1.60\\text{ kJ}$ against reversible $-2\\text{ kJ}\\cdot\\ln(5) = -3.22\\text{ kJ}$ ($|w_{\\text{rev}}| > |w_{\\text{irrev}}|$!).',
  },
  {
    id: 'test-03',
    title: 'Adiabatic Reversible Expansion Cooling & Work (Monatomic Gas)',
    module: '2 • First Law & Work',
    given: '$1\\text{ mol}$ $\\mathrm{Ar}$ ($\\gamma = 5/3$, $C_{V,m} = 1.5R$) expands adiabatically and reversibly from $300\\text{ K}, 10\\text{ L}$ to $80\\text{ L}$.',
    formula: String.raw`T_1 V_1^{\gamma - 1} = T_2 V_2^{\gamma - 1} \qquad w_{\text{adiab}} = \Delta U = nC_{V,m}(T_2 - T_1)`,
    calculation: String.raw`T_2 = 300\left(\frac{10}{80}\right)^{2/3} = 300\left(\frac{1}{8}\right)^{2/3} = \frac{300}{4} = 75\text{ K};\qquad w = 1(1.5)(8.314)(75 - 300) = -2806\text{ J} = -2.81\text{ kJ}`,
    result: '$T_2 = 75\\text{ K}$, $w = \\Delta U = -2.81\\text{ kJ}$, $q = 0$',
    unit: '$\\mathrm{K},\\;\\mathrm{kJ}$',
    keyTakeaway: 'Reversible adiabatic expansion extracts work exclusively from internal kinetic energy, cooling the gas strongly.',
  },
  {
    id: 'test-04',
    title: 'Irreversible Adiabatic Expansion Against Constant P_ext (First Law Solver)',
    module: '2 • First Law & Work',
    given: '$1\\text{ mol}$ ideal monatomic gas ($C_V = 1.5R$) at $300\\text{ K}, 2\\text{ bar}$ expands adiabatically ($q=0$) against constant $P_{\\text{ext}} = 1\\text{ bar}$. Find final $T_2$.',
    formula: String.raw`nC_V(T_2 - T_1) = -P_{\text{ext}}(V_2 - V_1) = -nR\,P_{\text{ext}}\left(\frac{T_2}{P_2} - \frac{T_1}{P_1}\right) \qquad (P_2 = P_{\text{ext}})`,
    calculation: String.raw`1.5R(T_2 - 300) = -R\left(T_2 - \frac{300}{2}\right) \implies 1.5\,T_2 - 450 = -T_2 + 150 \implies 2.5\,T_2 = 600 \implies T_2 = 240\text{ K}`,
    result: '$T_2 = 240\\text{ K}$ (warmer than reversible $300(0.5)^{0.4} = 227\\text{ K}$!)',
    unit: '$\\mathrm{K}$',
    keyTakeaway: 'Equate $\\Delta U = w$ algebraically for any irreversible adiabat—NEVER touch $TV^{\\gamma-1}$!',
  },
  {
    id: 'test-05',
    title: 'Heat Capacity of Ideal Gas Mixture (γ_mix)',
    module: '2 • First Law & Work',
    given: '$2\\text{ mol}$ $\\mathrm{He}$ ($C_V = 1.5R$) mixed with $1\\text{ mol}$ $\\mathrm{CO_2}$ ($C_V = 2.5R$, linear). Find $C_{V,\\text{mix}}$ and $\\gamma_{\\text{mix}}$.',
    formula: String.raw`C_{V,\text{mix}} = \frac{n_1 C_{V,1} + n_2 C_{V,2}}{n_1 + n_2} \qquad \gamma_{\text{mix}} = 1 + \frac{R}{C_{V,\text{mix}}}`,
    calculation: String.raw`C_{V,\text{mix}} = \frac{2(1.5R) + 1(2.5R)}{3} = \frac{5.5}{3}R = \frac{11}{6}R \implies \gamma_{\text{mix}} = 1 + \frac{6}{11} = \frac{17}{11} \approx 1.545`,
    result: '$C_{V,\\text{mix}} = \\frac{11}{6}R$, $\\gamma_{\\text{mix}} = 1.55$',
    unit: 'Ratio',
    keyTakeaway: 'Weighted average $C_V$ before computing $\\gamma_{\\text{mix}}$ handles both monatomic and linear/non-linear components effortlessly.',
  },
  {
    id: 'test-06',
    title: 'Bomb Calorimetry Combustion of Cyanamide → Δ_cU° and Δ_cH°',
    module: '3 • Calorimetry',
    given: 'NCERT Classic: $0.742\\text{ g}$ $\\mathrm{NH_2CN}(s)$ ($M = 42\\text{ g mol}^{-1}$) burnt in excess $\\mathrm{O_2}$ in a bomb calorimeter evolves $13.10\\text{ kJ}$ heat at $298\\text{ K}$ forming $\\mathrm{N_2}(g), \\mathrm{CO_2}(g), \\mathrm{H_2O}(l)$. Find $\\Delta_c H^\\circ$.',
    formula: String.raw`\mathrm{NH_2CN}(s) + \frac{3}{2}\mathrm{O_2}(g) \to \mathrm{N_2}(g) + \mathrm{CO_2}(g) + \mathrm{H_2O}(l) \qquad \Delta H = \Delta U + \Delta n_g RT`,
    calculation: String.raw`n = \frac{0.742}{42} = 0.01767\text{ mol} \implies \Delta_c U^\circ = \frac{-13.10}{0.01767} = -741.5\text{ kJ mol}^{-1};\quad \Delta n_g = 2 - 1.5 = +0.5 \implies \Delta_c H^\circ = -741.5 + 0.5(2.48) = -740.3\text{ kJ mol}^{-1}`,
    result: '$\\Delta_c U^\\circ = -741.5\\text{ kJ mol}^{-1}$, $\\Delta_c H^\\circ = -740.3\\text{ kJ mol}^{-1}$',
    unit: '$\\mathrm{kJ\\,mol^{-1}}$',
    keyTakeaway: 'Count only $\\mathrm{N_2(g)}$ and $\\mathrm{CO_2(g)}$ vs $\\mathrm{O_2(g)}$ in $\\Delta n_g$ (omit $\\mathrm{NH_2CN}(s)$ and $\\mathrm{H_2O}(l)$!).',
  },
  {
    id: 'test-07',
    title: 'Coffee-Cup Strong Acid + Base Titration with Unbalanced Equivalents',
    module: '3 • Calorimetry',
    given: '$100\\text{ mL}$ of $0.2\\text{ M }\\mathrm{H_2SO_4}$ mixed with $100\\text{ mL}$ of $0.2\\text{ M }\\mathrm{NaOH}$ ($\\rho = 1\\text{ g mL}^{-1}$, $c = 4.18\\text{ J g}^{-1}\\text{K}^{-1}$). Find $\\Delta T$ given $\\Delta_{\\text{neut}}H = -57.1\\text{ kJ eq}^{-1}$.',
    formula: String.raw`n_{\text{lim}} = \min(n_{\mathrm{H^+}},\,n_{\mathrm{OH^-}}) \qquad \Delta T = \frac{n_{\text{lim}}\,|\Delta_{\text{neut}}H|}{(m_1 + m_2)\,c}`,
    calculation: String.raw`n_{\mathrm{H^+}} = 2(0.1)(0.2) = 0.04\text{ eq},\; n_{\mathrm{OH^-}} = 0.02\text{ eq} \implies n_{\text{lim}} = 0.02\text{ eq};\qquad \Delta T = \frac{0.02 \times 57\,100}{200 \times 4.18} = \frac{1142}{836} = +1.37\text{ K}`,
    result: '$\\Delta T = +1.37\\text{ K}$ ($q = 1142\\text{ J}$ absorbed by $200\\text{ g}$ water)',
    unit: '$\\mathrm{K}$',
    keyTakeaway: 'Even though $\\mathrm{H_2SO_4}$ supplies $0.04\\text{ eq }\\mathrm{H^+}$, $0.02\\text{ eq }\\mathrm{OH^-}$ limits water formation to $0.02\\text{ mol}$!',
  },
  {
    id: 'test-08',
    title: 'Ice + Hot Water Equilibrium Boundary Test (Does All Ice Melt?)',
    module: '3 • Calorimetry',
    given: '$50\\text{ g}$ ice at $0^\\circ\\text{C}$ ($L_f = 80\\text{ cal g}^{-1}$) added to $100\\text{ g}$ water at $30^\\circ\\text{C}$ ($c = 1\\text{ cal g}^{-1}\\text{K}^{-1}$) in an insulated vessel.',
    formula: String.raw`q_{\text{max,cool}} = m_w c\,\Delta T \quad\text{vs}\quad q_{\text{melt}} = m_{\text{ice}}\,L_f`,
    calculation: String.raw`q_{\text{max,cool}} = 100(1)(30) = 3000\text{ cal} < q_{\text{melt}} = 50(80) = 4000\text{ cal} \implies m_{\text{melted}} = \frac{3000}{80} = 37.5\text{ g}`,
    result: '$T_f = 0^\\circ\\text{C}$ with $12.5\\text{ g}$ unmelted ice + $137.5\\text{ g}$ water',
    unit: '$\\mathrm{^\\circ C},\\;\\mathrm{g}$',
    keyTakeaway: 'Always verify $q_{\\text{avail}} \\ge q_{\\text{melt}}$ before writing an algebra equation for $T_f > 0^\\circ\\text{C}$!',
  },
  {
    id: 'test-09',
    title: 'Kirchhoff Temperature Shift for Haber Ammonia Synthesis',
    module: '4 • Reaction Enthalpy',
    given: 'At $300\\text{ K}$, $\\mathrm{N_2}(g)+3\\mathrm{H_2}(g)\\to 2\\mathrm{NH_3}(g)$ has $\\Delta_r H^\\circ = -92.4\\text{ kJ mol}^{-1}$. Given $C_{P,m}(\\mathrm{N_2})=29.1, C_{P,m}(\\mathrm{H_2})=28.8, C_{P,m}(\\mathrm{NH_3})=35.1\\text{ J K}^{-1}\\text{mol}^{-1}$, find $\\Delta_r H^\\circ(500\\text{ K})$.',
    formula: String.raw`\Delta_r C_P = 2C_P(\mathrm{NH_3}) - C_P(\mathrm{N_2}) - 3C_P(\mathrm{H_2}) \qquad \Delta_r H(T_2) = \Delta_r H(T_1) + \frac{\Delta_r C_P(T_2-T_1)}{1000}`,
    calculation: String.raw`\Delta_r C_P = 2(35.1) - 29.1 - 3(28.8) = 70.2 - 115.5 = -45.3\text{ J K}^{-1};\qquad \Delta_r H(500) = -92.4 + \frac{(-45.3)(200)}{1000} = -101.5\text{ kJ mol}^{-1}`,
    result: '$\\Delta_r H^\\circ(500\\text{ K}) = -101.5\\text{ kJ mol}^{-1}$',
    unit: '$\\mathrm{kJ\\,mol^{-1}}$',
    keyTakeaway: 'Negative $\\Delta_r C_P$ makes ammonia synthesis MORE exothermic at higher temperatures ($-92.4 \\to -101.5\\text{ kJ}$).',
  },
  {
    id: 'test-10',
    title: 'Formation Enthalpy of Methanol from Combustion Data (React − Prod)',
    module: '4 • Reaction Enthalpy',
    given: '$\\Delta_c H^\\circ$: $\\mathrm{CH_3OH}(l) = -726\\text{ kJ}$, $\\mathrm{C(graphite)} = -393\\text{ kJ}$, $\\mathrm{H_2}(g) = -286\\text{ kJ}$ (NCERT 6.14). Find $\\Delta_f H^\\circ(\\mathrm{CH_3OH},l)$.',
    formula: String.raw`\mathrm{C}(s) + 2\mathrm{H_2}(g) + \frac{1}{2}\mathrm{O_2}(g) \to \mathrm{CH_3OH}(l) \qquad \Delta_r H^\circ = \sum \Delta_c H^\circ_R - \sum \Delta_c H^\circ_P`,
    calculation: String.raw`\Delta_f H^\circ = \left[(-393) + 2(-286) + 0\right] - (-726) = -965 + 726 = -239\text{ kJ mol}^{-1}`,
    result: '$\\Delta_f H^\\circ(\\mathrm{CH_3OH}, l) = -239\\text{ kJ mol}^{-1}$',
    unit: '$\\mathrm{kJ\\,mol^{-1}}$',
    keyTakeaway: 'Reactants-minus-Products on combustion data gives $\\Delta_f H^\\circ$ cleanly in one line!',
  },
  {
    id: 'test-11',
    title: 'Estimating Δ_fH°(CH4(g)) via Carbon Atomization + Mean Bond Enthalpies',
    module: '5 • Hess & Cycles',
    given: '$\\Delta_{\\text{sub}}H(\\mathrm{C,graphite}) = +717\\text{ kJ}$, $BE(\\mathrm{H-H}) = 436\\text{ kJ}$, $BE(\\mathrm{C-H}) = 416\\text{ kJ mol}^{-1}$. Compute $\\Delta_f H^\\circ(\\mathrm{CH_4},g)$.',
    formula: String.raw`\mathrm{C}(s) + 2\mathrm{H_2}(g) \to \mathrm{CH_4}(g) \qquad \Delta_f H^\circ = \Delta_{\text{sub}}H(\mathrm{C}) + 2\,BE(\mathrm{H-H}) - 4\,BE(\mathrm{C-H})`,
    calculation: String.raw`\Delta_f H^\circ = 717 + 2(436) - 4(416) = 717 + 872 - 1664 = -75\text{ kJ mol}^{-1}`,
    result: '$\\Delta_f H^\\circ(\\mathrm{CH_4},g) \\approx -75\\text{ kJ mol}^{-1}$ (exact expt $-74.8\\text{ kJ}$)',
    unit: '$\\mathrm{kJ\\,mol^{-1}}$',
    keyTakeaway: 'Solid graphite atomization ($+717\\text{ kJ}$) is mandatory on the Reactant side before counting $4$ $\\mathrm{C-H}$ bonds formed!',
  },
  {
    id: 'test-12',
    title: 'Benzene Resonance Energy from Enthalpy of Formation + Atomization',
    module: '5 • Hess & Cycles',
    given: 'Given $\\Delta_f H^\\circ(\\mathrm{C_6H_6}, g) = +83\\text{ kJ}$, $\\Delta_a H(\\mathrm{C, s\\to g}) = 717$, $\\Delta_a H(\\mathrm{H_2\\to 2H}) = 436$, and $BE(\\mathrm{C-C})=347$, $BE(\\mathrm{C=C})=614$, $BE(\\mathrm{C-H})=413\\text{ kJ mol}^{-1}$.',
    formula: String.raw`E_{\text{res}} = \Delta_f H^\circ_{\text{calc (Kekulé)}} - \Delta_f H^\circ_{\text{obs}}`,
    calculation: String.raw`\Delta_f H_{\text{calc}} = 6(717) + 3(436) - [3(347) + 3(614) + 6(413)] = 5610 - 5361 = +249;\quad E_{\text{res}} = 249 - 83 = 166\text{ kJ mol}^{-1}`,
    result: '$E_{\\text{res}} \\approx 166\\text{ kJ mol}^{-1}$ (from mean $BE$; vs $152\\text{ kJ}$ via $\\Delta_{\\text{hydro}}H$)',
    unit: '$\\mathrm{kJ\\,mol^{-1}}$',
    keyTakeaway: 'Actual benzene ($+83$) sits $166\\text{ kJ/mol}$ lower in enthalpy than localized cyclohexatriene ($+249$).',
  },
  {
    id: 'test-13',
    title: 'Born–Haber Lattice Dissociation Enthalpy of NaCl(s)',
    module: '5 • Hess & Cycles',
    given: '$\\Delta_f H^\\circ(\\mathrm{NaCl})=-411.2$, $\\Delta_{\\text{sub}}H(\\mathrm{Na})=+108.4$, $\\mathrm{IE_1}(\\mathrm{Na})=+495.6$, $\\frac{1}{2}BE(\\mathrm{Cl_2})=+121.0$, $\\Delta_{eg}H(\\mathrm{Cl})=-348.6\\text{ kJ mol}^{-1}$. Find NCERT $\\Delta_{\\text{lat}}H^\\circ$.',
    formula: String.raw`\Delta_f H^\circ = \Delta_{\text{sub}}H + \mathrm{IE_1} + \frac{1}{2}BE + \Delta_{eg}H - \Delta_{\text{lat}}H^\circ_{\text{diss}}`,
    calculation: String.raw`\Delta_{\text{lat}}H^\circ_{\text{diss}} = 108.4 + 495.6 + 121.0 - 348.6 - (-411.2) = +787.6\text{ kJ mol}^{-1}`,
    result: '$\\Delta_{\\text{lat}}H^\\circ_{\\text{diss}}(\\mathrm{NaCl}) = +788\\text{ kJ mol}^{-1}$ ($U_{\\text{form}} = -788$)',
    unit: '$\\mathrm{kJ\\,mol^{-1}}$',
    keyTakeaway: 'Check sign conventions cleanly: endothermic breakup costs $+788\\text{ kJ mol}^{-1}$ matching NCERT Section 6.5.',
  },
  {
    id: 'test-14',
    title: 'Ionization Enthalpy of Weak Acetic Acid via Neutralization',
    module: '5 • Hess & Cycles',
    given: 'Neutralizing $1\\text{ eq }\\mathrm{CH_3COOH}(aq)$ with $\\mathrm{NaOH}(aq)$ releases $55.2\\text{ kJ}$; strong-acid benchmark is $-57.1\\text{ kJ eq}^{-1}$. Also calculate $\\mathrm{CuSO_4\\cdot 5H_2O}$ hydration if $\\Delta_{\\text{sol}}H_{\\text{anhyd}} = -66.5$ and $\\Delta_{\\text{sol}}H_{\\text{hyd}} = +11.7\\text{ kJ}$.',
    formula: String.raw`\Delta_{\text{ion}}H(\mathrm{HA}) = \Delta_{\text{neut}}H(\mathrm{HA}) - (-57.1) \qquad \Delta_{\text{hyd}}H = \Delta_{\text{sol}}H_{\text{anhyd}} - \Delta_{\text{sol}}H_{\text{hyd}}`,
    calculation: String.raw`\Delta_{\text{ion}}H = -55.2 - (-57.1) = +1.9\text{ kJ mol}^{-1};\qquad \Delta_{\text{hyd}}H(\mathrm{CuSO_4}) = -66.5 - (+11.7) = -78.2\text{ kJ mol}^{-1}`,
    result: '$+1.9\\text{ kJ mol}^{-1}$ ionization heat; $-78.2\\text{ kJ mol}^{-1}$ hydration heat',
    unit: '$\\mathrm{kJ\\,mol^{-1}}$',
    keyTakeaway: 'Endothermic dissociation of $\\mathrm{CH_3COOH}$ ($+1.9\\text{ kJ}$) absorbs $1.9\\text{ kJ}$ of the $-57.1\\text{ kJ}$ water-forming output.',
  },
  {
    id: 'test-15',
    title: 'Process Entropy ΔS_sys, ΔS_surr & ΔS_tot for Heating + Expansion',
    module: '6 • Entropy & 2nd Law',
    given: '$2\\text{ mol}$ monatomic gas ($C_V = 1.5R$) goes from $300\\text{ K}, 10\\text{ L}$ to $600\\text{ K}, 40\\text{ L}$ ($\\ln 2 = 0.693, \\ln 4 = 1.386$). Find $\\Delta S_{\\text{sys}}$.',
    formula: String.raw`\Delta S_{\text{sys}} = nC_{V,m}\ln\frac{T_2}{T_1} + nR\ln\frac{V_2}{V_1}`,
    calculation: String.raw`\Delta S_{\text{sys}} = 2(1.5R)\ln(2) + 2R\ln(4) = 3R\ln 2 + 4R\ln 2 = 7R\ln 2 = 7(8.314)(0.693) = +40.33\text{ J K}^{-1}`,
    result: '$\\Delta S_{\\text{sys}} = +40.33\\text{ J K}^{-1}$ (identical along ANY path!)',
    unit: '$\\mathrm{J\\,K^{-1}}$',
    keyTakeaway: 'Combine logs algebraically ($\\ln 4 = 2\\ln 2$) for instant exact mental factors of $R\\ln 2 = 5.76\\text{ J K}^{-1}$.',
  },
  {
    id: 'test-16',
    title: 'Freezing Water Spontaneity Check via ΔS_total at −10 °C vs +10 °C',
    module: '6 • Entropy & 2nd Law',
    given: 'At $263\\text{ K}$ ($-10^\\circ\\text{C}$), approximate $\\Delta_{\\text{fus}}H = +6.0\\text{ kJ mol}^{-1}$ and $\\Delta_{\\text{fus}}S = +22.0\\text{ J K}^{-1}\\text{mol}^{-1}$. Verify freezing $\\mathrm{H_2O}(l) \\to \\mathrm{H_2O}(s)$ via $\\Delta S_{\\text{total}}$.',
    formula: String.raw`\Delta S_{\text{sys}} = -\Delta_{\text{fus}}S \qquad \Delta S_{\text{surr}} = -\frac{\Delta H_{\text{freeze}}}{T} = +\frac{\Delta_{\text{fus}}H}{T}`,
    calculation: String.raw`\Delta S_{\text{total}}(263\text{ K}) = -22.0 + \frac{6000}{263} = -22.0 + 22.81 = +0.81\text{ J K}^{-1}\text{mol}^{-1} > 0\;\;(\text{spontaneous!})`,
    result: '$\\Delta S_{\\text{total}}(263\\text{ K}) = +0.81\\text{ J K}^{-1}\\text{mol}^{-1} > 0$ (freezes!)',
    unit: '$\\mathrm{J\\,K^{-1}\\,mol^{-1}}$',
    keyTakeaway: 'At $283\\text{ K}$ ($+10^\\circ\\text{C}$), $\\Delta S_{\\text{surr}}$ drops to $6000/283 = +21.2 < 22.0 \\implies \\Delta S_{\\text{total}} < 0$ (non-spontaneous)!',
  },
  {
    id: 'test-17',
    title: 'Limestone Calcination Inversion Temperature T* (High-T Threshold)',
    module: '7 • Gibbs & Equilibrium',
    given: '$\\mathrm{CaCO_3}(s) \\to \\mathrm{CaO}(s) + \\mathrm{CO_2}(g)$ has $\\Delta_r H^\\circ = +178.3\\text{ kJ mol}^{-1}$ and $\\Delta_r S^\\circ = +160.4\\text{ J K}^{-1}\\text{mol}^{-1}$. Find minimum $T$ for spontaneous decomposition.',
    formula: String.raw`\Delta G = \Delta H - T\Delta S < 0 \implies T > T^* = \frac{1000\,\Delta_r H^\circ\;(\text{kJ})}{\Delta_r S^\circ\;(\text{J K}^{-1})}`,
    calculation: String.raw`T^* = \frac{178.3 \times 1000}{160.4} = 1111.6\text{ K} \approx 838^\circ\text{C}`,
    result: 'Spontaneous strictly above $T^* \\approx 1112\\text{ K}$ ($838^\\circ\\text{C}$)',
    unit: '$\\mathrm{K}$',
    keyTakeaway: 'Multiply kJ by $1000$ before dividing by $\\mathrm{J\\,K^{-1}}$—$(+,+)$ reactions require $T > T^*$.',
  },
  {
    id: 'test-18',
    title: 'Equilibrium Constant K_P from Δ_rG° at 298 K (Haber Process)',
    module: '7 • Gibbs & Equilibrium',
    given: 'At $298\\text{ K}$, $\\mathrm{N_2}(g) + 3\\mathrm{H_2}(g) \\rightleftharpoons 2\\mathrm{NH_3}(g)$ has $\\Delta_r H^\\circ = -92.4\\text{ kJ}$ and $\\Delta_r S^\\circ = -198.3\\text{ J K}^{-1}$. Find $\\Delta_r G^\\circ$ and $K_P$.',
    formula: String.raw`\Delta_r G^\circ = \Delta_r H^\circ - T\,\frac{\Delta_r S^\circ}{1000} \qquad \log_{10} K_P = \frac{-\Delta_r G^\circ}{2.303\,RT}\;\;(\approx -\Delta_r G^\circ / 5.708)`,
    calculation: String.raw`\Delta_r G^\circ = -92.4 - 298(-0.1983) = -92.4 + 59.1 = -33.3\text{ kJ mol}^{-1};\quad \log_{10} K_P = \frac{33.3}{5.708} = 5.83 \implies K_P \approx 6.8 \times 10^5`,
    result: '$\\Delta_r G^\\circ = -33.3\\text{ kJ mol}^{-1}$, $K_P \\approx 6.8\\times 10^5$',
    unit: '$\\mathrm{kJ\\,mol^{-1}},\\;\\mathrm{bar^{-2}}$',
    keyTakeaway: 'Ammonia synthesis has a huge equilibrium constant at $298\\text{ K}$ yet is kinetically frozen without Fe catalyst + heat ($T^* = 92400/198.3 = 466\\text{ K}$)!',
  },
  {
    id: 'test-19',
    title: "Van 't Hoff Equilibrium Shift from 300 K to 400 K (Endothermic)",
    module: '7 • Gibbs & Equilibrium',
    given: 'An equilibrium with $\\Delta_r H^\\circ = +57.44\\text{ kJ mol}^{-1}$ has $K_1 = 10^{-3}$ at $300\\text{ K}$. Calculate $K_2$ at $400\\text{ K}$ ($2.303 R = 19.147\\text{ J mol}^{-1}\\text{K}^{-1}$).',
    formula: String.raw`\log_{10}\frac{K_2}{K_1} = \frac{\Delta_r H^\circ\;(\text{J})}{2.303\,R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right)`,
    calculation: String.raw`\log_{10}\frac{K_2}{10^{-3}} = \frac{57\,440}{19.147}\left(\frac{1}{300} - \frac{1}{400}\right) = 3000\left(\frac{1}{1200}\right) = +2.50 \implies K_2 = 10^{-0.5} \approx 0.316`,
    result: '$K_2 \\approx 0.316$ ($316\\times$ increase on heating)',
    unit: 'Ratio',
    keyTakeaway: 'Recognizing $\\frac{57\\,440}{19.147} = 3000\\text{ K}$ simplifies $1/300 - 1/400 = 1/1200$ instantly!',
  },
  {
    id: 'test-20',
    title: 'Half-Cell EMF Coupling via Additivity of ΔG° (Latimer Bridge)',
    module: '7 • Gibbs & Equilibrium',
    given: 'Given $E^\\circ(\\mathrm{Fe^{3+}/Fe^{2+}}) = +0.77\\text{ V}$ ($n=1$) and $E^\\circ(\\mathrm{Fe^{2+}/Fe}) = -0.44\\text{ V}$ ($n=2$), compute $E^\\circ(\\mathrm{Fe^{3+}/Fe})$ ($n=3$).',
    formula: String.raw`\Delta G_3^\circ = \Delta G_1^\circ + \Delta G_2^\circ \implies -n_3 F E_3^\circ = -n_1 F E_1^\circ - n_2 F E_2^\circ`,
    calculation: String.raw`3\,E_3^\circ = 1(+0.77) + 2(-0.44) = 0.77 - 0.88 = -0.11 \implies E_3^\circ = \frac{-0.11}{3} = -0.0367\text{ V}`,
    result: '$E^\\circ(\\mathrm{Fe^{3+}/Fe}) = -0.037\\text{ V}$ (NOT $+0.77 - 0.44 = +0.33\\text{ V}$!)',
    unit: '$\\mathrm{V}$',
    keyTakeaway: 'Because $E^\\circ$ is INTENSIVE, ALWAYS weight half-cell potentials by electron counts $n_i$ via extensive $\\Delta G^\\circ = -nFE^\\circ$!',
  },
];
