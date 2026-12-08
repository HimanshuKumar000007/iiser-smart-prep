import React from 'react';
import { useSafeIsLight } from '../../../../shared/chem-revision/ChemMathView';

export function useCh13DiagramPalette() {
  const isLight = useSafeIsLight();
  return {
    isLight,
    bg: isLight ? '#f8fafc' : '#050919',
    card: isLight ? '#ffffff' : '#0b122b',
    cardAlt: isLight ? '#f1f5f9' : '#101836',
    border: isLight ? '#cbd5e1' : '#334155',
    text: isLight ? '#0f172a' : '#f8fafc',
    muted: isLight ? '#475569' : '#94a3b8',
    amber: isLight ? '#b45309' : '#fbbf24',
    amberBg: isLight ? '#fef3c7' : '#31230a',
    cyan: isLight ? '#0369a1' : '#38bdf8',
    cyanBg: isLight ? '#e0f2fe' : '#0b2538',
    emerald: isLight ? '#047857' : '#34d399',
    emeraldBg: isLight ? '#d1fae5' : '#082c22',
    rose: isLight ? '#be123c' : '#fb7185',
    roseBg: isLight ? '#ffe4e6' : '#3b0c19',
    violet: isLight ? '#6d28d9' : '#a78bfa',
    violetBg: isLight ? '#ede9fe' : '#241447',
  };
}

export const OrgHybridisationOrbitalsShapesDiagram: React.FC = () => {
  const p = useCh13DiagramPalette();
  return (
    <svg viewBox="0 0 640 248" className="w-full h-auto block" role="img" aria-label="Carbon sp3 tetrahedral, sp2 trigonal planar, and sp linear hybridisation comparison">
      <rect width="640" height="248" rx="14" fill={p.bg} />
      <text x="20" y="28" fill={p.text} fontSize="14" fontWeight="700">Carbon Tetravalence: % s-Character Controls Angle, Length &amp; EN</text>

      {/* sp3 panel */}
      <rect x="20" y="44" width="190" height="188" rx="10" fill={p.card} stroke={p.amber} />
      <text x="115" y="64" textAnchor="middle" fill={p.amber} fontSize="12.5" fontWeight="700">sp³ (25% s)</text>
      <circle cx="115" cy="112" r="7" fill={p.amber} />
      <line x1="115" y1="112" x2="115" y2="76" stroke={p.text} strokeWidth="2.2" />
      <line x1="115" y1="112" x2="78" y2="138" stroke={p.text} strokeWidth="2.2" />
      <line x1="115" y1="112" x2="152" y2="136" stroke={p.text} strokeWidth="2.2" />
      <line x1="115" y1="112" x2="136" y2="148" stroke={p.muted} strokeWidth="1.6" strokeDasharray="3 2" />
      <text x="115" y="166" textAnchor="middle" fill={p.text} fontSize="10.5" fontWeight="700">Tetrahedral · 109.5°</text>
      <text x="115" y="184" textAnchor="middle" fill={p.muted} fontSize="10">C–C: 154 pm | C–H: 109 pm</text>
      <text x="115" y="201" textAnchor="middle" fill={p.muted} fontSize="10">4 σ, 0 π (e.g. CH₄, C₂H₆)</text>
      <text x="115" y="220" textAnchor="middle" fill={p.amber} fontSize="10" fontWeight="700">Relative EN ≈ 2.48</text>

      {/* sp2 panel */}
      <rect x="225" y="44" width="190" height="188" rx="10" fill={p.card} stroke={p.cyan} />
      <text x="320" y="64" textAnchor="middle" fill={p.cyan} fontSize="12.5" fontWeight="700">sp² (33.3% s)</text>
      <circle cx="320" cy="112" r="7" fill={p.cyan} />
      <line x1="320" y1="112" x2="320" y2="78" stroke={p.text} strokeWidth="2.2" />
      <line x1="320" y1="112" x2="288" y2="134" stroke={p.text} strokeWidth="2.2" />
      <line x1="320" y1="112" x2="352" y2="134" stroke={p.text} strokeWidth="2.2" />
      <ellipse cx="320" cy="112" rx="9" ry="26" fill="none" stroke={p.violet} strokeWidth="1.3" strokeDasharray="3 2" />
      <text x="320" y="166" textAnchor="middle" fill={p.text} fontSize="10.5" fontWeight="700">Trigonal Planar · 120°</text>
      <text x="320" y="184" textAnchor="middle" fill={p.muted} fontSize="10">C=C: 134 pm | C–H: 108 pm</text>
      <text x="320" y="201" textAnchor="middle" fill={p.muted} fontSize="10">3 σ, 1 π (1 unhyb p; H₂C=CH₂)</text>
      <text x="320" y="220" textAnchor="middle" fill={p.cyan} fontSize="10" fontWeight="700">Relative EN ≈ 2.75</text>

      {/* sp panel */}
      <rect x="430" y="44" width="190" height="188" rx="10" fill={p.card} stroke={p.emerald} />
      <text x="525" y="64" textAnchor="middle" fill={p.emerald} fontSize="12.5" fontWeight="700">sp (50% s)</text>
      <circle cx="525" cy="112" r="7" fill={p.emerald} />
      <line x1="482" y1="112" x2="568" y2="112" stroke={p.text} strokeWidth="2.5" />
      <ellipse cx="525" cy="112" rx="8" ry="25" fill="none" stroke={p.violet} strokeWidth="1.3" strokeDasharray="3 2" />
      <ellipse cx="525" cy="112" rx="22" ry="9" fill="none" stroke={p.rose} strokeWidth="1.2" strokeDasharray="3 2" />
      <text x="525" y="166" textAnchor="middle" fill={p.text} fontSize="10.5" fontWeight="700">Linear · 180°</text>
      <text x="525" y="184" textAnchor="middle" fill={p.muted} fontSize="10">C≡C: 120 pm | C–H: 106 pm</text>
      <text x="525" y="201" textAnchor="middle" fill={p.muted} fontSize="10">2 σ, 2 π (2 ⊥ p; HC≡CH)</text>
      <text x="525" y="220" textAnchor="middle" fill={p.emerald} fontSize="10" fontWeight="700">EN ≈ 3.29 (acidic ≡C–H!)</text>
    </svg>
  );
};

