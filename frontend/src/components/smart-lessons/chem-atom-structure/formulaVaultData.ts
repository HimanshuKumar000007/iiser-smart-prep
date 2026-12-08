// =======================================================================
// IISER SmartPrep — Chapter 02: Structure of the Atom
// Premium Formula Vault Data Repository
// Chemistry • NCERT Class 11 Chapter 02 • IISER IAT 2026 Core Syllabus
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
    title: 'Discovery of Sub-atomic Particles',
    shortTitle: 'Sub-atomic Particles',
    cardCount: 4,
    icon: 'Atom',
    accent: 'cyan',
  },
  {
    id: 'm02',
    number: 2,
    title: 'Atomic Models',
    shortTitle: 'Atomic Models',
    cardCount: 3,
    icon: 'CircleDot',
    accent: 'amber',
  },
  {
    id: 'm03',
    number: 3,
    title: "Developments Leading to Bohr's Model",
    shortTitle: 'Quanta & Spectra',
    cardCount: 6,
    icon: 'Zap',
    accent: 'emerald',
  },
  {
    id: 'm04',
    number: 4,
    title: "Bohr's Model for Hydrogen Atom",
    shortTitle: "Bohr's Model",
    cardCount: 8,
    icon: 'Target',
    accent: 'purple',
  },
  {
    id: 'm05',
    number: 5,
    title: 'Towards Quantum Mechanical Model',
    shortTitle: 'Waves & Uncertainty',
    cardCount: 5,
    icon: 'Waves',
    accent: 'cyan',
  },
  {
    id: 'm06',
    number: 6,
    title: 'Quantum Mechanical Model of Atom',
    shortTitle: 'Quantum Model',
    cardCount: 9,
    icon: 'Layers',
    accent: 'rose',
  },
];

