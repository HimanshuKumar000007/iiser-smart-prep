import React from 'react';
import { useSafeIsLight } from '../../../../shared/chem-revision/ChemMathView';

export function useCh17DiagramPalette() {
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

export const CoCarbonylStructureDipoleDiagram: React.FC = () => {
  const p = useCh17DiagramPalette();
  return (
    <svg viewBox="0 0 640 232" className="w-full h-auto block" role="img" aria-label="sp2 trigonal planar 120 deg carbonyl structure, dipolar C=O polarity vs C=C, and boiling point progression against alcohols and ethers">
      <rect width="640" height="232" rx="14" fill={p.bg} />
      <text x="20" y="26" fill={p.text} fontSize="14" fontWeight="700">Carbonyl Structure (sp², ~120°), Polarity vs C=C &amp; Boiling Point Ladder</text>

      <rect x="20" y="42" width="296" height="174" rx="10" fill={p.card} stroke={p.amber} />
      <text x="34" y="64" fill={p.amber} fontSize="11.2" fontWeight="700">C=O Planar Orbitals &amp; Dipolar Resonance</text>
      <text x="34" y="90" fill={p.text} fontSize="10" fontWeight="700">Trigonal Planar sp² Carbon (~120° Angles)</text>
      <text x="34" y="108" fill={p.muted} fontSize="9.4">3 σ bonds (C–R, C–R′/H, C–O) + unhybridised p–p π</text>
      <rect x="34" y="122" width="268" height="36" rx="6" fill={p.amberBg} stroke={p.amber} />
      <text x="168" y="144" textAnchor="middle" fill={p.amber} fontSize="10.2" fontWeight="700">&gt;C=O:  ↔  &gt;C⁺–O⁻:   (μ = 2.3–2.8 D!)</text>
      <text x="34" y="178" fill={p.cyan} fontSize="9.4" fontWeight="700">Carbonyl Carbon = Electrophilic (E⁺ centre)</text>
      <text x="34" y="196" fill={p.muted} fontSize="9.1">Contrast alkene C=C (μ ≈ 0): attacked by E⁺, NOT Nu⁻!</text>

      <rect x="328" y="42" width="292" height="174" rx="10" fill={p.cardAlt} stroke={p.cyan} />
      <text x="342" y="64" fill={p.cyan} fontSize="11.2" fontWeight="700">Boiling Points (Same Molar Mass ~58–60 g/mol)</text>
      <text x="342" y="92" fill={p.muted} fontSize="9.6">n-Butane (Alkane, dispersion):      273 K</text>
      <text x="342" y="114" fill={p.muted} fontSize="9.6">Methoxyethane (Ether, weak dipole): 281 K</text>
      <text x="342" y="138" fill={p.cyan} fontSize="10" fontWeight="700">Propanal (Aldehyde, dipole–dipole): 322 K</text>
      <text x="342" y="160" fill={p.amber} fontSize="10" fontWeight="700">Propanone (Ketone, higher μ):       329 K</text>
      <rect x="342" y="172" width="264" height="30" rx="6" fill={p.emeraldBg} stroke={p.emerald} />
      <text x="474" y="191" textAnchor="middle" fill={p.emerald} fontSize="10.2" fontWeight="700">Propan-1-ol (Self H-Bond): 370 K (Highest!)</text>
    </svg>
  );
};

export const CoNamedCarbonylPreparationsDiagram: React.FC = () => {
  const p = useCh17DiagramPalette();
  return (
    <svg viewBox="0 0 640 242" className="w-full h-auto block" role="img" aria-label="Named preparations for aldehydes and ketones: Rosenmund, Stephen, DIBAL-H, Etard, Gattermann-Koch, and R2Cd ketones">
      <rect width="640" height="242" rx="14" fill={p.bg} />
      <text x="20" y="26" fill={p.text} fontSize="14" fontWeight="700">Named Preparations of Aldehydes (Top-Yield Selective) &amp; Ketones</text>

      <rect x="20" y="42" width="194" height="184" rx="10" fill={p.card} stroke={p.amber} />
      <text x="117" y="64" textAnchor="middle" fill={p.amber} fontSize="11" fontWeight="700">Aliphatic Aldehyde Stop</text>
      <text x="32" y="88" fill={p.emerald} fontSize="9.7" fontWeight="700">1. Rosenmund Reduction</text>
      <text x="32" y="104" fill={p.text} fontSize="9.1">R–COCl + H₂ / Pd–BaSO₄ (+ S/Quin)</text>
      <text x="32" y="120" fill={p.muted} fontSize="8.8">Poisoned Pd stops cleanly at R–CHO!</text>
      <text x="32" y="144" fill={p.cyan} fontSize="9.7" fontWeight="700">2. Stephen Reduction</text>
      <text x="32" y="160" fill={p.text} fontSize="9.1">R–CN + SnCl₂/HCl → H₃O⁺ → RCHO</text>
      <text x="32" y="184" fill={p.amber} fontSize="9.7" fontWeight="700">3. DIBAL-H (195 K, Toluene)</text>
      <text x="32" y="200" fill={p.text} fontSize="9.1">Reduces R–CN AND Esters → RCHO!</text>
      <text x="32" y="214" fill={p.muted} fontSize="8.7">(Leaves C=C double bonds untouched)</text>

      <rect x="226" y="42" width="194" height="184" rx="10" fill={p.cardAlt} stroke={p.cyan} />
      <text x="323" y="64" textAnchor="middle" fill={p.cyan} fontSize="11" fontWeight="700">Aromatic Aldehydes (ArCHO)</text>
      <text x="238" y="88" fill={p.emerald} fontSize="9.7" fontWeight="700">1. Etard Reaction</text>
      <text x="238" y="104" fill={p.text} fontSize="9.1">PhCH₃ + CrO₂Cl₂ (CS₂) → H₃O⁺</text>
      <text x="238" y="120" fill={p.muted} fontSize="8.8">Brown Cr complex → PhCHO cleanly</text>
      <text x="238" y="144" fill={p.amber} fontSize="9.7" fontWeight="700">2. CrO₃ / Acetic Anhydride</text>
      <text x="238" y="160" fill={p.text} fontSize="9.1">Benzylidene diacetate resists ArCOOH!</text>
      <text x="238" y="184" fill={p.rose} fontSize="9.7" fontWeight="700">3. Gattermann–Koch</text>
      <text x="238" y="200" fill={p.text} fontSize="9.1">C₆H₆ + CO + HCl / AlCl₃–CuCl</text>
      <text x="238" y="214" fill={p.muted} fontSize="8.7">Or PhCH₃ + Cl₂/hν → PhCHCl₂/H₂O</text>

      <rect x="432" y="42" width="188" height="184" rx="10" fill={p.card} stroke={p.violet} />
      <text x="526" y="64" textAnchor="middle" fill={p.violet} fontSize="11" fontWeight="700">Ketone Exclusives</text>
      <text x="444" y="90" fill={p.amber} fontSize="9.7" fontWeight="700">1. Dialkylcadmium (R₂Cd)</text>
      <text x="444" y="106" fill={p.text} fontSize="9">2R′COCl + R₂Cd → 2R′–CO–R</text>
      <text x="444" y="122" fill={p.muted} fontSize="8.8">Stops at ketone (RMgX over-adds!)</text>
      <text x="444" y="148" fill={p.emerald} fontSize="9.7" fontWeight="700">2. Nitrile + Grignard</text>
      <text x="444" y="164" fill={p.text} fontSize="9">R–C≡N + R′MgX → H₃O⁺ → Ketone</text>
      <text x="444" y="188" fill={p.cyan} fontSize="9.7" fontWeight="700">3. Friedel–Crafts Acylation</text>
      <text x="444" y="204" fill={p.text} fontSize="9">ArH + RCOCl / AlCl₃ → Ar–CO–R</text>
    </svg>
  );
};

export const CoNucleophilicAdditionPhDiagram: React.FC = () => {
  const p = useCh17DiagramPalette();
  return (
    <svg viewBox="0 0 640 236" className="w-full h-auto block" role="img" aria-label="Nucleophilic addition reactivity Methanal &gt; Ethanal &gt; Propanone &gt; Acetophenone, acetals, and optimal pH ~3.5 curve for NH2-Z condensation">
      <rect width="640" height="236" rx="14" fill={p.bg} />
      <text x="20" y="26" fill={p.text} fontSize="14" fontWeight="700">Nucleophilic Addition Reactivity Order, Acetals &amp; pH ~3.5 Optimal Rule</text>

      <rect x="20" y="42" width="302" height="178" rx="10" fill={p.card} stroke={p.emerald} />
      <text x="34" y="64" fill={p.emerald} fontSize="11.2" fontWeight="700">Why Aldehydes Beat Ketones Cleanly</text>
      <text x="34" y="88" fill={p.text} fontSize="9.8" fontWeight="700">Rate: HCHO &gt; CH₃CHO &gt; CH₃COCH₃ &gt; PhCOCH₃</text>
      <text x="34" y="110" fill={p.muted} fontSize="9.2">1. Steric Factor: Two bulky R groups crowd sp³ TS</text>
      <text x="34" y="126" fill={p.muted} fontSize="9.2">2. Electronic Factor: Two +I R groups lower δ+ on C=O</text>
      <line x1="34" y1="140" x2="306" y2="140" stroke={p.border} />
      <text x="34" y="158" fill={p.amber} fontSize="9.8" fontWeight="700">Key Reversible/Base-Safe Adducts:</text>
      <text x="34" y="174" fill={p.text} fontSize="9.1">• HCN (OH⁻) → Cyanohydrin (R–CH(OH)CN)</text>
      <text x="34" y="190" fill={p.text} fontSize="9.1">• NaHSO₃ → White crystalline adduct (Purification!)</text>
      <text x="34" y="206" fill={p.text} fontSize="9.1">• 2 ROH / dry HCl → Acetal (Base-proof protector!)</text>

      <rect x="334" y="42" width="286" height="178" rx="10" fill={p.cardAlt} stroke={p.rose} />
      <text x="477" y="64" textAnchor="middle" fill={p.rose} fontSize="11.2" fontWeight="700">Ammonia Derivatives (NH₂–Z): Why pH ~3.5?</text>
      <rect x="350" y="76" width="254" height="30" rx="6" fill={p.emeraldBg} stroke={p.emerald} />
      <text x="477" y="95" textAnchor="middle" fill={p.emerald} fontSize="10" fontWeight="700">Mild Acid (pH 3–4): Protonates C=O for Fast Nu⁻!</text>
      <text x="348" y="128" fill={p.rose} fontSize="9.5" fontWeight="700">✗ Too Acidic (pH &lt; 2):</text>
      <text x="348" y="143" fill={p.muted} fontSize="9">Protonates NH₂–Z → NH₃⁺–Z (kills nucleophile!)</text>
      <text x="348" y="164" fill={p.amber} fontSize="9.5" fontWeight="700">✗ Too Basic (pH &gt; 6):</text>
      <text x="348" y="179" fill={p.muted} fontSize="9">Fails to dehydrate carbinolamine C–OH intermediate</text>
      <text x="348" y="204" fill={p.cyan} fontSize="9.3" fontWeight="700">2,4-DNP → Orange/Red PPT | Semicarbazide reacts at –NH₂</text>
    </svg>
  );
};

export const CoClemmensenWolffDiagnosticsDiagram: React.FC = () => {
  const p = useCh17DiagramPalette();
  return (
    <svg viewBox="0 0 640 236" className="w-full h-auto block" role="img" aria-label="Clemmensen acid deoxygenation vs Wolff-Kishner basic deoxygenation plus Tollens, Fehling aromatic exception, and Iodoform diagnostics">
      <rect width="640" height="236" rx="14" fill={p.bg} />
      <text x="20" y="26" fill={p.text} fontSize="14" fontWeight="700">Clemmensen vs Wolff–Kishner Switches &amp; Carbonyl Lab Diagnostics</text>

      <rect x="20" y="42" width="290" height="178" rx="10" fill={p.card} stroke={p.cyan} />
      <text x="34" y="64" fill={p.cyan} fontSize="11.2" fontWeight="700">Choosing Deoxygenation: &gt;C=O ──▶ &gt;CH₂</text>
      <rect x="34" y="76" width="262" height="58" rx="7" fill={p.roseBg} stroke={p.rose} />
      <text x="44" y="94" fill={p.rose} fontSize="10" fontWeight="700">Clemmensen (Zn–Hg / conc. HCl)</text>
      <text x="44" y="110" fill={p.text} fontSize="9.2">Acidic! Destroys acid-sensitive –OH / acetals</text>
      <text x="44" y="125" fill={p.emerald} fontSize="9">✓ Use when substrate carries base-labile –Br / Ester</text>

      <rect x="34" y="144" width="262" height="62" rx="7" fill={p.emeraldBg} stroke={p.emerald} />
      <text x="44" y="162" fill={p.emerald} fontSize="10" fontWeight="700">Wolff–Kishner (NH₂NH₂, KOH / Glycol, 473 K)</text>
      <text x="44" y="178" fill={p.text} fontSize="9.2">Basic! Eliminates R–Br (E2) or hydrolyses esters</text>
      <text x="44" y="194" fill={p.emerald} fontSize="9">✓ Use when substrate has acid-labile –OH / C=C / Acetal</text>

      <rect x="322" y="42" width="298" height="178" rx="10" fill={p.cardAlt} stroke={p.amber} />
      <text x="336" y="64" fill={p.amber} fontSize="11.2" fontWeight="700">Diagnostic Triad (Exact Exam Selectivity)</text>
      <text x="336" y="90" fill={p.emerald} fontSize="9.8" fontWeight="700">1. Tollens&apos; ([Ag(NH₃)₂]⁺) → Silver Mirror</text>
      <text x="336" y="106" fill={p.text} fontSize="9.1">Positive: ALL Aldehydes (both RCHO &amp; ArCHO!) + HCOOH</text>
      <text x="336" y="130" fill={p.amber} fontSize="9.8" fontWeight="700">2. Fehling&apos;s (Cu²⁺ Tartrate) → Red Cu₂O PPT</text>
      <text x="336" y="146" fill={p.rose} fontSize="9.2" fontWeight="700">Positive: Aliphatic RCHO ONLY (Benzaldehyde FAILS!!)</text>
      <line x1="336" y1="160" x2="606" y2="160" stroke={p.border} />
      <text x="336" y="180" fill={p.cyan} fontSize="9.8" fontWeight="700">3. Iodoform (I₂ + NaOH) → Yellow CHI₃ PPT</text>
      <text x="336" y="196" fill={p.text} fontSize="9.1">Requires CH₃–CO– OR CH₃–CH(OH)– group!</text>
      <text x="336" y="210" fill={p.muted} fontSize="8.8">(Ethanal = ONLY triple-positive aldehyde!)</text>
    </svg>
  );
};

export const CoAldolVsCannizzaroDiagram: React.FC = () => {
  const p = useCh17DiagramPalette();
  return (
    <svg viewBox="0 0 640 232" className="w-full h-auto block" role="img" aria-label="Aldol condensation with alpha-hydrogen via enolate forming beta-hydroxy enone vs Cannizzaro reaction without alpha-hydrogen forming 1:1 alcohol and carboxylate salt">
      <rect width="640" height="232" rx="14" fill={p.bg} />
      <text x="20" y="26" fill={p.text} fontSize="14" fontWeight="700">α-Hydrogen Decision: Aldol Condensation (α-H Present) vs Cannizzaro (Zero α-H)</text>

      <rect x="20" y="42" width="294" height="174" rx="10" fill={p.card} stroke={p.emerald} />
      <text x="34" y="64" fill={p.emerald} fontSize="11.2" fontWeight="700">Path A: Aldol Condensation (≥ 1 α-H atom)</text>
      <text x="34" y="88" fill={p.text} fontSize="9.6" fontWeight="700">Reagent: Dilute NaOH (293 K) → Warm (Δ)</text>
      <text x="34" y="108" fill={p.muted} fontSize="9.2">1. OH⁻ abstracts acidic α-H giving Resonance Enolate</text>
      <text x="34" y="126" fill={p.muted} fontSize="9.2">2. Nucleophilic attack builds β-Hydroxy Aldol/Ketol</text>
      <text x="34" y="144" fill={p.cyan} fontSize="9.4" fontWeight="700">3. Warming loses H₂O → Conjugated α,β-Enone</text>
      <rect x="34" y="158" width="266" height="44" rx="6" fill={p.emeraldBg} stroke={p.emerald} />
      <text x="44" y="176" fill={p.emerald} fontSize="9.5" fontWeight="700">2 CH₃CHO → But-2-enal (4 products in cross-aldol!)</text>
      <text x="44" y="192" fill={p.text} fontSize="8.9">Intramolecular: 5- &amp; 6-membered cyclic enones rule!</text>

      <rect x="326" y="42" width="294" height="174" rx="10" fill={p.cardAlt} stroke={p.amber} />
      <text x="340" y="64" fill={p.amber} fontSize="11.2" fontWeight="700">Path B: Cannizzaro Self-Redox (NO α-H atom)</text>
      <text x="340" y="88" fill={p.text} fontSize="9.6" fontWeight="700">Reagent: Conc. 50% KOH / Heat</text>
      <text x="340" y="108" fill={p.muted} fontSize="9.2">Substrates: HCHO, ArCHO, (CH₃)₃C–CHO</text>
      <text x="340" y="126" fill={p.muted} fontSize="9.2">Intermolecular H⁻ Hydride Shift (Disproportionation):</text>
      <rect x="340" y="142" width="266" height="60" rx="6" fill={p.amberBg} stroke={p.amber} />
      <text x="350" y="160" fill={p.amber} fontSize="9.5" fontWeight="700">2 HCHO + conc. KOH → CH₃OH + HCOOK</text>
      <text x="350" y="176" fill={p.text} fontSize="9.1">Cross-Cannizzaro (HCHO + PhCHO):</text>
      <text x="350" y="192" fill={p.emerald} fontSize="9.1" fontWeight="700">More electrophilic HCHO → HCOOK (Oxidised!) + PhCH₂OH</text>
    </svg>
  );
};

export const CoohDimerAndPreparationsDiagram: React.FC = () => {
  const p = useCh17DiagramPalette();
  return (
    <svg viewBox="0 0 640 232" className="w-full h-auto block" role="img" aria-label="Planar non-ketonic carboxyl resonance, cyclic 8-membered vapour-phase carboxylic dimers, side-chain KMnO4 oxidation, and Grignard + dry ice CO2">
      <rect width="640" height="232" rx="14" fill={p.bg} />
      <text x="20" y="26" fill={p.text} fontSize="14" fontWeight="700">Carboxyl Group: Vapour-Phase Cyclic Dimers, KMnO₄ &amp; Dry-Ice Grignard</text>

      <rect x="20" y="42" width="294" height="174" rx="10" fill={p.card} stroke={p.cyan} />
      <text x="34" y="64" fill={p.cyan} fontSize="11.2" fontWeight="700">Cyclic 8-Membered H-Bonded Dimer</text>
      <text x="34" y="88" fill={p.text} fontSize="9.6" fontWeight="700">R–C(=O)···H–O–(C=O)–R  (Double H-Bridge!)</text>
      <text x="34" y="108" fill={p.muted} fontSize="9.2">Persists even in aprotic benzene AND vapour phase!</text>
      <rect x="34" y="122" width="266" height="36" rx="6" fill={p.cyanBg} stroke={p.cyan} />
      <text x="167" y="144" textAnchor="middle" fill={p.cyan} fontSize="9.8" fontWeight="700">Acetic Acid bp (391 K) &gt; Propanol (370 K) &gt; Acetone!</text>
      <text x="34" y="178" fill={p.amber} fontSize="9.4" fontWeight="700">Why –COOH Resists Mild HCN / 2,4-DNP Addition?</text>
      <text x="34" y="196" fill={p.muted} fontSize="9">+R lone pair from –OH makes C less electrophilic!</text>

      <rect x="326" y="42" width="294" height="174" rx="10" fill={p.cardAlt} stroke={p.emerald} />
      <text x="340" y="64" fill={p.emerald} fontSize="11.2" fontWeight="700">Top Carboxylic Preparations</text>
      <text x="340" y="90" fill={p.amber} fontSize="9.6" fontWeight="700">1. Alkylbenzene + Hot KMnO₄ / KOH → H⁺</text>
      <text x="340" y="106" fill={p.text} fontSize="9.1">Any benzylic C–H chain cuts clean → PhCOOH</text>
      <text x="340" y="122" fill={p.rose} fontSize="9">(tert-Butylbenzene stays completely untouched!)</text>
      <text x="340" y="146" fill={p.cyan} fontSize="9.6" fontWeight="700">2. R–CN / RCONH₂ + H₃O⁺ or OH⁻/Δ → RCOOH</text>
      <text x="340" y="170" fill={p.emerald} fontSize="9.6" fontWeight="700">3. Grignard + CO₂ (Dry Ice) → H₃O⁺</text>
      <text x="340" y="186" fill={p.text} fontSize="9.1">R–MgX + O=C=O → R–COOH (+1 Carbon Chain Gain!)</text>
      <text x="340" y="202" fill={p.muted} fontSize="8.9">Jones reagent (CrO₃–H₂SO₄): 1° ROH → RCOOH smoothly</text>
    </svg>
  );
};

export const CoohEquivalentResonanceAcidityDiagram: React.FC = () => {
  const p = useCh17DiagramPalette();
  return (
    <svg viewBox="0 0 640 226" className="w-full h-auto block" role="img" aria-label="Why carboxylate equivalent resonance beats phenoxide charge separation, pKa benchmarks from CF3COOH 0.23 to propanoic acid 4.87, and NaHCO3 CO2 effervescence test">
      <rect width="640" height="226" rx="14" fill={p.bg} />
      <text x="20" y="26" fill={p.text} fontSize="14" fontWeight="700">Carboxylic Acidity: Equivalent Resonance &amp; −I Inductive Ladder (pKa)</text>

      <rect x="20" y="42" width="300" height="168" rx="10" fill={p.card} stroke={p.emerald} />
      <text x="34" y="64" fill={p.emerald} fontSize="11" fontWeight="700">Equivalent vs Non-Equivalent Hybrids</text>
      <rect x="34" y="76" width="272" height="50" rx="6" fill={p.emeraldBg} stroke={p.emerald} />
      <text x="44" y="95" fill={p.emerald} fontSize="9.8" fontWeight="700">Carboxylate: R–C(=O)–O⁻  ↔  R–C(O⁻)=O</text>
      <text x="44" y="112" fill={p.text} fontSize="9">Two IDENTICAL contributors (equal C–O = 127 pm!)</text>
      <text x="34" y="148" fill={p.amber} fontSize="9.6" fontWeight="700">Phenoxide (pKa 10.0 vs RCOOH ~4.5):</text>
      <text x="34" y="164" fill={p.muted} fontSize="9">Negative charge sits mostly on less-EN ring carbons</text>
      <text x="34" y="192" fill={p.cyan} fontSize="9.6" fontWeight="700">✓ RCOOH + NaHCO₃ → CO₂↑ (Separates from PhOH!)</text>

      <rect x="332" y="42" width="288" height="168" rx="10" fill={p.cardAlt} stroke={p.amber} />
      <text x="346" y="64" fill={p.amber} fontSize="11" fontWeight="700">Key Substituent pKa Benchmarks</text>
      <text x="346" y="88" fill={p.rose} fontSize="9.8" fontWeight="700">CF₃COOH (0.23) &gt; CCl₃COOH (0.65) &gt; CHCl₂</text>
      <text x="346" y="108" fill={p.text} fontSize="9.6">FCH₂COOH (2.59) &gt; ClCH₂COOH (2.86)</text>
      <text x="346" y="130" fill={p.emerald} fontSize="9.8" fontWeight="700">HCOOH (3.75) &gt; C₆H₅COOH (4.19) &gt; CH₃COOH (4.76)</text>
      <text x="346" y="148" fill={p.muted} fontSize="9">sp² phenyl –C₆H₅ acts −I relative to +I –CH₃!</text>
      <text x="346" y="174" fill={p.cyan} fontSize="9.3" fontWeight="700">Electron-Withdrawing (−I/−R) Boosts Ka;</text>
      <text x="346" y="190" fill={p.muted} fontSize="9">Electron-Donating (+I/+R) Weakens Ka cleanly</text>
    </svg>
  );
};

export const CoohReactionsHvzDecarboxylationDiagram: React.FC = () => {
  const p = useCh17DiagramPalette();
  return (
    <svg viewBox="0 0 640 236" className="w-full h-auto block" role="img" aria-label="Carboxylic reactions: SOCl2 vs P2O5 anhydride vs NH3 thermal phthalimide, B2H6 selective reduction, Soda-lime & Kolbe decarboxylation, HVZ alpha-halogenation, and meta-EAS">
      <rect width="640" height="236" rx="14" fill={p.bg} />
      <text x="20" y="26" fill={p.text} fontSize="14" fontWeight="700">Carboxylic Reactions: Acyl Shifts, B₂H₆, Decarboxylation, HVZ &amp; Meta-EAS</text>

      <rect x="20" y="42" width="194" height="178" rx="10" fill={p.card} stroke={p.cyan} />
      <text x="117" y="64" textAnchor="middle" fill={p.cyan} fontSize="11" fontWeight="700">C–OH Bond Derivatives</text>
      <text x="32" y="88" fill={p.emerald} fontSize="9.5" fontWeight="700">• P₂O₅ or H⁺ / Δ → Anhydride</text>
      <text x="32" y="110" fill={p.amber} fontSize="9.5" fontWeight="700">• SOCl₂ → RCOCl + SO₂↑ + HCl↑</text>
      <text x="32" y="132" fill={p.text} fontSize="9.5" fontWeight="700">• NH₃ / Δ → Amide (RCONH₂)</text>
      <text x="32" y="148" fill={p.muted} fontSize="8.8">Phthalic acid + 2NH₃/strong Δ → Phthalimide!</text>
      <line x1="32" y1="162" x2="200" y2="162" stroke={p.border} />
      <text x="32" y="182" fill={p.cyan} fontSize="9.5" fontWeight="700">• LiAlH₄ or B₂H₆ → 1° RCH₂OH</text>
      <text x="32" y="198" fill={p.emerald} fontSize="8.8">B₂H₆ spares –NO₂, Halo &amp; Esters! (NaBH₄ fails)</text>

      <rect x="226" y="42" width="194" height="178" rx="10" fill={p.cardAlt} stroke={p.amber} />
      <text x="323" y="64" textAnchor="middle" fill={p.amber} fontSize="11" fontWeight="700">Decarboxylation Routes</text>
      <text x="238" y="90" fill={p.emerald} fontSize="9.6" fontWeight="700">1. Soda-Lime (NaOH + CaO, Δ)</text>
      <text x="238" y="106" fill={p.text} fontSize="9.1">RCOONa → R–H + Na₂CO₃ (−1 Carbon!)</text>
      <text x="238" y="122" fill={p.muted} fontSize="8.8">Acetate gives Methane cleanly!</text>
      <line x1="238" y1="138" x2="406" y2="138" stroke={p.border} />
      <text x="238" y="158" fill={p.cyan} fontSize="9.6" fontWeight="700">2. Kolbe Electrolysis (aq.)</text>
      <text x="238" y="174" fill={p.text} fontSize="9.1">Anode: 2 RCOO⁻ → R–R + 2 CO₂↑</text>
      <text x="238" y="190" fill={p.text} fontSize="9.1">Cathode: H₂↑ + OH⁻ (Solution turns basic!)</text>

      <rect x="432" y="42" width="188" height="178" rx="10" fill={p.card} stroke={p.rose} />
      <text x="526" y="64" textAnchor="middle" fill={p.rose} fontSize="11" fontWeight="700">HVZ &amp; Benzoic Meta-EAS</text>
      <text x="444" y="90" fill={p.rose} fontSize="9.7" fontWeight="700">HVZ (Hell–Volhard–Zelinsky)</text>
      <text x="444" y="106" fill={p.text} fontSize="9">RCH₂COOH + X₂ (Red P) → H₂O</text>
      <text x="444" y="122" fill={p.emerald} fontSize="9.2" fontWeight="700">→ α-Halo Acid (Needs ≥1 α-H!)</text>
      <line x1="444" y1="138" x2="604" y2="138" stroke={p.border} />
      <text x="444" y="158" fill={p.amber} fontSize="9.7" fontWeight="700">Benzoic Acid Ring EAS (−R):</text>
      <text x="444" y="174" fill={p.text} fontSize="9">Deactivating META-directing!</text>
      <text x="444" y="190" fill={p.rose} fontSize="8.9" fontWeight="700">Fails Friedel–Crafts (AlCl₃ binds –COOH!)</text>
    </svg>
  );
};

export function renderChapter17Diagram(key: string): React.ReactNode {
  switch (key) {
    case 'co-carbonyl-structure-dipole':
      return <CoCarbonylStructureDipoleDiagram />;
    case 'co-named-carbonyl-preparations':
      return <CoNamedCarbonylPreparationsDiagram />;
    case 'co-nucleophilic-addition-ph':
      return <CoNucleophilicAdditionPhDiagram />;
    case 'co-clemmensen-wolff-diagnostics':
      return <CoClemmensenWolffDiagnosticsDiagram />;
    case 'co-aldol-vs-cannizzaro':
      return <CoAldolVsCannizzaroDiagram />;
    case 'cooh-dimer-and-preparations':
      return <CoohDimerAndPreparationsDiagram />;
    case 'cooh-equivalent-resonance-acidity':
      return <CoohEquivalentResonanceAcidityDiagram />;
    case 'cooh-reactions-hvz-decarboxylation':
      return <CoohReactionsHvzDecarboxylationDiagram />;
    default:
      return null;
  }
}
