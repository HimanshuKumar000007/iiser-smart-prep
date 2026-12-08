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
    grid: isLight ? 'rgba(15,23,42,0.08)' : 'rgba(255,255,255,0.08)',
    text: isLight ? '#0f172a' : '#f1f5f9',
    muted: isLight ? '#475569' : '#94a3b8',
    amber: isLight ? '#d97706' : '#fbbf24',
    cyan: isLight ? '#0284c7' : '#22d3ee',
    emerald: isLight ? '#059669' : '#34d399',
    rose: isLight ? '#e11d48' : '#fb7185',
    violet: isLight ? '#7c3aed' : '#a78bfa',
  };
}

// 1. Lothar Meyer Atomic Volume Curve
export const LotharMeyerCurveSVG: React.FC = () => {
  const p = useDiagramPalette();
  return (
    <svg viewBox="0 0 640 280" className="w-full h-auto block" role="img" aria-label="Lothar Meyer atomic volume versus atomic mass curve showing alkali peaks">
      <rect x="0" y="0" width="640" height="280" rx="12" fill={p.bg} />
      {/* Axes */}
      <line x1="62" y1="230" x2="610" y2="230" stroke={p.axis} strokeWidth="2" />
      <line x1="62" y1="24" x2="62" y2="230" stroke={p.axis} strokeWidth="2" />
      <text x="335" y="262" textAnchor="middle" fontSize="12" fontWeight="bold" fill={p.text}>Atomic Weight / Mass Number →</text>
      <text x="20" y="130" textAnchor="middle" transform="rotate(-90 20 130)" fontSize="12" fontWeight="bold" fill={p.text}>Atomic Volume (cm³/mol) →</text>

      {/* Curve peaks: Li -> Be/B/C -> Na -> Mg/Al/Si -> K -> Fe/Co/Ni -> Rb -> Mo/Ru -> Cs */}
      <path
        d="M 75 215 Q 92 140 105 142 Q 124 146 135 205 Q 160 155 178 106 Q 198 158 220 202 Q 252 145 276 74 Q 305 152 332 198 Q 368 140 400 54 Q 436 142 465 196 Q 504 128 538 36 Q 568 115 592 178"
        fill="none"
        stroke={p.cyan}
        strokeWidth="3"
      />

      {/* Peaks (Alkali metals) */}
      {[
        { x: 105, y: 142, lbl: 'Li' },
        { x: 178, y: 106, lbl: 'Na' },
        { x: 276, y: 74, lbl: 'K' },
        { x: 400, y: 54, lbl: 'Rb' },
        { x: 538, y: 36, lbl: 'Cs' },
      ].map((pt) => (
        <g key={pt.lbl}>
          <circle cx={pt.x} cy={pt.y} r="5.5" fill={p.amber} />
          <text x={pt.x} y={pt.y - 10} textAnchor="middle" fontSize="12" fontWeight="bold" fill={p.amber}>{pt.lbl}</text>
        </g>
      ))}

      {/* Descending (Alkaline earth) */}
      {[
        { x: 196, y: 152, lbl: 'Mg' },
        { x: 300, y: 140, lbl: 'Ca' },
        { x: 425, y: 126, lbl: 'Sr' },
        { x: 562, y: 112, lbl: 'Ba' },
      ].map((pt) => (
        <g key={pt.lbl}>
          <circle cx={pt.x} cy={pt.y} r="4.5" fill={p.emerald} />
          <text x={pt.x + 14} y={pt.y} fontSize="11" fontWeight="bold" fill={p.emerald}>{pt.lbl}</text>
        </g>
      ))}

      {/* Ascending (Halogens / Electronegative nonmetals) */}
      {[
        { x: 162, y: 150, lbl: 'F' },
        { x: 252, y: 138, lbl: 'Cl' },
        { x: 374, y: 126, lbl: 'Br' },
        { x: 508, y: 116, lbl: 'I' },
      ].map((pt) => (
        <g key={pt.lbl}>
          <circle cx={pt.x} cy={pt.y} r="4.5" fill={p.rose} />
          <text x={pt.x - 14} y={pt.y} textAnchor="end" fontSize="11" fontWeight="bold" fill={p.rose}>{pt.lbl}</text>
        </g>
      ))}

      {/* Minima (Transition metals / B, C, Al) */}
      {[
        { x: 135, y: 205, lbl: 'B/C' },
        { x: 220, y: 202, lbl: 'Al/Si' },
        { x: 332, y: 198, lbl: 'Fe–Ni' },
        { x: 465, y: 196, lbl: 'Ru–Pd' },
      ].map((pt) => (
        <g key={pt.lbl}>
          <circle cx={pt.x} cy={pt.y} r="4" fill={p.violet} />
          <text x={pt.x} y={pt.y + 16} textAnchor="middle" fontSize="10.5" fill={p.violet}>{pt.lbl}</text>
        </g>
      ))}

      {/* Legend box */}
      <rect x="74" y="16" width="236" height="72" rx="8" fill={p.card} stroke={p.border} />
      <text x="86" y="34" fontSize="10.5" fontWeight="bold" fill={p.amber}>● Peaks: Most Electropositive Alkali Metals</text>
      <text x="86" y="50" fontSize="10.5" fill={p.rose}>● Ascending slope: Halogens (F, Cl, Br, I)</text>
      <text x="86" y="66" fontSize="10.5" fill={p.emerald}>● Descending: Alkaline Earths · Minima: Metals</text>
    </svg>
  );
};

