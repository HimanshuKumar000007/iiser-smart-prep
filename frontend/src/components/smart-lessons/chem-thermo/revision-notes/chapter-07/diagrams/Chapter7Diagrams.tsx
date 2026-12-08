import React from 'react';
import { useSafeIsLight } from '../../../../shared/chem-revision/ChemMathView';
import { generateIdealABCurve } from '../../../chemThermoEngine';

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

// 1. Open, Closed & Isolated Systems + Extensive vs Intensive & State vs Path Map
export const SystemTypesPropertiesSVG: React.FC = () => {
  const p = useDiagramPalette();
  const cols = [
    { x: 16, title: 'Open System', m: 'Matter Exchange: YES', e: 'Energy Exchange: YES', ex: 'Hot tea in open cup', color: p.cyan },
    { x: 223, title: 'Closed System', m: 'Matter Exchange: NO', e: 'Energy Exchange: YES', ex: 'Sealed conducting bulb / piston', color: p.emerald },
    { x: 430, title: 'Isolated System', m: 'Matter Exchange: NO', e: 'Energy Exchange: NO', ex: 'Ideal insulated thermos flask', color: p.violet },
  ];
  return (
    <svg viewBox="0 0 640 225" className="w-full h-auto block" role="img" aria-label="Open, closed, and isolated thermodynamic systems and state vs path classification">
      <rect x="0" y="0" width="640" height="225" rx="12" fill={p.bg} />
      <text x="320" y="22" textAnchor="middle" fontSize="12" fontWeight="bold" fill={p.text}>
        Thermodynamic Boundaries (Open / Closed / Isolated) &amp; Property Types
      </text>

      {cols.map((c) => (
        <g key={c.title}>
          <rect x={c.x} y="36" width="194" height="106" rx="10" fill={p.card} stroke={c.color} />
          <text x={c.x + 97} y="56" textAnchor="middle" fontSize="11" fontWeight="bold" fill={c.color}>{c.title}</text>
          <text x={c.x + 97} y="78" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill={p.text}>{c.m}</text>
          <text x={c.x + 97} y="96" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill={p.amber}>{c.e}</text>
          <text x={c.x + 97} y="122" textAnchor="middle" fontSize="8.8" fill={p.muted}>{c.ex}</text>
        </g>
      ))}

      <rect x="16" y="152" width="608" height="60" rx="10" fill={p.cardAlt} stroke={p.border} />
      <text x="28" y="172" fontSize="9.8" fontWeight="bold" fill={p.cyan}>
        State Functions (Depend ONLY on Initial &amp; Final States): P, V, T, U, H, S, G  (cyclic ∮ dX = 0)
      </text>
      <text x="28" y="190" fontSize="9.8" fontWeight="bold" fill={p.rose}>
        Path Functions (Depend on Process Route): Heat (q), Work (w)  — YET sum (q + w = ΔU) IS a State Function!
      </text>
      <text x="28" y="205" fontSize="9" fill={p.muted}>
        Intensive (mass-independent): T, P, ρ, C_m, E°_cell | Extensive (mass-proportional): m, V, U, H, S, G, Heat Capacity C
      </text>
    </svg>
  );
};