export const FORMULA_VAULT_CARDS: VaultEntry[] = [
  // =====================================================================
  // MODULE 01: DISCOVERY OF SUB-ATOMIC PARTICLES
  // =====================================================================
  {
    id: 'f-01',
    chapterId: 2,
    moduleId: 1,
    category: 'Discovery of Sub-atomic Particles',
    title: "Charge Quantization & Millikan's Oil-Drop Balance",
    latex: String.raw`q = n\,e, \qquad q E = m g \implies q = \frac{m g}{E}, \qquad e \approx 1.602176634 \times 10^{-19}\,\mathrm{C}`,
    description:
      'Every macroscopic electric charge measured on isolated oil droplets is strictly an integer multiple ($n \\in \\mathbb{Z}$) of the fundamental elementary charge magnitude $e$. Electrostatic suspension balances downward gravity.',
    variables: [
      { symbol: 'q', meaning: 'Net droplet charge magnitude', unit: String.raw`\mathrm{C}` },
      { symbol: 'n', meaning: 'Excess/deficit electron integer count', unit: 'Integer' },
      { symbol: 'E', meaning: 'Vertical uniform electric field ($\\Delta V / d$)', unit: String.raw`\mathrm{V\,m^{-1}}` },
      { symbol: 'm', meaning: 'Suspended droplet mass', unit: String.raw`\mathrm{kg}` },
    ],
    validity: [
      'Static suspension balance ($qE = mg$) neglects air buoyancy and viscous drag; rising/falling terminal-velocity tests include Stokes drag.',
    ],
    examApplication:
      'Finding number of excess electrons $n = |q|/e$ balanced in an electric field, or rejecting impossible fractional charges (like $2.4 \\times 10^{-19}\\text{ C}$).',
    iiserTips:
      'Any valid droplet charge divided by $1.602 \\times 10^{-19}\\text{ C}$ MUST produce an integer — the greatest common divisor of experimental droplet charges yields $e$!',
    commonTrap:
      'Accepting a fractional multiple like $1.5e$ ($2.4 \\times 10^{-19}\\text{ C}$) as a physically realizable droplet charge.',
    crossRefs: ['Module 1', 'Formula 2'],
    isHighYield: true,
  },
  {
    id: 'f-02',
    chapterId: 2,
    moduleId: 1,
    category: 'Discovery of Sub-atomic Particles',
    title: "Thomson's Velocity Selector & Electron Specific Charge ($e/m_e$)",
    latex: String.raw`e E = e v B \implies v = \frac{E}{B}, \qquad \frac{e}{m_e} = \frac{v}{B r} = \frac{E}{B^2 r} \approx 1.7588 \times 10^{11}\,\mathrm{C\,kg^{-1}}`,
    description:
      'In mutually perpendicular electric ($E$) and magnetic ($B$) fields, balanced deflection selects velocity $v = E/B$, and magnetic circular curvature $r$ determines universal electron charge-to-mass ratio $e/m_e$.',
    variables: [
      { symbol: 'v', meaning: 'Selected undeflected electron speed', unit: String.raw`\mathrm{m\,s^{-1}}` },
      { symbol: 'B', meaning: 'Transverse magnetic flux density', unit: String.raw`\mathrm{T}` },
      { symbol: 'r', meaning: 'Magnetic circular deflection radius', unit: String.raw`\mathrm{m}` },
    ],
    validity: [
      'Fields $E$, $B$, and beam velocity $v$ must be mutually orthogonal; holds for nonrelativistic speeds ($v \\ll c$).',
      'Cathode-ray $e/m_e$ is strictly invariant across all cathode metals and residual gases; anode (canal) ray $q/m$ varies with the gas inside!',
    ],
    examApplication:
      'Comparing $q/m$ across $\\text{H}^+$, $\\text{D}^+$, $\\text{He}^+$, and $\\text{He}^{2+}$ canal rays, or calculating electron rest mass $m_e = e / (e/m_e)$.',
    iiserTips:
      'Only $\\text{H}_2$ gas yields bare protons ($\\text{H}^+$) giving the MAXIMUM positive $q/m$ ($\\approx 9.58 \\times 10^7\\text{ C kg}^{-1}$). For $\\text{He}^{2+}$, $q/m = 2/(4) = 1/2$ that of $\\text{H}^+$.',
    commonTrap:
      'Assuming canal rays always consist of protons regardless of gas, or thinking $e/m_e$ changes when the cathode material is switched.',
    crossRefs: ['Module 1', 'Formula 1', 'Formula 3'],
    isHighYield: true,
  },
  {
    id: 'f-03',
    chapterId: 2,
    moduleId: 1,
    category: 'Discovery of Sub-atomic Particles',
    title: 'Nucleon & Electron Counting + Subatomic Mass Hierarchy',
    latex: String.raw`{}^{A}_{Z}\mathrm{X}^{q} \implies p^+ = Z, \quad n^0 = A - Z, \quad e^- = Z - q; \qquad m_n \gtrsim m_p \approx 1836\,m_e`,
    description:
      'Relates atomic number ($Z$), integer nucleon count ($A$), and algebraic ionic charge ($q$) to exact constituent particles, alongside the neutron–proton–electron mass ordering.',
    variables: [
      { symbol: 'Z', meaning: 'Atomic number (protons; unique elemental tag)', unit: 'Integer' },
      { symbol: 'A', meaning: 'Mass number ($p^+ + n^0$)', unit: 'Integer' },
      { symbol: 'q', meaning: 'Signed ionic charge (e.g. $+3$ or $-2$)', unit: 'Elementary charges $e$' },
    ],
    validity: [
      '$m_e = 9.109 \\times 10^{-31}\\text{ kg}$, $m_p = 1.673 \\times 10^{-27}\\text{ kg}$, $m_n = 1.675 \\times 10^{-27}\\text{ kg}$.',
    ],
    examApplication:
      'Calculating $p^+, n^0, e^-$ across ions ($^{27}_{13}\\text{Al}^{3+}$, $^{32}_{16}\\text{S}^{2-}$) and polyatomic ions ($\\text{NH}_4^+, \\text{SO}_4^{2-}$).',
    iiserTips:
      'Mass order: free neutron is slightly HEAVIER than proton ($m_n > m_p \\gg m_e$). $e/m$ order: $\\text{electron} \\gg \\text{proton} > \\alpha\\text{-particle} > \\text{neutron } (0)$.',
    commonTrap:
      'Ordering particle masses as $m_p > m_n > m_e$, or subtracting negative anion charge backwards.',
    crossRefs: ['Module 1', 'Formula 4'],
    isHighYield: true,
  },
  {
    id: 'f-04',
    chapterId: 2,
    moduleId: 1,
    category: 'Discovery of Sub-atomic Particles',
    title: 'Nuclear Radius Scaling & Isoelectronic Size Trend',
    latex: String.raw`R_{\text{nuc}} = R_0 A^{1/3} \; (R_0 \approx 1.25 \times 10^{-15}\,\mathrm{m}), \qquad r_{\text{iso}} \propto \frac{1}{Z_{\text{eff}}} \quad (\text{constant } e^-)`,
    description:
      'Nuclear radius grows with cube root of nucleon number $A$ (making nuclear matter density independent of $A$!). Among isoelectronic species sharing identical $e^-$ count, ionic radius contracts strictly as nuclear charge $Z$ rises.',
    variables: [
      { symbol: 'R_0', meaning: 'Empirical nuclear radius constant ($1.2 - 1.3\\text{ fm}$)', unit: String.raw`\mathrm{m} / \mathrm{fm}` },
      { symbol: 'A', meaning: 'Mass number (total nucleons)', unit: 'Integer' },
    ],
    validity: [
      'Isoelectronic series example ($10\\,e^-$): $r(\\text{N}^{3-}) > r(\\text{O}^{2-}) > r(\\text{F}^-) > r(\\text{Na}^+) > r(\\text{Mg}^{2+}) > r(\\text{Al}^{3+})$.',
    ],
    examApplication:
      'Comparing nuclear volume ratio $(R_1/R_2)^3 = A_1/A_2$ and sorting isoelectronic radii across Periodic/Atomic MCQs.',
    iiserTips:
      'Nuclear density $\\rho_{\\text{nuc}} = \\frac{m}{\\frac{4}{3}\\pi R^3} = \\frac{A m_p}{\\frac{4}{3}\\pi R_0^3 A} \\approx 2.3 \\times 10^{17}\\text{ kg m}^{-3}$ — $A$ cancels out completely!',
    commonTrap:
      'Assuming isoelectronic species share identical radii because they share identical electron counts.',
    crossRefs: ['Module 1', 'Formula 3', 'Formula 7'],
    isHighYield: true,
  },

  // =====================================================================
  // MODULE 02: ATOMIC MODELS
  // =====================================================================
  {
    id: 'f-05',
    chapterId: 2,
    moduleId: 2,
    category: 'Atomic Models',
    title: "Rutherford Head-On Distance of Closest Approach ($r_{\\min}$)",
    latex: String.raw`K_{\alpha} = \frac{1}{4\pi\varepsilon_0}\frac{(2e)(Ze)}{r_{\min}} \implies r_{\min} = \frac{1}{4\pi\varepsilon_0}\frac{2 Z e^2}{K_{\alpha}} \propto \frac{Z}{K_{\alpha}}`,
    description:
      'In a head-on ($180^\\circ$) collision, an incoming $\\alpha$-particle ($+2e$) stops momentarily at $r_{\\min}$ where its entire initial kinetic energy converts into repulsive electrostatic potential energy against a stationary $+Ze$ nucleus.',
    variables: [
      { symbol: String.raw`K_{\alpha}`, meaning: 'Initial kinetic energy of $\\alpha$-particle ($\\frac{1}{2} m_\\alpha v^2 = 2e V$)', unit: String.raw`\mathrm{J} / \mathrm{MeV}` },
      { symbol: 'Z', meaning: 'Atomic number of target foil nucleus (Au $= 79$)', unit: 'Integer' },
      { symbol: 'r_{\\min}', meaning: 'Upper-bound distance of closest nuclear approach', unit: String.raw`\mathrm{m} / \mathrm{fm}` },
    ],
    validity: [
      'Assumes heavy stationary target ($M_{\\text{nuc}} \\gg m_\\alpha$), impact parameter $b = 0$, and $r_{\\min} > R_{\\text{nuc}}$ (purely Coulombic).',
    ],
    examApplication:
      'Scaling $r_{\\min}$ ratios when changing foil ($Z_1/Z_2$), kinetic energy ($K_2/K_1$), or velocity ($v_2^2/v_1^2$), plus computing gold nuclear size bounds for $5.5\\text{ MeV}$ $\\alpha$-particles.',
    iiserTips:
      'Instant MeV–fm shortcut: $k_e e^2 = \\frac{e^2}{4\\pi\\varepsilon_0} \\approx 1.44\\text{ MeV}\\cdot\\text{fm} \\implies r_{\\min}(\\text{fm}) \\approx \\frac{2.88\\,Z}{K_{\\alpha}(\\text{MeV})}$!',
    commonTrap:
      'Forgetting factor $2$ for the $+2e$ charge of $\\alpha$-particle ($\\text{He}^{2+}$), OR using $v$ linearly instead of $v^2$ ($K = \\frac{1}{2}mv^2$).',
    crossRefs: ['Module 2', 'Formula 6', 'Formula 7'],
    isHighYield: true,
  },
  {
    id: 'f-06',
    chapterId: 2,
    moduleId: 2,
    category: 'Atomic Models',
    title: 'Rutherford Impact Parameter ($b$) & Scattering Count Law',
    latex: String.raw`b = \frac{1}{4\pi\varepsilon_0}\frac{Z e^2 \cot(\theta/2)}{K_{\alpha}}, \qquad N(\theta) \propto \frac{Z^2}{K_{\alpha}^2 \sin^4(\theta/2)}`,
    description:
      'Smaller impact parameter $b$ produces sharper Coulomb deflection angle $\\theta$ ($b = 0 \\implies \\theta = 180^\\circ$ rebound). Geiger–Marsden particle counts decay steeply with $\\sin^4(\\theta/2)$.',
    variables: [
      { symbol: 'b', meaning: 'Perpendicular offset between initial $\\alpha$-line and nuclear center', unit: 'm' },
      { symbol: String.raw`\theta`, meaning: 'Scattering deflection angle ($0^\\circ < \\theta \\le 180^\\circ$)', unit: 'deg / rad' },
      { symbol: String.raw`N(\theta)`, meaning: 'Scattered $\\alpha$-counts per unit detector angle', unit: 'Count' },
    ],
    validity: [
      'Single-scattering thin metal foil regime ($b > R_{\\text{nuc}}$).',
    ],
    examApplication:
      'Computing relative $\\alpha$-counts deflected at $90^\\circ$ vs $60^\\circ$ ($\\frac{\\sin^4 30^\\circ}{\\sin^4 45^\\circ} = (1/4) / (1/16)$ ratio $= 4:1$!).',
    iiserTips:
      'Memorize $b = 0 \\iff \\theta = 180^\\circ$ (head-on rebound) and large $b \\implies \\theta \\approx 0^\\circ$ (nearly all $\\alpha$-particles pass straight through empty atomic space!).',
    commonTrap:
      'Using $\\sin^2(\\theta/2)$ instead of $\\sin^4(\\theta/2)$ in scattering count ratio problems.',
    crossRefs: ['Module 2', 'Formula 5'],
    isHighYield: false,
  },
  {
    id: 'f-07',
    chapterId: 2,
    moduleId: 2,
    category: 'Atomic Models',
    title: 'Atomic-to-Nuclear Volume Ratio & Classical Radiative Collapse',
    latex: String.raw`\frac{V_{\text{atom}}}{V_{\text{nucleus}}} = \left(\frac{R_{\text{atom}}}{R_{\text{nucleus}}}\right)^3 \sim \left(\frac{10^{-10}}{10^{-15}}\right)^3 = 10^{15}; \qquad P_{\text{Larmor}} = \frac{e^2 a^2}{6\pi\varepsilon_0 c^3}`,
    description:
      'Shows why atoms are mostly empty space ($R_{\\text{atom}} \\approx 10^5 R_{\\text{nuc}} \\implies 10^{15}$ volume factor) and highlights Rutherford’s two classical failures: continuous Larmor radiative spiral ($\\sim 10^{-8}\\text{ s}$) and absence of discrete spectral lines.',
    variables: [
      { symbol: String.raw`R_{\text{atom}}`, meaning: 'Typical atomic radius ($\\sim 10^{-10}\\text{ m} = 1\\text{ Å}$)', unit: 'm' },
      { symbol: String.raw`R_{\text{nucleus}}`, meaning: 'Typical nuclear radius ($\\sim 10^{-15}\\text{ m} = 1\\text{ fm}$)', unit: 'm' },
    ],
    validity: [
      'Demonstrates the historical breakdown of Maxwell classical electrodynamics at subatomic length scales.',
    ],
    examApplication:
      'Conceptual IISER questions comparing Thomson’s stable pudding, Rutherford’s nuclear core + classical instability, and Bohr’s stationary-orbit fix.',
    iiserTips:
      'If an atom were scaled up to a $100\\text{ m}$ stadium, the central nucleus would be roughly the size of a $1\\text{ mm}$ pinhead!',
    commonTrap:
      'Claiming uniform circular motion has zero acceleration (centripetal $a = v^2/r \\ne 0$, so classical electrons MUST radiate continuously!).',
    crossRefs: ['Module 2', 'Formula 4', 'Formula 14'],
    isHighYield: false,
  },

  // =====================================================================
  // MODULE 03: DEVELOPMENTS LEADING TO BOHR'S MODEL OF ATOM
  // =====================================================================
  {
    id: 'f-08',
    chapterId: 2,
    moduleId: 3,
    category: "Developments Leading to Bohr's Model",
    title: 'Electromagnetic Wave Speed, Frequency & Spectroscopic Wave Number',
    latex: String.raw`c = \nu \lambda, \qquad \tilde{\nu} = \frac{1}{\lambda} = \frac{\nu}{c}, \qquad c = 2.99792458 \times 10^8\,\mathrm{m\,s^{-1}}`,
    description:
      'Links vacuum wavelength ($\\lambda$), wave frequency ($\\nu$), and spectroscopic wave number ($\\tilde{\\nu} = 1/\\lambda$, inverse centimetres/metres proportional to energy).',
    variables: [
      { symbol: String.raw`\nu`, meaning: 'Wave frequency (cycles per second)', unit: String.raw`\mathrm{Hz} / \mathrm{s^{-1}}` },
      { symbol: String.raw`\lambda`, meaning: 'Wavelength ($1\\text{ nm} = 10^{-9}\\text{ m}$, $1\\text{ Å} = 10^{-10}\\text{ m}$)', unit: 'm / nm' },
      { symbol: String.raw`\tilde{\nu}`, meaning: 'Wave number (wave crests per unit length)', unit: String.raw`\mathrm{m^{-1}} / \mathrm{cm^{-1}}` },
    ],
    validity: [
      'Speed $c$ holds strictly in vacuum ($\\nu$ stays fixed across media while $\\lambda$ scales by $1/n_{\\text{refr}}$).',
    ],
    examApplication:
      'Converting wavelength between $\\text{nm}$, $\\text{Å}$, frequency $\\text{Hz}$, and spectroscopic $\\text{cm}^{-1}$.',
    iiserTips:
      'Notice $1\\text{ m}^{-1} = 10^{-2}\\text{ cm}^{-1}$: $10^7\\text{ m}^{-1} = 10^5\\text{ cm}^{-1}$! Never multiply by $10^2$ when converting $\\text{m}^{-1} \\to \\text{cm}^{-1}$!',
    commonTrap:
      'Confusing frequency $\\nu$ ($\\text{s}^{-1}$) with wave number $\\tilde{\\nu}$ ($\\text{m}^{-1}$), or reversing the $10^{-2}$ factor between $\\text{m}^{-1}$ and $\\text{cm}^{-1}$.',
    crossRefs: ['Module 3', 'Formula 9', 'Formula 12'],
    isHighYield: true,
  },
  {
    id: 'f-09',
    chapterId: 2,
    moduleId: 3,
    category: "Developments Leading to Bohr's Model",
    title: "Planck's Quantum Energy & Photon Emission Rate",
    latex: String.raw`E = h\nu = \frac{h c}{\lambda} = h c \tilde{\nu}, \qquad E_{\text{molar}} = N_A h\nu, \qquad \frac{dN_{\text{photons}}}{dt} = \frac{P \lambda}{h c}`,
    description:
      'Electromagnetic radiation transfers energy in discrete quanta (photons) of energy $h\\nu$. Total monochromatic beam power $P$ equals photon rate $\\dot{N}$ times single-photon energy.',
    variables: [
      { symbol: 'h', meaning: "Planck's constant ($6.626 \\times 10^{-34}$)", unit: String.raw`\mathrm{J\cdot s}` },
      { symbol: 'P', meaning: 'Radiated optical beam power ($1\\text{ W} = 1\\text{ J/s}$)', unit: 'W' },
      { symbol: String.raw`E_{\text{molar}}`, meaning: 'Energy of 1 mole (1 Einstein) of photons', unit: String.raw`\mathrm{kJ\,mol^{-1}}` },
    ],
    validity: [
      'Planck quantized energy exchange ($\\Delta E = n h \\nu$); Einstein showed light propagates as discrete localized photons.',
    ],
    examApplication:
      'Computing photons per second emitted by a laser or $25\\text{ W}$ sodium bulb, and calculating minimum photon wavelength to break chemical bonds (e.g., $\\text{Cl}_2$ bond enthalpy $= 242\\text{ kJ mol}^{-1}$).',
    iiserTips:
      'For photochemical bond dissociation given in $\\text{kJ mol}^{-1}$, divide by $N_A$ first before equating to $hc/\\lambda$!',
    commonTrap:
      'Forgetting to divide molar bond energy ($\\text{kJ/mol}$) by $N_A$, or mistaking brighter light intensity for higher individual photon energy $h\\nu$.',
    crossRefs: ['Module 3', 'Formula 8', 'Formula 10'],
    isHighYield: true,
  },
  {
    id: 'f-10',
    chapterId: 2,
    moduleId: 3,
    category: "Developments Leading to Bohr's Model",
    title: "Fast Photon eV Shortcut & Wien's Displacement Law",
    latex: String.raw`E(\mathrm{eV}) \approx \frac{1240}{\lambda(\mathrm{nm})} \approx \frac{12400}{\lambda(\text{\AA})}, \qquad \lambda_{\max} T = b \approx 2.898 \times 10^{-3}\,\mathrm{m\cdot K}`,
    description:
      'Speedy $hc$ constant conversion ($hc \\approx 1240\\text{ eV}\\cdot\\text{nm}$) for atomic/photoelectric eV arithmetic, paired with Wien’s blackbody peak wavelength inverse temperature scaling.',
    variables: [
      { symbol: String.raw`1\,\mathrm{eV}`, meaning: '$1.602 \\times 10^{-19}\\text{ J}$ ($96.485\\text{ kJ mol}^{-1}$)', unit: 'eV' },
      { symbol: 'T', meaning: 'Absolute blackbody surface temperature', unit: 'K' },
      { symbol: String.raw`\lambda_{\max}`, meaning: 'Blackbody peak spectral emission wavelength', unit: 'm' },
    ],
    validity: [
      'Exact $hc / e \\approx 1239.84\\text{ eV}\\cdot\\text{nm}$ ($1240$ matches 3 significant figures cleanly). Wien law holds for ideal blackbody emitters.',
    ],
    examApplication:
      'Converting any wavelength ($620\\text{ nm} \\to 2.00\\text{ eV}$; $400\\text{ nm} \\to 3.10\\text{ eV}$; $310\\text{ nm} \\to 4.00\\text{ eV}$) in under 3 seconds!',
    iiserTips:
      'Hotter stars peak at SHORTER wavelength ($T_B / T_A = \\lambda_{\\max, A} / \\lambda_{\\max, B}$): blue stars are hotter than red stars!',
    commonTrap:
      'Reversing Wien scaling to claim hotter bodies shift $\\lambda_{\\max}$ toward longer red wavelengths.',
    crossRefs: ['Module 3', 'Formula 9', 'Formula 11'],
    isHighYield: true,
  },
  {
    id: 'f-11',
    chapterId: 2,
    moduleId: 3,
    category: "Developments Leading to Bohr's Model",
    title: "Einstein's Photoelectric Equation & Stopping Potential",
    latex: String.raw`h\nu = \phi + K_{\max} = h\nu_0 + e V_s, \qquad K_{\max} = \frac{h c}{\lambda} - \frac{h c}{\lambda_0} \quad (\nu \ge \nu_0)`,
    description:
      'One incident photon interacts 1-to-1 with one bound surface electron. Threshold work function $\\phi = h\\nu_0 = hc/\\lambda_0$ sets the strict zero-intensity ejection barrier; excess photon energy yields photoelectron kinetic energy $K_{\\max} = eV_s$.',
    variables: [
      { symbol: String.raw`\phi`, meaning: 'Metal surface work function', unit: String.raw`\mathrm{eV} / \mathrm{J}` },
      { symbol: String.raw`\nu_0, \lambda_0`, meaning: 'Threshold minimum frequency / maximum wavelength for emission', unit: 'Hz / nm' },
      { symbol: 'V_s', meaning: 'Retarding stopping potential halting fastest electrons', unit: 'V' },
    ],
    validity: [
      'Single-photon emission occurs IF AND ONLY IF $\\nu \\ge \\nu_0$ ($\\lambda \\le \\lambda_0$); if $\\nu < \\nu_0$, $K_{\\max} = 0$ and photocurrent is zero regardless of intensity or exposure time.',
    ],
    examApplication:
      'Solving $K_{\\max}$ vs $\\nu$ linear plots (universal slope $= h$, x-intercept $= \\nu_0$, y-intercept $= -\\phi$), two-wavelength work function extraction, and stopping-potential scaling.',
    iiserTips:
      'Increasing light intensity above $\\nu_0$ boosts PHOTOCURRENT ($e^-$/s) linearly while keeping $K_{\\max}$ and $V_s$ completely CONSTANT!',
    commonTrap:
      'Claiming brighter intensity below threshold $\\nu_0$ eventually ejects electrons or increases maximum photoelectron speed.',
    crossRefs: ['Module 3', 'Formula 10'],
    isHighYield: true,
  },
  {
    id: 'f-12',
    chapterId: 2,
    moduleId: 3,
    category: "Developments Leading to Bohr's Model",
    title: 'Rydberg Spectral Formula (Hydrogen & One-Electron Ions)',
    latex: String.raw`\tilde{\nu} = \frac{1}{\lambda} = R_H Z^2 \left(\frac{1}{n_1^2} - \frac{1}{n_2^2}\right) \quad (n_2 > n_1), \qquad R_H \approx 1.097 \times 10^7\,\mathrm{m^{-1}}`,
    description:
      'Quantifies exact discrete line wavenumbers across all atomic hydrogen emission and absorption series ($n_1 = 1$: Lyman UV; $2$: Balmer Vis; $3$: Paschen IR; $4$: Brackett IR; $5$: Pfund IR; $6$: Humphreys Far-IR).',
    variables: [
      { symbol: 'R_H', meaning: 'Rydberg constant ($1.09677 \\times 10^7\\text{ m}^{-1} = 109,677\\text{ cm}^{-1}$)', unit: String.raw`\mathrm{m^{-1}}` },
      { symbol: 'n_1, n_2', meaning: 'Lower and upper integer Bohr principal levels ($n_2 > n_1$)', unit: 'Integers' },
      { symbol: 'Z', meaning: 'Nuclear charge number ($1$ for H, $2$ for $\\text{He}^+$, $3$ for $\\text{Li}^{2+}$)', unit: 'Integer' },
    ],
    validity: [
      'Applies strictly to hydrogenic single-electron atoms/ions.',
    ],
    examApplication:
      'Computing Lyman-$\\alpha$ ($2\\to 1$, $\\sim 121.6\\text{ nm}$), Balmer-$\\alpha$ ($3\\to 2$, $\\sim 656.3\\text{ nm}$), or finding identical $\\lambda$ matches across H and $\\text{He}^+$ ($4\\to 2$ matches $2\\to 1$!).',
    iiserTips:
      'Reciprocal $R_H$ shortcut: $1 / R_H \\approx 91.16\\text{ nm} \\approx 912\\text{ Å}$ ($13.6\\text{ eV}$ ionization edge)! Multiply $91.2\\text{ nm}$ directly by $\\frac{1}{Z^2(1/n_1^2 - 1/n_2^2)}$!',
    commonTrap:
      'Swapping $1/n_1^2 - 1/n_2^2$ to give negative wavelength, or forgetting $Z^2$ on $\\text{He}^+$ ($Z=2$) and $\\text{Li}^{2+}$ ($Z=3$).',
    crossRefs: ['Module 3', 'Formula 13', 'Formula 18'],
    isHighYield: true,
  },
  {
    id: 'f-13',
    chapterId: 2,
    moduleId: 3,
    category: "Developments Leading to Bohr's Model",
    title: 'Spectral Series Bounds: First Line ($\\lambda_{\\max}$) vs. Series Limit ($\\lambda_{\\min}$)',
    latex: String.raw`\lambda_{\max} \;(n_1+1 \to n_1): \quad \frac{1}{\lambda_{\max}} = R_H Z^2\left(\frac{1}{n_1^2} - \frac{1}{(n_1+1)^2}\right); \qquad \lambda_{\min} \;(\infty \to n_1) = \frac{n_1^2}{R_H Z^2}`,
    description:
      'Inside any spectral series (fixed $n_1$), the smallest energy gap ($n_1 + 1 \\to n_1$, $\\alpha$-line) gives the LONGEST wavelength ($\\lambda_{\\max}$), whereas ionization capture from $n_2 \\to \\infty$ gives the SHORTEST series-limit wavelength ($\\lambda_{\\min}$).',
    variables: [
      { symbol: String.raw`\lambda_{\max}`, meaning: 'First ($\\alpha$) line of series (minimum $\\Delta E$)', unit: 'nm' },
      { symbol: String.raw`\lambda_{\min}`, meaning: 'Series convergence limit ($n_2 = \\infty$, maximum $\\Delta E$)', unit: 'nm' },
    ],
    validity: [
      'Series limit ratio across Hydrogen series scales strictly as $n_1^2$: $\\lambda_{\\min}(\\text{Lyman} : \\text{Balmer} : \\text{Paschen}) = 1 : 4 : 9$.',
    ],
    examApplication:
      'Direct ratio benchmarks: inside Balmer ($n_1 = 2$), $\\frac{\\lambda_{\\max}}{\\lambda_{\\min}} = \\frac{1/4}{1/4 - 1/9} = \\frac{9}{5} = 1.80$; inside Lyman ($n_1 = 1$), $\\frac{\\lambda_{\\max}}{\\lambda_{\\min}} = \\frac{4}{3}$.',
    iiserTips:
      'In Balmer series, first 4 lines lie in Visible light ($3\\to 2$ red $656\\text{ nm}$, $4\\to 2$ blue-green $486\\text{ nm}$, $5\\to 2$ $434\\text{ nm}$, $6\\to 2$ violet $410\\text{ nm}$), while series limit ($364.6\\text{ nm}$) enters Near-UV!',
    commonTrap:
      'Confusing largest energy gap with longest wavelength ($E \\propto 1/\\lambda$ is inverse!).',
    crossRefs: ['Module 3', 'Formula 12', 'Formula 20'],
    isHighYield: true,
  },

  // =====================================================================
  // MODULE 04: BOHR'S MODEL FOR HYDROGEN ATOM
  // =====================================================================
  {
    id: 'f-14',
    chapterId: 2,
    moduleId: 4,
    category: "Bohr's Model for Hydrogen Atom",
    title: 'Bohr Angular Momentum Quantization & Frequency Rule',
    latex: String.raw`L = m_e v r = n \frac{h}{2\pi} = n \hbar, \qquad h\nu = |\Delta E| = |E_i - E_f| \quad (n \in \mathbb{Z}^+)`,
    description:
      'Postulates stable non-radiating circular stationary orbits restricted to integer multiples of $\\hbar = h/(2\\pi)$; photons are emitted or absorbed ONLY during discrete quantum jumps between stationary states.',
    variables: [
      { symbol: 'L', meaning: 'Bohr orbital angular momentum', unit: String.raw`\mathrm{J\cdot s}` },
      { symbol: String.raw`\hbar`, meaning: 'Reduced Planck constant ($h/2\\pi \\approx 1.055 \\times 10^{-34}\\text{ J}\\cdot\\text{s}$)', unit: String.raw`\mathrm{J\cdot s}` },
      { symbol: 'n', meaning: 'Principal orbit quantum number ($1, 2, 3, \\dots$)', unit: 'Integer' },
    ],
    validity: [
      'Notice historical Bohr model uses $L = n\\hbar$ (even giving $L = \\hbar$ for $1s$ ground state!), whereas true Schrödinger quantum mechanics yields orbital $L = \\sqrt{l(l+1)}\\hbar$ ($0$ for $1s$).',
    ],
    examApplication:
      'Directly linking Bohr’s angular momentum ratio $L_4 / L_2 = 2$ and contrasting Bohr $n\\hbar$ against quantum $\\sqrt{l(l+1)}\\hbar$.',
    iiserTips:
      'Bohr quantization $mvr = n\\hbar$ turns into circular de Broglie wave closure $2\\pi r = n\\lambda$ cleanly!',
    commonTrap:
      'Using Bohr’s formula $L = n\\hbar$ when asked for a $2s$ or $3p$ subshell orbital angular momentum in the Quantum Mechanical Model.',
    crossRefs: ['Module 4', 'Formula 24', 'Formula 30'],
    isHighYield: true,
  },
  {
    id: 'f-15',
    chapterId: 2,
    moduleId: 4,
    category: "Bohr's Model for Hydrogen Atom",
    title: 'Hydrogen-Like Bohr Orbit Radius ($r_n$)',
    latex: String.raw`r_n = \frac{4\pi\varepsilon_0 \hbar^2}{m_e e^2} \frac{n^2}{Z} = a_0 \frac{n^2}{Z} \approx 0.529\,\frac{n^2}{Z}\text{ \AA} \propto \frac{n^2}{Z}`,
    description:
      'Balancing Coulomb centripetal attraction $\\frac{k_e Z e^2}{r^2} = \\frac{m_e v^2}{r}$ with quantized $m_e v r = n\\hbar$ gives quadratic orbit expansion with $n^2$ and nuclear contraction by $1/Z$.',
    variables: [
      { symbol: 'a_0', meaning: 'First Bohr radius of Hydrogen ($5.2918 \\times 10^{-11}\\text{ m} = 0.529\\text{ Å}$)', unit: String.raw`\text{\AA} / \mathrm{pm}` },
      { symbol: 'n', meaning: 'Orbit number ($1, 2, 3, \\dots$)', unit: 'Integer' },
      { symbol: 'Z', meaning: 'Nuclear atomic number ($\\text{H}=1, \\text{He}^+=2, \\text{Li}^{2+}=3, \\text{Be}^{3+}=4$)', unit: 'Integer' },
    ],
    validity: [
      'Strictly valid ONLY for 1-electron hydrogenic ions.',
    ],
    examApplication:
      'Computing equal-radius matches across ions (e.g., $n=2$ of $\\text{Be}^{3+}$ has $n^2/Z = 4/4 = 1 \\implies$ exact same radius $a_0$ as $n=1$ H!) or $r_1 : r_2 : r_3 = 1 : 4 : 9$.',
    iiserTips:
      'Consecutive gap grows rapidly: $r_3 - r_2 = 5a_0$ vs $r_2 - r_1 = 3a_0$.',
    commonTrap:
      'Scaling Bohr radius linearly as $r_n \\propto n$ instead of quadratically $r_n \\propto n^2$.',
    crossRefs: ['Module 4', 'Formula 14', 'Formula 16'],
    isHighYield: true,
  },
  {
    id: 'f-16',
    chapterId: 2,
    moduleId: 4,
    category: "Bohr's Model for Hydrogen Atom",
    title: 'Hydrogen-Like Orbital Speed ($v_n$) & Fine Structure Fraction',
    latex: String.raw`v_n = \frac{Z e^2}{4\pi\varepsilon_0 n\hbar} = \frac{Z \alpha c}{n} \approx 2.188 \times 10^6\,\frac{Z}{n}\,\mathrm{m\,s^{-1}} \propto \frac{Z}{n}`,
    description:
      'Electron orbital velocity scales linearly with nuclear pull $Z$ and decreases inversely as $1/n$ in outer shells ($v_1 \\approx c / 137$ in Hydrogen).',
    variables: [
      { symbol: String.raw`\alpha`, meaning: 'Fine-structure constant ($\\approx 1/137.036$)', unit: 'Dimensionless' },
      { symbol: 'c', meaning: 'Speed of light ($2.998 \\times 10^8\\text{ m s}^{-1}$)', unit: String.raw`\mathrm{m\,s^{-1}}` },
    ],
    validity: [
      'Nonrelativistic approximation holds well for light atoms ($v/c = Z/137 \\ll 1$), though breaks down near superheavy $Z > 80$ inner cores.',
    ],
    examApplication:
      'Quick velocity ratio problems: $v_1(\\text{H}) : v_2(\\text{He}^+) : v_3(\\text{Li}^{2+}) = 1 : 1 : 1$ because $Z/n$ is identical!',
    iiserTips:
      'Notice $v_1(\\text{H}) / c = \\alpha \\approx 1/137$: memorizing this avoids plugging $e^2, 4\\pi\\varepsilon_0, h$ separately!',
    commonTrap:
      'Thinking higher-$n$ outer orbits move faster; outer orbits are weakly bound and move SLOWER ($v_n \\propto 1/n$).',
    crossRefs: ['Module 4', 'Formula 15', 'Formula 17'],
    isHighYield: true,
  },
  {
    id: 'f-17',
    chapterId: 2,
    moduleId: 4,
    category: "Bohr's Model for Hydrogen Atom",
    title: 'Bohr Orbital Period ($T_n$), Revolution Frequency & Current',
    latex: String.raw`T_n = \frac{2\pi r_n}{v_n} \propto \frac{n^3}{Z^2}, \qquad f_n = \frac{1}{T_n} \propto \frac{Z^2}{n^3}, \qquad I_n = e f_n \propto \frac{Z^2}{n^3}`,
    description:
      'Combines $r_n \\propto n^2/Z$ and $v_n \\propto Z/n$ to yield Kepler-like third-law orbital periods ($T \\propto n^3 / Z^2$), revolution frequencies, and equivalent circular magnetic loop currents.',
    variables: [
      { symbol: 'T_n', meaning: 'Time for one circular revolution ($T_1 \\approx 1.52 \\times 10^{-16}\\text{ s}$ in H)', unit: 's' },
      { symbol: 'f_n', meaning: 'Orbital revolutions per second ($f_1 \\approx 6.58 \\times 10^{15}\\text{ Hz}$)', unit: String.raw`\mathrm{Hz}` },
      { symbol: 'I_n', meaning: 'Effective circulating atomic current ($\\approx 1.05\\text{ mA}$ in $n=1$ H)', unit: 'A' },
    ],
    validity: [
      'Circular Bohr orbit approximation; current-loop magnetic moment matches $n \\mu_B$.',
    ],
    examApplication:
      'Standard IISER proportionality benchmarks: finding $T_2(\\text{H}) / T_1(\\text{He}^+) = (2^3/1^2) / (1^3/2^2) = 8 / (1/4) = 32 : 1$!',
    iiserTips:
      'Remember the exponent triple: radius $\\propto n^2/Z$, speed $\\propto Z/n \\implies$ period $\\propto n^3/Z^2$ and centripetal acceleration $\\propto v^2/r \\propto Z^3/n^4$!',
    commonTrap:
      'Scaling orbital period as $n^2/Z^2$ by forgetting $v_n \\propto 1/n$ contributes another factor of $n$.',
    crossRefs: ['Module 4', 'Formula 15', 'Formula 16'],
    isHighYield: true,
  },
  {
    id: 'f-18',
    chapterId: 2,
    moduleId: 4,
    category: "Bohr's Model for Hydrogen Atom",
    title: 'Quantized Total Energy & Virial Kinetic/Potential Relations',
    latex: String.raw`E_n = -13.6\,\frac{Z^2}{n^2}\,\mathrm{eV} \approx -2.18 \times 10^{-18}\,\frac{Z^2}{n^2}\,\mathrm{J}, \qquad K_n = -E_n > 0, \qquad U_n = 2 E_n = -2 K_n < 0`,
    description:
      'Negative total mechanical energy reflects nuclear binding ($E_\\infty = 0$). By the inverse-square electrostatic Virial Theorem, kinetic energy equals $|E_n|$ while potential energy is twice $E_n$.',
    variables: [
      { symbol: 'E_n', meaning: 'Total quantized energy ($-13.6, -3.40, -1.51, -0.85, -0.544\\text{ eV}$ for H)', unit: String.raw`\mathrm{eV} / \mathrm{J}` },
      { symbol: 'K_n', meaning: 'Orbital kinetic energy ($\\frac{1}{2}m_e v_n^2$, strictly positive)', unit: 'eV' },
      { symbol: 'U_n', meaning: 'Coulomb potential energy ($-k_e Z e^2 / r_n$, strictly negative)', unit: 'eV' },
    ],
    validity: [
      'Holds strictly ONLY for single-electron hydrogenic species ($\\text{H}, \\text{He}^+, \\text{Li}^{2+}, \\text{Be}^{3+}$). Never apply directly to multi-electron neutral He ($2\\,e^-$) or Li!',
    ],
    examApplication:
      'Tracking directional changes upon upward excitation ($n \\uparrow$): $r \\uparrow$, $v \\downarrow$, $K \\downarrow$, potential $U$ INCREASES (becomes less negative!), total energy $E$ INCREASES.',
    iiserTips:
      'Ratio check: $K : U : E = +1 : -2 : -1$. If an exam tells you $U = -27.2\\text{ eV}$ in a hydrogenic orbit, then immediately $E = -13.6\\text{ eV}$ and $K = +13.6\\text{ eV}$!',
    commonTrap:
      'Claiming $E_1 = -13.6\\text{ eV} > E_2 = -3.4\\text{ eV}$, OR saying potential energy decreases during excitation (becoming less negative means $U$ INCREASES!).',
    crossRefs: ['Module 4', 'Formula 19'],
    isHighYield: true,
  },
  {
    id: 'f-19',
    chapterId: 2,
    moduleId: 4,
    category: "Bohr's Model for Hydrogen Atom",
    title: 'Ionization Energy, Binding Energy & Excitation Energy',
    latex: String.raw`\mathrm{IE}_n = E_{\infty} - E_n = +13.6\,\frac{Z^2}{n^2}\,\mathrm{eV}, \qquad E_{\text{exc}}(1 \to n) = 13.6\,Z^2\left(1 - \frac{1}{n^2}\right)\,\mathrm{eV}`,
    description:
      'Ionization energy removes an electron completely from level $n$ to infinity ($E_\\infty = 0$, always positive!). Excitation energy elevates a bound electron between finite stationary states.',
    variables: [
      { symbol: String.raw`\mathrm{IE}_n`, meaning: 'Removal / separation energy from orbit $n$ (always $> 0$)', unit: 'eV' },
      { symbol: String.raw`E_{\text{exc}}`, meaning: 'Bound-to-bound excitation step (1st excitation of H $= 10.2\\text{ eV}$)', unit: 'eV' },
    ],
    validity: [
      'Ionization potential ($V_{\\text{ion}}$ in Volts) equals $\\text{IE}/e$ numerically in eV ($13.6\\text{ V}$ for H ground state).',
    ],
    examApplication:
      'Ground-state IE ladder: $\\text{H} = 13.6\\text{ eV}$, $\\text{He}^+ = 54.4\\text{ eV}$, $\\text{Li}^{2+} = 122.4\\text{ eV}$, $\\text{Be}^{3+} = 217.6\\text{ eV}$. Second state separation energy $\\text{SE}_2(\\text{H}) = +3.40\\text{ eV}$.',
    iiserTips:
      'First excitation ($1\\to 2$) takes $10.2\\text{ eV}$ in H (three-quarters of full ionization $13.6\\text{ eV}$!), leaving only $3.4\\text{ eV}$ for $n=2 \\to \\infty$!',
    commonTrap:
      'Reporting Ionization Energy as negative ($-13.6\\text{ eV}$), or confusing first excitation energy ($10.2\\text{ eV}$) with second excitation potential ($12.09\\text{ eV}$).',
    crossRefs: ['Module 4', 'Formula 18', 'Formula 20'],
    isHighYield: true,
  },
  {
    id: 'f-20',
    chapterId: 2,
    moduleId: 4,
    category: "Bohr's Model for Hydrogen Atom",
    title: 'Macroscopic Ensemble vs. Single-Atom Spectral Line Counts',
    latex: String.raw`N_{\text{ensemble}}(n \to 1) = \frac{n(n - 1)}{2}, \qquad N_{\text{subset}}(n_2 \to n_1) = \frac{(n_2 - n_1)(n_2 - n_1 + 1)}{2}, \qquad N_{\text{single atom}} \le n - 1`,
    description:
      'A large statistical collection of excited H atoms relaxes along ALL downward combinations producing $n(n-1)/2$ lines, whereas ONE isolated cascading atom emits at most $n - 1$ photons.',
    variables: [
      { symbol: 'n', meaning: 'Initial excited principal quantum state (de-exciting to $1$)', unit: 'Integer' },
      { symbol: 'n_2, n_1', meaning: 'Upper and non-ground lower cascade limits', unit: 'Integers' },
    ],
    validity: [
      'Wait until $n$ relaxes down to $n_1 = 1$: for $n=4 \\to 1$, sample emits $6$ lines (3 Lyman, 2 Balmer, 1 Paschen), whereas 1 single atom emits at most $3$ photons ($4\\to 3\\to 2\\to 1$)!',
    ],
    examApplication:
      'IISER screening trap contrasting "a large sample of H atoms in $n=5$" ($10$ lines) against "a SINGLE H atom in $n=5$" ($\\le 4$ lines) OR "emitted specifically in the Balmer region"!',
    iiserTips:
      'For lines strictly between upper $n_2$ and specific series $n_1$: simply count upper states $n_2 - n_1$ if only direct jumps into $n_1$ count, OR $\\Delta n(\\Delta n + 1)/2$ if ALL cascades terminating at $n_1$ count!',
    commonTrap:
      'Using $\\frac{n(n-1)}{2} = 6$ when the question explicitly stipulates ONE single atom!',
    crossRefs: ['Module 4', 'Formula 12', 'Formula 13'],
    isHighYield: true,
  },
  {
    id: 'f-21',
    chapterId: 2,
    moduleId: 4,
    category: "Bohr's Model for Hydrogen Atom",
    title: 'Reduced Mass Correction ($\\mu$) & Isotope Spectral Shift',
    latex: String.raw`\mu = \frac{m_e M_{\text{nuc}}}{m_e + M_{\text{nuc}}}, \qquad R_{\text{ion}} = R_{\infty} \frac{\mu}{m_e}, \qquad r_n^{\text{corr}} = \frac{m_e}{\mu} r_n^{\infty}`,
    description:
      'Accounts for finite nuclear recoil around the center of mass by replacing $m_e$ with two-body reduced mass $\\mu < m_e$, explaining slight isotopic wavelength shifts between Hydrogen ($^1\\text{H}$) and Deuterium ($^2\\text{D}$).',
    variables: [
      { symbol: String.raw`\mu`, meaning: 'Electron–nucleus two-body reduced mass', unit: String.raw`\mathrm{kg}` },
      { symbol: String.raw`M_{\text{nuc}}`, meaning: 'Finite nuclear mass (e.g., $M_D \\approx 2 M_H$)', unit: String.raw`\mathrm{kg}` },
    ],
    validity: [
      'Explains why $R_H$ ($1.09678 \\times 10^7$) is slightly smaller than $R_\\infty$ ($1.09737 \\times 10^7$), and why positronium ($\\mu = m_e/2$) has half the binding energy ($-6.8\\text{ eV}$)!',
    ],
    examApplication:
      'Isotope spectral shift comparison ($\\lambda_{\\text{D}} < \\lambda_{\\text{H}}$ because $\\mu_{\\text{D}} > \\mu_{\\text{H}} \\implies R_{\\text{D}} > R_{\\text{H}}$) and positronium ($e^+ e^-$) ground state energy ($-6.8\\text{ eV}$).',
    iiserTips:
      'Since heavier nucleus moves less, $R_D > R_H \\implies$ larger transition energy $\\implies$ slightly SHORTER wavelength for Deuterium than Hydrogen!',
    commonTrap:
      'Assuming $R_{\\text{ion}}$ is strictly identical between $^{1}\\text{H}$, $^2\\text{D}$, and $^3\\text{T}$ — or setting positronium ground energy to $-13.6\\text{ eV}$ instead of $-6.8\\text{ eV}$.',
    crossRefs: ['Module 4', 'Formula 15', 'Formula 18'],
    isHighYield: false,
  },

  // =====================================================================
  // MODULE 05: TOWARDS QUANTUM MECHANICAL MODEL OF THE ATOM
  // =====================================================================
  {
    id: 'f-22',
    chapterId: 2,
    moduleId: 5,
    category: 'Towards Quantum Mechanical Model',
    title: 'de Broglie Matter Wavelength Relations',
    latex: String.raw`\lambda = \frac{h}{p} = \frac{h}{m v} = \frac{h}{\sqrt{2 m K}}`,
    description:
      'Associates a wave-like spatial periodicity $\\lambda$ inversely proportional to linear momentum $p = mv$ with every moving quantum particle (confirmed experimentally by Davisson–Germer electron diffraction).',
    variables: [
      { symbol: String.raw`\lambda`, meaning: 'de Broglie matter wavelength', unit: String.raw`\mathrm{m} / \text{\AA}` },
      { symbol: 'p', meaning: 'Particle momentum ($\\sqrt{2mK}$)', unit: String.raw`\mathrm{kg\cdot m\,s^{-1}}` },
      { symbol: 'K', meaning: 'Nonrelativistic kinetic energy ($\\frac{1}{2}mv^2$)', unit: String.raw`\mathrm{J} / \mathrm{eV}` },
    ],
    validity: [
      '$p = mv = \\sqrt{2mK}$ holds in nonrelativistic limit ($v \\ll c$). Never apply photon relation $E = hc/\\lambda$ to massive electrons or neutrons!',
    ],
    examApplication:
      'Comparing wavelengths of a proton, deuteron, $\\alpha$-particle, and electron at equal speed ($\\lambda \\propto 1/m$) vs equal kinetic energy ($\\lambda \\propto 1/\\sqrt{m}$).',
    iiserTips:
      'At equal Energy $E$, compare electron vs photon: $\\lambda_{\\text{photon}} = hc/E$ whereas $\\lambda_{e^-} = h/\\sqrt{2m_e E} \\implies \\lambda_{\\text{photon}} \\gg \\lambda_{e^-}$ in nonrelativistic regime!',
    commonTrap:
      'Using $\\lambda = hc / E$ for a massive electron instead of $\\lambda = h / \\sqrt{2mK}$.',
    crossRefs: ['Module 5', 'Formula 23', 'Formula 24'],
    isHighYield: true,
  },
  {
    id: 'f-23',
    chapterId: 2,
    moduleId: 5,
    category: 'Towards Quantum Mechanical Model',
    title: 'Voltage-Accelerated Particle & Thermal de Broglie Wavelength',
    latex: String.raw`\lambda = \frac{h}{\sqrt{2 m |q| V}}, \qquad \lambda_{e^-}(\text{\AA}) \approx \frac{12.27}{\sqrt{V\text{ (Volts)}}}, \qquad \lambda_{\text{thermal}} = \frac{h}{\sqrt{3 m k_B T}}`,
    description:
      'Fast electrostatic accelerating-voltage expressions ($K = |q|V$) plus thermal neutron/gas wavelength at absolute temperature $T$ ($K = \\frac{3}{2} k_B T$).',
    variables: [
      { symbol: 'V', meaning: 'Accelerating electrostatic potential difference', unit: 'V' },
      { symbol: '|q|', meaning: 'Particle charge magnitude ($1e$ for $p, e^-$; $2e$ for $\\alpha$)', unit: 'C' },
      { symbol: 'k_B', meaning: 'Boltzmann constant ($1.3806 \\times 10^{-23}\\text{ J K}^{-1}$)', unit: String.raw`\mathrm{J\,K^{-1}}` },
    ],
    validity: [
      'Particle must start from rest through uniform voltage $V$ with $eV \\ll m c^2$ (for electrons, $V \\lesssim 5\\text{ kV}$).',
    ],
    examApplication:
      'Instant numerical calculation: $100\\text{ V}$ electron gives $12.27 / \\sqrt{100} = 1.227\\text{ Å}$; $54\\text{ V}$ Davisson–Germer peak gives $1.67\\text{ Å}$.',
    iiserTips:
      'Comparing equal accelerating voltage $V$: $\\lambda_p / \\lambda_\\alpha = \\sqrt{\\frac{m_\\alpha q_\\alpha}{m_p q_p}} = \\sqrt{4 \\times 2} = 2\\sqrt{2} \\approx 2.83$!',
    commonTrap:
      'Forgetting charge multiplier $|q| = 2e$ for $\\alpha$-particles ($\\text{He}^{2+}$) when comparing accelerated wavelengths at equal voltage $V$.',
    crossRefs: ['Module 5', 'Formula 22'],
    isHighYield: true,
  },
  {
    id: 'f-24',
    chapterId: 2,
    moduleId: 5,
    category: 'Towards Quantum Mechanical Model',
    title: 'de Broglie Standing-Wave Origin of Bohr Quantization',
    latex: String.raw`2\pi r_n = n \lambda \implies 2\pi r_n = n\left(\frac{h}{m_e v_n}\right) \iff m_e v_n r_n = \frac{n h}{2\pi} = n \hbar`,
    description:
      'Explains why Bohr stationary orbits occur strictly at integer $n$: only integer circumferences close smoothly into non-destructive stationary de Broglie matter waves ($N_{\\text{waves in orbit } n} = n$).',
    variables: [
      { symbol: String.raw`2\pi r_n`, meaning: 'Circumference of $n$-th Bohr orbit', unit: 'm' },
      { symbol: 'n', meaning: 'Exact integer number of complete de Broglie standing wavelengths in orbit $n$', unit: 'Integer' },
    ],
    validity: [
      'Demonstrates internal consistency between Bohr angular momentum and de Broglie matter waves; non-integer waves destructively interfere.',
    ],
    examApplication:
      'Frequent conceptual question: "How many de Broglie waves are formed by a Bohr electron in the 4th orbit of H or 3rd orbit of $\\text{He}^+$?" Answer: strictly equal to $n$ ($4$ and $3$ respectively!).',
    iiserTips:
      'Shortcut in Bohr orbit: $\\lambda_n = \\frac{2\\pi r_n}{n} = 2\\pi a_0 \\frac{n}{Z} \\propto \\frac{n}{Z}$ directly!',
    commonTrap:
      'Computing $2\\pi r_n$ and forgetting to divide by $n$, or claiming number of waves depends on $Z$.',
    crossRefs: ['Module 5', 'Formula 14', 'Formula 15', 'Formula 22'],
    isHighYield: true,
  },
  {
    id: 'f-25',
    chapterId: 2,
    moduleId: 5,
    category: 'Towards Quantum Mechanical Model',
    title: 'Davisson–Germer Bragg Electron Diffraction',
    latex: String.raw`n_{\text{order}}\,\lambda = 2 d \sin\theta \qquad (n_{\text{order}} = 1, 2, \dots)`,
    description:
      'Crystal surface lattice spacing $d$ coherently diffracts incident electrons at Bragg angle $\\theta$, confirming quantitatively that de Broglie wavelength $\\lambda = h/p$ governs physical matter interference.',
    variables: [
      { symbol: 'd', meaning: 'Interplanar crystal lattice spacing (e.g., Ni $= 0.91\\text{ Å}$ effective)', unit: String.raw`\text{\AA} / \mathrm{nm}` },
      { symbol: String.raw`\theta`, meaning: 'Glancing Bragg angle relative to reflecting crystal planes', unit: 'deg' },
    ],
    validity: [
      'In Davisson–Germer’s Ni setup at $V = 54\\text{ V}$, detector angle $\\phi = 50^\\circ$ corresponds to glancing angle $\\theta = 90^\\circ - 50^\\circ/2 = 65^\\circ$, yielding $\\lambda = 2(0.91)\\sin 65^\\circ = 1.65\\text{ Å} \\approx 1.67\\text{ Å}$!',
    ],
    examApplication:
      'Connecting accelerating voltage $V$ with first-order crystal diffraction maxima.',
    iiserTips:
      'Notice Bragg angle $\\theta$ is measured from the CRYSTAL PLANE, whereas deflection angle $\\phi$ is between incident and reflected beams ($\\phi = 180^\\circ - 2\\theta$).',
    commonTrap:
      'Plugging detector scattering angle $50^\\circ$ directly as $\\theta$ in $2d\\sin\\theta$ instead of $65^\\circ$.',
    crossRefs: ['Module 5', 'Formula 23'],
    isHighYield: false,
  },
  {
    id: 'f-26',
    chapterId: 2,
    moduleId: 5,
    category: 'Towards Quantum Mechanical Model',
    title: "Heisenberg's Position–Momentum & Velocity Uncertainty",
    latex: String.raw`\Delta x \cdot \Delta p_x \ge \frac{h}{4\pi} = \frac{\hbar}{2}, \qquad \Delta x \cdot \Delta v_x \ge \frac{h}{4\pi m}, \qquad \Delta E \cdot \Delta t \ge \frac{\hbar}{2}`,
    description:
      'Intrinsic wave-mechanical impossibility of simultaneously specifying conjugate position $x$ and parallel momentum $p_x$ sharper than $\\hbar/2$. Rules out deterministic planetary electron paths completely.',
    variables: [
      { symbol: String.raw`\Delta x, \Delta p_x`, meaning: 'Standard-deviation uncertainties along IDENTICAL axis $x$', unit: 'm, kg·m/s' },
      { symbol: String.raw`\Delta v_x`, meaning: 'Velocity spread ($\\Delta p_x / m$ for constant nonrelativistic mass)', unit: String.raw`\mathrm{m\,s^{-1}}` },
    ],
    validity: [
      'Does NOT restrict perpendicular pairs (e.g., $x$ and $p_y$ commute simultaneously with zero uncertainty bound). Applies universally due to wave packet Fourier reciprocity.',
    ],
    examApplication:
      'Computing minimum $\\Delta v$ for an electron localized inside an atomic nucleus ($\\Delta x \\sim 10^{-15}\\text{ m} \\implies \\Delta v > c$, proving electrons cannot reside inside nuclei!) or special case $\\Delta x = \\Delta p \\implies \\Delta v = \\frac{1}{2m}\\sqrt{h/\\pi}$.',
    iiserTips:
      'Check constant carefully: Heisenberg uncertainty uses $\\frac{h}{4\\pi}$, which is HALF of $\\hbar = \\frac{h}{2\\pi}$!',
    commonTrap:
      'Writing $\\frac{h}{2\\pi}$ instead of $\\frac{h}{4\\pi}$ in numerical problems, OR dismissing Heisenberg uncertainty as a mere experimental microscope limitation.',
    crossRefs: ['Module 5', 'Formula 24', 'Formula 27'],
    isHighYield: true,
  },

  // =====================================================================
  // MODULE 06: QUANTUM MECHANICAL MODEL OF ATOM
  // =====================================================================
  {
    id: 'f-27',
    chapterId: 2,
    moduleId: 6,
    category: 'Quantum Mechanical Model of Atom',
    title: "Time-Independent Schrödinger Equation & Born Density",
    latex: String.raw`\hat{H}\psi = E\psi \iff -\frac{\hbar^2}{2m}\nabla^2\psi + V\psi = E\psi, \qquad P(d\tau) = |\psi(r,\theta,\phi)|^2\,d\tau, \qquad \int_{\text{all space}} |\psi|^2\,d\tau = 1`,
    description:
      'Stationary orbital wavefunctions $\\psi$ are quantized energy eigenfunctions of the Hamiltonian operator $\\hat{H}$. By Max Born’s statistical interpretation, probability density per unit volume equals $|\\psi|^2 \\ge 0$.',
    variables: [
      { symbol: String.raw`\psi`, meaning: 'Spatial wave amplitude (mathematical phase $+ / -$, no physical meaning alone)', unit: String.raw`\mathrm{m^{-3/2}}` },
      { symbol: String.raw`|\psi|^2`, meaning: 'Probability density per unit infinitesimal 3D volume $d\\tau$', unit: String.raw`\mathrm{m^{-3}}` },
    ],
    validity: [
      'A well-behaved bound orbital $\\psi$ must be single-valued, continuous, finite everywhere, and square-integrable (normalizable to $1$).',
    ],
    examApplication:
      'Conceptual testing of what $\\psi$ vs $|\\psi|^2$ represent and why negative phase lobes do NOT carry negative electric charge or negative probability.',
    iiserTips:
      'Remember: orbital phase signs ($+$ vs $-$) encode wave oscillation symmetry needed for bonding overlap, NOT electrostatic charge!',
    commonTrap:
      'Thinking a $(-)$ lobe of a $2p$ dumbbell means negative probability or negative electron charge while the $(+)$ lobe is positive.',
    crossRefs: ['Module 6', 'Formula 28', 'Formula 32'],
    isHighYield: true,
  },
  {
    id: 'f-28',
    chapterId: 2,
    moduleId: 6,
    category: 'Quantum Mechanical Model of Atom',
    title: 'Probability Density $|\\psi|^2$ vs. Radial Probability $P(r) = 4\\pi r^2 R_{nl}^2$',
    latex: String.raw`P_{\text{radial}}(r)\,dr = 4\pi r^2 |R_{nl}(r)|^2\,dr, \qquad \psi_{1s}(r) \propto e^{-r/a_0} \implies r_{\text{most probable}}(1s) = a_0`,
    description:
      'Probability density $|\\psi_{1s}(r)|^2$ for the $1s$ orbital is MAXIMUM right at the nucleus ($r = 0$), whereas total radial spherical-shell probability $P(r) = 4\\pi r^2 R^2$ is strictly ZERO at $r = 0$ and peaks at $r = a_0$!',
    variables: [
      { symbol: String.raw`R_{nl}(r)`, meaning: 'Radial wavefunction factor ($\\psi = R_{nl}(r) Y_{lm_l}(\\theta, \\phi)$)', unit: String.raw`\mathrm{m^{-3/2}}` },
      { symbol: String.raw`4\pi r^2 dr`, meaning: 'Surface area of spherical shell at radius $r$', unit: String.raw`\mathrm{m^3}` },
    ],
    validity: [
      'Wait: differentiating $r^2 e^{-2r/a_0}$ gives $2r - \\frac{2r^2}{a_0} = 0 \\implies r = a_0$ identically matches the classical first Bohr radius as the most probable shell distance!',
    ],
    examApplication:
      'Recognizing radial probability vs density curve plots: counting radial nodes from zeroes of $P(r)$ for $r > 0$ ($1s$: $0$ peaks at $a_0$; $2s$: $1$ radial node, $2$ peaks; $3s$: $2$ radial nodes, $3$ peaks)!',
    iiserTips:
      'Quick Rule for Number of Radial Peaks in $P(r)$: Number of maxima $= n - l$; Number of interior radial zeroes ($r > 0$) $= n - l - 1$!',
    commonTrap:
      'Confusing $|\\psi_{1s}|^2$ (peaking at $r = 0$) with $4\\pi r^2 |\\psi_{1s}|^2$ (vanishing at $r = 0$ and peaking at $r = a_0$).',
    crossRefs: ['Module 6', 'Formula 27', 'Formula 32'],
    isHighYield: true,
  },
  {
    id: 'f-29',
    chapterId: 2,
    moduleId: 6,
    category: 'Quantum Mechanical Model of Atom',
    title: 'Principal Shell ($n$), Orbital Count & Electron Capacities',
    latex: String.raw`\text{Subshells in shell } n = n, \qquad N_{\text{orbitals}}(n) = n^2, \qquad N_{e^-,\max}(n) = 2 n^2 \quad (n = 1, 2, 3, \dots)`,
    description:
      'Principal quantum number $n$ fixes both main shell size/energy and exact mathematical capacities: $n$ distinct subshells ($s, p, d, \\dots$), $n^2$ total degenerate orbitals, and $2n^2$ maximum Pauli electrons.',
    variables: [
      { symbol: 'n', meaning: 'Principal quantum number (K=1, L=2, M=3, N=4 shells)', unit: 'Positive integer' },
      { symbol: String.raw`n^2`, meaning: 'Sum $\\sum_{l=0}^{n-1}(2l+1) = n^2$ spatial orbitals', unit: 'Integer count' },
    ],
    validity: [
      'Exact for all principal shells: $n=1 \\to 2e^-$, $n=2 \\to 8e^-$, $n=3 \\to 18e^-$, $n=4 \\to 32e^-$.',
    ],
    examApplication:
      'Calculating shell orbital/electron capacities directly ($N$ shell $n=4$ holds $16$ orbitals and $32$ electrons) or filtering electrons by given quantum subsets.',
    iiserTips:
      'Half of all electrons in any full shell $n$ have $m_s = +1/2$ ($n^2$ electrons) and half have $m_s = -1/2$ ($n^2$ electrons)!',
    commonTrap:
      'Reporting $2n^2$ when asked for number of ORBITALS (orbitals $= n^2$, electrons $= 2n^2$).',
    crossRefs: ['Module 6', 'Formula 30', 'Formula 31'],
    isHighYield: true,
  },
  {
    id: 'f-30',
    chapterId: 2,
    moduleId: 6,
    category: 'Quantum Mechanical Model of Atom',
    title: 'Azimuthal Quantum Number ($l$), Orbital Angular Momentum & Subshell Size',
    latex: String.raw`l \in \{0, 1, \dots, n - 1\}, \qquad L_{\text{orbital}} = \sqrt{l(l + 1)}\,\hbar, \qquad N_{\text{orb}}(\text{subshell}) = 2l + 1, \qquad N_{e^-,\max} = 2(2l + 1)`,
    description:
      'Azimuthal quantum number $l$ dictates 3D orbital shape ($s, p, d, f$), exact orbital angular momentum magnitude $L$, and number of $(2l+1)$ orbitals inside the subshell.',
    variables: [
      { symbol: 'l', meaning: 'Orbital angular momentum number ($0=s, 1=p, 2=d, 3=f$)', unit: 'Integer ($0 \\le l < n$)' },
      { symbol: String.raw`L_{\text{orbital}}`, meaning: 'True quantum orbital angular momentum ($0$ for all $s$-electrons!)', unit: String.raw`\hbar` },
    ],
    validity: [
      'Strict ceiling $l \\le n - 1$ completely FORBIDS $1p, 2d, 3f$ subshells!',
    ],
    examApplication:
      'Screening invalid orbital designations ($2d$, $3f$) and calculating orbital angular momentum of $s$ ($0$), $p$ ($\\sqrt{2}\\hbar$), $d$ ($\\sqrt{6}\\hbar$), $f$ ($\\sqrt{12}\\hbar$).',
    iiserTips:
      'Notice every $s$-orbital ($1s, 2s, 3s, 4s$) has ZERO orbital angular momentum ($l = 0 \\implies L = 0$)!',
    commonTrap:
      'Using Bohr $L = n\\hbar$ instead of $\\sqrt{l(l+1)}\\hbar$, OR saying a $d$-subshell contains $10$ orbitals ($d$ has $5$ orbitals holding max $10$ electrons!).',
    crossRefs: ['Module 6', 'Formula 14', 'Formula 29', 'Formula 31'],
    isHighYield: true,
  },
  {
    id: 'f-31',
    chapterId: 2,
    moduleId: 6,
    category: 'Quantum Mechanical Model of Atom',
    title: 'Magnetic ($m_l$) & Spin ($m_s$) Projections',
    latex: String.raw`m_l \in \{-l, \dots, 0, \dots, +l\}, \qquad L_z = m_l\,\hbar, \qquad m_s = \pm\frac{1}{2}, \qquad S = \sqrt{s(s+1)}\,\hbar = \frac{\sqrt{3}}{2}\hbar`,
    description:
      'Magnetic quantum number $m_l$ quantizes orbital 3D spatial orientation ($2l+1$ values); intrinsic spin quantum number $m_s = \\pm 1/2$ provides two non-classical spin projections per spatial orbital.',
    variables: [
      { symbol: 'm_l', meaning: 'Magnetic orbital orientation index ($|m_l| \\le l$)', unit: 'Integer' },
      { symbol: 'm_s', meaning: 'Electron spin projection quantum number', unit: String.raw`\pm 1/2` },
    ],
    validity: [
      'Note: $m_l = 0$ is assigned canonically to $p_z$ and $d_{z^2}$, whereas $p_x, p_y$ ($d_{xz}, d_{yz}$, etc.) are real linear combinations of $m_l = \\pm 1$ ($\\pm 2$).',
    ],
    examApplication:
      'Determining valid quantum number tuples $(n, l, m_l, m_s)$ and total spin angular momentum $S_{\\text{tot}} = \\sqrt{S(S+1)}\\hbar$ ($S = u/2$).',
    iiserTips:
      'Remember $|m_l| \\le l$: $m_l = -2$ is impossible in any $p$ subshell ($l=1$)!',
    commonTrap:
      'Interpreting $m_s = \\pm 1/2$ as a microscopic solid ball spinning clockwise vs counterclockwise.',
    crossRefs: ['Module 6', 'Formula 30', 'Formula 34'],
    isHighYield: true,
  },
  {
    id: 'f-32',
    chapterId: 2,
    moduleId: 6,
    category: 'Quantum Mechanical Model of Atom',
    title: 'Orbital Node Counting Laws (Radial, Angular & Nodal Cones)',
    latex: String.raw`\text{Radial Nodes} = n - l - 1, \qquad \text{Angular Nodes} = l, \qquad \text{Total Nodes} = n - 1`,
    description:
      'Surface loci where $\\psi = 0$ split cleanly into concentric spherical shells (radial nodes $= n - l - 1$) and planar/conical surfaces passing through the nucleus (angular nodes $= l$), summing independently of $l$ to $n - 1$.',
    variables: [
      { symbol: String.raw`\text{Radial}`, meaning: 'Spherical zero shells ($R_{nl}(r) = 0$ for finite $r > 0$)', unit: 'Count ($n-l-1$)' },
      { symbol: String.raw`\text{Angular}`, meaning: 'Planar nodal sheets ($p, d_{xy}, d_{x^2-y^2}$) or double nodal CONES ($3d_{z^2}$)', unit: 'Count ($l$)' },
    ],
    validity: [
      '$3d_{z^2}$ has $l = 2$, so it STILL possesses $2$ angular nodes ($3\\cos^2\\theta - 1 = 0$ conical surfaces at $\\theta \\approx 54.7^\\circ$), zero nodal planes, and $0$ radial nodes!',
    ],
    examApplication:
      'Highest-frequency Quantum Model MCQ in IISER IAT: asking radial, angular, and total nodes for $3s, 3p, 3d, 4p, 4f$ or specifically testing $3d_{z^2}$ angular nodes ($2$ cones!).',
    iiserTips:
      'Verify sum every time: $(n - l - 1) + l = n - 1$. For $4f$: radial $= 4 - 3 - 1 = 0$, angular $= 3$, total $= 3$.',
    commonTrap:
      'Counting radial nodes as $n - l$ (forgetting $-1$), OR claiming $3d_{z^2}$ has zero angular nodes because it lacks flat nodal planes.',
    crossRefs: ['Module 6', 'Formula 28', 'Formula 30'],
    isHighYield: true,
  },
  {
    id: 'f-33',
    chapterId: 2,
    moduleId: 6,
    category: 'Quantum Mechanical Model of Atom',
    title: "Effective Nuclear Charge, Penetration & $(n+l)$ Madelung Rule",
    latex: String.raw`Z_{\text{eff}} = Z - S, \qquad \text{Multi-electron same } n: \; E_{ns} < E_{np} < E_{nd} < E_{nf}, \qquad \text{Hydrogen } (1e^-): \; E_{ns} = E_{np} = E_{nd}`,
    description:
      'In single-electron H atoms, orbital energy depends strictly on $n$ alone ($2s = 2p$; $3s = 3p = 3d$). In multi-electron atoms, electron–electron screening reduces nuclear pull to $Z_{\\text{eff}}$; tighter radial penetration orders subshell energies by ascending $(n+l)$ (if tied, lower $n$ fills first).',
    variables: [
      { symbol: String.raw`Z_{\text{eff}}`, meaning: 'Net screened nuclear charge felt by valence electron', unit: 'Elementary charges' },
      { symbol: 'S', meaning: 'Shielding / screening constant from inner & same-shell electrons', unit: 'Dimensionless' },
    ],
    validity: [
      'Within neutral filling: $4s$ ($n+l = 4+0 = 4$) fills before $3d$ ($3+2 = 5$), and $4d$ ($4+2=6$) fills before $5p$ ($5+1=6$, tied with $4d$, lower $n=4$ wins!).',
    ],
    examApplication:
      'Comparing $2s$ vs $2p$ energy in Hydrogen ($=$) vs Lithium ($2s < 2p$), and sorting subshell filling order $(n+l)$.',
    iiserTips:
      'CRITICAL H-Atom Trap: Inside Hydrogen ($1\\,e^-$), $3s, 3p,$ and $3d$ are strictly DEGENERATE ($E = -13.6/9\\text{ eV}$)! Never apply multi-electron $ns < np < nd$ splitting to Hydrogen!',
    commonTrap:
      'Ordering Hydrogen subshells as $E(2s) < E(2p)$ or forgetting that once $3d$ fills in real transition elements, $3d$ drops BELOW $4s$ in energy!',
    crossRefs: ['Module 6', 'Formula 28', 'Formula 34'],
    isHighYield: true,
  },
  {
    id: 'f-34',
    chapterId: 2,
    moduleId: 6,
    category: 'Quantum Mechanical Model of Atom',
    title: "Pauli Exclusion, Hund's Rule, Cr/Cu Exceptions & 4s Ionization",
    latex: String.raw`\text{Cr }(Z=24): \; [\text{Ar}]\,3d^5\,4s^1, \qquad \text{Cu }(Z=29): \; [\text{Ar}]\,3d^{10}\,4s^1, \qquad \text{Fe}^{2+}: \; [\text{Ar}]\,3d^6 \text{ (remove } 4s \text{ first!)}`,
    description:
      'Pauli forbids identical $(n, l, m_l, m_s)$ tuples (max $2$ opposite-spin $e^-$ per orbital); Hund fills degenerate orbitals singly with parallel spins before pairing. Symmetrical exchange stabilization shifts Cr/Cu, while transition cations ALWAYS lose outer $ns$ electrons before $(n-1)d$.',
    variables: [
      { symbol: 'u', meaning: 'Number of unpaired parallel-spin electrons in true ground state', unit: 'Integer ($0 \\le u \\le 7$)' },
    ],
    validity: [
      'Transition-ion rule holds universally across $3d, 4d, 5d$ series ($\\text{Ti}^{2+} = 3d^2, \\text{Mn}^{2+} = 3d^5, \\text{Cu}^+ = 3d^{10}$).',
    ],
    examApplication:
      'Writing configurations and counting unpaired electrons across $\\text{Cr}$ ($u=6$), $\\text{Mn}^{2+}$ ($u=5$), $\\text{Fe}^{2+}$ ($u=4$), $\\text{Fe}^{3+}$ ($u=5$), and $\\text{Cu}^+$ ($u=0$).',
    iiserTips:
      'Always construct the NEUTRAL atom configuration first ($\\text{Fe} = [\\text{Ar}]3d^6 4s^2$), THEN pluck out electrons from the highest shell $n$ ($4s$ before $3d$)!',
    commonTrap:
      'Writing $\\text{Cr} = 3d^4 4s^2$ or ionizing $3d$ before $4s$ to get $\\text{Fe}^{2+} = [\\text{Ar}]3d^4 4s^2$.',
    crossRefs: ['Module 6', 'Formula 33', 'Formula 35'],
    isHighYield: true,
  },
  {
    id: 'f-35',
    chapterId: 2,
    moduleId: 6,
    category: 'Quantum Mechanical Model of Atom',
    title: 'Spin-Only Magnetic Moment ($\\mu$) in Bohr Magnetons',
    latex: String.raw`\mu_{\text{spin-only}} = \sqrt{u(u + 2)}\,\mathrm{BM} \qquad \left(1\,\mathrm{BM} = \frac{e\hbar}{2 m_e} \approx 9.274 \times 10^{-24}\,\mathrm{J\,T^{-1}}\right)`,
    description:
      'Quantifies paramagnetic dipole strength purely from the integer number $u$ of unpaired parallel-spin electrons ($u = 0 \\implies$ diamagnetic; $u \\ge 1 \\implies$ paramagnetic).',
    variables: [
      { symbol: 'u', meaning: 'Total number of unpaired electrons', unit: 'Integer' },
      { symbol: String.raw`\mathrm{BM}`, meaning: 'Bohr Magneton unit of atomic magnetic moment', unit: String.raw`\mathrm{J\,T^{-1}}` },
    ],
    validity: [
      'Works remarkably accurately across first-row ($3d$) aqueous/solid ions where orbital angular momentum is largely quenched.',
    ],
    examApplication:
      'Fast identification via integer prefix trick: $u = 1 \\to 1.73\\text{ BM}$, $u = 2 \\to 2.83\\text{ BM}$, $u = 3 \\to 3.87\\text{ BM}$, $u = 4 \\to 4.90\\text{ BM}$, $u = 5 \\to 5.92\\text{ BM}$!',
    iiserTips:
      'Integer Shortcut: Because $\\sqrt{u(u+2)}$ always sits just slightly below $u + 1$, the integer digit before the decimal point directly equals $u$ ($1.73 \\to 1, \\; 2.83 \\to 2, \\; 3.87 \\to 3, \\; 4.90 \\to 4, \\; 5.92 \\to 5$)!',
    commonTrap:
      'Counting $u = 4$ for neutral $\\text{Cr}$ instead of $u = 6$ ($\\sqrt{48} \\approx 6.93\\text{ BM}$), or calling $\\text{Cu}^+$ ($d^{10}, u=0$) paramagnetic.',
    crossRefs: ['Module 6', 'Formula 31', 'Formula 34'],
    isHighYield: true,
  },
];

