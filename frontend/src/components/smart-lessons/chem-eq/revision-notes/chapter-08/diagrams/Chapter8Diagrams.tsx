import React from 'react';
import { useSafeIsLight } from '../../../../shared/chem-revision/ChemMathView';
import {
  computeWaterVapourPressure,
  computeDynamicReversibleTrajectory,
  generateIdealABCurve,
  VALIDATED_KW_TABLE,
} from '../../../chemEqEngine';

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

// 1. Physical Phase Equilibria: Antoine Vapour Pressure Curve + Henry Gas Dissolution
export const PhysicalPhaseEquilibriumSVG: React.FC = () => {
  const p = useDiagramPalette();
  const temps = [0, 20, 40, 60, 80, 100];
  const pts = temps
    .map((T) => {
      const vp = computeWaterVapourPressure(T).P_mmHg;
      const x = 44 + (T / 100) * 250;
      const y = 178 - (vp / 820) * 124;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');
  const y1Atm = 178 - (760 / 820) * 124;

  return (
    <svg viewBox="0 0 640 220" className="w-full h-auto block" role="img" aria-label="Physical equilibria vapour pressure curve and Henry law dissolution">
      <rect x="0" y="0" width="640" height="220" rx="12" fill={p.bg} />
      <text x="320" y="21" textAnchor="middle" fontSize="12" fontWeight="bold" fill={p.text}>
        Physical Equilibria: Vapour Pressure P(T) &amp; Henry’s Law (p = K_H x)
      </text>

      {/* Left: Antoine Vapour Pressure Plot */}
      <rect x="16" y="34" width="300" height="170" rx="10" fill={p.card} stroke={p.cyan} />
      <text x="166" y="51" textAnchor="middle" fontSize="10" fontWeight="bold" fill={p.cyan}>
        H₂O(l) ⇌ H₂O(g) Vapour Pressure Curve
      </text>
      <line x1="44" y1="60" x2="44" y2="178" stroke={p.border} />
      <line x1="44" y1="178" x2="298" y2="178" stroke={p.border} />
      <line x1="44" y1={y1Atm} x2="298" y2={y1Atm} stroke={p.rose} strokeDasharray="4 3" />
      <text x="50" y={y1Atm - 4} fontSize="8.5" fontWeight="bold" fill={p.rose}>760 mmHg (1 atm boils at 100 °C)</text>
      <polyline points={pts} fill="none" stroke={p.cyan} strokeWidth="2.5" />
      <circle cx="294" cy={y1Atm} r="4" fill={p.amber} />
      <text x="166" y="196" textAnchor="middle" fontSize="9" fill={p.muted}>Temperature (°C): Depends ONLY on T &amp; IMF, NOT vessel size!</text>

      {/* Right: Dynamic Balance Summary */}
      <rect x="330" y="34" width="294" height="170" rx="10" fill={p.card} stroke={p.amber} />
      <text x="477" y="51" textAnchor="middle" fontSize="10" fontWeight="bold" fill={p.amber}>
        Closed-System Constant Measurable Properties
      </text>
      {[
        { y: 66, t: 'Solid ⇌ Liquid (0 °C, 1 atm)', v: 'Rate melting = Rate freezing; mass constant', c: p.cyan },
        { y: 102, t: 'Solid ⇌ Vapour (I₂, Camphor, CO₂)', v: 'Sublimation pressure constant at fixed T', c: p.violet },
        { y: 138, t: 'Gas ⇌ Dissolved (Henry’s Law)', v: 'p_gas = K_H · x_gas (Higher T → K_H ↑ → solubility ↓)', c: p.emerald },
      ].map((row) => (
        <g key={row.t}>
          <rect x="342" y={row.y} width="270" height="30" rx="6" fill={p.cardAlt} stroke={row.c} strokeOpacity="0.6" />
          <text x="350" y={row.y + 13} fontSize="9.2" fontWeight="bold" fill={row.c}>{row.t}</text>
          <text x="350" y={row.y + 24} fontSize="8.4" fill={p.text}>{row.v}</text>
        </g>
      ))}
      <text x="477" y="192" textAnchor="middle" fontSize="8.8" fontWeight="bold" fill={p.rose}>
        All physical equilibria require a CLOSED vessel at fixed T!
      </text>
    </svg>
  );
};

// 2. Dynamic Chemical Equilibrium: Rates (r_f = r_r) & Concentration Plateau Trajectories
export const DynamicRateConcSVG: React.FC = () => {
  const p = useDiagramPalette();
  const traj = computeDynamicReversibleTrajectory(1.0, 0.0, 0.9, 0.3, 6, 30);
  const maxR = Math.max(...traj.points.map((pt) => pt.rf));

  const mapRate = (val: number) => 176 - (val / maxR) * 108;
  const mapConc = (val: number) => 176 - val * 108;
  const xMap = (t: number, x0: number) => x0 + (t / 6) * 238;

  const rfPts = traj.points.map((pt) => `${xMap(pt.t, 44).toFixed(1)},${mapRate(pt.rf).toFixed(1)}`).join(' ');
  const rrPts = traj.points.map((pt) => `${xMap(pt.t, 44).toFixed(1)},${mapRate(pt.rr).toFixed(1)}`).join(' ');
  const aPts = traj.points.map((pt) => `${xMap(pt.t, 354).toFixed(1)},${mapConc(pt.A).toFixed(1)}`).join(' ');
  const bPts = traj.points.map((pt) => `${xMap(pt.t, 354).toFixed(1)},${mapConc(pt.B).toFixed(1)}`).join(' ');
  const xEq = xMap(3.6, 44);

  return (
    <svg viewBox="0 0 640 220" className="w-full h-auto block" role="img" aria-label="Rate convergence rf equal rr and reactant product concentration plateaus">
      <rect x="0" y="0" width="640" height="220" rx="12" fill={p.bg} />
      <text x="320" y="21" textAnchor="middle" fontSize="12" fontWeight="bold" fill={p.text}>
        Dynamic Equilibrium (A ⇌ B, K = 3): Equal Opposite Rates ≠ Equal Concentrations!
      </text>

      {/* Left: Rates Plot */}
      <rect x="16" y="34" width="294" height="172" rx="10" fill={p.card} stroke={p.emerald} />
      <text x="163" y="51" textAnchor="middle" fontSize="10" fontWeight="bold" fill={p.emerald}>
        (a) Reaction Rates Converge to r_f = r_r &gt; 0
      </text>
      <line x1="44" y1="62" x2="44" y2="176" stroke={p.border} />
      <line x1="44" y1="176" x2="286" y2="176" stroke={p.border} />
      <line x1={xEq} y1="62" x2={xEq} y2="176" stroke={p.amber} strokeDasharray="4 3" />
      <polyline points={rfPts} fill="none" stroke={p.cyan} strokeWidth="2.4" />
      <polyline points={rrPts} fill="none" stroke={p.rose} strokeWidth="2.4" />
      <text x="72" y="76" fontSize="9" fontWeight="bold" fill={p.cyan}>r_f (forward)</text>
      <text x="72" y="160" fontSize="9" fontWeight="bold" fill={p.rose}>r_r (reverse)</text>
      <text x={xEq + 4} y="92" fontSize="8.8" fontWeight="bold" fill={p.amber}>Equilibrium: r_f = r_r</text>
      <text x="163" y="196" textAnchor="middle" fontSize="8.8" fill={p.muted}>Macroscopically static, microscopically ongoing</text>

      {/* Right: Concentrations Plot */}
      <rect x="330" y="34" width="294" height="172" rx="10" fill={p.card} stroke={p.cyan} />
      <text x="477" y="51" textAnchor="middle" fontSize="10" fontWeight="bold" fill={p.cyan}>
        (b) Concentrations Reach Steady Plateaus ([A] ≠ [B])
      </text>
      <line x1="354" y1="62" x2="354" y2="176" stroke={p.border} />
      <line x1="354" y1="176" x2="596" y2="176" stroke={p.border} />
      <polyline points={aPts} fill="none" stroke={p.orange} strokeWidth="2.4" />
      <polyline points={bPts} fill="none" stroke={p.emerald} strokeWidth="2.4" />
      <text x="498" y="85" fontSize="9.2" fontWeight="bold" fill={p.emerald}>[B]_eq = 0.75</text>
      <text x="498" y="142" fontSize="9.2" fontWeight="bold" fill={p.orange}>[A]_eq = 0.25</text>
      <text x="477" y="196" textAnchor="middle" fontSize="8.8" fontWeight="bold" fill={p.amber}>
        [Reactants] = [Products] happens ONLY if K = 1!
      </text>
    </svg>
  );
};

// 3. Homogeneous vs Heterogeneous Equilibria, Kp/Kc & Algebra Rules
export const KcKpHeteroUnitsSVG: React.FC = () => {
  const p = useDiagramPalette();
  return (
    <svg viewBox="0 0 640 225" className="w-full h-auto block" role="img" aria-label="Kc, Kp conversion, equilibrium constant algebra and heterogeneous solid unit activity">
      <rect x="0" y="0" width="640" height="225" rx="12" fill={p.bg} />
      <text x="320" y="21" textAnchor="middle" fontSize="12" fontWeight="bold" fill={p.text}>
        Law of Mass Action: K_p = K_c(RT)^Δn_g, Stoichiometry Rules &amp; Pure Solids = 1
      </text>

      {/* Left: Algebra Box */}
      <rect x="16" y="34" width="298" height="176" rx="10" fill={p.card} stroke={p.amber} />
      <text x="165" y="52" textAnchor="middle" fontSize="10" fontWeight="bold" fill={p.amber}>
        Equilibrium Constant Transformation Rules
      </text>
      {[
        { y: 62, t: 'Reverse Equation (A ⇌ B  →  B ⇌ A)', f: 'K_rev = 1 / K', c: p.cyan },
        { y: 98, t: 'Multiply Equation by factor n', f: 'K_new = Kⁿ  (Halve × ½ → √K)', c: p.emerald },
        { y: 134, t: 'Add Sequential Equations (Eq 1 + Eq 2)', f: 'K_net = K₁ × K₂ (Multiply! NEVER add!)', c: p.violet },
        { y: 170, t: 'Bridge K_p & K_c (gases only Δn_g = n_P − n_R)', f: 'K_p = K_c (0.08314·T)^Δn_g [bar]', c: p.rose },
      ].map((r) => (
        <g key={r.t}>
          <rect x="26" y={r.y} width="278" height="31" rx="6" fill={p.cardAlt} />
          <text x="34" y={r.y + 12} fontSize="8.8" fill={p.muted}>{r.t}</text>
          <text x="34" y={r.y + 24} fontSize="9.5" fontWeight="bold" fill={r.c}>{r.f}</text>
        </g>
      ))}

      {/* Right: Heterogeneous CaCO3 invariant vessel */}
      <rect x="328" y="34" width="296" height="176" rx="10" fill={p.card} stroke={p.emerald} />
      <text x="476" y="52" textAnchor="middle" fontSize="10" fontWeight="bold" fill={p.emerald}>
        Heterogeneous: CaCO₃(s) ⇌ CaO(s) + CO₂(g)
      </text>
      <rect x="346" y="66" width="120" height="86" rx="8" fill={p.cardAlt} stroke={p.border} />
      <text x="406" y="88" textAnchor="middle" fontSize="9" fontWeight="bold" fill={p.cyan}>Small CaCO₃(s)</text>
      <rect x="364" y="128" width="84" height="16" rx="3" fill={p.muted} fillOpacity="0.4" />
      <text x="406" y="110" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill={p.amber}>P(CO₂) = K_p</text>

      <rect x="486" y="66" width="120" height="86" rx="8" fill={p.cardAlt} stroke={p.border} />
      <text x="546" y="88" textAnchor="middle" fontSize="9" fontWeight="bold" fill={p.cyan}>5× CaCO₃(s)</text>
      <rect x="498" y="114" width="96" height="30" rx="3" fill={p.muted} fillOpacity="0.55" />
      <text x="546" y="106" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill={p.emerald}>IDENTICAL K_p!</text>

      <text x="476" y="174" textAnchor="middle" fontSize="9.2" fontWeight="bold" fill={p.text}>
        Pure solids (s) &amp; pure liquids (l) enter Q/K as unity (= 1)
      </text>
      <text x="476" y="192" textAnchor="middle" fontSize="8.8" fill={p.rose}>
        Need non-zero solid present; adding MORE solid shifts NOTHING!
      </text>
    </svg>
  );
};

// 4. Q vs K & Gibbs Free Energy G(extent) Valley Curve
export const QvsKGibbsBasinSVG: React.FC = () => {
  const p = useDiagramPalette();
  const pts = generateIdealABCurve(1.0, -3.5, 298, 28);
  const minG = Math.min(...pts.map((pt) => pt.G_rel_kJ));
  const maxG = Math.max(...pts.map((pt) => pt.G_rel_kJ));
  const mapX = (xi: number) => 56 + xi * 310;
  const mapY = (g: number) => 176 - ((g - minG) / Math.max(1e-6, maxG - minG)) * 116;
  const curve = pts.map((pt) => `${mapX(pt.x).toFixed(1)},${mapY(pt.G_rel_kJ).toFixed(1)}`).join(' ');
  const xiEq = pts.reduce((best, cur) => (cur.G_rel_kJ < best.G_rel_kJ ? cur : best), pts[0]);
  const xEq = mapX(xiEq.x);
  const yEq = mapY(xiEq.G_rel_kJ);

  return (
    <svg viewBox="0 0 640 220" className="w-full h-auto block" role="img" aria-label="Gibbs energy versus extent curve comparing reaction quotient Q against K">
      <rect x="0" y="0" width="640" height="220" rx="12" fill={p.bg} />
      <text x="320" y="21" textAnchor="middle" fontSize="12" fontWeight="bold" fill={p.text}>
        Thermodynamic Equilibrium Minimum: Δ_r G = Δ_r G° + RT ln Q = RT ln(Q/K)
      </text>

      <rect x="16" y="34" width="380" height="172" rx="10" fill={p.card} stroke={p.cyan} />
      <line x1="48" y1="50" x2="48" y2="184" stroke={p.border} />
      <line x1="48" y1="184" x2="376" y2="184" stroke={p.border} />
      <polyline points={curve} fill="none" stroke={p.amber} strokeWidth="2.8" />
      <circle cx={xEq} cy={yEq} r="5" fill={p.emerald} />
      <line x1={xEq} y1={yEq} x2={xEq} y2="184" stroke={p.emerald} strokeDasharray="3 3" />

      <text x="116" y="88" fontSize="9.2" fontWeight="bold" fill={p.cyan}>Q &lt; K  (ΔG &lt; 0)</text>
      <text x="116" y="102" fontSize="8.8" fill={p.cyan}>Forward spontaneous →</text>
      <text x="275" y="106" fontSize="9.2" fontWeight="bold" fill={p.rose}>Q &gt; K (ΔG &gt; 0)</text>
      <text x="275" y="120" fontSize="8.8" fill={p.rose}>← Reverse spontaneous</text>
      <text x={xEq} y="198" textAnchor="middle" fontSize="9" fontWeight="bold" fill={p.emerald}>
        Q = K  (Minimum G, ΔG = 0)
      </text>

      {/* Right Summary */}
      <rect x="408" y="34" width="216" height="172" rx="10" fill={p.card} stroke={p.violet} />
      <text x="516" y="52" textAnchor="middle" fontSize="10" fontWeight="bold" fill={p.violet}>
        Thermodynamic Bridges
      </text>
      <rect x="418" y="64" width="196" height="44" rx="6" fill={p.cardAlt} />
      <text x="516" y="80" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill={p.emerald}>Δ_r G° = −2.303 RT log₁₀ K</text>
      <text x="516" y="96" textAnchor="middle" fontSize="8.5" fill={p.muted}>At 298 K: −5.71 log₁₀ K (kJ/mol)</text>

      <rect x="418" y="114" width="196" height="40" rx="6" fill={p.cardAlt} />
      <text x="516" y="130" textAnchor="middle" fontSize="9" fontWeight="bold" fill={p.amber}>NEVER confuse ΔG with ΔG°!</text>
      <text x="516" y="144" fontSize="8.3" textAnchor="middle" fill={p.muted}>At eq: ΔG = 0 always; ΔG° = 0 only if K = 1</text>

      <text x="516" y="176" textAnchor="middle" fontSize="9" fontWeight="bold" fill={p.cyan}>K &gt; 10³ → mostly Products</text>
      <text x="516" y="192" textAnchor="middle" fontSize="9" fontWeight="bold" fill={p.rose}>K &lt; 10⁻³ → mostly Reactants</text>
    </svg>
  );
};

// 5. Le Chatelier Stress Decision Matrix & Inert Gas Constant-V vs Constant-P Split
export const LeChatelierInertMatrixSVG: React.FC = () => {
  const p = useDiagramPalette();
  const rows = [
    { stress: 'Add Reactant / Remove Product', qk: 'Q drops (< K)', shift: 'Forward → (K unchanged)', c: p.emerald },
    { stress: 'Increase P (halve V)', qk: 'Q scales by 2^Δn_g', shift: 'Toward FEWER gas moles (Δn_g = 0 → none)', c: p.cyan },
    { stress: 'Increase Temperature T', qk: 'K itself changes!', shift: 'Endo (ΔH > 0): K ↑ → | Exo (ΔH < 0): K ↓ ←', c: p.amber },
    { stress: 'Add Catalyst', qk: 'q/K unaffected', shift: 'NO shift; speeds r_f and r_r equally!', c: p.violet },
    { stress: 'Inert Gas at Constant V', qk: 'Partial P unchanged!', shift: 'ZERO shift (Q = K invariant)', c: p.muted },
    { stress: 'Inert Gas at Constant P', qk: 'Volume V expands!', shift: 'Like diluting P ↓ → toward MORE gas moles!', c: p.rose },
  ];
  return (
    <svg viewBox="0 0 640 236" className="w-full h-auto block" role="img" aria-label="Le Chatelier disturbances summary including constant-V vs constant-P inert gas addition">
      <rect x="0" y="0" width="640" height="236" rx="12" fill={p.bg} />
      <text x="320" y="21" textAnchor="middle" fontSize="12" fontWeight="bold" fill={p.text}>
        Factors Affecting Equilibria: Q vs K Rigor &amp; The Classic Inert Gas Split
      </text>
      {rows.map((r, i) => {
        const y = 34 + i * 32;
        return (
          <g key={r.stress}>
            <rect x="16" y={y} width="608" height="27" rx="6" fill={p.card} stroke={r.c} strokeOpacity="0.6" />
            <text x="26" y={y + 17} fontSize="9.2" fontWeight="bold" fill={r.c}>{r.stress}</text>
            <text x="235" y={y + 17} fontSize="9" fill={p.muted}>{r.qk}</text>
            <text x="378" y={y + 17} fontSize="9.2" fontWeight="bold" fill={p.text}>{r.shift}</text>
          </g>
        );
      })}
    </svg>
  );
};

// 6. Water Autoionization Kw(T) + Arrhenius / Bronsted / Lewis Map
export const WaterKwAcidBaseSVG: React.FC = () => {
  const p = useDiagramPalette();
  const sampleKw = VALIDATED_KW_TABLE.filter((r) => [0, 25, 37, 60, 100].includes(r.tempC));
  return (
    <svg viewBox="0 0 640 225" className="w-full h-auto block" role="img" aria-label="Water autoionization Kw versus temperature and Acid-Base theories comparison">
      <rect x="0" y="0" width="640" height="225" rx="12" fill={p.bg} />
      <text x="320" y="21" textAnchor="middle" fontSize="12" fontWeight="bold" fill={p.text}>
        Water Autoionization K_w(T) &amp; Three Acid–Base Definitions
      </text>

      {/* Left: Kw(T) bar chart */}
      <rect x="16" y="34" width="298" height="176" rx="10" fill={p.card} stroke={p.cyan} />
      <text x="165" y="52" textAnchor="middle" fontSize="10" fontWeight="bold" fill={p.cyan}>
        2 H₂O(l) ⇌ H₃O⁺ + OH⁻  (Endothermic ΔH = +56 kJ)
      </text>
      {sampleKw.map((row, idx) => {
        const y = 66 + idx * 24;
        const barW = (row.neutralPH / 8.0) * 140;
        return (
          <g key={row.tempC}>
            <text x="26" y={y + 13} fontSize="9" fontWeight="bold" fill={p.text}>{row.tempC} °C</text>
            <rect x="74" y={y + 3} width={barW} height="13" rx="3" fill={row.tempC === 25 ? p.emerald : p.amber} fillOpacity="0.85" />
            <text x="222" y={y + 13} fontSize="8.8" fontWeight="bold" fill={p.cyan}>
              pH = {row.neutralPH.toFixed(2)} (NEUTRAL!)
            </text>
          </g>
        );
      })}
      <text x="165" y="198" textAnchor="middle" fontSize="8.6" fontWeight="bold" fill={p.rose}>
        Heating raises K_w → Neutral water has pH 6.15 at 100 °C, NOT acidic!
      </text>

      {/* Right: Three Theories */}
      <rect x="326" y="34" width="298" height="176" rx="10" fill={p.card} stroke={p.emerald} />
      <text x="475" y="52" textAnchor="middle" fontSize="10" fontWeight="bold" fill={p.emerald}>
        Acid–Base Hierarchy: Arrhenius ⊂ Brønsted ⊂ Lewis
      </text>
      {[
        { y: 62, t: 'Arrhenius (Water ONLY)', d: 'Acid yields H⁺(aq) | Base yields OH⁻(aq)', c: p.amber },
        { y: 100, t: 'Brønsted–Lowry (Proton H⁺ Transfer)', d: 'Conjugate pair differs STRICTLY by 1 H⁺ (HCl ↔ Cl⁻)', c: p.cyan },
        { y: 138, t: 'Lewis (Electron-Pair Acceptor / Donor)', d: 'Explains BF₃, AlCl₃, CO₂, Cu²⁺ + 4NH₃ (no H⁺ needed!)', c: p.violet },
      ].map((b) => (
        <g key={b.t}>
          <rect x="338" y={b.y} width="274" height="33" rx="6" fill={p.cardAlt} />
          <text x="346" y={b.y + 13} fontSize="9.2" fontWeight="bold" fill={b.c}>{b.t}</text>
          <text x="346" y={b.y + 25} fontSize="8.4" fill={p.text}>{b.d}</text>
        </g>
      ))}
      <text x="475" y="196" textAnchor="middle" fontSize="8.6" fontWeight="bold" fill={p.emerald}>
        All Brønsted acids are Lewis acids? Actually NO: only H⁺ itself!
      </text>
    </svg>
  );
};

// 7. Ostwald Dilution Law, 5% Approximation vs Exact Quadratic & Ultra-Dilute Charge Balance
export const OstwaldUltraDiluteSVG: React.FC = () => {
  const p = useDiagramPalette();
  return (
    <svg viewBox="0 0 640 220" className="w-full h-auto block" role="img" aria-label="Ostwald dilution curve alpha = sqrt(Ka/C) and 1e-8 M HCl charge balance trap">
      <rect x="0" y="0" width="640" height="220" rx="12" fill={p.bg} />
      <text x="320" y="21" textAnchor="middle" fontSize="12" fontWeight="bold" fill={p.text}>
        Ostwald Dilution (α = √(K_a/C)) vs Exact Quadratic &amp; Ultra-Dilute Strong Acid Water Trap
      </text>

      {/* Left: Alpha curve */}
      <rect x="16" y="34" width="298" height="172" rx="10" fill={p.card} stroke={p.amber} />
      <text x="165" y="52" textAnchor="middle" fontSize="10" fontWeight="bold" fill={p.amber}>
        Ostwald Dilution: Diluting (C ↓) Boosts α → 1!
      </text>
      <line x1="48" y1="68" x2="48" y2="174" stroke={p.border} />
      <line x1="48" y1="174" x2="294" y2="174" stroke={p.border} />
      <path d="M 52 76 Q 112 146 286 168" fill="none" stroke={p.cyan} strokeWidth="2.8" />
      <line x1="48" y1="148" x2="294" y2="148" stroke={p.emerald} strokeDasharray="4 3" />
      <text x="180" y="143" fontSize="8.5" fontWeight="bold" fill={p.emerald}>α = 5% boundary</text>
      <text x="72" y="92" fontSize="8.8" fill={p.rose}>Dilute side: √(K_a/C) FAILS!</text>
      <text x="72" y="105" fontSize="8.5" fill={p.rose}>Use quadratic K_a = Cα²/(1−α)</text>
      <text x="170" y="194" textAnchor="middle" fontSize="8.8" fill={p.muted}>Concentration C (High → Low dilution)</text>

      {/* Right: 10^-8 M HCl Trap */}
      <rect x="328" y="34" width="296" height="172" rx="10" fill={p.card} stroke={p.rose} />
      <text x="476" y="52" textAnchor="middle" fontSize="10" fontWeight="bold" fill={p.rose}>
        Classic IAT Trap: pH of 10⁻⁸ M HCl at 25 °C!
      </text>
      <rect x="342" y="64" width="268" height="36" rx="6" fill={p.cardAlt} stroke={p.rose} strokeOpacity="0.6" />
      <text x="352" y="79" fontSize="9.2" fontWeight="bold" fill={p.rose}>WRONG: −log(10⁻⁸) = 8.00 (Acid cannot be basic!)</text>
      <text x="352" y="93" fontSize="8.4" fill={p.muted}>Water already supplies ~10⁻⁷ M H⁺ comparable to 10⁻⁸ M!</text>

      <rect x="342" y="108" width="268" height="58" rx="6" fill={p.cardAlt} stroke={p.emerald} />
      <text x="352" y="124" fontSize="9.2" fontWeight="bold" fill={p.emerald}>EXACT Charge Balance: [H⁺] = C_acid + [OH⁻]</text>
      <text x="352" y="138" fontSize="8.8" fill={p.text}>[H⁺]² − 10⁻⁸[H⁺] − 10⁻¹⁴ = 0  →  [H⁺] = 1.051 × 10⁻⁷ M</text>
      <text x="352" y="154" fontSize="9.5" fontWeight="bold" fill={p.cyan}>True pH = 6.978 (&lt; 7.00, weakly acidic!)</text>
      <text x="476" y="190" textAnchor="middle" fontSize="8.8" fill={p.amber}>Equally for 10⁻⁸ M NaOH: true pH = 7.022 (&gt; 7.00)!</text>
    </svg>
  );
};

// 8. Four Classes of Salt Hydrolysis + Amphiprotic Salts
export const SaltHydrolysisClassesSVG: React.FC = () => {
  const p = useDiagramPalette();
  const cards = [
    { x: 16, title: 'SASB (NaCl, KNO₃)', kh: 'No Hydrolysis', eq: 'pH = ½ pK_w = 7.0', ex: 'Always Neutral', c: p.muted },
    { x: 170, title: 'WASB (CH₃COONa)', kh: 'K_h = K_w / K_a', eq: 'pH = ½(pK_w + pK_a + log C)', ex: 'Basic (pH > 7)', c: p.cyan },
    { x: 324, title: 'SAWB (NH₄Cl, Fe³⁺)', kh: 'K_h = K_w / K_b', eq: 'pH = ½(pK_w − pK_b − log C)', ex: 'Acidic (pH < 7)', c: p.rose },
    { x: 478, title: 'WAWB (CH₃COONH₄)', kh: 'K_h = K_w / (K_a K_b)', eq: 'pH = ½(pK_w + pK_a − pK_b)', ex: 'INDEPENDENT of C!', c: p.emerald },
  ];
  return (
    <svg viewBox="0 0 640 215" className="w-full h-auto block" role="img" aria-label="Four classes of salt hydrolysis and amphiprotic salt pH rule">
      <rect x="0" y="0" width="640" height="215" rx="12" fill={p.bg} />
      <text x="320" y="21" textAnchor="middle" fontSize="12" fontWeight="bold" fill={p.text}>
        Salt Hydrolysis Taxonomy (Note: Anion of Weak Acid → Basic; Cation of Weak Base → Acidic)
      </text>
      {cards.map((c) => (
        <g key={c.title}>
          <rect x={c.x} y="34" width="146" height="122" rx="9" fill={p.card} stroke={c.c} />
          <text x={c.x + 73} y="53" textAnchor="middle" fontSize="9.3" fontWeight="bold" fill={c.c}>{c.title}</text>
          <text x={c.x + 73} y="75" textAnchor="middle" fontSize="8.8" fill={p.text}>{c.kh}</text>
          <text x={c.x + 73} y="97" textAnchor="middle" fontSize="8.1" fontWeight="bold" fill={p.amber}>{c.eq}</text>
          <rect x={c.x + 12} y="114" width="122" height="28" rx="6" fill={p.cardAlt} />
          <text x={c.x + 73} y="132" textAnchor="middle" fontSize="9" fontWeight="bold" fill={c.c}>{c.ex}</text>
        </g>
      ))}
      <rect x="16" y="168" width="608" height="34" rx="8" fill={p.cardAlt} stroke={p.violet} />
      <text x="320" y="189" textAnchor="middle" fontSize="9.4" fontWeight="bold" fill={p.violet}>
        Amphiprotic Salts (NaHCO₃, NaH₂PO₄, KHS):  pH ≈ ½(pK_a1 + pK_a2)  — ALSO nearly independent of concentration!
      </text>
    </svg>
  );
};

// 9. Buffer Zone, Van Slyke Capacity & Acid–Base Titration Curve
export const BufferTitrationCapacitySVG: React.FC = () => {
  const p = useDiagramPalette();
  return (
    <svg viewBox="0 0 640 225" className="w-full h-auto block" role="img" aria-label="Weak acid vs strong base titration curve showing pKa buffer zone, equivalence point and indicator windows">
      <rect x="0" y="0" width="640" height="225" rx="12" fill={p.bg} />
      <text x="320" y="21" textAnchor="middle" fontSize="12" fontWeight="bold" fill={p.text}>
        Buffer Action Window (pK_a ± 1), Equivalence pH &amp; Indicator Match (CH₃COOH + NaOH)
      </text>

      {/* Titration curve */}
      <rect x="16" y="34" width="380" height="176" rx="10" fill={p.card} stroke={p.emerald} />
      <line x1="48" y1="50" x2="48" y2="188" stroke={p.border} />
      <line x1="48" y1="188" x2="380" y2="188" stroke={p.border} />
      {/* Shaded buffer zone */}
      <rect x="86" y="128" width="126" height="28" rx="4" fill={p.emerald} fillOpacity="0.16" />
      <text x="149" y="123" textAnchor="middle" fontSize="8.4" fontWeight="bold" fill={p.emerald}>Max Buffer Zone (pH = pK_a ± 1)</text>
      {/* Equivalence Phenolphthalein band */}
      <rect x="48" y="84" width="330" height="18" fill={p.rose} fillOpacity="0.14" />
      <text x="310" y="96" fontSize="8.3" fontWeight="bold" fill={p.rose}>Phenolphthalein (8.3–10)</text>

      <path d="M 52 168 Q 92 145 149 142 T 236 132 L 246 86 Q 254 68 370 64" fill="none" stroke={p.cyan} strokeWidth="2.8" />
      <circle cx="149" cy="142" r="4" fill={p.amber} />
      <text x="155" y="156" fontSize="8.8" fontWeight="bold" fill={p.amber}>V_eq/2: pH = pK_a (max β!)</text>
      <circle cx="243" cy="96" r="4.5" fill={p.rose} />
      <text x="252" y="114" fontSize="8.6" fontWeight="bold" fill={p.rose}>V_eq: pH ≈ 8.7 (WASB!)</text>

      {/* Right Rules */}
      <rect x="408" y="34" width="216" height="176" rx="10" fill={p.card} stroke={p.amber} />
      <text x="516" y="52" textAnchor="middle" fontSize="10" fontWeight="bold" fill={p.amber}>
        Buffer &amp; Indicator Key Rules
      </text>
      {[
        { y: 66, t: 'Acidic Buffer', d: 'pH = pK_a + log([A⁻]/[HA])', c: p.cyan },
        { y: 100, t: 'Basic Buffer', d: 'pOH = pK_b + log([BH⁺]/[B])', c: p.emerald },
        { y: 134, t: 'Dilution Effect', d: '[Ratio] unchanged → pH invariant!', c: p.amber },
        { y: 168, t: 'Max Capacity β', d: 'Occurs at [Salt] = [Acid], pH = pK_a', c: p.violet },
      ].map((r) => (
        <g key={r.t}>
          <rect x="418" y={r.y} width="196" height="29" rx="5" fill={p.cardAlt} />
          <text x="426" y={r.y + 12} fontSize="8.8" fontWeight="bold" fill={r.c}>{r.t}</text>
          <text x="426" y={r.y + 23} fontSize="8.3" fill={p.text}>{r.d}</text>
        </g>
      ))}
    </svg>
  );
};

// 10. Solubility Product (Ksp = m^m n^n s^(m+n)), Common Ion & Qsp vs Ksp Precipitation
export const KspCommonIonPrecipSVG: React.FC = () => {
  const p = useDiagramPalette();
  return (
    <svg viewBox="0 0 640 220" className="w-full h-auto block" role="img" aria-label="Ksp stoichiometric formulas, common-ion curve, and Qsp vs Ksp precipitation">
      <rect x="0" y="0" width="640" height="220" rx="12" fill={p.bg} />
      <text x="320" y="21" textAnchor="middle" fontSize="12" fontWeight="bold" fill={p.text}>
        Solubility Product K_sp = mᵐnⁿ s^(m+n), Common-Ion Suppression &amp; Q_sp vs K_sp
      </text>

      {/* Left: Stoichiometry Map */}
      <rect x="16" y="34" width="302" height="172" rx="10" fill={p.card} stroke={p.cyan} />
      <text x="167" y="52" textAnchor="middle" fontSize="10" fontWeight="bold" fill={p.cyan}>
        NEVER Compare K_sp Directly Across Different Salt Types!
      </text>
      {[
        { y: 64, t: 'AB (AgCl, BaSO₄)  [1:1]', d: 'K_sp = s²   →   s = √K_sp', c: p.emerald },
        { y: 98, t: 'AB₂ / A₂B (CaF₂, Ag₂CrO₄)', d: 'K_sp = 4s³   →   s = (K_sp/4)^(1/3)', c: p.amber },
        { y: 132, t: 'AB₃ (Fe(OH)₃, Al(OH)₃)', d: 'K_sp = 27s⁴   →   s = (K_sp/27)^(1/4)', c: p.violet },
        { y: 166, t: 'A₃B₂ (Ca₃(PO₄)₂)', d: 'K_sp = 108s⁵   →   s = (K_sp/108)^(1/5)', c: p.rose },
      ].map((r) => (
        <g key={r.t}>
          <rect x="26" y={r.y} width="282" height="29" rx="5" fill={p.cardAlt} />
          <text x="34" y={r.y + 12} fontSize="8.8" fontWeight="bold" fill={r.c}>{r.t}</text>
          <text x="34" y={r.y + 24} fontSize="8.6" fill={p.text}>{r.d}</text>
        </g>
      ))}

      {/* Right: Qsp vs Ksp */}
      <rect x="330" y="34" width="294" height="172" rx="10" fill={p.card} stroke={p.rose} />
      <text x="477" y="52" textAnchor="middle" fontSize="10" fontWeight="bold" fill={p.rose}>
        Ionic Product Test (Remember Volume Mixing Dilution!)
      </text>
      {[
        { y: 66, t: 'Q_sp < K_sp (Unsaturated)', v: 'No precipitate; solid dissolves cleanly', c: p.cyan },
        { y: 102, t: 'Q_sp = K_sp (Saturated Equilibrium)', v: 'Precipitate onset / dynamic dissolution equilibrium', c: p.emerald },
        { y: 138, t: 'Q_sp > K_sp (Supersaturated)', v: 'Precipitation occurs until Q_sp drops to K_sp!', c: p.rose },
      ].map((q) => (
        <g key={q.t}>
          <rect x="342" y={q.y} width="270" height="31" rx="6" fill={p.cardAlt} stroke={q.c} strokeOpacity="0.6" />
          <text x="350" y={q.y + 13} fontSize="9.2" fontWeight="bold" fill={q.c}>{q.t}</text>
          <text x="350" y={q.y + 25} fontSize="8.4" fill={p.text}>{q.v}</text>
        </g>
      ))}
      <text x="477" y="190" textAnchor="middle" fontSize="8.7" fontWeight="bold" fill={p.amber}>
        Common-ion s drops sharply; H⁺ dissolves F⁻, CO₃²⁻, S²⁻ salts!
      </text>
    </svg>
  );
};

export function renderChapter8Diagram(key: string): React.ReactNode {
  switch (key) {
    case 'physical-phase-equilibrium':
      return <PhysicalPhaseEquilibriumSVG />;
    case 'dynamic-rate-conc-profiles':
      return <DynamicRateConcSVG />;
    case 'kc-kp-heterogeneous-units':
      return <KcKpHeteroUnitsSVG />;
    case 'q-vs-k-gibbs-basin':
      return <QvsKGibbsBasinSVG />;
    case 'le-chatelier-inert-matrix':
      return <LeChatelierInertMatrixSVG />;
    case 'water-kw-acid-base-theories':
      return <WaterKwAcidBaseSVG />;
    case 'ostwald-dilution-ultra-acid':
      return <OstwaldUltraDiluteSVG />;
    case 'salt-hydrolysis-four-classes':
      return <SaltHydrolysisClassesSVG />;
    case 'buffer-titration-capacity':
      return <BufferTitrationCapacitySVG />;
    case 'ksp-common-ion-precip-map':
      return <KspCommonIonPrecipSVG />;
    default:
      return null;
  }
}
