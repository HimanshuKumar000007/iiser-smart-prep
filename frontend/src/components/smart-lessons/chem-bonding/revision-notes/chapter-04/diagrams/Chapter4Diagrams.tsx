import React from 'react';
import { useSafeIsLight } from '../../../../shared/chem-revision/ChemMathView';

function useDiagramPalette() {
  const isLight = useSafeIsLight();
  return {
    isLight,
    bg: isLight ? '#f8fafc' : '#050814',
    card: isLight ? '#ffffff' : '#0a1026',
    border: isLight ? '#cbd5e1' : 'rgba(255,255,255,0.16)',
    axis: isLight ? '#334155' : '#94a3b8',
    text: isLight ? '#0f172a' : '#f1f5f9',
    muted: isLight ? '#475569' : '#94a3b8',
    amber: isLight ? '#d97706' : '#fbbf24',
    cyan: isLight ? '#0284c7' : '#22d3ee',
    emerald: isLight ? '#059669' : '#34d399',
    rose: isLight ? '#e11d48' : '#fb7185',
    violet: isLight ? '#7c3aed' : '#a78bfa',
  };
}

// 1. Resonance Contributors & Delocalized Hybrid of Carbonate Ion CO3^2-
export const LewisResonanceCarbonateSVG: React.FC = () => {
  const p = useDiagramPalette();
  const centers = [105, 290, 475];
  return (
    <svg viewBox="0 0 640 230" className="w-full h-auto block" role="img" aria-label="Resonance contributors and delocalized hybrid for carbonate ion">
      <rect x="0" y="0" width="640" height="230" rx="12" fill={p.bg} />
      <text x="320" y="22" textAnchor="middle" fontSize="12" fontWeight="bold" fill={p.text}>
        Carbonate (CO₃²⁻): 3 Equivalent Resonance Contributors ↔ Identical C–O Bonds (BO = 4/3 = 1.33)
      </text>
      {centers.map((cx, i) => (
        <g key={cx}>
          <rect x={cx - 75} y="36" width="150" height="132" rx="10" fill={p.card} stroke={p.border} />
          <line x1={cx} y1="102" x2={cx} y2="62" stroke={i === 0 ? p.amber : p.cyan} strokeWidth={i === 0 ? 3.5 : 2} />
          {i === 0 && <line x1={cx + 5} y1="102" x2={cx + 5} y2="62" stroke={p.amber} strokeWidth="2.5" />}
          <line x1={cx} y1="102" x2={cx - 38} y2="136" stroke={i === 1 ? p.amber : p.cyan} strokeWidth={i === 1 ? 3.5 : 2} />
          {i === 1 && <line x1={cx - 5} y1="107" x2={cx - 43} y2="141" stroke={p.amber} strokeWidth="2.5" />}
          <line x1={cx} y1="102" x2={cx + 38} y2="136" stroke={i === 2 ? p.amber : p.cyan} strokeWidth={i === 2 ? 3.5 : 2} />
          {i === 2 && <line x1={cx + 5} y1="97" x2={cx + 43} y2="131" stroke={p.amber} strokeWidth="2.5" />}

          <circle cx={cx} cy="102" r="12" fill={p.bg} stroke={p.text} />
          <text x={cx} y="106" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill={p.text}>C</text>

          <circle cx={cx} cy="56" r="10" fill={p.bg} stroke={p.rose} />
          <text x={cx} y="60" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill={p.rose}>O{i === 0 ? '' : '⁻'}</text>

          <circle cx={cx - 42} cy="140" r="10" fill={p.bg} stroke={p.rose} />
          <text x={cx - 42} y="144" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill={p.rose}>O{i === 1 ? '' : '⁻'}</text>

          <circle cx={cx + 42} cy="140" r="10" fill={p.bg} stroke={p.rose} />
          <text x={cx + 42} y="144" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill={p.rose}>O{i === 2 ? '' : '⁻'}</text>

          <text x={cx} y="162" textAnchor="middle" fontSize="9.5" fill={p.muted}>Contributor {i + 1}</text>
        </g>
      ))}
      <text x="197" y="108" textAnchor="middle" fontSize="16" fontWeight="bold" fill={p.amber}>↔</text>
      <text x="382" y="108" textAnchor="middle" fontSize="16" fontWeight="bold" fill={p.amber}>↔</text>

      <rect x="30" y="178" width="580" height="40" rx="8" fill={p.card} stroke={p.emerald} />
      <text x="320" y="196" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill={p.emerald}>
        True Resonance Hybrid: Equal C–O length (128 pm) · Fractional −2/3 charge per O · Bond Order = 4/3 = 1.33
      </text>
      <text x="320" y="211" textAnchor="middle" fontSize="9.5" fill={p.muted}>
        Resonance lowers potential energy below every single contributor (Resonance Energy &gt; 0)
      </text>
    </svg>
  );
};