// 2. P-V Work Comparison: Isothermal Reversible vs Irreversible vs Adiabatic
export const PvWorkComparisonSVG: React.FC = () => {
  const p = useDiagramPalette();
  return (
    <svg viewBox="0 0 640 240" className="w-full h-auto block" role="img" aria-label="Pressure-volume work area comparison across reversible isothermal, irreversible expansion, and adiabatic paths">
      <rect x="0" y="0" width="640" height="240" rx="12" fill={p.bg} />
      <text x="320" y="22" textAnchor="middle" fontSize="12" fontWeight="bold" fill={p.text}>
        Expansion Work Areas (−∫ P_ext dV) &amp; Compression Work Symmetry
      </text>

      {/* Left: Expansion P-V Curve */}
      <rect x="16" y="36" width="320" height="188" rx="10" fill={p.card} stroke={p.cyan} />
      <text x="176" y="54" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill={p.cyan}>Expansion (V₁ → V₂): |w_rev| &gt; |w_irrev|</text>
      <line x1="56" y1="70" x2="56" y2="190" stroke={p.muted} strokeWidth="1.6" />
      <line x1="56" y1="190" x2="312" y2="190" stroke={p.muted} strokeWidth="1.6" />
      <text x="42" y="80" fontSize="9" fontWeight="bold" fill={p.muted}>P</text>
      <text x="304" y="204" fontSize="9" fontWeight="bold" fill={p.muted}>V</text>

      {/* Shaded Irreversible rect below P2 */}
      <rect x="92" y="146" width="184" height="44" fill={p.amber} opacity="0.2" stroke={p.amber} strokeDasharray="3 2" />
      {/* Isothermal curve (92,86 -> 276,146) */}
      <path d="M 92 86 Q 156 124 276 146" fill="none" stroke={p.emerald} strokeWidth="2.6" />
      {/* Adiabatic steeper curve (92,86 -> 276,170) */}
      <path d="M 92 86 Q 146 144 276 170" fill="none" stroke={p.rose} strokeWidth="2.4" strokeDasharray="5 3" />

      <circle cx="92" cy="86" r="4" fill={p.text} />
      <text x="98" y="84" fontSize="8.5" fontWeight="bold" fill={p.text}>(P₁, V₁)</text>
      <text x="200" y="114" fontSize="9" fontWeight="bold" fill={p.emerald}>Isothermal Rev.</text>
      <text x="180" y="160" fontSize="8.8" fontWeight="bold" fill={p.rose}>Adiabatic (PV^γ=k)</text>
      <text x="184" y="182" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill={p.amber}>Single-step Irrev. (P_ext ΔV)</text>
      <text x="92" y="204" textAnchor="middle" fontSize="8.5" fill={p.muted}>V₁</text>
      <text x="276" y="204" textAnchor="middle" fontSize="8.5" fill={p.muted}>V₂</text>

      {/* Right Rules Card */}
      <rect x="348" y="36" width="276" height="188" rx="10" fill={p.card} stroke={p.amber} />
      <text x="486" y="56" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill={p.amber}>IUPAC Sign Convention (w &amp; Magnitude)</text>
      <text x="360" y="78" fontSize="9.5" fontWeight="bold" fill={p.emerald}>• Expansion (ΔV &gt; 0): w &lt; 0 (Work BY gas)</text>
      <text x="360" y="96" fontSize="9.2" fontFamily="monospace" fill={p.text}>  |w_iso,rev| &gt; |w_adiab,rev| &gt; |w_irrev| &gt; 0</text>
      <text x="360" y="122" fontSize="9.5" fontWeight="bold" fill={p.rose}>• Compression (ΔV &lt; 0): w &gt; 0 (Work ON gas)</text>
      <text x="360" y="140" fontSize="9.2" fontFamily="monospace" fill={p.text}>  w_irrev (P₁ΔV) &gt; w_adiab &gt; w_iso,rev &gt; 0</text>
      <text x="360" y="168" fontSize="9.5" fontWeight="bold" fill={p.cyan}>• Free Expansion (Vacuum, P_ext = 0):</text>
      <text x="360" y="185" fontSize="9" fill={p.muted}>  w = 0; for Ideal Gas, q = 0 &amp; ΔU = ΔH = 0!</text>
      <text x="360" y="208" fontSize="8.8" fill={p.amber}>  Physics convention flips ONLY sign (+P dV)!</text>
    </svg>
  );
};

