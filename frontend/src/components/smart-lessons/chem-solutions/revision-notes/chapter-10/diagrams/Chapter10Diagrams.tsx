import React from 'react';
import { useSafeIsLight } from '../../../../shared/chem-revision/ChemMathView';

export function useCh10DiagramPalette() {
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

export const Solutions9TypesThermoMapDiagram: React.FC = () => {
  const p = useCh10DiagramPalette();
  return (
    <svg viewBox="0 0 640 270" className="w-full h-auto block" role="img" aria-label="Nine physical solution types and enthalpy entropy thermodynamics">
      <rect width="640" height="270" rx="14" fill={p.bg} />
      <text x="20" y="28" fill={p.text} fontSize="14" fontWeight="700">9 Solution Phase Types &amp; ΔH_sol / ΔS_sol Thermodynamic Balance</text>

      {/* Matrix 3x3 on left */}
      <rect x="20" y="42" width="365" height="212" rx="10" fill={p.card} stroke={p.border} />
      <text x="34" y="62" fill={p.amber} fontSize="11.5" fontWeight="700">Binary State = Solvent State (Major Phase)</text>

      {[
        { title: 'Gaseous Solutions', y: 74, col: p.cyan, bg: p.cyanBg, items: ['G+G: Air (O₂/N₂)', 'L+G: CHCl₃ in N₂', 'S+G: Camphor in N₂'] },
        { title: 'Liquid Solutions', y: 132, col: p.emerald, bg: p.emeraldBg, items: ['G+L: O₂/CO₂ in H₂O', 'L+L: EtOH in H₂O', 'S+L: Glucose/NaCl aq'] },
        { title: 'Solid Solutions', y: 190, col: p.violet, bg: p.violetBg, items: ['G+S: H₂ in Pd', 'L+S: Na–Hg amalgam', 'S+S: Cu–Zn brass'] },
      ].map((row) => (
        <g key={row.title}>
          <rect x="30" y={row.y} width="345" height="50" rx="8" fill={row.bg} stroke={row.col} strokeWidth="0.9" />
          <text x="40" y={row.y + 18} fill={row.col} fontSize="11.5" fontWeight="700">{row.title}</text>
          <text x="40" y={row.y + 37} fill={p.text} fontSize="10.5">{row.items.join('  •  ')}</text>
        </g>
      ))}

      {/* Right thermodynamics cycle */}
      <rect x="398" y="42" width="222" height="212" rx="10" fill={p.cardAlt} stroke={p.border} />
      <text x="412" y="64" fill={p.amber} fontSize="11.5" fontWeight="700">Ionic Salt Dissolution Cycle</text>

      <rect x="414" y="76" width="190" height="44" rx="7" fill={p.roseBg} stroke={p.rose} />
      <text x="424" y="94" fill={p.rose} fontSize="11" fontWeight="700">1. Break Lattice &amp; H-Bonds</text>
      <text x="424" y="110" fill={p.text} fontSize="10.5">ΔH_lattice &gt; 0 (Endothermic)</text>

      <rect x="414" y="130" width="190" height="44" rx="7" fill={p.emeraldBg} stroke={p.emerald} />
      <text x="424" y="148" fill={p.emerald} fontSize="11" fontWeight="700">2. Ion–Dipole Hydration</text>
      <text x="424" y="164" fill={p.text} fontSize="10.5">ΔH_hyd &lt; 0 (Exothermic)</text>

      <rect x="414" y="186" width="190" height="54" rx="7" fill={p.card} stroke={p.cyan} />
      <text x="424" y="204" fill={p.cyan} fontSize="11" fontWeight="700">Net ΔG_sol = ΔH_sol − TΔS_sol</text>
      <text x="424" y="220" fill={p.text} fontSize="10">Endothermic salts (NH₄NO₃) still</text>
      <text x="424" y="233" fill={p.muted} fontSize="10">dissolve via +ΔS_sol (TΔS &gt; ΔH)</text>
    </svg>
  );
};

export const ConcentrationConversionWheelDiagram: React.FC = () => {
  const p = useCh10DiagramPalette();
  return (
    <svg viewBox="0 0 640 265" className="w-full h-auto block" role="img" aria-label="Master concentration interconversion triangle with temperature dependence">
      <rect width="640" height="265" rx="14" fill={p.bg} />
      <text x="20" y="28" fill={p.text} fontSize="14" fontWeight="700">Concentration Interconversion Hub (Mass % • Molarity M • Molality m • Mole Fraction x₂)</text>

      {/* Nodes */}
      <rect x="30" y="54" width="175" height="62" rx="10" fill={p.amberBg} stroke={p.amber} />
      <text x="42" y="75" fill={p.amber} fontSize="12" fontWeight="700">Mass % (w/w) &amp; ppm</text>
      <text x="42" y="92" fill={p.text} fontSize="10.5">p g solute / 100 g soln</text>
      <text x="42" y="107" fill={p.muted} fontSize="10">T-independent (Mass/Mass)</text>

      <rect x="435" y="54" width="175" height="62" rx="10" fill={p.roseBg} stroke={p.rose} />
      <text x="447" y="75" fill={p.rose} fontSize="12" fontWeight="700">Molarity M (mol/L)</text>
      <text x="447" y="92" fill={p.text} fontSize="10.5">M = 10 d · (% w/w) / M₂</text>
      <text x="447" y="107" fill={p.rose} fontSize="10">⚠ T-DEPENDENT (Volume V)</text>

      <rect x="30" y="178" width="175" height="66" rx="10" fill={p.emeraldBg} stroke={p.emerald} />
      <text x="42" y="198" fill={p.emerald} fontSize="12" fontWeight="700">Molality m (mol/kg)</text>
      <text x="42" y="215" fill={p.text} fontSize="10.5">m = 1000 M / (1000d − M·M₂)</text>
      <text x="42" y="232" fill={p.muted} fontSize="10">T-independent (Solvent kg)</text>

      <rect x="435" y="178" width="175" height="66" rx="10" fill={p.cyanBg} stroke={p.cyan} />
      <text x="447" y="198" fill={p.cyan} fontSize="12" fontWeight="700">Mole Fraction x₂</text>
      <text x="447" y="215" fill={p.text} fontSize="10.5">m = (1000 x₂) / (x₁ M₁)</text>
      <text x="447" y="232" fill={p.muted} fontSize="10">T-independent (Mole ratio)</text>

      {/* Center density bridge */}
      <rect x="242" y="114" width="156" height="58" rx="10" fill={p.card} stroke={p.border} strokeWidth="1.4" />
      <text x="320" y="137" textAnchor="middle" fill={p.text} fontSize="12" fontWeight="700">Density Bridge d (g/mL)</text>
      <text x="320" y="154" textAnchor="middle" fill={p.amber} fontSize="10.5">Links Volume V ↔ Mass w</text>

      {/* Connectors */}
      <line x1="205" y1="84" x2="435" y2="84" stroke={p.amber} strokeWidth="1.6" strokeDasharray="4 3" />
      <text x="320" y="76" textAnchor="middle" fill={p.amber} fontSize="10">M = 10·d·(%)/M₂</text>

      <line x1="115" y1="116" x2="115" y2="178" stroke={p.emerald} strokeWidth="1.6" />
      <text x="20" y="150" fill={p.emerald} fontSize="9.8">1000p/[M₂(100−p)]</text>

      <line x1="205" y1="212" x2="435" y2="212" stroke={p.cyan} strokeWidth="1.6" />
      <text x="320" y="204" textAnchor="middle" fill={p.cyan} fontSize="10.5">x₂ = (m M₁) / (1000 + m M₁)</text>

      <line x1="520" y1="116" x2="242" y2="143" stroke={p.rose} strokeWidth="1.4" strokeDasharray="3 3" />
      <line x1="242" y1="152" x2="205" y2="188" stroke={p.emerald} strokeWidth="1.4" strokeDasharray="3 3" />
    </svg>
  );
};

export const HenrysLawSolubilityMapDiagram: React.FC = () => {
  const p = useCh10DiagramPalette();
  return (
    <svg viewBox="0 0 640 250" className="w-full h-auto block" role="img" aria-label="Henry law linear isotherms and temperature effect on gas solubility">
      <rect width="640" height="250" rx="14" fill={p.bg} />
      <text x="20" y="28" fill={p.text} fontSize="14" fontWeight="700">Henry’s Law: p = K_H · x  (Higher K_H or Higher T ⟹ Lower Gas Solubility)</text>

      {/* Plot area */}
      <rect x="24" y="42" width="335" height="192" rx="10" fill={p.card} stroke={p.border} />
      <line x1="72" y1="62" x2="72" y2="204" stroke={p.muted} strokeWidth="1.5" />
      <line x1="72" y1="204" x2="338" y2="204" stroke={p.muted} strokeWidth="1.5" />
      <text x="34" y="135" fill={p.muted} fontSize="11" transform="rotate(-90 34 135)">Partial Pressure p</text>
      <text x="155" y="224" fill={p.muted} fontSize="11">Dissolved Mole Fraction x_gas</text>

      {/* Higher T steep line (High K_H, e.g. He / N2 warm) */}
      <line x1="72" y1="204" x2="178" y2="68" stroke={p.rose} strokeWidth="2.5" />
      <text x="184" y="78" fill={p.rose} fontSize="11" fontWeight="700">Higher T / High K_H (N₂, He)</text>
      <text x="184" y="92" fill={p.muted} fontSize="9.5">Smaller x at same p (sparingly soluble)</text>

      {/* Lower T shallow line (Low K_H, e.g. CO2 / O2 cold) */}
      <line x1="72" y1="204" x2="322" y2="112" stroke={p.cyan} strokeWidth="2.5" />
      <text x="208" y="168" fill={p.cyan} fontSize="11" fontWeight="700">Lower T / Low K_H</text>
      <text x="208" y="182" fill={p.muted} fontSize="9.5">Higher dissolved x_gas</text>

      {/* Iso-pressure dashed tie */}
      <line x1="72" y1="138" x2="255" y2="138" stroke={p.amber} strokeWidth="1.3" strokeDasharray="4 3" />
      <circle cx="124" cy="138" r="4" fill={p.rose} />
      <circle cx="250" cy="138" r="4" fill={p.cyan} />
      <text x="42" y="142" fill={p.amber} fontSize="10" fontWeight="700">p</text>

      {/* Applications */}
      <rect x="374" y="42" width="246" height="192" rx="10" fill={p.cardAlt} stroke={p.border} />
      <text x="388" y="64" fill={p.amber} fontSize="12" fontWeight="700">Key Real-World Henry Applications</text>

      <rect x="388" y="76" width="218" height="44" rx="7" fill={p.cyanBg} stroke={p.cyan} />
      <text x="398" y="94" fill={p.cyan} fontSize="11" fontWeight="700">1. Carbonated Soda Bottles</text>
      <text x="398" y="110" fill={p.text} fontSize="10">High p_CO₂ + Cold T boosts dissolved CO₂</text>

      <rect x="388" y="128" width="218" height="46" rx="7" fill={p.roseBg} stroke={p.rose} />
      <text x="398" y="146" fill={p.rose} fontSize="11" fontWeight="700">2. Scuba “Bends” Mitigation</text>
      <text x="398" y="162" fill={p.text} fontSize="10">Mix 11.7% He (high K_H, low solubility)</text>

      <rect x="388" y="182" width="218" height="42" rx="7" fill={p.emeraldBg} stroke={p.emerald} />
      <text x="398" y="199" fill={p.emerald} fontSize="11" fontWeight="700">3. High-Altitude Anoxia</text>
      <text x="398" y="214" fill={p.text} fontSize="10">Low p_O₂ lowers blood O₂ concentration</text>
    </svg>
  );
};

export const RaoultIdealVleCurvesDiagram: React.FC = () => {
  const p = useCh10DiagramPalette();
  return (
    <svg viewBox="0 0 640 250" className="w-full h-auto block" role="img" aria-label="Raoult ideal binary vapour pressure linear diagram">
      <rect width="640" height="250" rx="14" fill={p.bg} />
      <text x="20" y="28" fill={p.text} fontSize="14" fontWeight="700">Raoult’s Law (Ideal Volatile Binary Liquid Solution: pᵢ = xᵢ pᵢ°)</text>

      <rect x="24" y="42" width="376" height="192" rx="10" fill={p.card} stroke={p.border} />
      {/* Axes */}
      <line x1="78" y1="62" x2="78" y2="202" stroke={p.muted} strokeWidth="1.5" />
      <line x1="354" y1="62" x2="354" y2="202" stroke={p.muted} strokeWidth="1.5" />
      <line x1="78" y1="202" x2="354" y2="202" stroke={p.muted} strokeWidth="1.5" />

      {/* Endpoints p1Deg=125, p2Deg=75 in chart pixels */}
      <line x1="78" y1="125" x2="354" y2="75" stroke={p.amber} strokeWidth="2.8" />
      <line x1="78" y1="125" x2="354" y2="202" stroke={p.cyan} strokeWidth="2" strokeDasharray="5 3" />
      <line x1="78" y1="202" x2="354" y2="75" stroke={p.emerald} strokeWidth="2" strokeDasharray="5 3" />

      <circle cx="78" cy="125" r="4" fill={p.cyan} />
      <text x="48" y="129" fill={p.cyan} fontSize="11" fontWeight="700">p₁°</text>
      <circle cx="354" cy="75" r="4" fill={p.emerald} />
      <text x="362" y="79" fill={p.emerald} fontSize="11" fontWeight="700">p₂°</text>

      <text x="202" y="88" fill={p.amber} fontSize="11.5" fontWeight="700">P_total = p₁ + p₂</text>
      <text x="115" y="160" fill={p.cyan} fontSize="10.5">p₁ = x₁p₁°</text>
      <text x="285" y="140" fill={p.emerald} fontSize="10.5">p₂ = x₂p₂°</text>

      <text x="64" y="218" fill={p.text} fontSize="10">x₁=1, x₂=0</text>
      <text x="322" y="218" fill={p.text} fontSize="10">x₁=0, x₂=1</text>

      <rect x="414" y="42" width="206" height="192" rx="10" fill={p.cardAlt} stroke={p.border} />
      <text x="428" y="64" fill={p.amber} fontSize="12" fontWeight="700">Core Identities</text>
      <text x="428" y="90" fill={p.text} fontSize="11" fontWeight="600">1. Linear Total Pressure</text>
      <text x="428" y="106" fill={p.amber} fontSize="10.5">P = p₁° + (p₂° − p₁°) x₂</text>
      <text x="428" y="132" fill={p.text} fontSize="11" fontWeight="600">2. Dalton Vapour Mole Fraction</text>
      <text x="428" y="148" fill={p.cyan} fontSize="10.5">yᵢ = pᵢ / P_total</text>
      <text x="428" y="174" fill={p.text} fontSize="11" fontWeight="600">3. Non-Volatile Solute Limit</text>
      <text x="428" y="190" fill={p.emerald} fontSize="10.5">p₂° = 0 ⟹ P = x₁ p₁°</text>
      <text x="428" y="206" fill={p.muted} fontSize="10">(Raoult is Henry special case:</text>
      <text x="428" y="220" fill={p.muted} fontSize="10">K_H becomes p₁°!)</text>
    </svg>
  );
};

export const VapourEnrichmentBubbleDewDiagram: React.FC = () => {
  const p = useCh10DiagramPalette();
  return (
    <svg viewBox="0 0 640 250" className="w-full h-auto block" role="img" aria-label="Bubble and dew point curves with vapour enrichment of more volatile component">
      <rect width="640" height="250" rx="14" fill={p.bg} />
      <text x="20" y="28" fill={p.text} fontSize="14" fontWeight="700">Konowaloff’s Rule: P vs Liquid (x₂) &amp; Vapour (y₂) Lens (p₂° &gt; p₁°)</text>

      <rect x="24" y="42" width="366" height="192" rx="10" fill={p.card} stroke={p.border} />
      <line x1="72" y1="62" x2="72" y2="202" stroke={p.muted} strokeWidth="1.5" />
      <line x1="72" y1="202" x2="354" y2="202" stroke={p.muted} strokeWidth="1.5" />
      <text x="34" y="140" fill={p.muted} fontSize="11" transform="rotate(-90 34 140)">Total Pressure P</text>
      <text x="175" y="220" fill={p.muted} fontSize="11">Mole Fraction (x₂ or y₂)</text>

      {/* Bubble line P vs x2: (72, 168) to (354, 72) */}
      <line x1="72" y1="168" x2="354" y2="72" stroke={p.cyan} strokeWidth="2.5" />
      <text x="115" y="114" fill={p.cyan} fontSize="10.5" fontWeight="700">Bubble Curve P(x₂)</text>

      {/* Dew curve P vs y2 bowed downward below */}
      <path d="M 72 168 Q 225 148 354 72" fill="none" stroke={p.amber} strokeWidth="2.5" />
      <text x="240" y="148" fill={p.amber} fontSize="10.5" fontWeight="700">Dew Curve P(y₂)</text>

      {/* Horizontal constant P tie line */}
      <line x1="202" y1="124" x2="269" y2="124" stroke={p.emerald} strokeWidth="2" strokeDasharray="4 2" />
      <circle cx="202" cy="124" r="4" fill={p.cyan} />
      <circle cx="269" cy="124" r="4" fill={p.amber} />
      <line x1="202" y1="124" x2="202" y2="202" stroke={p.cyan} strokeDasharray="2 3" />
      <line x1="269" y1="124" x2="269" y2="202" stroke={p.amber} strokeDasharray="2 3" />
      <text x="195" y="196" fill={p.cyan} fontSize="10" fontWeight="700">x₂</text>
      <text x="262" y="196" fill={p.amber} fontSize="10" fontWeight="700">y₂ &gt; x₂</text>

      <rect x="404" y="42" width="216" height="192" rx="10" fill={p.cardAlt} stroke={p.border} />
      <text x="418" y="64" fill={p.amber} fontSize="12" fontWeight="700">Vapour Enrichment Rules</text>
      <text x="418" y="88" fill={p.text} fontSize="10.8">• Vapour ALWAYS lies to the</text>
      <text x="418" y="103" fill={p.emerald} fontSize="10.8" fontWeight="700">more volatile side (y₂ &gt; x₂)</text>
      <text x="418" y="130" fill={p.text} fontSize="10.8">• Reciprocal Dew Equation:</text>
      <text x="418" y="147" fill={p.amber} fontSize="10.5" fontWeight="700">1/P = y₁/p₁° + y₂/p₂°</text>
      <text x="418" y="176" fill={p.text} fontSize="10.8">• Relative Volatility α₂₁ = p₂°/p₁°:</text>
      <text x="418" y="193" fill={p.cyan} fontSize="10.5">y₂/y₁ = α₂₁ (x₂/x₁)</text>
      <text x="418" y="216" fill={p.muted} fontSize="10">α₂₁ &gt; 1 allows fractional distillation.</text>
    </svg>
  );
};

export const IdealPosNegAzeotropeCurvesDiagram: React.FC = () => {
  const p = useCh10DiagramPalette();
  return (
    <svg viewBox="0 0 640 265" className="w-full h-auto block" role="img" aria-label="Three-panel P vs x comparing ideal solution, positive deviation minimum-boiling azeotrope, and negative deviation maximum-boiling azeotrope">
      <rect width="640" height="265" rx="14" fill={p.bg} />
      <text x="20" y="28" fill={p.text} fontSize="14" fontWeight="700">Ideal vs Positive (Min-Boiling Azeotrope) vs Negative (Max-Boiling Azeotrope)</text>

      {/* Panel 1 Ideal */}
      <rect x="20" y="44" width="192" height="206" rx="10" fill={p.card} stroke={p.border} />
      <text x="116" y="64" textAnchor="middle" fill={p.emerald} fontSize="11.5" fontWeight="700">Ideal (ΔH_mix = 0)</text>
      <line x1="42" y1="158" x2="188" y2="158" stroke={p.muted} />
      <line x1="42" y1="126" x2="188" y2="96" stroke={p.emerald} strokeWidth="2.5" />
      <line x1="42" y1="126" x2="188" y2="158" stroke={p.cyan} strokeWidth="1.5" strokeDasharray="4 3" />
      <line x1="42" y1="158" x2="188" y2="96" stroke={p.muted} strokeWidth="1.5" strokeDasharray="4 3" />
      <text x="34" y="182" fill={p.text} fontSize="10">• F_AB ≈ F_AA, F_BB</text>
      <text x="34" y="198" fill={p.text} fontSize="10">• ΔV_mix = 0; ΔS &gt; 0</text>
      <text x="34" y="214" fill={p.muted} fontSize="9.5">Benzene + Toluene</text>
      <text x="34" y="230" fill={p.muted} fontSize="9.5">Hexane + Heptane</text>

      {/* Panel 2 Positive Deviation */}
      <rect x="224" y="44" width="192" height="206" rx="10" fill={p.card} stroke={p.amber} />
      <text x="320" y="64" textAnchor="middle" fill={p.amber} fontSize="11.5" fontWeight="700">+ve Dev (Min-Boiling Az)</text>
      <line x1="246" y1="158" x2="392" y2="158" stroke={p.muted} />
      <line x1="246" y1="126" x2="392" y2="106" stroke={p.muted} strokeDasharray="4 3" />
      <path d="M 246 126 Q 318 68 392 106" fill="none" stroke={p.amber} strokeWidth="2.6" />
      <circle cx="319" cy="87" r="4.5" fill={p.amber} />
      <text x="319" y="80" textAnchor="middle" fill={p.amber} fontSize="9.5" fontWeight="700">Max P (Min T_b)</text>
      <text x="236" y="182" fill={p.text} fontSize="10">• Weak A–B (ΔH &gt; 0)</text>
      <text x="236" y="198" fill={p.text} fontSize="10">• x_az = y_az at max P</text>
      <text x="236" y="214" fill={p.amber} fontSize="9.5">95.6% EtOH + 4.4% H₂O</text>
      <text x="236" y="230" fill={p.muted} fontSize="9.5">Acetone + CS₂</text>

      {/* Panel 3 Negative Deviation */}
      <rect x="428" y="44" width="192" height="206" rx="10" fill={p.card} stroke={p.cyan} />
      <text x="524" y="64" textAnchor="middle" fill={p.cyan} fontSize="11.5" fontWeight="700">−ve Dev (Max-Boiling Az)</text>
      <line x1="450" y1="158" x2="596" y2="158" stroke={p.muted} />
      <line x1="450" y1="118" x2="596" y2="96" stroke={p.muted} strokeDasharray="4 3" />
      <path d="M 450 118 Q 524 168 596 96" fill="none" stroke={p.cyan} strokeWidth="2.6" />
      <circle cx="523" cy="138" r="4.5" fill={p.cyan} />
      <text x="523" y="152" textAnchor="middle" fill={p.cyan} fontSize="9.5" fontWeight="700">Min P (Max T_b)</text>
      <text x="440" y="182" fill={p.text} fontSize="10">• Strong A–B (ΔH &lt; 0)</text>
      <text x="440" y="198" fill={p.text} fontSize="10">• H-bond stops escape</text>
      <text x="440" y="214" fill={p.cyan} fontSize="9.5">68% HNO₃ + 32% H₂O</text>
      <text x="440" y="230" fill={p.muted} fontSize="9.5">CHCl₃ + Acetone</text>
    </svg>
  );
};

export const ColligativePhaseShiftMapDiagram: React.FC = () => {
  const p = useCh10DiagramPalette();
  return (
    <svg viewBox="0 0 640 265" className="w-full h-auto block" role="img" aria-label="P-T phase diagram explaining boiling point elevation and freezing point depression simultaneously">
      <rect width="640" height="265" rx="14" fill={p.bg} />
      <text x="20" y="28" fill={p.text} fontSize="14" fontWeight="700">Unified P–T Phase Shift: Lowered Solvent VP Drives Both ΔT_f &amp; ΔT_b</text>

      <rect x="24" y="42" width="406" height="208" rx="10" fill={p.card} stroke={p.border} />
      {/* Axes */}
      <line x1="68" y1="58" x2="68" y2="212" stroke={p.muted} strokeWidth="1.5" />
      <line x1="68" y1="212" x2="404" y2="212" stroke={p.muted} strokeWidth="1.5" />
      {/* 1 atm horizontal line */}
      <line x1="68" y1="98" x2="404" y2="98" stroke={p.amber} strokeWidth="1.4" strokeDasharray="5 3" />
      <text x="74" y="92" fill={p.amber} fontSize="10" fontWeight="700">1 atm / 1.013 bar</text>

      {/* Solid-vapour sublimation line */}
      <path d="M 92 204 Q 145 186 196 154" fill="none" stroke={p.violet} strokeWidth="2.5" />
      {/* Frozen solvent curve */}
      <line x1="196" y1="154" x2="188" y2="62" stroke={p.violet} strokeWidth="2.3" />
      {/* Pure liquid solvent curve */}
      <path d="M 196 154 Q 272 132 342 74" fill="none" stroke={p.cyan} strokeWidth="2.6" />
      <text x="292" y="72" fill={p.cyan} fontSize="10.5" fontWeight="700">Pure Solvent</text>
      {/* Solution curve shifted down/right */}
      <path d="M 176 164 Q 282 146 378 78" fill="none" stroke={p.rose} strokeWidth="2.6" />
      <text x="348" y="132" fill={p.rose} fontSize="10.5" fontWeight="700">Solution</text>

      {/* Intersection markers on 1 atm */}
      <circle cx="192" cy="98" r="3.5" fill={p.cyan} />
      <line x1="192" y1="98" x2="192" y2="212" stroke={p.cyan} strokeDasharray="2 3" />
      <circle cx="174" cy="166" r="3.5" fill={p.rose} />
      <line x1="174" y1="166" x2="174" y2="212" stroke={p.rose} strokeDasharray="2 3" />
      <circle cx="313" cy="98" r="3.5" fill={p.cyan} />
      <line x1="313" y1="98" x2="313" y2="212" stroke={p.cyan} strokeDasharray="2 3" />
      <circle cx="352" cy="98" r="3.5" fill={p.rose} />
      <line x1="352" y1="98" x2="352" y2="212" stroke={p.rose} strokeDasharray="2 3" />

      {/* Labels T */}
      <text x="165" y="228" fill={p.rose} fontSize="9.5" fontWeight="700">T_f</text>
      <text x="190" y="228" fill={p.cyan} fontSize="9.5" fontWeight="700">T_f°</text>
      <text x="158" y="242" fill={p.rose} fontSize="10" fontWeight="700">← ΔT_f</text>

      <text x="307" y="228" fill={p.cyan} fontSize="9.5" fontWeight="700">T_b°</text>
      <text x="348" y="228" fill={p.rose} fontSize="9.5" fontWeight="700">T_b</text>
      <text x="320" y="242" fill={p.amber} fontSize="10" fontWeight="700">ΔT_b →</text>

      <rect x="442" y="42" width="178" height="208" rx="10" fill={p.cardAlt} stroke={p.border} />
      <text x="454" y="64" fill={p.amber} fontSize="12" fontWeight="700">Thermodynamic Link</text>
      <text x="454" y="88" fill={p.text} fontSize="10.5">Non-volatile solute lowers</text>
      <text x="454" y="102" fill={p.text} fontSize="10.5">solvent chemical potential</text>
      <text x="454" y="116" fill={p.cyan} fontSize="10.5">(liquid entropy ↑).</text>
      <text x="454" y="142" fill={p.rose} fontSize="10.5" fontWeight="700">• ΔT_f = i K_f m (Freezes lower)</text>
      <text x="454" y="160" fill={p.amber} fontSize="10.5" fontWeight="700">• ΔT_b = i K_b m (Boils higher)</text>
      <text x="454" y="182" fill={p.emerald} fontSize="10">Pure solvent ice freezes out</text>
      <text x="454" y="196" fill={p.muted} fontSize="10">alone (same solid-vapour curve).</text>
      <text x="454" y="222" fill={p.text} fontSize="10" fontWeight="700">Liquid range widens!</text>
    </svg>
  );
};

export const OsmosisReverseOsmosisCellDiagram: React.FC = () => {
  const p = useCh10DiagramPalette();
  return (
    <svg viewBox="0 0 640 245" className="w-full h-auto block" role="img" aria-label="Osmosis, osmotic equilibrium, and reverse osmosis desalination across semipermeable membrane">
      <rect width="640" height="245" rx="14" fill={p.bg} />
      <text x="20" y="28" fill={p.text} fontSize="14" fontWeight="700">Osmosis (P_ext &lt; Π) vs Equilibrium (P_ext = Π) vs Reverse Osmosis (P_ext &gt; Π)</text>

      {[
        { x: 20, title: '1. Normal Osmosis', cond: 'P_ext < Π', arrow: 'Solvent H₂O → Solution', dir: '→', col: p.emerald, bg: p.emeraldBg, note: 'Flow from dilute to conc.' },
        { x: 225, title: '2. Osmotic Equilibrium', cond: 'P_ext = Π = iCRT', arrow: 'Net Flow = 0', dir: '⇄', col: p.amber, bg: p.amberBg, note: 'Exact stopping pressure Π' },
        { x: 430, title: '3. Reverse Osmosis (RO)', cond: 'P_ext > Π', arrow: 'Pure H₂O ← Seawater', dir: '←', col: p.cyan, bg: p.cyanBg, note: 'Desalination via Cellulose Acetate' },
      ].map((c) => (
        <g key={c.title}>
          <rect x={c.x} y="44" width="190" height="186" rx="10" fill={p.card} stroke={c.col} />
          <text x={c.x + 12} y="64" fill={c.col} fontSize="11.5" fontWeight="700">{c.title}</text>
          <text x={c.x + 12} y="80" fill={p.text} fontSize="10.5" fontWeight="700">{c.cond}</text>

          {/* Left chamber H2O */}
          <rect x={c.x + 16} y="96" width="68" height="72" rx="6" fill={p.cyanBg} stroke={p.cyan} />
          <text x={c.x + 50} y="135" textAnchor="middle" fill={p.cyan} fontSize="10" fontWeight="700">H₂O</text>

          {/* SPM divider */}
          <line x1={c.x + 95} y1="92" x2={c.x + 95} y2="172" stroke={p.amber} strokeWidth="2.5" strokeDasharray="4 3" />

          {/* Right chamber Solution */}
          <rect x={c.x + 106} y="96" width="68" height="72" rx="6" fill={c.bg} stroke={c.col} />
          <text x={c.x + 140} y="135" textAnchor="middle" fill={p.text} fontSize="10" fontWeight="700">Soln</text>

          {/* Arrow overlay */}
          <rect x={c.x + 82} y="121" width="26" height="20" rx="5" fill={p.card} stroke={c.col} />
          <text x={c.x + 95} y="135" textAnchor="middle" fill={c.col} fontSize="13" fontWeight="800">{c.dir}</text>

          <text x={c.x + 12} y="192" fill={c.col} fontSize="10.2" fontWeight="700">{c.arrow}</text>
          <text x={c.x + 12} y="210" fill={p.muted} fontSize="9.8">{c.note}</text>
        </g>
      ))}
    </svg>
  );
};

export const VantHoffDissociationAssociationDiagram: React.FC = () => {
  const p = useCh10DiagramPalette();
  return (
    <svg viewBox="0 0 640 245" className="w-full h-auto block" role="img" aria-label="Van t Hoff factor particle count split comparing electrolyte dissociation vs H-bonded dimer association">
      <rect width="640" height="245" rx="14" fill={p.bg} />
      <text x="20" y="28" fill={p.text} fontSize="14" fontWeight="700">Origin of Abnormal Molar Masses: Particle Count Multiplier i = M_norm / M_obs</text>

      {/* Left: Dissociation */}
      <rect x="20" y="44" width="292" height="186" rx="10" fill={p.emeraldBg} stroke={p.emerald} />
      <text x="34" y="65" fill={p.emerald} fontSize="12" fontWeight="700">Electrolyte Dissociation (e.g. NaCl, K₂SO₄)</text>
      <rect x="34" y="78" width="264" height="44" rx="7" fill={p.card} />
      <text x="44" y="96" fill={p.text} fontSize="11" fontWeight="700">1 Formula Unit → ν Ions:   i = 1 + α(ν − 1)</text>
      <text x="44" y="112" fill={p.emerald} fontSize="10.5">e.g. NaCl(aq): 1 → 2 ions (i_ideal = 2, actual ~1.9)</text>

      <text x="34" y="144" fill={p.text} fontSize="11">• i &gt; 1  ⟹  ΔT_f, ΔT_b, Π, RLVP INCREASE</text>
      <text x="34" y="164" fill={p.text} fontSize="11">• Apparent Molar Mass: M_obs = M_norm / i &lt; M_norm</text>
      <text x="34" y="184" fill={p.muted} fontSize="10.2">e.g. NaCl looks like M_obs ≈ 58.5 / 2 ≈ 29.25 g/mol</text>
      <text x="34" y="206" fill={p.emerald} fontSize="10.5" fontWeight="700">Formula: α = (i − 1) / (ν − 1)</text>

      {/* Right: Association */}
      <rect x="328" y="44" width="292" height="186" rx="10" fill={p.amberBg} stroke={p.amber} />
      <text x="342" y="65" fill={p.amber} fontSize="12" fontWeight="700">H-Bonded Association (e.g. CH₃COOH in Benzene)</text>
      <rect x="342" y="78" width="264" height="44" rx="7" fill={p.card} />
      <text x="352" y="96" fill={p.text} fontSize="11" fontWeight="700">n Molecules → 1 Cluster:  i = 1 − α(1 − 1/n)</text>
      <text x="352" y="112" fill={p.amber} fontSize="10.5">Dimer (n=2): 2 → 1 particle (i = 1 − α/2 → 0.5)</text>

      <text x="342" y="144" fill={p.text} fontSize="11">• i &lt; 1  ⟹  ΔT_f, ΔT_b, Π, RLVP DECREASE</text>
      <text x="342" y="164" fill={p.text} fontSize="11">• Apparent Molar Mass: M_obs = M_norm / i &gt; M_norm</text>
      <text x="342" y="184" fill={p.muted} fontSize="10.2">e.g. Acetic acid (60) looks like ~120 g/mol in C₆H₆</text>
      <text x="342" y="206" fill={p.amber} fontSize="10.5" fontWeight="700">Formula: α = n(1 − i) / (n − 1)</text>
    </svg>
  );
};

export function renderChapter10Diagram(key: string): React.ReactNode {
  switch (key) {
    case 'solutions-9types-thermo-map':
      return <Solutions9TypesThermoMapDiagram />;
    case 'concentration-conversion-wheel':
      return <ConcentrationConversionWheelDiagram />;
    case 'henrys-law-solubility-map':
      return <HenrysLawSolubilityMapDiagram />;
    case 'raoult-ideal-vle-curves':
      return <RaoultIdealVleCurvesDiagram />;
    case 'vapour-enrichment-bubble-dew':
      return <VapourEnrichmentBubbleDewDiagram />;
    case 'ideal-pos-neg-azeotrope-curves':
      return <IdealPosNegAzeotropeCurvesDiagram />;
    case 'colligative-phase-shift-map':
      return <ColligativePhaseShiftMapDiagram />;
    case 'osmosis-reverse-osmosis-cell':
      return <OsmosisReverseOsmosisCellDiagram />;
    case 'vant-hoff-dissociation-association':
      return <VantHoffDissociationAssociationDiagram />;
    default:
      return null;
  }
}
