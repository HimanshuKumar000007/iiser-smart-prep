import React from 'react';
import { useSafeIsLight } from '../../../../shared/chem-revision/ChemMathView';

export function useCh18DiagramPalette() {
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

export const AmnStructureClassificationDiagram: React.FC = () => {
  const p = useCh18DiagramPalette();
  return (
    <svg viewBox="0 0 640 232" className="w-full h-auto block" role="img" aria-label="Pyramidal sp3 amine structure ~108 deg, rapid nitrogen umbrella inversion vs chiral quaternary salts, and 1°/2°/3° carbon count classification">
      <rect width="640" height="232" rx="14" fill={p.bg} />
      <text x="20" y="26" fill={p.text} fontSize="14" fontWeight="700">Amine Structure (sp³ Pyramidal ~108°), Chirality &amp; 1°/2°/3° Classification</text>

      <rect x="20" y="42" width="294" height="174" rx="10" fill={p.card} stroke={p.amber} />
      <text x="34" y="64" fill={p.amber} fontSize="11.2" fontWeight="700">Pyramidal sp³ Geometry &amp; Umbrella Flip</text>
      <text x="34" y="88" fill={p.text} fontSize="10" fontWeight="700">(CH₃)₃N C–N–C = 108°  (&lt; 109.5° Tetrahedral)</text>
      <text x="34" y="106" fill={p.muted} fontSize="9.3">Unshared lone pair in sp³ squeezes bonds vs 107° NH₃</text>
      <rect x="34" y="120" width="266" height="44" rx="6" fill={p.roseBg} stroke={p.rose} />
      <text x="44" y="138" fill={p.rose} fontSize="9.5" fontWeight="700">✗ Chiral R₁R₂R₃N Amine Cannot Resolve at 298 K:</text>
      <text x="44" y="154" fill={p.text} fontSize="9">Rapid Nitrogen Inversion (~25 kJ/mol!) racemises instantly</text>
      <text x="34" y="186" fill={p.emerald} fontSize="9.5" fontWeight="700">✓ R₁R₂R₃R₄N⁺X⁻ (Quaternary Salt) IS Resolvable!</text>
      <text x="34" y="202" fill={p.muted} fontSize="9">(No lone pair left to flip umbrella cleanly)</text>

      <rect x="326" y="42" width="294" height="174" rx="10" fill={p.cardAlt} stroke={p.cyan} />
      <text x="340" y="64" fill={p.cyan} fontSize="11.2" fontWeight="700">Classification: Count Carbons Attached to N!</text>
      <text x="340" y="90" fill={p.emerald} fontSize="9.8" fontWeight="700">1° Amine (R–NH₂): Only 1 bond from N to C</text>
      <text x="340" y="106" fill={p.amber} fontSize="9.4" fontWeight="700">TRAP: (CH₃)₃C–NH₂ is STILL a 1° Amine! (1 C on N)</text>
      <text x="340" y="132" fill={p.cyan} fontSize="9.8" fontWeight="700">2° Amine (R₂NH): 2 C atoms on N (Simple vs Mixed)</text>
      <text x="340" y="158" fill={p.violet} fontSize="9.8" fontWeight="700">3° Amine (R₃N): 3 C atoms on N (e.g. Me₃N)</text>
      <line x1="340" y1="172" x2="606" y2="172" stroke={p.border} />
      <text x="340" y="192" fill={p.text} fontSize="9.3" fontWeight="700">Alkylamines (C₂H₅NH₂) vs Arylamines (Ar–NH₂)</text>
      <text x="340" y="207" fill={p.muted} fontSize="8.9">Benzylamine (PhCH₂NH₂) behaves aliphatic, NOT aryl!</text>
    </svg>
  );
};

export const AmnGabrielVsHoffmannPrepsDiagram: React.FC = () => {
  const p = useCh18DiagramPalette();
  return (
    <svg viewBox="0 0 640 242" className="w-full h-auto block" role="img" aria-label="Amine synthesis routes: Fe/HCl nitro reduction, Hoffmann ammonolysis polyalkylation, Gabriel phthalimide pure 1° aliphatic synthesis, and Hoffmann bromamide -1 C degradation">
      <rect width="640" height="242" rx="14" fill={p.bg} />
      <text x="20" y="26" fill={p.text} fontSize="14" fontWeight="700">Amine Syntheses: Fe/HCl, Ammonolysis, Gabriel vs Hoffmann Bromamide</text>

      <rect x="20" y="42" width="194" height="184" rx="10" fill={p.card} stroke={p.cyan} />
      <text x="117" y="64" textAnchor="middle" fill={p.cyan} fontSize="11" fontWeight="700">Reduction &amp; Ammonolysis</text>
      <text x="32" y="88" fill={p.emerald} fontSize="9.6" fontWeight="700">1. Scrap Iron + HCl (Best!)</text>
      <text x="32" y="104" fill={p.text} fontSize="9">PhNO₂ → PhNH₂ (FeCl₂ hydrolyses</text>
      <text x="32" y="118" fill={p.text} fontSize="9">leaving tiny catalytic HCl need!)</text>
      <text x="32" y="144" fill={p.amber} fontSize="9.6" fontWeight="700">2. R–CN / RCONH₂ + LiAlH₄</text>
      <text x="32" y="160" fill={p.text} fontSize="9">R–CH₂–NH₂ (Same C atom count!)</text>
      <text x="32" y="186" fill={p.rose} fontSize="9.6" fontWeight="700">3. NH₃ + RX Ammonolysis</text>
      <text x="32" y="202" fill={p.muted} fontSize="8.9">Mixture 1°+2°+3°+R₄N⁺ (Use XS NH₃!)</text>

      <rect x="226" y="42" width="194" height="184" rx="10" fill={p.cardAlt} stroke={p.emerald} />
      <text x="323" y="64" textAnchor="middle" fill={p.emerald} fontSize="11" fontWeight="700">Gabriel Phthalimide Route</text>
      <text x="238" y="88" fill={p.text} fontSize="9.4" fontWeight="700">1. Phthalimide + KOH → K⁺ Salt</text>
      <text x="238" y="106" fill={p.text} fontSize="9.4" fontWeight="700">2. + 1° / 2° R–X (SN2 Attack)</text>
      <text x="238" y="124" fill={p.text} fontSize="9.4" fontWeight="700">3. Aq. NaOH → PURE 1° R–NH₂!</text>
      <rect x="238" y="142" width="170" height="68" rx="6" fill={p.roseBg} stroke={p.rose} />
      <text x="323" y="160" textAnchor="middle" fill={p.rose} fontSize="9.5" fontWeight="700">✗ CANNOT Prepare Aniline!</text>
      <text x="323" y="176" textAnchor="middle" fill={p.text} fontSize="8.8">(Ar–Br resists SN2 on K-phthalimide)</text>
      <text x="323" y="194" textAnchor="middle" fill={p.text} fontSize="8.8">Also t-BuBr → E2 Alkene fails cleanly</text>

      <rect x="432" y="42" width="188" height="184" rx="10" fill={p.card} stroke={p.amber} />
      <text x="526" y="64" textAnchor="middle" fill={p.amber} fontSize="11" fontWeight="700">Hoffmann Bromamide (−1 C)</text>
      <text x="444" y="90" fill={p.text} fontSize="9.4" fontWeight="700">R–CONH₂ + Br₂ + 4 NaOH →</text>
      <text x="444" y="108" fill={p.emerald} fontSize="10" fontWeight="700">R–NH₂ + Na₂CO₃ + 2NaBr + 2H₂O</text>
      <line x1="444" y1="126" x2="604" y2="126" stroke={p.border} />
      <text x="444" y="146" fill={p.cyan} fontSize="9.4" fontWeight="700">1. Drops Chain by 1 Carbon!</text>
      <text x="444" y="164" fill={p.muted} fontSize="8.9">2. Via Isocyanate R–N=C=O shift</text>
      <text x="444" y="182" fill={p.amber} fontSize="9.3" fontWeight="700">3. Works on BOTH R &amp; Ar–CONH₂</text>
      <text x="444" y="200" fill={p.emerald} fontSize="9">100% Retention on Chiral R Group!</text>
    </svg>
  );
};

export const AmnBasicitySolvationBpDiagram: React.FC = () => {
  const p = useCh18DiagramPalette();
  return (
    <svg viewBox="0 0 640 236" className="w-full h-auto block" role="img" aria-label="Hydrogen-bonded boiling point order 1° > 2° > 3° below alcohols and gas phase vs aqueous basicity flips for methyl and ethyl amines">
      <rect width="640" height="236" rx="14" fill={p.bg} />
      <text x="20" y="26" fill={p.text} fontSize="14" fontWeight="700">Amine Physical Trends (bp 1° &gt; 2° &gt; 3°) &amp; Gas vs Aqueous Basicity Flips</text>

      <rect x="20" y="42" width="290" height="178" rx="10" fill={p.card} stroke={p.cyan} />
      <text x="34" y="64" fill={p.cyan} fontSize="11" fontWeight="700">Intermolecular H-Bonds: Boiling Points</text>
      <text x="34" y="88" fill={p.text} fontSize="9.6" fontWeight="700">n-BuNH₂ (351 K) &gt; Et₂NH (329 K) &gt; EtMe₂N (310 K)</text>
      <text x="34" y="106" fill={p.muted} fontSize="9.1">1° has 2 N–H; 2° has 1 N–H; 3° has ZERO N–H bonds!</text>
      <rect x="34" y="122" width="262" height="36" rx="6" fill={p.cyanBg} stroke={p.cyan} />
      <text x="165" y="144" textAnchor="middle" fill={p.cyan} fontSize="9.6" fontWeight="700">BuOH (391 K) &gt; BuNH₂ (351 K)  (O–H Beats N–H!)</text>
      <text x="34" y="178" fill={p.emerald} fontSize="9.3" fontWeight="700">Why Aniline (pKb 9.38) is Weak Base vs NH₃ (4.75)?</text>
      <text x="34" y="196" fill={p.muted} fontSize="8.9">+R Lone pair spread onto ring; PhNH₃⁺ loses 5 hybrids</text>

      <rect x="322" y="42" width="298" height="178" rx="10" fill={p.cardAlt} stroke={p.amber} />
      <text x="336" y="64" fill={p.amber} fontSize="11" fontWeight="700">Basicity Orders: Gas Phase vs Water Solvation</text>
      <text x="336" y="88" fill={p.emerald} fontSize="9.8" fontWeight="700">1. Gas Phase (Pure +I Rules):  3° &gt; 2° &gt; 1° &gt; NH₃</text>
      <line x1="336" y1="102" x2="606" y2="102" stroke={p.border} />
      <text x="336" y="122" fill={p.amber} fontSize="9.8" fontWeight="700">2. Aqueous Methyl (+I &amp; Hydration Battle):</text>
      <rect x="336" y="128" width="268" height="24" rx="5" fill={p.amberBg} stroke={p.amber} />
      <text x="470" y="144" textAnchor="middle" fill={p.amber} fontSize="9.7" fontWeight="700">(CH₃)₂NH &gt; CH₃NH₂ &gt; (CH₃)₃N &gt; NH₃   (2° &gt; 1° &gt; 3°!)</text>
      <text x="336" y="172" fill={p.cyan} fontSize="9.8" fontWeight="700">3. Aqueous Ethyl (Larger +I Tips Scale):</text>
      <rect x="336" y="178" width="268" height="24" rx="5" fill={p.cyanBg} stroke={p.cyan} />
      <text x="470" y="194" textAnchor="middle" fill={p.cyan} fontSize="9.7" fontWeight="700">(C₂H₅)₂NH &gt; (C₂H₅)₃N &gt; C₂H₅NH₂ &gt; NH₃   (2° &gt; 3° &gt; 1°!)</text>
    </svg>
  );
};

export const AmnCarbylamineHinsbergHno2Diagram: React.FC = () => {
  const p = useCh18DiagramPalette();
  return (
    <svg viewBox="0 0 640 236" className="w-full h-auto block" role="img" aria-label="1°, 2°, and 3° amine discrimination across Carbylamine, HNO2, and Hinsberg benzenesulfonyl chloride tests">
      <rect width="640" height="236" rx="14" fill={p.bg} />
      <text x="20" y="26" fill={p.text} fontSize="14" fontWeight="700">Amine Lab Diagnostics: Carbylamine, HNO₂ &amp; Hinsberg (PhSO₂Cl) Split</text>

      <rect x="20" y="42" width="194" height="178" rx="10" fill={p.card} stroke={p.emerald} />
      <text x="117" y="64" textAnchor="middle" fill={p.emerald} fontSize="11" fontWeight="700">1° Amine (R–NH₂ / ArNH₂)</text>
      <text x="32" y="88" fill={p.amber} fontSize="9.5" fontWeight="700">• Carbylamine (CHCl₃ + KOH):</text>
      <text x="32" y="104" fill={p.text} fontSize="9">POSITIVE! Foul R–NC smell!</text>
      <text x="32" y="128" fill={p.cyan} fontSize="9.5" fontWeight="700">• HNO₂ (273–278 K):</text>
      <text x="32" y="144" fill={p.text} fontSize="9">RNH₂ → N₂↑ + ROH; Ar → ArN₂⁺</text>
      <line x1="32" y1="158" x2="200" y2="158" stroke={p.border} />
      <text x="32" y="178" fill={p.emerald} fontSize="9.5" fontWeight="700">• Hinsberg (PhSO₂Cl):</text>
      <text x="32" y="194" fill={p.text} fontSize="9">RNH–SO₂Ph (SOLUBLE in aq. KOH!)</text>
      <text x="32" y="208" fill={p.muted} fontSize="8.6">(Retains acidic N–H proton!)</text>

      <rect x="226" y="42" width="194" height="178" rx="10" fill={p.cardAlt} stroke={p.cyan} />
      <text x="323" y="64" textAnchor="middle" fill={p.cyan} fontSize="11" fontWeight="700">2° Amine (R₂NH)</text>
      <text x="238" y="88" fill={p.rose} fontSize="9.5" fontWeight="700">• Carbylamine Test:</text>
      <text x="238" y="104" fill={p.muted} fontSize="9">Negative (No reaction)</text>
      <text x="238" y="128" fill={p.amber} fontSize="9.5" fontWeight="700">• HNO₂ Reaction:</text>
      <text x="238" y="144" fill={p.text} fontSize="9">Yellow oily R₂N–N=O nitrosoamine</text>
      <line x1="238" y1="158" x2="404" y2="158" stroke={p.border} />
      <text x="238" y="178" fill={p.cyan} fontSize="9.5" fontWeight="700">• Hinsberg (PhSO₂Cl):</text>
      <text x="238" y="194" fill={p.text} fontSize="9">R₂N–SO₂Ph (INSOLUBLE in KOH!)</text>
      <text x="238" y="208" fill={p.muted} fontSize="8.6">(Zero N–H proton left on nitrogen!)</text>

      <rect x="432" y="42" width="188" height="178" rx="10" fill={p.card} stroke={p.rose} />
      <text x="526" y="64" textAnchor="middle" fill={p.rose} fontSize="11" fontWeight="700">3° Amine (R₃N)</text>
      <text x="444" y="88" fill={p.rose} fontSize="9.5" fontWeight="700">• Carbylamine Test:</text>
      <text x="444" y="104" fill={p.muted} fontSize="9">Negative (Strictly 1° only!)</text>
      <text x="444" y="128" fill={p.amber} fontSize="9.5" fontWeight="700">• Cold HNO₂:</text>
      <text x="444" y="144" fill={p.text} fontSize="9">Soluble R₃NH⁺NO₂⁻ salt only</text>
      <line x1="444" y1="158" x2="604" y2="158" stroke={p.border} />
      <text x="444" y="178" fill={p.rose} fontSize="9.5" fontWeight="700">• Hinsberg (PhSO₂Cl):</text>
      <text x="444" y="194" fill={p.text} fontSize="9">NO Reaction (Zero N–H to react!)</text>
      <text x="444" y="208" fill={p.muted} fontSize="8.6">(Dissolves back cleanly in dil. HCl)</text>
    </svg>
  );
};

export const AmnAnilineEasTrapsDiagram: React.FC = () => {
  const p = useCh18DiagramPalette();
  return (
    <svg viewBox="0 0 640 236" className="w-full h-auto block" role="img" aria-label="Aniline EAS anomalies: 2,4,6-tribromoaniline, 47% meta-nitroaniline via anilinium ion, acetanilide mono-para protection, AlCl3 Friedel-Crafts salt failure, and Zwitterionic sulfanilic acid">
      <rect width="640" height="236" rx="14" fill={p.bg} />
      <text x="20" y="26" fill={p.text} fontSize="14" fontWeight="700">Aniline EAS Traps: Tribromination, 47% Meta Nitration &amp; Protection</text>

      <rect x="20" y="42" width="194" height="178" rx="10" fill={p.card} stroke={p.rose} />
      <text x="117" y="64" textAnchor="middle" fill={p.rose} fontSize="11" fontWeight="700">Direct Nitration Trap!</text>
      <text x="32" y="88" fill={p.text} fontSize="9.4" fontWeight="700">PhNH₂ + HNO₃ / H₂SO₄ (288 K)</text>
      <text x="32" y="108" fill={p.amber} fontSize="9.5" fontWeight="700">51% para + 47% META + 2% o!</text>
      <text x="32" y="128" fill={p.muted} fontSize="8.9">Strong acid protonates –NH₂ → –NH₃⁺</text>
      <text x="32" y="144" fill={p.muted} fontSize="8.9">(Anilinium –NH₃⁺ is –I META-director!)</text>
      <line x1="32" y1="158" x2="200" y2="158" stroke={p.border} />
      <text x="32" y="178" fill={p.emerald} fontSize="9.4" fontWeight="700">Fix: Protect via Ac₂O/Py first!</text>
      <text x="32" y="196" fill={p.text} fontSize="9">Acetanilide → H⁺ → pure p-Nitroaniline!</text>

      <rect x="226" y="42" width="194" height="178" rx="10" fill={p.cardAlt} stroke={p.emerald} />
      <text x="323" y="64" textAnchor="middle" fill={p.emerald} fontSize="11" fontWeight="700">Bromination &amp; Acetylation</text>
      <text x="238" y="88" fill={p.amber} fontSize="9.5" fontWeight="700">Unprotected PhNH₂ + Br₂/H₂O:</text>
      <text x="238" y="106" fill={p.text} fontSize="9.1">2,4,6-Tribromoaniline (White PPT!)</text>
      <line x1="238" y1="122" x2="404" y2="122" stroke={p.border} />
      <text x="238" y="142" fill={p.emerald} fontSize="9.5" fontWeight="700">To Get Pure p-Bromoaniline:</text>
      <text x="238" y="160" fill={p.text} fontSize="9">1. Ac₂O / Pyridine → PhNHCOCH₃</text>
      <text x="238" y="176" fill={p.text} fontSize="9">2. Br₂ / CH₃COOH (N lone pair split!)</text>
      <text x="238" y="194" fill={p.cyan} fontSize="9">3. H₃O⁺ / OH⁻ → ~90% p-Bromoaniline</text>

      <rect x="432" y="42" width="188" height="178" rx="10" fill={p.card} stroke={p.violet} />
      <text x="526" y="64" textAnchor="middle" fill={p.violet} fontSize="11" fontWeight="700">Sulfonation &amp; Friedel–Crafts</text>
      <text x="444" y="88" fill={p.cyan} fontSize="9.5" fontWeight="700">Conc. H₂SO₄, 453–473 K:</text>
      <text x="444" y="106" fill={p.text} fontSize="9">Sulfanilic Acid → Exists as internal</text>
      <text x="444" y="122" fill={p.emerald} fontSize="9.3" fontWeight="700">Zwitterion (⁺H₃N–C₆H₄–SO₃⁻)!</text>
      <line x1="444" y1="142" x2="604" y2="142" stroke={p.border} />
      <text x="444" y="164" fill={p.rose} fontSize="9.5" fontWeight="700">✗ Fails Friedel–Crafts Cleanly:</text>
      <text x="444" y="182" fill={p.muted} fontSize="8.9">Lewis-basic PhNH₂ bonds AlCl₃</text>
      <text x="444" y="198" fill={p.muted} fontSize="8.9">forming PhNH₂⁺AlCl₃⁻ (Deactivated!)</text>
    </svg>
  );
};

export const AmnDiazoniumPrepReactionsDiagram: React.FC = () => {
  const p = useCh18DiagramPalette();
  return (
    <svg viewBox="0 0 640 242" className="w-full h-auto block" role="img" aria-label="Diazotisation at 273-278 K and complete Arenediazonium replacement routes: Sandmeyer, Gattermann, KI, Balz-Schiemann, H3PO2 deamination, warm water phenol, and Cu/NaNO2">
      <rect width="640" height="242" rx="14" fill={p.bg} />
      <text x="20" y="26" fill={p.text} fontSize="14" fontWeight="700">Diazotisation (273–278 K) &amp; Complete ArN₂⁺Cl⁻ Substitution Wheel</text>

      <rect x="20" y="42" width="214" height="184" rx="10" fill={p.card} stroke={p.cyan} />
      <text x="34" y="64" fill={p.cyan} fontSize="11" fontWeight="700">Cold Diazotisation &amp; Stability</text>
      <text x="34" y="88" fill={p.text} fontSize="9.3" fontWeight="700">ArNH₂ + NaNO₂ + 2 HCl (273–278 K)</text>
      <text x="34" y="106" fill={p.emerald} fontSize="9.5" fontWeight="700">→ Ar–N₂⁺Cl⁻ + NaCl + 2 H₂O</text>
      <text x="34" y="128" fill={p.muted} fontSize="8.9">Resonance C₆H₅–N⁺≡N stabilises salt briefly</text>
      <text x="34" y="146" fill={p.rose} fontSize="9">R–N₂⁺ explodes even cold → N₂↑ + ROH!</text>
      <line x1="34" y1="162" x2="220" y2="162" stroke={p.border} />
      <text x="34" y="182" fill={p.amber} fontSize="9.2" fontWeight="700">ArN₂⁺BF₄⁻ is Water-Insoluble &amp; Stable</text>
      <text x="34" y="198" fill={p.muted} fontSize="8.7">Dry chlorides are explosive; HCl excess stops</text>
      <text x="34" y="212" fill={p.muted} fontSize="8.7">free aniline self-coupling side reaction</text>

      <rect x="246" y="42" width="374" height="184" rx="10" fill={p.cardAlt} stroke={p.amber} />
      <text x="260" y="64" fill={p.amber} fontSize="11" fontWeight="700">N₂ Loss Substitutions on Cold Ar–N₂⁺Cl⁻</text>
      <text x="260" y="88" fill={p.text} fontSize="9.4">• Cu₂Cl₂/HCl · Cu₂Br₂/HBr · CuCN/KCN (Sandmeyer) → ArCl, ArBr, ArCN</text>
      <text x="260" y="108" fill={p.text} fontSize="9.4">• Cu powder + HCl/HBr (Gattermann) → ArCl, ArBr</text>
      <text x="260" y="128" fill={p.text} fontSize="9.4">• Warm aq. KI (No Cu salt needed!) → Ar–I (Iodoarene)</text>
      <text x="260" y="148" fill={p.text} fontSize="9.4">• HBF₄, filter, Δ (Balz–Schiemann) → Ar–F + BF₃↑ + N₂↑</text>
      <rect x="260" y="160" width="346" height="24" rx="5" fill={p.emeraldBg} stroke={p.emerald} />
      <text x="433" y="176" textAnchor="middle" fill={p.emerald} fontSize="9.5" fontWeight="700">Deamination (ArN₂⁺ → Ar–H!): H₃PO₂ + H₂O OR Ethanol (CH₃CH₂OH)!</text>
      <text x="260" y="200" fill={p.cyan} fontSize="9.2">• Warm H₂O (&gt; 283 K) → Phenol (ArOH)</text>
      <text x="260" y="216" fill={p.rose} fontSize="9.2">• HBF₄ then NaNO₂ / Cu, Δ → Nitrobenzene (Ar–NO₂!)</text>
    </svg>
  );
};

export const AmnAzoCouplingPhDiagram: React.FC = () => {
  const p = useCh18DiagramPalette();
  return (
    <svg viewBox="0 0 640 220" className="w-full h-auto block" role="img" aria-label="Electrophilic azo coupling keeping -N=N- bond: phenol at alkaline pH 9-10 giving orange dye vs aniline at acidic pH 4-5 giving yellow dye">
      <rect width="640" height="220" rx="14" fill={p.bg} />
      <text x="20" y="26" fill={p.text} fontSize="14" fontWeight="700">Retention of Diazo Group (–N=N–): pH-Tuned Azo Dye Coupling</text>

      <rect x="20" y="42" width="294" height="162" rx="10" fill={p.card} stroke={p.amber} />
      <text x="34" y="64" fill={p.amber} fontSize="11.2" fontWeight="700">1. Coupling with Phenol (Alkaline pH 9–10)</text>
      <text x="34" y="88" fill={p.text} fontSize="9.6" fontWeight="700">Ar–N₂⁺Cl⁻ + PhOH (aq. NaOH, 273–278 K)</text>
      <text x="34" y="108" fill={p.muted} fontSize="9.2">Mild NaOH turns PhOH → electron-rich PhO⁻</text>
      <text x="34" y="124" fill={p.muted} fontSize="9.2">(Don’t go pH &gt; 11 or ArN₂⁺ forms inert ArN₂OH!)</text>
      <rect x="34" y="140" width="266" height="44" rx="6" fill={p.amberBg} stroke={p.amber} />
      <text x="167" y="160" textAnchor="middle" fill={p.amber} fontSize="10" fontWeight="700">p-Hydroxyazobenzene (ORANGE DYE!)</text>
      <text x="167" y="176" textAnchor="middle" fill={p.text} fontSize="8.8">Extended conjugated Ar–N=N–Ar chromophore</text>

      <rect x="326" y="42" width="294" height="162" rx="10" fill={p.cardAlt} stroke={p.cyan} />
      <text x="340" y="64" fill={p.cyan} fontSize="11.2" fontWeight="700">2. Coupling with Aniline (Mild Acid pH 4–5)</text>
      <text x="340" y="88" fill={p.text} fontSize="9.6" fontWeight="700">Ar–N₂⁺Cl⁻ + PhNH₂ (Weak Acid, 273–278 K)</text>
      <text x="340" y="108" fill={p.muted} fontSize="9.2">Mild H⁺ keeps ArN₂⁺ electrophilic without</text>
      <text x="340" y="124" fill={p.muted} fontSize="9.2">converting ALL free PhNH₂ into dead PhNH₃⁺!</text>
      <rect x="340" y="140" width="266" height="44" rx="6" fill={p.emeraldBg} stroke={p.emerald} />
      <text x="473" y="160" textAnchor="middle" fill={p.emerald} fontSize="10" fontWeight="700">p-Aminoazobenzene (YELLOW DYE!)</text>
      <text x="473" y="176" textAnchor="middle" fill={p.text} fontSize="8.8">EAS mechanism where Ar–N₂⁺ acts as Electrophile!</text>
    </svg>
  );
};

export const AmnDiazoniumAromaticRoutesDiagram: React.FC = () => {
  const p = useCh18DiagramPalette();
  return (
    <svg viewBox="0 0 640 232" className="w-full h-auto block" role="img" aria-label="Bypassing direct EAS limits using diazonium intermediates: synthesis of 1,3,5-tribromobenzene, m-bromophenol, and pure 4-bromoaniline">
      <rect width="640" height="232" rx="14" fill={p.bg} />
      <text x="20" y="26" fill={p.text} fontSize="14" fontWeight="700">Why Diazonium Salts Shine: Synthesising Targets Impossible by Direct EAS</text>

      <rect x="20" y="42" width="294" height="174" rx="10" fill={p.card} stroke={p.emerald} />
      <text x="34" y="64" fill={p.emerald} fontSize="11" fontWeight="700">Target 1: 1,3,5-Tribromobenzene (Impossible Directly!)</text>
      <text x="34" y="88" fill={p.muted} fontSize="9.2">Br on benzene is o/p-directing (cannot place 1,3,5!)</text>
      <text x="34" y="114" fill={p.text} fontSize="9.6" fontWeight="700">1. Aniline + Br₂ / H₂O → 2,4,6-Tribromoaniline</text>
      <text x="34" y="136" fill={p.cyan} fontSize="9.6" fontWeight="700">2. NaNO₂ + HCl (273–278 K) → Diazonium Salt</text>
      <rect x="34" y="152" width="266" height="46" rx="6" fill={p.emeraldBg} stroke={p.emerald} />
      <text x="167" y="172" textAnchor="middle" fill={p.emerald} fontSize="9.8" fontWeight="700">3. H₃PO₂ + H₂O (or EtOH) → –N₂⁺ Erased to –H!</text>
      <text x="167" y="189" textAnchor="middle" fill={p.text} fontSize="9">Yields pure Symmetrical 1,3,5-Tribromobenzene!</text>

      <rect x="326" y="42" width="294" height="174" rx="10" fill={p.cardAlt} stroke={p.amber} />
      <text x="340" y="64" fill={p.amber} fontSize="11" fontWeight="700">Target 2: m-Bromophenol &amp; Ar–F / Ar–I</text>
      <text x="340" y="88" fill={p.text} fontSize="9.3" fontWeight="700">PhNO₂ → (Br₂/FeBr₃) → m-Bromo-nitrobenzene</text>
      <text x="340" y="108" fill={p.text} fontSize="9.3" fontWeight="700">→ Fe/HCl → m-Bromoaniline → NaNO₂/HCl →</text>
      <text x="340" y="128" fill={p.emerald} fontSize="9.8" fontWeight="700">Warm H₂O → m-Bromophenol (Impossible directly!)</text>
      <line x1="340" y1="144" x2="606" y2="144" stroke={p.border} />
      <text x="340" y="166" fill={p.cyan} fontSize="9.5" fontWeight="700">Also Converts Any NitrobenzeneCleanly Into:</text>
      <text x="340" y="184" fill={p.text} fontSize="9.1">Ar–F (Balz–Schiemann) · Ar–I (KI) · Ar–CN (CuCN)!</text>
      <text x="340" y="200" fill={p.muted} fontSize="8.8">(Hydrolysing Ar–CN cleanly supplies Ar–COOH too)</text>
    </svg>
  );
};

export function renderChapter18Diagram(key: string): React.ReactNode {
  switch (key) {
    case 'amn-structure-classification':
      return <AmnStructureClassificationDiagram />;
    case 'amn-gabriel-vs-hoffmann-preps':
      return <AmnGabrielVsHoffmannPrepsDiagram />;
    case 'amn-basicity-solvation-bp':
      return <AmnBasicitySolvationBpDiagram />;
    case 'amn-carbylamine-hinsberg-hno2':
      return <AmnCarbylamineHinsbergHno2Diagram />;
    case 'amn-aniline-eas-traps':
      return <AmnAnilineEasTrapsDiagram />;
    case 'amn-diazonium-prep-reactions':
      return <AmnDiazoniumPrepReactionsDiagram />;
    case 'amn-azo-coupling-ph':
      return <AmnAzoCouplingPhDiagram />;
    case 'amn-diazonium-aromatic-routes':
      return <AmnDiazoniumAromaticRoutesDiagram />;
    default:
      return null;
  }
}