export const OrgStructuralWedgeProjectionsDiagram: React.FC = () => {
  const p = useCh13DiagramPalette();
  return (
    <svg viewBox="0 0 640 235" className="w-full h-auto block" role="img" aria-label="Complete condensed bond-line 3D wedge dash and Newman projections">
      <rect width="640" height="235" rx="14" fill={p.bg} />
      <text x="20" y="26" fill={p.text} fontSize="14" fontWeight="700">2D Notations vs 3D Wedge–Dash &amp; Newman Conformational Projections</text>

      <rect x="20" y="42" width="142" height="176" rx="10" fill={p.card} stroke={p.border} />
      <text x="91" y="62" textAnchor="middle" fill={p.cyan} fontSize="11" fontWeight="700">Complete / Condensed</text>
      <text x="91" y="92" textAnchor="middle" fill={p.text} fontSize="11">H–C(H)₂–C(H)₂–OH</text>
      <text x="91" y="118" textAnchor="middle" fill={p.amber} fontSize="11.5" fontWeight="700">CH₃CH₂CH₂OH</text>
      <text x="91" y="150" textAnchor="middle" fill={p.muted} fontSize="9.8">Condensed drops single</text>
      <text x="91" y="166" textAnchor="middle" fill={p.muted} fontSize="9.8">C–H dashes, groups</text>
      <text x="91" y="182" textAnchor="middle" fill={p.muted} fontSize="9.8">repeating (CH₂)ₙ</text>

      <rect x="172" y="42" width="146" height="176" rx="10" fill={p.card} stroke={p.border} />
      <text x="245" y="62" textAnchor="middle" fill={p.emerald} fontSize="11" fontWeight="700">Bond-Line Formula</text>
      <polyline points="196,122 224,96 254,122 288,96" fill="none" stroke={p.emerald} strokeWidth="2.6" />
      <text x="294" y="96" fill={p.text} fontSize="11" fontWeight="700">OH</text>
      <text x="245" y="150" textAnchor="middle" fill={p.muted} fontSize="9.8">Each vertex/end = C</text>
      <text x="245" y="166" textAnchor="middle" fill={p.muted} fontSize="9.8">Implicit H = 4 − bonds</text>
      <text x="245" y="182" textAnchor="middle" fill={p.rose} fontSize="9.8">Heteroatom H stays explicit!</text>

      <rect x="328" y="42" width="146" height="176" rx="10" fill={p.card} stroke={p.border} />
      <text x="401" y="62" textAnchor="middle" fill={p.amber} fontSize="11" fontWeight="700">3D Wedge–Dash</text>
      <circle cx="395" cy="110" r="6" fill={p.amber} />
      <line x1="395" y1="110" x2="395" y2="78" stroke={p.text} strokeWidth="2" />
      <line x1="395" y1="110" x2="358" y2="118" stroke={p.text} strokeWidth="2" />
      <polygon points="395,110 426,136 432,126" fill={p.amber} />
      <line x1="395" y1="110" x2="375" y2="142" stroke={p.cyan} strokeWidth="2" strokeDasharray="3 3" />
      <text x="395" y="74" textAnchor="middle" fill={p.text} fontSize="10">H (in-plane)</text>
      <text x="436" y="138" fill={p.amber} fontSize="9.5" fontWeight="700">Wedge (Towards)</text>
      <text x="368" y="158" textAnchor="middle" fill={p.cyan} fontSize="9.5">Dash (Away)</text>
      <text x="401" y="184" textAnchor="middle" fill={p.muted} fontSize="9.5">Standard 3D chiral C view</text>

      <rect x="484" y="42" width="136" height="176" rx="10" fill={p.card} stroke={p.border} />
      <text x="552" y="62" textAnchor="middle" fill={p.violet} fontSize="11" fontWeight="700">Newman (Dihedral)</text>
      <circle cx="552" cy="112" r="22" fill="none" stroke={p.muted} strokeWidth="2" />
      <line x1="552" y1="112" x2="552" y2="82" stroke={p.text} strokeWidth="2" />
      <line x1="552" y1="112" x2="526" y2="128" stroke={p.text} strokeWidth="2" />
      <line x1="552" y1="112" x2="578" y2="128" stroke={p.text} strokeWidth="2" />
      <line x1="567" y1="96" x2="579" y2="83" stroke={p.violet} strokeWidth="2" />
      <line x1="537" y1="96" x2="525" y2="83" stroke={p.violet} strokeWidth="2" />
      <line x1="552" y1="134" x2="552" y2="149" stroke={p.violet} strokeWidth="2" />
      <text x="552" y="168" textAnchor="middle" fill={p.text} fontSize="9.8" fontWeight="700">Staggered (60°): Min E</text>
      <text x="552" y="184" textAnchor="middle" fill={p.muted} fontSize="9.5">Eclipsed (0°): Max torsional</text>
    </svg>
  );
};