// 2. Born-Haber Thermochemical Loop for NaCl + Fajans Polarization
export const BornHaberCycleNaClSVG: React.FC = () => {
  const p = useDiagramPalette();
  return (
    <svg viewBox="0 0 640 245" className="w-full h-auto block" role="img" aria-label="Born-Haber energy cycle for NaCl and Fajans rule distortion">
      <rect x="0" y="0" width="640" height="245" rx="12" fill={p.bg} />
      {/* Left: Born-Haber NaCl */}
      <rect x="14" y="14" width="356" height="216" rx="10" fill={p.card} stroke={p.border} />
      <text x="192" y="34" textAnchor="middle" fontSize="11.5" fontWeight="bold" fill={p.cyan}>Born–Haber Enthalpy Cycle: NaCl(s)</text>

      {/* Energy levels */}
      <line x1="36" y1="154" x2="146" y2="154" stroke={p.text} strokeWidth="2.5" />
      <text x="91" y="148" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill={p.text}>Na(s) + ½Cl₂(g)</text>

      <line x1="210" y1="205" x2="345" y2="205" stroke={p.emerald} strokeWidth="3" />
      <text x="278" y="221" textAnchor="middle" fontSize="10" fontWeight="bold" fill={p.emerald}>NaCl(s) [Δ_fH = −411 kJ]</text>

      <line x1="36" y1="95" x2="150" y2="95" stroke={p.amber} strokeWidth="2" />
      <text x="93" y="88" textAnchor="middle" fontSize="9.5" fill={p.amber}>Na(g) + Cl(g)</text>

      <line x1="205" y1="54" x2="345" y2="54" stroke={p.rose} strokeWidth="2.5" />
      <text x="275" y="47" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill={p.rose}>Na⁺(g) + Cl⁻(g)</text>

      {/* Arrows */}
      <line x1="72" y1="152" x2="72" y2="99" stroke={p.amber} strokeWidth="2" />
      <text x="128" y="128" fontSize="8.8" fill={p.amber}>+S+½D = +229</text>

      <line x1="128" y1="93" x2="210" y2="56" stroke={p.rose} strokeWidth="2" />
      <text x="132" y="68" fontSize="8.8" fill={p.rose}>IE+ΔegH = +147</text>

      <line x1="292" y1="56" x2="292" y2="202" stroke={p.emerald} strokeWidth="2.5" />
      <text x="298" y="132" fontSize="9.5" fontWeight="bold" fill={p.emerald}>U = −787</text>

      <line x1="120" y1="158" x2="210" y2="202" stroke={p.cyan} strokeWidth="2" strokeDasharray="4 2" />
      <text x="120" y="192" fontSize="8.8" fill={p.cyan}>Δ_fH° = −411 kJ/mol</text>

      {/* Right: Fajans Rule Distortion */}
      <rect x="384" y="14" width="242" height="216" rx="10" fill={p.card} stroke={p.border} />
      <text x="505" y="34" textAnchor="middle" fontSize="11.5" fontWeight="bold" fill={p.amber}>Fajans Polarization (Covalent % ↑)</text>
      <circle cx="436" cy="108" r="14" fill={p.rose} fillOpacity="0.25" stroke={p.rose} strokeWidth="2" />
      <text x="436" y="112" textAnchor="middle" fontSize="10" fontWeight="bold" fill={p.rose}>M⁺</text>

      {/* Egg-shaped distorted anion */}
      <path d="M 480 108 C 480 82 548 70 572 108 C 548 146 480 134 480 108 Z" fill={p.cyan} fillOpacity="0.22" stroke={p.cyan} strokeWidth="2" />
      <text x="530" y="112" textAnchor="middle" fontSize="10" fontWeight="bold" fill={p.cyan}>Distorted X⁻</text>

      <text x="505" y="164" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill={p.text}>Favours Covalent Character:</text>
      <text x="505" y="182" textAnchor="middle" fontSize="9.2" fill={p.rose}>• Small, high-charge cation (Li⁺, Be²⁺)</text>
      <text x="505" y="198" textAnchor="middle" fontSize="9.2" fill={p.cyan}>• Large, high-charge anion (I⁻, S²⁻)</text>
      <text x="505" y="214" textAnchor="middle" fontSize="9.2" fill={p.amber}>• Pseudo-noble d¹⁰ core (Ag⁺, Cu⁺)</text>
    </svg>
  );
};

