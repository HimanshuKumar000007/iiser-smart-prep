import React from 'react';
import { useSafeIsLight } from '../../../../shared/chem-revision/ChemMathView';
import { WERNER_COBALT_SERIES } from '../../../coordinationEngine';

function useDiagramPalette() {
  const isLight = useSafeIsLight();
  return {
    isLight,
    bg: isLight ? '#f8fafc' : '#050814',
    card: isLight ? '#ffffff' : '#0a1026',
    cardAlt: isLight ? '#f1f5f9' : '#0d1533',
    border: isLight ? '#cbd5e1' : 'rgba(255,255,255,0.16)',
    grid: isLight ? '#e2e8f0' : 'rgba(255,255,255,0.08)',
    text: isLight ? '#0f172a' : '#f1f5f9',
    muted: isLight ? '#475569' : '#94a3b8',
    amber: isLight ? '#d97706' : '#fbbf24',
    cyan: isLight ? '#0284c7' : '#22d3ee',
    emerald: isLight ? '#059669' : '#34d399',
    rose: isLight ? '#e11d48' : '#fb7185',
    violet: isLight ? '#7c3aed' : '#a78bfa',
    orange: isLight ? '#ea580c' : '#fb923c',
  };
}

// 1. Werner's Primary vs Secondary Valency & Cobalt Ammine Matrix
export const WernerPrimarySecondarySVG: React.FC = () => {
  const p = useDiagramPalette();
  return (
    <svg viewBox="0 0 640 245" className="w-full h-auto block" role="img" aria-label="Werner primary vs secondary valency and CoCl3 nNH3 AgCl precipitation series">
      <rect x="0" y="0" width="640" height="245" rx="12" fill={p.bg} />
      <text x="320" y="22" textAnchor="middle" fontSize="12" fontWeight="bold" fill={p.text}>
        Werner’s Theory: Ionizable Primary Valency (----) vs Directional Secondary Valency (───)
      </text>

      {/* Left Schematic: [Co(NH3)5Cl]Cl2 */}
      <rect x="16" y="34" width="246" height="196" rx="10" fill={p.card} stroke={p.cyan} />
      <text x="139" y="53" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill={p.cyan}>[Co(NH₃)₅Cl]Cl₂ (Purple, 1:2 Electrolyte)</text>
      <circle cx="139" cy="126" r="16" fill={p.violet} />
      <text x="139" y="130" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#ffffff">Co³⁺</text>

      {/* 6 directional secondary bonds */}
      {[
        { x: 139, y: 74, lbl: 'NH₃', c: p.emerald },
        { x: 139, y: 178, lbl: 'NH₃', c: p.emerald },
        { x: 85, y: 98, lbl: 'NH₃', c: p.emerald },
        { x: 193, y: 98, lbl: 'Cl⁻*', c: p.amber },
        { x: 85, y: 154, lbl: 'NH₃', c: p.emerald },
        { x: 193, y: 154, lbl: 'NH₃', c: p.emerald },
      ].map((pt, i) => (
        <g key={i}>
          <line x1="139" y1="126" x2={pt.x} y2={pt.y} stroke={p.text} strokeWidth="1.8" />
          <circle cx={pt.x} cy={pt.y} r="13" fill={p.cardAlt} stroke={pt.c} />
          <text x={pt.x} y={pt.y + 3} textAnchor="middle" fontSize="8" fontWeight="bold" fill={pt.c}>{pt.lbl}</text>
        </g>
      ))}
      {/* Dashed primary Cl- lines */}
      <line x1="139" y1="126" x2="225" y2="70" stroke={p.rose} strokeWidth="1.6" strokeDasharray="4 3" />
      <line x1="139" y1="126" x2="225" y2="180" stroke={p.rose} strokeWidth="1.6" strokeDasharray="4 3" />
      <circle cx="228" cy="70" r="11" fill={p.card} stroke={p.rose} />
      <text x="228" y="73" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill={p.rose}>Cl⁻</text>
      <circle cx="228" cy="180" r="11" fill={p.card} stroke={p.rose} />
      <text x="228" y="183" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill={p.rose}>Cl⁻</text>
      <text x="139" y="216" textAnchor="middle" fontSize="8.5" fill={p.muted}>*Cl⁻ satisfies BOTH 1° (ox +3) &amp; 2° (CN=6)</text>

      {/* Right Table rows for CoCl3 . 6..3 NH3 */}
      <rect x="274" y="34" width="350" height="196" rx="10" fill={p.card} stroke={p.border} />
      <text x="449" y="53" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill={p.amber}>Classical AgNO₃ Precipitation Proof (Per Mol Complex)</text>
      {WERNER_COBALT_SERIES.map((w, i) => {
        const y = 66 + i * 38;
        return (
          <g key={w.id}>
            <rect x="284" y={y} width="330" height="31" rx="7" fill={p.cardAlt} stroke={p.border} />
            <text x="294" y={y + 13} fontSize="9.5" fontWeight="bold" fontFamily="monospace" fill={p.cyan}>{w.formula}</text>
            <text x="294" y={y + 25} fontSize="8.3" fill={p.muted}>{w.composition} · {w.conductivityLevel}</text>
            <rect x="524" y={y + 5} width="84" height="21" rx="5" fill={w.precipitableAgClMoles > 0 ? p.emerald : p.rose} opacity="0.18" />
            <text x="566" y={y + 19} textAnchor="middle" fontSize="9" fontWeight="bold" fill={w.precipitableAgClMoles > 0 ? p.emerald : p.rose}>
              {w.precipitableAgClMoles} AgCl · {w.totalIonsInWater} ions
            </text>
          </g>
        );
      })}
    </svg>
  );
};