export const MASTER_REFERENCE_TABLES: MasterReferenceTable[] = [
  {
    id: 't01',
    title: 'T01: Subatomic Particles & Fundamental Physical Constants',
    subtitle: 'Exact charges, masses (kg and u), mass ratios, and defining constants used across atomic structure',
    headers: ['Particle / Constant', 'Symbol', 'Charge / Defining Formula', 'SI / Dalton Mass or Value', 'Key Exam Benchmark'],
    rows: [
      ['Electron', 'e^-', '-1.6022 \\times 10^{-19}\\,\\mathrm{C} \\; (-1)', '9.1094 \\times 10^{-31}\\,\\mathrm{kg} \\; (0.000549\\,\\mathrm{u})', 'e/m_e = 1.7588 \\times 10^{11}\\,\\mathrm{C\\,kg^{-1}}'],
      ['Proton', 'p^+', '+1.6022 \\times 10^{-19}\\,\\mathrm{C} \\; (+1)', '1.6726 \\times 10^{-27}\\,\\mathrm{kg} \\; (1.00728\\,\\mathrm{u})', 'm_p / m_e \\approx 1836'],
      ['Neutron', 'n^0', '0 \\text{ (Neutral)}', '1.6749 \\times 10^{-27}\\,\\mathrm{kg} \\; (1.00867\\,\\mathrm{u})', 'm_n \\gtrsim m_p \\text{ (heaviest nucleon)}'],
      ['Planck Constant', 'h / \\hbar', '\\hbar = h / 2\\pi', '6.626 \\times 10^{-34}\\,\\mathrm{J\\cdot s} \\; (1.055 \\times 10^{-34})', 'hc \\approx 1240\\,\\mathrm{eV\\cdot nm}'],
      ['Rydberg Constant', 'R_H', 'E_1 / (hc) = 13.6\\,\\mathrm{eV}/(hc)', '1.0968 \\times 10^7\\,\\mathrm{m^{-1}}', '1/R_H \\approx 91.16\\,\\mathrm{nm} \\approx 912\\text{ \\AA}'],
      ['Bohr Radius', 'a_0', '4\\pi\\varepsilon_0 \\hbar^2 / (m_e e^2)', '5.2918 \\times 10^{-11}\\,\\mathrm{m} \\; (0.529\\text{ \\AA})', 'r_n = 0.529\\,n^2/Z\\text{ \\AA}'],
      ['Wien / Boltzmann', 'b / k_B', '\\lambda_{\\max} T = b', 'b = 2.898\\times 10^{-3}\\,\\mathrm{m\\cdot K}; \\; k_B = 1.381\\times 10^{-23}\\,\\mathrm{J\\,K^{-1}}', 'k_e e^2 \\approx 1.44\\,\\mathrm{MeV\\cdot fm}'],
    ],
    keyTakeaway:
      'Memorize $m_n \\gtrsim m_p \\approx 1836\\,m_e$, $hc \\approx 1240\\text{ eV}\\cdot\\text{nm}$, $a_0 \\approx 0.529\\text{ Å}$, and $R_H^{-1} \\approx 91.2\\text{ nm}$ to clear 90% of Ch 2 numericals fast.',
  },
  {
    id: 't02',
    title: 'T02: Hydrogenic Bohr Scaling Laws & Energy Ladder (n = 1 to 6)',
    subtitle: 'Exact $n$ and $Z$ power dependencies alongside numerical hydrogen energy rungs ($Z=1$)',
    headers: ['State $n$ / Quantity', 'Radius ($r_n \\propto n^2/Z$)', 'Speed ($v_n \\propto Z/n$)', 'Total Energy ($E_n = -13.6/n^2$)', 'Kinetic $K_n$ & Potential $U_n$', 'Ionization $\\text{IE}_n$'],
    rows: [
      ['n = 1 (K, Ground)', '0.529\\text{ \\AA}', '2.19 \\times 10^6\\,\\mathrm{m/s}', '-13.60\\,\\mathrm{eV}', 'K=+13.60,\\; U=-27.20\\,\\mathrm{eV}', '+13.60\\,\\mathrm{eV}'],
      ['n = 2 (L, 1st Exc)', '2.116\\text{ \\AA}', '1.09 \\times 10^6\\,\\mathrm{m/s}', '-3.40\\,\\mathrm{eV}', 'K=+3.40,\\; U=-6.80\\,\\mathrm{eV}', '+3.40\\,\\mathrm{eV}'],
      ['n = 3 (M)', '4.761\\text{ \\AA}', '7.29 \\times 10^5\\,\\mathrm{m/s}', '-1.51\\,\\mathrm{eV}', 'K=+1.51,\\; U=-3.02\\,\\mathrm{eV}', '+1.51\\,\\mathrm{eV}'],
      ['n = 4 (N)', '8.464\\text{ \\AA}', '5.47 \\times 10^5\\,\\mathrm{m/s}', '-0.85\\,\\mathrm{eV}', 'K=+0.85,\\; U=-1.70\\,\\mathrm{eV}', '+0.85\\,\\mathrm{eV}'],
      ['n = 5 / 6', '13.2 / 19.0\\text{ \\AA}', '4.38 / 3.65 \\times 10^5', '-0.544 / -0.378\\,\\mathrm{eV}', 'K = -E_n, \\; U = 2 E_n', '+0.544 / +0.378\\,\\mathrm{eV}'],
      ['General Ion Scale ($Z$)', '0.529\\,n^2/Z', '2.188\\times 10^6\\,Z/n', '-13.6\\,Z^2/n^2\\,\\mathrm{eV}', 'T \\propto n^3/Z^2,\\; f \\propto Z^2/n^3', '+13.6\\,Z^2/n^2\\,\\mathrm{eV}'],
    ],
    keyTakeaway:
      'Energy spacing drops rapidly as $n$ increases: $1\\to 2$ absorbs $10.2\\text{ eV}$, whereas $n=2\\to\\infty$ needs only $3.40\\text{ eV}$. Virial ratio is always $K : U : E = +1 : -2 : -1$.',
  },
  {
    id: 't03',
    title: 'T03: Hydrogen Emission Spectral Series Complete Catalog',
    subtitle: 'All six named atomic hydrogen series, lower terminal states, electromagnetic bands, and boundary wavelengths',
    headers: ['Series Name', 'Lower $n_1$', 'Upper $n_2$', 'EM Spectral Band', 'First Line ($\\lambda_{\\max}$)', 'Series Limit ($\\lambda_{\\min}$)'],
    rows: [
      ['Lyman', '1', '2, 3, 4, ...', 'Ultraviolet (UV)', '121.6\\,\\mathrm{nm} \\; (2\\to 1)', '91.2\\,\\mathrm{nm} \\; (\\infty\\to 1)'],
      ['Balmer', '2', '3, 4, 5, ...', 'Visible (First 4) / Near-UV', '656.3\\,\\mathrm{nm} \\; (3\\to 2,\\text{ H}\\alpha)', '364.6\\,\\mathrm{nm} \\; (\\infty\\to 2)'],
      ['Paschen', '3', '4, 5, 6, ...', 'Near Infrared (IR)', '1875\\,\\mathrm{nm} \\; (4\\to 3)', '820.4\\,\\mathrm{nm} \\; (\\infty\\to 3)'],
      ['Brackett', '4', '5, 6, 7, ...', 'Mid Infrared (IR)', '4051\\,\\mathrm{nm} \\; (5\\to 4)', '1458\\,\\mathrm{nm} \\; (\\infty\\to 4)'],
      ['Pfund', '5', '6, 7, 8, ...', 'Far Infrared (IR)', '7458\\,\\mathrm{nm} \\; (6\\to 5)', '2279\\,\\mathrm{nm} \\; (\\infty\\to 5)'],
      ['Humphreys', '6', '7, 8, 9, ...', 'Far Infrared (IR)', '12370\\,\\mathrm{nm} \\; (7\\to 6)', '3281\\,\\mathrm{nm} \\; (\\infty\\to 6)'],
    ],
    keyTakeaway:
      'Series limit wavelengths scale cleanly as $n_1^2$: Lyman : Balmer : Paschen $= 1 : 4 : 9$. Within any series, $\\lambda_{\\max}$ corresponds to the smallest step ($n_1 + 1 \\to n_1$).',
  },
  {
    id: 't04',
    title: 'T04: Historical Evolution of Atomic Models Matrix',
    subtitle: 'Comparing Thomson, Rutherford, Bohr, and Schrödinger Quantum Mechanical pictures',
    headers: ['Model (Year)', 'Charge & Mass View', 'Electron Motion Picture', 'Core Triumph', 'Fatal Limitation'],
    rows: [
      ['Dalton (1808)', 'Indivisible solid spheres', 'None (pre-subatomic)', 'Explains combination laws', 'Ignored isotopes, ions, & subatomic particles'],
      ['Thomson (1904)', 'Positive diffuse sphere', 'Static/embedded electrons', 'Global atom neutrality', 'Refuted by Rutherford $>90^\\circ$ rebounds'],
      ['Rutherford (1911)', 'Tiny $+Ze$ dense nucleus', 'Classical circular paths', 'Explains empty space & core', 'Predicts Larmor spiral collapse + continuous spectra'],
      ['Bohr (1913)', 'Stationary $+Ze$ nucleus', 'Quantized $mvr = n\\hbar$ rings', 'Exact H spectra & $r_n, E_n$', 'Fails for multi-$e^-$ atoms, Zeeman/Stark, & Heisenberg'],
      ['Quantum Mech (1926)', 'Nucleus + screening $Z_{\\text{eff}}$', '3D wave orbitals $|\\psi|^2$', 'All chemistry, shapes & bonds', 'Requires approximation methods for multi-$e^-$'],
    ],
    keyTakeaway:
      'Science progressed from indivisible spheres $\\to$ diffuse positive charge $\\to$ nuclear point core $\\to$ quantized orbits $\\to$ probabilistic 3D standing waves $\\psi$.',
  },
  {
    id: 't05',
    title: 'T05: Four Quantum Numbers & Subshell Capacities',
    subtitle: 'Complete rules governing $(n, l, m_l, m_s)$, spatial angular momenta, and electron capacities',
    headers: ['Azimuthal $l$ / Sym', 'Allowed Shells $n$', 'Magnetic $m_l$', 'Orbitals $(2l+1)$', 'Max $e^-$ $2(2l+1)$', 'Orbital $L = \\sqrt{l(l+1)}\\hbar$'],
    rows: [
      ['l = 0 \\; (s)', 'n \\ge 1 \\; (1s, 2s, \\dots)', '0', '1', '2', '0 \\; (\\text{Zero strictly!})'],
      ['l = 1 \\; (p)', 'n \\ge 2 \\; (2p, 3p, \\dots)', '-1, 0, +1', '3', '6', '\\sqrt{2}\\,\\hbar \\approx 1.414\\,\\hbar'],
      ['l = 2 \\; (d)', 'n \\ge 3 \\; (3d, 4d, \\dots)', '-2, -1, 0, +1, +2', '5', '10', '\\sqrt{6}\\,\\hbar \\approx 2.449\\,\\hbar'],
      ['l = 3 \\; (f)', 'n \\ge 4 \\; (4f, 5f, \\dots)', '-3 \\text{ to } +3', '7', '14', '\\sqrt{12}\\,\\hbar = 2\\sqrt{3}\\,\\hbar'],
    ],
    keyTakeaway:
      'Restriction $0 \\le l \\le n - 1$ forbids $1p, 2d, 3f$ forever. A subshell has $(2l+1)$ orbitals holding at most $2(2l+1)$ opposite-spin electrons.',
  },
  {
    id: 't06',
    title: 'T06: Complete Hydrogenic Orbital Node Matrix (1s through 4f)',
    subtitle: 'Radial nodes ($n - l - 1$), angular nodes ($l$), total nodes ($n - 1$), and $d_{z^2}$ nodal cones',
    headers: ['Orbital', '$n$', '$l$', 'Radial Nodes ($n-l-1$)', 'Angular Nodes ($l$)', 'Total Nodes ($n-1$)', 'Geometric Note'],
    rows: [
      ['1s', '1', '0', '0', '0', '0', 'Spherically symmetric; $P(r)$ peaks at $a_0$'],
      ['2s', '2', '0', '1', '0', '1', 'One concentric spherical zero shell'],
      ['2p', '2', '1', '0', '1', '1', 'One planar nodal sheet ($xy, yz,$ or $zx$)'],
      ['3s', '3', '0', '2', '0', '2', 'Two spherical radial nodes; 3 radial $P(r)$ maxima'],
      ['3p', '3', '1', '1', '1', '2', 'One radial sphere + one angular plane'],
      ['3d_{xy,yz,xz,x^2-y^2}', '3', '2', '0', '2', '2', 'Two orthogonal planar nodal sheets'],
      ['3d_{z^2}', '3', '2', '0', '2 \\text{ (Cones!)}', '2', 'Two double nodal CONES ($3\\cos^2\\theta - 1 = 0$), 0 planes'],
      ['4p', '4', '1', '2', '1', '3', 'Two radial spheres + 1 planar node'],
      ['4d', '4', '2', '1', '2', '3', 'One radial sphere + 2 angular surfaces'],
      ['4f', '4', '3', '0', '3', '3', 'Zero radial nodes; 3 angular nodal surfaces'],
    ],
    keyTakeaway:
      'Total nodes depend ONLY on $n$ ($= n - 1$), split between $n - l - 1$ radial spheres and $l$ angular planes/cones.',
  },
  {
    id: 't07',
    title: 'T07: Ground-State Exceptions (Cr, Cu), 3d Cations & Spin Moments',
    subtitle: 'Observed configurations, outer-4s first ionization rule, unpaired electron counts $u$, and magnetic moments',
    headers: ['Species ($Z / e^-$)', 'Ground Configuration', 'Key Rule Applied', 'Unpaired $u$', 'Spin Moment $\\mu = \\sqrt{u(u+2)}$'],
    rows: [
      ['\\text{Cr } (24)', '[\\text{Ar}]\\,3d^5\\,4s^1', 'Half-filled $d^5$ exchange stabilization', '6', '\\sqrt{48} \\approx 6.93\\,\\mathrm{BM}'],
      ['\\text{Cu } (29)', '[\\text{Ar}]\\,3d^{10}\\,4s^1', 'Full-filled $d^{10}$ exchange stabilization', '1', '\\sqrt{3} \\approx 1.73\\,\\mathrm{BM}'],
      ['\\text{Fe } (26)', '[\\text{Ar}]\\,3d^6\\,4s^2', 'Standard Madelung $(n+l)$ fill', '4', '\\sqrt{24} \\approx 4.90\\,\\mathrm{BM}'],
      ['\\text{Fe}^{2+} (24)', '[\\text{Ar}]\\,3d^6', 'Removes outer $4s^2$ electrons FIRST', '4', '\\sqrt{24} \\approx 4.90\\,\\mathrm{BM}'],
      ['\\text{Fe}^{3+} / \\text{Mn}^{2+} (23)', '[\\text{Ar}]\\,3d^5', 'Half-filled $d^5$ cation max spin', '5', '\\sqrt{35} \\approx 5.92\\,\\mathrm{BM}'],
      ['\\text{Cu}^+ / \\text{Zn}^{2+} (28)', '[\\text{Ar}]\\,3d^{10}', 'Closed $d^{10}$ shell (diamagnetic)', '0', '0.00\\,\\mathrm{BM}'],
      ['\\text{Cu}^{2+} (27)', '[\\text{Ar}]\\,3d^9', 'Removes $4s^1$ then one $3d$ electron', '1', '\\sqrt{3} \\approx 1.73\\,\\mathrm{BM}'],
    ],
    keyTakeaway:
      'When forming transition metal ions ($M^{2+}, M^{3+}$), ALWAYS strip the highest-$n$ outer $4s$ shell BEFORE removing any $3d$ electrons.',
  },
  {
    id: 't08',
    title: 'T08: Quantum Regime Comparisons (Electron vs Photon & Bohr vs QM)',
    subtitle: 'Side-by-side contrasts tested frequently in IISER conceptual & assertion-reason problems',
    headers: ['Physical Comparison', 'Case A / Classical Bohr', 'Case B / Modern Quantum'],
    rows: [
      ['At Equal Total Energy $E$', 'Photon: $\\lambda_{\\text{ph}} = hc / E$ ($\\approx 124\\text{ \\AA}$ at $100\\text{ eV}$)', 'Electron: $\\lambda_{e^-} = h / \\sqrt{2m_e E}$ ($\\approx 1.23\\text{ \\AA} \\ll \\lambda_{\\text{ph}}$)'],
      ['Orbital Angular Momentum', 'Bohr $1s$: $L = 1\\hbar$', 'Schrödinger $1s$ ($l=0$): $L = \\sqrt{0(1)}\\hbar = 0$'],
      ['Electronic Trajectory', 'Deterministic ring radius $r_n$', '3D Probability density cloud $|\\psi(r,\\theta,\\phi)|^2$'],
      ['1s Maximum Probability', 'Fixed distance $r = a_0$ exactly', 'Density $|\\psi|^2$ peaks at $r=0$; Shell $4\\pi r^2|\\psi|^2$ peaks at $a_0$'],
      ['Multi-electron Subshell', 'All $n$ subshells equal in Bohr', 'Screened penetration: $E_{ns} < E_{np} < E_{nd} < E_{nf}$'],
    ],
    keyTakeaway:
      'At the same nonrelativistic kinetic energy $E$, a photon has a much longer wavelength than an electron because photons are massless ($p = E/c$ vs $\\sqrt{2mE}$).',
  },
];

