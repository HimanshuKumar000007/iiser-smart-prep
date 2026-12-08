import React from 'react';
import { useSafeIsLight } from '../../../../shared/chem-revision/ChemMathView';

export function useCh14DiagramPalette() {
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

export const HcClassificationMapDiagram: React.FC = () => {
  const p = useCh14DiagramPalette();
  return (
    <svg viewBox="0 0 640 236" className="w-full h-auto block" role="img" aria-label="Classification of hydrocarbons into saturated, unsaturated, alicyclic, and aromatic">
      <rect width="640" height="236" rx="14" fill={p.bg} />
      <text x="20" y="26" fill={p.text} fontSize="14" fontWeight="700">Hydrocarbon Classification (C &amp; H Only) by Skeleton &amp; Bond Saturation</text>

      <rect x="20" y="42" width="192" height="178" rx="10" fill={p.card} stroke={p.amber} />
      <text x="116" y="64" textAnchor="middle" fill={p.amber} fontSize="11.5" fontWeight="700">Saturated (sp³, C–C Only)</text>
      <text x="116" y="88" textAnchor="middle" fill={p.text} fontSize="10.2" fontWeight="700">1. Open-Chain Alkanes</text>
      <text x="116" y="105" textAnchor="middle" fill={p.cyan} fontSize="10">CₙH₂ₙ₊₂  (IHD = 0)</text>
      <text x="116" y="122" textAnchor="middle" fill={p.muted} fontSize="9.5">Paraffins (inert at room T)</text>
      <line x1="36" y1="136" x2="196" y2="136" stroke={p.border} />
      <text x="116" y="156" textAnchor="middle" fill={p.text} fontSize="10.2" fontWeight="700">2. Cycloalkanes (Rings)</text>
      <text x="116" y="173" textAnchor="middle" fill={p.cyan} fontSize="10">CₙH₂ₙ  (IHD = 1)</text>
      <text x="116" y="190" textAnchor="middle" fill={p.muted} fontSize="9.5">Functional isomers of alkenes!</text>

      <rect x="224" y="42" width="192" height="178" rx="10" fill={p.card} stroke={p.cyan} />
      <text x="320" y="64" textAnchor="middle" fill={p.cyan} fontSize="11.5" fontWeight="700">Unsaturated (C=C / C≡C)</text>
      <text x="320" y="88" textAnchor="middle" fill={p.text} fontSize="10.2" fontWeight="700">Alkenes (Olefins, 1 π)</text>
      <text x="320" y="105" textAnchor="middle" fill={p.emerald} fontSize="10">CₙH₂ₙ  (sp², 120°)</text>
      <line x1="240" y1="120" x2="400" y2="120" stroke={p.border} />
      <text x="320" y="140" textAnchor="middle" fill={p.text} fontSize="10.2" fontWeight="700">Alkynes (Acetylenes, 2 π)</text>
      <text x="320" y="157" textAnchor="middle" fill={p.amber} fontSize="10">CₙH₂ₙ₋₂  (sp, 180°, IHD=2)</text>
      <line x1="240" y1="172" x2="400" y2="172" stroke={p.border} />
      <text x="320" y="190" textAnchor="middle" fill={p.muted} fontSize="9.5">Dienes also follow CₙH₂ₙ₋₂!</text>
      <text x="320" y="205" textAnchor="middle" fill={p.muted} fontSize="9.5">Decolourise Br₂/CCl₄ &amp; Baeyer</text>

      <rect x="428" y="42" width="192" height="178" rx="10" fill={p.card} stroke={p.emerald} />
      <text x="524" y="64" textAnchor="middle" fill={p.emerald} fontSize="11.5" fontWeight="700">Aromatic (Arenes)</text>
      <text x="524" y="88" textAnchor="middle" fill={p.text} fontSize="10.2" fontWeight="700">Benzenoid Rings (4n+2 π)</text>
      <text x="524" y="105" textAnchor="middle" fill={p.emerald} fontSize="9.8">Benzene (C₆H₆), Toluene,</text>
      <text x="524" y="121" textAnchor="middle" fill={p.emerald} fontSize="9.8">Naphthalene (C₁₀H₈, 10 π)</text>
      <line x1="444" y1="136" x2="604" y2="136" stroke={p.border} />
      <text x="524" y="156" textAnchor="middle" fill={p.text} fontSize="10.2" fontWeight="700">Non-Benzenoid Hydrocarbons</text>
      <text x="524" y="173" textAnchor="middle" fill={p.violet} fontSize="9.8">Azulene (C₁₀H₈ isomer!),</text>
      <text x="524" y="190" textAnchor="middle" fill={p.violet} fontSize="9.8">Tropolone (heteroatom-bearing)</text>
      <text x="524" y="207" textAnchor="middle" fill={p.rose} fontSize="9.2">PAHs carry toxic bioactivation risk!</text>
    </svg>
  );
};

export const HcEthaneButaneConformersDiagram: React.FC = () => {
  const p = useCh14DiagramPalette();
  return (
    <svg viewBox="0 0 640 242" className="w-full h-auto block" role="img" aria-label="Ethane torsional energy barrier 12.5 kJ/mol and n-butane anti gauche eclipsed conformational curve">
      <rect width="640" height="242" rx="14" fill={p.bg} />
      <text x="20" y="26" fill={p.text} fontSize="14" fontWeight="700">Conformational Energy Landscape: Ethane (12.5 kJ/mol) vs n-Butane (0 → 19 kJ/mol)</text>

      <rect x="20" y="42" width="210" height="184" rx="10" fill={p.card} stroke={p.amber} />
      <text x="125" y="62" textAnchor="middle" fill={p.amber} fontSize="11.5" fontWeight="700">Ethane Newman Projections</text>
      {/* Staggered */}
      <circle cx="72" cy="110" r="22" fill="none" stroke={p.emerald} strokeWidth="2" />
      <line x1="72" y1="110" x2="72" y2="82" stroke={p.text} strokeWidth="2" />
      <line x1="72" y1="110" x2="48" y2="126" stroke={p.text} strokeWidth="2" />
      <line x1="72" y1="110" x2="96" y2="126" stroke={p.text} strokeWidth="2" />
      <line x1="88" y1="94" x2="98" y2="84" stroke={p.emerald} strokeWidth="1.8" />
      <line x1="56" y1="94" x2="46" y2="84" stroke={p.emerald} strokeWidth="1.8" />
      <line x1="72" y1="132" x2="72" y2="145" stroke={p.emerald} strokeWidth="1.8" />
      <text x="72" y="164" textAnchor="middle" fill={p.emerald} fontSize="9.8" fontWeight="700">Staggered (60°)</text>
      <text x="72" y="179" textAnchor="middle" fill={p.muted} fontSize="9.2">Min E (0 kJ/mol)</text>

      {/* Eclipsed */}
      <circle cx="176" cy="110" r="22" fill="none" stroke={p.rose} strokeWidth="2" />
      <line x1="176" y1="110" x2="176" y2="82" stroke={p.text} strokeWidth="2" />
      <line x1="176" y1="110" x2="152" y2="126" stroke={p.text} strokeWidth="2" />
      <line x1="176" y1="110" x2="200" y2="126" stroke={p.text} strokeWidth="2" />
      <line x1="181" y1="88" x2="181" y2="75" stroke={p.rose} strokeWidth="1.8" />
      <line x1="154" y1="130" x2="144" y2="136" stroke={p.rose} strokeWidth="1.8" />
      <line x1="198" y1="130" x2="208" y2="136" stroke={p.rose} strokeWidth="1.8" />
      <text x="176" y="164" textAnchor="middle" fill={p.rose} fontSize="9.8" fontWeight="700">Eclipsed (0°)</text>
      <text x="176" y="179" textAnchor="middle" fill={p.muted} fontSize="9.2">+12.5 kJ/mol barrier</text>
      <text x="125" y="210" textAnchor="middle" fill={p.muted} fontSize="9.2">Torsional strain ~4.2 kJ/mol per H/H pair</text>

      {/* Butane curve */}
      <rect x="244" y="42" width="376" height="184" rx="10" fill={p.card} stroke={p.cyan} />
      <text x="432" y="62" textAnchor="middle" fill={p.cyan} fontSize="11.5" fontWeight="700">n-Butane (C2–C3) Dihedral Potential Curve</text>
      <line x1="274" y1="78" x2="274" y2="190" stroke={p.muted} strokeWidth="1.4" />
      <line x1="274" y1="190" x2="600" y2="190" stroke={p.muted} strokeWidth="1.4" />
      <path d="M 278 90 C 304 90 318 168 340 168 C 362 168 378 106 398 106 C 416 106 426 188 442 188 C 458 188 468 106 486 106 C 506 106 522 168 544 168 C 566 168 580 90 596 90" fill="none" stroke={p.amber} strokeWidth="2.5" />
      <circle cx="278" cy="90" r="4" fill={p.rose} />
      <text x="292" y="84" fill={p.rose} fontSize="9" fontWeight="700">Syn 0° (~19)</text>
      <circle cx="340" cy="168" r="4" fill={p.cyan} />
      <text x="340" y="156" textAnchor="middle" fill={p.cyan} fontSize="9" fontWeight="700">Gauche (3.8)</text>
      <circle cx="398" cy="106" r="4" fill={p.violet} />
      <text x="398" y="96" textAnchor="middle" fill={p.violet} fontSize="9">Eclipsed (~16)</text>
      <circle cx="442" cy="188" r="4.5" fill={p.emerald} />
      <text x="442" y="176" textAnchor="middle" fill={p.emerald} fontSize="9.5" fontWeight="700">Anti 180° (0 kJ/mol!)</text>
      <text x="436" y="210" textAnchor="middle" fill={p.muted} fontSize="9.5">Stability: Anti &gt; Gauche &gt; Part. Eclipsed &gt; Fully Eclipsed</text>
    </svg>
  );
};

export const HcAlkenePrepLindlarBirchDiagram: React.FC = () => {
  const p = useCh14DiagramPalette();
  return (
    <svg viewBox="0 0 640 236" className="w-full h-auto block" role="img" aria-label="Stereoselective reduction of alkynes to cis alkenes via Lindlar catalyst and trans alkenes via Na liquid NH3 plus Zaitsev elimination">
      <rect width="640" height="236" rx="14" fill={p.bg} />
      <text x="20" y="26" fill={p.text} fontSize="14" fontWeight="700">Alkene Synthesis: Stereoselective Alkyne Reductions &amp; Elimination Control</text>

      <rect x="20" y="42" width="330" height="178" rx="10" fill={p.card} stroke={p.border} />
      <text x="185" y="62" textAnchor="middle" fill={p.amber} fontSize="11.5" fontWeight="700">Internal Alkyne  R–C≡C–R′  Stereodivergence</text>
      <rect x="115" y="76" width="140" height="26" rx="6" fill={p.amberBg} stroke={p.amber} />
      <text x="185" y="93" textAnchor="middle" fill={p.amber} fontSize="10.5" fontWeight="700">R – C ≡ C – R′</text>

      <line x1="140" y1="102" x2="90" y2="128" stroke={p.emerald} strokeWidth="2" />
      <line x1="230" y1="102" x2="280" y2="128" stroke={p.cyan} strokeWidth="2" />

      <rect x="30" y="128" width="144" height="80" rx="8" fill={p.cardAlt} stroke={p.emerald} />
      <text x="102" y="146" textAnchor="middle" fill={p.emerald} fontSize="10" fontWeight="700">Lindlar’s Catalyst</text>
      <text x="102" y="162" textAnchor="middle" fill={p.muted} fontSize="9.2">H₂, Pd/CaCO₃ + Quinoline</text>
      <text x="102" y="182" textAnchor="middle" fill={p.text} fontSize="10" fontWeight="700">Syn Addition → cis-Alkene</text>
      <text x="102" y="198" textAnchor="middle" fill={p.muted} fontSize="9">Higher bp &amp; nonzero μ</text>

      <rect x="188" y="128" width="148" height="80" rx="8" fill={p.cardAlt} stroke={p.cyan} />
      <text x="262" y="146" textAnchor="middle" fill={p.cyan} fontSize="10" fontWeight="700">Birch-Type Dissolving Metal</text>
      <text x="262" y="162" textAnchor="middle" fill={p.muted} fontSize="9.2">Na / Liquid NH₃ (196 K)</text>
      <text x="262" y="182" textAnchor="middle" fill={p.text} fontSize="10" fontWeight="700">Anti Addition → trans-Alkene</text>
      <text x="262" y="198" textAnchor="middle" fill={p.muted} fontSize="9">Tighter packing → higher mp</text>

      <rect x="364" y="42" width="256" height="178" rx="10" fill={p.card} stroke={p.violet} />
      <text x="492" y="62" textAnchor="middle" fill={p.violet} fontSize="11.5" fontWeight="700">β-Elimination Routes &amp; Trends</text>
      <text x="378" y="88" fill={p.text} fontSize="10" fontWeight="700">1. Dehydrohalogenation (alc. KOH):</text>
      <text x="378" y="104" fill={p.muted} fontSize="9.4">Rate: 3° &gt; 2° &gt; 1° RX; R–I &gt; R–Br &gt; R–Cl</text>
      <text x="378" y="122" fill={p.emerald} fontSize="9.6" fontWeight="700">Zaitsev: More substituted (more α-H) C=C!</text>
      <text x="378" y="148" fill={p.text} fontSize="10" fontWeight="700">2. Vicinal Dihalide (Zn / Δ):</text>
      <text x="378" y="164" fill={p.muted} fontSize="9.4">CH₂Br–CH₂Br + Zn → CH₂=CH₂ + ZnBr₂</text>
      <text x="378" y="188" fill={p.text} fontSize="10" fontWeight="700">3. Acid Dehydration (conc. H₂SO₄):</text>
      <text x="378" y="204" fill={p.rose} fontSize="9.4">Carbocation intermediate! Watch 1,2-H⁻/Me shift!</text>
    </svg>
  );
};

export const HcAlkeneMarkovnikovPeroxideOzonolysisDiagram: React.FC = () => {
  const p = useCh14DiagramPalette();
  return (
    <svg viewBox="0 0 640 240" className="w-full h-auto block" role="img" aria-label="Markovnikov ionic addition vs Kharasch anti-Markovnikov HBr peroxide radical path plus reductive ozonolysis cleavage">
      <rect width="640" height="240" rx="14" fill={p.bg} />
      <text x="20" y="26" fill={p.text} fontSize="14" fontWeight="700">Propene Addition Control (Ionic Markovnikov vs Radical Kharasch) &amp; Ozonolysis</text>

      <rect x="20" y="42" width="380" height="182" rx="10" fill={p.card} stroke={p.border} />
      <text x="210" y="62" textAnchor="middle" fill={p.amber} fontSize="11.5" fontWeight="700">CH₃–CH=CH₂  +  HBr Regioselectivity Flip</text>

      <rect x="34" y="76" width="168" height="134" rx="8" fill={p.cardAlt} stroke={p.cyan} />
      <text x="118" y="96" textAnchor="middle" fill={p.cyan} fontSize="10.5" fontWeight="700">Ionic (No Peroxide)</text>
      <text x="118" y="114" textAnchor="middle" fill={p.text} fontSize="9.8">H⁺ adds first → 2° C⁺:</text>
      <text x="118" y="132" textAnchor="middle" fill={p.amber} fontSize="10" fontWeight="700">CH₃–CH⁺–CH₃</text>
      <text x="118" y="152" textAnchor="middle" fill={p.emerald} fontSize="10" fontWeight="700">→ 2-Bromopropane</text>
      <text x="118" y="172" textAnchor="middle" fill={p.muted} fontSize="9.2">Applies to HCl, HBr, HI,</text>
      <text x="118" y="187" textAnchor="middle" fill={p.muted} fontSize="9.2">H₂SO₄ &amp; H₂O/H⁺!</text>

      <rect x="216" y="76" width="170" height="134" rx="8" fill={p.cardAlt} stroke={p.rose} />
      <text x="301" y="96" textAnchor="middle" fill={p.rose} fontSize="10.5" fontWeight="700">Kharasch ((PhCOO)₂)</text>
      <text x="301" y="114" textAnchor="middle" fill={p.text} fontSize="9.8">Br• adds first → 2° radical:</text>
      <text x="301" y="132" textAnchor="middle" fill={p.amber} fontSize="10" fontWeight="700">CH₃–CH•–CH₂Br</text>
      <text x="301" y="152" textAnchor="middle" fill={p.emerald} fontSize="10" fontWeight="700">→ 1-Bromopropane</text>
      <text x="301" y="172" textAnchor="middle" fill={p.rose} fontSize="9.2" fontWeight="700">ONLY HBr works cleanly!</text>
      <text x="301" y="187" textAnchor="middle" fill={p.muted} fontSize="9">HCl (step 2 endo) &amp; HI (step 1 endo) fail</text>

      <rect x="414" y="42" width="206" height="182" rx="10" fill={p.card} stroke={p.emerald} />
      <text x="517" y="62" textAnchor="middle" fill={p.emerald} fontSize="11" fontWeight="700">Reductive Ozonolysis</text>
      <text x="517" y="84" textAnchor="middle" fill={p.text} fontSize="10">1. O₃  2. Zn / H₂O (or Me₂S)</text>
      <rect x="430" y="96" width="174" height="58" rx="8" fill={p.emeraldBg} stroke={p.emerald} />
      <text x="517" y="114" textAnchor="middle" fill={p.text} fontSize="10.2" fontWeight="700">R₁R₂C=CR₃R₄  →  Snip C=C!</text>
      <text x="517" y="134" textAnchor="middle" fill={p.emerald} fontSize="10.2" fontWeight="700">R₁R₂C=O  +  O=CR₃R₄</text>
      <text x="517" y="174" textAnchor="middle" fill={p.muted} fontSize="9.4">Cold alk. KMnO₄ (Baeyer):</text>
      <text x="517" y="190" textAnchor="middle" fill={p.text} fontSize="9.4">purple fades → colourless vic-diol</text>
      <text x="517" y="206" textAnchor="middle" fill={p.muted} fontSize="9.4">Hot KMnO₄/H⁺ cleaves to acids/CO₂</text>
    </svg>
  );
};

export const HcAlkyneAcidityKucherovRingDiagram: React.FC = () => {
  const p = useCh14DiagramPalette();
  return (
    <svg viewBox="0 0 640 236" className="w-full h-auto block" role="img" aria-label="Terminal alkyne acidity, Kucherov Hg2+/H+ hydration tautomerism, and red-hot iron cyclic trimerisation to benzene">
      <rect width="640" height="236" rx="14" fill={p.bg} />
      <text x="20" y="26" fill={p.text} fontSize="14" fontWeight="700">Alkyne Signature Chemistry: Acidic ≡C–H, Kucherov Hydration &amp; Iron Trimerisation</text>

      <rect x="20" y="42" width="192" height="178" rx="10" fill={p.card} stroke={p.amber} />
      <text x="116" y="62" textAnchor="middle" fill={p.amber} fontSize="11.2" fontWeight="700">sp Acidic Terminal H</text>
      <text x="116" y="84" textAnchor="middle" fill={p.text} fontSize="10" fontWeight="700">HC≡CH &gt; H₂C=CH₂ &gt; C₂H₆</text>
      <text x="116" y="102" textAnchor="middle" fill={p.muted} fontSize="9.3">50% s-char → tight C–H hold</text>
      <line x1="34" y1="116" x2="198" y2="116" stroke={p.border} />
      <text x="34" y="136" fill={p.cyan} fontSize="9.8" fontWeight="700">Distinguish R–C≡C–H:</text>
      <text x="34" y="154" fill={p.text} fontSize="9.5">• + NaNH₂ / Na → H₂↑ (Salt)</text>
      <text x="34" y="172" fill={p.text} fontSize="9.5">• + [Ag(NH₃)₂]⁺ → White ppt</text>
      <text x="34" y="190" fill={p.rose} fontSize="9.5">• + [Cu(NH₃)₂]⁺ → Red ppt!</text>
      <text x="34" y="206" fill={p.muted} fontSize="9">(But-2-yne fails all 3!)</text>

      <rect x="224" y="42" width="196" height="178" rx="10" fill={p.card} stroke={p.cyan} />
      <text x="322" y="62" textAnchor="middle" fill={p.cyan} fontSize="11.2" fontWeight="700">Kucherov Hydration (333 K)</text>
      <text x="322" y="82" textAnchor="middle" fill={p.muted} fontSize="9.5">H₂O + HgSO₄ / dil. H₂SO₄</text>
      <rect x="238" y="96" width="168" height="52" rx="8" fill={p.cardAlt} stroke={p.cyan} />
      <text x="322" y="114" textAnchor="middle" fill={p.text} fontSize="9.6" fontWeight="700">HC≡CH → [CH₂=CH–OH]</text>
      <text x="322" y="134" textAnchor="middle" fill={p.amber} fontSize="10" fontWeight="700">⇌  CH₃–CHO (Ethanal)</text>
      <text x="322" y="170" textAnchor="middle" fill={p.emerald} fontSize="9.6" fontWeight="700">Higher Alkynes (≥ 3C):</text>
      <text x="322" y="188" textAnchor="middle" fill={p.text} fontSize="9.5">CH₃–C≡CH → Propanone!</text>
      <text x="322" y="204" textAnchor="middle" fill={p.muted} fontSize="9">(Only ethyne gives aldehyde!)</text>

      <rect x="432" y="42" width="188" height="178" rx="10" fill={p.card} stroke={p.emerald} />
      <text x="526" y="62" textAnchor="middle" fill={p.emerald} fontSize="11.2" fontWeight="700">Cyclic Trimerisation</text>
      <text x="526" y="84" textAnchor="middle" fill={p.text} fontSize="10" fontWeight="700">3 HC≡CH  →  C₆H₆</text>
      <text x="526" y="102" textAnchor="middle" fill={p.amber} fontSize="9.6" fontWeight="700">Red-Hot Fe Tube, 873 K</text>
      <line x1="446" y1="118" x2="606" y2="118" stroke={p.border} />
      <text x="526" y="138" textAnchor="middle" fill={p.text} fontSize="9.8" fontWeight="700">3 CH₃–C≡CH → Mesitylene</text>
      <text x="526" y="156" textAnchor="middle" fill={p.muted} fontSize="9.2">(1,3,5-trimethylbenzene)</text>
      <text x="526" y="182" textAnchor="middle" fill={p.violet} fontSize="9.6" fontWeight="700">Industrial Route:</text>
      <text x="526" y="198" textAnchor="middle" fill={p.muted} fontSize="9.2">Aliphatic → Aromatic Bridge</text>
    </svg>
  );
};

export const HcAromaticHuckelMatrixDiagram: React.FC = () => {
  const p = useCh14DiagramPalette();
  return (
    <svg viewBox="0 0 640 240" className="w-full h-auto block" role="img" aria-label="Benzene 150 kJ/mol resonance energy stabilization and Huckel 4n+2 pi vs 4n anti-aromatic vs non-aromatic comparison">
      <rect width="640" height="240" rx="14" fill={p.bg} />
      <text x="20" y="26" fill={p.text} fontSize="14" fontWeight="700">Hückel Aromaticity Rules &amp; Benzene Resonance Stabilisation (150 kJ/mol)</text>

      <rect x="20" y="42" width="218" height="182" rx="10" fill={p.card} stroke={p.amber} />
      <text x="129" y="62" textAnchor="middle" fill={p.amber} fontSize="11.2" fontWeight="700">Benzene Energy Proof</text>
      <text x="34" y="86" fill={p.text} fontSize="9.8">1 C=C ΔH_hyd = −120 kJ/mol</text>
      <text x="34" y="104" fill={p.muted} fontSize="9.8">Predicted 1,3,5-triene = −360 kJ/mol</text>
      <text x="34" y="124" fill={p.emerald} fontSize="10" fontWeight="700">Measured C₆H₆ = −208 kJ/mol!</text>
      <rect x="34" y="138" width="190" height="44" rx="8" fill={p.amberBg} stroke={p.amber} />
      <text x="129" y="156" textAnchor="middle" fill={p.amber} fontSize="10.2" fontWeight="700">Resonance Energy = 152 (~150)</text>
      <text x="129" y="172" textAnchor="middle" fill={p.text} fontSize="9.5">kJ/mol extra stabilisation!</text>
      <text x="129" y="206" textAnchor="middle" fill={p.muted} fontSize="9.3">All 6 C–C = 139 pm (halfway 154/134)</text>

      <rect x="250" y="42" width="370" height="182" rx="10" fill={p.card} stroke={p.cyan} />
      <text x="435" y="62" textAnchor="middle" fill={p.cyan} fontSize="11.2" fontWeight="700">Three-Bucket Planar Loop Classification</text>

      <rect x="264" y="76" width="342" height="42" rx="6" fill={p.emeraldBg} stroke={p.emerald} />
      <text x="276" y="94" fill={p.emerald} fontSize="10.2" fontWeight="700">Aromatic (4n + 2)π : 2, 6, 10, 14 π (Planar, cyclic, conjugated)</text>
      <text x="276" y="110" fill={p.text} fontSize="9.4">C₃H₃⁺ (2π), C₅H₅⁻ / Benzene / Pyridine (6π), C₇H₇⁺ (6π), Naphthalene (10π)</text>

      <rect x="264" y="126" width="342" height="42" rx="6" fill={p.roseBg} stroke={p.rose} />
      <text x="276" y="144" fill={p.rose} fontSize="10.2" fontWeight="700">Anti-Aromatic (4n)π : 4, 8, 12 π (Flat &amp; severely destabilised!)</text>
      <text x="276" y="160" fill={p.text} fontSize="9.4">Cyclobutadiene (4π, rectangular), Cyclopentadienyl cation C₅H₅⁺ (4π)</text>

      <rect x="264" y="176" width="342" height="38" rx="6" fill={p.cardAlt} stroke={p.border} />
      <text x="276" y="194" fill={p.amber} fontSize="10.2" fontWeight="700">Non-Aromatic: Non-planar OR sp³ break in conjugation!</text>
      <text x="276" y="208" fill={p.muted} fontSize="9.4">Cyclooctatetraene (8π puckers into tub to dodge anti-aromaticity!), 1,3-Cyclopentadiene</text>
    </svg>
  );
};

export const HcEasMechanismDirectingDiagram: React.FC = () => {
  const p = useCh14DiagramPalette();
  return (
    <svg viewBox="0 0 640 240" className="w-full h-auto block" role="img" aria-label="Electrophilic aromatic substitution sigma complex pathway, Friedel Crafts rearrangement trap, and o/p vs meta directors">
      <rect width="640" height="240" rx="14" fill={p.bg} />
      <text x="20" y="26" fill={p.text} fontSize="14" fontWeight="700">Electrophilic Aromatic Substitution (EAS): Arenium σ-Complex, F–C Traps &amp; Directives</text>

      <rect x="20" y="42" width="290" height="182" rx="10" fill={p.card} stroke={p.border} />
      <text x="34" y="62" fill={p.amber} fontSize="11" fontWeight="700">3-Step Substitution Preserves Aromaticity</text>
      <text x="34" y="82" fill={p.text} fontSize="9.6">1. π-e⁻ attack E⁺ (RDS slow!) → Arenium ion (σ-complex)</text>
      <text x="34" y="98" fill={p.cyan} fontSize="9.6">2. Fast deprotonation restores 6π benzene ring</text>
      <line x1="34" y1="110" x2="296" y2="110" stroke={p.border} />
      <text x="34" y="128" fill={p.text} fontSize="9.6" fontWeight="700">Key E⁺ Generators:</text>
      <text x="34" y="144" fill={p.muted} fontSize="9.3">• Nitration (HNO₃+H₂SO₄): NO₂⁺  | Halogen: Cl⁺/AlCl₄⁻</text>
      <text x="34" y="160" fill={p.muted} fontSize="9.3">• Sulfonation (Fuming H₂SO₄): SO₃ (reversible + KIE!)</text>
      <text x="34" y="182" fill={p.rose} fontSize="9.5" fontWeight="700">Friedel–Crafts Traps:</text>
      <text x="34" y="198" fill={p.rose} fontSize="9.2">• Alkylation w/ n-PrCl rearranges → iso-Propylbenzene!</text>
      <text x="34" y="214" fill={p.rose} fontSize="9.2">• FAILS for Nitrobenzene (−R) &amp; Aniline (Lewis salt w/ AlCl₃)!</text>

      <rect x="324" y="42" width="296" height="182" rx="10" fill={p.card} stroke={p.emerald} />
      <text x="338" y="62" fill={p.emerald} fontSize="11" fontWeight="700">Directive Control &amp; Exhaustive Reactions</text>
      <text x="338" y="84" fill={p.emerald} fontSize="9.8" fontWeight="700">Ortho / Para + Activating (+R / +I):</text>
      <text x="338" y="100" fill={p.text} fontSize="9.3">–NH₂, –NHR, –OH, –OR, –NHCOCH₃, –CH₃, –C₂H₅</text>
      <text x="338" y="122" fill={p.amber} fontSize="9.8" fontWeight="700">Ortho / Para + Deactivating (Exception!):</text>
      <text x="338" y="138" fill={p.text} fontSize="9.3">–F, –Cl, –Br, –I  (−I slows rate; +R steers o/p!)</text>
      <text x="338" y="160" fill={p.rose} fontSize="9.8" fontWeight="700">Meta + Deactivating (−R / −I):</text>
      <text x="338" y="176" fill={p.text} fontSize="9.3">–NO₂, –CN, –CHO, –COR, –COOH, –SO₃H</text>
      <line x1="338" y1="188" x2="606" y2="188" stroke={p.border} />
      <text x="338" y="206" fill={p.cyan} fontSize="9.3" fontWeight="700">Special Addition: Benzene + 3 Cl₂ + UV (500 K) → BHC (C₆H₆Cl₆)!</text>
    </svg>
  );
};

export const HcPahCarcinogenicityBioactivationDiagram: React.FC = () => {
  const p = useCh14DiagramPalette();
  return (
    <svg viewBox="0 0 640 232" className="w-full h-auto block" role="img" aria-label="Carcinogenic polycyclic aromatic hydrocarbons and Cytochrome P450 diol-epoxide DNA adduct mechanism">
      <rect width="640" height="232" rx="14" fill={p.bg} />
      <text x="20" y="26" fill={p.text} fontSize="14" fontWeight="700">Carcinogenicity &amp; Toxicity: PAH Sources, CYP450 Epoxidation &amp; DNA Adducts</text>

      <rect x="20" y="42" width="290" height="176" rx="10" fill={p.card} stroke={p.rose} />
      <text x="34" y="64" fill={p.rose} fontSize="11.5" fontWeight="700">Toxic vs Benign Benchmarks (NCERT/IAT)</text>
      <text x="34" y="88" fill={p.text} fontSize="9.8" fontWeight="700">• Benzene (C₆H₆):</text>
      <text x="34" y="104" fill={p.muted} fontSize="9.3">Bone marrow toxin (aplastic anaemia/leukaemia risk);</text>
      <text x="34" y="119" fill={p.emerald} fontSize="9.3">lab solvent often replaced by safer **Toluene**!</text>
      <text x="34" y="142" fill={p.rose} fontSize="9.8" fontWeight="700">• Carcinogenic Polyanuclear PAHs (≥ 3 Fused Rings):</text>
      <text x="34" y="158" fill={p.text} fontSize="9.3">1,2-Benzanthracene, Benzo[a]pyrene,</text>
      <text x="34" y="174" fill={p.text} fontSize="9.3">1,2,5,6-Dibenzanthracene, 9,10-Dimethyl-1,2-benzanthracene</text>
      <text x="34" y="198" fill={p.muted} fontSize="9.2">Origin: Incomplete combustion of tobacco, coal, diesel soot</text>

      <rect x="326" y="42" width="294" height="176" rx="10" fill={p.card} stroke={p.amber} />
      <text x="340" y="64" fill={p.amber} fontSize="11.5" fontWeight="700">Metabolic Bioactivation Chain</text>
      <rect x="342" y="78" width="262" height="30" rx="6" fill={p.cardAlt} stroke={p.border} />
      <text x="473" y="97" textAnchor="middle" fill={p.text} fontSize="10" fontWeight="700">1. Lipophilic PAH (e.g. Benzo[a]pyrene)</text>
      <line x1="473" y1="108" x2="473" y2="122" stroke={p.amber} strokeWidth="1.8" />
      <rect x="342" y="122" width="262" height="32" rx="6" fill={p.amberBg} stroke={p.amber} />
      <text x="473" y="142" textAnchor="middle" fill={p.amber} fontSize="10" fontWeight="700">2. Hepatic CYP450 → Reactive Diol-Epoxide</text>
      <line x1="473" y1="154" x2="473" y2="168" stroke={p.rose} strokeWidth="1.8" />
      <rect x="342" y="168" width="262" height="36" rx="6" fill={p.roseBg} stroke={p.rose} />
      <text x="473" y="185" textAnchor="middle" fill={p.rose} fontSize="9.8" fontWeight="700">3. Electrophilic Epoxide + DNA Guanine NH₂</text>
      <text x="473" y="199" textAnchor="middle" fill={p.text} fontSize="9">→ Bulky Covalent Adduct → Replication Errors</text>
    </svg>
  );
};

export function renderChapter14Diagram(key: string): React.ReactNode {
  switch (key) {
    case 'hc-classification-map':
      return <HcClassificationMapDiagram />;
    case 'hc-ethane-butane-conformers':
      return <HcEthaneButaneConformersDiagram />;
    case 'hc-alkene-prep-lindlar-birch':
      return <HcAlkenePrepLindlarBirchDiagram />;
    case 'hc-alkene-markovnikov-peroxide-ozonolysis':
      return <HcAlkeneMarkovnikovPeroxideOzonolysisDiagram />;
    case 'hc-alkyne-acidity-kucherov-ring':
      return <HcAlkyneAcidityKucherovRingDiagram />;
    case 'hc-aromatic-huckel-matrix':
      return <HcAromaticHuckelMatrixDiagram />;
    case 'hc-eas-mechanism-directing':
      return <HcEasMechanismDirectingDiagram />;
    case 'hc-pah-carcinogenicity-bioactivation':
      return <HcPahCarcinogenicityBioactivationDiagram />;
    default:
      return null;
  }
}