// 2. Ligand Denticity, Ambidentate Donors & Chelate Rings
export const LigandDenticityChelateSVG: React.FC = () => {
  const p = useDiagramPalette();
  return (
    <svg viewBox="0 0 640 230" className="w-full h-auto block" role="img" aria-label="Ligand denticity chelate rings and ambidentate donor switching">
      <rect x="0" y="0" width="640" height="230" rx="12" fill={p.bg} />
      <text x="320" y="22" textAnchor="middle" fontSize="12" fontWeight="bold" fill={p.text}>
        Chelate Effect (5/6-Member Rings, ΔS° &gt; 0) vs Ambidentate Linkage Donors
      </text>

      {/* Left: 5-member chelate ring M(en) */}
      <rect x="16" y="36" width="296" height="178" rx="10" fill={p.card} stroke={p.emerald} />
      <text x="164" y="55" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill={p.emerald}>Bidentate en: 5-Membered M–N–C–C–N Chelate Ring</text>
      <circle cx="96" cy="118" r="16" fill={p.cyan} />
      <text x="96" y="122" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#0f172a">Mⁿ⁺</text>

      {/* Ring pentagon */}
      <line x1="112" y1="108" x2="152" y2="82" stroke={p.emerald} strokeWidth="2.2" />
      <line x1="112" y1="128" x2="152" y2="154" stroke={p.emerald} strokeWidth="2.2" />
      <line x1="152" y1="82" x2="212" y2="94" stroke={p.text} strokeWidth="2" />
      <line x1="152" y1="154" x2="212" y2="142" stroke={p.text} strokeWidth="2" />
      <line x1="212" y1="94" x2="212" y2="142" stroke={p.text} strokeWidth="2" />

      <circle cx="152" cy="82" r="12" fill={p.cardAlt} stroke={p.emerald} />
      <text x="152" y="85" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill={p.emerald}>NH₂</text>
      <circle cx="152" cy="154" r="12" fill={p.cardAlt} stroke={p.emerald} />
      <text x="152" y="157" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill={p.emerald}>NH₂</text>
      <text x="222" y="96" fontSize="9" fontFamily="monospace" fill={p.text}>CH₂</text>
      <text x="222" y="145" fontSize="9" fontFamily="monospace" fill={p.text}>CH₂</text>

      <text x="164" y="185" textAnchor="middle" fontSize="9" fontWeight="bold" fill={p.amber}>6 NH₃ + 3 en → 1 [M(en)₃]ⁿ⁺ + 6 NH₃ (3 → 7 particles!)</text>
      <text x="164" y="201" textAnchor="middle" fontSize="8.5" fill={p.muted}>EDTA⁴⁻ = Hexadentate (2N + 4O) forms 5 rings cleanly</text>

      {/* Right: Ambidentate Pairs */}
      <rect x="326" y="36" width="298" height="178" rx="10" fill={p.card} stroke={p.amber} />
      <text x="475" y="55" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill={p.amber}>Classic Ambidentate Ligands (2 Donor Choices)</text>
      {[
        { title: 'NO₂⁻ (Nitrito)', left: 'M ← :NO₂ (nitrito-κN)', right: 'M ← :O–N=O (nitrito-κO)', y: 72 },
        { title: 'SCN⁻ (Thiocyanato)', left: 'M ← :SCN (κS)', right: 'M ← :NCS (κN)', y: 120 },
        { title: 'CN⁻ (Cyanido)', left: 'M ← :C≡N⁻ (cyanido)', right: 'M ← :N≡C⁻ (κN iso)', y: 168 },
      ].map((a) => (
        <g key={a.title}>
          <rect x="338" y={a.y} width="274" height="38" rx="7" fill={p.cardAlt} stroke={p.border} />
          <text x="348" y={a.y + 14} fontSize="9" fontWeight="bold" fill={p.cyan}>{a.title}</text>
          <text x="348" y={a.y + 29} fontSize="8.5" fontFamily="monospace" fill={p.text}>{a.left}</text>
          <text x="480" y={a.y + 29} fontSize="8.5" fontFamily="monospace" fill={p.rose}>{a.right}</text>
        </g>
      ))}
    </svg>
  );
};