// 2. Moseley's X-ray Plot vs Atomic Weight Scatter
export const MoseleyXrayLawSVG: React.FC = () => {
  const p = useDiagramPalette();
  return (
    <svg viewBox="0 0 640 260" className="w-full h-auto block" role="img" aria-label="Moseley law straight line of root frequency versus atomic number compared with atomic mass scatter">
      <rect x="0" y="0" width="640" height="260" rx="12" fill={p.bg} />
      {/* Left panel: sqrt(nu) vs Z */}
      <rect x="20" y="18" width="288" height="224" rx="10" fill={p.card} stroke={p.border} />
      <text x="164" y="38" textAnchor="middle" fontSize="12" fontWeight="bold" fill={p.cyan}>Moseley Plot: √ν = a(Z − b) [Linear!]</text>
      <line x1="58" y1="205" x2="288" y2="205" stroke={p.axis} strokeWidth="1.5" />
      <line x1="58" y1="54" x2="58" y2="205" stroke={p.axis} strokeWidth="1.5" />
      <line x1="68" y1="196" x2="275" y2="62" stroke={p.emerald} strokeWidth="2.8" />
      {[
        { x: 90, y: 182, lbl: 'Ar (18)' },
        { x: 112, y: 168, lbl: 'K (19)' },
        { x: 180, y: 124, lbl: 'Co (27)' },
        { x: 202, y: 110, lbl: 'Ni (28)' },
      ].map((pt) => (
        <g key={pt.lbl}>
          <circle cx={pt.x} cy={pt.y} r="4.5" fill={p.amber} />
          <text x={pt.x + 8} y={pt.y + 4} fontSize="10" fill={p.text}>{pt.lbl}</text>
        </g>
      ))}
      <text x="174" y="228" textAnchor="middle" fontSize="11" fill={p.muted}>Atomic Number (Z) →</text>
      <text x="36" y="132" textAnchor="middle" transform="rotate(-90 36 132)" fontSize="11" fill={p.muted}>√ν →</text>

      {/* Right panel: sqrt(nu) vs Atomic Mass Ar */}
      <rect x="332" y="18" width="288" height="224" rx="10" fill={p.card} stroke={p.border} />
      <text x="476" y="38" textAnchor="middle" fontSize="12" fontWeight="bold" fill={p.rose}>Plot vs Atomic Mass Aᵣ [Zig-Zag Inversion]</text>
      <line x1="370" y1="205" x2="600" y2="205" stroke={p.axis} strokeWidth="1.5" />
      <line x1="370" y1="54" x2="370" y2="205" stroke={p.axis} strokeWidth="1.5" />
      <polyline points="384,186 430,156 418,168 492,118 478,132 558,74 544,86" fill="none" stroke={p.rose} strokeWidth="2.4" strokeDasharray="5 3" />
      {[
        { x: 430, y: 156, lbl: 'Ar (39.95)' },
        { x: 418, y: 168, lbl: 'K (39.10)' },
        { x: 492, y: 118, lbl: 'Co (58.93)' },
        { x: 478, y: 132, lbl: 'Ni (58.69)' },
      ].map((pt, i) => (
        <g key={pt.lbl}>
          <circle cx={pt.x} cy={pt.y} r="4" fill={p.rose} />
          <text x={pt.x + (i % 2 === 0 ? 8 : -8)} y={pt.y + (i % 2 === 0 ? -6 : 12)} textAnchor={i % 2 === 0 ? 'start' : 'end'} fontSize="9.5" fill={p.text}>{pt.lbl}</text>
        </g>
      ))}
      <text x="485" y="228" textAnchor="middle" fontSize="11" fill={p.muted}>Atomic Weight (Aᵣ) →</text>
    </svg>
  );
};