// 3. Morse Potential Energy Curve + NH3 vs NF3 Dipole Resultant Vectors
export const MorseAndDipoleVectorsSVG: React.FC = () => {
  const p = useDiagramPalette();
  return (
    <svg viewBox="0 0 640 235" className="w-full h-auto block" role="img" aria-label="Potential energy equilibrium curve and opposing vs reinforcing dipole vectors in NF3 and NH3">
      <rect x="0" y="0" width="640" height="235" rx="12" fill={p.bg} />
      {/* Left: Potential Curve */}
      <rect x="14" y="14" width="292" height="207" rx="10" fill={p.card} stroke={p.border} />
      <text x="160" y="34" textAnchor="middle" fontSize="11.5" fontWeight="bold" fill={p.cyan}>Bond Potential Well (r₀ &amp; D_e)</text>
      <line x1="48" y1="88" x2="290" y2="88" stroke={p.axis} strokeDasharray="3 3" />
      <line x1="48" y1="44" x2="48" y2="202" stroke={p.axis} strokeWidth="1.5" />
      <path d="M 70 46 Q 92 184 128 184 Q 178 184 218 96 Q 248 90 284 89" fill="none" stroke={p.amber} strokeWidth="2.8" />
      <circle cx="122" cy="184" r="4.5" fill={p.emerald} />
      <line x1="122" y1="88" x2="122" y2="184" stroke={p.emerald} strokeDasharray="3 2" />
      <text x="130" y="140" fontSize="9.5" fontWeight="bold" fill={p.emerald}>Bond Energy</text>
      <text x="122" y="200" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill={p.cyan}>r₀ (Eq. Bond Length)</text>
      <text x="248" y="80" fontSize="9" fill={p.muted}>E = 0 (Separated)</text>

      {/* Right: NH3 vs NF3 */}
      <rect x="320" y="14" width="306" height="207" rx="10" fill={p.card} stroke={p.border} />
      <text x="473" y="34" textAnchor="middle" fontSize="11.5" fontWeight="bold" fill={p.amber}>Dipole Symmetry: NH₃ (1.47 D) ≫ NF₃ (0.23 D)</text>

      {/* NH3 */}
      <text x="400" y="56" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill={p.emerald}>NH₃ (Additive ↑↑)</text>
      <circle cx="400" cy="108" r="12" fill={p.cyan} fillOpacity="0.25" stroke={p.cyan} />
      <text x="400" y="112" textAnchor="middle" fontSize="10" fontWeight="bold" fill={p.cyan}>N</text>
      <line x1="400" y1="88" x2="400" y2="66" stroke={p.amber} strokeWidth="2.5" />
      <text x="415" y="76" fontSize="8.8" fill={p.amber}>lp ↑</text>
      <line x1="376" y1="142" x2="394" y2="118" stroke={p.emerald} strokeWidth="2.2" />
      <line x1="424" y1="142" x2="406" y2="118" stroke={p.emerald} strokeWidth="2.2" />
      <text x="400" y="160" textAnchor="middle" fontSize="9" fill={p.emerald}>H dipoles ↑ add to lp!</text>

      {/* NF3 */}
      <text x="546" y="56" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill={p.rose}>NF₃ (Opposing ↑↓)</text>
      <circle cx="546" cy="108" r="12" fill={p.cyan} fillOpacity="0.25" stroke={p.cyan} />
      <text x="546" y="112" textAnchor="middle" fontSize="10" fontWeight="bold" fill={p.cyan}>N</text>
      <line x1="546" y1="88" x2="546" y2="66" stroke={p.amber} strokeWidth="2.5" />
      <text x="562" y="76" fontSize="8.8" fill={p.amber}>lp ↑</text>
      <line x1="540" y1="118" x2="520" y2="144" stroke={p.rose} strokeWidth="2.2" />
      <line x1="552" y1="118" x2="572" y2="144" stroke={p.rose} strokeWidth="2.2" />
      <text x="546" y="160" textAnchor="middle" fontSize="9" fill={p.rose}>F dipoles ↓ oppose lp!</text>

      <text x="473" y="196" textAnchor="middle" fontSize="9.5" fill={p.muted}>Symmetric CO₂, BF₃, CH₄, CCl₄, SF₆, XeF₄ → Exact Vector Cancellation (μ = 0)</text>
    </svg>
  );
};