// 3. IUPAC Nomenclature Flowchart (Cationic vs Anionic Complexes)
export const IupacNamingBlueprintSVG: React.FC = () => {
  const p = useDiagramPalette();
  return (
    <svg viewBox="0 0 640 225" className="w-full h-auto block" role="img" aria-label="IUPAC coordination nomenclature comparison for cationic versus anionic complexes">
      <rect x="0" y="0" width="640" height="225" rx="12" fill={p.bg} />
      <text x="320" y="22" textAnchor="middle" fontSize="12" fontWeight="bold" fill={p.text}>
        IUPAC Naming Rule Split: Neutral/Cationic (Metal Name) vs Anionic (Metal + “-ate”)
      </text>

      {/* Left: Cationic */}
      <rect x="16" y="36" width="298" height="174" rx="10" fill={p.card} stroke={p.cyan} />
      <text x="165" y="56" textAnchor="middle" fontSize="11" fontWeight="bold" fill={p.cyan}>Case 1: Cationic Sphere [Co(NH₃)₅Cl]Cl₂</text>
      <text x="28" y="78" fontSize="9.5" fill={p.text}>1. Ligands in alphabetical order (ignore penta/di):</text>
      <text x="40" y="95" fontSize="10" fontWeight="bold" fontFamily="monospace" fill={p.emerald}>pentaammine + chlorido</text>
      <text x="28" y="116" fontSize="9.5" fill={p.text}>2. Plain metal name + Roman oxidation numeral:</text>
      <text x="40" y="133" fontSize="10" fontWeight="bold" fontFamily="monospace" fill={p.amber}>cobalt(III)  [no “-ate”]</text>
      <text x="28" y="154" fontSize="9.5" fill={p.text}>3. Space + uncoordinated counter-anion (NO “di”):</text>
      <text x="40" y="171" fontSize="10" fontWeight="bold" fontFamily="monospace" fill={p.rose}>chloride (never dichloride!)</text>
      <text x="165" y="196" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill={p.text}>Pentaamminechloridocobalt(III) chloride</text>

      {/* Right: Anionic */}
      <rect x="326" y="36" width="298" height="174" rx="10" fill={p.card} stroke={p.violet} />
      <text x="475" y="56" textAnchor="middle" fontSize="11" fontWeight="bold" fill={p.violet}>Case 2: Anionic Sphere K₃[Fe(C₂O₄)₃]</text>
      <text x="338" y="78" fontSize="9.5" fill={p.text}>1. Counter-cation first (NO “tripotassium”):</text>
      <text x="350" y="95" fontSize="10" fontWeight="bold" fontFamily="monospace" fill={p.cyan}>Potassium (one space)</text>
      <text x="338" y="116" fontSize="9.5" fill={p.text}>2. Complex ligand uses “bis / tris” if name has numeral:</text>
      <text x="350" y="133" fontSize="10" fontWeight="bold" fontFamily="monospace" fill={p.emerald}>tris(oxalato)</text>
      <text x="338" y="154" fontSize="9.5" fill={p.text}>3. Latin/English metal stem + “-ate” + (Ox):</text>
      <text x="350" y="171" fontSize="10" fontWeight="bold" fontFamily="monospace" fill={p.amber}>ferrate(III)  [Ag→argentate, Cu→cuprate]</text>
      <text x="475" y="196" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill={p.text}>Potassium tris(oxalato)ferrate(III)</text>
    </svg>
  );
};

// 4. Four Types of Structural Isomerism
export const StructuralIsomerismMapSVG: React.FC = () => {
  const p = useDiagramPalette();
  const cards = [
    { x: 16, y: 36, title: '1. Ionization Isomerism', pair: '[Co(NH₃)₅(SO₄)]Br  vs  [Co(NH₃)₅Br]SO₄', test: 'Former gives AgBr↓ with Ag⁺; latter gives white BaSO₄↓ with Ba²⁺.', color: p.cyan },
    { x: 326, y: 36, title: '2. Hydrate / Solvate (CrCl₃·6H₂O)', pair: '[Cr(H₂O)₆]Cl₃ (Violet) vs [Cr(H₂O)₅Cl]Cl₂·H₂O (Blue-Green)', test: '3 vs 2 mol AgCl; conc. H₂SO₄ removes ONLY uncoordinated lattice H₂O!', color: p.emerald },
    { x: 16, y: 132, title: '3. Linkage Isomerism (Ambidentate)', pair: '[Co(NH₃)₅(NO₂)]Cl₂ (Yellow) vs [Co(NH₃)₅(ONO)]Cl₂ (Red)', test: 'N-bonded (-NO₂) vs O-bonded (-ONO) nitrito forms differ in hue & IR.', color: p.amber },
    { x: 326, y: 132, title: '4. Coordination Isomerism', pair: '[Co(NH₃)₆][Cr(CN)₆]  vs  [Cr(NH₃)₆][Co(CN)₆]', test: 'Ligands swap between cationic & anionic complex spheres cleanly.', color: p.violet },
  ];
  return (
    <svg viewBox="0 0 640 225" className="w-full h-auto block" role="img" aria-label="Four classes of structural isomerism in coordination compounds">
      <rect x="0" y="0" width="640" height="225" rx="12" fill={p.bg} />
      <text x="320" y="22" textAnchor="middle" fontSize="12" fontWeight="bold" fill={p.text}>
        Structural Isomerism: Diagnostic Pairs &amp; Laboratory Differentiation
      </text>
      {cards.map((c) => (
        <g key={c.title}>
          <rect x={c.x} y={c.y} width="298" height="84" rx="10" fill={p.card} stroke={c.color} />
          <text x={c.x + 12} y={c.y + 19} fontSize="10.5" fontWeight="bold" fill={c.color}>{c.title}</text>
          <text x={c.x + 12} y={c.y + 39} fontSize="8.8" fontWeight="bold" fontFamily="monospace" fill={p.text}>{c.pair}</text>
          <text x={c.x + 12} y={c.y + 59} fontSize="8.3" fill={p.muted}>{c.test}</text>
        </g>
      ))}
    </svg>
  );
};

