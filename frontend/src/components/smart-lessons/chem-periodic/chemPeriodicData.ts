export type ChemCh3Group =
  | 'Part A · Table & Blocks'
  | 'Part B · Core Atomic Trends'
  | 'Part C · Valency & Exceptions';

export interface ChemCh3ModuleMeta {
  id: string;
  moduleNumber: number;
  slug: string;
  shortTitle: string;
  title: string;
  subtitle: string;
  group: ChemCh3Group;
  readTimeMinutes: number;
}

export const CHEM_CH3_MODULES: ChemCh3ModuleMeta[] = [
  {
    id: 'm01-historical',
    moduleNumber: 1,
    slug: 'genesis-periodic-classification',
    shortTitle: 'Historical Classification',
    title: 'Genesis of Periodic Classification',
    subtitle: "Early metals vs. nonmetals, Döbereiner's triads, Newlands' octaves, Lothar Meyer, Mendeleev's gaps & anomalies, and Moseley's X-ray law.",
    group: 'Part A · Table & Blocks',
    readTimeMinutes: 13,
  },
  {
    id: 'm02-modern-table',
    moduleNumber: 2,
    slug: 'modern-periodic-law-table',
    shortTitle: 'Modern Periodic Table',
    title: 'Modern Periodic Law and the Present Periodic Table',
    subtitle: 'Atomic-number periodicity, 7 periods and 18 groups, families, metalloid boundary, hydrogen/helium anomalies, and detached f-block convention.',
    group: 'Part A · Table & Blocks',
    readTimeMinutes: 13,
  },
  {
    id: 'm03-config-position',
    moduleNumber: 3,
    slug: 'electronic-configuration-position',
    shortTitle: 'Electronic Configuration',
    title: 'Electronic Configuration and Position of Elements',
    subtitle: 'Connecting Chapter 2 configurations to period, group, and block prediction—and handling exceptions like helium and palladium.',
    group: 'Part A · Table & Blocks',
    readTimeMinutes: 12,
  },
  {
    id: 'm04-blocks',
    moduleNumber: 4,
    slug: 'spdf-block-elements',
    shortTitle: 'Element Blocks',
    title: 's-, p-, d- and f-Block Elements',
    subtitle: 'Valence-subshell capacities (2, 6, 10, 14), main-group elements, d-block vs. true transition definition (Zn/Cd/Hg), and inner transition series.',
    group: 'Part A · Table & Blocks',
    readTimeMinutes: 12,
  },
  {
    id: 'm05-zeff',
    moduleNumber: 5,
    slug: 'shielding-penetration-zeff',
    shortTitle: 'Effective Nuclear Charge',
    title: 'Shielding, Penetration and Effective Nuclear Charge',
    subtitle: 'Coulomb attraction vs. electronic repulsion, incomplete same-shell screening, s > p > d > f orbital penetration, and Z_eff ≈ Z − S.',
    group: 'Part B · Core Atomic Trends',
    readTimeMinutes: 14,
  },
  {
    id: 'm06-radii',
    moduleNumber: 6,
    slug: 'atomic-ionic-radii',
    shortTitle: 'Atomic & Ionic Size',
    title: 'Atomic Radius, Ionic Radius and Isoelectronic Species',
    subtitle: 'Covalent, metallic, and van der Waals radius conventions; cation contraction & anion expansion; isoelectronic size contraction; lanthanoid contraction.',
    group: 'Part B · Core Atomic Trends',
    readTimeMinutes: 14,
  },
  {
    id: 'm07-ionization',
    moduleNumber: 7,
    slug: 'ionization-enthalpy',
    shortTitle: 'Ionization Enthalpy',
    title: 'Ionization Enthalpy and Successive Ionizations',
    subtitle: 'Endothermic electron removal, penetration & pairing exceptions (Be > B, N > O, Mg > Al, P > S), and large shell-core successive IE jumps.',
    group: 'Part B · Core Atomic Trends',
    readTimeMinutes: 15,
  },
  {
    id: 'm08-electron-gain',
    moduleNumber: 8,
    slug: 'electron-gain-enthalpy',
    shortTitle: 'Electron Gain',
    title: 'Electron Gain Enthalpy',
    subtitle: 'Exothermic vs. endothermic attachment, EA vs. Δ_egH sign conventions, Cl < F & S < O compactness anomalies, Group 2/15/18 barriers, and Δ_egH₂ > 0.',
    group: 'Part B · Core Atomic Trends',
    readTimeMinutes: 14,
  },
  {
    id: 'm09-electronegativity',
    moduleNumber: 9,
    slug: 'electronegativity-trends',
    shortTitle: 'Electronegativity',
    title: 'Electronegativity and Periodic Trends',
    subtitle: 'Shared bond-electron attraction, Pauling vs. Mulliken & Allred-Rochow scales, Δχ bond polarity, and distinguishing χ from IE and Δ_egH.',
    group: 'Part C · Valency & Exceptions',
    readTimeMinutes: 12,
  },
  {
    id: 'm10-valency',
    moduleNumber: 10,
    slug: 'valency-oxidation-states',
    shortTitle: 'Valency',
    title: 'Valency and Oxidation States',
    subtitle: 'Valence-electron counts vs. unsigned valency vs. signed oxidation state, transition-metal multiplicity, and the heavy p-block inert pair effect.',
    group: 'Part C · Valency & Exceptions',
    readTimeMinutes: 13,
  },
  {
    id: 'm11-reactivity',
    moduleNumber: 11,
    slug: 'metallic-character-reactivity',
    shortTitle: 'Chemical Properties',
    title: 'Metallic Character, Nonmetallic Character and Reactivity',
    subtitle: 'Electropositive vs. electronegative character, Group 1 & Group 17 reactivity drivers, Period 3 oxide acid-base shift (basic → amphoteric → acidic).',
    group: 'Part C · Valency & Exceptions',
    readTimeMinutes: 13,
  },
  {
    id: 'm12-exceptions',
    moduleNumber: 12,
    slug: 'anomalous-behaviour-integrated-trends',
    shortTitle: 'Trend Exceptions',
    title: 'Anomalous Behaviour and Integrated Periodic Trends',
    subtitle: 'Second-period anomalies (absent 2d, high charge density), Li–Mg / Be–Al / B–Si diagonal pairs, lanthanoid contraction, and multi-factor prediction.',
    group: 'Part C · Valency & Exceptions',
    readTimeMinutes: 14,
  },
];

export const CONCEPTS = CHEM_CH3_MODULES;