// 4. VSEPR Repulsion Hierarchy & Equatorial Lone Pairs in TBP (SN = 5)
export const VseprRepulsionAndTbpSVG: React.FC = () => {
  const p = useDiagramPalette();
  return (
    <svg viewBox="0 0 640 230" className="w-full h-auto block" role="img" aria-label="VSEPR electron domain repulsion hierarchy and equatorial lone pair preference in trigonal bipyramidal geometry">
      <rect x="0" y="0" width="640" height="230" rx="12" fill={p.bg} />
      {/* Left: Lone Pair vs Bond Pair Space */}
      <rect x="14" y="14" width="278" height="202" rx="10" fill={p.card} stroke={p.border} />
      <text x="153" y="34" textAnchor="middle" fontSize="11.5" fontWeight="bold" fill={p.amber}>VSEPR: lp–lp &gt; lp–bp &gt; bp–bp</text>
      <ellipse cx="92" cy="100" rx="34" ry="20" fill={p.amber} fillOpacity="0.22" stroke={p.amber} strokeWidth="2" />
      <text x="92" y="104" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill={p.amber}>Fat Lone Pair</text>
      <ellipse cx="212" cy="100" rx="36" ry="11" fill={p.cyan} fillOpacity="0.22" stroke={p.cyan} strokeWidth="2" />
      <text x="212" y="104" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill={p.cyan}>Slim Bond Pair</text>
      <text x="153" y="148" textAnchor="middle" fontSize="10" fill={p.text}>CH₄ (0 lp): 109.5° → NH₃ (1 lp): 107°</text>
      <text x="153" y="166" textAnchor="middle" fontSize="10" fill={p.text}>→ H₂O (2 lp): 104.5°</text>
      <text x="153" y="192" textAnchor="middle" fontSize="9.5" fill={p.muted}>Lone pairs feel only 1 nucleus → wider angular volume</text>

      {/* Right: TBP Equatorial vs Axial */}
      <rect x="306" y="14" width="320" height="202" rx="10" fill={p.card} stroke={p.border} />
      <text x="466" y="34" textAnchor="middle" fontSize="11.5" fontWeight="bold" fill={p.cyan}>TBP (SN=5): Why Lone Pairs Take EQUATORIAL</text>

      {/* Axial F */}
      <line x1="410" y1="115" x2="410" y2="54" stroke={p.rose} strokeWidth="2.5" />
      <line x1="410" y1="115" x2="410" y2="176" stroke={p.rose} strokeWidth="2.5" />
      <line x1="410" y1="115" x2="466" y2="115" stroke={p.emerald} strokeWidth="2.5" />
      <line x1="410" y1="115" x2="365" y2="92" stroke={p.emerald} strokeWidth="2.2" />
      <line x1="410" y1="115" x2="365" y2="138" stroke={p.emerald} strokeWidth="2.2" />
      <circle cx="410" cy="115" r="10" fill={p.amber} />
      <text x="410" y="48" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill={p.rose}>Axial (3 × 90°!)</text>
      <text x="410" y="191" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill={p.rose}>Longer &amp; Weaker</text>

      <rect x="478" y="64" width="136" height="122" rx="8" fill={p.bg} stroke={p.border} />
      <text x="546" y="84" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill={p.emerald}>Equatorial (Only 2 × 90°)</text>
      <text x="546" y="106" textAnchor="middle" fontSize="9.2" fill={p.text}>• SF₄ (1 lp): Seesaw</text>
      <text x="546" y="124" textAnchor="middle" fontSize="9.2" fill={p.text}>• ClF₃ (2 lp): T-Shape</text>
      <text x="546" y="142" textAnchor="middle" fontSize="9.2" fill={p.text}>• XeF₂/I₃⁻ (3 lp): Linear</text>
      <text x="546" y="168" textAnchor="middle" fontSize="9" fill={p.amber}>Angle &lt;90° in T-shape!</text>
    </svg>
  );
};

// 5. VBT Hydrogen Potential Curve & Phase Overlap Rules
export const VbtH2AndPhaseOverlapSVG: React.FC = () => {
  const p = useDiagramPalette();
  return (
    <svg viewBox="0 0 640 220" className="w-full h-auto block" role="img" aria-label="Valence bond phase rules showing positive constructive, negative destructive, and zero orthogonal orbital overlap">
      <rect x="0" y="0" width="640" height="220" rx="12" fill={p.bg} />
      <text x="320" y="22" textAnchor="middle" fontSize="12" fontWeight="bold" fill={p.text}>
        Valence Bond Phase Rules: σ (Head-On) &amp; π (Sideways) Symmetry
      </text>

      {/* Positive overlap p-p sigma */}
      <rect x="16" y="36" width="194" height="168" rx="10" fill={p.card} stroke={p.emerald} />
      <text x="113" y="55" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill={p.emerald}>In-Phase Overlap (σ Bond)</text>
      <ellipse cx="82" cy="112" rx="22" ry="12" fill={p.cyan} fillOpacity="0.3" stroke={p.cyan} />
      <ellipse cx="144" cy="112" rx="22" ry="12" fill={p.cyan} fillOpacity="0.3" stroke={p.cyan} />
      <text x="88" y="116" textAnchor="middle" fontSize="10" fontWeight="bold" fill={p.cyan}>+</text>
      <text x="138" y="116" textAnchor="middle" fontSize="10" fontWeight="bold" fill={p.cyan}>+</text>
      <text x="113" y="162" textAnchor="middle" fontSize="9.5" fill={p.text}>Matching sign lobes reinforce</text>
      <text x="113" y="178" textAnchor="middle" fontSize="9" fill={p.emerald}>Strong axial density along axis</text>

      {/* Zero orthogonal overlap */}
      <rect x="223" y="36" width="194" height="168" rx="10" fill={p.card} stroke={p.rose} />
      <text x="320" y="55" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill={p.rose}>Zero Net Overlap (Orthogonal)</text>
      <circle cx="290" cy="112" r="18" fill={p.cyan} fillOpacity="0.25" stroke={p.cyan} />
      <text x="290" y="116" textAnchor="middle" fontSize="10" fontWeight="bold" fill={p.cyan}>s (+)</text>
      <ellipse cx="332" cy="92" rx="11" ry="18" fill={p.cyan} fillOpacity="0.25" stroke={p.cyan} />
      <ellipse cx="332" cy="132" rx="11" ry="18" fill={p.rose} fillOpacity="0.25" stroke={p.rose} />
      <text x="332" y="96" textAnchor="middle" fontSize="9.5" fill={p.cyan}>+</text>
      <text x="332" y="136" textAnchor="middle" fontSize="9.5" fill={p.rose}>−</text>
      <text x="320" y="168" textAnchor="middle" fontSize="9.2" fill={p.text}>s + pₓ (y-axis): + cancels −!</text>
      <text x="320" y="184" textAnchor="middle" fontSize="9" fill={p.rose}>No bond formed (S = 0)</text>

      {/* Sideways pi */}
      <rect x="430" y="36" width="194" height="168" rx="10" fill={p.card} stroke={p.amber} />
      <text x="527" y="55" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill={p.amber}>Lateral π Overlap (Nodal Plane)</text>
      <ellipse cx="500" cy="92" rx="12" ry="18" fill={p.cyan} fillOpacity="0.28" stroke={p.cyan} />
      <ellipse cx="554" cy="92" rx="12" ry="18" fill={p.cyan} fillOpacity="0.28" stroke={p.cyan} />
      <ellipse cx="500" cy="132" rx="12" ry="18" fill={p.rose} fillOpacity="0.28" stroke={p.rose} />
      <ellipse cx="554" cy="132" rx="12" ry="18" fill={p.rose} fillOpacity="0.28" stroke={p.rose} />
      <line x1="472" y1="112" x2="582" y2="112" stroke={p.axis} strokeDasharray="3 2" />
      <text x="527" y="168" textAnchor="middle" fontSize="9.2" fill={p.text}>Zero density on internuclear axis</text>
      <text x="527" y="184" textAnchor="middle" fontSize="9" fill={p.amber}>Restricts rotation; weaker than σ</text>
    </svg>
  );
};