// 5. Geometrical Isomerism: cis/trans (Sq. Planar & Oh) vs fac/mer (Ma3b3)
export const CisTransFacMerSVG: React.FC = () => {
  const p = useDiagramPalette();
  return (
    <svg viewBox="0 0 640 235" className="w-full h-auto block" role="img" aria-label="Cis vs trans and facial vs meridional geometrical isomers">
      <rect x="0" y="0" width="640" height="235" rx="12" fill={p.bg} />
      <text x="320" y="22" textAnchor="middle" fontSize="12" fontWeight="bold" fill={p.text}>
        Geometrical Isomerism: Square Planar (90°/180°) &amp; Octahedral fac / mer (Ma₃b₃)
      </text>

      {/* Square Planar Cis/Trans */}
      <rect x="16" y="36" width="298" height="184" rx="10" fill={p.card} stroke={p.cyan} />
      <text x="165" y="55" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill={p.cyan}>[Pt(NH₃)₂Cl₂]: M(a₂b₂) Square Planar</text>
      {/* cis */}
      <text x="90" y="75" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill={p.emerald}>cis (μ ≠ 0, Anticancer)</text>
      <circle cx="90" cy="126" r="11" fill={p.cyan} />
      <text x="90" y="130" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#0f172a">Pt</text>
      {[{ x: 56, y: 96, l: 'Cl', c: p.amber }, { x: 124, y: 96, l: 'Cl', c: p.amber }, { x: 56, y: 156, l: 'NH₃', c: p.emerald }, { x: 124, y: 156, l: 'NH₃', c: p.emerald }].map((pt, i) => (
        <g key={i}>
          <line x1="90" y1="126" x2={pt.x} y2={pt.y} stroke={p.text} strokeWidth="1.6" />
          <text x={pt.x} y={pt.y + (pt.y < 126 ? -5 : 10)} textAnchor="middle" fontSize="8.5" fontWeight="bold" fill={pt.c}>{pt.l}</text>
        </g>
      ))}
      <text x="90" y="190" textAnchor="middle" fontSize="8.3" fill={p.muted}>∠Cl–Pt–Cl = 90°</text>

      {/* trans */}
      <text x="235" y="75" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill={p.rose}>trans (μ = 0, Inactive)</text>
      <circle cx="235" cy="126" r="11" fill={p.cyan} />
      <text x="235" y="130" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#0f172a">Pt</text>
      {[{ x: 201, y: 96, l: 'Cl', c: p.amber }, { x: 269, y: 156, l: 'Cl', c: p.amber }, { x: 269, y: 96, l: 'NH₃', c: p.emerald }, { x: 201, y: 156, l: 'NH₃', c: p.emerald }].map((pt, i) => (
        <g key={i}>
          <line x1="235" y1="126" x2={pt.x} y2={pt.y} stroke={p.text} strokeWidth="1.6" />
          <text x={pt.x} y={pt.y + (pt.y < 126 ? -5 : 10)} textAnchor="middle" fontSize="8.5" fontWeight="bold" fill={pt.c}>{pt.l}</text>
        </g>
      ))}
      <text x="235" y="190" textAnchor="middle" fontSize="8.3" fill={p.muted}>∠Cl–Pt–Cl = 180° (Ma₃b, Td = ZERO geom!)</text>

      {/* fac vs mer */}
      <rect x="326" y="36" width="298" height="184" rx="10" fill={p.card} stroke={p.violet} />
      <text x="475" y="55" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill={p.violet}>[Co(NH₃)₃(NO₂)₃]: Ma₃b₃ Octahedral</text>

      <rect x="338" y="68" width="132" height="114" rx="8" fill={p.cardAlt} stroke={p.emerald} />
      <text x="404" y="86" textAnchor="middle" fontSize="10" fontWeight="bold" fill={p.emerald}>fac (Facial)</text>
      <polygon points="404,96 368,142 438,142" fill={p.emerald} opacity="0.22" stroke={p.emerald} strokeWidth="1.6" />
      <text x="404" y="158" textAnchor="middle" fontSize="8.5" fill={p.text}>All three ‘a’ sit adjacent at</text>
      <text x="404" y="170" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill={p.emerald}>90°–90°–90° on 1 face!</text>

      <rect x="480" y="68" width="132" height="114" rx="8" fill={p.cardAlt} stroke={p.orange} />
      <text x="546" y="86" textAnchor="middle" fontSize="10" fontWeight="bold" fill={p.orange}>mer (Meridional)</text>
      <polyline points="546,98 546,142 586,142" fill="none" stroke={p.orange} strokeWidth="2.4" />
      <circle cx="546" cy="98" r="4" fill={p.orange} />
      <circle cx="546" cy="142" r="4" fill={p.orange} />
      <circle cx="512" cy="142" r="4" fill={p.orange} />
      <text x="546" y="158" textAnchor="middle" fontSize="8.5" fill={p.text}>T-shaped plane around Co:</text>
      <text x="546" y="170" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill={p.orange}>angles = 90°, 90°, 180°!</text>

      <text x="475" y="206" textAnchor="middle" fontSize="8.8" fill={p.muted}>Square planar Mabcd gives 3 geom isomers; Ma₃b gives 1 (none)!</text>
    </svg>
  );
};

