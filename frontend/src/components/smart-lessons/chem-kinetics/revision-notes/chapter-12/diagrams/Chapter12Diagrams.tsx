import React from 'react';
import { useSafeIsLight } from '../../../../shared/chem-revision/ChemMathView';

export function useCh12DiagramPalette() {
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

export const KineticsAvgInstantaneousSlopeDiagram: React.FC = () => {
  const p = useCh12DiagramPalette();
  return (
    <svg viewBox="0 0 640 245" className="w-full h-auto block" role="img" aria-label="Average secant slope vs instantaneous tangent slope and stoichiometric normalization">
      <rect width="640" height="245" rx="14" fill={p.bg} />
      <text x="20" y="28" fill={p.text} fontSize="14" fontWeight="700">Average Rate (Secant) vs Instantaneous Rate (Tangent Slope as Δt → 0)</text>

      <rect x="20" y="42" width="350" height="188" rx="10" fill={p.card} stroke={p.border} />
      <line x1="62" y1="58" x2="62" y2="202" stroke={p.muted} strokeWidth="1.5" />
      <line x1="62" y1="202" x2="346" y2="202" stroke={p.muted} strokeWidth="1.5" />
      <text x="28" y="138" fill={p.muted} fontSize="11" transform="rotate(-90 28 138)">[Reactant] &amp; [Product]</text>
      <text x="190" y="220" fill={p.muted} fontSize="11">Time t</text>

      {/* Reactant decay curve */}
      <path d="M 62 72 Q 145 140 340 190" fill="none" stroke={p.rose} strokeWidth="2.5" />
      <text x="260" y="172" fill={p.rose} fontSize="10.5" fontWeight="700">[R] decays (−)</text>

      {/* Product growth curve */}
      <path d="M 62 202 Q 145 130 340 80" fill="none" stroke={p.emerald} strokeWidth="2.5" />
      <text x="255" y="75" fill={p.emerald} fontSize="10.5" fontWeight="700">[P] grows (+)</text>

      {/* Secant & Tangent lines on reactant */}
      <line x1="90" y1="98" x2="225" y2="168" stroke={p.cyan} strokeWidth="1.8" strokeDasharray="4 3" />
      <text x="165" y="122" fill={p.cyan} fontSize="10" fontWeight="700">r_avg = −Δ[R]/Δt</text>
      <line x1="75" y1="100" x2="185" y2="168" stroke={p.amber} strokeWidth="2" />
      <circle cx="130" cy="134" r="4" fill={p.amber} />
      <text x="72" y="178" fill={p.amber} fontSize="10" fontWeight="700">Tangent r_inst = −d[R]/dt</text>

      <rect x="384" y="42" width="236" height="188" rx="10" fill={p.cardAlt} stroke={p.border} />
      <text x="398" y="64" fill={p.amber} fontSize="12" fontWeight="700">Stoichiometric Rate Rules</text>
      <text x="398" y="88" fill={p.text} fontSize="11" fontWeight="700">For aA + bB → cC + dD:</text>
      <text x="398" y="108" fill={p.cyan} fontSize="10.5">r = −(1/a)d[A]/dt = +(1/c)d[C]/dt</text>
      <text x="398" y="138" fill={p.text} fontSize="10.5">• Reaction rate r is ALWAYS ≥ 0!</text>
      <text x="398" y="160" fill={p.text} fontSize="10.5">• Disappearance of A = −d[A]/dt</text>
      <text x="398" y="176" fill={p.muted} fontSize="10">  (has NO 1/a coefficient factor!)</text>
      <text x="398" y="204" fill={p.emerald} fontSize="10.2" fontWeight="700">Units: mol L⁻¹ s⁻¹ (or atm s⁻¹)</text>
    </svg>
  );
};

export const KineticsOrderVsMolecularityDiagram: React.FC = () => {
  const p = useCh12DiagramPalette();
  return (
    <svg viewBox="0 0 640 245" className="w-full h-auto block" role="img" aria-label="Comparison of empirical Order vs elementary Molecularity and rate-determining step">
      <rect width="640" height="245" rx="14" fill={p.bg} />
      <text x="20" y="28" fill={p.text} fontSize="14" fontWeight="700">Empirical Order (x + y) vs Elementary Molecularity &amp; Slow-Step RDS Control</text>

      <rect x="20" y="44" width="292" height="186" rx="10" fill={p.amberBg} stroke={p.amber} />
      <text x="34" y="65" fill={p.amber} fontSize="12" fontWeight="700">Order of Reaction (Sum x + y)</text>
      <text x="34" y="90" fill={p.text} fontSize="10.8">• Strictly **Experimental** from Rate Law</text>
      <text x="34" y="110" fill={p.text} fontSize="10.8">• Can be **0, 1, 2, Fractional (1.5), or Negative!**</text>
      <text x="34" y="130" fill={p.text} fontSize="10.8">• Applies to BOTH elementary &amp; complex</text>
      <text x="34" y="150" fill={p.text} fontSize="10.8">• Controlled by the **Slowest Step (RDS)**</text>
      <text x="34" y="178" fill={p.amber} fontSize="10.5" fontWeight="700">k Unit Shortcut (order n):</text>
      <text x="34" y="198" fill={p.text} fontSize="10.5">(mol/L)^(1−n) · s⁻¹   (1st order = s⁻¹)</text>

      <rect x="328" y="44" width="292" height="186" rx="10" fill={p.cyanBg} stroke={p.cyan} />
      <text x="342" y="65" fill={p.cyan} fontSize="12" fontWeight="700">Molecularity (Per Elementary Step Only)</text>
      <text x="342" y="90" fill={p.text} fontSize="10.8">• Theoretical colliding species in **1 step**</text>
      <text x="342" y="110" fill={p.text} fontSize="10.8">• Positive integer **ONLY: 1, 2, or rarely 3**</text>
      <text x="342" y="130" fill={p.rose} fontSize="10.8" fontWeight="700">• NEVER zero, negative, or fractional!</text>
      <text x="342" y="150" fill={p.text} fontSize="10.8">• Undefined for overall complex reaction</text>
      <text x="342" y="178" fill={p.cyan} fontSize="10.5" fontWeight="700">Complex Rate Law Check:</text>
      <text x="342" y="198" fill={p.text} fontSize="10.2">Fast equilibrium pre-step eliminates intermediates!</text>
    </svg>
  );
};

export const KineticsZeroFirstSecondGraphsDiagram: React.FC = () => {
  const p = useCh12DiagramPalette();
  return (
    <svg viewBox="0 0 640 250" className="w-full h-auto block" role="img" aria-label="Integrated rate linear plots and half-life dependence across zero, first, and second order">
      <rect width="640" height="250" rx="14" fill={p.bg} />
      <text x="20" y="28" fill={p.text} fontSize="14" fontWeight="700">Linear Signature Plots &amp; Half-Life Laws Across Orders n = 0, 1, 2</text>

      {/* Panel 1: Zero */}
      <rect x="20" y="44" width="192" height="190" rx="10" fill={p.card} stroke={p.rose} />
      <text x="116" y="64" textAnchor="middle" fill={p.rose} fontSize="11.5" fontWeight="700">Zero Order (n = 0)</text>
      <line x1="42" y1="82" x2="42" y2="152" stroke={p.muted} />
      <line x1="42" y1="152" x2="188" y2="152" stroke={p.muted} />
      <line x1="42" y1="88" x2="174" y2="152" stroke={p.rose} strokeWidth="2.5" />
      <text x="48" y="84" fill={p.muted} fontSize="9.5">[R] vs t (slope −k)</text>
      <text x="34" y="176" fill={p.text} fontSize="10">[R] = [R]₀ − kt</text>
      <text x="34" y="194" fill={p.rose} fontSize="10" fontWeight="700">t₁/₂ = [R]₀ / (2k)  (∝ [R]₀¹)</text>
      <text x="34" y="212" fill={p.muted} fontSize="9.5">Completes at t = [R]₀ / k</text>

      {/* Panel 2: First */}
      <rect x="224" y="44" width="192" height="190" rx="10" fill={p.card} stroke={p.emerald} />
      <text x="320" y="64" textAnchor="middle" fill={p.emerald} fontSize="11.5" fontWeight="700">First Order (n = 1)</text>
      <line x1="246" y1="82" x2="246" y2="152" stroke={p.muted} />
      <line x1="246" y1="152" x2="392" y2="152" stroke={p.muted} />
      <line x1="246" y1="88" x2="380" y2="146" stroke={p.emerald} strokeWidth="2.5" />
      <text x="252" y="84" fill={p.muted} fontSize="9.5">ln[R] vs t (slope −k)</text>
      <text x="236" y="176" fill={p.text} fontSize="10">k = (2.303/t) log([R]₀/[R])</text>
      <text x="236" y="194" fill={p.emerald} fontSize="10" fontWeight="700">t₁/₂ = 0.693 / k  (∝ [R]₀⁰)</text>
      <text x="236" y="212" fill={p.muted} fontSize="9.5">t_99.9% ≈ 10 · t₁/₂ (Never 0!)</text>

      {/* Panel 3: Second */}
      <rect x="428" y="44" width="192" height="190" rx="10" fill={p.card} stroke={p.cyan} />
      <text x="524" y="64" textAnchor="middle" fill={p.cyan} fontSize="11.5" fontWeight="700">Second Order (n = 2)</text>
      <line x1="450" y1="82" x2="450" y2="152" stroke={p.muted} />
      <line x1="450" y1="152" x2="596" y2="152" stroke={p.muted} />
      <line x1="450" y1="142" x2="588" y2="86" stroke={p.cyan} strokeWidth="2.5" />
      <text x="456" y="84" fill={p.muted} fontSize="9.5">1/[R] vs t (slope +k!)</text>
      <text x="440" y="176" fill={p.text} fontSize="10">1/[R] = 1/[R]₀ + kt</text>
      <text x="440" y="194" fill={p.cyan} fontSize="10" fontWeight="700">t₁/₂ = 1 / (k[R]₀)  (∝ [R]₀⁻¹)</text>
      <text x="440" y="212" fill={p.muted} fontSize="9.5">General: t₁/₂ ∝ [R]₀^(1 − n)</text>
    </svg>
  );
};

export const MaxwellBoltzmannTempShiftDiagram: React.FC = () => {
  const p = useCh12DiagramPalette();
  return (
    <svg viewBox="0 0 640 245" className="w-full h-auto block" role="img" aria-label="Maxwell-Boltzmann kinetic energy curves at T vs T plus 10 K explaining rate doubling">
      <rect width="640" height="245" rx="14" fill={p.bg} />
      <text x="20" y="28" fill={p.text} fontSize="14" fontWeight="700">Maxwell–Boltzmann Shift: Why +10 K Doubles Rate Above Threshold E_a</text>

      <rect x="20" y="42" width="375" height="188" rx="10" fill={p.card} stroke={p.border} />
      <line x1="58" y1="58" x2="58" y2="202" stroke={p.muted} strokeWidth="1.5" />
      <line x1="58" y1="202" x2="375" y2="202" stroke={p.muted} strokeWidth="1.5" />
      <text x="26" y="140" fill={p.muted} fontSize="10.5" transform="rotate(-90 26 140)">Fraction ΔN / N</text>
      <text x="200" y="220" fill={p.muted} fontSize="10.5">Kinetic Energy E</text>

      {/* Curve T1 (taller peak on left) */}
      <path d="M 58 202 Q 112 68 158 118 T 362 198" fill="none" stroke={p.cyan} strokeWidth="2.5" />
      <text x="115" y="76" fill={p.cyan} fontSize="10.5" fontWeight="700">Peak at T₁</text>

      {/* Curve T2 > T1 (flattened, shifted right) */}
      <path d="M 58 202 Q 134 102 192 128 T 366 184" fill="none" stroke={p.amber} strokeWidth="2.5" />
      <text x="195" y="108" fill={p.amber} fontSize="10.5" fontWeight="700">T₂ = T₁ + 10 K</text>

      {/* Vertical threshold Ea */}
      <line x1="258" y1="68" x2="258" y2="202" stroke={p.rose} strokeWidth="2" strokeDasharray="4 3" />
      <text x="264" y="84" fill={p.rose} fontSize="10.5" fontWeight="700">E_a Cutoff</text>
      <text x="264" y="156" fill={p.amber} fontSize="10" fontWeight="700">Tail area DOUBLES!</text>

      <rect x="408" y="42" width="212" height="188" rx="10" fill={p.cardAlt} stroke={p.border} />
      <text x="422" y="64" fill={p.amber} fontSize="12" fontWeight="700">Key Temperature Insights</text>
      <text x="422" y="88" fill={p.text} fontSize="10.5">• Peak (most probable KE) shifts</text>
      <text x="422" y="102" fill={p.muted} fontSize="10">  DOWN &amp; RIGHT (total area = 1).</text>
      <text x="422" y="130" fill={p.text} fontSize="10.5">• Collision speed rises &lt; 2%,</text>
      <text x="422" y="144" fill={p.emerald} fontSize="10.5" fontWeight="700">  yet tail exp(−E_a/RT) DOUBLES!</text>
      <text x="422" y="174" fill={p.cyan} fontSize="10.5" fontWeight="700">• Q₁₀ = k_(T+10) / k_T ≈ 2–3</text>
      <text x="422" y="198" fill={p.muted} fontSize="10">• Both E_a &amp; ΔT dictate multiplier.</text>
    </svg>
  );
};

export const ArrheniusLnKLinearPlotDiagram: React.FC = () => {
  const p = useCh12DiagramPalette();
  return (
    <svg viewBox="0 0 640 245" className="w-full h-auto block" role="img" aria-label="Arrhenius linear plot of ln k vs 1/T extracting activation energy and frequency factor">
      <rect width="640" height="245" rx="14" fill={p.bg} />
      <text x="20" y="28" fill={p.text} fontSize="14" fontWeight="700">Arrhenius Straight-Line Plots (ln k vs 1/T) &amp; Two-Temperature Formula</text>

      <rect x="20" y="42" width="320" height="188" rx="10" fill={p.card} stroke={p.border} />
      <line x1="65" y1="60" x2="65" y2="202" stroke={p.muted} strokeWidth="1.5" />
      <line x1="65" y1="202" x2="320" y2="202" stroke={p.muted} strokeWidth="1.5" />
      <text x="32" y="135" fill={p.muted} fontSize="11" transform="rotate(-90 32 135)">ln k</text>
      <text x="175" y="220" fill={p.muted} fontSize="11">1 / T  (K⁻¹)</text>

      <line x1="65" y1="82" x2="305" y2="184" stroke={p.amber} strokeWidth="2.8" />
      <circle cx="65" cy="82" r="4.5" fill={p.cyan} />
      <text x="74" y="84" fill={p.cyan} fontSize="11" fontWeight="700">y-intercept = ln A</text>
      <text x="148" y="128" fill={p.amber} fontSize="11" fontWeight="700">Slope = −E_a / R</text>
      <text x="128" y="182" fill={p.emerald} fontSize="10">(Using log₁₀ k: slope = −E_a / 2.303R)</text>

      <rect x="354" y="42" width="266" height="188" rx="10" fill={p.cardAlt} stroke={p.border} />
      <text x="368" y="64" fill={p.amber} fontSize="12" fontWeight="700">Essential Arrhenius Limits</text>
      <text x="368" y="88" fill={p.text} fontSize="10.8" fontWeight="700">k = A · exp(−E_a / RT)</text>
      <text x="368" y="114" fill={p.cyan} fontSize="10.5">1. As T → ∞ (or E_a → 0):</text>
      <text x="368" y="130" fill={p.text} fontSize="10.5">   k → A (Max collision ceiling!)</text>
      <text x="368" y="156" fill={p.emerald} fontSize="10.5" fontWeight="700">2. log₁₀(k₂/k₁) = (E_a/2.303R)[(T₂−T₁)/T₁T₂]</text>
      <text x="368" y="184" fill={p.rose} fontSize="10.5" fontWeight="700">3. Steepest T-sensitivity belongs to</text>
      <text x="368" y="200" fill={p.text} fontSize="10.5">   the reaction with LARGER E_a!</text>
    </svg>
  );
};

export const CatalystReactionCoordinateDiagram: React.FC = () => {
  const p = useCh12DiagramPalette();
  return (
    <svg viewBox="0 0 640 245" className="w-full h-auto block" role="img" aria-label="Potential energy profile comparing uncatalysed high-barrier curve vs catalysed low-barrier pathway">
      <rect width="640" height="245" rx="14" fill={p.bg} />
      <text x="20" y="28" fill={p.text} fontSize="14" fontWeight="700">Reaction Coordinate: Catalyst Lowers E_a Barrier, Leaves Δ_r H &amp; K_eq Unchanged</text>

      <rect x="20" y="42" width="380" height="188" rx="10" fill={p.card} stroke={p.border} />
      <line x1="60" y1="58" x2="60" y2="202" stroke={p.muted} strokeWidth="1.5" />
      <line x1="60" y1="202" x2="380" y2="202" stroke={p.muted} strokeWidth="1.5" />
      <text x="28" y="142" fill={p.muted} fontSize="10.5" transform="rotate(-90 28 142)">Potential Energy</text>
      <text x="175" y="220" fill={p.muted} fontSize="10.5">Reaction Coordinate</text>

      {/* Reactant plateau (y=130) & Product plateau (y=170) -> exothermic */}
      <line x1="72" y1="130" x2="132" y2="130" stroke={p.text} strokeWidth="2.5" />
      <text x="76" y="122" fill={p.text} fontSize="10.5" fontWeight="700">Reactants</text>
      <line x1="300" y1="170" x2="365" y2="170" stroke={p.text} strokeWidth="2.5" />
      <text x="310" y="162" fill={p.text} fontSize="10.5" fontWeight="700">Products</text>

      {/* Uncatalysed tall peak */}
      <path d="M 132 130 Q 216 34 300 170" fill="none" stroke={p.rose} strokeWidth="2.6" />
      <text x="216" y="72" textAnchor="middle" fill={p.rose} fontSize="10.5" fontWeight="700">Uncatalysed (High E_a)</text>

      {/* Catalysed low peak */}
      <path d="M 132 130 Q 216 94 300 170" fill="none" stroke={p.emerald} strokeWidth="2.6" strokeDasharray="5 3" />
      <text x="216" y="138" textAnchor="middle" fill={p.emerald} fontSize="10.5" fontWeight="700">Catalysed (Lower E_a′)</text>

      {/* ΔH arrow */}
      <line x1="150" y1="130" x2="150" y2="170" stroke={p.cyan} strokeWidth="2" />
      <text x="86" y="156" fill={p.cyan} fontSize="10" fontWeight="700">ΔH = E_af − E_ab</text>

      <rect x="414" y="42" width="206" height="188" rx="10" fill={p.cardAlt} stroke={p.border} />
      <text x="428" y="64" fill={p.emerald} fontSize="12" fontWeight="700">Catalyst Rules</text>
      <text x="428" y="88" fill={p.text} fontSize="10.5">• Speeds FORWARD &amp; REVERSE</text>
      <text x="428" y="102" fill={p.emerald} fontSize="10.5" fontWeight="700">  reactions equally!</text>
      <text x="428" y="128" fill={p.cyan} fontSize="10.5" fontWeight="700">• ΔG, ΔH, &amp; K = k_f/k_b NEVER</text>
      <text x="428" y="142" fill={p.text} fontSize="10.5">  change (cuts time to reach K).</text>
      <text x="428" y="170" fill={p.amber} fontSize="10.5" fontWeight="700">• Never initiates an unfeasible</text>
      <text x="428" y="184" fill={p.text} fontSize="10.5">  (ΔG &gt; 0) reaction.</text>
    </svg>
  );
};

export const CollisionStericOrientationDiagram: React.FC = () => {
  const p = useCh12DiagramPalette();
  return (
    <svg viewBox="0 0 640 240" className="w-full h-auto block" role="img" aria-label="Improper front-side collision vs proper backside orientation P in SN2 attack">
      <rect width="640" height="240" rx="14" fill={p.bg} />
      <text x="20" y="28" fill={p.text} fontSize="14" fontWeight="700">Collision Theory: Steric Orientation Factor P &amp; Effective Collisions (k = P·Z_AB·e^(−E_a/RT))</text>

      <rect x="20" y="44" width="292" height="180" rx="10" fill={p.roseBg} stroke={p.rose} />
      <text x="34" y="66" fill={p.rose} fontSize="12" fontWeight="700">Improper Orientation (No Reaction)</text>
      <text x="34" y="96" fill={p.text} fontSize="11.5" fontWeight="700">HO⁻ ──► [Br⁻–CH₃]</text>
      <text x="34" y="120" fill={p.text} fontSize="10.5">Nucleophile strikes δ⁻ Bromine front face:</text>
      <text x="34" y="138" fill={p.rose} fontSize="10.5" fontWeight="700">Electrostatic repulsion bounces reactants back!</text>
      <text x="34" y="170" fill={p.muted} fontSize="10">Even if E &gt; E_a, molecules fail to convert</text>
      <text x="34" y="186" fill={p.muted} fontSize="10">without aligned steric trajectory!</text>

      <rect x="328" y="44" width="292" height="180" rx="10" fill={p.emeraldBg} stroke={p.emerald} />
      <text x="342" y="66" fill={p.emerald} fontSize="12" fontWeight="700">Proper Backside Orientation (Product Formed!)</text>
      <text x="342" y="96" fill={p.text} fontSize="11.5" fontWeight="700">HO⁻ ──► CH₃–Br  ⟹  HO–CH₃ + Br⁻</text>
      <text x="342" y="120" fill={p.text} fontSize="10.5">180° backside alignment forms bond cleanly.</text>
      <text x="342" y="148" fill={p.amber} fontSize="11" fontWeight="700">A_Arrhenius = P · Z_AB</text>
      <text x="342" y="172" fill={p.text} fontSize="10">Limitation: treats molecules as hard spheres,</text>
      <text x="342" y="188" fill={p.muted} fontSize="10">ignoring structural/vibrational geometry.</text>
    </svg>
  );
};

export const KineticsParallelPseudoDiagram: React.FC = () => {
  const p = useCh12DiagramPalette();
  return (
    <svg viewBox="0 0 640 240" className="w-full h-auto block" role="img" aria-label="Parallel branching kinetics and pseudo-first-order excess flooding">
      <rect width="640" height="240" rx="14" fill={p.bg} />
      <text x="20" y="28" fill={p.text} fontSize="14" fontWeight="700">Pseudo-First-Order Hydrolysis &amp; Parallel First-Order Pathways</text>

      <rect x="20" y="44" width="292" height="180" rx="10" fill={p.card} stroke={p.cyan} />
      <text x="34" y="65" fill={p.cyan} fontSize="12" fontWeight="700">Pseudo-1st-Order Flooding (Order ≠ 1 True!)</text>
      <text x="34" y="92" fill={p.text} fontSize="10.8">CH₃COOC₂H₅ + H₂O (large excess 55.5 M)</text>
      <text x="34" y="116" fill={p.amber} fontSize="10.8" fontWeight="700">r = k [Ester][H₂O] ≈ k′ [Ester]</text>
      <text x="34" y="142" fill={p.text} fontSize="10.5">• Observed order = **1**, Molecularity = **2**!</text>
      <text x="34" y="162" fill={p.text} fontSize="10.5">• k′ = k [H₂O]_0 stays virtually constant.</text>
      <text x="34" y="188" fill={p.muted} fontSize="10">Also: Cane sugar inversion (polarimetry).</text>

      <rect x="328" y="44" width="292" height="180" rx="10" fill={p.card} stroke={p.emerald} />
      <text x="342" y="65" fill={p.emerald} fontSize="12" fontWeight="700">Parallel 1st-Order Path (A → B, A → C)</text>
      <text x="342" y="92" fill={p.text} fontSize="10.8">k_eff = k₁ + k₂   ⟹   t₁/₂ = ln 2 / (k₁ + k₂)</text>
      <text x="342" y="116" fill={p.amber} fontSize="10.8" fontWeight="700">Product Ratio [B]/[C] = k₁ / k₂ (%B = k₁/k_eff)</text>
      <text x="342" y="144" fill={p.cyan} fontSize="10.5" fontWeight="700">1/t₁/₂ = 1/t₁ + 1/t₂  (Parallel Decay)</text>
      <text x="342" y="174" fill={p.text} fontSize="10.2">E_a,eff = (k₁E_a1 + k₂E_a2) / (k₁ + k₂)</text>
      <text x="342" y="196" fill={p.muted} fontSize="10">Kinetic vs Thermodynamic product selectivity!</text>
    </svg>
  );
};

export function renderChapter12Diagram(key: string): React.ReactNode {
  switch (key) {
    case 'kinetics-avg-instantaneous-slope':
      return <KineticsAvgInstantaneousSlopeDiagram />;
    case 'kinetics-order-vs-molecularity-rds':
      return <KineticsOrderVsMolecularityDiagram />;
    case 'kinetics-zero-first-second-graphs':
      return <KineticsZeroFirstSecondGraphsDiagram />;
    case 'maxwell-boltzmann-temp-shift':
      return <MaxwellBoltzmannTempShiftDiagram />;
    case 'arrhenius-ln-k-linear-plot':
      return <ArrheniusLnKLinearPlotDiagram />;
    case 'catalyst-reaction-coordinate-profile':
      return <CatalystReactionCoordinateDiagram />;
    case 'collision-steric-orientation':
      return <CollisionStericOrientationDiagram />;
    case 'kinetics-parallel-pseudo-summary':
      return <KineticsParallelPseudoDiagram />;
    default:
      return null;
  }
}