export const OrgClassificationTaxonomyDiagram: React.FC = () => {
  const p = useCh13DiagramPalette();
  return (
    <svg viewBox="0 0 640 240" className="w-full h-auto block" role="img" aria-label="Classification taxonomy of organic compounds: acyclic, alicyclic, aromatic benzenoid and non-benzenoid, and heterocyclic">
      <rect width="640" height="240" rx="14" fill={p.bg} />
      <text x="20" y="26" fill={p.text} fontSize="14" fontWeight="700">Organic Compound Taxonomy &amp; Hückel Aromatic Criteria</text>

      <rect x="210" y="38" width="220" height="28" rx="8" fill={p.amberBg} stroke={p.amber} />
      <text x="320" y="56" textAnchor="middle" fill={p.amber} fontSize="11.5" fontWeight="700">Organic Compounds</text>

      <line x1="250" y1="66" x2="120" y2="86" stroke={p.muted} strokeWidth="1.5" />
      <line x1="390" y1="66" x2="460" y2="86" stroke={p.muted} strokeWidth="1.5" />

      <rect x="24" y="86" width="188" height="136" rx="10" fill={p.card} stroke={p.cyan} />
      <text x="118" y="106" textAnchor="middle" fill={p.cyan} fontSize="11.5" fontWeight="700">1. Acyclic (Open-Chain)</text>
      <text x="118" y="126" textAnchor="middle" fill={p.muted} fontSize="10">Aliphatic straight &amp; branched</text>
      <text x="118" y="144" textAnchor="middle" fill={p.text} fontSize="10">CH₃CH₂CH₃, (CH₃)₂CHCH₃</text>
      <text x="118" y="172" textAnchor="middle" fill={p.amber} fontSize="10" fontWeight="700">Homologous Δ = –CH₂– (14 u)</text>
      <text x="118" y="190" textAnchor="middle" fill={p.muted} fontSize="9.8">Same FG → similar chem prop,</text>
      <text x="118" y="204" textAnchor="middle" fill={p.muted} fontSize="9.8">graded bp / mp / density</text>

      <rect x="226" y="86" width="194" height="136" rx="10" fill={p.card} stroke={p.emerald} />
      <text x="323" y="106" textAnchor="middle" fill={p.emerald} fontSize="11.5" fontWeight="700">2. Homocyclic (All-C Ring)</text>
      <text x="323" y="126" textAnchor="middle" fill={p.text} fontSize="10" fontWeight="700">Alicyclic: Cyclopropane, THF*</text>
      <text x="323" y="142" textAnchor="middle" fill={p.muted} fontSize="9.6">(resemble aliphatic rings)</text>
      <text x="323" y="164" textAnchor="middle" fill={p.emerald} fontSize="10" fontWeight="700">Aromatic (4n+2 π e⁻):</text>
      <text x="323" y="180" textAnchor="middle" fill={p.text} fontSize="9.8">• Benzenoid: Benzene, Aniline</text>
      <text x="323" y="196" textAnchor="middle" fill={p.amber} fontSize="9.8">• Non-Benzenoid: Tropolone (7C!)</text>
      <text x="323" y="212" textAnchor="middle" fill={p.muted} fontSize="9.2">(*THF is heterocyclic alicyclic)</text>

      <rect x="434" y="86" width="186" height="136" rx="10" fill={p.card} stroke={p.violet} />
      <text x="527" y="106" textAnchor="middle" fill={p.violet} fontSize="11.5" fontWeight="700">3. Heterocyclic Rings</text>
      <text x="527" y="126" textAnchor="middle" fill={p.muted} fontSize="10">Ring contains ≥1 N, O, S</text>
      <text x="527" y="148" textAnchor="middle" fill={p.text} fontSize="10" fontWeight="700">Aromatic Heterocycles:</text>
      <text x="527" y="164" textAnchor="middle" fill={p.violet} fontSize="10">Furan (O), Pyrrole (NH)</text>
      <text x="527" y="180" textAnchor="middle" fill={p.violet} fontSize="10">Thiophene (S), Pyridine (N)</text>
      <text x="527" y="204" textAnchor="middle" fill={p.muted} fontSize="9.5">Note: 6 π e⁻ aromatic sextet!</text>
    </svg>
  );
};

