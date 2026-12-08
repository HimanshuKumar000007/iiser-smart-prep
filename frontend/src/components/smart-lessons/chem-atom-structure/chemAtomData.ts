export type ChemCh2Group =
  | 'Part A · Foundations & Radiation'
  | 'Part B · Spectra & Bohr Atom'
  | 'Part C · Quantum & Configuration';

export interface ChemCh2ModuleMeta {
  id: string;
  moduleNumber: number;
  slug: string;
  shortTitle: string;
  title: string;
  subtitle: string;
  group: ChemCh2Group;
  readTimeMinutes: number;
}

export const CHEM_CH2_MODULES: ChemCh2ModuleMeta[] = [
  {
    id: 'm01-subatomic-particles',
    moduleNumber: 1,
    slug: 'discovery-subatomic-particles',
    shortTitle: 'Subatomic Particles',
    title: 'Discovery of Electrons, Protons and Neutrons',
    subtitle: 'Cathode & canal ray experiments, Thomson e/m, Millikan oil-drop quantization, Chadwick neutrons, Z/A notation, isotopes, isobars & isotones.',
    group: 'Part A · Foundations & Radiation',
    readTimeMinutes: 13,
  },
  {
    id: 'm02-atomic-models',
    moduleNumber: 2,
    slug: 'thomson-and-rutherford-models',
    shortTitle: 'Atomic Models',
    title: 'Thomson and Rutherford Atomic Models',
    subtitle: 'Plum-pudding distribution, Rutherford alpha-scattering geometry, nuclear size (~10^-15 m), Coulomb closest approach, and classical stability failure.',
    group: 'Part A · Foundations & Radiation',
    readTimeMinutes: 13,
  },
  {
    id: 'm03-radiation',
    moduleNumber: 3,
    slug: 'electromagnetic-radiation',
    shortTitle: 'Radiation',
    title: 'Wave Nature of Electromagnetic Radiation',
    subtitle: 'Transverse E & B waves, c = nu*lambda, spectroscopic wave number, logarithmic EM spectrum, visible colours, and intensity vs. frequency.',
    group: 'Part A · Foundations & Radiation',
    readTimeMinutes: 11,
  },
  {
    id: 'm04-quantum-theory',
    moduleNumber: 4,
    slug: 'planck-and-photoelectric-effect',
    shortTitle: 'Quantum Theory',
    title: "Planck's Theory and Photoelectric Effect",
    subtitle: "Blackbody crisis, Planck quanta, photon energy E = h*nu, molar photons, work function, Einstein's K_max equation, and stopping potential.",
    group: 'Part A · Foundations & Radiation',
    readTimeMinutes: 14,
  },
  {
    id: 'm05-atomic-spectra',
    moduleNumber: 5,
    slug: 'atomic-spectra-hydrogen',
    shortTitle: 'Atomic Spectra',
    title: 'Emission, Absorption and Hydrogen Spectral Series',
    subtitle: 'Continuous vs. emission/absorption line spectra, Rydberg relation, Lyman–Humphreys series, first lines, and series-limit convergence.',
    group: 'Part B · Spectra & Bohr Atom',
    readTimeMinutes: 13,
  },
  {
    id: 'm06-bohrs-model',
    moduleNumber: 6,
    slug: 'bohr-model-hydrogen',
    shortTitle: "Bohr's Model",
    title: "Bohr's Model of the Hydrogen Atom",
    subtitle: 'Quantized angular momentum mvr = n*hbar, full derivations of r_n, v_n, K, U, E_n, virial energy relations, and one-electron ions.',
    group: 'Part B · Spectra & Bohr Atom',
    readTimeMinutes: 15,
  },
  {
    id: 'm07-energy-transitions',
    moduleNumber: 7,
    slug: 'transitions-and-bohr-limitations',
    shortTitle: 'Energy Transitions',
    title: "Electronic Transitions and Limitations of Bohr's Model",
    subtitle: 'Excitation & ionization thresholds, Bohr derivation of Rydberg formula, Balmer-alpha emission, transition-pair combinatorics, and Bohr limits.',
    group: 'Part B · Spectra & Bohr Atom',
    readTimeMinutes: 14,
  },
  {
    id: 'm08-matter-waves',
    moduleNumber: 8,
    slug: 'matter-waves-and-uncertainty',
    shortTitle: 'Matter Waves',
    title: 'Dual Nature of Matter and Uncertainty Principle',
    subtitle: "De Broglie wavelength, accelerated electron diffraction, Bohr standing waves, Heisenberg's Delta x * Delta p >= hbar/2, and collapse of orbits.",
    group: 'Part B · Spectra & Bohr Atom',
    readTimeMinutes: 14,
  },
  {
    id: 'm09-quantum-model',
    moduleNumber: 9,
    slug: 'quantum-mechanical-model',
    shortTitle: 'Quantum Model',
    title: 'Wave Functions and Quantum Probability',
    subtitle: 'Conceptual Schrodinger equation H*psi = E*psi, Born |psi|^2 density, radial probability 4*pi*r^2*|psi|^2, phase vs. charge, and orbit vs. orbital.',
    group: 'Part C · Quantum & Configuration',
    readTimeMinutes: 14,
  },
  {
    id: 'm10-quantum-numbers',
    moduleNumber: 10,
    slug: 'quantum-numbers',
    shortTitle: 'Quantum Numbers',
    title: 'Principal, Azimuthal, Magnetic and Spin Quantum Numbers',
    subtitle: 'Allowed (n, l, m_l, m_s) domains, angular momentum sqrt(l(l+1))*hbar, L_z = m_l*hbar, orbital counts n^2, and shell capacity 2n^2.',
    group: 'Part C · Quantum & Configuration',
    readTimeMinutes: 14,
  },
  {
    id: 'm11-atomic-orbitals',
    moduleNumber: 11,
    slug: 'shapes-energies-orbitals',
    shortTitle: 'Atomic Orbitals',
    title: 'Shapes, Nodes and Energies of Atomic Orbitals',
    subtitle: '3D geometry of s, p, all five d, and seven f orbitals; radial (n-l-1) & angular (l) nodes; hydrogenic degeneracy vs. shielding & (n+l) ordering.',
    group: 'Part C · Quantum & Configuration',
    readTimeMinutes: 15,
  },
  {
    id: 'm12-configuration',
    moduleNumber: 12,
    slug: 'electronic-configuration',
    shortTitle: 'Configuration',
    title: 'Electronic Configuration of Atoms',
    subtitle: "Aufbau diagonal sequence, Pauli exclusion, Hund's maximum multiplicity, orbital boxes, Cr/Cu exceptions, 4s-first ion removal, and isoelectronic sets.",
    group: 'Part C · Quantum & Configuration',
    readTimeMinutes: 15,
  },
];

export const CONCEPTS = CHEM_CH2_MODULES;