// 6. Hybrid Orbitals sp, sp2, sp3 + Organic C2H4 / C2H2
export const HybridOrbitalsSpSp2Sp3SVG: React.FC = () => {
  const p = useDiagramPalette();
  return (
    <svg viewBox="0 0 640 215" className="w-full h-auto block" role="img" aria-label="Percentage s-character and geometry progression from sp to sp2 to sp3">
      <rect x="0" y="0" width="640" height="215" rx="12" fill={p.bg} />
      {[
        { title: 'sp (50% s)', ang: '180° Linear', len: 'C≡C: 120 pm', x: 110, col: p.amber, note: '2 unhybridized p (two π)' },
        { title: 'sp² (33.3% s)', ang: '120° Trigonal Planar', len: 'C=C: 134 pm', x: 320, col: p.cyan, note: '1 unhybridized p (one π)' },
        { title: 'sp³ (25% s)', ang: '109.5° Tetrahedral', len: 'C–C: 154 pm', x: 530, col: p.emerald, note: '0 π bonds; free σ rotation' },
      ].map((h) => (
        <g key={h.title}>
          <rect x={h.x - 94} y="16" width="188" height="184" rx="10" fill={p.card} stroke={h.col} strokeWidth="1.8" />
          <text x={h.x} y="38" textAnchor="middle" fontSize="12.5" fontWeight="bold" fill={h.col}>{h.title}</text>
          <text x={h.x} y="60" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill={p.text}>{h.ang}</text>
          <rect x={h.x - 62} y="78" width="124" height="26" rx="6" fill={h.col} fillOpacity="0.16" />
          <text x={h.x} y="95" textAnchor="middle" fontSize="10" fontWeight="bold" fill={h.col}>{h.len}</text>
          <text x={h.x} y="130" textAnchor="middle" fontSize="9.5" fill={p.text}>{h.note}</text>
          <text x={h.x} y="156" textAnchor="middle" fontSize="9" fill={p.muted}>Hybridization EN: sp &gt; sp² &gt; sp³</text>
        </g>
      ))}
      <text x="320" y="186" textAnchor="middle" fontSize="9.5" fill={p.rose}>
        Remember: % s-character ↑ ⇒ Shorter Bond, Stronger Bond, Higher EN (Terminal Alkyne C–H acidic!)
      </text>
    </svg>
  );
};

