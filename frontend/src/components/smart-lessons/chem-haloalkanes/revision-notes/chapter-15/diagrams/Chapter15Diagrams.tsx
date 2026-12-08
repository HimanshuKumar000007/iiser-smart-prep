import React from 'react';
import { useSafeIsLight } from '../../../../shared/chem-revision/ChemMathView';

export function useCh15DiagramPalette() {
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

export const HxClassificationHybridisationDiagram: React.FC = () => {
  const p = useCh15DiagramPalette();
  return (
    <svg viewBox="0 0 640 236" className="w-full h-auto block" role="img" aria-label="Classification of C-X compounds by sp3 vs sp2 carbon hybridisation and geminal vs vicinal dihalides">
      <rect width="640" height="236" rx="14" fill={p.bg} />
      <text x="20" y="26" fill={p.text} fontSize="14" fontWeight="700">Halide Classification: Carbon Hybridisation (sp³ vs sp²) &amp; Dihalide Geometry</text>

      <rect x="20" y="42" width="194" height="178" rx="10" fill={p.card} stroke={p.amber} />
      <text x="117" y="64" textAnchor="middle" fill={p.amber} fontSize="11.2" fontWeight="700">sp³ C–X Compounds</text>
      <text x="34" y="88" fill={p.text} fontSize="9.8" fontWeight="700">1. Alkyl Halides (1° / 2° / 3°)</text>
      <text x="34" y="104" fill={p.muted} fontSize="9.4">CH₃CH₂X, (CH₃)₂CHX, (CH₃)₃CX</text>
      <text x="34" y="128" fill={p.emerald} fontSize="9.8" fontWeight="700">2. Allylic Halides (sp³ next to C=C)</text>
      <text x="34" y="144" fill={p.text} fontSize="9.4">CH₂=CH–CH₂–X (Ultra-fast SN1 &amp; SN2)</text>
      <text x="34" y="168" fill={p.cyan} fontSize="9.8" fontWeight="700">3. Benzylic Halides (sp³ on Ar)</text>
      <text x="34" y="184" fill={p.text} fontSize="9.4">Ph–CH₂–X (Resonance-stabilised TS)</text>
      <text x="34" y="206" fill={p.muted} fontSize="9">Count α-carbons on C–X to rate 1°/2°/3°</text>

      <rect x="226" y="42" width="194" height="178" rx="10" fill={p.card} stroke={p.rose} />
      <text x="323" y="64" textAnchor="middle" fill={p.rose} fontSize="11.2" fontWeight="700">sp² C–X (Partial = Bond)</text>
      <text x="240" y="88" fill={p.text} fontSize="9.8" fontWeight="700">1. Vinylic Halides</text>
      <text x="240" y="104" fill={p.muted} fontSize="9.4">CH₂=CH–X (X directly on alkene C)</text>
      <text x="240" y="130" fill={p.rose} fontSize="9.8" fontWeight="700">2. Aryl Halides (Haloarenes)</text>
      <text x="240" y="146" fill={p.text} fontSize="9.4">Ar–X (Chlorobenzene C–Cl: 169 pm)</text>
      <line x1="240" y1="162" x2="404" y2="162" stroke={p.border} />
      <text x="240" y="182" fill={p.rose} fontSize="9.5" fontWeight="700">Why Stubborn in SN1/SN2?</text>
      <text x="240" y="198" fill={p.muted} fontSize="9.2">sp² high EN + +R lone-pair double bond!</text>

      <rect x="432" y="42" width="188" height="178" rx="10" fill={p.card} stroke={p.cyan} />
      <text x="526" y="64" textAnchor="middle" fill={p.cyan} fontSize="11.2" fontWeight="700">Dihalide Isomer Split</text>
      <text x="446" y="88" fill={p.amber} fontSize="10" fontWeight="700">Geminal (Gem-Dihalide)</text>
      <text x="446" y="104" fill={p.text} fontSize="9.5">Both X on SAME carbon atom</text>
      <text x="446" y="120" fill={p.muted} fontSize="9.2">CH₃CHCl₂: Ethylidene dichloride</text>
      <line x1="446" y1="136" x2="604" y2="136" stroke={p.border} />
      <text x="446" y="156" fill={p.emerald} fontSize="10" fontWeight="700">Vicinal (Vic-Dihalide)</text>
      <text x="446" y="172" fill={p.text} fontSize="9.5">X on ADJACENT carbons</text>
      <text x="446" y="188" fill={p.muted} fontSize="9.2">ClCH₂CH₂Cl: Ethylene dichloride</text>
      <text x="446" y="206" fill={p.muted} fontSize="9">(1,1- vs 1,2-dichloroethane)</text>
    </svg>
  );
};

export const HxCxBondDipoleProfileDiagram: React.FC = () => {
  const p = useCh15DiagramPalette();
  return (
    <svg viewBox="0 0 640 232" className="w-full h-auto block" role="img" aria-label="Nature of C-X bond showing bond length, enthalpy, CH3Cl dipole peak 1.86 D, and chlorobenzene shortening">
      <rect width="640" height="232" rx="14" fill={p.bg} />
      <text x="20" y="26" fill={p.text} fontSize="14" fontWeight="700">Nature of C–X Bond: Polarity Anomaly (μ_CH₃Cl &gt; μ_CH₃F) &amp; Leaving Ease</text>

      <rect x="20" y="42" width="380" height="174" rx="10" fill={p.card} stroke={p.border} />
      <text x="36" y="64" fill={p.amber} fontSize="11.2" fontWeight="700">CH₃–X Parameters (NCERT Exact Metrics)</text>
      <text x="36" y="88" fill={p.text} fontSize="10" fontWeight="700">CH₃–F : 139 pm | 452 kJ/mol | μ = 1.847 D  (Short d limits q·d!)</text>
      <rect x="34" y="98" width="352" height="24" rx="6" fill={p.amberBg} stroke={p.amber} />
      <text x="42" y="114" fill={p.amber} fontSize="10" fontWeight="700">CH₃–Cl: 178 pm | 351 kJ/mol | μ = 1.860 D  ← HIGHEST DIPOLE!</text>
      <text x="36" y="142" fill={p.text} fontSize="10">CH₃–Br: 193 pm | 293 kJ/mol | μ = 1.830 D</text>
      <text x="36" y="164" fill={p.cyan} fontSize="10" fontWeight="700">CH₃–I : 214 pm | 234 kJ/mol | μ = 1.636 D  (Fastest SN1/SN2/E2)</text>
      <text x="36" y="196" fill={p.muted} fontSize="9.4">Halide reactivity &amp; leaving ease: R–I &gt; R–Br &gt; R–Cl &gt;&gt; R–F</text>

      <rect x="414" y="42" width="206" height="174" rx="10" fill={p.cardAlt} stroke={p.rose} />
      <text x="517" y="64" textAnchor="middle" fill={p.rose} fontSize="11.2" fontWeight="700">Aryl C–Cl Resonance Pull</text>
      <text x="517" y="92" textAnchor="middle" fill={p.text} fontSize="10.2" fontWeight="700">CH₃–Cl: sp³ C (178 pm)</text>
      <text x="517" y="114" textAnchor="middle" fill={p.rose} fontSize="10.5" fontWeight="700">Ar–Cl: sp² C (169 pm!)</text>
      <text x="517" y="142" textAnchor="middle" fill={p.muted} fontSize="9.4">Cl lone pair +R into benzene</text>
      <text x="517" y="158" textAnchor="middle" fill={p.muted} fontSize="9.4">creates C=Cl⁺ partial character!</text>
      <text x="517" y="186" textAnchor="middle" fill={p.emerald} fontSize="9.6" fontWeight="700">Lower μ(PhCl ≈ 1.69 D) than</text>
      <text x="517" y="201" textAnchor="middle" fill={p.emerald} fontSize="9.6" fontWeight="700">Cyclohexyl–Cl (2.2 D)!</text>
    </svg>
  );
};

export const HxHaloalkaneHaloarenePrepsDiagram: React.FC = () => {
  const p = useCh15DiagramPalette();
  return (
    <svg viewBox="0 0 640 240" className="w-full h-auto block" role="img" aria-label="Synthetic routes to haloalkanes Darzens SOCl2 Finkelstein Swarts and haloarenes Sandmeyer Gattermann Balz-Schiemann">
      <rect width="640" height="240" rx="14" fill={p.bg} />
      <text x="20" y="26" fill={p.text} fontSize="14" fontWeight="700">Key Synthetic Routes: Haloalkanes (Darzens, Finkelstein, Swarts) &amp; Diazonium Arenes</text>

      <rect x="20" y="42" width="292" height="182" rx="10" fill={p.card} stroke={p.cyan} />
      <text x="34" y="64" fill={p.cyan} fontSize="11.2" fontWeight="700">Alkyl Halide Benchmark Syntheses</text>
      <text x="34" y="86" fill={p.text} fontSize="9.6" fontWeight="700">• Darzens (Best!): R–OH + SOCl₂ → R–Cl + SO₂↑ + HCl↑</text>
      <text x="34" y="102" fill={p.muted} fontSize="9.1">  (Gases escape leaving pure R–Cl; pyridine turns SNi retention → inv!)</text>
      <text x="34" y="124" fill={p.text} fontSize="9.6" fontWeight="700">• Lucas (R–OH + HCl/ZnCl₂): Rate 3° &gt; 2° &gt; 1°</text>
      <text x="34" y="146" fill={p.amber} fontSize="9.8" fontWeight="700">• Finkelstein (Alkyl Iodides):</text>
      <text x="34" y="162" fill={p.text} fontSize="9.4">  R–Cl/Br + NaI →[dry acetone] R–I + NaX↓ (precipitates!)</text>
      <text x="34" y="186" fill={p.emerald} fontSize="9.8" fontWeight="700">• Swarts (Alkyl Fluorides):</text>
      <text x="34" y="202" fill={p.text} fontSize="9.4">  CH₃Br + AgF (or Hg₂F₂/CoF₂/SbF₃) → CH₃F + AgBr</text>

      <rect x="324" y="42" width="296" height="182" rx="10" fill={p.card} stroke={p.emerald} />
      <text x="338" y="64" fill={p.emerald} fontSize="11.2" fontWeight="700">Haloarene Preps (EAS + Diazonium Salts)</text>
      <text x="338" y="86" fill={p.text} fontSize="9.6" fontWeight="700">• Direct Halogenation (Fe/FeCl₃ dark): X = Cl, Br</text>
      <text x="338" y="102" fill={p.rose} fontSize="9.2">  (I₂ is reversible → MUST add HNO₃/HIO₄ to oxidise HI!)</text>
      <text x="338" y="124" fill={p.cyan} fontSize="9.6" fontWeight="700">• Diazotisation (Aniline + NaNO₂ + HX, 273–278 K):</text>
      <text x="338" y="142" fill={p.text} fontSize="9.4">  → Sandmeyer (Cu₂Cl₂ / HCl or Cu₂Br₂ / HBr) → Ar–Cl/Br</text>
      <text x="338" y="159" fill={p.text} fontSize="9.4">  → Gattermann (Cu powder / HX) → Ar–Cl/Br</text>
      <text x="338" y="180" fill={p.amber} fontSize="9.6" fontWeight="700">• Aryl Iodide: ArN₂⁺Cl⁻ + KI (warm, no Cu needed!) → Ar–I</text>
      <text x="338" y="200" fill={p.violet} fontSize="9.6" fontWeight="700">• Balz–Schiemann: ArN₂⁺BF₄⁻ + Δ → Ar–F + BF₃ + N₂↑</text>
    </svg>
  );
};

export const HxParaMeltingCrystalDiagram: React.FC = () => {
  const p = useCh15DiagramPalette();
  return (
    <svg viewBox="0 0 640 228" className="w-full h-auto block" role="img" aria-label="Physical properties: o/m/p dichlorobenzene boiling vs melting point packing anomaly and density vs water">
      <rect width="640" height="228" rx="14" fill={p.bg} />
      <text x="20" y="26" fill={p.text} fontSize="14" fontWeight="700">Physical Properties: p-Dichlorobenzene Packing Spike &amp; Density / Water Traps</text>

      <rect x="20" y="42" width="320" height="172" rx="10" fill={p.card} stroke={p.amber} />
      <text x="34" y="64" fill={p.amber} fontSize="11.2" fontWeight="700">Dichlorobenzene Isomers: bp Ties vs mp Jump!</text>
      <text x="34" y="88" fill={p.text} fontSize="10" fontWeight="700">• ortho-C₆H₄Cl₂: bp 453 K | mp 256 K  (Polar μ ≠ 0)</text>
      <text x="34" y="108" fill={p.text} fontSize="10" fontWeight="700">• meta-C₆H₄Cl₂ : bp 446 K | mp 249 K  (Low crystal match)</text>
      <rect x="32" y="120" width="296" height="44" rx="8" fill={p.amberBg} stroke={p.amber} />
      <text x="42" y="138" fill={p.amber} fontSize="10.2" fontWeight="700">• para-C₆H₄Cl₂ : bp 448 K | mp 325 K  (SHARP JUMP!)</text>
      <text x="42" y="154" fill={p.text} fontSize="9.2">Symmetrical para sits efficiently inside crystal lattice!</text>
      <text x="34" y="186" fill={p.muted} fontSize="9.3">Alkyl halide bp: R–I &gt; R–Br &gt; R–Cl &gt; R–F (M + VdW size ↑)</text>
      <text x="34" y="202" fill={p.muted} fontSize="9.3">Branching shrinks surface contact → n-BuBr &gt; i-BuBr &gt; t-BuBr</text>

      <rect x="354" y="42" width="266" height="172" rx="10" fill={p.card} stroke={p.cyan} />
      <text x="368" y="64" fill={p.cyan} fontSize="11.2" fontWeight="700">Density &amp; Aqueous Solubility Rules</text>
      <text x="368" y="90" fill={p.emerald} fontSize="9.8" fontWeight="700">Water Solubility (~Insoluble!):</text>
      <text x="368" y="107" fill={p.text} fontSize="9.3">Weak R–X···H₂O attraction cannot overcome</text>
      <text x="368" y="122" fill={p.text} fontSize="9.3">strong intermolecular H-bonds in pure water!</text>
      <line x1="368" y1="138" x2="604" y2="138" stroke={p.border} />
      <text x="368" y="158" fill={p.rose} fontSize="9.8" fontWeight="700">Density (g mL⁻¹) vs Water (1.0):</text>
      <text x="368" y="176" fill={p.text} fontSize="9.4">• Mono-fluoro / mono-chloroalkanes: &lt; 1.0 (Float!)</text>
      <text x="368" y="194" fill={p.cyan} fontSize="9.4">• R–Br, R–I &amp; Poly-chlorides (CH₂Cl₂/CHCl₃): &gt; 1.0 (Sink!)</text>
    </svg>
  );
};

export const HxSn2VsSn1CoordinatesDiagram: React.FC = () => {
  const p = useCh15DiagramPalette();
  return (
    <svg viewBox="0 0 640 242" className="w-full h-auto block" role="img" aria-label="SN2 1-step backside Walden inversion vs SN1 2-step planar carbocation racemisation and KCN/AgCN ambident shift">
      <rect width="640" height="242" rx="14" fill={p.bg} />
      <text x="20" y="26" fill={p.text} fontSize="14" fontWeight="700">Nucleophilic Substitution: SN2 Concerted Inversion vs SN1 Carbocation &amp; Ambidents</text>

      <rect x="20" y="42" width="214" height="184" rx="10" fill={p.card} stroke={p.amber} />
      <text x="127" y="62" textAnchor="middle" fill={p.amber} fontSize="11.2" fontWeight="700">SN2 (2nd Order Bimolecular)</text>
      <text x="34" y="84" fill={p.text} fontSize="9.6">• Rate = k [R–X][Nu⁻] (1-Step, no R⁺)</text>
      <text x="34" y="102" fill={p.emerald} fontSize="9.6" fontWeight="700">• Substrate: Me &gt; 1° &gt; 2° &gt;&gt; 3°</text>
      <text x="34" y="120" fill={p.text} fontSize="9.5">• Backside attack (180° to C–X)</text>
      <text x="34" y="138" fill={p.amber} fontSize="9.6" fontWeight="700">• Outcome: 100% Walden Inversion!</text>
      <text x="34" y="156" fill={p.muted} fontSize="9.2">• Polar aprotic solvent (DMSO/Acetone)</text>
      <text x="34" y="182" fill={p.cyan} fontSize="9.3" fontWeight="700">Bridgehead R–X blocks SN2 (cage) AND</text>
      <text x="34" y="198" fill={p.cyan} fontSize="9.3" fontWeight="700">blocks SN1 (cannot flatten to sp²!)</text>

      <rect x="246" y="42" width="214" height="184" rx="10" fill={p.card} stroke={p.cyan} />
      <text x="353" y="62" textAnchor="middle" fill={p.cyan} fontSize="11.2" fontWeight="700">SN1 (1st Order Unimolecular)</text>
      <text x="260" y="84" fill={p.text} fontSize="9.6">• Rate = k [R–X] (Slow C–X ionise)</text>
      <text x="260" y="102" fill={p.rose} fontSize="9.6" fontWeight="700">• Substrate: 3° &gt; 2° &gt; 1° &gt; Me</text>
      <text x="260" y="120" fill={p.text} fontSize="9.5">• Allylic &amp; Benzylic VERY fast (+R!)</text>
      <text x="260" y="138" fill={p.cyan} fontSize="9.6" fontWeight="700">• Outcome: Racemisation (planar sp²)</text>
      <text x="260" y="156" fill={p.muted} fontSize="9.2">• Polar protic (H₂O/EtOH solvates R⁺,X⁻)</text>
      <text x="260" y="182" fill={p.emerald} fontSize="9.3" fontWeight="700">Leaving ease (BOTH): R–I &gt; R–Br &gt; R–Cl</text>
      <text x="260" y="198" fill={p.muted} fontSize="9.2">Watch 1,2-hydride/Me shifts in SN1!</text>

      <rect x="472" y="42" width="148" height="184" rx="10" fill={p.cardAlt} stroke={p.emerald} />
      <text x="546" y="62" textAnchor="middle" fill={p.emerald} fontSize="11" fontWeight="700">Ambident Flip</text>
      <text x="484" y="88" fill={p.amber} fontSize="9.6" fontWeight="700">Ionic KCN / NaCN:</text>
      <text x="484" y="104" fill={p.text} fontSize="9.5">→ R–C≡N (Alkanenitrile)</text>
      <text x="484" y="124" fill={p.rose} fontSize="9.6" fontWeight="700">Covalent AgCN:</text>
      <text x="484" y="140" fill={p.text} fontSize="9.5">→ R–N≡C (Isocyanide!)</text>
      <line x1="484" y1="154" x2="606" y2="154" stroke={p.border} />
      <text x="484" y="172" fill={p.cyan} fontSize="9.6" fontWeight="700">Ionic KNO₂:</text>
      <text x="484" y="186" fill={p.text} fontSize="9.4">→ R–O–N=O (Nitrite)</text>
      <text x="484" y="204" fill={p.emerald} fontSize="9.6" fontWeight="700">AgNO₂ → R–NO₂</text>
    </svg>
  );
};

export const HxEliminationGrignardCouplingsDiagram: React.FC = () => {
  const p = useCh15DiagramPalette();
  return (
    <svg viewBox="0 0 640 236" className="w-full h-auto block" role="img" aria-label="Zaitsev beta-elimination, Grignard anhydrous ether rule, and Wurtz, Wurtz-Fittig, and Fittig metal couplings">
      <rect width="640" height="236" rx="14" fill={p.bg} />
      <text x="20" y="26" fill={p.text} fontSize="14" fontWeight="700">β-Elimination (alc. KOH), Grignard Reagents (R–Mg–X) &amp; Sodium Couplings</text>

      <rect x="20" y="42" width="194" height="178" rx="10" fill={p.card} stroke={p.violet} />
      <text x="117" y="64" textAnchor="middle" fill={p.violet} fontSize="11" fontWeight="700">Zaitsev β-Elimination</text>
      <text x="34" y="88" fill={p.text} fontSize="9.6">alc. KOH / Δ removes H &amp; X (anti!)</text>
      <text x="34" y="108" fill={p.emerald} fontSize="9.6" fontWeight="700">2-Bromopentane → 81% Pent-2-ene</text>
      <text x="34" y="126" fill={p.muted} fontSize="9.3">(19% Pent-1-ene minor)</text>
      <text x="34" y="152" fill={p.rose} fontSize="9.5" fontWeight="700">3°-RX + Strong Alkoxide:</text>
      <text x="34" y="168" fill={p.text} fontSize="9.3">(CH₃)₃C–Br + CH₃O⁻Na⁺ →</text>
      <text x="34" y="184" fill={p.rose} fontSize="9.3" fontWeight="700">Isobutene (E2 beats SN2!)</text>
      <text x="34" y="204" fill={p.muted} fontSize="9">(Use CH₃Br + t-BuO⁻ for ether!)</text>

      <rect x="226" y="42" width="194" height="178" rx="10" fill={p.card} stroke={p.amber} />
      <text x="323" y="64" textAnchor="middle" fill={p.amber} fontSize="11" fontWeight="700">Grignard (R–Mg–X)</text>
      <text x="240" y="88" fill={p.text} fontSize="9.6">R–Br + Mg →[Dry Ether] R–Mg–Br</text>
      <text x="240" y="108" fill={p.amber} fontSize="9.6" fontWeight="700">Polarity: R(δ⁻)–Mg(δ⁺)–X</text>
      <text x="240" y="132" fill={p.rose} fontSize="9.6" fontWeight="700">Strict Anhydrous Rule:</text>
      <text x="240" y="148" fill={p.text} fontSize="9.3">Reacts INSTANTLY with any proton</text>
      <text x="240" y="164" fill={p.text} fontSize="9.3">(H₂O, ROH, RNH₂, HC≡CH):</text>
      <text x="240" y="184" fill={p.cyan} fontSize="9.6" fontWeight="700">R–Mg–X + H₂O → R–H + Mg(OH)X!</text>
      <text x="240" y="204" fill={p.muted} fontSize="9">(Turns alkyl halide cleanly to alkane)</text>

      <rect x="432" y="42" width="188" height="178" rx="10" fill={p.card} stroke={p.emerald} />
      <text x="526" y="64" textAnchor="middle" fill={p.emerald} fontSize="11" fontWeight="700">Na / Dry Ether Trio</text>
      <text x="446" y="88" fill={p.text} fontSize="9.6" fontWeight="700">1. Wurtz (R–X + R–X):</text>
      <text x="446" y="104" fill={p.muted} fontSize="9.3">2 R–X + 2 Na → R–R (Alkane)</text>
      <text x="446" y="130" fill={p.amber} fontSize="9.6" fontWeight="700">2. Wurtz–Fittig (Ar–X + R–X):</text>
      <text x="446" y="146" fill={p.text} fontSize="9.3">Ar–X + R–X + 2 Na → Ar–R</text>
      <text x="446" y="172" fill={p.emerald} fontSize="9.6" fontWeight="700">3. Fittig (Ar–X + Ar–X):</text>
      <text x="446" y="188" fill={p.text} fontSize="9.3">2 Ar–X + 2 Na → Ar–Ar (Biphenyl)</text>
      <text x="446" y="206" fill={p.muted} fontSize="9">(Ullmann uses 2 Ar–I + Cu/Δ → Ar–Ar)</text>
    </svg>
  );
};

export const HxHaloareneSnarDirectingDiagram: React.FC = () => {
  const p = useCh15DiagramPalette();
  return (
    <svg viewBox="0 0 640 236" className="w-full h-auto block" role="img" aria-label="Haloarene resistance vs SNAr nitro activation at ortho and para positions plus EAS ortho/para directing">
      <rect width="640" height="236" rx="14" fill={p.bg} />
      <text x="20" y="26" fill={p.text} fontSize="14" fontWeight="700">Haloarenes: Why Unactivated Ar–Cl Resists OH⁻, Yet o/p –NO₂ Drops T to 300 K</text>

      <rect x="20" y="42" width="320" height="178" rx="10" fill={p.card} stroke={p.amber} />
      <text x="34" y="64" fill={p.amber} fontSize="11.2" fontWeight="700">SNAr Hydrolysis Ladder (Meisenheimer Anion)</text>
      <text x="34" y="88" fill={p.rose} fontSize="9.8" fontWeight="700">0 –NO₂ (Dow): 623 K, 300 atm NaOH → Phenol</text>
      <text x="34" y="110" fill={p.amber} fontSize="9.8" fontWeight="700">1 o/p –NO₂: 443 K aq. NaOH → 4-Nitrophenol</text>
      <text x="34" y="132" fill={p.cyan} fontSize="9.8" fontWeight="700">2 o,p –NO₂: 368 K aq. NaOH → 2,4-DNPhenol</text>
      <text x="34" y="154" fill={p.emerald} fontSize="9.8" fontWeight="700">3 o,o,p –NO₂: Warm H₂O ONLY! → Picric Acid</text>
      <line x1="34" y1="168" x2="326" y2="168" stroke={p.border} />
      <text x="34" y="188" fill={p.rose} fontSize="9.4" fontWeight="700">META –NO₂ shows almost NO activation boost!</text>
      <text x="34" y="204" fill={p.muted} fontSize="9.1">(Carbanion negative charge lands strictly at o/p carbons!)</text>

      <rect x="354" y="42" width="266" height="178" rx="10" fill={p.card} stroke={p.emerald} />
      <text x="368" y="64" fill={p.emerald} fontSize="11.2" fontWeight="700">Chlorobenzene EAS Orientation</text>
      <text x="368" y="88" fill={p.text} fontSize="9.8" fontWeight="700">• Rate vs Benzene: Slower (–I &gt; +R)</text>
      <text x="368" y="106" fill={p.emerald} fontSize="9.8" fontWeight="700">• Orientation: ortho / para (+R)</text>
      <text x="368" y="128" fill={p.muted} fontSize="9.3">Major isomer across Halogenation, Nitration,</text>
      <text x="368" y="144" fill={p.muted} fontSize="9.3">Sulfonation, &amp; Friedel–Crafts is **para** (less steric)!</text>
      <line x1="368" y1="160" x2="604" y2="160" stroke={p.border} />
      <text x="368" y="182" fill={p.cyan} fontSize="9.5" fontWeight="700">Note: Chlorobenzene + Cl₂/FeCl₃ → p-Dichlorobenzene</text>
      <text x="368" y="200" fill={p.muted} fontSize="9.2">(+ minor o-isomer, split by crystallisation!)</text>
    </svg>
  );
};

export const HxPolyhalogensPhosgeneOzoneDdtDiagram: React.FC = () => {
  const p = useCh15DiagramPalette();
  return (
    <svg viewBox="0 0 640 236" className="w-full h-auto block" role="img" aria-label="Polyhalogen compounds: chloroform oxidation to phosgene, Freon-12 Cl radical ozone destruction, and chloral + chlorobenzene DDT synthesis">
      <rect width="640" height="236" rx="14" fill={p.bg} />
      <text x="20" y="26" fill={p.text} fontSize="14" fontWeight="700">Polyhalogen Chemistry: Phosgene Prevention, CFC Ozone Cycle &amp; DDT</text>

      <rect x="20" y="42" width="194" height="178" rx="10" fill={p.card} stroke={p.rose} />
      <text x="117" y="62" textAnchor="middle" fill={p.rose} fontSize="11" fontWeight="700">CHCl₃ → COCl₂ Trap</text>
      <text x="34" y="84" fill={p.text} fontSize="9.5">2 CHCl₃ + O₂ →[hν] 2 COCl₂ + 2 HCl</text>
      <text x="34" y="102" fill={p.rose} fontSize="9.4" fontWeight="700">(COCl₂ = Lethal Phosgene gas!)</text>
      <line x1="34" y1="116" x2="198" y2="116" stroke={p.border} />
      <text x="34" y="134" fill={p.emerald} fontSize="9.5" fontWeight="700">Prevention Controls:</text>
      <text x="34" y="150" fill={p.text} fontSize="9.1">1. Dark amber bottle filled to brim</text>
      <text x="34" y="166" fill={p.text} fontSize="9.1">2. Add 1% EtOH → traps COCl₂ as</text>
      <text x="34" y="182" fill={p.cyan} fontSize="9.2" fontWeight="700">   non-toxic (C₂H₅O)₂CO!</text>
      <text x="34" y="204" fill={p.muted} fontSize="9">Iodoform antiseptic acts via free I₂!</text>

      <rect x="226" y="42" width="194" height="178" rx="10" fill={p.card} stroke={p.cyan} />
      <text x="323" y="62" textAnchor="middle" fill={p.cyan} fontSize="11" fontWeight="700">Freon-12 (CCl₂F₂) &amp; O₃</text>
      <text x="240" y="84" fill={p.text} fontSize="9.3">Swarts: 3 CCl₄ + 2 SbF₃ → 3 CCl₂F₂</text>
      <text x="240" y="102" fill={p.muted} fontSize="9.2">(+ 2 SbCl₃; non-toxic, low bp 243 K)</text>
      <line x1="240" y1="116" x2="404" y2="116" stroke={p.border} />
      <text x="240" y="136" fill={p.rose} fontSize="9.4" fontWeight="700">Stratospheric Cl• Chain:</text>
      <text x="240" y="152" fill={p.text} fontSize="9.2">CCl₂F₂ + UV → Cl• + •CClF₂</text>
      <text x="240" y="168" fill={p.text} fontSize="9.2">Cl• + O₃ → ClO• + O₂</text>
      <text x="240" y="184" fill={p.text} fontSize="9.2">ClO• + O → Cl• + O₂ (Catalytic!)</text>
      <text x="240" y="204" fill={p.amber} fontSize="9.1" fontWeight="700">1 Cl• ruins ~10⁵ O₃ molecules!</text>

      <rect x="432" y="42" width="188" height="178" rx="10" fill={p.card} stroke={p.amber} />
      <text x="526" y="62" textAnchor="middle" fill={p.amber} fontSize="11" fontWeight="700">p,p′-DDT Synthesis &amp; Risk</text>
      <text x="446" y="86" fill={p.text} fontSize="9.4" fontWeight="700">CCl₃CHO (Chloral) +</text>
      <text x="446" y="102" fill={p.text} fontSize="9.4" fontWeight="700">2 Chlorobenzene →[H₂SO₄]</text>
      <text x="446" y="122" fill={p.amber} fontSize="9.5" fontWeight="700">p,p′-Dichlorodiphenyl-</text>
      <text x="446" y="136" fill={p.amber} fontSize="9.5" fontWeight="700">trichloroethane (DDT)</text>
      <line x1="446" y1="150" x2="604" y2="150" stroke={p.border} />
      <text x="446" y="168" fill={p.rose} fontSize="9.2" fontWeight="700">1,1,1-Trichloro-2,2-bis</text>
      <text x="446" y="182" fill={p.rose} fontSize="9.2" fontWeight="700">(4-chlorophenyl)ethane</text>
      <text x="446" y="202" fill={p.muted} fontSize="9">Fat-soluble → Biomagnification!</text>
    </svg>
  );
};

export function renderChapter15Diagram(key: string): React.ReactNode {
  switch (key) {
    case 'hx-classification-hybridisation':
      return <HxClassificationHybridisationDiagram />;
    case 'hx-cx-bond-dipole-profile':
      return <HxCxBondDipoleProfileDiagram />;
    case 'hx-haloalkane-haloarene-preps':
      return <HxHaloalkaneHaloarenePrepsDiagram />;
    case 'hx-para-melting-crystal':
      return <HxParaMeltingCrystalDiagram />;
    case 'hx-sn2-vs-sn1-coordinates':
      return <HxSn2VsSn1CoordinatesDiagram />;
    case 'hx-elimination-grignard-couplings':
      return <HxEliminationGrignardCouplingsDiagram />;
    case 'hx-haloarene-snar-directing':
      return <HxHaloareneSnarDirectingDiagram />;
    case 'hx-polyhalogens-phosgene-ozone-ddt':
      return <HxPolyhalogensPhosgeneOzoneDdtDiagram />;
    default:
      return null;
  }
}