// 3. Bomb Calorimeter (ΔU = qV) vs Coffee-Cup Calorimeter (ΔH = qP)
export const BombVsCupCalorimetersSVG: React.FC = () => {
  const p = useDiagramPalette();
  return (
    <svg viewBox="0 0 640 230" className="w-full h-auto block" role="img" aria-label="Bomb calorimeter measuring constant volume delta U vs coffee-cup calorimeter measuring constant pressure delta H">
      <rect x="0" y="0" width="640" height="230" rx="12" fill={p.bg} />
      <text x="320" y="22" textAnchor="middle" fontSize="12" fontWeight="bold" fill={p.text}>
        Calorimetry Measurement: Bomb (V = const → ΔU) vs Coffee-Cup (P = const → ΔH)
      </text>

      {/* Bomb Calorimeter */}
      <rect x="16" y="36" width="298" height="178" rx="10" fill={p.card} stroke={p.rose} />
      <text x="165" y="56" textAnchor="middle" fontSize="11" fontWeight="bold" fill={p.rose}>Bomb Calorimeter (Rigid Steel Vessel)</text>
      <rect x="52" y="72" width="120" height="92" rx="8" fill={p.cardAlt} stroke={p.cyan} />
      <rect x="76" y="88" width="72" height="58" rx="10" fill={p.bg} stroke={p.rose} strokeWidth="2.2" />
      <text x="112" y="114" textAnchor="middle" fontSize="8.8" fontWeight="bold" fill={p.rose}>Steel Bomb</text>
      <text x="112" y="128" textAnchor="middle" fontSize="8" fill={p.muted}>O₂ (25 atm)</text>
      <text x="112" y="158" textAnchor="middle" fontSize="8" fill={p.cyan}>Water Bath ΔT</text>

      <text x="186" y="92" fontSize="9.5" fontWeight="bold" fill={p.text}>V = constant (ΔV = 0)</text>
      <text x="186" y="110" fontSize="9.5" fontFamily="monospace" fill={p.amber}>w = −P ΔV = 0</text>
      <text x="186" y="128" fontSize="9.5" fontWeight="bold" fill={p.rose}>q_V = −C_cal · ΔT</text>
      <text x="186" y="146" fontSize="9.5" fontWeight="bold" fill={p.emerald}>Measures ΔU directly!</text>
      <text x="165" y="196" textAnchor="middle" fontSize="9" fontWeight="bold" fill={p.cyan}>
        Convert to Enthalpy via ΔH = ΔU + Δn_g RT
      </text>

      {/* Coffee-Cup */}
      <rect x="326" y="36" width="298" height="178" rx="10" fill={p.card} stroke={p.emerald} />
      <text x="475" y="56" textAnchor="middle" fontSize="11" fontWeight="bold" fill={p.emerald}>Coffee-Cup Calorimeter (Polystyrene)</text>
      <polygon points="366,76 458,76 446,164 378,164" fill={p.cardAlt} stroke={p.emerald} strokeWidth="2" />
      <line x1="412" y1="64" x2="412" y2="148" stroke={p.amber} strokeWidth="2.5" />
      <text x="412" y="130" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill={p.cyan}>Aq. Soln</text>

      <text x="476" y="92" fontSize="9.5" fontWeight="bold" fill={p.text}>P = 1 atm (open atm)</text>
      <text x="476" y="110" fontSize="9.2" fontFamily="monospace" fill={p.amber}>q_sol = m c ΔT</text>
      <text x="476" y="128" fontSize="9.5" fontWeight="bold" fill={p.emerald}>q_P = −(m c ΔT + C ΔT)</text>
      <text x="476" y="146" fontSize="9.5" fontWeight="bold" fill={p.cyan}>Measures ΔH directly!</text>
      <text x="475" y="196" textAnchor="middle" fontSize="9" fontWeight="bold" fill={p.amber}>
        Ideal Gases: C_P,m − C_V,m = R  (Mayer’s Relation)
      </text>
    </svg>
  );
};

// 4. Reaction Enthalpy Profile & Kirchhoff Equation Shift
export const EnthalpyReactionProfileSVG: React.FC = () => {
  const p = useDiagramPalette();
  return (
    <svg viewBox="0 0 640 225" className="w-full h-auto block" role="img" aria-label="Exothermic vs endothermic reaction enthalpy profiles and Kirchhoff temperature shift">
      <rect x="0" y="0" width="640" height="225" rx="12" fill={p.bg} />
      <text x="320" y="22" textAnchor="middle" fontSize="12" fontWeight="bold" fill={p.text}>
        Reaction Enthalpy Profile (Δ_rH = Σ H_prod − Σ H_react) &amp; Kirchhoff Slope
      </text>

      {/* Exothermic */}
      <rect x="16" y="36" width="298" height="174" rx="10" fill={p.card} stroke={p.emerald} />
      <text x="165" y="55" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill={p.emerald}>Exothermic Reaction (Δ_rH &lt; 0, Heat Released)</text>
      <line x1="56" y1="100" x2="122" y2="100" stroke={p.cyan} strokeWidth="3" />
      <text x="89" y="93" textAnchor="middle" fontSize="9" fontWeight="bold" fill={p.cyan}>H_R (Reactants)</text>
      <path d="M 122 100 Q 158 58 206 156" fill="none" stroke={p.amber} strokeWidth="2.2" />
      <line x1="206" y1="156" x2="278" y2="156" stroke={p.emerald} strokeWidth="3" />
      <text x="242" y="149" textAnchor="middle" fontSize="9" fontWeight="bold" fill={p.emerald}>H_P (Products)</text>
      <line x1="165" y1="100" x2="165" y2="156" stroke={p.rose} strokeWidth="2" />
      <polygon points="165,156 161,148 169,148" fill={p.rose} />
      <text x="174" y="132" fontSize="9" fontWeight="bold" fill={p.rose}>ΔH = H_P − H_R &lt; 0</text>
      <text x="165" y="196" textAnchor="middle" fontSize="8.8" fill={p.muted}>E_a,f − E_a,r = Δ_rH (also ΔH scales &amp; flips with equation)</text>

      {/* Endothermic + Kirchhoff */}
      <rect x="326" y="36" width="298" height="174" rx="10" fill={p.card} stroke={p.rose} />
      <text x="475" y="55" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill={p.rose}>Endothermic (Δ_rH &gt; 0) &amp; Kirchhoff Equation</text>
      <line x1="366" y1="152" x2="432" y2="152" stroke={p.cyan} strokeWidth="3" />
      <text x="399" y="167" textAnchor="middle" fontSize="9" fontWeight="bold" fill={p.cyan}>H_R</text>
      <path d="M 432 152 Q 466 64 510 100" fill="none" stroke={p.amber} strokeWidth="2.2" />
      <line x1="510" y1="100" x2="582" y2="100" stroke={p.rose} strokeWidth="3" />
      <text x="546" y="93" textAnchor="middle" fontSize="9" fontWeight="bold" fill={p.rose}>H_P &gt; H_R</text>

      <rect x="340" y="176" width="270" height="24" rx="6" fill={p.cardAlt} stroke={p.border} />
      <text x="475" y="191" textAnchor="middle" fontSize="9" fontWeight="bold" fontFamily="monospace" fill={p.amber}>
        ΔH(T₂) = ΔH(T₁) + Δ_rC_P · (T₂ − T₁)
      </text>
    </svg>
  );
};