// 3. Modern Long Form Periodic Table Block Skeleton
export const ModernPeriodicSkeletonSVG: React.FC = () => {
  const p = useDiagramPalette();
  const cellW = 28;
  const cellH = 22;
  const startX = 48;
  const startY = 36;
  const blockColor = (grp: number, per: number) => {
    if (per === 1 && grp === 18) return p.amber; // He electronically s, Group 18
    if (grp <= 2) return p.amber;
    if (grp >= 13) return p.cyan;
    return p.emerald;
  };
  return (
    <svg viewBox="0 0 600 285" className="w-full h-auto block" role="img" aria-label="Modern 18-group periodic table skeleton showing s, p, d, and f blocks">
      <rect x="0" y="0" width="600" height="285" rx="12" fill={p.bg} />
      <text x="300" y="20" textAnchor="middle" fontSize="12.5" fontWeight="bold" fill={p.text}>Long Form Periodic Table (7 Periods × 18 Groups + Detached f-Block)</text>

      {/* Group labels */}
      {Array.from({ length: 18 }, (_, i) => i + 1).map((g) => (
        <text key={g} x={startX + (g - 1) * cellW + cellW / 2} y={32} textAnchor="middle" fontSize="8.5" fill={p.muted}>
          {g}
        </text>
      ))}

      {/* Period labels & main grid */}
      {[1, 2, 3, 4, 5, 6, 7].map((per) => (
        <g key={per}>
          <text x="34" y={startY + (per - 1) * cellH + 14} textAnchor="end" fontSize="10" fontWeight="bold" fill={p.axis}>
            P{per}
          </text>
          {Array.from({ length: 18 }, (_, i) => i + 1).map((grp) => {
            if (per === 1 && grp > 1 && grp < 18) return null;
            if ((per === 2 || per === 3) && grp > 2 && grp < 13) return null;
            const col = blockColor(grp, per);
            const isHe = per === 1 && grp === 18;
            const isFAnchor = (per === 6 || per === 7) && grp === 3;
            return (
              <g key={`${per}-${grp}`}>
                <rect
                  x={startX + (grp - 1) * cellW + 1}
                  y={startY + (per - 1) * cellH + 1}
                  width={cellW - 2}
                  height={cellH - 2}
                  rx="3"
                  fill={isFAnchor ? p.violet : col}
                  fillOpacity={0.22}
                  stroke={isFAnchor ? p.violet : col}
                  strokeWidth="1"
                />
                {isHe && <text x={startX + 17 * cellW + 14} y={startY + 14} textAnchor="middle" fontSize="8" fontWeight="bold" fill={p.amber}>He*</text>}
                {isFAnchor && <text x={startX + 2 * cellW + 14} y={startY + (per - 1) * cellH + 14} textAnchor="middle" fontSize="7.5" fontWeight="bold" fill={p.violet}>{per === 6 ? '57–71' : '89–103'}</text>}
              </g>
            );
          })}
        </g>
      ))}

      {/* Block bracket annotations */}
      <text x={startX + cellW} y={startY + 18} fontSize="10" fontWeight="bold" fill={p.amber}>s-block (Groups 1–2)</text>
      <text x={startX + 7.5 * cellW} y={startY + 2 * cellH + 18} textAnchor="middle" fontSize="10.5" fontWeight="bold" fill={p.emerald}>d-block (Transition · Groups 3–12)</text>
      <text x={startX + 15.5 * cellW} y={startY + 18} textAnchor="middle" fontSize="10" fontWeight="bold" fill={p.cyan}>p-block (13–18)</text>

      {/* Detached f-block */}
      {[
        { label: '4f Lanthanoids (Ce 58 → Lu 71, 14 elements; La 57 anchor)', y: 208 },
        { label: '5f Actinoids (Th 90 → Lr 103, 14 elements; Ac 89 anchor)', y: 234 },
      ].map((row) => (
        <g key={row.label}>
          <rect x={startX + 2.5 * cellW} y={row.y} width={14 * cellW} height="20" rx="4" fill={p.violet} fillOpacity="0.2" stroke={p.violet} />
          <text x={startX + 9.5 * cellW} y={row.y + 13.5} textAnchor="middle" fontSize="10" fontWeight="bold" fill={p.violet}>
            {row.label}
          </text>
        </g>
      ))}

      <text x="300" y="274" textAnchor="middle" fontSize="9.5" fill={p.muted}>
        *He (1s²) is electronically s-block but chemically Group 18 (closed valence shell) · Metalloids B–Si–Ge–As–Sb–Te border staircase in p-block
      </text>
    </svg>
  );
};