// 6. Optical Isomerism: Chiral cis-[Co(en)2Cl2]+ & [Co(en)3]3+ vs Achiral trans
export const OpticalEnantiomersMirrorSVG: React.FC = () => {
  const p = useDiagramPalette();
  return (
    <svg viewBox="0 0 640 225" className="w-full h-auto block" role="img" aria-label="Optical enantiomers mirror pair for cis-Co(en)2Cl2+ versus achiral trans isomer">
      <rect x="0" y="0" width="640" height="225" rx="12" fill={p.bg} />
      <text x="320" y="22" textAnchor="middle" fontSize="12" fontWeight="bold" fill={p.text}>
        Optical Activity: Chiral cis-[Co(en)₂Cl₂]⁺ (d / l Mirror Pair) vs Achiral trans Isomer
      </text>

      {/* Left Chiral Mirror Pair */}
      <rect x="16" y="36" width="400" height="174" rx="10" fill={p.card} stroke={p.violet} />
      <text x="216" y="55" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill={p.violet}>cis-[Co(en)₂Cl₂]⁺: NO Plane (σ) or Center (i) of Symmetry → Chiral Pair</text>

      {/* d-enantiomer */}
      <circle cx="105" cy="122" r="14" fill={p.violet} />
      <text x="105" y="126" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#ffffff">Co</text>
      <path d="M 105 84 Q 58 95 66 126" fill="none" stroke={p.emerald} strokeWidth="2.5" />
      <path d="M 105 162 Q 66 158 144 134" fill="none" stroke={p.emerald} strokeWidth="2.5" />
      <line x1="105" y1="122" x2="145" y2="92" stroke={p.amber} strokeWidth="2" />
      <text x="150" y="92" fontSize="9" fontWeight="bold" fill={p.amber}>Cl</text>
      <line x1="105" y1="122" x2="105" y2="162" stroke={p.amber} strokeWidth="1.5" />
      <text x="105" y="192" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill={p.cyan}>dextro (+ / Δ)</text>

      {/* Mirror plane */}
      <line x1="216" y1="68" x2="216" y2="195" stroke={p.muted} strokeWidth="1.8" strokeDasharray="5 4" />
      <text x="216" y="205" textAnchor="middle" fontSize="8" fill={p.muted}>Mirror σ</text>

      {/* l-enantiomer */}
      <circle cx="327" cy="122" r="14" fill={p.violet} />
      <text x="327" y="126" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#ffffff">Co</text>
      <path d="M 327 84 Q 374 95 366 126" fill="none" stroke={p.emerald} strokeWidth="2.5" />
      <path d="M 327 162 Q 366 158 288 134" fill="none" stroke={p.emerald} strokeWidth="2.5" />
      <line x1="327" y1="122" x2="287" y2="92" stroke={p.amber} strokeWidth="2" />
      <text x="275" y="92" fontSize="9" fontWeight="bold" fill={p.amber}>Cl</text>
      <text x="327" y="192" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill={p.rose}>laevo (− / Λ)</text>

      {/* Right Achiral trans card */}
      <rect x="428" y="36" width="196" height="174" rx="10" fill={p.card} stroke={p.rose} />
      <text x="526" y="55" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill={p.rose}>trans-[Co(en)₂Cl₂]⁺ (Opt. Inactive)</text>
      <line x1="454" y1="118" x2="598" y2="118" stroke={p.rose} strokeWidth="1.4" strokeDasharray="4 3" />
      <circle cx="526" cy="118" r="13" fill={p.rose} />
      <text x="526" y="122" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#ffffff">Co</text>
      <text x="526" y="80" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill={p.amber}>Cl (+z)</text>
      <text x="526" y="164" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill={p.amber}>Cl (−z)</text>
      <text x="526" y="182" textAnchor="middle" fontSize="8.5" fill={p.text}>Contains BOTH σ plane &amp; i center</text>
      <text x="526" y="198" textAnchor="middle" fontSize="8.3" fill={p.muted}>Also achiral: fac/mer-[Ma₃b₃], M(en)₃=2</text>
    </svg>
  );
};