export const EXAM_INSIGHTS: ExamInsight[] = [
  {
    id: 'trap-01',
    category: "Bohr's Model",
    severity: 'critical',
    title: 'Applying Bohr Formula $E_n = -13.6 Z^2/n^2$ to Multi-Electron Atoms',
    description:
      'Plugging $Z = 2$ or $Z = 3$ directly into Bohr’s hydrogenic equations for neutral Helium ($\\text{He}$) or Lithium ($\\text{Li}$).',
    wrongAssumption: 'Ionization energy of neutral $\\text{He}$ is $13.6 \\times 2^2 = 54.4\\text{ eV}$.',
    correctRule:
      'Elementary Bohr formulas apply STRICTLY to ONE-ELECTRON species ($\\text{H}, \\text{He}^+, \\text{Li}^{2+}, \\text{Be}^{3+}$). Neutral He ($2\\,e^-$) has strong inter-electronic repulsion (IE₁ $= 24.6\\text{ eV}$, not $54.4\\text{ eV}$!).',
    trapScenario:
      'IIT/IISER options always place $54.4\\text{ eV}$ beside $24.6\\text{ eV}$ when asking for the first ionization energy of Helium vs $\\text{He}^+$.',
  },
  {
    id: 'trap-02',
    category: 'Quantum Mechanical Model',
    severity: 'critical',
    title: 'Removing 3d Electrons Before 4s When Forming Transition Cations',
    description:
      'Ejecting valence electrons in reverse Madelung order from $(n-1)d$ rather than outer $ns$ shell.',
    wrongAssumption: 'Neutral $\\text{Fe}$ ($3d^6 4s^2$) loses two electrons to become $\\text{Fe}^{2+} = [\\text{Ar}]\\,3d^4 4s^2$.',
    correctRule:
      'Once $3d$ is occupied, $4s$ has higher principal $n = 4$ and sits further out cleanly at higher radial energy — ALWAYS remove $4s$ electrons FIRST: $\\text{Fe}^{2+} = [\\text{Ar}]\\,3d^6$ ($u=4$), $\\text{Fe}^{3+} = [\\text{Ar}]\\,3d^5$ ($u=5$)!',
    trapScenario:
      'Magnetic moment questions predicting $u$ for $\\text{Fe}^{2+}$, $\\text{Co}^{2+}$, or $\\text{Cu}^+$ fail if $4s$ is left populated.',
  },
  {
    id: 'trap-03',
    category: 'Quantum Mechanical Model',
    severity: 'critical',
    title: 'Equating $|\\psi_{1s}|^2$ Probability Density with Radial Probability $4\\pi r^2|\\psi_{1s}|^2$',
    description:
      'Claiming the probability of finding a $1s$ electron at the nucleus ($r=0$) is zero without distinguishing point density vs spherical shell probability.',
    wrongAssumption: 'Probability density $|\\psi_{1s}|^2$ vanishes at the nucleus ($r=0$) and peaks at $a_0$.',
    correctRule:
      'Point density $|\\psi_{1s}(r)|^2$ is MAXIMUM right at $r = 0$, whereas spherical-shell radial probability $P(r) = 4\\pi r^2 |\\psi_{1s}(r)|^2$ vanishes at $r = 0$ (due to $r^2$ surface area) and peaks at $r = a_0$!',
    trapScenario:
      'Graph-matching IISER questions plotting $|\\psi_{1s}|^2$ vs $4\\pi r^2|\\psi_{1s}|^2$ near $r \\to 0$.',
  },
  {
    id: 'trap-04',
    category: 'Quantum Mechanical Model',
    severity: 'critical',
    title: 'Misreading Negative Wavefunction Lobe ($-$) as Negative Charge or Probability',
    description:
      'Confusing algebraic sign ($+ / -$) on $2p$ or $3d$ orbital boundary diagrams with electrostatic charge polarity or negative probability.',
    wrongAssumption: 'The shaded $(-)$ lobe of a $2p$ dumbbell is negatively charged or has negative probability of hosting an electron.',
    correctRule:
      'Every electron everywhere has charge $-e$ and strictly non-negative probability density $|\\psi|^2 \\ge 0$. Lobe signs ($+ / -$) denote mathematical wave-amplitude PHASE!',
    trapScenario:
      'Conceptual statements testing Born statistical interpretation.',
  },
  {
    id: 'trap-05',
    category: "Bohr's Model",
    severity: 'critical',
    title: 'Single Excited Atom vs. Macroscopic Sample Emission Lines',
    description:
      'Reporting $N(N-1)/2$ emission lines when an isolated single atom drops from state $N$.',
    wrongAssumption: 'A SINGLE hydrogen atom excited to $n = 4$ can emit $4(3)/2 = 6$ spectral photons during relaxation.',
    correctRule:
      'A macroscopic ensemble emits up to $N(N-1)/2 = 6$ distinct spectral frequencies, whereas ONE individual atom cascades through at most $N - 1 = 3$ jumps ($4\\to 3\\to 2\\to 1$)!',
    trapScenario:
      'Questions specifically phrasing "If ONE H atom is in $n=5$..." ($4$ max photons vs $10$ ensemble lines).',
  },
  {
    id: 'trap-06',
    category: 'Quantum Mechanical Model',
    severity: 'high',
    title: 'Confusing Bohr Orbit Angular Momentum ($n\\hbar$) with Quantum Orbital $L$',
    description:
      'Applying Bohr’s $L = n\\hbar$ to compute the orbital angular momentum of an atomic orbital electron.',
    wrongAssumption: 'A $2s$ electron has orbital angular momentum $L = 2\\hbar$, and a $3p$ electron has $3\\hbar$.',
    correctRule:
      'Schrödinger orbital angular momentum depends strictly on azimuthal $l$ via $L = \\sqrt{l(l+1)}\\hbar$: EVERY $s$-electron ($l=0$) has $L = 0$ identically; $p$ has $\\sqrt{2}\\hbar$; $d$ has $\\sqrt{6}\\hbar$!',
    trapScenario:
      'Contrasting $L$ of $2s$ vs $2p$ electrons (identical $n=2$, different $L$: $0$ vs $\\sqrt{2}\\hbar$).',
  },
  {
    id: 'trap-07',
    category: 'Quantum Mechanical Model',
    severity: 'high',
    title: 'Counting $n - l$ Radial Nodes or Thinking $3d_{z^2}$ Has Zero Angular Nodes',
    description:
      'Dropping $-1$ in radial node formula or restricting angular nodes solely to flat planes.',
    wrongAssumption: 'Number of radial nodes is $n - l$; and $3d_{z^2}$ has $0$ angular nodes because it has no nodal plane.',
    correctRule:
      'Radial nodes $= n - l - 1$. Angular nodes $= l$ regardless of geometry: $3d_{z^2}$ ($l=2$) has $2$ CONICAL nodal surfaces ($3\\cos^2\\theta - 1 = 0$), so angular nodes $= 2$!',
    trapScenario:
      'Directly contrasting $3d_{xy}$ ($2$ nodal planes) vs $3d_{z^2}$ ($2$ nodal cones).',
  },
  {
    id: 'trap-08',
    category: 'Developments Leading to Bohr',
    severity: 'high',
    title: 'Expecting High Intensity Below Threshold $\\nu_0$ to Cause Photoemission',
    description:
      'Applying classical wave-heating intuition to single-photon photoelectric ejection.',
    wrongAssumption: 'A very bright red laser ($\\nu < \\nu_0$) will eject electrons after illuminating a metal long enough, or raise $K_{\\max}$.',
    correctRule:
      'Photoemission requires $\\nu \\ge \\nu_0$ per single photon ($E = h\\nu \\ge \\phi$). Below $\\nu_0$, current $= 0$ for all intensities; above $\\nu_0$, intensity alters ONLY current while $K_{\\max} = h\\nu - \\phi$ stays locked!',
    trapScenario:
      'Graph identification and conceptual photoemission variable-change tables.',
  },
  {
    id: 'trap-09',
    category: 'Towards Quantum Model',
    severity: 'high',
    title: 'Using Photon Relation $\\lambda = hc/E$ for Massive Electrons',
    description:
      'Confusing massless relativistic photons ($E = pc$) with nonrelativistic massive particles ($K = p^2 / 2m$).',
    wrongAssumption: 'An electron with kinetic energy $100\\text{ eV}$ has wavelength $\\lambda = 1240 / 100 = 12.4\\text{ nm}$.',
    correctRule:
      'Use $\\lambda = hc/E$ ONLY for photons. For nonrelativistic electrons accelerated across $V = 100\\text{ V}$, use $\\lambda = h/\\sqrt{2mK} \\approx 12.27 / \\sqrt{V} = 1.227\\text{ Å} = 0.123\\text{ nm}$ ($100\\times$ shorter)!',
    trapScenario:
      'Comparing electron and photon wavelengths having equal energy $100\\text{ eV}$.',
  },
  {
    id: 'trap-10',
    category: 'Atomic Models',
    severity: 'high',
    title: 'Forgetting Factor 2 in Rutherford Closest Approach ($2 Z e^2$)',
    description:
      'Setting alpha projectile charge to $+1e$ instead of $+2e$ ($\\text{He}^{2+}$).',
    wrongAssumption: 'Equating kinetic energy $K$ to $\\frac{1}{4\\pi\\varepsilon_0} \\frac{Z e^2}{r_{\\min}}$.',
    correctRule:
      'An $\\alpha$-particle is a doubly charged helium nucleus ($+2e$): $U = \\frac{1}{4\\pi\\varepsilon_0} \\frac{(2e)(Ze)}{r_{\\min}} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{2Ze^2}{r_{\\min}}$!',
    trapScenario:
      'Computing gold nuclear closest approach gives $20.7\\text{ fm}$ (wrong) vs $41.4\\text{ fm}$ (correct) when $2$ is dropped.',
  },
  {
    id: 'trap-11',
    category: "Bohr's Model",
    severity: 'high',
    title: 'Sign & Order Traps in Hydrogen Bound Energies ($U, K, E, \\text{IE}$)',
    description:
      'Reporting negative Ionization Energy, reversing magnitude order $-13.6 > -3.4$, or claiming Potential Energy drops during excitation.',
    wrongAssumption: 'Ground state energy $E_1 = -13.6\\text{ eV}$ is higher than $E_2 = -3.4\\text{ eV}$; Ionization Energy $= -13.6\\text{ eV}$.',
    correctRule:
      '$-3.40\\text{ eV} > -13.6\\text{ eV}$ (outer shells are higher energy!). During excitation ($n \\uparrow$), $K \\downarrow$ while $U = -2K$ INCREASES (moves closer to $0$). Ionization Energy $= E_\\infty - E_n > 0$ strictly positive!',
    trapScenario:
      'Questions asking which quantities increase vs decrease when an electron absorbs a photon to reach $n = 3$.',
  },
  {
    id: 'trap-12',
    category: 'Quantum Mechanical Model',
    severity: 'critical',
    title: 'Applying Multi-Electron Splitting $2s < 2p$ to Hydrogen Atom',
    description:
      'Applying $(n+l)$ Madelung energy ordering to single-electron Hydrogen ($1\\,e^-$) orbitals.',
    wrongAssumption: 'In a Hydrogen atom, $E(3s) < E(3p) < E(3d)$ and $3d$ is higher in energy than $4s$.',
    correctRule:
      'Single-electron species have ZERO electron–electron screening, so orbital energy depends SOLELY on $n$: in H atom, $3s = 3p = 3d < 4s = 4p = 4d = 4f$!',
    trapScenario:
      '"Arrange energies in increasing order for H atom: $3s, 3p, 3d, 4s$": Answer $3s = 3p = 3d < 4s$!',
  },
  {
    id: 'trap-13',
    category: 'Quantum Mechanical Model',
    severity: 'high',
    title: 'Writing Cr as $3d^4 4s^2$, Cu as $3d^9 4s^2$, or Misreading Spin $u$',
    description:
      'Ignoring half-filled ($d^5$) and filled ($d^{10}$) exchange stability exceptions when counting valence and unpaired electrons.',
    wrongAssumption: 'Cr ($Z=24$) has $3d^4 4s^2$ ($4$ unpaired $e^-$); Cu ($Z=29$) has $3d^9 4s^2$.',
    correctRule:
      'Ground states are $\\text{Cr} = [\\text{Ar}]3d^5 4s^1$ ($u = 6$ unpaired $\\implies \\sqrt{48}\\text{ BM}$!) and $\\text{Cu} = [\\text{Ar}]3d^{10} 4s^1$ ($u = 1$).',
    trapScenario:
      'Asking for total $m_s = +1/2$ electrons or spin-only magnetic moment of neutral Chromium atom ($u = 6$, NOT $4$!).',
  },
  {
    id: 'trap-14',
    category: 'Quantum Mechanical Model',
    severity: 'medium',
    title: 'Confusing Subshell Electron Capacity with Orbital Count ($p$ has 6 orbitals)',
    description:
      'Conflating maximum electron capacity $2(2l+1)$ with spatial orbital count $(2l+1)$.',
    wrongAssumption: 'A $p$-subshell contains $6$ orbitals and a $d$-subshell contains $10$ orbitals.',
    correctRule:
      '$p$ ($l=1$) contains $3$ spatial orbitals holding max $6$ electrons; $d$ ($l=2$) contains $5$ orbitals holding max $10$ electrons; $f$ ($l=3$) has $7$ orbitals holding $14$ electrons.',
    trapScenario:
      'Direct wording traps checking orbital count vs maximum electron count.',
  },
  {
    id: 'trap-15',
    category: 'Quantum Mechanical Model',
    severity: 'medium',
    title: 'Allowing Forbidden Subshells ($1p, 2d, 3f$) or $l = n$',
    description:
      'Accepting quantum sets where azimuthal $l \\ge n$ or $|m_l| > l$.',
    wrongAssumption: 'Quantum tuple $(n=3, l=3, m_l=-1, m_s=+1/2)$ is permitted.',
    correctRule:
      'Strict hierarchical bounds: $n \\ge 1$, $0 \\le l \\le n - 1$, $-l \\le m_l \\le +l$, $m_s = \\pm 1/2$. Therefore $1p, 2d,$ and $3f$ do NOT exist.',
    trapScenario:
      'MCQ screening among 4 candidate $(n, l, m_l, m_s)$ sets to pick the sole valid tuple.',
  },
  {
    id: 'trap-16',
    category: 'Towards Quantum Model',
    severity: 'medium',
    title: 'Replacing $h/(4\\pi)$ with $h/(2\\pi)$ in Heisenberg Inequality',
    description:
      'Dropping the factor of $1/2$ in $\\hbar/2 = h/(4\\pi)$ during minimum uncertainty calculations.',
    wrongAssumption: '$\\Delta x \\cdot \\Delta p_x \\ge h / (2\\pi)$.',
    correctRule:
      'Modern Heisenberg lower bound is $\\Delta x \\cdot \\Delta p_x \\ge \\frac{\\hbar}{2} = \\frac{h}{4\\pi}$! (Only use $h/2\\pi$ if older legacy text explicitly defines $\\Delta x \\Delta p \\ge h$).',
    trapScenario:
      'Numerical uncertainty answers differing precisely by a factor of $2$.',
  },
  {
    id: 'trap-17',
    category: 'Towards Quantum Model',
    severity: 'medium',
    title: 'Forgetting Charge Multiplier $q$ in Accelerated de Broglie Ratio ($\\alpha$ vs $p$)',
    description:
      'Using $\\lambda \\propto 1/\\sqrt{m}$ when comparing ions accelerated through the SAME electrostatic voltage $V$.',
    wrongAssumption: 'Across identical voltage $V$, $\\lambda_p / \\lambda_\\alpha = \\sqrt{m_\\alpha / m_p} = \\sqrt{4} = 2$.',
    correctRule:
      'Kinetic energy is $K = |q|V$, giving $\\lambda = h/\\sqrt{2m|q|V}$! Since $q_\\alpha = 2q_p$, $\\lambda_p / \\lambda_\\alpha = \\sqrt{4 \\times 2} = \\sqrt{8} = 2\\sqrt{2}$!',
    trapScenario:
      'Ratio questions contrasting equal kinetic energy ($\\sqrt{4}=2$) vs equal accelerating potential ($\\sqrt{8}=2\\sqrt{2}$).',
  },
  {
    id: 'trap-18',
    category: 'Discovery of Particles',
    severity: 'medium',
    title: 'Believing All Anode (Canal) Rays Are Identical Protons',
    description:
      'Equating gas-independent cathode rays ($e^-$) with residual-gas positive canal rays.',
    wrongAssumption: 'Anode rays from Oxygen, Helium, and Hydrogen tubes share identical $q/m$.',
    correctRule:
      'Canal rays are ionized positive atoms/molecules of the enclosed gas; only $\\text{H}_2$ gas produces bare protons ($\\text{H}^+$) with largest $q/m$.',
    trapScenario:
      'Comparing $q/m$ of canal rays formed inside $\\text{He}$ vs $\\text{H}_2$ discharge tubes.',
  },
  {
    id: 'trap-19',
    category: 'Atomic Models',
    severity: 'medium',
    title: 'Misclaiming Rutherford Electrons Orbit Without Radiating Because Speed Is Constant',
    description:
      'Equating constant orbital speed $v$ with zero acceleration.',
    wrongAssumption: 'A circular electron moves at constant speed $v$, so acceleration is zero and it emits no EM waves.',
    correctRule:
      'Velocity direction rotates continuously, giving large centripetal acceleration $a = v^2/r \\ne 0$. Classical electrodynamics forces accelerating charges to radiate continuously and spiral into the nucleus!',
    trapScenario:
      'Conceptual reason explaining why Rutherford’s model contradicted Maxwell’s theory.',
  },
  {
    id: 'trap-20',
    category: 'Developments Leading to Bohr',
    severity: 'medium',
    title: 'Confusing Longest Wavelength ($\\alpha$ Line) with Series Limit',
    description:
      'Assigning $\\lambda_{\\min}$ to $3 \\to 2$ Balmer-$\\alpha$ or $\\lambda_{\\max}$ to $\\infty \\to 2$.',
    wrongAssumption: 'In Balmer series, $3 \\to 2$ has the highest frequency and shortest wavelength.',
    correctRule:
      'Energy jump $3 \\to 2$ ($1.89\\text{ eV}$) is the SMALLEST step in Balmer $\\implies$ LONGEST wavelength ($\\lambda_{\\max} = 656.3\\text{ nm}$); series limit $\\infty \\to 2$ ($3.40\\text{ eV}$) gives SHORTEST wavelength ($364.6\\text{ nm}$)!',
    trapScenario:
      'Computing ratio $\\lambda_{\\max}/\\lambda_{\\min}$ upside down as $5/9$ instead of $9/5$.',
  },
  {
    id: 'trap-21',
    category: 'Developments Leading to Bohr',
    severity: 'medium',
    title: 'Mixing Wave Number ($\\tilde{\\nu}$) Units ($\\mathrm{m}^{-1}$ vs $\\mathrm{cm}^{-1}$) & $10^2$ Power',
    description:
      'Multiplying wave numbers by $100$ when converting from $\\text{m}^{-1}$ to $\\text{cm}^{-1}$.',
    wrongAssumption: '$1.097 \\times 10^7\\text{ m}^{-1} = 1.097 \\times 10^9\\text{ cm}^{-1}$.',
    correctRule:
      'Since $\\text{m}^{-1}$ is in the DENOMINATOR ($1/\\text{m} = 1 / 100\\text{ cm}$), $1.097 \\times 10^7\\text{ m}^{-1} = 1.097 \\times 10^5\\text{ cm}^{-1}$!',
    trapScenario:
      'Factor-of-$10^4$ errors in spectroscopy numerical calculations.',
  },
  {
    id: 'trap-22',
    category: 'Discovery of Particles',
    severity: 'medium',
    title: 'Assuming Neutron Is Lighter Than Proton or Atom Mass Lies in Electrons',
    description:
      'Misordering $m_p > m_n$ or estimating significant atomic mass inside the electron cloud.',
    wrongAssumption: 'Protons are heavier than neutrons, and electrons hold ~10% of Carbon-12 mass.',
    correctRule:
      '$m_n$ ($1.00867\\text{ u}$) $\\gtrsim m_p$ ($1.00728\\text{ u}$) $\\approx 1836\\,m_e$: $>99.97\\%$ of Carbon-12 mass resides strictly in the central nucleus!',
    trapScenario:
      'Free neutron $\\beta$-decay stability and atomic mass-fraction MCQs.',
  },
  {
    id: 'trap-23',
    category: "Bohr's Model",
    severity: 'medium',
    title: 'Computing De Broglie Wavelength Around $n$-th Bohr Orbit Incorrectly',
    description:
      'Calculating $2\\pi r_n$ without dividing by $n$, or overlooking direct scaling $\\lambda_n \\propto n/Z$.',
    wrongAssumption: 'An electron in the $n$-th Bohr orbit has de Broglie wavelength equal to circumference $2\\pi r_n$.',
    correctRule:
      'Standing wave closure puts $n$ full wavelengths around the circle: $n\\lambda_n = 2\\pi r_n \\implies \\lambda_n = \\frac{2\\pi a_0 n}{Z} \\propto \\frac{n}{Z}$!',
    trapScenario:
      'Shortcut question: "What is the de Broglie wavelength in the 3rd orbit of $\\text{Li}^{2+}$ ($Z=3$)?" Answer: $n/Z = 3/3 = 1\\implies$ exact same $2\\pi a_0$ as ground H!',
  },
  {
    id: 'trap-24',
    category: 'Quantum Mechanical Model',
    severity: 'medium',
    title: 'Treating Number of Unpaired Electrons $u$ Separately from Spin Moment Digit Rule',
    description:
      'Forgetting Hund’s parallel-spin filling when $p$ or $d$ shells exceed half capacity ($p^4, d^6..d^9$).',
    wrongAssumption: 'An atom with $d^6$ has $6$ unpaired electrons, or $p^4$ has $4$ unpaired electrons.',
    correctRule:
      'Five $d$-orbitals hold max $5$ parallel spins; the 6th electron must PAIR UP with opposite spin, leaving $u = 10 - 6 = 4$ unpaired ($d^7 \\to 3, d^8 \\to 2, d^9 \\to 1, d^{10} \\to 0$)!',
    trapScenario:
      'Calculating spin magnetic moment of $\\text{Co}^{2+}$ ($3d^7 \\implies u = 3 \\implies 3.87\\text{ BM}$) or $\\text{Ni}^{2+}$ ($3d^8 \\implies u = 2 \\implies 2.83\\text{ BM}$).',
  },
];

