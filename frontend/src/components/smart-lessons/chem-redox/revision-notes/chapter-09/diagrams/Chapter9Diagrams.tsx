import React from 'react';
import { useSafeIsLight } from '../../../../shared/chem-revision/ChemMathView';

function useDiagramPalette() {
  const isLight = useSafeIsLight();
  return {
    isLight,
    bg: isLight ? '#f8fafc' : '#050814',
    card: isLight ? '#ffffff' : '#0a1026',
    cardAlt: isLight ? '#f1f5f9' : '#0d1533',
    border: isLight ? '#cbd5e1' : 'rgba(255,255,255,0.16)',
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

// 1. Classical Redox Compass: Oxidation vs Reduction Complementary Definitions
export const ClassicalRedoxCompassSVG: React.FC = () => {
  const p = useDiagramPalette();
  return (
    <svg viewBox="0 0 640 215" className="w-full h-auto block" role="img" aria-label="Classical definitions of oxidation and reduction happening simultaneously">
      <rect x="0" y="0" width="640" height="215" rx="12" fill={p.bg} />
      <text x="320" y="21" textAnchor="middle" fontSize="12" fontWeight="bold" fill={p.text}>
        Classical Idea: Complementary Oxidation &amp; Reduction (2CuO + H₂ → Cu + H₂O / H₂S + Cl₂)
      </text>

      <rect x="16" y="34" width="294" height="166" rx="10" fill={p.card} stroke={p.amber} />
      <text x="163" y="53" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill={p.amber}>
        OXIDATION (Classical Criteria)
      </text>
      {[
        '+ Oxygen:  2 Mg + O₂ → 2 MgO',
        '+ Electronegative element (F, Cl, S): Mg + Cl₂ → MgCl₂',
        '− Hydrogen:  2 H₂S + O₂ → 2 S↓ + 2 H₂O',
        '− Electropositive metal (K): 2 K₄[Fe(CN)₆] + H₂O₂ → Fe³⁺',
      ].map((t, i) => (
        <g key={t}>
          <rect x="28" y={64 + i * 32} width="270" height="26" rx="5" fill={p.cardAlt} />
          <text x="36" y={81 + i * 32} fontSize="8.8" fill={p.text}>{t}</text>
        </g>
      ))}

      <rect x="330" y="34" width="294" height="166" rx="10" fill={p.card} stroke={p.cyan} />
      <text x="477" y="53" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill={p.cyan}>
        REDUCTION (Classical Exact Mirror)
      </text>
      {[
        '− Oxygen:  2 HgO(s) → 2 Hg(l) + O₂(g)',
        '− Electronegative element:  2 FeCl₃ + H₂ → 2 FeCl₂ + 2 HCl',
        '+ Hydrogen:  CH₂=CH₂ + H₂ → CH₃–CH₃',
        '+ Electropositive element:  2 HgCl₂ + SnCl₂ → Hg₂Cl₂ + SnCl₄',
      ].map((t, i) => (
        <g key={t}>
          <rect x="342" y={64 + i * 32} width="270" height="26" rx="5" fill={p.cardAlt} />
          <text x="350" y={81 + i * 32} fontSize="8.8" fill={p.text}>{t}</text>
        </g>
      ))}
    </svg>
  );
};

// 2. Electron Transfer (OIL RIG), Half-Reactions & Agent Swap
export const ElectronTransferOilRigSVG: React.FC = () => {
  const p = useDiagramPalette();
  return (
    <svg viewBox="0 0 640 210" className="w-full h-auto block" role="img" aria-label="OIL RIG electron transfer diagram for 2Na + Cl2 and Zn + Cu2+">
      <rect x="0" y="0" width="640" height="210" rx="12" fill={p.bg} />
      <text x="320" y="21" textAnchor="middle" fontSize="12" fontWeight="bold" fill={p.text}>
        Electron Transfer Mechanism (OIL RIG): Oxidation Is Loss, Reduction Is Gain
      </text>

      <rect x="20" y="38" width="240" height="122" rx="10" fill={p.card} stroke={p.amber} />
      <text x="140" y="58" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill={p.amber}>REDUCING AGENT (Reductant)</text>
      <text x="140" y="80" textAnchor="middle" fontSize="11" fontWeight="bold" fill={p.text}>Zn(s) → Zn²⁺(aq) + 2 e⁻</text>
      <text x="140" y="102" textAnchor="middle" fontSize="9.2" fill={p.emerald}>Undergoes OXIDATION (loses e⁻)</text>
      <text x="140" y="122" textAnchor="middle" fontSize="8.8" fill={p.muted}>Oxidation state climbs (0 → +2)</text>
      <text x="140" y="144" textAnchor="middle" fontSize="8.8" fontWeight="bold" fill={p.amber}>Zinc strip visibly dissolves!</text>

      <rect x="380" y="38" width="240" height="122" rx="10" fill={p.card} stroke={p.cyan} />
      <text x="500" y="58" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill={p.cyan}>OXIDIZING AGENT (Oxidant)</text>
      <text x="500" y="80" textAnchor="middle" fontSize="11" fontWeight="bold" fill={p.text}>Cu²⁺(aq) + 2 e⁻ → Cu(s)</text>
      <text x="500" y="102" textAnchor="middle" fontSize="9.2" fill={p.rose}>Undergoes REDUCTION (gains e⁻)</text>
      <text x="500" y="122" textAnchor="middle" fontSize="8.8" fill={p.muted}>Oxidation state drops (+2 → 0)</text>
      <text x="500" y="144" textAnchor="middle" fontSize="8.8" fontWeight="bold" fill={p.cyan}>Blue Cu²⁺ colour fades; reddish Cu plates!</text>

      {/* Transfer arrow */}
      <line x1="266" y1="88" x2="372" y2="88" stroke={p.emerald} strokeWidth="3" />
      <polygon points="372,88 363,83 363,93" fill={p.emerald} />
      <rect x="282" y="64" width="76" height="19" rx="5" fill={p.cardAlt} stroke={p.emerald} />
      <text x="320" y="77" textAnchor="middle" fontSize="9" fontWeight="bold" fill={p.emerald}>2 e⁻ transfer</text>

      <rect x="20" y="170" width="600" height="28" rx="7" fill={p.cardAlt} stroke={p.violet} />
      <text x="320" y="188" textAnchor="middle" fontSize="9.3" fontWeight="bold" fill={p.violet}>
        Activity Preference: Zn loses e⁻ to Cu²⁺ (K_c ≈ 10³⁷), Cu loses e⁻ to Ag⁺, YET Ag cannot displace Cu²⁺ or Zn²⁺!
      </text>
    </svg>
  );
};

// 3. Oxidation Number Priority Hierarchy & Electronegativity Splitting
export const OxidationPriorityLadderSVG: React.FC = () => {
  const p = useDiagramPalette();
  const tiers = [
    { rank: '1', rule: 'Free Element / Homonuclear (Fe, O₂, O₃, P₄, S₈)', val: '0 always', c: p.muted },
    { rank: '2', rule: 'Fluorine (F) in ANY compound (most electronegative!)', val: '−1 STRICTLY', c: p.rose },
    { rank: '3', rule: 'Alkali Metals (Group 1) & Alkaline Earths (Group 2)', val: '+1  /  +2', c: p.emerald },
    { rank: '4', rule: 'Hydrogen (H): +1 nonmetals; −1 active Metal Hydrides', val: '+1 (NaH: −1)', c: p.cyan },
    { rank: '5', rule: 'Oxygen (O): −2 normal; −1 peroxide; −½ KO₂; +2 OF₂', val: '−2 (F overrides!)', c: p.amber },
    { rank: '6', rule: 'Algebraic Sum Rule (Molecule = 0; Polyatomic Ion = q)', val: 'Σ nᵢ xᵢ = Q', c: p.violet },
  ];
  return (
    <svg viewBox="0 0 640 230" className="w-full h-auto block" role="img" aria-label="Priority rules ladder for assigning oxidation numbers">
      <rect x="0" y="0" width="640" height="230" rx="12" fill={p.bg} />
      <text x="320" y="21" textAnchor="middle" fontSize="12" fontWeight="bold" fill={p.text}>
        Priority Assignment Ladder for Oxidation Numbers (Higher Tier Overrides Lower Tier!)
      </text>
      {tiers.map((t, i) => {
        const y = 32 + i * 31;
        return (
          <g key={t.rank}>
            <rect x="16" y={y} width="608" height="26" rx="6" fill={p.card} stroke={t.c} strokeOpacity="0.65" />
            <circle cx="34" cy={y + 13} r="9" fill={t.c} fillOpacity="0.2" />
            <text x="34" y={y + 16.5} textAnchor="middle" fontSize="9.5" fontWeight="bold" fill={t.c}>{t.rank}</text>
            <text x="54" y={y + 16.5} fontSize="9.3" fill={p.text}>{t.rule}</text>
            <text x="612" y={y + 16.5} textAnchor="end" fontSize="9.3" fontWeight="bold" fill={t.c}>{t.val}</text>
          </g>
        );
      })}
    </svg>
  );
};

// 4. Structural Peroxide & Mixed-Valence Oxidation State Traps (CrO5, H2SO5, S4O6^2-, CaOCl2)
export const StructuralPeroxideExceptionsSVG: React.FC = () => {
  const p = useDiagramPalette();
  return (
    <svg viewBox="0 0 640 225" className="w-full h-auto block" role="img" aria-label="Structural oxidation state structures of CrO5 butterfly peroxide, H2SO5, S4O6 2- and CaOCl2">
      <rect x="0" y="0" width="640" height="225" rx="12" fill={p.bg} />
      <text x="320" y="21" textAnchor="middle" fontSize="12" fontWeight="bold" fill={p.text}>
        Structural Exceptions When Naïve Formula Rule Gives Impossible / Mixed States
      </text>

      {/* CrO5 Butterfly */}
      <rect x="16" y="34" width="146" height="176" rx="9" fill={p.card} stroke={p.cyan} />
      <text x="89" y="52" textAnchor="middle" fontSize="10" fontWeight="bold" fill={p.cyan}>CrO₅ (Cr = +6!)</text>
      <circle cx="89" cy="108" r="12" fill={p.cardAlt} stroke={p.cyan} />
      <text x="89" y="112" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill={p.text}>Cr</text>
      <text x="89" y="75" textAnchor="middle" fontSize="9" fontWeight="bold" fill={p.amber}>O (−2, double)</text>
      <line x1="89" y1="80" x2="89" y2="96" stroke={p.amber} strokeWidth="2" />
      <line x1="77" y1="108" x2="54" y2="96" stroke={p.rose} />
      <line x1="77" y1="108" x2="54" y2="122" stroke={p.rose} />
      <line x1="54" y1="96" x2="54" y2="122" stroke={p.rose} strokeWidth="2.5" />
      <line x1="101" y1="108" x2="124" y2="96" stroke={p.rose} />
      <line x1="101" y1="108" x2="124" y2="122" stroke={p.rose} />
      <line x1="124" y1="96" x2="124" y2="122" stroke={p.rose} strokeWidth="2.5" />
      <text x="43" y="112" fontSize="8.2" fontWeight="bold" fill={p.rose}>O−O</text>
      <text x="128" y="112" fontSize="8.2" fontWeight="bold" fill={p.rose}>O−O</text>
      <text x="89" y="150" textAnchor="middle" fontSize="8.5" fill={p.rose}>2 Peroxo (−1 × 4 = −4)</text>
      <text x="89" y="165" textAnchor="middle" fontSize="8.5" fill={p.amber}>+ 1 Oxo (−2) = +6 max!</text>
      <text x="89" y="192" textAnchor="middle" fontSize="8.2" fill={p.muted}>Naïve +10 impossible (d⁶!)</text>

      {/* H2SO5 / H2S2O8 */}
      <rect x="170" y="34" width="148" height="176" rx="9" fill={p.card} stroke={p.amber} />
      <text x="244" y="52" textAnchor="middle" fontSize="10" fontWeight="bold" fill={p.amber}>H₂SO₅ &amp; H₂S₂O₈ (S = +6)</text>
      <text x="244" y="76" textAnchor="middle" fontSize="8.6" fill={p.text}>Caro’s H₂SO₅: 1 −O−O− link</text>
      <text x="244" y="92" textAnchor="middle" fontSize="8.6" fill={p.rose}>2 O(−1) + 3 O(−2) → S = +6</text>
      <line x1="184" y1="108" x2="304" y2="108" stroke={p.border} />
      <text x="244" y="128" textAnchor="middle" fontSize="8.6" fill={p.text}>Marshall’s H₂S₂O₈:</text>
      <text x="244" y="144" textAnchor="middle" fontSize="8.6" fill={p.text}>HO₃S−O−O−SO₃H</text>
      <text x="244" y="162" textAnchor="middle" fontSize="8.6" fill={p.rose}>2 Peroxo (−1) + 6 Oxo (−2)</text>
      <text x="244" y="190" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill={p.emerald}>Group 16 max is +6 (never +7/+8!)</text>

      {/* S4O6^2- */}
      <rect x="326" y="34" width="148" height="176" rx="9" fill={p.card} stroke={p.emerald} />
      <text x="400" y="52" textAnchor="middle" fontSize="10" fontWeight="bold" fill={p.emerald}>S₄O₆²⁻ (+2.5 Avg)</text>
      <text x="400" y="82" textAnchor="middle" fontSize="9.2" fontWeight="bold" fill={p.text}>O₃S — S — S — SO₃²⁻</text>
      <text x="400" y="106" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill={p.cyan}>+5    0     0    +5</text>
      <text x="400" y="132" textAnchor="middle" fontSize="8.5" fill={p.muted}>S−S homonuclear bonds</text>
      <text x="400" y="146" textAnchor="middle" fontSize="8.5" fill={p.muted}>split e⁻ identically (0)</text>
      <text x="400" y="176" textAnchor="middle" fontSize="8.8" fontWeight="bold" fill={p.emerald}>Avg = (5+0+0+5)/4 = +2.5</text>
      <text x="400" y="194" textAnchor="middle" fontSize="8.2" fill={p.amber}>Same idea for Fe₃O₄ (+2, +3, +3)</text>

      {/* CaOCl2 & NH4NO3 */}
      <rect x="482" y="34" width="142" height="176" rx="9" fill={p.card} stroke={p.violet} />
      <text x="553" y="52" textAnchor="middle" fontSize="10" fontWeight="bold" fill={p.violet}>Mixed Ions: CaOCl₂</text>
      <text x="553" y="78" textAnchor="middle" fontSize="9" fontWeight="bold" fill={p.text}>Ca²⁺ (OCl⁻) (Cl⁻)</text>
      <text x="553" y="102" textAnchor="middle" fontSize="9" fontWeight="bold" fill={p.cyan}>Cl in OCl⁻ = +1</text>
      <text x="553" y="120" textAnchor="middle" fontSize="9" fontWeight="bold" fill={p.rose}>Cl in Cl⁻  = −1</text>
      <line x1="496" y1="136" x2="610" y2="136" stroke={p.border} />
      <text x="553" y="156" textAnchor="middle" fontSize="9" fontWeight="bold" fill={p.text}>NH₄NO₃ Nitrogen:</text>
      <text x="553" y="174" textAnchor="middle" fontSize="8.8" fill={p.emerald}>NH₄⁺ (−3) &amp; NO₃⁻ (+5)</text>
      <text x="553" y="192" textAnchor="middle" fontSize="8.3" fill={p.muted}>Avg N = +1; Avg Cl = 0!</text>
    </svg>
  );
};

// 5. Types of Redox Reactions & Non-Redox Checks
export const RedoxTypesTaxonomySVG: React.FC = () => {
  const p = useDiagramPalette();
  const rows = [
    { typ: 'Combination (A + B → C)', ex: 'C + O₂ → CO₂  (0 → +4)', rule: 'Requires ≥ 1 free element in reactants', c: p.cyan },
    { typ: 'Decomposition (C → A + B)', ex: '2 H₂O → 2 H₂ + O₂  (NOT CaCO₃!)', rule: 'Must yield ≥ 1 elemental product (or change ox state)', c: p.amber },
    { typ: 'Metal / Nonmetal Displacement', ex: 'Zn + Cu²⁺ → Zn²⁺ + Cu | Cl₂ + 2Br⁻', rule: 'Higher reactivity / lower E° metal displaces lower one', c: p.emerald },
    { typ: 'Disproportionation (Intermediate!)', ex: 'Cl₂(0) + 2OH⁻ → Cl⁻(−1) + OCl⁻(+1)', rule: 'SAME element in intermediate ox state goes BOTH up & down!', c: p.violet },
    { typ: 'Comproportionation (Reverse)', ex: 'IO₃⁻(+5) + 5I⁻(−1) + 6H⁺ → 3I₂(0)', rule: 'Two states of SAME element merge cleanly into intermediate state', c: p.orange },
    { typ: 'Non-Redox Traps (Δx = 0)', ex: 'CaCO₃ → CaO+CO₂ | CrO₄²⁻ ↔ Cr₂O₇²⁻', rule: 'Acid–base neutralizations & precipitations have Δx = 0 strictly!', c: p.rose },
  ];
  return (
    <svg viewBox="0 0 640 236" className="w-full h-auto block" role="img" aria-label="Classification of redox and non-redox reaction types including disproportionation">
      <rect x="0" y="0" width="640" height="236" rx="12" fill={p.bg} />
      <text x="320" y="21" textAnchor="middle" fontSize="12" fontWeight="bold" fill={p.text}>
        Redox Reaction Classification &amp; Classic Non-Redox Disguise Traps
      </text>
      {rows.map((r, i) => {
        const y = 34 + i * 32;
        return (
          <g key={r.typ}>
            <rect x="16" y={y} width="608" height="27" rx="6" fill={p.card} stroke={r.c} strokeOpacity="0.6" />
            <text x="24" y={y + 17} fontSize="8.8" fontWeight="bold" fill={r.c}>{r.typ}</text>
            <text x="232" y={y + 17} fontSize="8.6" fill={p.text}>{r.ex}</text>
            <text x="415" y={y + 17} fontSize="8.3" fill={p.muted}>{r.rule}</text>
          </g>
        );
      })}
    </svg>
  );
};

// 6. Ion-Electron Half-Reaction Balancing Workflow + MnO4- Medium Triangle
export const BalancingHalfReactionFlowSVG: React.FC = () => {
  const p = useDiagramPalette();
  return (
    <svg viewBox="0 0 640 225" className="w-full h-auto block" role="img" aria-label="Step-by-step half-reaction redox balancing in acidic and basic media and MnO4- n-factor triangle">
      <rect x="0" y="0" width="640" height="225" rx="12" fill={p.bg} />
      <text x="320" y="21" textAnchor="middle" fontSize="12" fontWeight="bold" fill={p.text}>
        Ion–Electron Half-Reaction Pipeline (Acidic &amp; Basic Media) + MnO₄⁻ Medium Pathways
      </text>

      {/* Left: 5 Steps */}
      <rect x="16" y="34" width="356" height="176" rx="10" fill={p.card} stroke={p.cyan} />
      <text x="194" y="52" textAnchor="middle" fontSize="10" fontWeight="bold" fill={p.cyan}>
        Unbreakable Half-Reaction Sequence
      </text>
      {[
        '1. Split into Oxidation & Reduction half-reactions.',
        '2. Balance ALL atoms OTHER than H and O first.',
        '3. Balance O atoms using H₂O molecules.',
        '4. Balance H atoms using H⁺ ions.',
        '5. Balance Charge using electrons (e⁻), scale to equalize, & add!',
        '6. BASIC MEDIUM ONLY: Add equal OH⁻ to both sides to turn H⁺ → H₂O.',
      ].map((step, idx) => (
        <text key={step} x="26" y={73 + idx * 22} fontSize="8.8" fontWeight={idx === 5 ? 'bold' : 'normal'} fill={idx === 5 ? p.amber : p.text}>
          {step}
        </text>
      ))}

      {/* Right: MnO4- Medium Triangle */}
      <rect x="384" y="34" width="240" height="176" rx="10" fill={p.card} stroke={p.violet} />
      <text x="504" y="52" textAnchor="middle" fontSize="10" fontWeight="bold" fill={p.violet}>
        MnO₄⁻ (+7) Medium-Dependent n_f!
      </text>
      {[
        { y: 66, m: 'Acidic (H⁺)', p: 'Mn²⁺ (+2, colourless)', nf: 'n_f = 5 e⁻ (E = M/5)', c: p.rose },
        { y: 112, m: 'Neutral / Faint Base', p: 'MnO₂ (+4, brown ↓)', nf: 'n_f = 3 e⁻ (E = M/3)', c: p.amber },
        { y: 158, m: 'Strongly Alkaline (OH⁻)', p: 'MnO₄²⁻ (+6, green)', nf: 'n_f = 1 e⁻ (E = M/1)', c: p.emerald },
      ].map((r) => (
        <g key={r.m}>
          <rect x="396" y={r.y} width="216" height="39" rx="6" fill={p.cardAlt} stroke={r.c} strokeOpacity="0.65" />
          <text x="404" y={r.y + 14} fontSize="8.8" fontWeight="bold" fill={r.c}>{r.m} → {r.p}</text>
          <text x="404" y={r.y + 29} fontSize="9.2" fontWeight="bold" fill={p.text}>{r.nf}</text>
        </g>
      ))}
    </svg>
  );
};

// 7. Electron-Equivalent Map & Titration Benchmarks (KMnO4, Cr2O7 2-, H2O2, Iodometry)
export const RedoxNFactorTitrationSVG: React.FC = () => {
  const p = useDiagramPalette();
  const benchmarks = [
    { sp: 'MnO₄⁻ (Acidic) | Cr₂O₇²⁻', nf: '5  |  6', eq: 'M / 5  |  M / 6', note: 'Self-indicator (MnO₄⁻ pink); Dichromate uses internal redox dye' },
    { sp: 'H₂C₂O₄ (Oxalic) | Fe²⁺ (Mohr)', nf: '2  |  1', eq: 'M / 2  |  M / 1', note: 'Heat ~60 °C for KMnO₄ + Oxalic acid; Mohr’s salt stays cold!' },
    { sp: 'H₂O₂ (Oxidant OR Reductant)', nf: '2 always!', eq: 'M / 2 = 17', note: 'H₂O₂ → 2H₂O (−1→−2) or O₂ (−1→0): 2e⁻ per molecule both ways!' },
    { sp: '2 S₂O₃²⁻ → S₄O₆²⁻', nf: '1 per S₂O₃²⁻', eq: 'M / 1', note: 'Avg S goes +2 → +2.5: 2 moles lose 2e⁻ → n_f = 1 per thiosulfate!' },
    { sp: 'Disproportionation (n₁ + n₂)', nf: 'n₁n₂/(n₁+n₂)', eq: 'Σ M / n_i', note: 'Example: 3Cl₂ + 6OH⁻ → 5Cl⁻ + ClO₃⁻ gives n_f(Cl₂) = 10/6 = 5/3!' },
  ];
  return (
    <svg viewBox="0 0 640 220" className="w-full h-auto block" role="img" aria-label="Redox n-factor, equivalent mass E = M/nf and titration stoichiometry M1 V1 nf1 = M2 V2 nf2">
      <rect x="0" y="0" width="640" height="220" rx="12" fill={p.bg} />
      <text x="320" y="21" textAnchor="middle" fontSize="12" fontWeight="bold" fill={p.text}>
        Electron-Equivalent Mastery: n_eq = moles × n_f   &amp;   M₁V₁n_f1 = M₂V₂n_f2
      </text>
      {benchmarks.map((b, i) => {
        const y = 34 + i * 35;
        return (
          <g key={b.sp}>
            <rect x="16" y={y} width="608" height="30" rx="6" fill={p.card} stroke={p.border} />
            <text x="24" y={y + 19} fontSize="8.8" fontWeight="bold" fill={p.cyan}>{b.sp}</text>
            <text x="200" y={y + 19} fontSize="8.8" fontWeight="bold" fill={p.amber}>n_f: {b.nf}</text>
            <text x="290" y={y + 19} fontSize="8.8" fill={p.emerald}>E = {b.eq}</text>
            <text x="380" y={y + 19} fontSize="8.1" fill={p.muted}>{b.note}</text>
          </g>
        );
      })}
    </svg>
  );
};

// 8. Daniell Cell & Standard Electrode Potential Diagram (LOAN Mnemonic + Salt Bridge)
export const DaniellCellElectrodeSVG: React.FC = () => {
  const p = useDiagramPalette();
  return (
    <svg viewBox="0 0 640 230" className="w-full h-auto block" role="img" aria-label="Daniell galvanic cell Zn | Zn2+ || Cu2+ | Cu showing electron flow, salt bridge and LOAN mnemonic">
      <rect x="0" y="0" width="640" height="230" rx="12" fill={p.bg} />
      <text x="320" y="21" textAnchor="middle" fontSize="12" fontWeight="bold" fill={p.text}>
        Indirect Redox: Daniell Cell (Zn | Zn²⁺ || Cu²⁺ | Cu)  →  E°_cell = E°_cath − E°_an = +1.10 V
      </text>

      {/* Anode Left */}
      <rect x="30" y="72" width="160" height="122" rx="10" fill={p.card} stroke={p.amber} />
      <text x="110" y="90" textAnchor="middle" fontSize="10" fontWeight="bold" fill={p.amber}>ANODE (−): LOAN</text>
      <rect x="64" y="98" width="22" height="62" rx="3" fill={p.muted} fillOpacity="0.6" />
      <text x="134" y="122" textAnchor="middle" fontSize="9.2" fontWeight="bold" fill={p.text}>Zn → Zn²⁺ + 2e⁻</text>
      <text x="110" y="178" textAnchor="middle" fontSize="8.5" fill={p.amber}>E°(Zn²⁺/Zn) = −0.76 V</text>

      {/* Cathode Right */}
      <rect x="450" y="72" width="160" height="122" rx="10" fill={p.card} stroke={p.cyan} />
      <text x="530" y="90" textAnchor="middle" fontSize="10" fontWeight="bold" fill={p.cyan}>CATHODE (+)</text>
      <rect x="554" y="98" width="22" height="62" rx="3" fill={p.orange} fillOpacity="0.7" />
      <text x="502" y="122" textAnchor="middle" fontSize="9.2" fontWeight="bold" fill={p.text}>Cu²⁺ + 2e⁻ → Cu</text>
      <text x="530" y="178" textAnchor="middle" fontSize="8.5" fill={p.cyan}>E°(Cu²⁺/Cu) = +0.34 V</text>

      {/* External Wire & Voltmeter */}
      <polyline points="75,98 75,44 565,44 565,98" fill="none" stroke={p.emerald} strokeWidth="2.5" />
      <rect x="242" y="32" width="156" height="24" rx="12" fill={p.card} stroke={p.emerald} />
      <text x="320" y="48" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill={p.emerald}>e⁻ flow →  (1.10 V)</text>

      {/* Salt Bridge */}
      <path d="M 164 134 V 84 H 476 V 134" fill="none" stroke={p.violet} strokeWidth="14" strokeOpacity="0.35" />
      <path d="M 164 134 V 84 H 476 V 134" fill="none" stroke={p.violet} strokeWidth="1.5" />
      <text x="320" y="88" textAnchor="middle" fontSize="8.8" fontWeight="bold" fill={p.violet}>
        Salt Bridge (KCl / KNO₃): Cl⁻/NO₃⁻ → Anode  |  K⁺ → Cathode
      </text>
      <text x="320" y="126" textAnchor="middle" fontSize="9" fontWeight="bold" fill={p.text}>
        LOAN = Left · Oxidation · Anode · Negative (−)
      </text>
      <text x="320" y="144" textAnchor="middle" fontSize="8.6" fill={p.muted}>
        Current I flows opposite e⁻ (Cathode → Anode)
      </text>
      <text x="320" y="164" textAnchor="middle" fontSize="8.8" fontWeight="bold" fill={p.rose}>
        Δ_r G° = −nFE°_cell = −2(96485)(1.10)/1000 = −212.3 kJ/mol
      </text>
    </svg>
  );
};

export function renderChapter9Diagram(key: string): React.ReactNode {
  switch (key) {
    case 'classical-redox-compass':
      return <ClassicalRedoxCompassSVG />;
    case 'electron-transfer-oilrig':
      return <ElectronTransferOilRigSVG />;
    case 'oxidation-number-priority-ladder':
      return <OxidationPriorityLadderSVG />;
    case 'structural-peroxide-exceptions':
      return <StructuralPeroxideExceptionsSVG />;
    case 'redox-types-disproportionation':
      return <RedoxTypesTaxonomySVG />;
    case 'balancing-half-reaction-flow':
      return <BalancingHalfReactionFlowSVG />;
    case 'redox-nfactor-titration-map':
      return <RedoxNFactorTitrationSVG />;
    case 'daniell-cell-electrode-map':
      return <DaniellCellElectrodeSVG />;
    default:
      return null;
  }
}