// 4. Diagonal Relationship Matrix
export const DiagonalRelationshipMatrixSVG: React.FC = () => {
  const p = useDiagramPalette();
  const pairs = [
    { x: 64, p2: 'Li', g2: 'Grp 1', p3: 'Na', xNext: 184, p3Next: 'Mg', note: 'Li ↔ Mg (Δχ = 0.33)' },
    { x: 184, p2: 'Be', g2: 'Grp 2', p3: 'Mg', xNext: 304, p3Next: 'Al', note: 'Be ↔ Al (Amphoteric)' },
    { x: 304, p2: 'B', g2: 'Grp 13', p3: 'Al', xNext: 424, p3Next: 'Si', note: 'B ↔ Si (Acidic oxides)' },
  ];
  return (
    <svg viewBox="0 0 600 220" className="w-full h-auto block" role="img" aria-label="Diagonal relationships Li-Mg, Be-Al, B-Si between Period 2 and Period 3">
      <rect x="0" y="0" width="600" height="220" rx="12" fill={p.bg} />
      <text x="300" y="24" textAnchor="middle" fontSize="12.5" fontWeight="bold" fill={p.text}>
        Diagonal Relationship (Similar Polarizing Power q/r² &amp; Electronegativity)
      </text>

      {[
        { sym: 'Li', x: 64, y: 58, col: p.amber },
        { sym: 'Be', x: 184, y: 58, col: p.cyan },
        { sym: 'B', x: 304, y: 58, col: p.emerald },
        { sym: 'C', x: 424, y: 58, col: p.muted },
      ].map((n) => (
        <g key={n.sym}>
          <rect x={n.x} y={n.y} width="76" height="40" rx="8" fill={p.card} stroke={n.col} strokeWidth="2" />
          <text x={n.x + 38} y={n.y + 25} textAnchor="middle" fontSize="14" fontWeight="bold" fill={n.col}>{n.sym} (P2)</text>
        </g>
      ))}

      {[
        { sym: 'Na', x: 64, y: 148, col: p.muted },
        { sym: 'Mg', x: 184, y: 148, col: p.amber },
        { sym: 'Al', x: 304, y: 148, col: p.cyan },
        { sym: 'Si', x: 424, y: 148, col: p.emerald },
      ].map((n) => (
        <g key={n.sym}>
          <rect x={n.x} y={n.y} width="76" height="40" rx="8" fill={p.card} stroke={n.col} strokeWidth="2" />
          <text x={n.x + 38} y={n.y + 25} textAnchor="middle" fontSize="14" fontWeight="bold" fill={n.col}>{n.sym} (P3)</text>
        </g>
      ))}

      <defs>
        <marker id="ch3-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L0,6 L6,3 z" fill={p.rose} />
        </marker>
      </defs>

      {pairs.map((pr) => (
        <g key={pr.note}>
          <line x1={pr.x + 68} y1="98" x2={pr.xNext + 10} y2="148" stroke={p.rose} strokeWidth="2.5" markerEnd="url(#ch3-arrow)" />
          <rect x={pr.x + 28} y="112" width="110" height="18" rx="4" fill={p.bg} />
          <text x={pr.x + 83} y="124" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill={p.rose}>{pr.note}</text>
        </g>
      ))}

      <text x="536" y="84" textAnchor="middle" fontSize="10" fill={p.cyan}>Across →</text>
      <text x="536" y="99" textAnchor="middle" fontSize="9.5" fill={p.muted}>Radius ↓, χ ↑</text>
      <text x="536" y="156" textAnchor="middle" fontSize="10" fill={p.emerald}>Down ↓</text>
      <text x="536" y="171" textAnchor="middle" fontSize="9.5" fill={p.muted}>Radius ↑, χ ↓</text>
      <text x="300" y="206" textAnchor="middle" fontSize="10" fill={p.muted}>
        Diagonal move cancels size &amp; electronegativity changes ⇒ Li≈Mg, Be≈Al, B≈Si chemical behaviour!
      </text>
    </svg>
  );
};

// 5. Subshell Filling Sequence Explaining Period Magic Numbers 2, 8, 8, 18, 18, 32, 32
export const SubshellFillingOrderSVG: React.FC = () => {
  const p = useDiagramPalette();
  const rows = [
    { per: 'Period 1', seq: '1s', cap: '2', span: 'H (1) → He (2)', col: p.amber },
    { per: 'Period 2', seq: '2s → 2p', cap: '8', span: 'Li (3) → Ne (10)', col: p.cyan },
    { per: 'Period 3', seq: '3s → 3p', cap: '8', span: 'Na (11) → Ar (18)', col: p.cyan },
    { per: 'Period 4', seq: '4s → 3d → 4p', cap: '18', span: 'K (19) → Kr (36)', col: p.emerald },
    { per: 'Period 5', seq: '5s → 4d → 5p', cap: '18', span: 'Rb (37) → Xe (54)', col: p.emerald },
    { per: 'Period 6', seq: '6s → 4f → 5d → 6p', cap: '32', span: 'Cs (55) → Rn (86)', col: p.violet },
    { per: 'Period 7', seq: '7s → 5f → 6d → 7p', cap: '32', span: 'Fr (87) → Og (118)', col: p.violet },
  ];
  return (
    <svg viewBox="0 0 600 250" className="w-full h-auto block" role="img" aria-label="Period capacities derived from Madelung subshell filling sequence ns, (n-2)f, (n-1)d, np">
      <rect x="0" y="0" width="600" height="250" rx="12" fill={p.bg} />
      <text x="300" y="22" textAnchor="middle" fontSize="12.5" fontWeight="bold" fill={p.text}>
        Why Period Lengths Are 2, 8, 8, 18, 18, 32, 32: nₛ → (n−2)f → (n−1)d → nₚ
      </text>
      {rows.map((r, idx) => {
        const y = 36 + idx * 29;
        const barW = (Number(r.cap) / 32) * 260;
        return (
          <g key={r.per}>
            <text x="20" y={y + 17} fontSize="11" fontWeight="bold" fill={p.text}>{r.per}</text>
            <rect x="92" y={y + 3} width={barW} height="20" rx="5" fill={r.col} fillOpacity="0.24" stroke={r.col} />
            <text x="102" y={y + 17} fontSize="10.5" fontWeight="bold" fill={r.col}>{r.seq}</text>
            <text x="366" y={y + 17} fontSize="11" fontWeight="bold" fill={p.amber}>{r.cap} e⁻</text>
            <text x="424" y={y + 17} fontSize="10.5" fill={p.muted}>{r.span}</text>
          </g>
        );
      })}
    </svg>
  );
};