// 5. Hess's Law Cycle & Born-Haber Solution Enthalpy Loop
export const HessLawCycleSVG: React.FC = () => {
  const p = useDiagramPalette();
  return (
    <svg viewBox="0 0 640 230" className="w-full h-auto block" role="img" aria-label="Hess law enthalpy summation cycle and lattice-hydration solution cycle">
      <rect x="0" y="0" width="640" height="230" rx="12" fill={p.bg} />
      <text x="320" y="22" textAnchor="middle" fontSize="12" fontWeight="bold" fill={p.text}>
        Hess’s Law of Constant Heat Summation &amp; Ionic Solution Cycle (Δ_sol H = Δ_lat H + Δ_hyd H)
      </text>

      {/* Left Triangle: C + O2 -> CO2 */}
      <rect x="16" y="36" width="298" height="178" rx="10" fill={p.card} stroke={p.cyan} />
      <text x="165" y="55" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill={p.cyan}>Hess Path Independence: ΔH_total = ΔH₁ + ΔH₂</text>
      <rect x="34" y="76" width="108" height="30" rx="7" fill={p.cardAlt} stroke={p.amber} />
      <text x="88" y="95" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill={p.amber}>C(s) + O₂(g)</text>

      <rect x="200" y="76" width="96" height="30" rx="7" fill={p.cardAlt} stroke={p.emerald} />
      <text x="248" y="95" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill={p.emerald}>CO₂(g)</text>

      <rect x="116" y="152" width="110" height="30" rx="7" fill={p.cardAlt} stroke={p.violet} />
      <text x="171" y="171" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill={p.violet}>CO(g) + ½O₂(g)</text>

      <line x1="142" y1="91" x2="198" y2="91" stroke={p.emerald} strokeWidth="2.2" />
      <text x="170" y="84" textAnchor="middle" fontSize="8.8" fontWeight="bold" fill={p.emerald}>−393.5 kJ</text>

      <line x1="88" y1="106" x2="140" y2="152" stroke={p.amber} strokeWidth="2" />
      <text x="82" y="138" fontSize="8.5" fontWeight="bold" fill={p.amber}>ΔH₁ = −110.5</text>

      <line x1="204" y1="152" x2="248" y2="106" stroke={p.violet} strokeWidth="2" />
      <text x="258" y="138" fontSize="8.5" fontWeight="bold" fill={p.violet}>ΔH₂ = −283.0</text>
      <text x="165" y="201" textAnchor="middle" fontSize="8.8" fill={p.muted}>Standard Formation uses reference state (C_graphite, O₂(g)) = 0</text>

      {/* Right: Solution Cycle */}
      <rect x="326" y="36" width="298" height="178" rx="10" fill={p.card} stroke={p.violet} />
      <text x="475" y="55" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill={p.violet}>Solution Cycle: NaCl(s) vs Water Hydration</text>
      <rect x="352" y="76" width="90" height="28" rx="7" fill={p.cardAlt} stroke={p.text} />
      <text x="397" y="94" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill={p.text}>MX(s)</text>

      <rect x="506" y="76" width="102" height="28" rx="7" fill={p.cardAlt} stroke={p.cyan} />
      <text x="557" y="94" textAnchor="middle" fontSize="9.2" fontWeight="bold" fill={p.cyan}>M⁺(aq) + X⁻(aq)</text>

      <rect x="424" y="150" width="108" height="28" rx="7" fill={p.cardAlt} stroke={p.rose} />
      <text x="478" y="168" textAnchor="middle" fontSize="9.2" fontWeight="bold" fill={p.rose}>M⁺(g) + X⁻(g)</text>

      <line x1="442" y1="90" x2="504" y2="90" stroke={p.cyan} strokeWidth="2" />
      <text x="473" y="83" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill={p.cyan}>Δ_solH</text>

      <line x1="397" y1="104" x2="450" y2="150" stroke={p.rose} strokeWidth="2" />
      <text x="380" y="136" fontSize="8.5" fontWeight="bold" fill={p.rose}>+Δ_lat H (&gt;0)</text>

      <line x1="506" y1="150" x2="557" y2="104" stroke={p.emerald} strokeWidth="2" />
      <text x="562" y="136" fontSize="8.5" fontWeight="bold" fill={p.emerald}>Δ_hyd H (&lt;0)</text>
      <text x="475" y="201" textAnchor="middle" fontSize="8.8" fill={p.muted}>NaCl: +788 − 784 = +4 kJ/mol (endothermic yet S-driven!)</text>
    </svg>
  );
};

