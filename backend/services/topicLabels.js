const EXACT_TOPIC_LABELS = {
  // Math Sets, Relations & Functions
  'set-operations-complement': 'Set operations and complements',
  'power-set-cardinality': 'Power set cardinality',
  'relation-reflexive-check': 'Checking reflexive relations',
  'venn-diagram-three-sets': 'Three-set Venn diagrams',
  'venn-diagram-two-sets': 'Two-set Venn diagrams',
  'function-injective-surjective': 'One-to-one and onto functions',
  'symmetric-difference-properties': 'Symmetric difference of sets',
  'cartesian-product-elements': 'Cartesian products and subset counting',
  'equivalence-classes-modulo': 'Equivalence classes and modular relations',
  'composite-function-domain': 'Domain of composite functions',
  'relation-count-reflexive': 'Counting reflexive relations',
  'transitive-relation-null': 'Transitivity and vacuous cases',
  'demorgans-laws-sets': "De Morgan's laws",
  'equivalence-relation-overlap': 'Intersection of equivalence relations',
  'function-total-onto-count': 'Counting onto functions',
  'relation-reflexive-symmetric-transitive-comb': 'Reflexive, symmetric & transitive relations',
  'fractional-part-range': 'Range of fractional part functions',
  'set-cardinality-power-inequality': 'Set cardinality inequalities',
  'domain-real-function': 'Domain of real functions',
  'roster-to-set-builder': 'Roster and set-builder notation',
  'proper-subsets-formula': 'Counting proper subsets',

  // Math core tricky slugs
  'inverse-trig-complex-eval': 'Telescoping inverse trigonometric sums',
  'trig-triple-angle-eval': 'Multiple-angle trigonometric identities',
  'shortest-distance-skew-eval': 'Shortest distance between skew lines',
  'plane-bisector-equations': 'Angle bisector planes',
  'plane-intersection-angle': 'Family of planes through an intersection line',
  'line-skew-intersection-proof': 'Intersection of lines in 3D',
  'line-reflection-complex': 'Foot of the perpendicular and reflections',
  'cramers-rule-system-infinite': 'Consistency of linear equations',
  'variance-combination-two-groups': 'Mean and variance calculations',
  'continuity-complex-piecewise': 'Continuity of piecewise functions',
  'derivative-second-implicit-trig': 'Second-order implicit differentiation',
  'area-parabola-line-intersection': 'Area bounded by curves',
  'diffeq-homogeneous-substitution-solve': 'Homogeneous differential equations',
  'diffeq-linear-x-independent': 'Linear differential equations in x',
  'vector-cross-product-area-parallelogram': 'Area of a parallelogram using cross product',
  'ap-two-sum-ratios': 'Ratio of terms from AP sum ratios',
  'ap-harmonic-mean-proof': 'Harmonic progression identities',
  'dictionary-rank-word': 'Dictionary rank of permutations',
  'complex-geometric-series': 'Sums of powers of i',
  'concurrency-lines-condition': 'Concurrency of straight lines',

  // Physics & Chem key slugs
  'si-base-units': 'SI base units and 2019 definitions',
  'significant-figures-counting': 'Counting significant figures',
  'principle-of-homogeneity': 'Dimensional homogeneity',
  'dimensional-formula': 'Dimensional formulae',
  'dimensional-analysis-application': 'Applications of dimensional analysis',
  'significant-figures-arithmetic': 'Significant figures in arithmetic',
  'error-propagation-product': 'Error propagation in products & quotients',
  'error-propagation-power': 'Error propagation with exponents',
  'vernier-calliper-reading': 'Vernier callipers and zero error',
  'screw-gauge-reading': 'Screw gauge and pitch measurements',
  'unit-conversion': 'SI and CGS unit conversion',
  'kirchhoffs-equation-enthalpy': "Kirchhoff's equation for reaction enthalpy",
  'gold-number-calculation': 'Gold number and protective colloids',
  'stoichiometry-mixed-carbonate': 'Gravimetric stoichiometry of carbonate mixtures',
  'resonance-stability-rules': 'Stability of resonance structures',
  'aromatic-resonance-energy': 'Resonance energy of aromatic systems',
  'substituted-phenol-acidity': 'Acidity of substituted phenols',
};

