// ============================================================================
// Validated 118-Element Periodic Registry (Z = 1 to 118)
// Uses verified IUPAC names/symbols, CIAAW standard atomic weights (or bracketed
// most-stable isotope mass numbers where no standard atomic weight exists),
// NCERT/NIST first ionization enthalpies, signed NCERT electron gain enthalpies,
// and standard Pauling electronegativities. Missing values stay strictly null.
// ============================================================================

export type PeriodicBlock = 's' | 'p' | 'd' | 'f';

export type ElementCategory =
  | 'alkali_metal'
  | 'alkaline_earth'
  | 'transition_metal'
  | 'post_transition'
  | 'metalloid'
  | 'reactive_nonmetal'
  | 'noble_gas'
  | 'lanthanoid'
  | 'actinoid';

export interface ElementRecord118 {
  z: number;
  symbol: string;
  name: string;
  period: number;
  group: number | null; // null only inside detached f-block strip; table renders 1..18 + detached 57-71 / 89-103
  fCol?: number; // 1..15 position inside detached Lanthanoid / Actinoid row
  block: PeriodicBlock;
  category: ElementCategory;
  atomicWeight: number | null; // standard/abridged atomic weight; null when radioactive with no standard terrestrial weight
  massNumberFallback?: number; // rendered in brackets [A] when atomicWeight is null
  config: string; // observed ground-state electronic configuration
  covRadiusPm: number | null; // single-bond covalent radius (Pyykko / Cordero conventions)
  ie1KjMol: number | null; // first ionization enthalpy (kJ/mol)
  egH1KjMol: number | null; // signed first electron gain enthalpy (kJ/mol; <0 exothermic)
  paulingEN: number | null; // dimensionless Pauling electronegativity (never 0 for missing noble gases)
  commonOxStates: number[];
  isPredictedData?: boolean;
  classificationNote?: string;
}

// Tuple format kept clean & readable for Z = 1..118:
// [z, symbol, name, period, group, block, category, weight, fallbackA, config, rCovPm, ie1, egH1, paulingEN, oxStates, fCol?, note?]
type RawEl = [
  number, string, string, number, number | null, PeriodicBlock, ElementCategory,
  number | null, number | undefined, string,
  number | null, number | null, number | null, number | null, number[],
  number?, string?
];