// 6. Shielding & Orbital Penetration vs Z_eff
export const ShieldingAndZeffSVG: React.FC = () => {
  const p = useDiagramPalette();
  return (
    <svg viewBox="0 0 620 230" className="w-full h-auto block" role="img" aria-label="Shielding by inner core shells versus poor screening by diffuse d and f electrons">
      <rect x="0" y="0" width="620" height="230" rx="12" fill={p.bg} />
      {/* Left: Shell Screening */}
      <rect x="16" y="16" width="286" height="198" rx="10" fill={p.card} stroke={p.border} />
      <text x="159" y="36" textAnchor="middle" fontSize="11.5" fontWeight="bold" fill={p.cyan}>Core Shielding (S) vs Nuclear Pull (+Ze)</text>
      <circle cx="110" cy="122" r="72" fill="none" stroke={p.cyan} strokeWidth="1.8" strokeDasharray="5 3" />
      <circle cx="110" cy="122" r="46" fill={p.emerald} fillOpacity="0.14" stroke={p.emerald} strokeWidth="2" />
      <circle cx="110" cy="122" r="24" fill={p.amber} fillOpacity="0.22" stroke={p.amber} strokeWidth="2" />
      <circle cx="110" cy="122" r="10" fill={p.rose} />
      <text x="110" y="125" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#ffffff">+Z</text>
      <circle cx="182" cy="122" r="5" fill={p.cyan} />
      <text x="192" y="114" fontSize="10" fontWeight="bold" fill={p.cyan}>Valence e⁻</text>
      <text x="192" y="130" fontSize="10" fontWeight="bold" fill={p.text}>Z_eff = Z − σ</text>
      <text x="192" y="148" fontSize="9.5" fill={p.muted}>Core e⁻ (σ≈0.85–1)</text>
      <text x="192" y="162" fontSize="9.5" fill={p.muted}>Same shell (σ≈0.35)</text>

      {/* Right: Penetration Order s > p > d > f */}
      <rect x="318" y="16" width="286" height="198" rx="10" fill={p.card} stroke={p.border} />
      <text x="461" y="36" textAnchor="middle" fontSize="11.5" fontWeight="bold" fill={p.amber}>Orbital Penetration: s &gt; p &gt; d &gt; f</text>
      {[
        { lbl: 'ns (Sharp inner peaks)', w: 122, col: p.amber, note: 'Strongest Z_eff · Tightest' },
        { lbl: 'np (Moderate reach)', w: 96, col: p.cyan, note: 'Shielded by ns' },
        { lbl: 'nd (Diffuse · Weak)', w: 64, col: p.emerald, note: 'Poor screening → d-contraction' },
        { lbl: 'nf (Very diffuse)', w: 40, col: p.violet, note: 'Poorest screening → Ln contraction' },
      ].map((b, i) => {
        const y = 56 + i * 38;
        return (
          <g key={b.lbl}>
            <text x="334" y={y + 10} fontSize="10" fontWeight="bold" fill={p.text}>{b.lbl}</text>
            <rect x="334" y={y + 14} width={b.w} height="12" rx="4" fill={b.col} />
            <text x={334 + b.w + 8} y={y + 24} fontSize="9" fill={p.muted}>{b.note}</text>
          </g>
        );
      })}
    </svg>
  );
};