// 6. Bond Enthalpies vs Neutralization (Strong vs Weak & HF Anomaly)
export const BondEnthalpyNeutralizationSVG: React.FC = () => {
  const p = useDiagramPalette();
  const bars = [
    { lbl: 'HF + NaOH (Anom.)', val: 68.6, c: p.violet, note: '−68.6 kJ (tiny F⁻ hyd!)' },
    { lbl: 'HCl / HNO₃ + NaOH', val: 57.1, c: p.emerald, note: '−57.1 kJ (Standard)' },
    { lbl: 'CH₃COOH + NaOH', val: 55.2, c: p.cyan, note: '−55.2 kJ (−1.9 ioniz.)' },
    { lbl: 'HCN + NaOH', val: 12.1, c: p.rose, note: '−12.1 kJ (+45 ioniz.)' },
  ];
  return (
    <svg viewBox="0 0 640 225" className="w-full h-auto block" role="img" aria-label="Bond enthalpy balance vs neutralization enthalpy exceptions">
      <rect x="0" y="0" width="640" height="225" rx="12" fill={p.bg} />
      <text x="320" y="22" textAnchor="middle" fontSize="12" fontWeight="bold" fill={p.text}>
        Bond Enthalpy Signs &amp; Enthalpy of Neutralization (−57.1 kJ/eq vs Weak Acids &amp; HF!)
      </text>

      <rect x="16" y="36" width="276" height="174" rx="10" fill={p.card} stroke={p.amber} />
      <text x="154" y="56" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill={p.amber}>Three Opposite Summation Signs!</text>
      <text x="28" y="82" fontSize="9.2" fontWeight="bold" fill={p.emerald}>1. From Δ_f H° (Formation):</text>
      <text x="38" y="97" fontSize="9" fontFamily="monospace" fill={p.text}>Δ_rH = Σ Δ_fH(prod) − Σ Δ_fH(react)</text>
      <text x="28" y="122" fontSize="9.2" fontWeight="bold" fill={p.cyan}>2. From Δ_c H° (Combustion):</text>
      <text x="38" y="137" fontSize="9" fontFamily="monospace" fill={p.text}>Δ_rH = Σ Δ_cH(react) − Σ Δ_cH(prod)</text>
      <text x="28" y="162" fontSize="9.2" fontWeight="bold" fill={p.rose}>3. From Bond Enthalpies (Gas ONLY):</text>
      <text x="38" y="177" fontSize="9" fontFamily="monospace" fill={p.text}>Δ_rH = Σ BE(broken) − Σ BE(formed)</text>
      <text x="154" y="200" textAnchor="middle" fontSize="8.3" fill={p.muted}>E_res = |ΔH_obs(hydr.)| − |ΔH_calc| (smaller than Kekulé)</text>

      <rect x="304" y="36" width="320" height="174" rx="10" fill={p.card} stroke={p.cyan} />
      <text x="464" y="56" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill={p.cyan}>Heat Evolved per Equivalent Acid + Base</text>
      {bars.map((b, i) => {
        const y = 74 + i * 32;
        const w = (b.val / 75) * 165;
        return (
          <g key={b.lbl}>
            <text x="316" y={y + 13} fontSize="8.8" fontWeight="bold" fill={p.text}>{b.lbl}</text>
            <rect x="442" y={y + 2} width={w} height="14" rx="4" fill={b.c} />
            <text x="446" y={y + 26} fontSize="8" fontFamily="monospace" fill={b.c}>{b.note}</text>
          </g>
        );
      })}
    </svg>
  );
};