const RAW_ELEMENTS: RawEl[] = [
  // Period 1
  [1, 'H', 'Hydrogen', 1, 1, 's', 'reactive_nonmetal', 1.008, undefined, '1s¹', 31, 1312, -73, 2.20, [-1, 1], undefined, 'Unique 1s¹ position: shares +1 reactivity similarities with Group 1 and −1/diatomic behaviour with Group 17.'],
  [2, 'He', 'Helium', 1, 18, 's', 'noble_gas', 4.0026, undefined, '1s²', 28, 2372, 48, null, [0], undefined, 'Electronically s-type (1s²), yet chemically placed in Group 18 due to its closed valence shell and inertness.'],

  // Period 2
  [3, 'Li', 'Lithium', 2, 1, 's', 'alkali_metal', 6.94, undefined, '[He] 2s¹', 128, 520, -60, 0.98, [1]],
  [4, 'Be', 'Beryllium', 2, 2, 's', 'alkaline_earth', 9.0122, undefined, '[He] 2s²', 96, 899, 66, 1.57, [2]],
  [5, 'B', 'Boron', 2, 13, 'p', 'metalloid', 10.81, undefined, '[He] 2s² 2p¹', 84, 801, -27, 2.04, [3]],
  [6, 'C', 'Carbon', 2, 14, 'p', 'reactive_nonmetal', 12.011, undefined, '[He] 2s² 2p²', 76, 1086, -122, 2.55, [-4, 2, 4]],
  [7, 'N', 'Nitrogen', 2, 15, 'p', 'reactive_nonmetal', 14.007, undefined, '[He] 2s² 2p³', 71, 1402, 31, 3.04, [-3, 3, 5]],
  [8, 'O', 'Oxygen', 2, 16, 'p', 'reactive_nonmetal', 15.999, undefined, '[He] 2s² 2p⁴', 66, 1314, -141, 3.44, [-2, -1, 2]],
  [9, 'F', 'Fluorine', 2, 17, 'p', 'reactive_nonmetal', 18.998, undefined, '[He] 2s² 2p⁵', 57, 1681, -328, 3.98, [-1]],
  [10, 'Ne', 'Neon', 2, 18, 'p', 'noble_gas', 20.180, undefined, '[He] 2s² 2p⁶', 58, 2081, 116, null, [0]],

  // Period 3
  [11, 'Na', 'Sodium', 3, 1, 's', 'alkali_metal', 22.990, undefined, '[Ne] 3s¹', 166, 496, -53, 0.93, [1]],
  [12, 'Mg', 'Magnesium', 3, 2, 's', 'alkaline_earth', 24.305, undefined, '[Ne] 3s²', 141, 738, 67, 1.31, [2]],
  [13, 'Al', 'Aluminium', 3, 13, 'p', 'post_transition', 26.982, undefined, '[Ne] 3s² 3p¹', 121, 578, -42, 1.61, [3]],
  [14, 'Si', 'Silicon', 3, 14, 'p', 'metalloid', 28.085, undefined, '[Ne] 3s² 3p²', 111, 786, -134, 1.90, [-4, 4]],
  [15, 'P', 'Phosphorus', 3, 15, 'p', 'reactive_nonmetal', 30.974, undefined, '[Ne] 3s² 3p³', 107, 1012, -72, 2.19, [-3, 3, 5]],
  [16, 'S', 'Sulfur', 3, 16, 'p', 'reactive_nonmetal', 32.06, undefined, '[Ne] 3s² 3p⁴', 105, 1000, -200, 2.58, [-2, 4, 6]],
  [17, 'Cl', 'Chlorine', 3, 17, 'p', 'reactive_nonmetal', 35.45, undefined, '[Ne] 3s² 3p⁵', 102, 1251, -349, 3.16, [-1, 1, 3, 5, 7]],
  [18, 'Ar', 'Argon', 3, 18, 'p', 'noble_gas', 39.95, undefined, '[Ne] 3s² 3p⁶', 106, 1521, 96, null, [0]],

  // Period 4
  [19, 'K', 'Potassium', 4, 1, 's', 'alkali_metal', 39.098, undefined, '[Ar] 4s¹', 203, 419, -48, 0.82, [1]],
  [20, 'Ca', 'Calcium', 4, 2, 's', 'alkaline_earth', 40.078, undefined, '[Ar] 4s²', 176, 590, -2, 1.00, [2]],
  [21, 'Sc', 'Scandium', 4, 3, 'd', 'transition_metal', 44.956, undefined, '[Ar] 3d¹ 4s²', 170, 633, -18, 1.36, [3]],
  [22, 'Ti', 'Titanium', 4, 4, 'd', 'transition_metal', 47.867, undefined, '[Ar] 3d² 4s²', 160, 659, -8, 1.54, [2, 3, 4]],
  [23, 'V', 'Vanadium', 4, 5, 'd', 'transition_metal', 50.942, undefined, '[Ar] 3d³ 4s²', 153, 651, -51, 1.63, [2, 3, 4, 5]],
  [24, 'Cr', 'Chromium', 4, 6, 'd', 'transition_metal', 51.996, undefined, '[Ar] 3d⁵ 4s¹', 139, 653, -64, 1.66, [2, 3, 6]],
  [25, 'Mn', 'Manganese', 4, 7, 'd', 'transition_metal', 54.938, undefined, '[Ar] 3d⁵ 4s²', 139, 717, 0, 1.55, [2, 4, 7]],
  [26, 'Fe', 'Iron', 4, 8, 'd', 'transition_metal', 55.845, undefined, '[Ar] 3d⁶ 4s²', 132, 762, -16, 1.83, [2, 3]],
  [27, 'Co', 'Cobalt', 4, 9, 'd', 'transition_metal', 58.933, undefined, '[Ar] 3d⁷ 4s²', 126, 760, -64, 1.88, [2, 3]],
  [28, 'Ni', 'Nickel', 4, 10, 'd', 'transition_metal', 58.693, undefined, '[Ar] 3d⁸ 4s²', 124, 737, -112, 1.91, [2]],
  [29, 'Cu', 'Copper', 4, 11, 'd', 'transition_metal', 63.546, undefined, '[Ar] 3d¹⁰ 4s¹', 132, 745, -118, 1.90, [1, 2]],
  [30, 'Zn', 'Zinc', 4, 12, 'd', 'transition_metal', 65.38, undefined, '[Ar] 3d¹⁰ 4s²', 122, 906, 0, 1.65, [2], undefined, 'd-block element with filled 3d¹⁰ in both Zn atom and Zn²⁺ ion; conventionally not a transition element.'],
  [31, 'Ga', 'Gallium', 4, 13, 'p', 'post_transition', 69.723, undefined, '[Ar] 3d¹⁰ 4s² 4p¹', 122, 579, -41, 1.81, [3]],
  [32, 'Ge', 'Germanium', 4, 14, 'p', 'metalloid', 72.630, undefined, '[Ar] 3d¹⁰ 4s² 4p²', 120, 762, -119, 2.01, [2, 4]],
  [33, 'As', 'Arsenic', 4, 15, 'p', 'metalloid', 74.922, undefined, '[Ar] 3d¹⁰ 4s² 4p³', 119, 947, -78, 2.18, [-3, 3, 5]],
  [34, 'Se', 'Selenium', 4, 16, 'p', 'reactive_nonmetal', 78.971, undefined, '[Ar] 3d¹⁰ 4s² 4p⁴', 120, 941, -195, 2.55, [-2, 4, 6]],
  [35, 'Br', 'Bromine', 4, 17, 'p', 'reactive_nonmetal', 79.904, undefined, '[Ar] 3d¹⁰ 4s² 4p⁵', 120, 1140, -325, 2.96, [-1, 1, 5]],
  [36, 'Kr', 'Krypton', 4, 18, 'p', 'noble_gas', 83.798, undefined, '[Ar] 3d¹⁰ 4s² 4p⁶', 116, 1351, 96, 3.00, [0, 2]],

  // Period 5
  [37, 'Rb', 'Rubidium', 5, 1, 's', 'alkali_metal', 85.468, undefined, '[Kr] 5s¹', 220, 403, -47, 0.82, [1]],
  [38, 'Sr', 'Strontium', 5, 2, 's', 'alkaline_earth', 87.62, undefined, '[Kr] 5s²', 195, 550, -5, 0.95, [2]],
  [39, 'Y', 'Yttrium', 5, 3, 'd', 'transition_metal', 88.906, undefined, '[Kr] 4d¹ 5s²', 190, 600, -30, 1.22, [3]],
  [40, 'Zr', 'Zirconium', 5, 4, 'd', 'transition_metal', 91.224, undefined, '[Kr] 4d² 5s²', 175, 640, -41, 1.33, [4]],
  [41, 'Nb', 'Niobium', 5, 5, 'd', 'transition_metal', 92.906, undefined, '[Kr] 4d⁴ 5s¹', 164, 652, -86, 1.60, [5]],
  [42, 'Mo', 'Molybdenum', 5, 6, 'd', 'transition_metal', 95.95, undefined, '[Kr] 4d⁵ 5s¹', 154, 684, -72, 2.16, [4, 6]],
  [43, 'Tc', 'Technetium', 5, 7, 'd', 'transition_metal', null, 98, '[Kr] 4d⁵ 5s²', 147, 702, -53, 1.90, [4, 7]],
  [44, 'Ru', 'Ruthenium', 5, 8, 'd', 'transition_metal', 101.07, undefined, '[Kr] 4d⁷ 5s¹', 146, 710, -101, 2.20, [3, 4, 8]],
  [45, 'Rh', 'Rhodium', 5, 9, 'd', 'transition_metal', 102.91, undefined, '[Kr] 4d⁸ 5s¹', 142, 720, -110, 2.28, [3]],
  [46, 'Pd', 'Palladium', 5, 10, 'd', 'transition_metal', 106.42, undefined, '[Kr] 4d¹⁰', 139, 804, -54, 2.20, [2, 4], undefined, 'Ground state [Kr] 4d¹⁰ has zero 5s electrons yet belongs to Period 5, Group 10, d-block.'],
  [47, 'Ag', 'Silver', 5, 11, 'd', 'transition_metal', 107.87, undefined, '[Kr] 4d¹⁰ 5s¹', 145, 731, -126, 1.93, [1]],
  [48, 'Cd', 'Cadmium', 5, 12, 'd', 'transition_metal', 112.41, undefined, '[Kr] 4d¹⁰ 5s²', 144, 868, 0, 1.69, [2], undefined, 'Filled 4d¹⁰ in both atom and Cd²⁺ ion; d-block non-transition under elementary definition.'],
  [49, 'In', 'Indium', 5, 13, 'p', 'post_transition', 114.82, undefined, '[Kr] 4d¹⁰ 5s² 5p¹', 142, 558, -29, 1.78, [3]],
  [50, 'Sn', 'Tin', 5, 14, 'p', 'post_transition', 118.71, undefined, '[Kr] 4d¹⁰ 5s² 5p²', 139, 709, -107, 1.96, [2, 4]],
  [51, 'Sb', 'Antimony', 5, 15, 'p', 'metalloid', 121.76, undefined, '[Kr] 4d¹⁰ 5s² 5p³', 139, 834, -103, 2.05, [-3, 3, 5]],
  [52, 'Te', 'Tellurium', 5, 16, 'p', 'metalloid', 127.60, undefined, '[Kr] 4d¹⁰ 5s² 5p⁴', 138, 869, -190, 2.10, [-2, 4, 6]],
  [53, 'I', 'Iodine', 5, 17, 'p', 'reactive_nonmetal', 126.90, undefined, '[Kr] 4d¹⁰ 5s² 5p⁵', 139, 1008, -295, 2.66, [-1, 1, 5, 7]],
  [54, 'Xe', 'Xenon', 5, 18, 'p', 'noble_gas', 131.29, undefined, '[Kr] 4d¹⁰ 5s² 5p⁶', 140, 1170, 77, 2.60, [0, 2, 4, 6]],

  // Period 6 (Main + Detached Lanthanoids 57-71)
  [55, 'Cs', 'Cesium', 6, 1, 's', 'alkali_metal', 132.91, undefined, '[Xe] 6s¹', 244, 376, -46, 0.79, [1]],
  [56, 'Ba', 'Barium', 6, 2, 's', 'alkaline_earth', 137.33, undefined, '[Xe] 6s²', 215, 503, -14, 0.89, [2]],
  [57, 'La', 'Lanthanum', 6, null, 'f', 'lanthanoid', 138.91, undefined, '[Xe] 5d¹ 6s²', 207, 538, -45, 1.10, [3], 1, 'Placed in f-block Period 6 series strip (some tables anchor La/Ac in Group 3; conventional series starts La→Lu).'],
  [58, 'Ce', 'Cerium', 6, null, 'f', 'lanthanoid', 140.12, undefined, '[Xe] 4f¹ 5d¹ 6s²', 204, 534, -55, 1.12, [3, 4], 2],
  [59, 'Pr', 'Praseodymium', 6, null, 'f', 'lanthanoid', 140.91, undefined, '[Xe] 4f³ 6s²', 203, 527, null, 1.13, [3], 3],
  [60, 'Nd', 'Neodymium', 6, null, 'f', 'lanthanoid', 144.24, undefined, '[Xe] 4f⁴ 6s²', 201, 533, null, 1.14, [3], 4],
  [61, 'Pm', 'Promethium', 6, null, 'f', 'lanthanoid', null, 145, '[Xe] 4f⁵ 6s²', 199, 540, null, 1.13, [3], 5],
  [62, 'Sm', 'Samarium', 6, null, 'f', 'lanthanoid', 150.36, undefined, '[Xe] 4f⁶ 6s²', 198, 545, null, 1.17, [2, 3], 6],
  [63, 'Eu', 'Europium', 6, null, 'f', 'lanthanoid', 151.96, undefined, '[Xe] 4f⁷ 6s²', 198, 547, null, 1.20, [2, 3], 7],
  [64, 'Gd', 'Gadolinium', 6, null, 'f', 'lanthanoid', 157.25, undefined, '[Xe] 4f⁷ 5d¹ 6s²', 196, 593, null, 1.20, [3], 8],
  [65, 'Tb', 'Terbium', 6, null, 'f', 'lanthanoid', 158.93, undefined, '[Xe] 4f⁹ 6s²', 194, 566, null, 1.20, [3], 9],
  [66, 'Dy', 'Dysprosium', 6, null, 'f', 'lanthanoid', 162.50, undefined, '[Xe] 4f¹⁰ 6s²', 192, 573, null, 1.22, [3], 10],
  [67, 'Ho', 'Holmium', 6, null, 'f', 'lanthanoid', 164.93, undefined, '[Xe] 4f¹¹ 6s²', 192, 581, null, 1.23, [3], 11],
  [68, 'Er', 'Erbium', 6, null, 'f', 'lanthanoid', 167.26, undefined, '[Xe] 4f¹² 6s²', 189, 589, null, 1.24, [3], 12],
  [69, 'Tm', 'Thulium', 6, null, 'f', 'lanthanoid', 168.93, undefined, '[Xe] 4f¹³ 6s²', 190, 597, null, 1.25, [3], 13],
  [70, 'Yb', 'Ytterbium', 6, null, 'f', 'lanthanoid', 173.05, undefined, '[Xe] 4f¹⁴ 6s²', 187, 603, null, 1.10, [2, 3], 14],
  [71, 'Lu', 'Lutetium', 6, null, 'f', 'lanthanoid', 174.97, undefined, '[Xe] 4f¹⁴ 5d¹ 6s²', 187, 524, null, 1.27, [3], 15],
  [72, 'Hf', 'Hafnium', 6, 4, 'd', 'transition_metal', 178.49, undefined, '[Xe] 4f¹⁴ 5d² 6s²', 175, 659, null, 1.30, [4]],
  [73, 'Ta', 'Tantalum', 6, 5, 'd', 'transition_metal', 180.95, undefined, '[Xe] 4f¹⁴ 5d³ 6s²', 170, 761, -31, 1.50, [5]],
  [74, 'W', 'Tungsten', 6, 6, 'd', 'transition_metal', 183.84, undefined, '[Xe] 4f¹⁴ 5d⁴ 6s²', 162, 770, -79, 2.36, [4, 6]],
  [75, 'Re', 'Rhenium', 6, 7, 'd', 'transition_metal', 186.21, undefined, '[Xe] 4f¹⁴ 5d⁵ 6s²', 151, 760, -14, 1.90, [4, 7]],
  [76, 'Os', 'Osmium', 6, 8, 'd', 'transition_metal', 190.23, undefined, '[Xe] 4f¹⁴ 5d⁶ 6s²', 144, 840, -106, 2.20, [4, 8]],
  [77, 'Ir', 'Iridium', 6, 9, 'd', 'transition_metal', 192.22, undefined, '[Xe] 4f¹⁴ 5d⁷ 6s²', 141, 880, -151, 2.20, [3, 4]],
  [78, 'Pt', 'Platinum', 6, 10, 'd', 'transition_metal', 195.08, undefined, '[Xe] 4f¹⁴ 5d⁹ 6s¹', 136, 870, -205, 2.28, [2, 4]],
  [79, 'Au', 'Gold', 6, 11, 'd', 'transition_metal', 196.97, undefined, '[Xe] 4f¹⁴ 5d¹⁰ 6s¹', 136, 890, -223, 2.54, [1, 3]],
  [80, 'Hg', 'Mercury', 6, 12, 'd', 'transition_metal', 200.59, undefined, '[Xe] 4f¹⁴ 5d¹⁰ 6s²', 132, 1007, 0, 2.00, [1, 2], undefined, 'Filled 5d¹⁰ in atom and Hg²⁺; classified d-block non-transition under elementary definition.'],
  [81, 'Tl', 'Thallium', 6, 13, 'p', 'post_transition', 204.38, undefined, '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p¹', 145, 589, -19, 1.62, [1, 3]],
  [82, 'Pb', 'Lead', 6, 14, 'p', 'post_transition', 207.2, undefined, '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p²', 146, 716, -35, 2.33, [2, 4]],
  [83, 'Bi', 'Bismuth', 6, 15, 'p', 'post_transition', 208.98, undefined, '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p³', 148, 703, -91, 2.02, [3, 5]],
  [84, 'Po', 'Polonium', 6, 16, 'p', 'post_transition', null, 209, '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁴', 140, 812, -183, 2.00, [2, 4]],
  [85, 'At', 'Astatine', 6, 17, 'p', 'metalloid', null, 210, '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁵', 150, 899, -270, 2.20, [-1, 1]],
  [86, 'Rn', 'Radon', 6, 18, 'p', 'noble_gas', null, 222, '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁶', 150, 1037, 68, null, [0, 2]],

  // Period 7 (Main + Detached Actinoids 89-103)
  [87, 'Fr', 'Francium', 7, 1, 's', 'alkali_metal', null, 223, '[Rn] 7s¹', 260, 380, -44, 0.70, [1]],
  [88, 'Ra', 'Radium', 7, 2, 's', 'alkaline_earth', null, 226, '[Rn] 7s²', 221, 509, null, 0.90, [2]],
  [89, 'Ac', 'Actinium', 7, null, 'f', 'actinoid', null, 227, '[Rn] 6d¹ 7s²', 215, 499, null, 1.10, [3], 1],
  [90, 'Th', 'Thorium', 7, null, 'f', 'actinoid', 232.04, undefined, '[Rn] 6d² 7s²', 206, 587, null, 1.30, [4], 2],
  [91, 'Pa', 'Protactinium', 7, null, 'f', 'actinoid', 231.04, undefined, '[Rn] 5f² 6d¹ 7s²', 200, 568, null, 1.50, [5], 3],
  [92, 'U', 'Uranium', 7, null, 'f', 'actinoid', 238.03, undefined, '[Rn] 5f³ 6d¹ 7s²', 196, 598, null, 1.38, [4, 6], 4],
  [93, 'Np', 'Neptunium', 7, null, 'f', 'actinoid', null, 237, '[Rn] 5f⁴ 6d¹ 7s²', 190, 605, null, 1.36, [3, 4, 5, 6], 5],
  [94, 'Pu', 'Plutonium', 7, null, 'f', 'actinoid', null, 244, '[Rn] 5f⁶ 7s²', 187, 585, null, 1.28, [3, 4, 5, 6], 6],
  [95, 'Am', 'Americium', 7, null, 'f', 'actinoid', null, 243, '[Rn] 5f⁷ 7s²', 180, 578, null, 1.30, [3, 4], 7],
  [96, 'Cm', 'Curium', 7, null, 'f', 'actinoid', null, 247, '[Rn] 5f⁷ 6d¹ 7s²', 169, 581, null, 1.30, [3], 8],
  [97, 'Bk', 'Berkelium', 7, null, 'f', 'actinoid', null, 247, '[Rn] 5f⁹ 7s²', null, 601, null, 1.30, [3, 4], 9],
  [98, 'Cf', 'Californium', 7, null, 'f', 'actinoid', null, 251, '[Rn] 5f¹⁰ 7s²', null, 608, null, 1.30, [3], 10],
  [99, 'Es', 'Einsteinium', 7, null, 'f', 'actinoid', null, 252, '[Rn] 5f¹¹ 7s²', null, 619, null, 1.30, [3], 11],
  [100, 'Fm', 'Fermium', 7, null, 'f', 'actinoid', null, 257, '[Rn] 5f¹² 7s²', null, 627, null, 1.30, [3], 12],
  [101, 'Md', 'Mendelevium', 7, null, 'f', 'actinoid', null, 258, '[Rn] 5f¹³ 7s²', null, 635, null, 1.30, [2, 3], 13],
  [102, 'No', 'Nobelium', 7, null, 'f', 'actinoid', null, 259, '[Rn] 5f¹⁴ 7s²', null, 642, null, 1.30, [2, 3], 14],
  [103, 'Lr', 'Lawrencium', 7, null, 'f', 'actinoid', null, 266, '[Rn] 5f¹⁴ 7s² 7p¹', null, 470, null, 1.30, [3], 15],
  [104, 'Rf', 'Rutherfordium', 7, 4, 'd', 'transition_metal', null, 267, '[Rn] 5f¹⁴ 6d² 7s²', null, 580, null, null, [4]],
  [105, 'Db', 'Dubnium', 7, 5, 'd', 'transition_metal', null, 268, '[Rn] 5f¹⁴ 6d³ 7s²', null, null, null, null, [5]],
  [106, 'Sg', 'Seaborgium', 7, 6, 'd', 'transition_metal', null, 269, '[Rn] 5f¹⁴ 6d⁴ 7s²', null, null, null, null, [6]],
  [107, 'Bh', 'Bohrium', 7, 7, 'd', 'transition_metal', null, 270, '[Rn] 5f¹⁴ 6d⁵ 7s²', null, null, null, null, [7]],
  [108, 'Hs', 'Hassium', 7, 8, 'd', 'transition_metal', null, 277, '[Rn] 5f¹⁴ 6d⁶ 7s²', null, null, null, null, [8]],
  [109, 'Mt', 'Meitnerium', 7, 9, 'd', 'transition_metal', null, 278, '[Rn] 5f¹⁴ 6d⁷ 7s²', null, null, null, null, []],
  [110, 'Ds', 'Darmstadtium', 7, 10, 'd', 'transition_metal', null, 281, '[Rn] 5f¹⁴ 6d⁸ 7s²', null, null, null, null, []],
  [111, 'Rg', 'Roentgenium', 7, 11, 'd', 'transition_metal', null, 282, '[Rn] 5f¹⁴ 6d⁹ 7s²', null, null, null, null, []],
  [112, 'Cn', 'Copernicium', 7, 12, 'd', 'transition_metal', null, 285, '[Rn] 5f¹⁴ 6d¹⁰ 7s²', null, null, null, null, []],
  [113, 'Nh', 'Nihonium', 7, 13, 'p', 'post_transition', null, 286, '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p¹', null, null, null, null, []],
  [114, 'Fl', 'Flerovium', 7, 14, 'p', 'post_transition', null, 289, '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p²', null, null, null, null, []],
  [115, 'Mc', 'Moscovium', 7, 15, 'p', 'post_transition', null, 290, '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p³', null, null, null, null, []],
  [116, 'Lv', 'Livermorium', 7, 16, 'p', 'post_transition', null, 293, '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁴', null, null, null, null, []],
  [117, 'Ts', 'Tennessine', 7, 17, 'p', 'post_transition', null, 294, '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁵', null, null, null, null, []],
  [118, 'Og', 'Oganesson', 7, 18, 'p', 'noble_gas', null, 294, '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁶', null, null, null, null, []],
];