export const OrgIupacPriorityLocantsDiagram: React.FC = () => {
  const p = useCh13DiagramPalette();
  return (
    <svg viewBox="0 0 640 238" className="w-full h-auto block" role="img" aria-label="IUPAC assembly order, functional group priority ladder, and lowest locant rule">
      <rect width="640" height="238" rx="14" fill={p.bg} />
      <text x="20" y="26" fill={p.text} fontSize="14" fontWeight="700">IUPAC Name Architecture, Priority Order &amp; Lowest First Point of Difference</text>

      <rect x="20" y="42" width="295" height="182" rx="10" fill={p.card} stroke={p.border} />
      <text x="34" y="64" fill={p.amber} fontSize="11.5" fontWeight="700">4-Slot Assembly &amp; Priority Stack</text>
      <text x="34" y="86" fill={p.text} fontSize="10.5">[Prefixes (Substituents)] + [Word Root] +</text>
      <text x="34" y="102" fill={p.text} fontSize="10.5">[1° Suffix (ane/ene/yne)] + [2° Suffix (Principal FG)]</text>
      <rect x="34" y="114" width="265" height="96" rx="8" fill={p.cardAlt} stroke={p.border} />
      <text x="44" y="132" fill={p.cyan} fontSize="10" fontWeight="700">NCERT Priority Order (Highest → Suffix):</text>
      <text x="44" y="149" fill={p.text} fontSize="9.8">1. –COOH &gt; –SO₃H &gt; –COOR &gt; –COCl &gt; –CONH₂</text>
      <text x="44" y="165" fill={p.text} fontSize="9.8">6. –CN &gt; –CHO &gt; &gt;C=O &gt; –OH &gt; –NH₂ &gt; C=C / C≡C</text>
      <text x="44" y="184" fill={p.rose} fontSize="9.8">ALWAYS Prefix Only: –X (halo), –NO₂ (nitro), –OR</text>
      <text x="44" y="200" fill={p.muted} fontSize="9.5">All lower-priority FGs become alphabetical Prefixes!</text>

      <rect x="328" y="42" width="292" height="182" rx="10" fill={p.card} stroke={p.emerald} />
      <text x="342" y="64" fill={p.emerald} fontSize="11.5" fontWeight="700">Rule Hierarchy Tiebreakers</text>
      <text x="342" y="88" fill={p.text} fontSize="10.2" fontWeight="700">1. Principal FG Chain &amp; Locant First!</text>
      <text x="342" y="104" fill={p.muted} fontSize="9.8">Lowest number to –COOH / –OH even before C=C</text>
      <text x="342" y="128" fill={p.text} fontSize="10.2" fontWeight="700">2. Longest Principal Chain → Max Multiple Bonds</text>
      <text x="342" y="144" fill={p.amber} fontSize="9.8">3. Lowest Set of Locants (NOT minimum sum!):</text>
      <text x="342" y="160" fill={p.cyan} fontSize="9.8">   (2, 7, 8) beats (3, 4, 9) at first difference 2 &lt; 3</text>
      <text x="342" y="182" fill={p.text} fontSize="10.2" fontWeight="700">4. Equidistant Tie → Alphabetical First!</text>
      <text x="342" y="200" fill={p.muted} fontSize="9.5">Ignore di-/tri-/tetra- prefixes; keep iso-/neo- in α-sort!</text>
    </svg>
  );
};

export const OrgIsomerismTautomerismCipDiagram: React.FC = () => {
  const p = useCh13DiagramPalette();
  return (
    <svg viewBox="0 0 640 236" className="w-full h-auto block" role="img" aria-label="Structural vs stereoisomerism taxonomy, keto-enol tautomerism, and CIP E/Z stereochemistry">
      <rect width="640" height="236" rx="14" fill={p.bg} />
      <text x="20" y="26" fill={p.text} fontSize="14" fontWeight="700">Isomerism Map: Structural Shifts, Keto–Enol Tautomerism &amp; CIP E/Z / Chirality</text>

      <rect x="20" y="42" width="292" height="178" rx="10" fill={p.card} stroke={p.amber} />
      <text x="34" y="64" fill={p.amber} fontSize="11.5" fontWeight="700">Structural (Same MF, Differ in Connectivity)</text>
      <text x="34" y="86" fill={p.text} fontSize="10">• Chain (n- vs iso-butane) | Position (1- vs 2-ol)</text>
      <text x="34" y="103" fill={p.text} fontSize="10">• Functional Group: Alcohol vs Ether, Aldehyde vs Ketone</text>
      <text x="34" y="120" fill={p.text} fontSize="10">• Metamerism: Differ around polyvalent –O– / –NH– / –CO–</text>
      <text x="34" y="137" fill={p.text} fontSize="10">• Ring–Chain: Propene (C₃H₆) vs Cyclopropane</text>
      <rect x="34" y="148" width="264" height="60" rx="8" fill={p.amberBg} stroke={p.amber} />
      <text x="44" y="166" fill={p.amber} fontSize="10.2" fontWeight="700">Keto–Enol Tautomerism (Requires α-H!):</text>
      <text x="44" y="182" fill={p.text} fontSize="10">CH₃–C(=O)–CH₂–R  ⇌  CH₃–C(OH)=CH–R</text>
      <text x="44" y="198" fill={p.muted} fontSize="9.4">Real equilibrium (NOT resonance!). Acetone ~0.0001%, 1,3-diketone ~76% enol</text>

      <rect x="326" y="42" width="294" height="178" rx="10" fill={p.card} stroke={p.cyan} />
      <text x="340" y="64" fill={p.cyan} fontSize="11.5" fontWeight="700">Stereoisomers (Differ in 3D Spatial Arrangement)</text>
      <text x="340" y="86" fill={p.emerald} fontSize="10.5" fontWeight="700">Geometrical (Restricted C=C / Ring Rotation):</text>
      <text x="340" y="102" fill={p.text} fontSize="9.8">• Need TWO different groups on EACH double-bond C</text>
      <text x="340" y="118" fill={p.text} fontSize="9.8">• CIP Atomic Number Z: High priorities same side = Z</text>
      <text x="340" y="134" fill={p.text} fontSize="9.8">• Trans has lower μ &amp; tighter crystal packing (higher mp)</text>
      <text x="340" y="158" fill={p.violet} fontSize="10.5" fontWeight="700">Optical &amp; Chirality:</text>
      <text x="340" y="174" fill={p.text} fontSize="9.8">• Asymmetric C* → Non-superimposable mirror pair (Enantiomers)</text>
      <text x="340" y="190" fill={p.text} fontSize="9.8">• Meso compound: Has C* yet inactive due to internal σ-plane!</text>
      <text x="340" y="206" fill={p.muted} fontSize="9.4">• Conformers interconvert freely (~12.5 kJ/mol C–C barrier)</text>
    </svg>
  );
};