// 7. Covalent vs Metallic vs van der Waals Radii + Isoelectronic Comparison
export const RadiusTypesComparisonSVG: React.FC = () => {
  const p = useDiagramPalette();
  return (
    <svg viewBox="0 0 640 245" className="w-full h-auto block" role="img" aria-label="Comparison of covalent, metallic, and van der Waals radii plus cation contraction and anion expansion">
      <rect x="0" y="0" width="640" height="245" rx="12" fill={p.bg} />
      {/* Covalent */}
      <rect x="16" y="16" width="196" height="145" rx="10" fill={p.card} stroke={p.border} />
      <text x="114" y="35" textAnchor="middle" fontSize="11" fontWeight="bold" fill={p.cyan}>Covalent (r_cov = d/2)</text>
      <circle cx="92" cy="92" r="32" fill={p.cyan} fillOpacity="0.2" stroke={p.cyan} strokeWidth="2" />
      <circle cx="136" cy="92" r="32" fill={p.cyan} fillOpacity="0.2" stroke={p.cyan} strokeWidth="2" />
      <circle cx="92" cy="92" r="3" fill={p.text} />
      <circle cx="136" cy="92" r="3" fill={p.text} />
      <line x1="92" y1="92" x2="136" y2="92" stroke={p.amber} strokeWidth="2" />
      <text x="114" y="144" textAnchor="middle" fontSize="10" fill={p.muted}>Overlapping cloud (Shortest)</text>

      {/* Metallic */}
      <rect x="222" y="16" width="196" height="145" rx="10" fill={p.card} stroke={p.border} />
      <text x="320" y="35" textAnchor="middle" fontSize="11" fontWeight="bold" fill={p.emerald}>Metallic (r_met = d/2)</text>
      <circle cx="290" cy="92" r="30" fill={p.emerald} fillOpacity="0.2" stroke={p.emerald} strokeWidth="2" />
      <circle cx="350" cy="92" r="30" fill={p.emerald} fillOpacity="0.2" stroke={p.emerald} strokeWidth="2" />
      <circle cx="290" cy="92" r="3" fill={p.text} />
      <circle cx="350" cy="92" r="3" fill={p.text} />
      <line x1="290" y1="92" x2="350" y2="92" stroke={p.amber} strokeWidth="2" />
      <text x="320" y="144" textAnchor="middle" fontSize="10" fill={p.muted}>Tangent crystal cores (Medium)</text>

      {/* van der Waals */}
      <rect x="428" y="16" width="196" height="145" rx="10" fill={p.card} stroke={p.border} />
      <text x="526" y="35" textAnchor="middle" fontSize="11" fontWeight="bold" fill={p.rose}>van der Waals (r_vdW)</text>
      <circle cx="486" cy="92" r="30" fill="none" stroke={p.rose} strokeWidth="1.8" strokeDasharray="4 3" />
      <circle cx="566" cy="92" r="30" fill="none" stroke={p.rose} strokeWidth="1.8" strokeDasharray="4 3" />
      <circle cx="486" cy="92" r="14" fill={p.cyan} fillOpacity="0.25" stroke={p.cyan} />
      <circle cx="566" cy="92" r="14" fill={p.cyan} fillOpacity="0.25" stroke={p.cyan} />
      <line x1="486" y1="92" x2="566" y2="92" stroke={p.amber} strokeWidth="2" />
      <text x="526" y="144" textAnchor="middle" fontSize="10" fill={p.muted}>Non-bonded contact (Largest!)</text>

      {/* Bottom bar: Order & Ionic */}
      <rect x="16" y="172" width="608" height="60" rx="10" fill={p.card} stroke={p.border} />
      <text x="320" y="194" textAnchor="middle" fontSize="11.5" fontWeight="bold" fill={p.amber}>
        r_vdW (Noble gas jumps!) &gt; r_metallic &gt; r_covalent   |   Same Element: r(X⁻) &gt; r(X) &gt; r(X⁺) &gt; r(X²⁺)
      </text>
      <text x="320" y="216" textAnchor="middle" fontSize="10.5" fill={p.text}>
        Isoelectronic (10 e⁻): N³⁻ (171 pm) &gt; O²⁻ (140 pm) &gt; F⁻ (133 pm) &gt; Na⁺ (102 pm) &gt; Mg²⁺ (72 pm) &gt; Al³⁺ (54 pm)
      </text>
    </svg>
  );
};

