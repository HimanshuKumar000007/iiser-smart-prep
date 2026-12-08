import React from 'react';
import { useSafeIsLight } from '../../../../shared/chem-revision/ChemMathView';

export function useCh11DiagramPalette() {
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

export const DaniellOppositionRegimesDiagram: React.FC = () => {
  const p = useCh11DiagramPalette();
  return (
    <svg viewBox="0 0 640 245" className="w-full h-auto block" role="img" aria-label="Three Daniell cell external voltage opposition regimes">
      <rect width="640" height="245" rx="14" fill={p.bg} />
      <text x="20" y="28" fill={p.text} fontSize="14" fontWeight="700">Effect of Opposing External Potential V_ext on Daniell Cell (E° = 1.10 V)</text>

      {[
        { x: 20, title: '1. Galvanic Mode', cond: 'V_ext < 1.10 V', col: p.emerald, bg: p.emeraldBg, flow: 'e⁻: Zn → Cu | I: Cu → Zn', zn: 'Zn(s) dissolves → Zn²⁺', cu: 'Cu²⁺ deposits as Cu(s)' },
        { x: 225, title: '2. Null Equilibrium', cond: 'V_ext = 1.10 V', col: p.amber, bg: p.amberBg, flow: 'No e⁻ flow (I = 0 A)', zn: 'ΔG = 0 (Dynamic pause)', cu: 'No net mass change' },
        { x: 430, title: '3. Electrolytic Mode', cond: 'V_ext > 1.10 V', col: p.rose, bg: p.roseBg, flow: 'e⁻: Cu → Zn | I: Zn → Cu', zn: 'Zn²⁺ plates onto Zn', cu: 'Cu(s) dissolves → Cu²⁺' },
      ].map((c) => (
        <g key={c.title}>
          <rect x={c.x} y="44" width="190" height="186" rx="10" fill={p.card} stroke={c.col} />
          <text x={c.x + 12} y="65" fill={c.col} fontSize="12" fontWeight="700">{c.title}</text>
          <rect x={c.x + 12} y="76" width="166" height="26" rx="6" fill={c.bg} />
          <text x={c.x + 95} y="93" textAnchor="middle" fill={p.text} fontSize="11.5" fontWeight="700">{c.cond}</text>
          <text x={c.x + 12} y="124" fill={p.amber} fontSize="10.5" fontWeight="700">{c.flow}</text>
          <text x={c.x + 12} y="152" fill={p.text} fontSize="10.5">• {c.zn}</text>
          <text x={c.x + 12} y="174" fill={p.text} fontSize="10.5">• {c.cu}</text>
          <text x={c.x + 12} y="206" fill={p.muted} fontSize="9.8">
            {c.title.startsWith('1') ? 'Spontaneous (ΔG < 0)' : c.title.startsWith('2') ? 'Reversible Null Point' : 'Non-spontaneous (Forced)'}
          </text>
        </g>
      ))}
    </svg>
  );
};

export const GalvanicDaniellSaltBridgeDiagram: React.FC = () => {
  const p = useCh11DiagramPalette();
  return (
    <svg viewBox="0 0 640 265" className="w-full h-auto block" role="img" aria-label="Galvanic Daniell cell architecture with LOAN polarity and salt bridge ion migration">
      <rect width="640" height="265" rx="14" fill={p.bg} />
      <text x="20" y="28" fill={p.text} fontSize="14" fontWeight="700">Daniell Cell: Zn(s) | Zn²⁺(1M) || Cu²⁺(1M) | Cu(s)  (LOAN + Salt Bridge)</text>

      {/* Electron wire on top */}
      <path d="M 130 92 L 130 56 L 510 56 L 510 92" fill="none" stroke={p.amber} strokeWidth="2.5" />
      <rect x="275" y="42" width="90" height="26" rx="8" fill={p.amberBg} stroke={p.amber} />
      <text x="320" y="59" textAnchor="middle" fill={p.amber} fontSize="11" fontWeight="700">e⁻ flow → (1.10 V)</text>
      <text x="205" y="48" fill={p.cyan} fontSize="10" fontWeight="700">Conventional I ←</text>

      {/* Left Beaker (Anode LOAN) */}
      <rect x="30" y="92" width="220" height="155" rx="10" fill={p.card} stroke={p.rose} />
      <text x="42" y="112" fill={p.rose} fontSize="12" fontWeight="700">ANODE (−) Oxidation (LOAN)</text>
      <rect x="118" y="92" width="24" height="110" rx="4" fill={p.muted} />
      <text x="130" y="218" textAnchor="middle" fill={p.text} fontSize="10.5" fontWeight="700">Zn(s) → Zn²⁺ + 2e⁻</text>
      <text x="42" y="236" fill={p.muted} fontSize="10">[Zn²⁺] ↑ (Bridge feeds Cl⁻ here!)</text>

      {/* Right Beaker (Cathode +) */}
      <rect x="390" y="92" width="220" height="155" rx="10" fill={p.card} stroke={p.emerald} />
      <text x="402" y="112" fill={p.emerald} fontSize="12" fontWeight="700">CATHODE (+) Reduction</text>
      <rect x="498" y="92" width="24" height="110" rx="4" fill={p.amber} />
      <text x="510" y="218" textAnchor="middle" fill={p.text} fontSize="10.5" fontWeight="700">Cu²⁺ + 2e⁻ → Cu(s)</text>
      <text x="402" y="236" fill={p.muted} fontSize="10">[Cu²⁺] ↓ (Bridge feeds K⁺ here!)</text>

      {/* Salt Bridge U-tube */}
      <path d="M 190 168 L 190 112 Q 320 100 450 112 L 450 168" fill="none" stroke={p.cyan} strokeWidth="22" strokeLinecap="round" opacity="0.28" />
      <path d="M 190 168 L 190 112 Q 320 100 450 112 L 450 168" fill="none" stroke={p.cyan} strokeWidth="2" />
      <text x="320" y="128" textAnchor="middle" fill={p.cyan} fontSize="11" fontWeight="700">Salt Bridge (Agar + KCl / KNO₃)</text>
      <text x="320" y="145" textAnchor="middle" fill={p.text} fontSize="10.2">← Anions (Cl⁻)   |   Cations (K⁺) →</text>
      <text x="320" y="196" textAnchor="middle" fill={p.muted} fontSize="9.8">Maintains neutrality &amp; cuts LJP</text>
    </svg>
  );
};

export const SheElectrochemicalSeriesDiagram: React.FC = () => {
  const p = useCh11DiagramPalette();
  return (
    <svg viewBox="0 0 640 250" className="w-full h-auto block" role="img" aria-label="Electrochemical standard reduction potential series centred at SHE 0.00 V">
      <rect width="640" height="250" rx="14" fill={p.bg} />
      <text x="20" y="28" fill={p.text} fontSize="14" fontWeight="700">Standard Reduction Potential E° Series (298 K, Anchored at SHE = 0.00 V)</text>

      <rect x="20" y="42" width="380" height="192" rx="10" fill={p.card} stroke={p.border} />
      {/* Vertical potential bar */}
      <line x1="80" y1="62" x2="80" y2="218" stroke={p.amber} strokeWidth="3" />
      {[
        { y: 68, v: '+2.87 V', couple: 'F₂ / 2F⁻', tag: 'Strongest Oxidising Agent', col: p.rose },
        { y: 98, v: '+1.36 V', couple: 'Cl₂ / 2Cl⁻ (+0.80 Ag⁺)', tag: 'Higher E° → gets REDUCED', col: p.amber },
        { y: 128, v: '+0.34 V', couple: 'Cu²⁺ / Cu', tag: 'Noble vs H⁺ (no H₂ with HCl)', col: p.cyan },
        { y: 156, v: '0.00 V', couple: '2H⁺ / H₂ (SHE)', tag: 'Reference Zero Point', col: p.violet },
        { y: 184, v: '−0.76 V', couple: 'Zn²⁺ / Zn (−0.44 Fe)', tag: 'Displaces H₂ from acids', col: p.emerald },
        { y: 214, v: '−3.05 V', couple: 'Li⁺ / Li', tag: 'Strongest Reducing Metal', col: p.emerald },
      ].map((r) => (
        <g key={r.couple}>
          <circle cx="80" cy={r.y} r="4.5" fill={r.col} />
          <text x="32" y={r.y + 4} fill={r.col} fontSize="10" fontWeight="700">{r.v}</text>
          <text x="96" y={r.y + 4} fill={p.text} fontSize="10.8" fontWeight="700">{r.couple}</text>
          <text x="235" y={r.y + 4} fill={p.muted} fontSize="9.8">{r.tag}</text>
        </g>
      ))}

      <rect x="414" y="42" width="206" height="192" rx="10" fill={p.cardAlt} stroke={p.border} />
      <text x="428" y="64" fill={p.amber} fontSize="12" fontWeight="700">Diagnostic Series Rules</text>
      <text x="428" y="88" fill={p.text} fontSize="10.5">• Higher E° species oxidises any</text>
      <text x="428" y="102" fill={p.text} fontSize="10.5">  lower-E° reduced species.</text>
      <text x="428" y="128" fill={p.emerald} fontSize="10.5" fontWeight="700">• E°_cell = E°_cathode − E°_anode</text>
      <text x="428" y="152" fill={p.rose} fontSize="10.5" fontWeight="700">• Intensive Property Warning:</text>
      <text x="428" y="168" fill={p.text} fontSize="10">Doubling reaction NEVER</text>
      <text x="428" y="182" fill={p.text} fontSize="10">doubles E°; always combine</text>
      <text x="428" y="196" fill={p.text} fontSize="10">via ΔG° = −nFE° additivity!</text>
      <text x="428" y="218" fill={p.cyan} fontSize="10">n₃E°₃ = n₁E°₁ + n₂E°₂</text>
    </svg>
  );
};

export const NernstGibbsKTriangleDiagram: React.FC = () => {
  const p = useCh11DiagramPalette();
  return (
    <svg viewBox="0 0 640 245" className="w-full h-auto block" role="img" aria-label="Thermodynamic equivalence triangle between cell EMF, Gibbs free energy, and equilibrium constant K">
      <rect width="640" height="245" rx="14" fill={p.bg} />
      <text x="20" y="28" fill={p.text} fontSize="14" fontWeight="700">Nernst &amp; Electrochemical Thermodynamics Triangle (298.15 K)</text>

      {/* Top vertex: E_cell */}
      <rect x="210" y="46" width="220" height="58" rx="10" fill={p.amberBg} stroke={p.amber} />
      <text x="320" y="68" textAnchor="middle" fill={p.amber} fontSize="12" fontWeight="700">Cell EMF (E°_cell &amp; E_cell)</text>
      <text x="320" y="88" textAnchor="middle" fill={p.text} fontSize="11">E = E° − (0.0591 / n) log₁₀ Q</text>

      {/* Left vertex: Delta G */}
      <rect x="30" y="162" width="240" height="62" rx="10" fill={p.emeraldBg} stroke={p.emerald} />
      <text x="150" y="184" textAnchor="middle" fill={p.emerald} fontSize="12" fontWeight="700">Gibbs Energy (Maximum Work)</text>
      <text x="150" y="204" textAnchor="middle" fill={p.text} fontSize="11">Δ_r G° = −n F E°_cell = −w_max</text>

      {/* Right vertex: Equilibrium K */}
      <rect x="370" y="162" width="240" height="62" rx="10" fill={p.cyanBg} stroke={p.cyan} />
      <text x="490" y="184" textAnchor="middle" fill={p.cyan} fontSize="12" fontWeight="700">Equilibrium Constant K</text>
      <text x="490" y="204" textAnchor="middle" fill={p.text} fontSize="11">E°_cell = (0.0591 / n) log₁₀ K</text>

      {/* Connecting lines */}
      <line x1="250" y1="104" x2="155" y2="162" stroke={p.emerald} strokeWidth="2" />
      <text x="148" y="136" fill={p.emerald} fontSize="10" fontWeight="700">ΔG = −nFE</text>

      <line x1="390" y1="104" x2="485" y2="162" stroke={p.cyan} strokeWidth="2" />
      <text x="456" y="136" fill={p.cyan} fontSize="10" fontWeight="700">At Equil: E=0, Q=K</text>

      <line x1="270" y1="194" x2="370" y2="194" stroke={p.violet} strokeWidth="2" />
      <text x="320" y="186" textAnchor="middle" fill={p.violet} fontSize="10" fontWeight="700">−RT ln K</text>
    </svg>
  );
};

export const ConductanceWheatstoneDilutionDiagram: React.FC = () => {
  const p = useCh11DiagramPalette();
  return (
    <svg viewBox="0 0 640 245" className="w-full h-auto block" role="img" aria-label="AC Wheatstone bridge conductivity measurement and opposite dilution trends of kappa and Lambda_m">
      <rect width="640" height="245" rx="14" fill={p.bg} />
      <text x="20" y="28" fill={p.text} fontSize="14" fontWeight="700">Conductivity Cell Bridge (AC Source) &amp; Opposite Dilution Behaviour</text>

      <rect x="20" y="44" width="295" height="186" rx="10" fill={p.card} stroke={p.border} />
      <text x="34" y="65" fill={p.cyan} fontSize="12" fontWeight="700">Wheatstone AC Resistance Measurement</text>
      <text x="34" y="88" fill={p.text} fontSize="10.5">1. AC Oscillator (550–5000 Hz) avoids DC</text>
      <text x="34" y="103" fill={p.muted} fontSize="10">   electrolysis/concentration polarization!</text>
      <text x="34" y="126" fill={p.text} fontSize="10.5">2. Platinized Pt electrodes raise area A.</text>
      <text x="34" y="150" fill={p.amber} fontSize="11" fontWeight="700">Cell Constant G* = l / A = R · κ</text>
      <text x="34" y="172" fill={p.text} fontSize="10.5">3. Find unknown κ = G* / R cleanly</text>
      <text x="34" y="190" fill={p.muted} fontSize="10">   after calibrating G* with standard KCl.</text>

      <rect x="330" y="44" width="290" height="186" rx="10" fill={p.cardAlt} stroke={p.border} />
      <text x="344" y="65" fill={p.amber} fontSize="12" fontWeight="700">Dilution Trap: κ Decreases, Λ_m Increases!</text>
      <rect x="344" y="80" width="262" height="60" rx="8" fill={p.roseBg} stroke={p.rose} />
      <text x="354" y="99" fill={p.rose} fontSize="11" fontWeight="700">Specific Conductivity κ  DECREASES (↓)</text>
      <text x="354" y="116" fill={p.text} fontSize="10">Ions per unit volume (1 cm³) DROP on adding</text>
      <text x="354" y="130" fill={p.muted} fontSize="10">more solvent (both strong &amp; weak electrolytes)!</text>

      <rect x="344" y="150" width="262" height="66" rx="8" fill={p.emeraldBg} stroke={p.emerald} />
      <text x="354" y="169" fill={p.emerald} fontSize="11" fontWeight="700">Molar Conductivity Λ_m INCREASES (↑)</text>
      <text x="354" y="186" fill={p.text} fontSize="10">Total volume V holding 1 mol grows faster than</text>
      <text x="354" y="200" fill={p.muted} fontSize="10">κ drops: Λ_m = κ · V (freedom ↑ / α ↑)!</text>
    </svg>
  );
};

export const DebyeHuckelVsOstwaldCurvesDiagram: React.FC = () => {
  const p = useCh11DiagramPalette();
  return (
    <svg viewBox="0 0 640 245" className="w-full h-auto block" role="img" aria-label="Lambda_m vs square root of concentration comparing linear strong KCl vs steep weak CH3COOH">
      <rect width="640" height="245" rx="14" fill={p.bg} />
      <text x="20" y="28" fill={p.text} fontSize="14" fontWeight="700">Λ_m vs √C Curves: Strong Electrolyte Extrapolation vs Weak Electrolyte Surge</text>

      <rect x="20" y="44" width="350" height="186" rx="10" fill={p.card} stroke={p.border} />
      <line x1="65" y1="62" x2="65" y2="200" stroke={p.muted} strokeWidth="1.5" />
      <line x1="65" y1="200" x2="345" y2="200" stroke={p.muted} strokeWidth="1.5" />
      <text x="28" y="140" fill={p.muted} fontSize="10.5" transform="rotate(-90 28 140)">Λ_m (S cm² mol⁻¹)</text>
      <text x="175" y="220" fill={p.muted} fontSize="10.5">√C (mol¹/² L⁻¹/²)</text>

      {/* Strong electrolyte linear line */}
      <line x1="65" y1="126" x2="335" y2="152" stroke={p.cyan} strokeWidth="2.8" />
      <circle cx="65" cy="126" r="4" fill={p.cyan} />
      <text x="72" y="122" fill={p.cyan} fontSize="10.5" fontWeight="700">Λ_m° (KCl Strong: Linear intercept!)</text>

      {/* Weak electrolyte steep hyperbola */}
      <path d="M 70 72 Q 82 178 335 190" fill="none" stroke={p.amber} strokeWidth="2.8" />
      <circle cx="65" cy="70" r="4" fill={p.amber} />
      <text x="76" y="74" fill={p.amber} fontSize="10.5" fontWeight="700">CH₃COOH (Weak: Steep α → 1 rise)</text>
      <text x="155" y="182" fill={p.muted} fontSize="9.8">Cannot extrapolate linearly!</text>

      <rect x="384" y="44" width="236" height="186" rx="10" fill={p.cardAlt} stroke={p.border} />
      <text x="398" y="66" fill={p.amber} fontSize="12" fontWeight="700">Kohlrausch Workaround</text>
      <text x="398" y="90" fill={p.text} fontSize="10.5">Strong: Λ_m = Λ_m° − A√C</text>
      <text x="398" y="106" fill={p.muted} fontSize="9.8">Mobility rises smoothly as drag falls.</text>
      <text x="398" y="132" fill={p.amber} fontSize="10.5" fontWeight="700">Weak: α = Λ_m / Λ_m°</text>
      <text x="398" y="148" fill={p.text} fontSize="10">Get Λ_m°(HAc) indirectly via</text>
      <text x="398" y="164" fill={p.cyan} fontSize="10.5" fontWeight="700">Λ°(HCl) + Λ°(NaAc) − Λ°(NaCl)</text>
      <text x="398" y="192" fill={p.emerald} fontSize="10.5" fontWeight="700">K_a = Cα² / (1 − α)</text>
      <text x="398" y="210" fill={p.muted} fontSize="9.8">Also yields K_sp from κ_salt!</text>
    </svg>
  );
};

export const ElectrolysisDischargeFaradayDiagram: React.FC = () => {
  const p = useCh11DiagramPalette();
  return (
    <svg viewBox="0 0 640 245" className="w-full h-auto block" role="img" aria-label="Electrolytic polarity reversal, oxygen overpotential in brine, and Faraday laws">
      <rect width="640" height="245" rx="14" fill={p.bg} />
      <text x="20" y="28" fill={p.text} fontSize="14" fontWeight="700">Electrolytic Cells: Polarity Reversal, Overpotential &amp; Faraday’s Laws</text>

      <rect x="20" y="44" width="292" height="186" rx="10" fill={p.card} stroke={p.border} />
      <text x="34" y="65" fill={p.rose} fontSize="12" fontWeight="700">Sign Flip vs Oxidation Site Invariance</text>
      <text x="34" y="88" fill={p.text} fontSize="10.5">• Anode = **POSITIVE (+)** (Oxidation STILL here)</text>
      <text x="34" y="106" fill={p.text} fontSize="10.5">• Cathode = **NEGATIVE (−)** (Reduction STILL here)</text>
      <rect x="34" y="122" width="264" height="94" rx="8" fill={p.cyanBg} stroke={p.cyan} />
      <text x="44" y="141" fill={p.cyan} fontSize="11" fontWeight="700">Conc. Brine (NaCl aq) Kinetic Trap</text>
      <text x="44" y="159" fill={p.text} fontSize="10">• Cathode: H₂O beats Na⁺ → H₂(g) + OH⁻</text>
      <text x="44" y="175" fill={p.text} fontSize="10">• Anode: Cl₂ (+1.36 V) beats O₂ (+1.23 V)</text>
      <text x="44" y="191" fill={p.amber} fontSize="10" fontWeight="700">  because sluggish O₂ carries high OVERPOTENTIAL!</text>

      <rect x="328" y="44" width="292" height="186" rx="10" fill={p.cardAlt} stroke={p.border} />
      <text x="342" y="65" fill={p.amber} fontSize="12" fontWeight="700">Faraday’s First &amp; Second Laws</text>
      <text x="342" y="90" fill={p.emerald} fontSize="11" fontWeight="700">1st: w = Z Q = (M / n_f F) · I t</text>
      <text x="342" y="108" fill={p.muted} fontSize="10">1 Faraday = N_A·e ≈ 96485 ≈ 96500 C mol⁻¹</text>
      <text x="342" y="138" fill={p.cyan} fontSize="11" fontWeight="700">2nd (Series): w₁ / w₂ = E₁ / E₂</text>
      <text x="342" y="156" fill={p.muted} fontSize="10">Identical Q deposits equal EQUIVALENTS!</text>
      <text x="342" y="182" fill={p.text} fontSize="10">• 1 mol H₂O → ½ O₂ consumes 2 F (NOT 4 F!)</text>
      <text x="342" y="200" fill={p.text} fontSize="10">• 1 mol MnO₄⁻ → Mn²⁺ consumes 5 F</text>
    </svg>
  );
};

export const BatteriesPrimarySecondaryDiagram: React.FC = () => {
  const p = useCh11DiagramPalette();
  return (
    <svg viewBox="0 0 640 245" className="w-full h-auto block" role="img" aria-label="Comparison of Primary Dry and Mercury cells vs Secondary Lead-Acid and Ni-Cd batteries">
      <rect width="640" height="245" rx="14" fill={p.bg} />
      <text x="20" y="28" fill={p.text} fontSize="14" fontWeight="700">Primary Non-Rechargeable vs Secondary Rechargeable Batteries</text>

      <rect x="20" y="44" width="292" height="186" rx="10" fill={p.card} stroke={p.amber} />
      <text x="34" y="65" fill={p.amber} fontSize="12" fontWeight="700">Primary Cells (Single Discharge Cycle)</text>
      <rect x="32" y="78" width="268" height="66" rx="8" fill={p.amberBg} />
      <text x="42" y="96" fill={p.amber} fontSize="11" fontWeight="700">Dry Cell (~1.5 V drops over life)</text>
      <text x="42" y="112" fill={p.text} fontSize="10">Anode: Zn → Zn²⁺; Cathode: MnO₂→MnO(OH)</text>
      <text x="42" y="128" fill={p.muted} fontSize="9.8">Zn²⁺ complexes NH₃ to prevent gas burst.</text>

      <rect x="32" y="152" width="268" height="66" rx="8" fill={p.emeraldBg} />
      <text x="42" y="170" fill={p.emerald} fontSize="11" fontWeight="700">Mercury Cell (Rock-Steady 1.35 V!)</text>
      <text x="42" y="186" fill={p.text} fontSize="10">Overall: Zn(Hg) + HgO(s) → ZnO(s) + Hg(l)</text>
      <text x="42" y="202" fill={p.muted} fontSize="9.8">No ion change in overall eq ⟹ Q fixed!</text>

      <rect x="328" y="44" width="292" height="186" rx="10" fill={p.card} stroke={p.cyan} />
      <text x="342" y="65" fill={p.cyan} fontSize="12" fontWeight="700">Secondary Cells (Reversible Recharge)</text>
      <rect x="340" y="78" width="268" height="72" rx="8" fill={p.cyanBg} />
      <text x="350" y="96" fill={p.cyan} fontSize="11" fontWeight="700">Lead-Acid Battery (2.0 V/cell, 38% H₂SO₄)</text>
      <text x="350" y="112" fill={p.text} fontSize="9.8">Pb + PbO₂ + 2H₂SO₄ ⇌ 2PbSO₄(s) + 2H₂O</text>
      <text x="350" y="128" fill={p.muted} fontSize="9.6">Discharge consumes acid (density drops!).</text>

      <rect x="340" y="158" width="268" height="60" rx="8" fill={p.violetBg} />
      <text x="350" y="176" fill={p.violet} fontSize="11" fontWeight="700">Nickel–Cadmium (~1.4 V, KOH)</text>
      <text x="350" y="192" fill={p.text} fontSize="9.8">Cd + 2NiO(OH) + 2H₂O ⇌ Cd(OH)₂ + 2Ni(OH)₂</text>
      <text x="350" y="208" fill={p.muted} fontSize="9.6">Long life, Cd/OH⁻ stable EMF.</text>
    </svg>
  );
};

export const H2O2FuelCellSchematicDiagram: React.FC = () => {
  const p = useCh11DiagramPalette();
  return (
    <svg viewBox="0 0 640 240" className="w-full h-auto block" role="img" aria-label="Hydrogen Oxygen Alkaline Fuel Cell schematic and efficiency advantage">
      <rect width="640" height="240" rx="14" fill={p.bg} />
      <text x="20" y="28" fill={p.text} fontSize="14" fontWeight="700">H₂–O₂ Alkaline Fuel Cell (~70% Efficiency, Apollo Clean Water Exhaust)</text>

      <rect x="20" y="44" width="380" height="180" rx="10" fill={p.card} stroke={p.emerald} />
      <rect x="34" y="64" width="102" height="142" rx="8" fill={p.amberBg} stroke={p.amber} />
      <text x="85" y="88" textAnchor="middle" fill={p.amber} fontSize="11" fontWeight="700">H₂ Fuel In →</text>
      <text x="85" y="116" textAnchor="middle" fill={p.text} fontSize="10" fontWeight="700">Anode (−) Pt/Pd</text>
      <text x="85" y="138" textAnchor="middle" fill={p.text} fontSize="9.5">2H₂ + 4OH⁻</text>
      <text x="85" y="154" textAnchor="middle" fill={p.text} fontSize="9.5">→ 4H₂O + 4e⁻</text>

      <rect x="148" y="64" width="124" height="142" rx="8" fill={p.cyanBg} stroke={p.cyan} />
      <text x="210" y="96" textAnchor="middle" fill={p.cyan} fontSize="11" fontWeight="700">Hot Conc. NaOH</text>
      <text x="210" y="114" textAnchor="middle" fill={p.cyan} fontSize="11" fontWeight="700">OH⁻ Migration ←</text>
      <text x="210" y="150" textAnchor="middle" fill={p.text} fontSize="10.5" fontWeight="700">Pure H₂O Vapour</text>
      <text x="210" y="168" textAnchor="middle" fill={p.emerald} fontSize="10">Zero Pollution!</text>

      <rect x="284" y="64" width="102" height="142" rx="8" fill={p.emeraldBg} stroke={p.emerald} />
      <text x="335" y="88" textAnchor="middle" fill={p.emerald} fontSize="11" fontWeight="700">← O₂ Oxidant</text>
      <text x="335" y="116" textAnchor="middle" fill={p.text} fontSize="10" fontWeight="700">Cathode (+) C/Pt</text>
      <text x="335" y="138" textAnchor="middle" fill={p.text} fontSize="9.5">O₂ + 2H₂O + 4e⁻</text>
      <text x="335" y="154" textAnchor="middle" fill={p.text} fontSize="9.5">→ 4OH⁻</text>

      <rect x="414" y="44" width="206" height="180" rx="10" fill={p.cardAlt} stroke={p.border} />
      <text x="428" y="66" fill={p.amber} fontSize="12" fontWeight="700">Why Fuel Cells Excel</text>
      <text x="428" y="90" fill={p.text} fontSize="10.5">• Continuous reactant feed:</text>
      <text x="428" y="105" fill={p.muted} fontSize="10">  never runs flat like batteries!</text>
      <text x="428" y="130" fill={p.emerald} fontSize="11" fontWeight="700">η_thermo = ΔG / ΔH ≈ 83%</text>
      <text x="428" y="148" fill={p.text} fontSize="10">Practical efficiency ~70% vs</text>
      <text x="428" y="164" fill={p.muted} fontSize="10">~40% thermal Carnot plants.</text>
      <text x="428" y="194" fill={p.cyan} fontSize="10.5" fontWeight="700">Net: 2H₂ + O₂ → 2H₂O</text>
    </svg>
  );
};

export const IronCorrosionSacrificialDiagram: React.FC = () => {
  const p = useCh11DiagramPalette();
  return (
    <svg viewBox="0 0 640 245" className="w-full h-auto block" role="img" aria-label="Electrochemical iron rusting micro-cell in moist air vs Zn galvanization and Sn scratch trap">
      <rect width="640" height="245" rx="14" fill={p.bg} />
      <text x="20" y="28" fill={p.text} fontSize="14" fontWeight="700">Iron Rusting Local Galvanic Cell &amp; Sacrificial Zn vs Tin Scratch Trap</text>

      <rect x="20" y="44" width="350" height="186" rx="10" fill={p.card} stroke={p.rose} />
      <text x="34" y="65" fill={p.rose} fontSize="12" fontWeight="700">Moist Aerated Water Drop on Steel (Fe)</text>
      <rect x="34" y="78" width="322" height="62" rx="8" fill={p.cyanBg} stroke={p.cyan} />
      <text x="44" y="96" fill={p.cyan} fontSize="10.8" fontWeight="700">Water Film + Dissolved CO₂/NaCl (Electrolyte)</text>
      <text x="44" y="114" fill={p.text} fontSize="10">Cathode Zone (Drop edge): O₂ + 4H⁺ + 4e⁻ → 2H₂O (+1.23 V)</text>
      <text x="44" y="129" fill={p.muted} fontSize="9.8">H⁺ comes from H₂O + CO₂ ⇌ H₂CO₃ (acid speed-up!)</text>

      <rect x="34" y="148" width="322" height="70" rx="8" fill={p.roseBg} stroke={p.rose} />
      <text x="44" y="167" fill={p.rose} fontSize="10.8" fontWeight="700">Anode Spot (Fe Oxidizes: E° = −0.44 V)</text>
      <text x="44" y="185" fill={p.text} fontSize="10">2Fe(s) → 2Fe²⁺ + 4e⁻  (e⁻ migrate inside Fe metal)</text>
      <text x="44" y="203" fill={p.amber} fontSize="10" fontWeight="700">Final Aerial Rust: Fe²⁺ + ½O₂ → Fe₂O₃·xH₂O (+ 4H⁺ back!)</text>

      <rect x="384" y="44" width="236" height="186" rx="10" fill={p.cardAlt} stroke={p.border} />
      <text x="398" y="65" fill={p.emerald} fontSize="12" fontWeight="700">Sacrificial Scratch Rule</text>
      <rect x="396" y="78" width="212" height="66" rx="7" fill={p.emeraldBg} stroke={p.emerald} />
      <text x="406" y="96" fill={p.emerald} fontSize="11" fontWeight="700">Galvanized Fe (Zn: −0.76 V)</text>
      <text x="406" y="112" fill={p.text} fontSize="10">Even if scratched, Zn sacrifices</text>
      <text x="406" y="126" fill={p.text} fontSize="10">itself while Fe stays protected!</text>

      <rect x="396" y="152" width="212" height="66" rx="7" fill={p.roseBg} stroke={p.rose} />
      <text x="406" y="170" fill={p.rose} fontSize="11" fontWeight="700">Tin-Plated Fe (Sn: −0.14 V)</text>
      <text x="406" y="186" fill={p.text} fontSize="10">⚠ If scratched, Fe (−0.44 V)</text>
      <text x="406" y="200" fill={p.text} fontSize="10">becomes anode &amp; rusts FASTER!</text>
    </svg>
  );
};

export function renderChapter11Diagram(key: string): React.ReactNode {
  switch (key) {
    case 'echem-daniell-opposition-regimes':
      return <DaniellOppositionRegimesDiagram />;
    case 'galvanic-daniell-salt-bridge':
      return <GalvanicDaniellSaltBridgeDiagram />;
    case 'she-electrochemical-series-ladder':
      return <SheElectrochemicalSeriesDiagram />;
    case 'nernst-gibbs-k-triangle':
      return <NernstGibbsKTriangleDiagram />;
    case 'conductance-wheatstone-dilution-curves':
      return <ConductanceWheatstoneDilutionDiagram />;
    case 'debye-huckel-vs-ostwald-curves':
      return <DebyeHuckelVsOstwaldCurvesDiagram />;
    case 'electrolysis-discharge-faraday-flow':
      return <ElectrolysisDischargeFaradayDiagram />;
    case 'batteries-primary-secondary-map':
      return <BatteriesPrimarySecondaryDiagram />;
    case 'h2-o2-fuel-cell-schematic':
      return <H2O2FuelCellSchematicDiagram />;
    case 'iron-corrosion-sacrificial-anode':
      return <IronCorrosionSacrificialDiagram />;
    default:
      return null;
  }
}
