import React from 'react';
import { useSafeIsLight } from '../../../../shared/chem-revision/ChemMathView';
import {
  FIRST_SERIES_PHYSICAL_DATA,
  CONGENERS_4D_5D_COMPARE,
  LANTHANOID_SERIES,
} from '../../../dAndFBlockEngine';

function useDiagramPalette() {
  const isLight = useSafeIsLight();
  return {
    isLight,
    bg: isLight ? '#f8fafc' : '#050814',
    card: isLight ? '#ffffff' : '#0a1026',
    cardAlt: isLight ? '#f1f5f9' : '#0d1533',
    border: isLight ? '#cbd5e1' : 'rgba(255,255,255,0.16)',
    axis: isLight ? '#334155' : '#94a3b8',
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

// 1. Periodic Table Position & Transition Definition Map
export const TransitionBlockMapSVG: React.FC = () => {
  const p = useDiagramPalette();
  const rows = [
    { series: '3d (Period 4)', cols: 'Sc(21) → Ti → V → Cr → Mn → Fe → Co → Ni → Cu(29)', grp12: 'Zn(30)', accent: p.cyan },
    { series: '4d (Period 5)', cols: 'Y(39) → Zr → Nb → Mo → Tc → Ru → Rh → Pd → Ag(47)', grp12: 'Cd(48)', accent: p.emerald },
    { series: '5d (Period 6)', cols: 'La(57)* · Hf(72) → Ta → W → Re → Os → Ir → Pt → Au(79)', grp12: 'Hg(80)', accent: p.violet },
    { series: '6d (Period 7)', cols: 'Ac(89)* · Rf(104) → Db → Sg → Bh → Hs → Mt → Ds → Rg(111)', grp12: 'Cn(112)', accent: p.amber },
  ];
  return (
    <svg viewBox="0 0 640 280" className="w-full h-auto block" role="img" aria-label="d-block Groups 3 to 12 and f-block inner transition series map">
      <rect x="0" y="0" width="640" height="280" rx="12" fill={p.bg} />
      <text x="320" y="22" textAnchor="middle" fontSize="12" fontWeight="bold" fill={p.text}>
        Periodic Position: d-Block (Groups 3–12) vs True Transition (3–11) vs f-Block
      </text>

      {/* Column group headers */}
      <rect x="16" y="34" width="104" height="22" rx="6" fill={p.card} stroke={p.border} />
      <text x="68" y="49" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill={p.muted}>Series (Period)</text>

      <rect x="128" y="34" width="388" height="22" rx="6" fill={p.card} stroke={p.emerald} />
      <text x="322" y="49" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill={p.emerald}>
        Groups 3–11: True Transition Elements (incomplete d in atom OR ion)
      </text>

      <rect x="524" y="34" width="100" height="22" rx="6" fill={p.card} stroke={p.amber} />
      <text x="574" y="49" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill={p.amber}>
        Group 12 (d¹⁰)
      </text>

      {rows.map((r, idx) => {
        const y = 64 + idx * 32;
        return (
          <g key={r.series}>
            <rect x="16" y={y} width="104" height="26" rx="6" fill={p.cardAlt} stroke={p.border} />
            <text x="68" y={y + 16} textAnchor="middle" fontSize="9.5" fontWeight="bold" fill={r.accent}>{r.series}</text>

            <rect x="128" y={y} width="388" height="26" rx="6" fill={p.card} stroke={p.border} />
            <text x="322" y={y + 16} textAnchor="middle" fontSize="9.5" fontFamily="monospace" fill={p.text}>{r.cols}</text>

            <rect x="524" y={y} width="100" height="26" rx="6" fill={p.cardAlt} stroke={p.amber} />
            <text x="574" y={y + 16} textAnchor="middle" fontSize="9.5" fontWeight="bold" fontFamily="monospace" fill={p.amber}>{r.grp12}</text>
          </g>
        );
      })}

      {/* f-Block rows */}
      <rect x="16" y="198" width="608" height="32" rx="8" fill={p.card} stroke={p.violet} />
      <text x="30" y="218" fontSize="10" fontWeight="bold" fill={p.violet}>4f Lanthanoids (Period 6, Grp 3):</text>
      <text x="220" y="218" fontSize="9.5" fontFamily="monospace" fill={p.text}>Ce(58) → Pr → Nd → Pm → Sm → Eu → Gd → Tb → Dy → Ho → Er → Tm → Yb → Lu(71)</text>

      <rect x="16" y="236" width="608" height="32" rx="8" fill={p.card} stroke={p.orange} />
      <text x="30" y="256" fontSize="10" fontWeight="bold" fill={p.orange}>5f Actinoids (Period 7, Grp 3):</text>
      <text x="220" y="256" fontSize="9.5" fontFamily="monospace" fill={p.text}>Th(90) → Pa → U → Np → Pu → Am → Cm → Bk → Cf → Es → Fm → Md → No → Lr(103)</text>
    </svg>
  );
};

// 2. 3d Electronic Anomalies (Cr, Cu) & 4s-Before-3d Ionization Rule
export const ElectronicAnomalyDiagramSVG: React.FC = () => {
  const p = useDiagramPalette();
  const drawSpinBoxes = (x0: number, y0: number, dCount: number, sCount: number, accent: string) => (
    <g>
      {[0, 1, 2, 3, 4].map((boxIdx) => {
        const x = x0 + boxIdx * 28;
        const up = dCount > boxIdx;
        const down = dCount > boxIdx + 5;
        return (
          <g key={boxIdx}>
            <rect x={x} y={y0} width="24" height="26" rx="4" fill={p.bg} stroke={accent} strokeWidth="1.4" />
            <text x={x + 8} y={y0 + 17} fontSize="12" fontWeight="bold" fill={up ? accent : p.grid}>{up ? '↑' : '·'}</text>
            <text x={x + 15} y={y0 + 17} fontSize="12" fontWeight="bold" fill={down ? p.rose : p.grid}>{down ? '↓' : ''}</text>
          </g>
        );
      })}
      <text x={x0 + 68} y={y0 + 40} textAnchor="middle" fontSize="9" fill={p.muted}>3d orbitals (5 boxes)</text>

      {/* 4s box */}
      <rect x={x0 + 152} y={y0} width="28" height="26" rx="4" fill={p.bg} stroke={p.amber} strokeWidth="1.5" />
      <text x={x0 + 161} y={y0 + 17} fontSize="12" fontWeight="bold" fill={sCount >= 1 ? p.amber : p.grid}>{sCount >= 1 ? '↑' : '·'}</text>
      <text x={x0 + 169} y={y0 + 17} fontSize="12" fontWeight="bold" fill={sCount >= 2 ? p.rose : p.grid}>{sCount >= 2 ? '↓' : ''}</text>
      <text x={x0 + 166} y={y0 + 40} textAnchor="middle" fontSize="9" fill={p.amber}>4s</text>
    </g>
  );

  return (
    <svg viewBox="0 0 640 245" className="w-full h-auto block" role="img" aria-label="Chromium and Copper half and full d subshell ground state anomalies and 4s ionization order">
      <rect x="0" y="0" width="640" height="245" rx="12" fill={p.bg} />
      <text x="320" y="22" textAnchor="middle" fontSize="12" fontWeight="bold" fill={p.text}>
        3d Configuration Anomalies (Cr, Cu) &amp; Mandatory 4s-Before-3d Ionization Rule
      </text>

      {/* Cr Card */}
      <rect x="16" y="34" width="296" height="118" rx="10" fill={p.card} stroke={p.cyan} />
      <text x="30" y="54" fontSize="11" fontWeight="bold" fill={p.cyan}>Cr (Z = 24): Observed [Ar] 3d⁵ 4s¹</text>
      <text x="30" y="69" fontSize="9.5" fill={p.muted}>Max 10 parallel pairs (½ × 5 × 4 = 10 exchange pairs)</text>
      {drawSpinBoxes(42, 82, 5, 1, p.cyan)}

      {/* Cu Card */}
      <rect x="328" y="34" width="296" height="118" rx="10" fill={p.card} stroke={p.emerald} />
      <text x="342" y="54" fontSize="11" fontWeight="bold" fill={p.emerald}>Cu (Z = 29): Observed [Ar] 3d¹⁰ 4s¹</text>
      <text x="342" y="69" fontSize="9.5" fill={p.muted}>Symmetric 3d¹⁰ core lowers pairing cost vs 3d⁹ 4s²</text>
      {drawSpinBoxes(354, 82, 10, 1, p.emerald)}

      {/* Bottom Ionization Rule Banner */}
      <rect x="16" y="164" width="608" height="68" rx="10" fill={p.cardAlt} stroke={p.amber} />
      <text x="30" y="184" fontSize="10.5" fontWeight="bold" fill={p.amber}>
        Crucial Cation Rule: 4s Electrons Are ALWAYS Ionized Before 3d (Due to Z_eff Stabilization of Filled 3d)
      </text>
      <text x="30" y="203" fontSize="10" fontFamily="monospace" fill={p.text}>
        Fe ([Ar] 3d⁶ 4s²)  →  Fe²⁺ ([Ar] 3d⁶, n = 4)  →  Fe³⁺ ([Ar] 3d⁵, n = 5, half-filled!)
      </text>
      <text x="30" y="220" fontSize="10" fontFamily="monospace" fill={p.text}>
        Cu ([Ar] 3d¹⁰ 4s¹) →  Cu⁺ ([Ar] 3d¹⁰, n = 0) →  Cu²⁺ ([Ar] 3d⁹, n = 1, paramag. + blue)
      </text>
    </svg>
  );
};

// 3. Metallic Radii (3d) + 4d/5d Lanthanoid Contraction Twins
export const RadiiLanthanoidTwinPlotSVG: React.FC = () => {
  const p = useDiagramPalette();
  const minX = 54;
  const maxX = 400;
  const minY = 175; // corresponds to 118 pm
  const maxY = 48;  // corresponds to 170 pm
  const mapX = (idx: number) => minX + (idx / 9) * (maxX - minX);
  const mapY = (pm: number) => minY - ((pm - 118) / (170 - 118)) * (minY - maxY);

  const pts = FIRST_SERIES_PHYSICAL_DATA.map((d, i) => `${mapX(i).toFixed(1)},${mapY(d.metallicRadiusPm).toFixed(1)}`).join(' ');

  return (
    <svg viewBox="0 0 640 245" className="w-full h-auto block" role="img" aria-label="3d metallic radii contraction and 4d versus 5d size twinning due to lanthanoid contraction">
      <rect x="0" y="0" width="640" height="245" rx="12" fill={p.bg} />
      <text x="320" y="22" textAnchor="middle" fontSize="12" fontWeight="bold" fill={p.text}>
        Metallic Radii Across 3d Series (pm) &amp; 4d ≈ 5d Lanthanoid Contraction Twins
      </text>

      {/* Left Plot Box */}
      <rect x="16" y="34" width="404" height="196" rx="10" fill={p.card} stroke={p.border} />
      {[125, 140, 155, 165].map((tick) => {
        const ty = mapY(tick);
        return (
          <g key={tick}>
            <line x1={minX} y1={ty} x2={maxX} y2={ty} stroke={p.grid} strokeDasharray="3 3" />
            <text x={minX - 6} y={ty + 3} textAnchor="end" fontSize="8.5" fill={p.muted}>{tick}</text>
          </g>
        );
      })}
      <polyline points={pts} fill="none" stroke={p.cyan} strokeWidth="2.4" />
      {FIRST_SERIES_PHYSICAL_DATA.map((d, i) => {
        const cx = mapX(i);
        const cy = mapY(d.metallicRadiusPm);
        const isSpike = d.symbol === 'Mn' || d.symbol === 'Cu' || d.symbol === 'Zn';
        return (
          <g key={d.symbol}>
            <circle cx={cx} cy={cy} r="4" fill={isSpike ? p.amber : p.cyan} stroke={p.bg} strokeWidth="1.2" />
            <text x={cx} y={cy - 7} textAnchor="middle" fontSize="8.5" fontWeight="bold" fill={isSpike ? p.amber : p.text}>
              {d.metallicRadiusPm}
            </text>
            <text x={cx} y="205" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill={p.text}>{d.symbol}</text>
          </g>
        );
      })}
      <text x="228" y="222" textAnchor="middle" fontSize="8.5" fill={p.muted}>
        Steep drop Sc→Cr; plateau Fe–Co–Ni; jump Mn (weak e⁻ delocalization) &amp; Cu/Zn (filled d¹⁰ repulsion)
      </text>

      {/* Right Twin Comparison Card */}
      <rect x="430" y="34" width="194" height="196" rx="10" fill={p.card} stroke={p.violet} />
      <text x="527" y="54" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill={p.violet}>4d vs 5d Twin Pairs</text>
      <text x="527" y="68" textAnchor="middle" fontSize="8.5" fill={p.muted}>Intervening 4f¹⁴ shielding failure</text>

      {CONGENERS_4D_5D_COMPARE.map((pair, i) => {
        const py = 82 + i * 48;
        return (
          <g key={pair.label}>
            <rect x="440" y={py} width="174" height="40" rx="7" fill={p.cardAlt} stroke={p.border} />
            <text x="527" y={py + 14} textAnchor="middle" fontSize="9.5" fontWeight="bold" fill={p.text}>{pair.label}</text>
            <text x="527" y={py + 29} textAnchor="middle" fontSize="9" fontFamily="monospace" fill={p.emerald}>
              r: {pair.r4dPm} ≈ {pair.r5dPm} pm ({pair.ion4d.split(' ')[1].replace('(', '')})
            </text>
          </g>
        );
      })}
    </svg>
  );
};

// 4. Enthalpy of Atomization & Melting Point M-Curve across 3d Series
export const MeltingAtomizationCurveSVG: React.FC = () => {
  const p = useDiagramPalette();
  const minX = 60;
  const maxX = 602;
  const baseY = 195;
  const topY = 50;
  const mapX = (i: number) => minX + (i / 9) * (maxX - minX);
  const mapAh = (val: number) => baseY - (val / 560) * (baseY - topY);
  const mapMp = (val: number) => baseY - (val / 2400) * (baseY - topY);

  const ahPts = FIRST_SERIES_PHYSICAL_DATA.map((d, i) => `${mapX(i).toFixed(1)},${mapAh(d.atomizationKjMol).toFixed(1)}`).join(' ');
  const mpPts = FIRST_SERIES_PHYSICAL_DATA.map((d, i) => `${mapX(i).toFixed(1)},${mapMp(d.meltingPointK).toFixed(1)}`).join(' ');

  return (
    <svg viewBox="0 0 640 250" className="w-full h-auto block" role="img" aria-label="Enthalpy of atomization and melting point across first transition series showing Manganese and Zinc dips">
      <rect x="0" y="0" width="640" height="250" rx="12" fill={p.bg} />
      <text x="320" y="22" textAnchor="middle" fontSize="12" fontWeight="bold" fill={p.text}>
        First-Series Cohesion: Enthalpy of Atomization ΔₐH° (kJ/mol) &amp; Melting Point (K)
      </text>

      <rect x="16" y="34" width="608" height="202" rx="10" fill={p.card} stroke={p.border} />

      {/* Legend */}
      <circle cx="48" cy="48" r="4" fill={p.cyan} />
      <text x="58" y="51" fontSize="9.5" fontWeight="bold" fill={p.cyan}>ΔₐH° (kJ/mol)</text>
      <circle cx="170" cy="48" r="4" fill={p.amber} />
      <text x="180" y="51" fontSize="9.5" fontWeight="bold" fill={p.amber}>Melting Point (K)</text>
      <text x="610" y="51" textAnchor="end" fontSize="9" fill={p.rose}>Sharp Mn dip (3d⁵ localized) &amp; Zn drop (3d¹⁰ weak bonds)</text>

      <polyline points={ahPts} fill="none" stroke={p.cyan} strokeWidth="2.4" />
      <polyline points={mpPts} fill="none" stroke={p.amber} strokeWidth="2.2" strokeDasharray="5 3" />

      {FIRST_SERIES_PHYSICAL_DATA.map((d, i) => {
        const cx = mapX(i);
        const yAh = mapAh(d.atomizationKjMol);
        const yMp = mapMp(d.meltingPointK);
        const highlight = d.symbol === 'V' || d.symbol === 'Mn' || d.symbol === 'Zn';
        return (
          <g key={d.symbol}>
            <line x1={cx} y1="62" x2={cx} y2={baseY} stroke={p.grid} />
            <circle cx={cx} cy={yAh} r="3.8" fill={highlight ? p.rose : p.cyan} />
            <circle cx={cx} cy={yMp} r="3.5" fill={p.amber} />
            <text x={cx} y={yAh + (d.symbol === 'Mn' || d.symbol === 'Zn' ? -8 : 13)} textAnchor="middle" fontSize="8" fontFamily="monospace" fill={highlight ? p.rose : p.text}>
              {d.atomizationKjMol}
            </text>
            <text x={cx} y="212" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill={p.text}>{d.symbol}</text>
            <text x={cx} y="226" textAnchor="middle" fontSize="8" fill={p.muted}>{d.meltingPointK}K</text>
          </g>
        );
      })}
    </svg>
  );
};

// 5. 3d Oxidation State Pyramid & Copper E° Exception
export const OxidationStatePyramidSVG: React.FC = () => {
  const p = useDiagramPalette();
  const cols = [
    { el: 'Sc', states: [3], bold: [3] },
    { el: 'Ti', states: [2, 3, 4], bold: [4] },
    { el: 'V', states: [2, 3, 4, 5], bold: [5] },
    { el: 'Cr', states: [2, 3, 4, 5, 6], bold: [3, 6] },
    { el: 'Mn', states: [2, 3, 4, 5, 6, 7], bold: [2, 4, 7] },
    { el: 'Fe', states: [2, 3, 4, 6], bold: [2, 3] },
    { el: 'Co', states: [2, 3, 4], bold: [2, 3] },
    { el: 'Ni', states: [2, 3, 4], bold: [2] },
    { el: 'Cu', states: [1, 2], bold: [2] },
    { el: 'Zn', states: [2], bold: [2] },
  ];
  return (
    <svg viewBox="0 0 640 245" className="w-full h-auto block" role="img" aria-label="Oxidation states pyramid from Scandium to Zinc peaking at Manganese plus 7">
      <rect x="0" y="0" width="640" height="245" rx="12" fill={p.bg} />
      <text x="320" y="22" textAnchor="middle" fontSize="12" fontWeight="bold" fill={p.text}>
        3d Variable Oxidation States (Peak at Mn +7) &amp; Aqueous Ion Chemistry
      </text>

      <rect x="16" y="34" width="608" height="156" rx="10" fill={p.card} stroke={p.border} />
      {cols.map((c, idx) => {
        const cx = 48 + idx * 58;
        return (
          <g key={c.el}>
            <text x={cx} y="52" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill={p.cyan}>{c.el}</text>
            {[7, 6, 5, 4, 3, 2, 1].map((ox, rowIdx) => {
              const has = c.states.includes(ox);
              const isBold = c.bold.includes(ox);
              const y = 62 + rowIdx * 17;
              if (!has) return null;
              return (
                <g key={ox}>
                  <rect x={cx - 18} y={y} width="36" height="14" rx="4" fill={isBold ? (ox >= 6 ? p.rose : p.emerald) : p.cardAlt} stroke={isBold ? 'none' : p.border} />
                  <text x={cx} y={y + 10.5} textAnchor="middle" fontSize="9" fontWeight={isBold ? 'bold' : 'normal'} fill={isBold ? '#ffffff' : p.text}>
                    +{ox}
                  </text>
                </g>
              );
            })}
          </g>
        );
      })}

      {/* Bottom take-home strip */}
      <rect x="16" y="198" width="608" height="36" rx="8" fill={p.cardAlt} stroke={p.amber} />
      <text x="320" y="213" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill={p.amber}>
        Key IAT Trends: Max ox state = (ns + (n−1)d) up to Mn(+7) · Basic (MnO) → Amphoteric → Acidic (Mn₂O₇)
      </text>
      <text x="320" y="227" textAnchor="middle" fontSize="9" fill={p.text}>
        Only E°(Cu²⁺/Cu) = +0.34 V is POSITIVE in 3d series · Cu⁺ disproportionates in H₂O (large Δ_hyd H of Cu²⁺) · MnF₇ absent (highest fluoride MnF₄)
      </text>
    </svg>
  );
};

// 6. Spin-Only Magnetic Moment & d-d vs LMCT Origin of Colour
export const MagnetismColourLmctSVG: React.FC = () => {
  const p = useDiagramPalette();
  const points = [
    { d: 0, mu: 0.0 },
    { d: 1, mu: 1.73 },
    { d: 2, mu: 2.83 },
    { d: 3, mu: 3.87 },
    { d: 4, mu: 4.90 },
    { d: 5, mu: 5.92 },
    { d: 6, mu: 4.90 },
    { d: 7, mu: 3.87 },
    { d: 8, mu: 2.83 },
    { d: 9, mu: 1.73 },
    { d: 10, mu: 0.0 },
  ];
  const mapX = (d: number) => 42 + (d / 10) * 246;
  const mapY = (mu: number) => 186 - (mu / 6.5) * 124;
  const poly = points.map((pt) => `${mapX(pt.d).toFixed(1)},${mapY(pt.mu).toFixed(1)}`).join(' ');

  return (
    <svg viewBox="0 0 640 245" className="w-full h-auto block" role="img" aria-label="Spin-only magnetic moment across d0 to d10 and d-d versus LMCT colour origins">
      <rect x="0" y="0" width="640" height="245" rx="12" fill={p.bg} />
      <text x="320" y="22" textAnchor="middle" fontSize="12" fontWeight="bold" fill={p.text}>
        Paramagnetism μ = √(n(n+2)) BM &amp; Two Mechanisms of Transition-Metal Colour
      </text>

      {/* Left Magnetic Moment Plot */}
      <rect x="16" y="34" width="292" height="196" rx="10" fill={p.card} stroke={p.cyan} />
      <text x="162" y="52" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill={p.cyan}>High-Spin μ_so Across d⁰ → d¹⁰</text>
      <polyline points={poly} fill="none" stroke={p.cyan} strokeWidth="2.4" />
      {points.map((pt) => (
        <g key={pt.d}>
          <circle cx={mapX(pt.d)} cy={mapY(pt.mu)} r="3.5" fill={pt.d === 5 ? p.amber : p.cyan} />
          <text x={mapX(pt.d)} y="203" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fill={p.text}>d{pt.d}</text>
          {pt.d % 2 === 1 && (
            <text x={mapX(pt.d)} y={mapY(pt.mu) - 7} textAnchor="middle" fontSize="8" fill={pt.d === 5 ? p.amber : p.muted}>{pt.mu.toFixed(1)}</text>
          )}
        </g>
      ))}
      <text x="162" y="220" textAnchor="middle" fontSize="8.5" fill={p.muted}>Rule of thumb: μ ≈ n + 0.8 (for n = 1..5)</text>

      {/* Right d-d vs LMCT Comparison */}
      <rect x="320" y="34" width="304" height="94" rx="10" fill={p.card} stroke={p.emerald} />
      <text x="334" y="53" fontSize="10.5" fontWeight="bold" fill={p.emerald}>Mechanism A: d–d Excitation (Partially Filled d¹–d⁹)</text>
      <text x="334" y="72" fontSize="9.5" fill={p.text}>Octahedral crystal field splits d into t₂g (lower) &amp; eg (upper).</text>
      <text x="334" y="88" fontSize="9.5" fill={p.text}>hν lifts e⁻: t₂g¹ → eg¹; observed colour is COMPLEMENTARY hue.</text>
      <text x="334" y="106" fontSize="9" fontFamily="monospace" fill={p.muted}>[Ti(H₂O)₆]³⁺ (d¹): violet | [Cu(H₂O)₆]²⁺ (d⁹): blue | Sc³⁺/Zn²⁺: colourless</text>
      <text x="334" y="121" fontSize="8.8" fill={p.rose}>Trap: [Mn(H₂O)₆]²⁺ (d⁵) is pale pink because spin-flip is forbidden!</text>

      <rect x="320" y="136" width="304" height="94" rx="10" fill={p.card} stroke={p.violet} />
      <text x="334" y="155" fontSize="10.5" fontWeight="bold" fill={p.violet}>Mechanism B: LMCT Charge Transfer (Even Formal d⁰!)</text>
      <text x="334" y="174" fontSize="9.5" fill={p.text}>Full O(2p) nonbonding lone pair jumps → empty M(3d) orbital:</text>
      <text x="334" y="190" fontSize="9.5" fontWeight="bold" fill={p.amber}>Laporte &amp; spin-ALLOWED → 100×–1000× deeper colour than d–d!</text>
      <text x="334" y="208" fontSize="9" fontFamily="monospace" fill={p.text}>MnO₄⁻ (Mn+7, d⁰) = Deep Purple | CrO₄²⁻ (d⁰) = Yellow | Cr₂O₇²⁻ = Orange</text>
    </svg>
  );
};

// 7. Chromate ⇌ Dichromate pH Equilibrium & Tetrahedral Structures
export const ChromateDichromateEqSVG: React.FC = () => {
  const p = useDiagramPalette();
  return (
    <svg viewBox="0 0 640 230" className="w-full h-auto block" role="img" aria-label="Chromate and dichromate interconversion with pH and bond parameters">
      <rect x="0" y="0" width="640" height="230" rx="12" fill={p.bg} />
      <text x="320" y="22" textAnchor="middle" fontSize="12" fontWeight="bold" fill={p.text}>
        Chromate (Yellow) ⇌ Dichromate (Orange) pH Switch: Oxidation State Stays Cr(+6)!
      </text>

      {/* Left Chromate Card */}
      <rect x="16" y="38" width="210" height="144" rx="10" fill={p.card} stroke={p.amber} strokeWidth="1.6" />
      <text x="121" y="58" textAnchor="middle" fontSize="11" fontWeight="bold" fill={p.amber}>2 CrO₄²⁻ (Alkaline, pH &gt; 8)</text>
      <circle cx="121" cy="112" r="14" fill={p.amber} />
      <text x="121" y="116" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#0f172a">Cr⁺⁶</text>
      {[{ x: 121, y: 74 }, { x: 82, y: 132 }, { x: 160, y: 132 }].map((o, i) => (
        <g key={i}>
          <line x1="121" y1="112" x2={o.x} y2={o.y} stroke={p.text} strokeWidth="2" />
          <circle cx={o.x} cy={o.y} r="9" fill={p.rose} />
          <text x={o.x} y={o.y + 3} textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#ffffff">O</text>
        </g>
      ))}
      <text x="121" y="168" textAnchor="middle" fontSize="9" fill={p.muted}>Regular Tetrahedral · 4 eq bonds (166 pm)</text>

      {/* Center Reversible Arrows */}
      <rect x="236" y="64" width="168" height="90" rx="10" fill={p.cardAlt} stroke={p.border} />
      <text x="320" y="88" textAnchor="middle" fontSize="10" fontWeight="bold" fill={p.orange}>+ 2 H⁺ (Acidify) ──→</text>
      <text x="320" y="106" textAnchor="middle" fontSize="9" fill={p.muted}>K ≈ 3.3×10¹⁴ (condensation)</text>
      <text x="320" y="130" textAnchor="middle" fontSize="10" fontWeight="bold" fill={p.amber}>←── + 2 OH⁻ (Alkali)</text>
      <text x="320" y="146" textAnchor="middle" fontSize="8.8" fill={p.emerald}>NOT a redox change (Cr stays +6)</text>

      {/* Right Dichromate Card */}
      <rect x="414" y="38" width="210" height="144" rx="10" fill={p.card} stroke={p.orange} strokeWidth="1.6" />
      <text x="519" y="58" textAnchor="middle" fontSize="11" fontWeight="bold" fill={p.orange}>Cr₂O₇²⁻ (Acidic, pH &lt; 4)</text>
      {/* Bridge O */}
      <line x1="472" y1="112" x2="519" y2="92" stroke={p.text} strokeWidth="2" />
      <line x1="566" y1="112" x2="519" y2="92" stroke={p.text} strokeWidth="2" />
      <circle cx="519" cy="92" r="9.5" fill={p.rose} />
      <text x="519" y="95" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#ffffff">O</text>
      <text x="519" y="79" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill={p.cyan}>126°</text>

      <circle cx="472" cy="112" r="13" fill={p.orange} />
      <text x="472" y="115" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#ffffff">Cr</text>
      <circle cx="566" cy="112" r="13" fill={p.orange} />
      <text x="566" y="115" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#ffffff">Cr</text>
      {/* terminal O atoms */}
      <line x1="472" y1="112" x2="444" y2="92" stroke={p.text} strokeWidth="1.6" />
      <line x1="472" y1="112" x2="450" y2="142" stroke={p.text} strokeWidth="1.6" />
      <line x1="566" y1="112" x2="594" y2="92" stroke={p.text} strokeWidth="1.6" />
      <line x1="566" y1="112" x2="588" y2="142" stroke={p.text} strokeWidth="1.6" />
      <text x="519" y="168" textAnchor="middle" fontSize="8.8" fill={p.muted}>6 term (163 pm) + 2 longer bridge (179 pm)</text>

      {/* Preparation strip */}
      <rect x="16" y="190" width="608" height="30" rx="8" fill={p.card} stroke={p.border} />
      <text x="320" y="209" textAnchor="middle" fontSize="9.5" fontFamily="monospace" fill={p.text}>
        Chromite (FeCr₂O₄) + Na₂CO₃ + O₂ → Na₂CrO₄ (yellow) ─[H₂SO₄]→ Na₂Cr₂O₇ ─[KCl]→ K₂Cr₂O₇↓ (orange)
      </text>
    </svg>
  );
};

// 8. KMnO4 Reduction Branching by Medium & Manganate Disproportionation
export const KMnO4RedoxPathwaysSVG: React.FC = () => {
  const p = useDiagramPalette();
  const branches = [
    { y: 50, medium: 'Acidic (dil. H₂SO₄)', prod: 'Mn²⁺(aq) · Colourless', n: 'n = 5 e⁻', eqMass: 'E = M/5 = 31.6 g/eq', color: p.cyan },
    { y: 112, medium: 'Neutral / Faintly Alkaline', prod: 'MnO₂(s) ↓ Brown ppt', n: 'n = 3 e⁻', eqMass: 'E = M/3 = 52.7 g/eq', color: p.amber },
    { y: 174, medium: 'Strongly Alkaline (conc. OH⁻)', prod: 'MnO₄²⁻(aq) Dark Green', n: 'n = 1 e⁻', eqMass: 'E = M/1 = 158.0 g/eq', color: p.emerald },
  ];
  return (
    <svg viewBox="0 0 640 245" className="w-full h-auto block" role="img" aria-label="Permanganate reduction products and equivalent weights across acidic, neutral, and alkaline media">
      <rect x="0" y="0" width="640" height="245" rx="12" fill={p.bg} />
      <text x="320" y="22" textAnchor="middle" fontSize="12" fontWeight="bold" fill={p.text}>
        KMnO₄ Oxidizing Power &amp; Equivalent Mass Across pH Regimes (M = 158 g/mol)
      </text>

      {/* Left Source Hub */}
      <rect x="16" y="76" width="152" height="94" rx="12" fill={p.card} stroke={p.violet} strokeWidth="2" />
      <text x="92" y="108" textAnchor="middle" fontSize="14" fontWeight="bold" fill={p.violet}>MnO₄⁻</text>
      <text x="92" y="126" textAnchor="middle" fontSize="10" fontWeight="bold" fill={p.text}>Mn(+7) · d⁰</text>
      <text x="92" y="143" textAnchor="middle" fontSize="9.5" fill={p.muted}>Deep Purple (LMCT)</text>
      <text x="92" y="159" textAnchor="middle" fontSize="8.5" fill={p.rose}>Never use HCl (Cl⁻ → Cl₂!)</text>

      {branches.map((b) => (
        <g key={b.medium}>
          <path d={`M 168 123 C 205 123, 210 ${b.y + 24}, 250 ${b.y + 24}`} fill="none" stroke={b.color} strokeWidth="2.2" />
          <rect x="252" y={b.y} width="372" height="48" rx="9" fill={p.card} stroke={b.color} />
          <text x="266" y={b.y + 18} fontSize="10" fontWeight="bold" fill={b.color}>{b.medium}</text>
          <text x="266" y={b.y + 36} fontSize="10" fontFamily="monospace" fill={p.text}>{b.prod}</text>
          <rect x="498" y={b.y + 7} width="114" height="34" rx="6" fill={p.cardAlt} stroke={p.border} />
          <text x="555" y={b.y + 21} textAnchor="middle" fontSize="9.5" fontWeight="bold" fill={b.color}>{b.n}</text>
          <text x="555" y={b.y + 34} textAnchor="middle" fontSize="8.5" fontFamily="monospace" fill={p.text}>{b.eqMass}</text>
        </g>
      ))}
    </svg>
  );
};

// 9. Lanthanoid Ln³⁺ Ionic Radius Contraction & Hydroxide Basicity
export const LanthanoidContractionCurveSVG: React.FC = () => {
  const p = useDiagramPalette();
  const minX = 52;
  const maxX = 610;
  const baseY = 182;
  const topY = 52;
  const mapX = (i: number) => minX + (i / 14) * (maxX - minX);
  const mapR = (pm: number) => baseY - ((pm - 82) / (106 - 82)) * (baseY - topY);

  const pts = LANTHANOID_SERIES.map((d, i) => `${mapX(i).toFixed(1)},${mapR(d.ln3RadiusPmCN6).toFixed(1)}`).join(' ');

  return (
    <svg viewBox="0 0 640 245" className="w-full h-auto block" role="img" aria-label="Smooth monotonic contraction of trivalent lanthanoid ionic radii from La3+ to Lu3+">
      <rect x="0" y="0" width="640" height="245" rx="12" fill={p.bg} />
      <text x="320" y="22" textAnchor="middle" fontSize="12" fontWeight="bold" fill={p.text}>
        Lanthanoid Contraction: Monotonic Decline of Ln³⁺ Radii (CN = 6, 103.2 → 86.1 pm)
      </text>

      <rect x="16" y="34" width="608" height="200" rx="10" fill={p.card} stroke={p.border} />
      {[86, 92, 98, 104].map((tick) => {
        const y = mapR(tick);
        return (
          <g key={tick}>
            <line x1={minX} y1={y} x2={maxX} y2={y} stroke={p.grid} strokeDasharray="3 3" />
            <text x={minX - 6} y={y + 3} textAnchor="end" fontSize="8.5" fill={p.muted}>{tick}</text>
          </g>
        );
      })}
      <polyline points={pts} fill="none" stroke={p.violet} strokeWidth="2.5" />

      {LANTHANOID_SERIES.map((d, i) => {
        const cx = mapX(i);
        const cy = mapR(d.ln3RadiusPmCN6);
        const isKey = ['La', 'Ce', 'Eu', 'Gd', 'Yb', 'Lu'].includes(d.symbol);
        return (
          <g key={d.symbol}>
            <circle cx={cx} cy={cy} r={isKey ? 4.3 : 3.2} fill={isKey ? p.amber : p.violet} />
            {i % 2 === 0 && (
              <text x={cx} y={cy - 8} textAnchor="middle" fontSize="8" fontFamily="monospace" fill={isKey ? p.amber : p.muted}>
                {d.ln3RadiusPmCN6}
              </text>
            )}
            <text x={cx} y="198" textAnchor="middle" fontSize="9" fontWeight="bold" fill={isKey ? p.amber : p.text}>{d.symbol}</text>
            <text x={cx} y="210" textAnchor="middle" fontSize="7.5" fill={p.muted}>f{d.fCountLn3}</text>
          </g>
        );
      })}
      <text x="320" y="226" textAnchor="middle" fontSize="9" fill={p.emerald}>
        Covalent character ↑ as r(Ln³⁺) ↓ → Hydroxide Basicity Drops: La(OH)₃ (most basic) &gt; ··· &gt; Lu(OH)₃ (least basic)
      </text>
    </svg>
  );
};

// 10. Actinoid 5f vs Lanthanoid 4f Shielding & Industrial Catalyst Redox Loop
export const ActinoidVsLanthanoidCatalysisSVG: React.FC = () => {
  const p = useDiagramPalette();
  return (
    <svg viewBox="0 0 640 235" className="w-full h-auto block" role="img" aria-label="Actinoid 5f orbital spatial extension versus lanthanoid 4f core shielding and transition metal catalytic redox loop">
      <rect x="0" y="0" width="640" height="235" rx="12" fill={p.bg} />
      <text x="320" y="22" textAnchor="middle" fontSize="12" fontWeight="bold" fill={p.text}>
        Inner-Transition 4f vs 5f Shielding &amp; Transition-Metal Catalytic Redox Cycles
      </text>

      {/* Left: 4f vs 5f comparison */}
      <rect x="16" y="34" width="298" height="186" rx="10" fill={p.card} stroke={p.orange} />
      <text x="165" y="54" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill={p.orange}>Why Actinoids Show Wider Ox States (+3..+7)</text>
      <rect x="28" y="66" width="274" height="62" rx="8" fill={p.cardAlt} stroke={p.violet} />
      <text x="38" y="84" fontSize="9.5" fontWeight="bold" fill={p.violet}>Lanthanoids (4f): Core-like &amp; Deeply Buried</text>
      <text x="38" y="100" fontSize="9" fill={p.text}>Shielded inside 5s² 5p⁶; dominant +3 (+2/+4 only at f⁰, f⁷, f¹⁴).</text>
      <text x="38" y="115" fontSize="8.8" fill={p.muted}>Non-radioactive (except Pm); narrow weak-field spectra.</text>

      <rect x="28" y="138" width="274" height="70" rx="8" fill={p.cardAlt} stroke={p.orange} />
      <text x="38" y="156" fontSize="9.5" fontWeight="bold" fill={p.orange}>Actinoids (5f): Spatially Extended, Poorer Shielding</text>
      <text x="38" y="172" fontSize="9" fill={p.text}>5f ≈ 6d ≈ 7s close in energy → all participate in bonding (+3 to +7)!</text>
      <text x="38" y="187" fontSize="8.8" fill={p.amber}>All radioactive; oxocations UO₂²⁺, PuO₂²⁺; sharper actinoid contraction.</text>
      <text x="38" y="201" fontSize="8.5" fontFamily="monospace" fill={p.rose}>Trap: Lr(103) = [Rn] 5f¹⁴ 7s² 7p¹ (relativistic 7p¹)</text>

      {/* Right: V2O5 Contact Process & Haber catalytic cycle */}
      <rect x="326" y="34" width="298" height="186" rx="10" fill={p.card} stroke={p.emerald} />
      <text x="475" y="54" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill={p.emerald}>Catalytic Mechanism: Variable Ox States &amp; Surface Orbitals</text>

      {/* Loop diagram */}
      <rect x="366" y="68" width="218" height="36" rx="8" fill={p.cardAlt} stroke={p.cyan} />
      <text x="475" y="85" textAnchor="middle" fontSize="10" fontWeight="bold" fill={p.cyan}>Step 1: V₂O₅ (+5) + SO₂ → V₂O₄ (+4) + SO₃</text>
      <text x="475" y="98" textAnchor="middle" fontSize="8.5" fill={p.muted}>Alternative low-Eₐ pathway via labile V⁵⁺ → V⁴⁺ step</text>

      <rect x="366" y="118" width="218" height="36" rx="8" fill={p.cardAlt} stroke={p.emerald} />
      <text x="475" y="135" textAnchor="middle" fontSize="10" fontWeight="bold" fill={p.emerald}>Step 2: 2 V₂O₄ (+4) + O₂ → 2 V₂O₅ (+5)</text>
      <text x="475" y="148" textAnchor="middle" fontSize="8.5" fill={p.muted}>Catalyst regenerated unchanged; Haber Fe(s) chemisorbs N₂/H₂</text>

      <rect x="340" y="164" width="270" height="44" rx="8" fill={p.bg} stroke={p.border} />
      <text x="475" y="182" textAnchor="middle" fontSize="9" fontWeight="bold" fill={p.amber}>High-Yield Catalysts Checklist:</text>
      <text x="475" y="198" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fill={p.text}>TiCl₄+AlEt₃ (polyethene) · PdCl₂ (Wacker) · Fe/Mo (NH₃)</text>
    </svg>
  );
};

export function renderChapter5Diagram(key: string): React.ReactNode {
  switch (key) {
    case 'transition-block-map':
      return <TransitionBlockMapSVG />;
    case 'electronic-anomaly-diagram':
      return <ElectronicAnomalyDiagramSVG />;
    case 'radii-lanthanoid-twin-plot':
      return <RadiiLanthanoidTwinPlotSVG />;
    case 'melting-atomization-curve':
      return <MeltingAtomizationCurveSVG />;
    case 'oxidation-state-pyramid':
      return <OxidationStatePyramidSVG />;
    case 'magnetism-colour-lmct':
      return <MagnetismColourLmctSVG />;
    case 'chromate-dichromate-eq':
      return <ChromateDichromateEqSVG />;
    case 'kmno4-redox-pathways':
      return <KMnO4RedoxPathwaysSVG />;
    case 'lanthanoid-contraction-curve':
      return <LanthanoidContractionCurveSVG />;
    case 'actinoid-vs-lanthanoid-catalysis':
      return <ActinoidVsLanthanoidCatalysisSVG />;
    default:
      return null;
  }
}