export const OrgFissionIntermediatesStabilityDiagram: React.FC = () => {
  const p = useCh13DiagramPalette();
  return (
    <svg viewBox="0 0 640 242" className="w-full h-auto block" role="img" aria-label="Homolytic vs heterolytic cleavage and stability orders of carbocations, carbanions, and carbon radicals">
      <rect width="640" height="242" rx="14" fill={p.bg} />
      <text x="20" y="26" fill={p.text} fontSize="14" fontWeight="700">Covalent Cleavage (Homolytic vs Heterolytic) &amp; Intermediate Architecture</text>

      <rect x="20" y="42" width="600" height="58" rx="10" fill={p.card} stroke={p.border} />
      <text x="36" y="64" fill={p.amber} fontSize="11" fontWeight="700">Homolytic (1 e⁻ each, fish-hook ↷):  R–X  →  R• + •X</text>
      <text x="36" y="84" fill={p.muted} fontSize="9.8">Favoured by UV light / heat / peroxide / non-polar gas phase</text>
      <line x1="322" y1="50" x2="322" y2="92" stroke={p.border} />
      <text x="338" y="64" fill={p.cyan} fontSize="11" fontWeight="700">Heterolytic (2 e⁻ shift, curved ↷):  R–Br  →  R⁺ + Br⁻</text>
      <text x="338" y="84" fill={p.muted} fontSize="9.8">Favoured by polar solvents &amp; ΔEN; forms e⁻-deficient/rich ions</text>

      {/* Carbocation */}
      <rect x="20" y="112" width="192" height="116" rx="10" fill={p.cardAlt} stroke={p.rose} />
      <text x="116" y="132" textAnchor="middle" fill={p.rose} fontSize="11.5" fontWeight="700">Carbocation (R⁺, 6 e⁻)</text>
      <text x="116" y="150" textAnchor="middle" fill={p.text} fontSize="10">sp² Trigonal Planar (120°)</text>
      <text x="116" y="167" textAnchor="middle" fill={p.muted} fontSize="9.8">Vacant unhybridised 2p orbital</text>
      <text x="116" y="188" textAnchor="middle" fill={p.rose} fontSize="10.2" fontWeight="700">3° &gt; 2° &gt; 1° &gt; CH₃⁺</text>
      <text x="116" y="206" textAnchor="middle" fill={p.muted} fontSize="9.2">Stabilised by +I &amp; Hyperconj; Allyl/Benzyl!</text>

      {/* Carbanion */}
      <rect x="224" y="112" width="192" height="116" rx="10" fill={p.cardAlt} stroke={p.cyan} />
      <text x="320" y="132" textAnchor="middle" fill={p.cyan} fontSize="11.5" fontWeight="700">Carbanion (R⁻, 8 e⁻)</text>
      <text x="320" y="150" textAnchor="middle" fill={p.text} fontSize="10">sp³ Pyramidal (like NH₃)</text>
      <text x="320" y="167" textAnchor="middle" fill={p.muted} fontSize="9.8">Full octet (Nucleophile / Base)</text>
      <text x="320" y="188" textAnchor="middle" fill={p.cyan} fontSize="10.2" fontWeight="700">CH₃⁻ &gt; 1° &gt; 2° &gt; 3°</text>
      <text x="320" y="206" textAnchor="middle" fill={p.muted} fontSize="9.2">Stabilised by −I, −R &amp; higher % s (sp!)</text>

      {/* Free Radical */}
      <rect x="428" y="112" width="192" height="116" rx="10" fill={p.cardAlt} stroke={p.emerald} />
      <text x="524" y="132" textAnchor="middle" fill={p.emerald} fontSize="11.5" fontWeight="700">Carbon Radical (R•, 7 e⁻)</text>
      <text x="524" y="150" textAnchor="middle" fill={p.text} fontSize="10">sp² Planar (1 odd e⁻ in p)</text>
      <text x="524" y="167" textAnchor="middle" fill={p.muted} fontSize="9.8">Paramagnetic &amp; Neutral electrophile</text>
      <text x="524" y="188" textAnchor="middle" fill={p.emerald} fontSize="10.2" fontWeight="700">3° &gt; 2° &gt; 1° &gt; CH₃•</text>
      <text x="524" y="206" textAnchor="middle" fill={p.muted} fontSize="9.2">Stabilised by Hyperconj &amp; Resonance</text>
    </svg>
  );
};