// 8. Ionization Enthalpy & Electron Gain Enthalpy Anomalies
export const IeAndEgHAnomaliesSVG: React.FC = () => {
  const p = useDiagramPalette();
  // True NCERT IE1 values Period 2 (kJ/mol): Li 520, Be 899, B 801, C 1086, N 1402, O 1314, F 1681, Ne 2081
  const pts = [
    { lbl: 'Li', val: 520, x: 46 },
    { lbl: 'Be', val: 899, x: 84, hi: true },
    { lbl: 'B', val: 801, x: 122, dip: true },
    { lbl: 'C', val: 1086, x: 160 },
    { lbl: 'N', val: 1402, x: 198, hi: true },
    { lbl: 'O', val: 1314, x: 236, dip: true },
    { lbl: 'F', val: 1681, x: 274 },
    { lbl: 'Ne', val: 2081, x: 312 },
  ];
  const mapY = (v: number) => 200 - ((v - 300) / 1900) * 145;
  const poly = pts.map((pt) => `${pt.x},${mapY(pt.val).toFixed(1)}`).join(' ');

  return (
    <svg viewBox="0 0 640 245" className="w-full h-auto block" role="img" aria-label="Period 2 ionization enthalpy sawtooth anomalies Be>B and N>O and Cl>F electron gain magnitude">
      <rect x="0" y="0" width="640" height="245" rx="12" fill={p.bg} />
      {/* Left: Period 2 IE1 Sawtooth */}
      <rect x="16" y="14" width="320" height="216" rx="10" fill={p.card} stroke={p.border} />
      <text x="176" y="34" textAnchor="middle" fontSize="11.5" fontWeight="bold" fill={p.cyan}>Period 2 ΔᵢH₁ Sawtooth (kJ/mol)</text>
      <polyline points={poly} fill="none" stroke={p.cyan} strokeWidth="2.5" />
      {pts.map((pt) => {
        const cy = mapY(pt.val);
        return (
          <g key={pt.lbl}>
            <circle cx={pt.x} cy={cy} r="4.5" fill={pt.hi ? p.amber : pt.dip ? p.rose : p.cyan} />
            <text x={pt.x} y={218} textAnchor="middle" fontSize="10" fontWeight="bold" fill={p.text}>{pt.lbl}</text>
            <text x={pt.x} y={cy - 8} textAnchor="middle" fontSize="8.5" fill={pt.hi ? p.amber : pt.dip ? p.rose : p.muted}>{pt.val}</text>
          </g>
        );
      })}
      <text x="176" y="48" textAnchor="middle" fontSize="9.5" fill={p.amber}>Be &gt; B (2s penetration) · N &gt; O (half-filled 2p³)</text>

      {/* Right: Group 17 & Group 16 Exothermic |Δ_egH| Anomalies */}
      <rect x="350" y="14" width="274" height="216" rx="10" fill={p.card} stroke={p.border} />
      <text x="487" y="34" textAnchor="middle" fontSize="11.5" fontWeight="bold" fill={p.emerald}>Exothermic |Δ_egH₁| Anomalies (kJ/mol)</text>
      {[
        { lbl: 'Cl (3p)', val: 349, y: 66, col: p.emerald },
        { lbl: 'F (2p compact!)', val: 328, y: 92, col: p.rose },
        { lbl: 'Br (4p)', val: 325, y: 118, col: p.cyan },
        { lbl: 'I (5p)', val: 295, y: 144, col: p.muted },
        { lbl: 'S (3p)', val: 200, y: 176, col: p.emerald },
        { lbl: 'O (2p least in G16!)', val: 141, y: 202, col: p.rose },
      ].map((b) => (
        <g key={b.lbl}>
          <text x="360" y={b.y + 11} fontSize="9.5" fontWeight="bold" fill={p.text}>{b.lbl}</text>
          <rect x="468" y={b.y} width={(b.val / 360) * 112} height="15" rx="3" fill={b.col} />
          <text x={468 + (b.val / 360) * 112 + 5} y={b.y + 11} fontSize="9.5" fontWeight="bold" fill={b.col}>−{b.val}</text>
        </g>
      ))}
    </svg>
  );
};

// 9. Electronegativity Scale & Heavy p-Block Inert Pair Effect
export const ElectronegativityAndInertPairSVG: React.FC = () => {
  const p = useDiagramPalette();
  return (
    <svg viewBox="0 0 640 230" className="w-full h-auto block" role="img" aria-label="Pauling electronegativity extremes versus inert pair relativistic ns2 stabilization in heavy p-block elements">
      <rect x="0" y="0" width="640" height="230" rx="12" fill={p.bg} />
      {/* Left: Pauling EN highlights */}
      <rect x="16" y="16" width="296" height="198" rx="10" fill={p.card} stroke={p.border} />
      <text x="164" y="36" textAnchor="middle" fontSize="11.5" fontWeight="bold" fill={p.cyan}>Pauling EN Extremes (F &gt; O &gt; Cl ≈ N)</text>
      {[
        { lbl: 'F (max)', v: 4.0, col: p.rose },
        { lbl: 'O', v: 3.44, col: p.amber },
        { lbl: 'Cl', v: 3.16, col: p.emerald },
        { lbl: 'N', v: 3.04, col: p.cyan },
        { lbl: 'C', v: 2.55, col: p.violet },
        { lbl: 'H', v: 2.20, col: p.muted },
        { lbl: 'Cs / Fr', v: 0.79, col: p.muted },
      ].map((row, idx) => {
        const y = 52 + idx * 22;
        return (
          <g key={row.lbl}>
            <text x="28" y={y + 11} fontSize="10" fontWeight="bold" fill={p.text}>{row.lbl}</text>
            <rect x="92" y={y} width={(row.v / 4.0) * 165} height="13" rx="3" fill={row.col} />
            <text x={92 + (row.v / 4.0) * 165 + 6} y={y + 11} fontSize="10" fontWeight="bold" fill={row.col}>{row.v.toFixed(2)}</text>
          </g>
        );
      })}

      {/* Right: Inert Pair Effect */}
      <rect x="328" y="16" width="296" height="198" rx="10" fill={p.card} stroke={p.border} />
      <text x="476" y="36" textAnchor="middle" fontSize="11.5" fontWeight="bold" fill={p.amber}>Inert Pair Effect (Heavy p-Block)</text>
      <text x="476" y="56" textAnchor="middle" fontSize="10" fill={p.muted}>Poor 4f/5d shielding → 6s² strongly bound → reluctant to ionize</text>
      {[
        { g: 'Group 13', hi: 'Al³⁺, Ga³⁺, In³⁺', lo: 'Tl⁺ > Tl³⁺', y: 80 },
        { g: 'Group 14', hi: 'C, Si, Ge⁴⁺, Sn⁴⁺', lo: 'Pb²⁺ > Pb⁴⁺ (PbO₂ strong oxidant)', y: 120 },
        { g: 'Group 15', hi: 'N, P, As⁵⁺, Sb⁵⁺', lo: 'Bi³⁺ > Bi⁵⁺ (BiF₅/NaBiO₃ oxidant)', y: 160 },
      ].map((r) => (
        <g key={r.g}>
          <rect x="342" y={r.y} width="268" height="30" rx="6" fill={p.bg} stroke={p.border} />
          <text x="352" y={r.y + 19} fontSize="10" fontWeight="bold" fill={p.cyan}>{r.g}</text>
          <text x="415" y={r.y + 19} fontSize="9.5" fill={p.rose}>{r.lo}</text>
        </g>
      ))}
      <text x="476" y="206" textAnchor="middle" fontSize="9.5" fill={p.emerald}>Lower state = GroupValency − 2 gains stability down the group</text>
    </svg>
  );
};

