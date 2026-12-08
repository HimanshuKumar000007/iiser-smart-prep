import React from 'react';
import { useSafeIsLight } from '../../../../shared/chem-revision/ChemMathView';

export function useCh16DiagramPalette() {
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

export const AlcClassificationNomenclatureDiagram: React.FC = () => {
  const p = useCh16DiagramPalette();
  return (
    <svg viewBox="0 0 640 242" className="w-full h-auto block" role="img" aria-label="Classification of Alcohols, Phenols, and Ethers by hydroxyl count, carbon degree, allylic/benzylic/vinylic hybridisation, and simple vs mixed ethers">
      <rect width="640" height="242" rx="14" fill={p.bg} />
      <text x="20" y="26" fill={p.text} fontSize="14" fontWeight="700">Classification &amp; Nomenclature Blueprint: Alcohols, Phenols &amp; Ethers</text>

      <rect x="20" y="42" width="194" height="184" rx="10" fill={p.card} stroke={p.amber} />
      <text x="117" y="64" textAnchor="middle" fill={p.amber} fontSize="11.2" fontWeight="700">Alcohols (Aliphatic –OH)</text>
      <text x="34" y="88" fill={p.text} fontSize="9.8" fontWeight="700">By –OH Count</text>
      <text x="34" y="104" fill={p.muted} fontSize="9.2">Mono (EtOH) · Di (Glycol) · Tri (Glycerol)</text>
      <text x="34" y="128" fill={p.emerald} fontSize="9.8" fontWeight="700">sp³ C–OH Families</text>
      <text x="34" y="144" fill={p.text} fontSize="9.3">• Alkyl (1° / 2° / 3° α-carbons on C–OH)</text>
      <text x="34" y="160" fill={p.text} fontSize="9.3">• Allylic: CH₂=CH–CH₂OH (sp³)</text>
      <text x="34" y="176" fill={p.text} fontSize="9.3">• Benzylic: Ph–CH₂OH (sp³)</text>
      <line x1="34" y1="188" x2="198" y2="188" stroke={p.border} />
      <text x="34" y="206" fill={p.rose} fontSize="9.3" fontWeight="700">Vinylic (sp²): CH₂=CH–OH ⇌ CH₃CHO!</text>

      <rect x="226" y="42" width="194" height="184" rx="10" fill={p.card} stroke={p.cyan} />
      <text x="323" y="64" textAnchor="middle" fill={p.cyan} fontSize="11.2" fontWeight="700">Phenols (sp² Ar–OH)</text>
      <text x="240" y="88" fill={p.text} fontSize="9.8" fontWeight="700">–OH Directly on Benzene Ring</text>
      <text x="240" y="106" fill={p.muted} fontSize="9.2">Mono: Phenol · o/m/p-Cresols</text>
      <text x="240" y="124" fill={p.text} fontSize="9.4" fontWeight="700">Dihydric Benzene-diols (Key Names!):</text>
      <text x="240" y="140" fill={p.emerald} fontSize="9.2">• 1,2-diol: Catechol</text>
      <text x="240" y="156" fill={p.amber} fontSize="9.2">• 1,3-diol: Resorcinol</text>
      <text x="240" y="172" fill={p.cyan} fontSize="9.2">• 1,4-diol: Hydroquinone (Quinol)</text>
      <line x1="240" y1="188" x2="404" y2="188" stroke={p.border} />
      <text x="240" y="206" fill={p.muted} fontSize="9">Prefix &apos;hydroxy-&apos; only if –COOH/–CHO wins!</text>

      <rect x="432" y="42" width="188" height="184" rx="10" fill={p.card} stroke={p.emerald} />
      <text x="526" y="64" textAnchor="middle" fill={p.emerald} fontSize="11.2" fontWeight="700">Ethers (R–O–R′)</text>
      <text x="446" y="88" fill={p.amber} fontSize="9.8" fontWeight="700">1. Symmetrical (Simple: R = R′)</text>
      <text x="446" y="104" fill={p.text} fontSize="9.2">C₂H₅–O–C₂H₅ → Ethoxyethane</text>
      <text x="446" y="128" fill={p.cyan} fontSize="9.8" fontWeight="700">2. Unsymmetrical (Mixed: R ≠ R′)</text>
      <text x="446" y="144" fill={p.text} fontSize="9.2">CH₃–O–C₂H₅ → Methoxyethane</text>
      <text x="446" y="160" fill={p.text} fontSize="9.2">Ph–O–CH₃ → Anisole (Methoxybenzene)</text>
      <line x1="446" y1="176" x2="604" y2="176" stroke={p.border} />
      <text x="446" y="196" fill={p.emerald} fontSize="9.1" fontWeight="700">IUPAC Rule: Shorter chain becomes</text>
      <text x="446" y="210" fill={p.emerald} fontSize="9.1" fontWeight="700">Alkoxy substituent on longer alkane!</text>
    </svg>
  );
};

export const AlcFunctionalGroupGeometriesDiagram: React.FC = () => {
  const p = useCh16DiagramPalette();
  return (
    <svg viewBox="0 0 640 230" className="w-full h-auto block" role="img" aria-label="Bond angles and C-O distances across Methanol 108.9 deg 142 pm, Phenol 109.0 deg 136 pm, and Dimethyl Ether 111.7 deg 141 pm">
      <rect width="640" height="230" rx="14" fill={p.bg} />
      <text x="20" y="26" fill={p.text} fontSize="14" fontWeight="700">Structures of Functional Groups: Bond Angle &amp; C–O Length Anomalies (sp³ O)</text>

      <rect x="20" y="42" width="192" height="172" rx="10" fill={p.card} stroke={p.cyan} />
      <text x="116" y="64" textAnchor="middle" fill={p.cyan} fontSize="11.5" fontWeight="700">Methanol (CH₃–O–H)</text>
      <text x="116" y="92" textAnchor="middle" fill={p.text} fontSize="15" fontWeight="800">108.9°</text>
      <text x="116" y="112" textAnchor="middle" fill={p.amber} fontSize="10.5" fontWeight="700">C–O: 142 pm (single)</text>
      <text x="116" y="132" textAnchor="middle" fill={p.muted} fontSize="9.3">O–H: 96 pm</text>
      <text x="116" y="160" textAnchor="middle" fill={p.muted} fontSize="9.2">Two O lone pairs compress</text>
      <text x="116" y="175" textAnchor="middle" fill={p.muted} fontSize="9.2">below tetrahedral 109.5°</text>
      <text x="116" y="198" textAnchor="middle" fill={p.cyan} fontSize="9.2" fontWeight="700">sp³ C attached cleanly to sp³ O</text>

      <rect x="224" y="42" width="192" height="172" rx="10" fill={p.cardAlt} stroke={p.emerald} />
      <text x="320" y="64" textAnchor="middle" fill={p.emerald} fontSize="11.5" fontWeight="700">Phenol (C₆H₅–O–H)</text>
      <text x="320" y="92" textAnchor="middle" fill={p.text} fontSize="15" fontWeight="800">109.0°</text>
      <rect x="236" y="100" width="168" height="22" rx="5" fill={p.emeraldBg} stroke={p.emerald} />
      <text x="320" y="115" textAnchor="middle" fill={p.emerald} fontSize="10.5" fontWeight="700">C–O: 136 pm ← SHORTEST!</text>
      <text x="320" y="148" textAnchor="middle" fill={p.muted} fontSize="9.2">1. +R lone-pair double bond</text>
      <text x="320" y="164" textAnchor="middle" fill={p.muted} fontSize="9.2">2. Smaller sp² ring carbon</text>
      <text x="320" y="198" textAnchor="middle" fill={p.emerald} fontSize="9.2" fontWeight="700">Resists mild C–O cleavage!</text>

      <rect x="428" y="42" width="192" height="172" rx="10" fill={p.card} stroke={p.amber} />
      <text x="524" y="64" textAnchor="middle" fill={p.amber} fontSize="11.5" fontWeight="700">Dimethyl Ether (CH₃–O–CH₃)</text>
      <rect x="444" y="74" width="160" height="26" rx="6" fill={p.amberBg} stroke={p.amber} />
      <text x="524" y="92" textAnchor="middle" fill={p.amber} fontSize="15" fontWeight="800">111.7° ← WIDEST!</text>
      <text x="524" y="118" textAnchor="middle" fill={p.text} fontSize="10.5" fontWeight="700">C–O: 141 pm</text>
      <text x="524" y="148" textAnchor="middle" fill={p.muted} fontSize="9.2">Steric clash between TWO</text>
      <text x="524" y="164" textAnchor="middle" fill={p.muted} fontSize="9.2">bulky –CH₃ groups widens C–O–C</text>
      <text x="524" y="198" textAnchor="middle" fill={p.amber} fontSize="9.2" fontWeight="700">Polar net μ ≈ 1.18 D (bent!)</text>
    </svg>
  );
};

export const AlcHydrationHydroborationGrignardDiagram: React.FC = () => {
  const p = useCh16DiagramPalette();
  return (
    <svg viewBox="0 0 640 236" className="w-full h-auto block" role="img" aria-label="Alkene acid hydration Markovnikov vs hydroboration-oxidation syn anti-Markovnikov, plus Grignard synthesis of 1°, 2°, and 3° alcohols">
      <rect width="640" height="236" rx="14" fill={p.bg} />
      <text x="20" y="26" fill={p.text} fontSize="14" fontWeight="700">Preparations of Alcohols: Alkene Routes &amp; Grignard Carbonyl Logic</text>

      <rect x="20" y="42" width="296" height="178" rx="10" fill={p.card} stroke={p.cyan} />
      <text x="34" y="64" fill={p.cyan} fontSize="11.2" fontWeight="700">Propene Addition Switch: R–CH=CH₂</text>
      <rect x="34" y="76" width="268" height="58" rx="8" fill={p.amberBg} stroke={p.amber} />
      <text x="44" y="94" fill={p.amber} fontSize="10" fontWeight="700">1. Acid Hydration (H₂O / H⁺)</text>
      <text x="44" y="110" fill={p.text} fontSize="9.5">Carbocation + Possible 1,2-Shifts!</text>
      <text x="44" y="125" fill={p.text} fontSize="9.3">Propene → Propan-2-ol (Markovnikov)</text>

      <rect x="34" y="144" width="268" height="62" rx="8" fill={p.emeraldBg} stroke={p.emerald} />
      <text x="44" y="162" fill={p.emerald} fontSize="10" fontWeight="700">2. Hydroboration–Oxidation (BH₃/THF → H₂O₂/OH⁻)</text>
      <text x="44" y="178" fill={p.text} fontSize="9.5">Anti-Markovnikov SYN (NO carbocation shifts!)</text>
      <text x="44" y="194" fill={p.text} fontSize="9.3">Propene → Propan-1-ol (High Yield!)</text>

      <rect x="328" y="42" width="292" height="178" rx="10" fill={p.card} stroke={p.violet} />
      <text x="342" y="64" fill={p.violet} fontSize="11.2" fontWeight="700">Grignard (R–MgX → H₂O/H⁺) Ladder</text>
      <text x="342" y="92" fill={p.emerald} fontSize="10" fontWeight="700">• + Methanal (HCHO) ──▶ 1° Alcohol</text>
      <text x="352" y="108" fill={p.muted} fontSize="9.1">Adds +1 CH₂OH carbon cleanly</text>
      <text x="342" y="132" fill={p.amber} fontSize="10" fontWeight="700">• + Other Aldehyde (R′CHO) ──▶ 2° Alcohol</text>
      <text x="352" y="148" fill={p.muted} fontSize="9.1">Secondary R–CH(OH)–R′ carbon skeleton</text>
      <text x="342" y="172" fill={p.rose} fontSize="10" fontWeight="700">• + Ketone / Ester (2 mol) ──▶ 3° Alcohol</text>
      <text x="352" y="188" fill={p.muted} fontSize="9.1">NaBH₄ reduces RCHO/RCOR′ ONLY (not RCOOH!)</text>
      <text x="352" y="206" fill={p.cyan} fontSize="9.1" fontWeight="700">LiAlH₄ reduces ALL including acids &amp; esters</text>
    </svg>
  );
};

export const AlcCumeneHbondNitrophenolsDiagram: React.FC = () => {
  const p = useCh16DiagramPalette();
  return (
    <svg viewBox="0 0 640 232" className="w-full h-auto block" role="img" aria-label="Cumene hydroperoxide industrial route to phenol plus acetone, and o-nitrophenol intramolecular chelation vs p-nitrophenol intermolecular H-bonding">
      <rect width="640" height="232" rx="14" fill={p.bg} />
      <text x="20" y="26" fill={p.text} fontSize="14" fontWeight="700">Cumene Phenol Synthesis &amp; Nitrophenol H-Bonding Anomaly</text>

      <rect x="20" y="42" width="320" height="174" rx="10" fill={p.card} stroke={p.amber} />
      <text x="34" y="64" fill={p.amber} fontSize="11.2" fontWeight="700">Industrial Cumene Process (Two High-Value Products!)</text>
      <text x="34" y="92" fill={p.text} fontSize="10" fontWeight="700">1. Benzene + Propene/H₃PO₄ → Cumene (Isopropylbenzene)</text>
      <text x="34" y="118" fill={p.cyan} fontSize="10" fontWeight="700">2. Cumene + O₂ (air autoxidation)</text>
      <text x="44" y="134" fill={p.muted} fontSize="9.4">→ Cumene hydroperoxide Ph–C(CH₃)₂–O–OH</text>
      <text x="34" y="160" fill={p.emerald} fontSize="10" fontWeight="700">3. Dil. H₂SO₄ / Δ Rearrangement</text>
      <rect x="34" y="170" width="290" height="32" rx="6" fill={p.emeraldBg} stroke={p.emerald} />
      <text x="179" y="190" textAnchor="middle" fill={p.emerald} fontSize="10.2" fontWeight="700">PhOH (Phenol) + CH₃COCH₃ (Acetone!!)</text>

      <rect x="354" y="42" width="266" height="174" rx="10" fill={p.cardAlt} stroke={p.cyan} />
      <text x="487" y="64" textAnchor="middle" fill={p.cyan} fontSize="11.2" fontWeight="700">o- vs p-Nitrophenol Separation</text>
      <text x="368" y="92" fill={p.rose} fontSize="10" fontWeight="700">ortho-Nitrophenol (Intramolecular)</text>
      <text x="368" y="108" fill={p.muted} fontSize="9.2">Self-chelated O–H···O=N (6-membered ring)</text>
      <text x="368" y="124" fill={p.emerald} fontSize="9.5" fontWeight="700">✓ Steam-Volatile (Lower bp; Low H₂O sol.)</text>
      <line x1="368" y1="138" x2="606" y2="138" stroke={p.border} />
      <text x="368" y="158" fill={p.amber} fontSize="10" fontWeight="700">para-Nitrophenol (Intermolecular)</text>
      <text x="368" y="174" fill={p.muted} fontSize="9.2">Bridged polymer chains with neighbours</text>
      <text x="368" y="192" fill={p.rose} fontSize="9.5" fontWeight="700">✗ Non-Steam-Volatile (High bp; H-bonds H₂O)</text>
    </svg>
  );
};

export const AlcLucasDehydrationCu573Diagram: React.FC = () => {
  const p = useCh16DiagramPalette();
  return (
    <svg viewBox="0 0 640 242" className="w-full h-auto block" role="img" aria-label="Lucas test rates 3° immediate vs 2° 5 min vs 1° heated, H2SO4 443 K vs 413 K switch, PCC vs KMnO4, and Cu 573 K 3° dehydration">
      <rect width="640" height="242" rx="14" fill={p.bg} />
      <text x="20" y="26" fill={p.text} fontSize="14" fontWeight="700">Alcohol Reactions: Lucas Test, Temperature Switch &amp; Cu/573 K Trap</text>

      <rect x="20" y="42" width="194" height="184" rx="10" fill={p.card} stroke={p.amber} />
      <text x="117" y="64" textAnchor="middle" fill={p.amber} fontSize="11" fontWeight="700">Lucas (Conc. HCl + ZnCl₂)</text>
      <text x="32" y="90" fill={p.emerald} fontSize="9.8" fontWeight="700">3° / Allyl / Benzyl ROH</text>
      <text x="32" y="106" fill={p.text} fontSize="9.2">Immediate cloudiness (0 s!)</text>
      <text x="32" y="130" fill={p.amber} fontSize="9.8" fontWeight="700">2° Alcohol</text>
      <text x="32" y="146" fill={p.text} fontSize="9.2">Turbidity after ~5 minutes</text>
      <text x="32" y="170" fill={p.rose} fontSize="9.8" fontWeight="700">1° Saturated Alcohol</text>
      <text x="32" y="186" fill={p.text} fontSize="9.2">No room-temp turbidity</text>
      <text x="32" y="210" fill={p.muted} fontSize="8.8">Carbocation (SN1) controls rate</text>

      <rect x="226" y="42" width="194" height="184" rx="10" fill={p.card} stroke={p.cyan} />
      <text x="323" y="64" textAnchor="middle" fill={p.cyan} fontSize="11" fontWeight="700">EtOH + Conc. H₂SO₄ Switch</text>
      <rect x="238" y="78" width="170" height="58" rx="7" fill={p.roseBg} stroke={p.rose} />
      <text x="323" y="98" textAnchor="middle" fill={p.rose} fontSize="10.2" fontWeight="700">443 K (170 °C): Alkene</text>
      <text x="323" y="114" textAnchor="middle" fill={p.text} fontSize="9.3">CH₂=CH₂ (E1 Zaitsev; 3° &gt; 2° &gt; 1°)</text>
      <text x="323" y="128" textAnchor="middle" fill={p.muted} fontSize="8.7">3° needs mild 20% H₃PO₄, 358 K!</text>

      <rect x="238" y="148" width="170" height="58" rx="7" fill={p.emeraldBg} stroke={p.emerald} />
      <text x="323" y="168" textAnchor="middle" fill={p.emerald} fontSize="10.2" fontWeight="700">413 K (140 °C): Ether</text>
      <text x="323" y="184" textAnchor="middle" fill={p.text} fontSize="9.3">C₂H₅–O–C₂H₅ (SN2, excess 1° ROH)</text>
      <text x="323" y="198" textAnchor="middle" fill={p.muted} fontSize="8.7">2°/3° alcohols eliminate instead!</text>

      <rect x="432" y="42" width="188" height="184" rx="10" fill={p.card} stroke={p.rose} />
      <text x="526" y="64" textAnchor="middle" fill={p.rose} fontSize="11" fontWeight="700">PCC vs KMnO₄ &amp; Cu/573 K</text>
      <text x="444" y="88" fill={p.emerald} fontSize="9.5" fontWeight="700">• 1° ROH + PCC/CrO₃ → RCHO</text>
      <text x="444" y="104" fill={p.muted} fontSize="9">(Stops cleanly at Aldehyde!)</text>
      <text x="444" y="124" fill={p.amber} fontSize="9.5" fontWeight="700">• 1° + KMnO₄/H⁺ → RCOOH</text>
      <line x1="444" y1="138" x2="604" y2="138" stroke={p.border} />
      <text x="444" y="156" fill={p.cyan} fontSize="9.5" fontWeight="700">Hot Copper (573 K):</text>
      <text x="444" y="172" fill={p.text} fontSize="9.2">1° → Aldehyde + H₂ (Dehydrog.)</text>
      <text x="444" y="188" fill={p.text} fontSize="9.2">2° → Ketone + H₂ (Dehydrog.)</text>
      <text x="444" y="206" fill={p.rose} fontSize="9.3" fontWeight="700">3° → ALKENE + H₂O (Dehydration!)</text>
    </svg>
  );
};

export const AlcPhenolKolbeRtBrominationDiagram: React.FC = () => {
  const p = useCh16DiagramPalette();
  return (
    <svg viewBox="0 0 640 236" className="w-full h-auto block" role="img" aria-label="Phenol EAS reactivity: bromination in CS2 vs water, Kolbe-Schmitt salicylic acid, Reimer-Tiemann dichlorocarbene salicylaldehyde, Zn dust, and p-benzoquinone">
      <rect width="640" height="236" rx="14" fill={p.bg} />
      <text x="20" y="26" fill={p.text} fontSize="14" fontWeight="700">Phenol High-Yield Named Reactions &amp; Solvent-Controlled EAS</text>

      <rect x="20" y="42" width="194" height="178" rx="10" fill={p.card} stroke={p.rose} />
      <text x="117" y="64" textAnchor="middle" fill={p.rose} fontSize="11" fontWeight="700">Bromination &amp; Nitration</text>
      <text x="32" y="90" fill={p.emerald} fontSize="9.7" fontWeight="700">Br₂ / CS₂ or CHCl₃ (273 K)</text>
      <text x="32" y="106" fill={p.text} fontSize="9.2">Monobromination → p-Bromophenol</text>
      <text x="32" y="130" fill={p.amber} fontSize="9.7" fontWeight="700">Br₂ / H₂O (Aqueous!)</text>
      <text x="32" y="146" fill={p.text} fontSize="9.2">2,4,6-Tribromophenol (White PPT)</text>
      <line x1="32" y1="160" x2="200" y2="160" stroke={p.border} />
      <text x="32" y="180" fill={p.cyan} fontSize="9.4" fontWeight="700">Dil. HNO₃ → o/p-Nitrophenol</text>
      <text x="32" y="198" fill={p.muted} fontSize="9">Conc. HNO₃ (+ H₂SO₄) → Picric acid</text>

      <rect x="226" y="42" width="194" height="178" rx="10" fill={p.cardAlt} stroke={p.amber} />
      <text x="323" y="64" textAnchor="middle" fill={p.amber} fontSize="11" fontWeight="700">Kolbe vs Reimer–Tiemann</text>
      <text x="238" y="90" fill={p.emerald} fontSize="9.8" fontWeight="700">1. Kolbe–Schmitt Reaction</text>
      <text x="238" y="106" fill={p.text} fontSize="9.1">PhOH + NaOH + CO₂ (400 K, 4–7 atm)</text>
      <text x="238" y="122" fill={p.emerald} fontSize="9.3" fontWeight="700">→ Salicylic Acid (+ Ac₂O = Aspirin)</text>
      <line x1="238" y1="138" x2="404" y2="138" stroke={p.border} />
      <text x="238" y="158" fill={p.cyan} fontSize="9.8" fontWeight="700">2. Reimer–Tiemann Reaction</text>
      <text x="238" y="174" fill={p.text} fontSize="9.1">PhOH + CHCl₃ + aq. NaOH → H⁺</text>
      <text x="238" y="190" fill={p.rose} fontSize="9.3" fontWeight="700">Electrophile = :CCl₂ Carbene! (Neutral)</text>
      <text x="238" y="206" fill={p.cyan} fontSize="9.3" fontWeight="700">→ Salicylaldehyde (o-OH–Ar–CHO)</text>

      <rect x="432" y="42" width="188" height="178" rx="10" fill={p.card} stroke={p.violet} />
      <text x="526" y="64" textAnchor="middle" fill={p.violet} fontSize="11" fontWeight="700">Zn Dust, Chromate &amp; FeCl₃</text>
      <text x="444" y="92" fill={p.amber} fontSize="9.8" fontWeight="700">Zn Dust / Δ</text>
      <text x="444" y="108" fill={p.text} fontSize="9.2">Phenol → Benzene + ZnO (Deoxygenation)</text>
      <text x="444" y="136" fill={p.rose} fontSize="9.8" fontWeight="700">Na₂Cr₂O₇ / H₂SO₄</text>
      <text x="444" y="152" fill={p.text} fontSize="9.2">→ Conjugated p-Benzoquinone!</text>
      <text x="444" y="180" fill={p.violet} fontSize="9.8" fontWeight="700">Neutral FeCl₃ Complex Test</text>
      <text x="444" y="196" fill={p.muted} fontSize="9.1">Diagnostic Violet–Purple colour!</text>
    </svg>
  );
};

export const AlcMethanolEthanolIndustryDiagram: React.FC = () => {
  const p = useCh16DiagramPalette();
  return (
    <svg viewBox="0 0 640 220" className="w-full h-auto block" role="img" aria-label="Commercial production of methanol from water gas CO+2H2 over ZnO-Cr2O3 and ethanol via molasses invertase plus zymase fermentation">
      <rect width="640" height="220" rx="14" fill={p.bg} />
      <text x="20" y="26" fill={p.text} fontSize="14" fontWeight="700">Commercial Alcohols: Syngas Methanol vs Molasses Ethanol Fermentation</text>

      <rect x="20" y="42" width="294" height="162" rx="10" fill={p.card} stroke={p.rose} />
      <text x="34" y="64" fill={p.rose} fontSize="11.2" fontWeight="700">Methanol (CH₃OH — &quot;Wood Spirit&quot;)</text>
      <text x="34" y="90" fill={p.text} fontSize="10" fontWeight="700">CO + 2H₂ ──(ZnO–Cr₂O₃)──▶ CH₃OH</text>
      <text x="34" y="108" fill={p.amber} fontSize="9.4">573–673 K · 200–300 atm Pressure</text>
      <line x1="34" y1="124" x2="300" y2="124" stroke={p.border} />
      <text x="34" y="144" fill={p.rose} fontSize="9.6" fontWeight="700">Severe Toxicity Warning:</text>
      <text x="34" y="160" fill={p.muted} fontSize="9.2">Oxidises in liver to HCHO / HCOOH →</text>
      <text x="34" y="176" fill={p.muted} fontSize="9.2">Coagulates protoplasm → optic nerve blindness</text>
      <text x="34" y="192" fill={p.emerald} fontSize="9">Solvent for paints/varnishes &amp; HCHO feedstock</text>

      <rect x="326" y="42" width="294" height="162" rx="10" fill={p.cardAlt} stroke={p.emerald} />
      <text x="340" y="64" fill={p.emerald} fontSize="11.2" fontWeight="700">Ethanol (C₂H₅OH — Fermentation &amp; Uses)</text>
      <text x="340" y="90" fill={p.text} fontSize="9.8" fontWeight="700">1. C₁₂H₂₂O₁₁ + H₂O ──(Invertase)──▶ Glu + Fru</text>
      <text x="340" y="112" fill={p.cyan} fontSize="9.8" fontWeight="700">2. C₆H₁₂O₆ ──(Zymase, anaerobic)──▶ 2EtOH + 2CO₂</text>
      <text x="340" y="130" fill={p.muted} fontSize="9">Zymase inhibits above ~14% ethanol (O₂ gives AcOH)</text>
      <line x1="340" y1="144" x2="606" y2="144" stroke={p.border} />
      <text x="340" y="164" fill={p.amber} fontSize="9.4" fontWeight="700">Rectified Spirit = 95% Ethanol (Azeotrope)</text>
      <text x="340" y="182" fill={p.text} fontSize="9.2">Denaturation adds CuSO₄ (colour) + Pyridine (odour)</text>
      <text x="340" y="196" fill={p.muted} fontSize="8.9">(Industrial methylated spirit stops ingestion misuse)</text>
    </svg>
  );
};

export const AlcWilliamsonHiAnisoleEasDiagram: React.FC = () => {
  const p = useCh16DiagramPalette();
  return (
    <svg viewBox="0 0 640 242" className="w-full h-auto block" role="img" aria-label="Williamson SN2 synthesis pair selection, hot concentrated HI SN2 vs SN1 vs anisole phenol preservation, and anisole +R o/p EAS">
      <rect width="640" height="242" rx="14" fill={p.bg} />
      <text x="20" y="26" fill={p.text} fontSize="14" fontWeight="700">Ethers: Williamson Pair Choice, Hot Conc. HI Cleavage &amp; Anisole EAS</text>

      <rect x="20" y="42" width="194" height="184" rx="10" fill={p.card} stroke={p.emerald} />
      <text x="117" y="64" textAnchor="middle" fill={p.emerald} fontSize="11" fontWeight="700">Williamson (SN2 Coupling)</text>
      <text x="32" y="90" fill={p.emerald} fontSize="9.5" fontWeight="700">✓ Correct: 3° Alkoxide + 1° RX</text>
      <text x="32" y="106" fill={p.text} fontSize="9.1">(CH₃)₃CONa + CH₃Br → t-BuOCH₃</text>
      <line x1="32" y1="120" x2="200" y2="120" stroke={p.border} />
      <text x="32" y="138" fill={p.rose} fontSize="9.5" fontWeight="700">✗ Trap: NaOMe + 3° RX</text>
      <text x="32" y="154" fill={p.text} fontSize="9.1">E2 Eliminates → Isobutene (Alkene!)</text>
      <line x1="32" y1="168" x2="200" y2="168" stroke={p.border} />
      <text x="32" y="186" fill={p.amber} fontSize="9.4" fontWeight="700">Anisole: Always PhONa + CH₃I</text>
      <text x="32" y="202" fill={p.muted} fontSize="8.9">(PhBr fails backside SN2!)</text>

      <rect x="226" y="42" width="206" height="184" rx="10" fill={p.cardAlt} stroke={p.amber} />
      <text x="329" y="64" textAnchor="middle" fill={p.amber} fontSize="11" fontWeight="700">Hot Conc. HI Cleavage Switch</text>
      <text x="238" y="90" fill={p.cyan} fontSize="9.6" fontWeight="700">1. Both 1°/2° Groups (SN2)</text>
      <text x="238" y="106" fill={p.text} fontSize="9">I⁻ hits smaller R → CH₃I + EtOH</text>
      <text x="238" y="130" fill={p.rose} fontSize="9.6" fontWeight="700">2. Any 3° / Allyl / Benzyl (SN1)</text>
      <text x="238" y="146" fill={p.text} fontSize="9">t-Bu–O–CH₃ + HI → t-Bu–I + CH₃OH!</text>
      <line x1="238" y1="162" x2="418" y2="162" stroke={p.border} />
      <text x="238" y="182" fill={p.emerald} fontSize="9.6" fontWeight="700">3. Anisole (Ar–O–CH₃ + HI)</text>
      <text x="238" y="198" fill={p.text} fontSize="9">ALWAYS Phenol + CH₃I (sp² C–O</text>
      <text x="238" y="212" fill={p.text} fontSize="9">is stronger; NEVER breaks to PhI!)</text>

      <rect x="444" y="42" width="176" height="184" rx="10" fill={p.card} stroke={p.violet} />
      <text x="532" y="64" textAnchor="middle" fill={p.violet} fontSize="11" fontWeight="700">Anisole +R EAS</text>
      <text x="456" y="92" fill={p.text} fontSize="9.6" fontWeight="700">–OCH₃ Strongly Activating</text>
      <text x="456" y="110" fill={p.emerald} fontSize="9.3" fontWeight="700">&amp; ortho / para Directing</text>
      <text x="456" y="138" fill={p.amber} fontSize="9.4" fontWeight="700">Br₂ / CH₃COOH (NO FeBr₃!)</text>
      <text x="456" y="154" fill={p.text} fontSize="9">~90% p-Bromoanisole</text>
      <text x="456" y="180" fill={p.cyan} fontSize="9.4" fontWeight="700">Friedel–Crafts &amp; HNO₃</text>
      <text x="456" y="196" fill={p.muted} fontSize="9">4-Methoxy product major</text>
    </svg>
  );
};

export function renderChapter16Diagram(key: string): React.ReactNode {
  switch (key) {
    case 'alc-classification-nomenclature':
      return <AlcClassificationNomenclatureDiagram />;
    case 'alc-functional-group-geometries':
      return <AlcFunctionalGroupGeometriesDiagram />;
    case 'alc-hydration-hydroboration-grignard':
      return <AlcHydrationHydroborationGrignardDiagram />;
    case 'alc-cumene-hbond-nitrophenols':
      return <AlcCumeneHbondNitrophenolsDiagram />;
    case 'alc-lucas-dehydration-cu573':
      return <AlcLucasDehydrationCu573Diagram />;
    case 'alc-phenol-kolbe-rt-bromination':
      return <AlcPhenolKolbeRtBrominationDiagram />;
    case 'alc-methanol-ethanol-industry':
      return <AlcMethanolEthanolIndustryDiagram />;
    case 'alc-williamson-hi-anisole-eas':
      return <AlcWilliamsonHiAnisoleEasDiagram />;
    default:
      return null;
  }
}