export const OrgElectronicEffectsHyperconjDiagram: React.FC = () => {
  const p = useCh13DiagramPalette();
  return (
    <svg viewBox="0 0 640 242" className="w-full h-auto block" role="img" aria-label="Comparison of Inductive, Electromeric, Resonance (+R/-R), and No-Bond Hyperconjugation effects">
      <rect width="640" height="242" rx="14" fill={p.bg} />
      <text x="20" y="26" fill={p.text} fontSize="14" fontWeight="700">Permanent Electronic Effects (I, R, H) vs Temporary Electromeric (E)</text>

      <rect x="20" y="42" width="294" height="90" rx="10" fill={p.card} stroke={p.amber} />
      <text x="34" y="62" fill={p.amber} fontSize="11" fontWeight="700">Inductive Effect (σ-Bond Polarisation)</text>
      <text x="34" y="80" fill={p.text} fontSize="9.8">Permanent; drops fast, negligible beyond C3/C4</text>
      <text x="34" y="97" fill={p.rose} fontSize="9.6">−I: –NO₂ &gt; –CN &gt; –COOH &gt; –F &gt; –Cl &gt; –OH &gt; –OR &gt; H</text>
      <text x="34" y="114" fill={p.emerald} fontSize="9.6">+I: –C(CH₃)₃ &gt; –CH(CH₃)₂ &gt; –CH₂CH₃ &gt; –CH₃</text>

      <rect x="326" y="42" width="294" height="90" rx="10" fill={p.card} stroke={p.violet} />
      <text x="340" y="62" fill={p.violet} fontSize="11" fontWeight="700">Electromeric Effect (Temp, Only With Reagent!)</text>
      <text x="340" y="80" fill={p.text} fontSize="9.8">Complete transfer of shared π-pair upon E⁺/Nu⁻ attack</text>
      <text x="340" y="97" fill={p.emerald} fontSize="9.6">+E: π e⁻ move TOWARDS attacked atom (C=C + H⁺)</text>
      <text x="340" y="114" fill={p.rose} fontSize="9.6">−E: π e⁻ move AWAY from attacked atom (&gt;C=O + CN⁻)</text>

      <rect x="20" y="142" width="294" height="86" rx="10" fill={p.card} stroke={p.cyan} />
      <text x="34" y="162" fill={p.cyan} fontSize="11" fontWeight="700">Resonance / Mesomeric (Conjugated π / Lone Pair)</text>
      <text x="34" y="180" fill={p.text} fontSize="9.8">+R (–OH, –OR, –NH₂, –X): High e⁻ density at ortho &amp; para!</text>
      <text x="34" y="196" fill={p.rose} fontSize="9.8">−R (–NO₂, –CHO, –CN, –COOH): + charge at o &amp; p (meta directs)</text>
      <text x="34" y="213" fill={p.muted} fontSize="9.2">Distance-independent! Halogens: −I dominates rate, +R controls o/p</text>

      <rect x="326" y="142" width="294" height="86" rx="10" fill={p.card} stroke={p.emerald} />
      <text x="340" y="162" fill={p.emerald} fontSize="11" fontWeight="700">Hyperconjugation (No-Bond σ–p / σ–π* Overlap)</text>
      <text x="340" y="180" fill={p.text} fontSize="9.8">Permanent! Delocalises α-C–H σ-electrons into empty p / π*</text>
      <text x="340" y="196" fill={p.emerald} fontSize="9.8">More α-H → More stable alkene / carbocation / radical!</text>
      <text x="340" y="213" fill={p.amber} fontSize="9.2">Notice propene C–C single bond shortens (~149 pm vs 154 pm)!</text>
    </svg>
  );
};

export const OrgPurificationDistillationTlcDiagram: React.FC = () => {
  const p = useCh13DiagramPalette();
  return (
    <svg viewBox="0 0 640 236" className="w-full h-auto block" role="img" aria-label="Purification decision map covering vacuum steam fractional distillation and TLC retention factor Rf">
      <rect width="640" height="236" rx="14" fill={p.bg} />
      <text x="20" y="26" fill={p.text} fontSize="14" fontWeight="700">Separation &amp; Purification Selector + Thin-Layer Chromatography (Rf)</text>

      <rect x="20" y="42" width="380" height="180" rx="10" fill={p.card} stroke={p.border} />
      <text x="34" y="64" fill={p.amber} fontSize="11.5" fontWeight="700">Purification Decision Matrix</text>
      <text x="34" y="84" fill={p.text} fontSize="9.8">• Sublimation: Sublimable volatile solid (Camphor, Naphthalene, Benzoic acid)</text>
      <text x="34" y="102" fill={p.text} fontSize="9.8">• Crystallisation: Impurity differs in solubility (e.g. Benzoic acid + cold H₂O)</text>
      <text x="34" y="120" fill={p.cyan} fontSize="9.8">• Simple Distill (Δbp large &gt; 25 K): Chloroform (334 K) + Aniline (457 K)</text>
      <text x="34" y="138" fill={p.cyan} fontSize="9.8">• Fractional Distill (Δbp small): Acetone/MeOH or Crude Petroleum fractions</text>
      <text x="34" y="156" fill={p.rose} fontSize="9.8">• Reduced-Pressure (Vacuum): Decomposes near normal bp (Glycerol + spent lye)</text>
      <text x="34" y="174" fill={p.emerald} fontSize="9.8">• Steam Distillation: Steam-volatile + immiscible in H₂O (o- vs p-Nitrophenol!)</text>
      <text x="34" y="192" fill={p.violet} fontSize="9.8">• Diff. Extraction: Shake aqueous solution with immiscible organic solvent</text>
      <text x="34" y="210" fill={p.muted} fontSize="9.4">• Azeotropes CANNOT be split by ordinary fractional distillation!</text>

      {/* TLC Plate visual */}
      <rect x="414" y="42" width="206" height="180" rx="10" fill={p.cardAlt} stroke={p.emerald} />
      <text x="517" y="62" textAnchor="middle" fill={p.emerald} fontSize="11.5" fontWeight="700">TLC Silica Plate (Adsorption)</text>
      <rect x="442" y="74" width="150" height="126" rx="4" fill={p.card} stroke={p.muted} />
      <line x1="442" y1="88" x2="592" y2="88" stroke={p.cyan} strokeWidth="1.5" strokeDasharray="4 2" />
      <text x="517" y="84" textAnchor="middle" fill={p.cyan} fontSize="9" fontWeight="700">Solvent Front (d_solv)</text>
      <line x1="442" y1="184" x2="592" y2="184" stroke={p.muted} strokeWidth="1.2" />
      <text x="517" y="196" textAnchor="middle" fill={p.muted} fontSize="8.8">Origin Baseline</text>
      <circle cx="486" cy="112" r="6" fill={p.amber} />
      <text x="486" y="130" textAnchor="middle" fill={p.amber} fontSize="9" fontWeight="700">High Rf (Less Polar)</text>
      <circle cx="548" cy="156" r="6" fill={p.rose} />
      <text x="548" y="172" textAnchor="middle" fill={p.rose} fontSize="9" fontWeight="700">Low Rf (Strong Silica)</text>
      <text x="517" y="215" textAnchor="middle" fill={p.text} fontSize="10" fontWeight="700">Rf = d_spot / d_front  (0 ≤ Rf ≤ 1)</text>
    </svg>
  );
};