// 7. VBT Hybridisation: d2sp3 vs sp3d2 & dsp2 vs sp3
export const VbtInnerOuterHybridSVG: React.FC = () => {
  const p = useDiagramPalette();
  const rows = [
    { species: '[Co(NH₃)₆]³⁺ (d⁶)', hyb: 'd²sp³ (Inner)', spin: '0 unpaired (Diamagnetic)', geom: 'Octahedral', color: p.emerald },
    { species: '[CoF₆]³⁻ (d⁶)', hyb: 'sp³d² (Outer)', spin: '4 unpaired (4.90 BM)', geom: 'Octahedral', color: p.amber },
    { species: '[Ni(CN)₄]²⁻ (d⁸)', hyb: 'dsp² (d_{x²-y²})', spin: '0 unpaired (Diamagnetic)', geom: 'Square Planar', color: p.cyan },
    { species: '[NiCl₄]²⁻ (d⁸)', hyb: 'sp³ (Outer)', spin: '2 unpaired (2.83 BM)', geom: 'Tetrahedral', color: p.rose },
    { species: 'Ni(CO)₄ (Ni⁰, d¹⁰)', hyb: 'sp³ (4s² → 3d¹⁰)', spin: '0 unpaired (Diamagnetic)', geom: 'Tetrahedral', color: p.violet },
  ];
  return (
    <svg viewBox="0 0 640 235" className="w-full h-auto block" role="img" aria-label="Valence bond hybridization comparison between inner-orbital and outer-orbital octahedral and nickel complexes">
      <rect x="0" y="0" width="640" height="235" rx="12" fill={p.bg} />
      <text x="320" y="22" textAnchor="middle" fontSize="12" fontWeight="bold" fill={p.text}>
        Valence Bond Theory: Inner-Orbital (d²sp³) vs Outer-Orbital (sp³d²) &amp; Ni(d⁸/d¹⁰) Trio
      </text>
      {rows.map((r, i) => {
        const y = 36 + i * 38;
        return (
          <g key={r.species}>
            <rect x="16" y={y} width="608" height="31" rx="8" fill={p.card} stroke={r.color} />
            <text x="28" y={y + 20} fontSize="10" fontWeight="bold" fontFamily="monospace" fill={p.text}>{r.species}</text>
            <text x="200" y={y + 20} fontSize="10" fontWeight="bold" fill={r.color}>{r.hyb}</text>
            <text x="348" y={y + 20} fontSize="9.5" fill={p.text}>{r.spin}</text>
            <text x="530" y={y + 20} fontSize="9.5" fontWeight="bold" fill={p.muted}>{r.geom}</text>
          </g>
        );
      })}
    </svg>
  );
};

// 8. Crystal Field Splitting Diagrams (Octahedral, Tetrahedral, Square Planar)
export const CftOctTetSqplanarSVG: React.FC = () => {
  const p = useDiagramPalette();
  return (
    <svg viewBox="0 0 640 245" className="w-full h-auto block" role="img" aria-label="Crystal field d-orbital splitting across octahedral, tetrahedral, and square planar geometries">
      <rect x="0" y="0" width="640" height="245" rx="12" fill={p.bg} />
      <text x="320" y="22" textAnchor="middle" fontSize="12" fontWeight="bold" fill={p.text}>
        Crystal Field Splitting Relative to Spherical Barycentre (Δₜ ≈ 4/9 Δₒ)
      </text>

      {/* Octahedral */}
      <rect x="16" y="36" width="194" height="194" rx="10" fill={p.card} stroke={p.cyan} />
      <text x="113" y="55" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill={p.cyan}>Octahedral (O_h, Δₒ)</text>
      <line x1="28" y1="126" x2="198" y2="126" stroke={p.muted} strokeDasharray="3 3" />
      <text x="113" y="121" textAnchor="middle" fontSize="8" fill={p.muted}>Barycentre (0)</text>
      {/* eg */}
      <line x1="72" y1="80" x2="108" y2="80" stroke={p.rose} strokeWidth="3" />
      <line x1="118" y1="80" x2="154" y2="80" stroke={p.rose} strokeWidth="3" />
      <text x="113" y="72" textAnchor="middle" fontSize="9" fontWeight="bold" fill={p.rose}>eg (+0.6 Δₒ): d_x²-y², d_z²</text>
      {/* t2g */}
      <line x1="50" y1="164" x2="86" y2="164" stroke={p.emerald} strokeWidth="3" />
      <line x1="95" y1="164" x2="131" y2="164" stroke={p.emerald} strokeWidth="3" />
      <line x1="140" y1="164" x2="176" y2="164" stroke={p.emerald} strokeWidth="3" />
      <text x="113" y="182" textAnchor="middle" fontSize="9" fontWeight="bold" fill={p.emerald}>t₂g (−0.4 Δₒ): d_xy,xz,yz</text>
      <text x="113" y="216" textAnchor="middle" fontSize="8.3" fill={p.amber}>Δₒ &lt; P → High Spin | Δₒ &gt; P → Low Spin</text>

      {/* Tetrahedral */}
      <rect x="223" y="36" width="194" height="194" rx="10" fill={p.card} stroke={p.amber} />
      <text x="320" y="55" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill={p.amber}>Tetrahedral (T_d, Δₜ = 4/9 Δₒ)</text>
      <line x1="235" y1="126" x2="405" y2="126" stroke={p.muted} strokeDasharray="3 3" />
      <line x1="257" y1="98" x2="293" y2="98" stroke={p.rose} strokeWidth="3" />
      <line x1="302" y1="98" x2="338" y2="98" stroke={p.rose} strokeWidth="3" />
      <line x1="347" y1="98" x2="383" y2="98" stroke={p.rose} strokeWidth="3" />
      <text x="320" y="88" textAnchor="middle" fontSize="9" fontWeight="bold" fill={p.rose}>t₂ (+0.4 Δₜ) — Inverted!</text>
      <line x1="280" y1="162" x2="316" y2="162" stroke={p.emerald} strokeWidth="3" />
      <line x1="326" y1="162" x2="362" y2="162" stroke={p.emerald} strokeWidth="3" />
      <text x="320" y="180" textAnchor="middle" fontSize="9" fontWeight="bold" fill={p.emerald}>e (−0.6 Δₜ)</text>
      <text x="320" y="216" textAnchor="middle" fontSize="8.3" fill={p.text}>Δₜ always &lt; P → ALWAYS High-Spin</text>

      {/* Square Planar */}
      <rect x="430" y="36" width="194" height="194" rx="10" fill={p.card} stroke={p.violet} />
      <text x="527" y="55" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill={p.violet}>Square Planar (D₄h)</text>
      <line x1="490" y1="74" x2="564" y2="74" stroke={p.rose} strokeWidth="3" />
      <text x="527" y="69" textAnchor="middle" fontSize="8.8" fontWeight="bold" fill={p.rose}>d_x²−y² (Highest, empty in d⁸)</text>
      <line x1="496" y1="108" x2="558" y2="108" stroke={p.amber} strokeWidth="2.8" />
      <text x="527" y="103" textAnchor="middle" fontSize="8.5" fill={p.amber}>d_xy</text>
      <line x1="496" y1="138" x2="558" y2="138" stroke={p.cyan} strokeWidth="2.8" />
      <text x="527" y="133" textAnchor="middle" fontSize="8.5" fill={p.cyan}>d_z²</text>
      <line x1="472" y1="168" x2="518" y2="168" stroke={p.emerald} strokeWidth="2.8" />
      <line x1="536" y1="168" x2="582" y2="168" stroke={p.emerald} strokeWidth="2.8" />
      <text x="527" y="184" textAnchor="middle" fontSize="8.5" fill={p.emerald}>d_xz, d_yz (Lowest pair)</text>
      <text x="527" y="216" textAnchor="middle" fontSize="8.3" fill={p.muted}>z-ligands removed → stabilizes d⁸</text>
    </svg>
  );
};