// 10. Oxide Acid-Base-Amphoteric-Neutral Spectrum
export const OxideAcidBaseSpectrumSVG: React.FC = () => {
  const p = useDiagramPalette();
  const oxides = [
    { ox: 'Na₂O', type: 'Strong Base', ph: 'NaOH', col: p.cyan },
    { ox: 'MgO', type: 'Basic', ph: 'Mg(OH)₂', col: p.cyan },
    { ox: 'Al₂O₃', type: 'Amphoteric', ph: 'H⁺ & OH⁻', col: p.amber },
    { ox: 'SiO₂', type: 'Weak Acid', ph: 'Silicates', col: p.rose },
    { ox: 'P₄O₁₀', type: 'Acidic', ph: 'H₃PO₄', col: p.rose },
    { ox: 'SO₃', type: 'Strong Acid', ph: 'H₂SO₄', col: p.rose },
    { ox: 'Cl₂O₇', type: 'Strongest', ph: 'HClO₄', col: p.rose },
  ];
  return (
    <svg viewBox="0 0 640 215" className="w-full h-auto block" role="img" aria-label="Period 3 oxides transition from basic Na2O through amphoteric Al2O3 to strongly acidic Cl2O7">
      <rect x="0" y="0" width="640" height="215" rx="12" fill={p.bg} />
      <text x="320" y="22" textAnchor="middle" fontSize="12.5" fontWeight="bold" fill={p.text}>
        Period 3 Oxide Ladder: Basic → Amphoteric → Acidic (Metallic → Non-Metallic Character)
      </text>

      {oxides.map((o, idx) => {
        const x = 18 + idx * 88;
        return (
          <g key={o.ox}>
            <rect x={x} y="42" width="80" height="92" rx="8" fill={o.col} fillOpacity="0.16" stroke={o.col} strokeWidth="1.8" />
            <text x={x + 40} y="68" textAnchor="middle" fontSize="13.5" fontWeight="bold" fill={o.col}>{o.ox}</text>
            <text x={x + 40} y="92" textAnchor="middle" fontSize="10" fontWeight="bold" fill={p.text}>{o.type}</text>
            <text x={x + 40} y="116" textAnchor="middle" fontSize="9.5" fill={p.muted}>{o.ph}</text>
          </g>
        );
      })}

      <rect x="18" y="148" width="608" height="52" rx="8" fill={p.card} stroke={p.border} />
      <text x="322" y="168" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill={p.amber}>
        Amphoteric Oxides (Exam Must-Know): BeO, Al₂O₃, Ga₂O₃, ZnO, SnO, SnO₂, PbO, PbO₂, Cr₂O₃, As₂O₃, Sb₂O₃
      </text>
      <text x="322" y="188" textAnchor="middle" fontSize="10.5" fill={p.emerald}>
        Neutral Oxides: CO, NO, N₂O (and H₂O)   |   Same Element Trend: MnO (Basic) &lt; MnO₂ (Amphoteric) &lt; Mn₂O₇ (Acidic)
      </text>
    </svg>
  );
};

export const CHAPTER_3_DIAGRAMS: Record<string, React.ReactNode> = {
  'lothar-meyer-curve': <LotharMeyerCurveSVG />,
  'moseley-xray-law': <MoseleyXrayLawSVG />,
  'modern-periodic-skeleton': <ModernPeriodicSkeletonSVG />,
  'diagonal-relationship-matrix': <DiagonalRelationshipMatrixSVG />,
  'subshell-filling-order': <SubshellFillingOrderSVG />,
  'shielding-and-zeff': <ShieldingAndZeffSVG />,
  'radius-types-comparison': <RadiusTypesComparisonSVG />,
  'ie-and-egh-anomalies': <IeAndEgHAnomaliesSVG />,
  'electronegativity-and-inert-pair': <ElectronegativityAndInertPairSVG />,
  'oxide-acid-base-spectrum': <OxideAcidBaseSpectrumSVG />,
};

export function renderChapter3Diagram(key: string): React.ReactNode {
  return CHAPTER_3_DIAGRAMS[key] ?? null;
}