export const OrgLassaigneQualitativeFlowDiagram: React.FC = () => {
  const p = useCh13DiagramPalette();
  return (
    <svg viewBox="0 0 640 242" className="w-full h-auto block" role="img" aria-label="Lassaigne sodium fusion qualitative test reactions for N, S, N+S, Halogens, and Phosphorus">
      <rect width="640" height="242" rx="14" fill={p.bg} />
      <text x="20" y="26" fill={p.text} fontSize="14" fontWeight="700">Lassaigne’s Sodium Fusion Extract: Converting Covalent C–X/N/S to Ionic Na⁺ Salts</text>

      <rect x="20" y="40" width="600" height="34" rx="8" fill={p.amberBg} stroke={p.amber} />
      <text x="320" y="61" textAnchor="middle" fill={p.amber} fontSize="11" fontWeight="700">Fuse Organic + Dry Na → Plunge in H₂O &amp; Boil → Extract (NaCN, Na₂S, Na₂S + NaCN → NaSCN, NaX)</text>

      {/* N & N+S */}
      <rect x="20" y="84" width="194" height="144" rx="10" fill={p.card} stroke={p.cyan} />
      <text x="34" y="104" fill={p.cyan} fontSize="11" fontWeight="700">Nitrogen &amp; N+S Mixed</text>
      <text x="34" y="122" fill={p.text} fontSize="9.5">1. Boil w/ FeSO₄ → [Fe(CN)₆]⁴⁻</text>
      <text x="34" y="138" fill={p.text} fontSize="9.5">2. Acidify H₂SO₄ + trace Fe³⁺:</text>
      <text x="34" y="156" fill={p.cyan} fontSize="10" fontWeight="700">Prussian Blue: Fe₄[Fe(CN)₆]₃</text>
      <text x="34" y="178" fill={p.rose} fontSize="10" fontWeight="700">If BOTH N &amp; S present:</text>
      <text x="34" y="194" fill={p.rose} fontSize="9.5">NaSCN + Fe³⁺ → [Fe(SCN)]²⁺</text>
      <text x="34" y="210" fill={p.muted} fontSize="9.2">(Blood-red! Excess Na → CN⁻+S²⁻)</text>

      {/* S */}
      <rect x="224" y="84" width="188" height="144" rx="10" fill={p.card} stroke={p.violet} />
      <text x="238" y="104" fill={p.violet} fontSize="11" fontWeight="700">Sulfur (S²⁻) &amp; Phosphorus</text>
      <text x="238" y="124" fill={p.text} fontSize="9.5">• + Sodium Nitroprusside:</text>
      <text x="238" y="140" fill={p.violet} fontSize="9.8" fontWeight="700">  Violet [Fe(CN)₅NOS]⁴⁻</text>
      <text x="238" y="158" fill={p.text} fontSize="9.5">• + CH₃COOH + Pb(OAc)₂:</text>
      <text x="238" y="174" fill={p.text} fontSize="9.8" fontWeight="700">  Black PbS ↓</text>
      <text x="238" y="196" fill={p.amber} fontSize="9.8" fontWeight="700">P: Fuse Na₂O₂ + HNO₃ + Mo:</text>
      <text x="238" y="212" fill={p.amber} fontSize="9.2">  Yellow (NH₄)₃PO₄·12MoO₃</text>

      {/* Halogens */}
      <rect x="422" y="84" width="198" height="144" rx="10" fill={p.card} stroke={p.emerald} />
      <text x="436" y="104" fill={p.emerald} fontSize="11" fontWeight="700">Halogens (+ Boil Conc. HNO₃!)</text>
      <text x="436" y="122" fill={p.rose} fontSize="9.5" fontWeight="700">Boil w/ HNO₃ expels HCN &amp; H₂S</text>
      <text x="436" y="138" fill={p.muted} fontSize="9.2">(Else AgCN white / Ag₂S black confuse!)</text>
      <text x="436" y="158" fill={p.text} fontSize="9.8">• AgCl: White, sol. in NH₄OH</text>
      <text x="436" y="176" fill={p.amber} fontSize="9.8">• AgBr: Pale yellow, sparingly sol.</text>
      <text x="436" y="194" fill={p.amber} fontSize="9.8">• AgI: Yellow, insoluble NH₄OH</text>
      <text x="436" y="212" fill={p.muted} fontSize="9.2">Also check CuO blue/lime for C &amp; H!</text>
    </svg>
  );
};