// 7. Phase Transition Entropy Jumps & Third Law (S -> 0 at 0 K)
export const PhaseEntropyThirdLawSVG: React.FC = () => {
  const p = useDiagramPalette();
  return (
    <svg viewBox="0 0 640 230" className="w-full h-auto block" role="img" aria-label="Molar entropy S(T) curve with fusion and vaporization jumps and Third Law absolute zero">
      <rect x="0" y="0" width="640" height="230" rx="12" fill={p.bg} />
      <text x="320" y="22" textAnchor="middle" fontSize="12" fontWeight="bold" fill={p.text}>
        Molar Entropy S_m(T): Phase Jumps (Δ_vapH/T_b) &amp; Third Law (S_0 = 0 J/mol·K)
      </text>

      <rect x="16" y="36" width="376" height="178" rx="10" fill={p.card} stroke={p.emerald} />
      <line x1="56" y1="54" x2="56" y2="188" stroke={p.muted} strokeWidth="1.6" />
      <line x1="56" y1="188" x2="366" y2="188" stroke={p.muted} strokeWidth="1.6" />
      <text x="42" y="64" fontSize="9" fontWeight="bold" fill={p.muted}>S</text>
      <text x="358" y="202" fontSize="9" fontWeight="bold" fill={p.muted}>T (K)</text>

      {/* Piecewise S(T) staircase */}
      <polyline
        points="56,188 118,162 118,136 206,112 206,66 346,52"
        fill="none"
        stroke={p.cyan}
        strokeWidth="2.6"
      />
      <text x="86" y="166" fontSize="8.5" fontWeight="bold" fill={p.text}>Solid</text>
      <text x="122" y="150" fontSize="8.3" fontWeight="bold" fill={p.amber}>+Δ_fusH/T_f</text>
      <text x="160" y="114" fontSize="8.5" fontWeight="bold" fill={p.text}>Liquid</text>
      <text x="212" y="92" fontSize="8.3" fontWeight="bold" fill={p.rose}>+Δ_vapH/T_b</text>
      <text x="278" y="54" fontSize="8.5" fontWeight="bold" fill={p.emerald}>Gas (Huge S!)</text>
      <text x="118" y="202" textAnchor="middle" fontSize="8.3" fill={p.amber}>T_m</text>
      <text x="206" y="202" textAnchor="middle" fontSize="8.3" fill={p.rose}>T_b</text>

      <rect x="404" y="36" width="220" height="178" rx="10" fill={p.card} stroke={p.violet} />
      <text x="514" y="56" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill={p.violet}>Third Law &amp; Residual S</text>
      <text x="414" y="78" fontSize="9.2" fill={p.text}>Pure crystalline lattice → Ω = 1:</text>
      <text x="514" y="96" textAnchor="middle" fontSize="10.5" fontWeight="bold" fontFamily="monospace" fill={p.emerald}>lim (T→0 K) S = 0</text>
      <text x="414" y="120" fontSize="9" fontWeight="bold" fill={p.amber}>Trouton’s Rule (non-H-bonded liq):</text>
      <text x="414" y="136" fontSize="8.8" fontFamily="monospace" fill={p.text}>Δ_vap S ≈ 85–88 J mol⁻¹ K⁻¹</text>
      <text x="414" y="162" fontSize="9" fontWeight="bold" fill={p.rose}>Residual Entropy (CO, N₂O, H₂O ice):</text>
      <text x="414" y="178" fontSize="8.6" fontFamily="monospace" fill={p.text}>CO (2 orientations): S₀ = R ln 2</text>
      <text x="414" y="194" fontSize="8.6" fontFamily="monospace" fill={p.text}>Ice H₂O (Pauling): R ln(3/2)</text>
    </svg>
  );
};