// 9. Metal Carbonyl Synergic Bonding & Bridging vs Non-Bridging Carbonyls
export const CarbonylSynergicPiSVG: React.FC = () => {
  const p = useDiagramPalette();
  return (
    <svg viewBox="0 0 640 230" className="w-full h-auto block" role="img" aria-label="Synergic sigma donation and pi backbonding in metal carbonyls">
      <rect x="0" y="0" width="640" height="230" rx="12" fill={p.bg} />
      <text x="320" y="22" textAnchor="middle" fontSize="12" fontWeight="bold" fill={p.text}>
        Synergic Bonding in Metal Carbonyls: M–C Strengthens While C≡O Weakens
      </text>

      {/* Left: Orbital Diagram */}
      <rect x="16" y="36" width="330" height="178" rx="10" fill={p.card} stroke={p.cyan} />
      <text x="181" y="55" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill={p.cyan}>1. σ-Donation (C → M)  +  2. π-Backbonding (M d → CO π*)</text>

      <circle cx="96" cy="126" r="24" fill={p.cardAlt} stroke={p.amber} strokeWidth="2" />
      <text x="96" y="130" textAnchor="middle" fontSize="12" fontWeight="bold" fill={p.amber}>M</text>

      <circle cx="230" cy="126" r="18" fill={p.cardAlt} stroke={p.text} strokeWidth="1.8" />
      <text x="230" y="130" textAnchor="middle" fontSize="11" fontWeight="bold" fill={p.text}>C</text>

      <circle cx="304" cy="126" r="18" fill={p.cardAlt} stroke={p.rose} strokeWidth="1.8" />
      <text x="304" y="130" textAnchor="middle" fontSize="11" fontWeight="bold" fill={p.rose}>O</text>

      {/* σ arrow */}
      <line x1="210" y1="126" x2="126" y2="126" stroke={p.emerald} strokeWidth="2.4" />
      <polygon points="126,126 135,121 135,131" fill={p.emerald} />
      <text x="168" y="119" textAnchor="middle" fontSize="8.8" fontWeight="bold" fill={p.emerald}>σ (CO HOMO → M)</text>

      {/* π* back-donation curved arrows */}
      <path d="M 110 100 Q 165 68 220 104" fill="none" stroke={p.violet} strokeWidth="2" />
      <polygon points="222,105 212,105 217,97" fill={p.violet} />
      <path d="M 110 152 Q 165 184 220 148" fill="none" stroke={p.violet} strokeWidth="2" />
      <polygon points="222,147 217,155 212,147" fill={p.violet} />
      <text x="168" y="182" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill={p.violet}>π back-donation into empty CO π*</text>
      <text x="181" y="203" textAnchor="middle" fontSize="8.5" fill={p.muted}>M–C bond order ↑, C–O bond order ↓ (ν_CO shifts lower)</text>

      {/* Right: Key Carbonyl Benchmark Structures */}
      <rect x="358" y="36" width="266" height="178" rx="10" fill={p.card} stroke={p.emerald} />
      <text x="491" y="55" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill={p.emerald}>18e⁻ EAN Carbonyl Geometries</text>
      {[
        { f: 'Ni(CO)₄', g: 'Tetrahedral · EAN = 36', y: 70 },
        { f: 'Fe(CO)₅', g: 'Trigonal Bipyramidal · EAN = 36', y: 98 },
        { f: 'Cr(CO)₆', g: 'Octahedral · EAN = 36', y: 126 },
        { f: 'Mn₂(CO)₁₀', g: '1 Mn–Mn bond, 0 bridging CO', y: 154 },
        { f: 'Co₂(CO)₈', g: '1 Co–Co bond + 2 μ-bridging CO', y: 182 },
      ].map((row) => (
        <g key={row.f}>
          <rect x="368" y={row.y} width="246" height="23" rx="5" fill={p.cardAlt} stroke={p.border} />
          <text x="376" y={row.y + 15} fontSize="9.5" fontWeight="bold" fontFamily="monospace" fill={p.amber}>{row.f}</text>
          <text x="444" y={row.y + 15} fontSize="8.8" fill={p.text}>{row.g}</text>
        </g>
      ))}
    </svg>
  );
};