// 7. Bent's Rule & Solid State Self-Ionization (PCl5 -> PCl4+ PCl6-)
export const BentsRuleAndSelfIonizationSVG: React.FC = () => {
  const p = useDiagramPalette();
  return (
    <svg viewBox="0 0 640 220" className="w-full h-auto block" role="img" aria-label="Bents rule s and p partitioning in PCl3F2 and solid PCl5 ionic lattice transformation">
      <rect x="0" y="0" width="640" height="220" rx="12" fill={p.bg} />
      <rect x="16" y="16" width="296" height="188" rx="10" fill={p.card} stroke={p.cyan} />
      <text x="164" y="36" textAnchor="middle" fontSize="11.5" fontWeight="bold" fill={p.cyan}>Bent’s Rule (TBP Orbital Partitioning)</text>
      <text x="164" y="58" textAnchor="middle" fontSize="10" fontWeight="bold" fill={p.text}>Electronegative atoms prefer MORE p-character → AXIAL</text>
      <text x="164" y="76" textAnchor="middle" fontSize="10" fontWeight="bold" fill={p.amber}>Lone pairs / electropositive prefer MORE s → EQUATORIAL</text>
      <rect x="34" y="94" width="260" height="94" rx="8" fill={p.bg} stroke={p.border} />
      <text x="164" y="114" textAnchor="middle" fontSize="10" fontWeight="bold" fill={p.emerald}>Example: PCl₃F₂ (d_z² + p_z Axial!)</text>
      <text x="164" y="134" textAnchor="middle" fontSize="9.5" fill={p.text}>• Both F atoms take AXIAL sites (μ_net = 0!)</text>
      <text x="164" y="152" textAnchor="middle" fontSize="9.5" fill={p.text}>• Three Cl atoms sit EQUATORIAL (sp² plane)</text>
      <text x="164" y="170" textAnchor="middle" fontSize="9.5" fill={p.rose}>• PCl₅: d_ax (219 pm) &gt; d_eq (204 pm)</text>

      <rect x="328" y="16" width="296" height="188" rx="10" fill={p.card} stroke={p.amber} />
      <text x="476" y="36" textAnchor="middle" fontSize="11.5" fontWeight="bold" fill={p.amber}>Solid-State Self-Ionization Hybrid Shifts</text>
      <text x="476" y="66" textAnchor="middle" fontSize="11" fontWeight="bold" fill={p.text}>2 PCl₅(g) [sp³d] → [PCl₄]⁺ [PCl₆]⁻(s)</text>
      <rect x="346" y="84" width="124" height="58" rx="8" fill={p.bg} stroke={p.emerald} />
      <text x="408" y="106" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill={p.emerald}>[PCl₄]⁺</text>
      <text x="408" y="124" textAnchor="middle" fontSize="9.5" fill={p.text}>sp³ · Tetrahedral</text>
      <rect x="482" y="84" width="124" height="58" rx="8" fill={p.bg} stroke={p.rose} />
      <text x="544" y="106" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill={p.rose}>[PCl₆]⁻</text>
      <text x="544" y="124" textAnchor="middle" fontSize="9.5" fill={p.text}>sp³d² · Octahedral</text>
      <text x="476" y="166" textAnchor="middle" fontSize="9.5" fill={p.cyan}>Also solid N₂O₅: [NO₂]⁺ (sp) [NO₃]⁻ (sp²)</text>
      <text x="476" y="184" textAnchor="middle" fontSize="9.5" fill={p.muted}>Solid PBr₅ forms [PBr₄]⁺ Br⁻ (no [PBr₆]⁻!)</text>
    </svg>
  );
};