// 8. Second Law Partition: ΔS_univ = ΔS_sys + ΔS_surr > 0
export const UniverseEntropySpontaneitySVG: React.FC = () => {
  const p = useDiagramPalette();
  return (
    <svg viewBox="0 0 640 220" className="w-full h-auto block" role="img" aria-label="Second law universe entropy splitting system and surroundings">
      <rect x="0" y="0" width="640" height="220" rx="12" fill={p.bg} />
      <text x="320" y="22" textAnchor="middle" fontSize="12" fontWeight="bold" fill={p.text}>
        Second Law Bridge: ΔS_total = ΔS_sys + (−ΔH_sys / T) &gt; 0  ⇔  ΔG_sys = −T ΔS_total &lt; 0
      </text>

      <rect x="24" y="42" width="260" height="156" rx="12" fill={p.card} stroke={p.cyan} />
      <text x="154" y="64" textAnchor="middle" fontSize="11" fontWeight="bold" fill={p.cyan}>System (Constant T, P)</text>
      <text x="154" y="92" textAnchor="middle" fontSize="10" fill={p.text}>Releases Heat: q_sys = ΔH_sys &lt; 0</text>
      <text x="154" y="114" textAnchor="middle" fontSize="10" fontFamily="monospace" fill={p.amber}>ΔS_sys (may be + or −)</text>
      <text x="154" y="144" textAnchor="middle" fontSize="9" fill={p.muted}>E.g. 2H₂ + O₂ → 2H₂O(l) drops</text>
      <text x="154" y="160" textAnchor="middle" fontSize="9" fill={p.rose}>ΔS_sys &lt; 0, yet −ΔH/T wins easily!</text>

      <rect x="356" y="42" width="260" height="156" rx="12" fill={p.card} stroke={p.emerald} />
      <text x="486" y="64" textAnchor="middle" fontSize="11" fontWeight="bold" fill={p.emerald}>Surroundings Reservoir (Fixed T)</text>
      <text x="486" y="92" textAnchor="middle" fontSize="10" fill={p.text}>Absorbs Heat: q_surr = −ΔH_sys</text>
      <text x="486" y="116" textAnchor="middle" fontSize="10.5" fontWeight="bold" fontFamily="monospace" fill={p.emerald}>ΔS_surr = −ΔH_sys / T</text>
      <text x="486" y="144" textAnchor="middle" fontSize="9" fill={p.muted}>Multiply universe by (−T):</text>
      <text x="486" y="164" textAnchor="middle" fontSize="10" fontWeight="bold" fontFamily="monospace" fill={p.amber}>ΔG_sys = ΔH_sys − TΔS_sys &lt; 0</text>

      <line x1="284" y1="108" x2="354" y2="108" stroke={p.amber} strokeWidth="2.6" />
      <polygon points="356,108 346,103 346,113" fill={p.amber} />
      <text x="320" y="98" textAnchor="middle" fontSize="8.8" fontWeight="bold" fill={p.amber}>q_surr</text>
    </svg>
  );
};

// 9. Gibbs Energy Four Quadrant Map (ΔH, ΔS vs Temperature T)
export const GibbsFourQuadrantMapSVG: React.FC = () => {
  const p = useDiagramPalette();
  const quads = [
    { x: 16, y: 36, title: 'Quadrant 1: ΔH < 0, ΔS > 0', eq: 'ΔG < 0 at ALL Temperatures', desc: 'Enthalpy + Entropy BOTH favour reaction (e.g. 2O₃ → 3O₂, combustion). Always spontaneous!', color: p.emerald },
    { x: 326, y: 36, title: 'Quadrant 2: ΔH > 0, ΔS < 0', eq: 'ΔG > 0 at ALL Temperatures', desc: 'Non-spontaneous at every T in forward direction; reverse is always spontaneous!', color: p.rose },
    { x: 16, y: 132, title: 'Quadrant 3: ΔH < 0, ΔS < 0', eq: 'Spontaneous ONLY at LOW T (< T*)', desc: 'Enthalpy-driven (e.g. freezing H₂O, Haber NH₃). Above T* = ΔH/ΔS, −TΔS dominates (+)!', color: p.cyan },
    { x: 326, y: 132, title: 'Quadrant 4: ΔH > 0, ΔS > 0', eq: 'Spontaneous ONLY at HIGH T (> T*)', desc: 'Entropy-driven (e.g. melting ice, CaCO₃ → CaO + CO₂). Needs T > ΔH/ΔS!', color: p.amber },
  ];
  return (
    <svg viewBox="0 0 640 225" className="w-full h-auto block" role="img" aria-label="Four temperature feasibility quadrants of Gibbs energy delta H minus T delta S">
      <rect x="0" y="0" width="640" height="225" rx="12" fill={p.bg} />
      <text x="320" y="22" textAnchor="middle" fontSize="12" fontWeight="bold" fill={p.text}>
        Gibbs Feasibility Quadrants: ΔG = ΔH − TΔS  (Inversion Threshold T* = ΔH / ΔS)
      </text>
      {quads.map((q) => (
        <g key={q.title}>
          <rect x={q.x} y={q.y} width="298" height="84" rx="10" fill={p.card} stroke={q.color} />
          <text x={q.x + 12} y={q.y + 19} fontSize="10.5" fontWeight="bold" fill={q.color}>{q.title}</text>
          <text x={q.x + 12} y={q.y + 39} fontSize="10" fontWeight="bold" fill={p.text}>{q.eq}</text>
          <text x={q.x + 12} y={q.y + 58} fontSize="8.3" fill={p.muted}>{q.desc}</text>
        </g>
      ))}
    </svg>
  );
};