export const ELEMENTS_118: ElementRecord118[] = RAW_ELEMENTS.map((r) => ({
  z: r[0],
  symbol: r[1],
  name: r[2],
  period: r[3],
  group: r[4],
  block: r[5],
  category: r[6],
  atomicWeight: r[7],
  massNumberFallback: r[8],
  config: r[9],
  covRadiusPm: r[10],
  ie1KjMol: r[11],
  egH1KjMol: r[12],
  paulingEN: r[13],
  commonOxStates: r[14],
  fCol: r[15],
  classificationNote: r[16],
}));

export const ELEMENT_BY_Z: Record<number, ElementRecord118> = Object.fromEntries(
  ELEMENTS_118.map((el) => [el.z, el])
);

export const ELEMENT_BY_SYMBOL: Record<string, ElementRecord118> = Object.fromEntries(
  ELEMENTS_118.map((el) => [el.symbol, el])
);

export const PERIOD_LENGTHS: Record<number, number> = {
  1: 2,
  2: 8,
  3: 8,
  4: 18,
  5: 18,
  6: 32,
  7: 32,
};

// Verified NIST successive ionization enthalpies (kJ/mol)
export const SUCCESSIVE_IE_DATA: Record<number, number[]> = {
  3: [520, 7298, 11815], // Li: big jump after 1
  4: [899, 1757, 14849, 21007], // Be: big jump after 2
  6: [1086, 2353, 4620, 6223, 37831], // C: big jump after 4
  11: [496, 4562, 6910, 9543], // Na: big jump after 1
  12: [738, 1451, 7733, 10543], // Mg: big jump after 2
  13: [578, 1817, 2745, 11577], // Al: big jump after 3
  19: [419, 3052, 4420, 5877], // K: big jump after 1
  20: [590, 1145, 4912, 6491], // Ca: big jump after 2
};