// 8. MO Energy Ordering Crossover: Z <= 7 (N2) vs Z >= 8 (O2)
export const MoEnergyCrossoverSVG: React.FC = () => {
  const p = useDiagramPalette();
  return (
    <svg viewBox="0 0 640 260" className="w-full h-auto block" role="img" aria-label="Molecular orbital energy crossover between s-p mixed B2-C2-N2 and unmixed O2-F2">
      <rect x="0" y="0" width="640" height="260" rx="12" fill={p.bg} />
      <text x="320" y="20" textAnchor="middle" fontSize="12" fontWeight="bold" fill={p.text}>
        2p Molecular Orbital Ordering Crossover: Z ≤ 7 (s–p Mixing) vs Z ≥ 8
      </text>

      {/* Left: N2 ordering (total e- <= 14) */}
      <rect x="16" y="34" width="296" height="212" rx="10" fill={p.card} stroke={p.cyan} />
      <text x="164" y="54" textAnchor="middle" fontSize="11" fontWeight="bold" fill={p.cyan}>B₂, C₂, N₂ (Z ≤ 7): π₂p &lt; σ₂pz</text>
      <line x1="120" y1="74" x2="208" y2="74" stroke={p.rose} strokeWidth="2.5" />
      <text x="218" y="78" fontSize="10" fill={p.rose}>σ*2pz</text>
      <line x1="100" y1="106" x2="152" y2="106" stroke={p.rose} strokeWidth="2.5" />
      <line x1="176" y1="106" x2="228" y2="106" stroke={p.rose} strokeWidth="2.5" />
      <text x="236" y="110" fontSize="10" fill={p.rose}>π*2px, π*2py</text>

      <line x1="120" y1="142" x2="208" y2="142" stroke={p.emerald} strokeWidth="3" />
      <text x="218" y="146" fontSize="10" fontWeight="bold" fill={p.emerald}>σ2pz (Pushed UP!)</text>

      <line x1="100" y1="176" x2="152" y2="176" stroke={p.amber} strokeWidth="3" />
      <line x1="176" y1="176" x2="228" y2="176" stroke={p.amber} strokeWidth="3" />
      <text x="236" y="180" fontSize="10" fontWeight="bold" fill={p.amber}>π2px, π2py (LOWER)</text>

      <text x="164" y="210" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill={p.amber}>B₂ → π¹ π¹ (Paramagnetic!)</text>
      <text x="164" y="228" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill={p.emerald}>C₂ → π² π² (Pure double π, Diamag!)</text>

      {/* Right: O2 ordering (Z >= 8) */}
      <rect x="328" y="34" width="296" height="212" rx="10" fill={p.card} stroke={p.amber} />
      <text x="476" y="54" textAnchor="middle" fontSize="11" fontWeight="bold" fill={p.amber}>O₂, F₂, Ne₂ (Z ≥ 8): σ₂pz &lt; π₂p</text>
      <line x1="432" y1="74" x2="520" y2="74" stroke={p.rose} strokeWidth="2.5" />
      <text x="530" y="78" fontSize="10" fill={p.rose}>σ*2pz</text>
      <line x1="412" y1="106" x2="464" y2="106" stroke={p.rose} strokeWidth="2.5" />
      <line x1="488" y1="106" x2="540" y2="106" stroke={p.rose} strokeWidth="2.5" />
      <text x="546" y="110" fontSize="10" fill={p.rose}>π* (2 unpaired in O₂!)</text>

      <line x1="412" y1="142" x2="464" y2="142" stroke={p.emerald} strokeWidth="3" />
      <line x1="488" y1="142" x2="540" y2="142" stroke={p.emerald} strokeWidth="3" />
      <text x="546" y="146" fontSize="10" fontWeight="bold" fill={p.emerald}>π2px, π2py</text>

      <line x1="432" y1="176" x2="520" y2="176" stroke={p.cyan} strokeWidth="3" />
      <text x="530" y="180" fontSize="10" fontWeight="bold" fill={p.cyan}>σ2pz (LOWEST 2p)</text>

      <text x="476" y="210" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill={p.rose}>O₂ → π*¹ π*¹ (BO=2, Paramagnetic!)</text>
      <text x="476" y="228" textAnchor="middle" fontSize="9.5" fill={p.text}>Removing π* → O₂⁺ (BO=2.5, shorter!)</text>
    </svg>
  );
};

// 9. Diatomic 10-18 Electron Bond Order Volcano Ladder
export const HomonuclearBoLadderSVG: React.FC = () => {
  const p = useDiagramPalette();
  const data = [
    { e: 10, sp: 'B₂', bo: 1.0 },
    { e: 11, sp: 'B₂⁻', bo: 1.5 },
    { e: 12, sp: 'C₂', bo: 2.0 },
    { e: 13, sp: 'N₂⁺', bo: 2.5 },
    { e: 14, sp: 'N₂ / CO', bo: 3.0 },
    { e: 15, sp: 'O₂⁺/NO', bo: 2.5 },
    { e: 16, sp: 'O₂', bo: 2.0 },
    { e: 17, sp: 'O₂⁻', bo: 1.5 },
    { e: 18, sp: 'F₂ / O₂²⁻', bo: 1.0 },
    { e: 20, sp: 'Ne₂', bo: 0.0 },
  ];
  return (
    <svg viewBox="0 0 640 215" className="w-full h-auto block" role="img" aria-label="Bond order volcano curve peaking at 14 total electrons">
      <rect x="0" y="0" width="640" height="215" rx="12" fill={p.bg} />
      <text x="320" y="22" textAnchor="middle" fontSize="12" fontWeight="bold" fill={p.text}>
        14-Electron Peak Shortcut: Total Electrons vs MOT Bond Order
      </text>
      {data.map((d, i) => {
        const x = 44 + i * 58;
        const h = (d.bo / 3.0) * 110;
        const col = d.bo === 3 ? p.emerald : d.bo === 0 ? p.rose : p.cyan;
        return (
          <g key={d.sp}>
            <rect x={x} y={160 - h} width="34" height={Math.max(4, h)} rx="4" fill={col} fillOpacity="0.82" />
            <text x={x + 17} y={152 - h} textAnchor="middle" fontSize="10" fontWeight="bold" fill={col}>{d.bo}</text>
            <text x={x + 17} y="176" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill={p.text}>{d.sp}</text>
            <text x={x + 17} y="191" textAnchor="middle" fontSize="8.8" fill={p.muted}>{d.e}e⁻</text>
          </g>
        );
      })}
      <text x="320" y="208" textAnchor="middle" fontSize="9.5" fill={p.amber}>
        Bond Stability / Bond Energy ∝ BO · Bond Length ∝ 1/BO (N₂⁺ 2.5 &lt; N₂ 3.0; O₂⁺ 2.5 &gt; O₂ 2.0 &gt; O₂⁻ 1.5 &gt; O₂²⁻ 1.0!)
      </text>
    </svg>
  );
};