export const NUMERICAL_TESTS: VerifiedTestCase[] = [
  {
    id: 'test-01',
    title: 'Thomson Crossed-Field Velocity & $e/m_e$ Ratio',
    module: 'Discovery of Sub-atomic Particles',
    given: String.raw`E = 3.0 \times 10^4\,\mathrm{V\,m^{-1}}, \quad B = 2.0 \times 10^{-3}\,\mathrm{T}, \quad r = 4.26\,\mathrm{cm} = 0.0426\,\mathrm{m}`,
    formula: String.raw`v = \frac{E}{B}, \qquad \frac{e}{m_e} = \frac{v}{B r} = \frac{E}{B^2 r}`,
    calculation: String.raw`v = \frac{3.0\times 10^4}{2.0\times 10^{-3}} = 1.50 \times 10^7\,\mathrm{m\,s^{-1}}; \quad \frac{e}{m_e} = \frac{1.50\times 10^7}{(2.0\times 10^{-3})(0.0426)} = 1.76 \times 10^{11}\,\mathrm{C\,kg^{-1}}`,
    result: 'v = 1.50 × 10⁷ m/s | e/m_e = 1.76 × 10¹¹ C/kg',
    unit: 'C/kg',
    keyTakeaway: 'Crossed E and B fields isolate exact particle speed before pure magnetic bending gives e/m.',
  },
  {
    id: 'test-02',
    title: 'Millikan Suspended Droplet Quantized Electron Count',
    module: 'Discovery of Sub-atomic Particles',
    given: String.raw`m = 9.79 \times 10^{-15}\,\mathrm{kg}, \quad E = 2.00 \times 10^5\,\mathrm{V\,m^{-1}}, \quad g = 9.81\,\mathrm{m\,s^{-2}}`,
    formula: String.raw`q = \frac{m g}{E}, \qquad n = \frac{|q|}{e}`,
    calculation: String.raw`q = \frac{(9.79\times 10^{-15})(9.81)}{2.00\times 10^5} \approx 4.802 \times 10^{-19}\,\mathrm{C}; \quad n = \frac{4.802\times 10^{-19}}{1.602\times 10^{-19}} \approx 3`,
    result: '3 Excess Electrons (q = −4.80 × 10⁻¹⁹ C)',
    unit: 'Integer e⁻',
    keyTakeaway: 'Electrostatic suspension directly confirms discrete quantization q = ne.',
  },
  {
    id: 'test-03',
    title: 'Rutherford Head-On Closest Approach to Gold Nucleus',
    module: 'Atomic Models',
    given: String.raw`K_{\alpha} = 5.50\,\mathrm{MeV}, \quad Z_{\text{Au}} = 79, \quad \frac{e^2}{4\pi\varepsilon_0} = 1.44\,\mathrm{MeV\cdot fm}`,
    formula: String.raw`r_{\min} = \frac{1}{4\pi\varepsilon_0}\frac{2 Z e^2}{K_{\alpha}}`,
    calculation: String.raw`r_{\min} = \frac{2 \times 79 \times 1.44\,\mathrm{MeV\cdot fm}}{5.50\,\mathrm{MeV}} = \frac{227.52}{5.50} \approx 41.37\,\mathrm{fm}`,
    result: '41.4 fm (4.14 × 10⁻¹⁴ m)',
    unit: 'femtometres (fm)',
    keyTakeaway: 'Includes factor of 2 for doubly charged α-particle (+2e) and demonstrates femtometre nuclear size.',
  },
  {
    id: 'test-04',
    title: 'Planck Photon Rate & Wien Stellar Temperature Comparison',
    module: "Developments Leading to Bohr's Model",
    given: String.raw`25\,\mathrm{W}\text{ bulb at }\lambda = 570\,\mathrm{nm}; \quad \text{Stars } \lambda_{\max, A} = 500\,\mathrm{nm},\; \lambda_{\max, B} = 250\,\mathrm{nm}`,
    formula: String.raw`\frac{dN}{dt} = \frac{P \lambda}{h c}, \qquad T = \frac{b}{\lambda_{\max}}`,
    calculation: String.raw`E_1 = \frac{6.626\times 10^{-34}(3\times 10^8)}{570\times 10^{-9}} = 3.487\times 10^{-19}\,\mathrm{J} \implies \dot{N} = \frac{25}{3.487\times 10^{-19}} = 7.17\times 10^{19}\,\mathrm{s^{-1}}; \; T_A = \frac{2.898\times 10^{-3}}{5\times 10^{-7}} = 5796\,\mathrm{K}`,
    result: '7.17 × 10¹⁹ photons/s | T_A = 5,800 K, T_B = 11,600 K',
    unit: 's⁻¹ / K',
    keyTakeaway: 'Power equals photon emission flux times quantum energy hc/λ.',
  },
  {
    id: 'test-05',
    title: 'Photoelectric Stopping Potential & Threshold Wavelength',
    module: "Developments Leading to Bohr's Model",
    given: String.raw`\text{Sodium cathode: }\phi = 2.75\,\mathrm{eV}, \quad \text{Incident light: }\lambda = 310\,\mathrm{nm} \; (hc \approx 1240\,\mathrm{eV\cdot nm})`,
    formula: String.raw`E = \frac{1240}{\lambda(\mathrm{nm})}, \quad K_{\max} = e V_s = E - \phi, \quad \lambda_0 = \frac{1240}{\phi}`,
    calculation: String.raw`E = \frac{1240}{310} = 4.00\,\mathrm{eV}; \quad K_{\max} = 4.00 - 2.75 = 1.25\,\mathrm{eV} \implies V_s = 1.25\,\mathrm{V}; \quad \lambda_0 = \frac{1240}{2.75} = 450.9\,\mathrm{nm}`,
    result: 'K_max = 1.25 eV | V_s = 1.25 V | λ₀ = 451 nm',
    unit: 'eV / V / nm',
    keyTakeaway: '1240/λ shortcut transforms optical nm directly into photoelectric electron-volt balance.',
  },
  {
    id: 'test-06',
    title: 'Two-Wavelength Photoelectric Work Function Solver',
    module: "Developments Leading to Bohr's Model",
    given: String.raw`\lambda_1 = 400\,\mathrm{nm} \implies V_{s1} = 0.60\,\mathrm{V}; \qquad \lambda_2 = 250\,\mathrm{nm}`,
    formula: String.raw`e V_s = \frac{1240}{\lambda(\mathrm{nm})} - \phi`,
    calculation: String.raw`E_1 = \frac{1240}{400} = 3.10\,\mathrm{eV} \implies \phi = 3.10 - 0.60 = 2.50\,\mathrm{eV}; \quad E_2 = \frac{1240}{250} = 4.96\,\mathrm{eV} \implies V_{s2} = 4.96 - 2.50 = 2.46\,\mathrm{V}`,
    result: 'φ = 2.50 eV | V_s2 = 2.46 V',
    unit: 'eV / V',
    keyTakeaway: 'Eliminating φ linearly between two illumination wavelengths predicts any second stopping potential cleanly.',
  },
  {
    id: 'test-07',
    title: 'Hydrogen Lyman-α, Balmer-α & Series Limit Ratios',
    module: "Developments Leading to Bohr's Model",
    given: String.raw`R_H = 1.097 \times 10^7\,\mathrm{m^{-1}} \; (1/R_H \approx 91.16\,\mathrm{nm})`,
    formula: String.raw`\frac{1}{\lambda} = R_H \left(\frac{1}{n_1^2} - \frac{1}{n_2^2}\right)`,
    calculation: String.raw`\lambda_{L\alpha} = \frac{91.16}{1 - 1/4} = 91.16 \times \frac{4}{3} = 121.55\,\mathrm{nm}; \quad \lambda_{H\alpha} = \frac{91.16}{1/4 - 1/9} = 91.16 \times \frac{36}{5} = 656.3\,\mathrm{nm}; \quad \frac{\lambda_{\max,\text{Balmer}}}{\lambda_{\min,\text{Balmer}}} = \frac{36/5}{4} = \frac{9}{5}`,
    result: 'Lyman-α = 121.6 nm | Balmer-α = 656.3 nm | Ratio = 9:5',
    unit: 'nm',
    keyTakeaway: 'Multiplying 91.16 nm by inverse fractional jump makes H-series wavelengths trivial arithmetic.',
  },
  {
    id: 'test-08',
    title: 'Cl₂ Bond Dissociation Wavelength Threshold',
    module: "Developments Leading to Bohr's Model",
    given: String.raw`\Delta H_{\text{bond}}(\text{Cl}_2) = 242\,\mathrm{kJ\,mol^{-1}}`,
    formula: String.raw`E_{\text{1 bond}} = \frac{\Delta H_{\text{molar}}}{N_A} = \frac{h c}{\lambda_{\max}}`,
    calculation: String.raw`E_{\text{1 bond}} = \frac{242000\,\mathrm{J/mol}}{6.022\times 10^{23}} = 4.019\times 10^{-19}\,\mathrm{J} \; (2.51\,\mathrm{eV}); \quad \lambda_{\max} = \frac{1240}{2.51} \approx 494\,\mathrm{nm}`,
    result: '494 nm (Blue-Green Photodissociation Edge)',
    unit: 'nm',
    keyTakeaway: 'Always divide molar bond enthalpy by N_A to find the single-photon excitation threshold.',
  },
  {
    id: 'test-09',
    title: 'Matching Equal Bohr Radii Across Hydrogen-Like Ions',
    module: "Bohr's Model for Hydrogen Atom",
    given: String.raw`\text{Radius match: } r_n(\text{Be}^{3+},\, Z=4) = r_1(\text{H},\, Z=1)`,
    formula: String.raw`r_n = a_0 \frac{n^2}{Z}`,
    calculation: String.raw`\frac{n^2}{4} = \frac{1^2}{1} \implies n^2 = 4 \implies n = 2`,
    result: 'n = 2 orbit of Be³⁺ (= 0.529 Å)',
    unit: 'Orbit Integer',
    keyTakeaway: 'Matching r_n simplifies directly to matching the ratio n²/Z.',
  },
  {
    id: 'test-10',
    title: 'Virial Energies (KE, PE, E) in Excited He⁺ (n = 2)',
    module: "Bohr's Model for Hydrogen Atom",
    given: String.raw`\text{He}^+ \; (Z = 2), \quad n = 2`,
    formula: String.raw`E_n = -13.6\,\frac{Z^2}{n^2}\,\mathrm{eV}, \quad KE = -E_n, \quad PE = 2 E_n`,
    calculation: String.raw`E_2(\text{He}^+) = -13.6 \times \frac{2^2}{2^2} = -13.6\,\mathrm{eV} \implies KE = +13.6\,\mathrm{eV}, \quad PE = -27.2\,\mathrm{eV}`,
    result: 'E = −13.6 eV | KE = +13.6 eV | PE = −27.2 eV',
    unit: 'eV',
    keyTakeaway: 'He⁺ (n=2) shares identical energy levels with ground-state Hydrogen (n=1, Z=1).',
  },
  {
    id: 'test-11',
    title: 'Li²⁺ (Z = 3) Multi-Concept Velocity, Excitation & Spectral Limits',
    module: "Bohr's Model for Hydrogen Atom",
    given: String.raw`\text{Li}^{2+} \; (Z = 3): \text{ evaluate } v_{n=3},\; \Delta E_{1\to 2},\; \lambda_{\infty \to 2}`,
    formula: String.raw`v_n = 2.19\times 10^6 \frac{Z}{n}, \quad E_n = -13.6 \frac{Z^2}{n^2}, \quad \lambda_{\infty \to 2}(\text{nm}) = \frac{1240}{E_{\infty} - E_2}`,
    calculation: String.raw`v_3 = 2.19\times 10^6 \left(\frac{3}{3}\right) = 2.19\times 10^6\,\mathrm{m/s}; \quad \Delta E_{1\to 2} = 13.6(9)(1 - 1/4) = 91.8\,\mathrm{eV}; \quad \lambda_{\infty \to 2} = \frac{1240}{13.6(9/4)} = \frac{1240}{30.6} \approx 40.5\,\mathrm{nm}`,
    result: 'v₃ = 2.19×10⁶ m/s | ΔE₁→₂ = 91.8 eV | λ_lim(2) = 40.5 nm',
    unit: 'SI / eV / nm',
    keyTakeaway: 'Li²⁺ Balmer limit plunges straight into Extreme UV because energy scales by Z² = 9.',
  },
  {
    id: 'test-12',
    title: 'Equal Wavelength Spectral Match Between He⁺ and H-α',
    module: "Bohr's Model for Hydrogen Atom",
    given: String.raw`\text{Find He}^+\; (Z=2) \text{ transition matching H Lyman-}\alpha \; (2 \to 1, Z=1)`,
    formula: String.raw`Z^2\left(\frac{1}{n_1^2} - \frac{1}{n_2^2}\right)_{\text{He}^+} = 1^2\left(1 - \frac{1}{4}\right)_H`,
    calculation: String.raw`4\left(\frac{1}{n_1^2} - \frac{1}{n_2^2}\right) = \left(1 - \frac{1}{4}\right) \implies \frac{1}{(n_1/2)^2} - \frac{1}{(n_2/2)^2} = \frac{1}{1^2} - \frac{1}{2^2} \implies n_1 = 2,\; n_2 = 4`,
    result: 'n = 4 → n = 2 in He⁺',
    unit: 'Quantum Transition',
    keyTakeaway: 'Doubling both orbit numbers (n₁=2, n₂=4) cancels Z² = 4 identically!',
  },
  {
    id: 'test-13',
    title: 'Bohr Orbital Period Ratio & Emission Line Count',
    module: "Bohr's Model for Hydrogen Atom",
    given: String.raw`T(n=2, \text{H}) \text{ vs } T(n=1, \text{He}^+); \quad \text{H sample in } n=4 \text{ cascading to ground}`,
    formula: String.raw`T \propto \frac{n^3}{Z^2}, \qquad N_{\text{ensemble}} = \frac{n(n-1)}{2}`,
    calculation: String.raw`\frac{T_2(\text{H})}{T_1(\text{He}^+)} = \frac{2^3 / 1^2}{1^3 / 2^2} = \frac{8}{1/4} = 32; \quad N_{\text{lines}} = \frac{4(3)}{2} = 6 \text{ (2 in visible Balmer: } 4\to 2, 3\to 2\text{)}`,
    result: 'Period Ratio = 32 : 1 | 6 Total Lines (2 Balmer)',
    unit: 'Ratio / Count',
    keyTakeaway: 'Orbital period explodes with n³/Z², making n=2 H take 32× longer than ground He⁺.',
  },
  {
    id: 'test-14',
    title: 'Accelerated Electron vs Proton Wavelength & Wave Count in n=4',
    module: 'Towards Quantum Mechanical Model',
    given: String.raw`\text{100 V Electron}; \quad \text{Electron vs Proton at equal } V; \quad 4\text{th Bohr orbit of H}`,
    formula: String.raw`\lambda_e(\text{\AA}) \approx \frac{12.27}{\sqrt{V}}, \qquad \frac{\lambda_e}{\lambda_p} = \sqrt{\frac{m_p}{m_e}}, \qquad N_{\text{waves}} = n`,
    calculation: String.raw`\lambda_e(100\text{ V}) = \frac{12.27}{\sqrt{100}} = 1.227\,\text{\AA}; \quad \frac{\lambda_e}{\lambda_p} = \sqrt{1836} \approx 42.85; \quad N_{\text{waves}}(n=4) = 4,\; \lambda_4 = 2\pi(4 a_0) = 13.3\,\text{\AA}`,
    result: '1.227 Å | λ_e/λ_p = 42.85 | 4 Waves',
    unit: 'Å / Ratio',
    keyTakeaway: 'Standing wave count around Bohr orbit n is strictly identical to principal integer n.',
  },
  {
    id: 'test-15',
    title: 'Electron vs Photon Wavelength at Equal Energy & Thermal Neutron',
    module: 'Towards Quantum Mechanical Model',
    given: String.raw`E = 100\,\mathrm{eV}\text{ (Photon vs }e^-\text{)}; \quad \text{Thermal neutron at } T = 300\,\mathrm{K} \; (K = \frac{3}{2} k_B T)`,
    formula: String.raw`\lambda_{\text{ph}} = \frac{1240}{E(\text{eV})}\,\mathrm{nm}, \quad \lambda_n = \frac{h}{\sqrt{3 m_n k_B T}}`,
    calculation: String.raw`\lambda_{\text{ph}}(100\,\mathrm{eV}) = 12.4\,\mathrm{nm} = 124\,\text{\AA} \gg 1.23\,\text{\AA}; \quad K_n = 1.5(1.38\times 10^{-23})(300) = 6.21\times 10^{-21}\,\mathrm{J} \implies \lambda_n = \frac{6.626\times 10^{-34}}{\sqrt{2(1.675\times 10^{-27})(6.21\times 10^{-21})}} = 1.45\,\text{\AA}`,
    result: 'Photon 124 Å vs e⁻ 1.23 Å | Thermal n⁰ = 1.45 Å',
    unit: 'Å',
    keyTakeaway: 'Thermal neutrons at 300 K exhibit Ångström wavelengths ideal for crystal neutron diffraction.',
  },
  {
    id: 'test-16',
    title: 'Heisenberg Nuclear Localization Rejection & Equal-Uncertainty Speed',
    module: 'Towards Quantum Mechanical Model',
    given: String.raw`\Delta x = 1.0 \times 10^{-10}\,\mathrm{m}\text{ (electron in atom)}; \quad \text{Case 2: } \Delta x = \Delta p`,
    formula: String.raw`\Delta v_{\min} = \frac{h}{4\pi m \Delta x}, \qquad (\Delta p)^2 = \frac{h}{4\pi} \implies \Delta v = \frac{1}{2m}\sqrt{\frac{h}{\pi}}`,
    calculation: String.raw`\Delta v_{e^-} = \frac{6.626\times 10^{-34}}{4\pi (9.109\times 10^{-31})(10^{-10})} = 5.79 \times 10^5\,\mathrm{m\,s^{-1}}; \quad \text{if } \Delta x = \Delta p \implies m\Delta v = \sqrt{\frac{h}{4\pi}} = \frac{1}{2}\sqrt{\frac{h}{\pi}}`,
    result: 'Δv ≥ 5.79 × 10⁵ m/s | Equal case: (1/2m)√(h/π)',
    unit: 'm/s',
    keyTakeaway: 'Atomic localization forces speed uncertainty ~10⁵–10⁶ m/s, making classical orbital paths physically meaningless.',
  },
  {
    id: 'test-17',
    title: 'Quantum Numbers Validation & Filtered Electron Capacity',
    module: 'Quantum Mechanical Model of Atom',
    given: String.raw`\text{In atom up to } n=4: \text{ (a) electrons with } n=4,\, m_s=+1/2; \text{ (b) electrons with } n=3,\, l=1,\, m_l=0`,
    formula: String.raw`N_{e^-,\text{spin half}}(n) = n^2, \qquad \text{Single spatial orbital max } e^- = 2`,
    calculation: String.raw`\text{(a) Total in } n=4\text{ is } 2(4^2)=32 \implies \text{half have } m_s=+1/2 \text{ gives } 16; \quad \text{(b) } (3,1,0)\text{ is ONE unique } 3p_z\text{ orbital holding max } 2\text{ electrons}`,
    result: '(a) 16 Electrons | (b) 2 Electrons (1 Orbital)',
    unit: 'Count',
    keyTakeaway: 'Specifying (n, l, m_l) isolates exactly ONE unique orbital containing at most 2 opposite-spin electrons.',
  },
  {
    id: 'test-18',
    title: 'Orbital Node Matrix & $1s$ Most Probable Radius Calculus Verification',
    module: 'Quantum Mechanical Model of Atom',
    given: String.raw`\text{Nodes in } 3p,\; 3d_{z^2},\; 4f; \quad P_{1s}(r) \propto r^2 e^{-2r/a_0}`,
    formula: String.raw`\text{Radial}=n-l-1, \; \text{Ang}=l; \quad \frac{d}{dr}(r^2 e^{-2r/a_0}) = 0`,
    calculation: String.raw`3p: (1\text{ rad}, 1\text{ ang}, 2\text{ tot}); \; 3d_{z^2}: (0\text{ rad}, 2\text{ cones}, 2\text{ tot}); \; 4f: (0\text{ rad}, 3\text{ ang}, 3\text{ tot}); \; \frac{d P_{1s}}{dr} \propto (2r - \frac{2r^2}{a_0})e^{-2r/a_0} = 0 \implies r = a_0`,
    result: '3p(1,1) | 3dz²(0,2) | 4f(0,3) | r_mp(1s) = a₀',
    unit: 'Nodes / Radius',
    keyTakeaway: 'Setting the radial derivative of r²|R₁ₛ|² to zero reproduces the first Bohr radius a₀ identically.',
  },
  {
    id: 'test-19',
    title: 'Orbital Angular Momentum $L$ Across 1s, 2p, 3d & 4f Subshells',
    module: 'Quantum Mechanical Model of Atom',
    given: String.raw`\text{Compare } L \text{ for } 3s,\; 3p,\; 3d,\; 4f`,
    formula: String.raw`L = \sqrt{l(l + 1)}\,\hbar`,
    calculation: String.raw`3s(l=0) = 0; \quad 3p(l=1) = \sqrt{2}\,\hbar; \quad 3d(l=2) = \sqrt{6}\,\hbar; \quad 4f(l=3) = \sqrt{12}\,\hbar = 2\sqrt{3}\,\hbar`,
    result: '0 | √2 ħ | √6 ħ | 2√3 ħ',
    unit: 'ħ',
    keyTakeaway: 'Quantum orbital angular momentum depends exclusively on azimuthal l and is completely independent of n.',
  },
  {
    id: 'test-20',
    title: 'Spin-Only Magnetic Moment Identification of Unknown Transition Ion',
    module: 'Quantum Mechanical Model of Atom',
    given: String.raw`\text{A } +2 \text{ ion of 3d metal shows } \mu = 5.92\,\mathrm{BM}\; (\text{vs } \text{Cr} \text{ atom and } \text{Fe}^{2+})`,
    formula: String.raw`\mu = \sqrt{u(u + 2)} = 5.92`,
    calculation: String.raw`u(u + 2) \approx 35 \implies u = 5\text{ unpaired electrons}; \text{ for } M^{2+}: 3d^5 \implies \text{neutral } [ \text{Ar} ] 3d^5 4s^2 \implies \text{Mn}^{2+} \; (Z=25); \quad \text{Cr}(Z=24, 3d^5 4s^1): u=6 \implies 6.93\,\mathrm{BM}`,
    result: 'Mn²⁺ ([Ar] 3d⁵) | Cr neutral: 6.93 BM',
    unit: 'BM',
    keyTakeaway: 'Match the integer digit of μ directly to unpaired u, then add back outer 4s² electrons to identify the neutral 3d element.',
  },
];

export const SEARCH_CHIPS: string[] = [
  'Thomson e/m_e',
  'Millikan q = ne',
  'Rutherford closest approach',
  'Rutherford scattering b',
  'atomic vs nuclear volume',
  'Planck E = h nu',
  'photon 1240 / lambda',
  'Wien displacement law',
  'Einstein photoelectric effect',
  'stopping potential Vs',
  'Rydberg spectrum R_H',
  'Lyman Balmer Paschen limits',
  'Bohr radius 0.529 n^2/Z',
  'Bohr speed 2.19e6 Z/n',
  'Bohr energy -13.6 Z^2/n^2',
  'virial theorem KE = -E',
  'ionization vs excitation',
  'emission lines N(N-1)/2',
  'reduced mass deuterium',
  'de Broglie 12.27/sqrt(V)',
  'standing waves 2 pi r = n lambda',
  'Davisson Germer Bragg',
  'Heisenberg h / 4 pi',
  'Schrödinger H psi = E psi',
  'radial probability 4 pi r^2',
  'shell capacity n^2 and 2n^2',
  'orbital L = sqrt(l(l+1)) hbar',
  'radial vs angular nodes',
  '3dz2 nodal cones',
  'Cr Cu Fe2+ spin moment mu',
];