// 10. Signature Complex Applications: [Ni(DMG)2], Cisplatin, & Bio-Metalloporphyrins
export const ApplicationsBioChelateSVG: React.FC = () => {
  const p = useDiagramPalette();
  return (
    <svg viewBox="0 0 640 220" className="w-full h-auto block" role="img" aria-label="Rosy-red Ni(DMG)2 H-bonded square planar chelate, Cisplatin, and biological metalloporphyrins">
      <rect x="0" y="0" width="640" height="220" rx="12" fill={p.bg} />
      <text x="320" y="22" textAnchor="middle" fontSize="12" fontWeight="bold" fill={p.text}>
        Diagnostic Qualitative Analysis, Cisplatin Chemotherapy &amp; Bio-Inorganic Centres
      </text>

      {/* Left: [Ni(DMG)2] */}
      <rect x="16" y="36" width="298" height="170" rx="10" fill={p.card} stroke={p.rose} />
      <text x="165" y="55" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill={p.rose}>[Ni(DMG)₂] Rosy-Red Precipitate (dsp²)</text>
      <circle cx="165" cy="118" r="14" fill={p.rose} />
      <text x="165" y="122" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#ffffff">Ni²⁺</text>
      <line x1="165" y1="118" x2="112" y2="94" stroke={p.cyan} strokeWidth="2" />
      <line x1="165" y1="118" x2="112" y2="142" stroke={p.cyan} strokeWidth="2" />
      <line x1="165" y1="118" x2="218" y2="94" stroke={p.cyan} strokeWidth="2" />
      <line x1="165" y1="118" x2="218" y2="142" stroke={p.cyan} strokeWidth="2" />
      {/* H-bonds top & bottom */}
      <line x1="138" y1="74" x2="192" y2="74" stroke={p.amber} strokeWidth="1.8" strokeDasharray="3 2" />
      <line x1="138" y1="162" x2="192" y2="162" stroke={p.amber} strokeWidth="1.8" strokeDasharray="3 2" />
      <text x="165" y="68" textAnchor="middle" fontSize="8" fontWeight="bold" fill={p.amber}>O–H···O⁻ H-bond</text>
      <text x="165" y="176" textAnchor="middle" fontSize="8" fontWeight="bold" fill={p.amber}>O⁻···H–O H-bond</text>
      <text x="165" y="194" textAnchor="middle" fontSize="8.5" fill={p.muted}>Intramolecular H-bonds form TWO extra 5/6-rings → insoluble chelate</text>

      {/* Right: Summary Pills */}
      <rect x="326" y="36" width="298" height="170" rx="10" fill={p.card} stroke={p.emerald} />
      <text x="475" y="55" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill={p.emerald}>Mandatory Bio-Metal &amp; Analytical Complexes</text>
      {[
        { k: 'Haemoglobin', v: 'Fe²⁺ porphyrin (O₂ carrier)', c: p.rose, y: 72 },
        { k: 'Chlorophyll', v: 'Mg²⁺ chlorin (Photosynthesis)', c: p.emerald, y: 100 },
        { k: 'Vitamin B₁₂', v: 'Co³⁺ corrin (Cyanocobalamin)', c: p.violet, y: 128 },
        { k: 'Cisplatin / EDTA', v: 'cis-[PtCl₂(NH₃)₂] / Ca²⁺,Mg²⁺ titration', c: p.cyan, y: 156 },
        { k: 'Brown Ring', v: '[Fe(H₂O)₅(NO)]²⁺ (Fe⁺, μ = 3.87 BM)', c: p.amber, y: 184 },
      ].map((r) => (
        <g key={r.k}>
          <text x="338" y={r.y} fontSize="9.5" fontWeight="bold" fill={r.c}>{r.k}:</text>
          <text x="424" y={r.y} fontSize="9" fill={p.text}>{r.v}</text>
        </g>
      ))}
    </svg>
  );
};

export function renderChapter6Diagram(key: string): React.ReactNode {
  switch (key) {
    case 'werner-primary-secondary':
      return <WernerPrimarySecondarySVG />;
    case 'ligand-denticity-chelate':
      return <LigandDenticityChelateSVG />;
    case 'iupac-naming-blueprint':
      return <IupacNamingBlueprintSVG />;
    case 'structural-isomerism-map':
      return <StructuralIsomerismMapSVG />;
    case 'cis-trans-fac-mer':
      return <CisTransFacMerSVG />;
    case 'optical-enantiomers-mirror':
      return <OpticalEnantiomersMirrorSVG />;
    case 'vbt-inner-outer-hybrid':
      return <VbtInnerOuterHybridSVG />;
    case 'cft-oct-tet-sqplanar':
      return <CftOctTetSqplanarSVG />;
    case 'carbonyl-synergic-pi':
      return <CarbonylSynergicPiSVG />;
    case 'applications-bio-chelate':
      return <ApplicationsBioChelateSVG />;
    default:
      return null;
  }
}