// 10. Hydrogen Bond Tetrahedral Ice Lattice vs Intramolecular o-Nitrophenol
export const HydrogenBondNetworksSVG: React.FC = () => {
  const p = useDiagramPalette();
  return (
    <svg viewBox="0 0 640 220" className="w-full h-auto block" role="img" aria-label="Hydrogen bonding water cage architecture versus intramolecular chelation in ortho-nitrophenol">
      <rect x="0" y="0" width="640" height="220" rx="12" fill={p.bg} />
      <rect x="16" y="16" width="296" height="188" rx="10" fill={p.card} stroke={p.cyan} />
      <text x="164" y="36" textAnchor="middle" fontSize="11.5" fontWeight="bold" fill={p.cyan}>Ice &amp; Liquid Water (4 H-Bonds per H₂O)</text>
      <circle cx="164" cy="112" r="14" fill={p.rose} fillOpacity="0.25" stroke={p.rose} strokeWidth="2" />
      <text x="164" y="116" textAnchor="middle" fontSize="11" fontWeight="bold" fill={p.rose}>O</text>
      {/* 2 covalent H */}
      <line x1="152" y1="102" x2="112" y2="76" stroke={p.text} strokeWidth="2.5" />
      <line x1="176" y1="102" x2="216" y2="76" stroke={p.text} strokeWidth="2.5" />
      <circle cx="106" cy="72" r="9" fill={p.cyan} />
      <circle cx="222" cy="72" r="9" fill={p.cyan} />
      <text x="106" y="75" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#000">H</text>
      <text x="222" y="75" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#000">H</text>
      {/* 2 H-bonds */}
      <line x1="154" y1="124" x2="114" y2="156" stroke={p.amber} strokeWidth="2.5" strokeDasharray="4 3" />
      <line x1="174" y1="124" x2="214" y2="156" stroke={p.amber} strokeWidth="2.5" strokeDasharray="4 3" />
      <text x="92" y="168" fontSize="9.5" fill={p.amber}>···H–O</text>
      <text x="206" y="168" fontSize="9.5" fill={p.amber}>O–H···</text>
      <text x="164" y="192" textAnchor="middle" fontSize="9.5" fill={p.emerald}>Open cage makes ice lighter than water (max ρ at 4 °C!)</text>

      <rect x="328" y="16" width="296" height="188" rx="10" fill={p.card} stroke={p.emerald} />
      <text x="476" y="36" textAnchor="middle" fontSize="11.5" fontWeight="bold" fill={p.emerald}>Inter- vs Intra-Molecular H-Bonding</text>
      <text x="476" y="64" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill={p.amber}>o-Nitrophenol (Intramolecular Chelate Ring)</text>
      <text x="476" y="84" textAnchor="middle" fontSize="9.5" fill={p.text}>• Weak intermolecular pull → Steam volatile!</text>
      <text x="476" y="102" textAnchor="middle" fontSize="9.5" fill={p.text}>• Lower boiling point, discrete molecules</text>
      <line x1="348" y1="118" x2="604" y2="118" stroke={p.border} />
      <text x="476" y="138" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill={p.cyan}>p-Nitrophenol (Intermolecular Chain)</text>
      <text x="476" y="158" textAnchor="middle" fontSize="9.5" fill={p.text}>• Extensive chain association → High B.P.</text>
      <text x="476" y="176" textAnchor="middle" fontSize="9.5" fill={p.rose}>• Separated cleanly by steam distillation!</text>
    </svg>
  );
};

export const CHAPTER_4_DIAGRAMS: Record<string, React.ReactNode> = {
  'lewis-resonance-carbonate': <LewisResonanceCarbonateSVG />,
  'born-haber-cycle-nacl': <BornHaberCycleNaClSVG />,
  'morse-and-dipole-vectors': <MorseAndDipoleVectorsSVG />,
  'vsepr-repulsion-and-tbp': <VseprRepulsionAndTbpSVG />,
  'vbt-h2-and-phase-overlap': <VbtH2AndPhaseOverlapSVG />,
  'hybrid-orbitals-sp-sp2-sp3': <HybridOrbitalsSpSp2Sp3SVG />,
  'bents-rule-and-self-ionization': <BentsRuleAndSelfIonizationSVG />,
  'mo-energy-crossover': <MoEnergyCrossoverSVG />,
  'homonuclear-bo-ladder': <HomonuclearBoLadderSVG />,
  'hydrogen-bond-networks': <HydrogenBondNetworksSVG />,
};

export function renderChapter4Diagram(key: string): React.ReactNode {
  return CHAPTER_4_DIAGRAMS[key] ?? null;
}