// 10. Free Energy Extent Curve G(ξ) & Equilibrium Minimum ΔG = 0
export const GibbsEquilibriumWellSVG: React.FC = () => {
  const p = useDiagramPalette();
  const pts = generateIdealABCurve(1, -2.5, 298.15, 40);
  const mapX = (x: number) => 56 + x * 316;
  const mapY = (g: number) => 176 - ((g - -4.5) / 5.5) * 116;
  const poly = pts.map((pt) => `${mapX(pt.x).toFixed(1)},${mapY(pt.G_rel_kJ).toFixed(1)}`).join(' ');

  return (
    <svg viewBox="0 0 640 230" className="w-full h-auto block" role="img" aria-label="Gibbs free energy curve vs extent of reaction showing minimum at equilibrium where delta G equals zero">
      <rect x="0" y="0" width="640" height="230" rx="12" fill={p.bg} />
      <text x="320" y="22" textAnchor="middle" fontSize="12" fontWeight="bold" fill={p.text}>
        Chemical Equilibrium as Global Free-Energy Minimum: Δ_rG = Δ_rG° + RT ln Q = 0
      </text>

      <rect x="16" y="36" width="376" height="178" rx="10" fill={p.card} stroke={p.emerald} />
      <line x1="56" y1="54" x2="56" y2="188" stroke={p.muted} strokeWidth="1.5" />
      <line x1="56" y1="188" x2="372" y2="188" stroke={p.muted} strokeWidth="1.5" />
      <polyline points={poly} fill="none" stroke={p.cyan} strokeWidth="2.6" />
      <circle cx={mapX(0.73)} cy={mapY(-3.3)} r="5" fill={p.emerald} />
      <text x={mapX(0.73)} y={mapY(-3.3) - 10} textAnchor="middle" fontSize="9" fontWeight="bold" fill={p.emerald}>Q = K (ΔG = 0)</text>
      <text x="140" y="96" fontSize="9" fontWeight="bold" fill={p.amber}>Q &lt; K (ΔG &lt; 0) → Forward</text>
      <text x="315" y="138" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill={p.rose}>Q &gt; K ← Reverse</text>
      <text x="56" y="202" textAnchor="middle" fontSize="8.5" fill={p.muted}>Pure A</text>
      <text x="372" y="202" textAnchor="middle" fontSize="8.5" fill={p.muted}>Pure B</text>

      <rect x="404" y="36" width="220" height="178" rx="10" fill={p.card} stroke={p.amber} />
      <text x="514" y="56" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill={p.amber}>Essential Quantitative Bridges</text>
      <text x="416" y="82" fontSize="9.2" fontWeight="bold" fill={p.cyan}>At Equilibrium (Δ_rG = 0, Q = K):</text>
      <text x="416" y="100" fontSize="9.8" fontWeight="bold" fontFamily="monospace" fill={p.text}>Δ_rG° = −2.303 RT log₁₀ K</text>
      <text x="416" y="124" fontSize="9" fontWeight="bold" fill={p.emerald}>298 K Fast Anchor (2.303 RT):</text>
      <text x="416" y="140" fontSize="9.2" fontFamily="monospace" fill={p.text}>2.303 RT = 5.708 kJ/mol per ΔpK</text>
      <text x="416" y="166" fontSize="9" fontWeight="bold" fill={p.violet}>Electrochemistry Link:</text>
      <text x="416" y="182" fontSize="9.2" fontFamily="monospace" fill={p.text}>Δ_rG° = −n F E°_cell</text>
      <text x="416" y="200" fontSize="8.3" fill={p.muted}>Watch K &gt; 1 ⇔ Δ_rG° &lt; 0 (vs K &lt; 1 ⇔ Δ_rG° &gt; 0)</text>
    </svg>
  );
};

export function renderChapter7Diagram(key: string): React.ReactNode {
  switch (key) {
    case 'system-types-and-properties':
      return <SystemTypesPropertiesSVG />;
    case 'pv-work-isothermal-adiabatic':
      return <PvWorkComparisonSVG />;
    case 'bomb-vs-cup-calorimeters':
      return <BombVsCupCalorimetersSVG />;
    case 'enthalpy-reaction-profile':
      return <EnthalpyReactionProfileSVG />;
    case 'hess-law-cycle':
      return <HessLawCycleSVG />;
    case 'bond-enthalpy-neutralization':
      return <BondEnthalpyNeutralizationSVG />;
    case 'phase-entropy-third-law':
      return <PhaseEntropyThirdLawSVG />;
    case 'universe-entropy-spontaneity':
      return <UniverseEntropySpontaneitySVG />;
    case 'gibbs-four-quadrant-map':
      return <GibbsFourQuadrantMapSVG />;
    case 'gibbs-equilibrium-well':
      return <GibbsEquilibriumWellSVG />;
    default:
      return null;
  }
}