export const OrgQuantitativeAnalysisPipelineDiagram: React.FC = () => {
  const p = useCh13DiagramPalette();
  return (
    <svg viewBox="0 0 640 242" className="w-full h-auto block" role="img" aria-label="Quantitative elemental analysis equations: Liebig CH, Dumas and Kjeldahl N, and Carius Halogen Sulfur Phosphorus">
      <rect width="640" height="242" rx="14" fill={p.bg} />
      <text x="20" y="26" fill={p.text} fontSize="14" fontWeight="700">Quantitative Elemental Analysis: Stoichiometric Gravimetry &amp; Gas Laws</text>

      <rect x="20" y="42" width="192" height="184" rx="10" fill={p.card} stroke={p.amber} />
      <text x="34" y="62" fill={p.amber} fontSize="11" fontWeight="700">Liebig C &amp; H (CuO + O₂)</text>
      <text x="34" y="84" fill={p.text} fontSize="10">1. Anhyd. CaCl₂ traps H₂O</text>
      <text x="34" y="100" fill={p.text} fontSize="10">2. KOH traps CO₂ (Order fixed!)</text>
      <text x="34" y="124" fill={p.amber} fontSize="10.2" fontWeight="700">%C = (12/44)(m_CO₂/m)·100</text>
      <text x="34" y="144" fill={p.cyan} fontSize="10.2" fontWeight="700">%H = (2/18)(m_H₂O/m)·100</text>
      <text x="34" y="176" fill={p.muted} fontSize="9.3">Note: %O = 100 − ∑other%</text>
      <text x="34" y="194" fill={p.muted} fontSize="9.3">(Always estimated by difference!)</text>

      <rect x="224" y="42" width="192" height="184" rx="10" fill={p.card} stroke={p.cyan} />
      <text x="238" y="62" fill={p.cyan} fontSize="11" fontWeight="700">Nitrogen: Dumas vs Kjeldahl</text>
      <text x="238" y="84" fill={p.text} fontSize="9.8" fontWeight="700">Dumas (+CuO → N₂ gas):</text>
      <text x="238" y="100" fill={p.cyan} fontSize="9.6">P_dry = P_tot − Aq. Tension!</text>
      <text x="238" y="116" fill={p.text} fontSize="9.5">%N = (28·V_STP / 22400·m)·100</text>
      <line x1="238" y1="128" x2="402" y2="128" stroke={p.border} />
      <text x="238" y="146" fill={p.emerald} fontSize="9.8" fontWeight="700">Kjeldahl (Conc. H₂SO₄ → NH₃):</text>
      <text x="238" y="162" fill={p.text} fontSize="9.8">%N = (1.4 · N · V_mL) / m</text>
      <text x="238" y="182" fill={p.rose} fontSize="9.3" fontWeight="700">FAILS for: –NO₂, Azo (–N=N–),</text>
      <text x="238" y="198" fill={p.rose} fontSize="9.3" fontWeight="700">and Ring-N (Pyridine/Aniline ok!)</text>

      <rect x="428" y="42" width="192" height="184" rx="10" fill={p.card} stroke={p.emerald} />
      <text x="442" y="62" fill={p.emerald} fontSize="11" fontWeight="700">Carius (Fuming HNO₃ Tube)</text>
      <text x="442" y="84" fill={p.text} fontSize="9.8" fontWeight="700">Halogens (+ AgNO₃ → AgX):</text>
      <text x="442" y="102" fill={p.emerald} fontSize="9.6">%X = [M_X/(108+M_X)](m_AgX/m)·100</text>
      <text x="442" y="124" fill={p.text} fontSize="9.8" fontWeight="700">Sulfur (+ BaCl₂ → BaSO₄):</text>
      <text x="442" y="142" fill={p.cyan} fontSize="9.6">%S = (32/233)(m_BaSO₄/m)·100</text>
      <text x="442" y="164" fill={p.text} fontSize="9.8" fontWeight="700">Phosphorus:</text>
      <text x="442" y="180" fill={p.amber} fontSize="9.4">• Mg₂P₂O₇ (M=222): 62/222 factor</text>
      <text x="442" y="196" fill={p.amber} fontSize="9.4">• (NH₄)₃PMo₁₂O₄₀: 31/1877 factor</text>
    </svg>
  );
};

export function renderChapter13Diagram(key: string): React.ReactNode {
  switch (key) {
    case 'org-hybridisation-orbitals-shapes':
      return <OrgHybridisationOrbitalsShapesDiagram />;
    case 'org-structural-wedge-projections':
      return <OrgStructuralWedgeProjectionsDiagram />;
    case 'org-classification-taxonomy':
      return <OrgClassificationTaxonomyDiagram />;
    case 'org-iupac-priority-locants':
      return <OrgIupacPriorityLocantsDiagram />;
    case 'org-isomerism-tautomerism-cip':
      return <OrgIsomerismTautomerismCipDiagram />;
    case 'org-fission-intermediates-stability':
      return <OrgFissionIntermediatesStabilityDiagram />;
    case 'org-electronic-effects-hyperconj':
      return <OrgElectronicEffectsHyperconjDiagram />;
    case 'org-purification-distillation-tlc':
      return <OrgPurificationDistillationTlcDiagram />;
    case 'org-lassaigne-qualitative-flow':
      return <OrgLassaigneQualitativeFlowDiagram />;
    case 'org-quantitative-analysis-pipeline':
      return <OrgQuantitativeAnalysisPipelineDiagram />;
    default:
      return null;
  }
}