const TOKEN_OVERRIDES = {
  si: 'SI',
  cgs: 'CGS',
  ph: 'pH',
  pka: 'pKa',
  pkb: 'pKb',
  dna: 'DNA',
  rna: 'RNA',
  mrna: 'mRNA',
  trna: 'tRNA',
  rrna: 'rRNA',
  atp: 'ATP',
  adp: 'ADP',
  nadph: 'NADPH',
  nadh: 'NADH',
  emf: 'EMF',
  ac: 'AC',
  dc: 'DC',
  ucm: 'uniform circular motion',
  shm: 'SHM',
  tir: 'total internal reflection',
  vsepr: 'VSEPR',
  iupac: 'IUPAC',
  mot: 'molecular orbital theory',
  cft: 'crystal field theory',
  vbt: 'valence bond theory',
  ean: 'EAN',
  rms: 'RMS',
  lcr: 'LCR',
  rc: 'RC',
  lc: 'LC',
  em: 'EM',
  pn: 'p-n',
  npn: 'npn',
  ap: 'AP',
  gp: 'GP',
  hp: 'HP',
  am: 'AM',
  gm: 'GM',
  hm: 'HM',
  hcf: 'HCF',
  lcm: 'LCM',
  ksp: 'Ksp',
  keq: 'Keq',
  kp: 'Kp',
  kc: 'Kc',
  kh: 'KH',
  sn1: 'SN1',
  sn2: 'SN2',
  nmr: 'NMR',
  ir: 'IR',
  uv: 'UV',
  bod: 'BOD',
  cod: 'COD',
  ppm: 'ppm',
  hcp: 'HCP',
  ccp: 'CCP',
  fcc: 'FCC',
  bcc: 'BCC',
  cmc: 'CMC',
  ke: 'kinetic energy',
  pe: 'potential energy',
  com: 'centre of mass',
  cp: 'Cp',
  cv: 'Cv',
  cop: 'COP',
  '1d': '1D',
  '2d': '2D',
  '3d': '3D',
  nth: 'nth',
  vs: 'vs',
  of: 'of',
  in: 'in',
  to: 'to',
  and: 'and',
  or: 'or',
  for: 'for',
  with: 'with',
  by: 'by',
  on: 'on',
  at: 'at',
  demorgans: "De Morgan's",
  'de-morgans': "De Morgan's",
  kirchhoffs: "Kirchhoff's",
  cramers: "Cramer's",
  newtons: "Newton's",
  hookes: "Hooke's",
  bernoullis: "Bernoulli's",
  ohms: "Ohm's",
  faradays: "Faraday's",
  lenzs: "Lenz's",
  snells: "Snell's",
  boyles: "Boyle's",
  charles: "Charles's",
  henrys: "Henry's",
  raoults: "Raoult's",
  kohlrauschs: "Kohlrausch's",
  hesss: "Hess's",
  markovnikovs: "Markovnikov's",
  coulombs: "Coulomb's",
  gausss: "Gauss's",
  amperes: "Ampere's",
  keplers: "Kepler's",
  einsteins: "Einstein's",
  bohrs: "Bohr's",
  heisenbergs: "Heisenberg's",
  mendels: "Mendel's",
  nacl: 'NaCl',
  caco3: 'CaCO3',
  mgco3: 'MgCO3',
  nh3: 'NH3',
  nf3: 'NF3',
  sf4: 'SF4',
  sf6: 'SF6',
  hcl: 'HCl',
  hbr: 'HBr',
  h2o: 'H2O',
  co2: 'CO2',
  // Technical trailing tags to strip when forming readable labels
  eval: '',
  calc: '',
  check: '',
  comb: '',
};

const LOWERCASE_JOINERS = new Set(['and', 'of', 'in', 'to', 'vs', 'for', 'with', 'by', 'on', 'at', 'or']);

const PRESERVE_EXACT_CASE = new Set(['ph', 'pka', 'pkb', 'mrna', 'trna', 'rrna', 'ppm']);

function formatTopicLabel(topicId) {
  if (!topicId || typeof topicId !== 'string') return 'General concepts';
  const normalized = topicId.trim();
  if (!normalized || normalized.toLowerCase() === 'general') return 'General concepts';
  const key = normalized.toLowerCase();
  if (EXACT_TOPIC_LABELS[key]) return EXACT_TOPIC_LABELS[key];

  // Clean raw spaced titles as well as hyphen/underscore slugs
  const rawTokens = normalized.replace(/[_/]+/g, ' ').replace(/-/g, ' ').trim().split(/\s+/);
  const formattedTokens = [];
  for (let i = 0; i < rawTokens.length; i++) {
    const raw = rawTokens[i];
    const lower = raw.toLowerCase();
    if (Object.prototype.hasOwnProperty.call(TOKEN_OVERRIDES, lower)) {
      const replacement = TOKEN_OVERRIDES[lower];
      if (!replacement) continue; // skip noisy technical suffixes like "-eval"
      if (i === 0 && /^[a-z]/.test(replacement) && !PRESERVE_EXACT_CASE.has(lower)) {
        formattedTokens.push(replacement.charAt(0).toUpperCase() + replacement.slice(1));
      } else {
        formattedTokens.push(replacement);
      }
      continue;
    }
    if (i > 0 && LOWERCASE_JOINERS.has(lower)) {
      formattedTokens.push(lower);
    } else {
      formattedTokens.push(lower.charAt(0).toUpperCase() + lower.slice(1));
    }
  }
  const joined = formattedTokens.join(' ').trim();
  return joined || 'General concepts';
}

module.exports = {
  EXACT_TOPIC_LABELS,
  formatTopicLabel,
};
