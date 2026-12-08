import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_04_IONIC_ACIDS_BASES: ChemTopicData = {
  id: 'ch8-topic-04',
  number: 4,
  title: 'Ionic Equilibrium, Water K_w(T) & Acid–Base Theories',
  shortTitle: 'Ionic Eq & Acid–Base',
  priority: 'Very High',
  estimatedMinutes: 25,
  recommendedModulesLabel: '5 Modules (4.1–4.5)',
  syllabusCoverage: [
    'Ionic Equilibrium in Solution: Strong vs Weak vs Non-Electrolytes & Solvation',
    'Autoionization of Water K_w(T), pH/pOH Scale & Temperature Neutrality Shift',
    'Arrhenius Concept of Acids & Bases and Protic Scope Limits',
    'Brønsted–Lowry Conjugate Acid–Base Pairs, Leveling Effect & Amphiprotic Species',
    'Lewis Electron-Pair Theory & Structural Acid Strength Trends (HX, Oxyacids, Inductive)',
  ],
  overviewSummary:
    'Bridges from non-electrolytes to dissociating aqueous ions—quantifying water autoionization K_w(T) across temperatures and mastering all three acid–base definitions plus structural acid-strength trends.',
  modules: [
    {
      id: 'mod-8-4-1',
      code: '4.1',
      title: 'Electrolytes in Solution: Strong, Weak & Non-Electrolytes',
      shortTitle: 'Electrolytes & Solvation',
      priority: 'Core',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Faraday classified aqueous solutes into **non-electrolytes** (urea, glucose — non-conducting), **strong electrolytes** ($\\ce{NaCl, HCl, NaOH}$ — nearly $100\\%$ dissociated in water, irreversible stoichiometry), and **weak electrolytes** ($\\ce{CH3COOH, NH4OH, HCN}$ — partial ionization establishing ionic equilibrium $\\alpha \\ll 1$).',
      keyPoints: [
        {
          id: 'kp-8-4-1a',
          text: '**Role of Water ($\\varepsilon \\approx 78.4$):** High dielectric constant slashes electrostatic Coulomb attraction between $\\text{Na}^+$ and $\\text{Cl}^-$ nearly $80$-fold while strong ion–dipole hydration pays back the lattice energy!',
        },
      ],
      rapidSummary: [
        'Ionic equilibrium applies strictly to WEAK electrolytes (and sparingly soluble salts) where unionized molecules/solids coexist dynamically with ions.',
      ],
    },
    {
      id: 'mod-8-4-2',
      code: '4.2',
      title: 'Autoionization of Water ($K_w(T)$), $\\text{pH} + \\text{pOH} = \\text{p}K_w$ & Heating Shift',
      shortTitle: 'Water K_w(T) & pH Scale',
      priority: 'Very High',
      estimatedMinutes: 6,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Pure water autoionizes endothermically ($\\ce{2H2O(l) <=> H3O+(aq) + OH-(aq)}$, $\\Delta H = +56\\text{ kJ/mol}$): at $298\\text{ K}$, **$K_w = [\\text{H}_3\\text{O}^+][\\text{OH}^-] = 1.0 \\times 10^{-14}$** giving neutral **$\\text{pH} = 7.00$**, whereas raising temperature raises $K_w$ and drops **neutral $\\text{pH} = \\frac{1}{2}\\text{p}K_w < 7$**!',
      diagrams: ['water-kw-acid-base-theories'],
      interactiveTool: 'water-kw-acidbase-explorer',
      formulas: [
        {
          id: 'f-8-4-2',
          title: 'Ionic Product of Water, pH Scale & Exact Temperature Neutrality Criterion',
          latex: 'K_w = [\\text{H}_3\\text{O}^+][\\text{OH}^-] = 1.0 \\times 10^{-14}\\;(\\text{at }25^\\circ\\text{C}), \\qquad \\text{pH} + \\text{pOH} = \\text{p}K_w, \\qquad \\text{pH}_{\\text{neutral}}(T) = \\frac{1}{2}\\text{p}K_w(T)',
          symbols: 'Acidic means strictly **$[\\text{H}^+] > [\\text{OH}^-]$** (equivalently $\\text{pH} < \\frac{1}{2}\\text{p}K_w$), NEVER simply $\\text{pH} < 7$ outside $25^\\circ\\text{C}$!',
          condition: 'At $100^\\circ\\text{C}$ ($K_w = 5.13\\times 10^{-13}$), pure neutral water has $\\text{pH} = \\text{pOH} \\approx 6.15$; at $37^\\circ\\text{C}$ human blood neutral is $6.81$!',
        },
      ],
      traps: [
        {
          id: 't-8-4-2',
          trap: 'Calling boiling pure water ($\\text{pH} = 6.15$ at $100^\\circ\\text{C}$) “acidic” because $\\text{pH} < 7$!',
          correction: 'Self-ionization produces equal $[\\text{H}_3\\text{O}^+] = [\\text{OH}^-] = \\sqrt{K_w}$ at ALL temperatures! Hot pure water stays **strictly NEUTRAL** ($\\text{pH} = \\text{pOH} = 6.15$); an aqueous sample at $100^\\circ\\text{C}$ with $\\text{pH} = 7.00$ is actually **BASIC**!',
        },
      ],
      rapidSummary: [
        '2H₂O ⇌ H₃O⁺ + OH⁻ is endothermic (+56 kJ/mol): heating boosts Kw and drops pH_neutral = ½ pKw.',
        'True neutrality ALWAYS means [H₃O⁺] = [OH⁻], independent of T!',
      ],
    },
    {
      id: 'mod-8-4-3',
      code: '4.3',
      title: 'Arrhenius Theory of Acids & Bases and Hydronium ($\\ce{H3O+}$) Hydration',
      shortTitle: 'Arrhenius Theory',
      priority: 'Core',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Arrhenius defined an acid as a compound yielding **$\\text{H}^+(aq)$ (hydrated hydronium $\\ce{H3O+}$)** in water and a base yielding **$\\text{OH}^-(aq)$** — cleanly explaining neutralization heat ($-57.1\\text{ kJ}$), yet unable to handle **non-aqueous solvents** or bases lacking $\\text{OH}^-$ like **$\\ce{NH3}$**!',
      rapidSummary: [
        'Bare proton H⁺ never floats naked in water; its tiny ~10⁻¹⁵ m radius grabs H₂O tightly into H₃O⁺ (and H₅O₂⁺ / H₉O₄⁺).',
      ],
    },
    {
      id: 'mod-8-4-4',
      code: '4.4',
      title: 'Brønsted–Lowry Conjugate Pairs, Amphiprotic Ions & Solvent Leveling',
      shortTitle: 'Brønsted Conjugate Pairs',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Brønsted–Lowry focuses on **proton ($\\ce{H+}$) donation vs acceptance**: every conjugate acid–base pair differs strictly by **ONE single proton ($\\ce{HA <-> H+ + A-}$)**, inversely locking acid strength to conjugate-base weakness (**stronger acid $\\implies$ weaker conjugate base**)!',
      tables: [
        {
          title: 'Conjugate Acid–Base Pairs & Common Amphiprotic Check',
          headers: ['Species', 'Conjugate Acid ($+\\text{H}^+$)', 'Conjugate Base ($-\\text{H}^+$)', 'Strength Note'],
          rows: [
            { cells: ['$\\ce{H2O}$', '$\\ce{H3O+}$', '$\\ce{OH-}$', 'Protic solvent; amphiprotic (both accepts & donates)'] },
            { cells: ['$\\ce{HCO3-}$', '$\\ce{H2CO3}$', '$\\ce{CO3^{2-}}$', 'Amphiprotic! $\\ce{H2PO4-}$ & $\\ce{HSO4-}$ behave similarly'] },
            { cells: ['$\\ce{NH3}$', '$\\ce{NH4+}$', '$\\ce{NH2-}$', '$\\ce{NH2-}$ is ultra-strong base (conjugate of tiny acid $\\ce{NH3}$)'] },
            { cells: ['$\\ce{HCl}$ / $\\ce{H2SO4}$', '—', '$\\ce{Cl-}$ / $\\ce{HSO4-}$', 'Strong acid $\\implies$ negligible/ultra-weak conjugate base!'] },
          ],
        },
      ],
      traps: [
        {
          id: 't-8-4-4',
          trap: 'Calling **$(\\ce{H2CO3},\\;\\ce{CO3^{2-}})$** or **$(\\ce{H3PO4},\\;\\ce{PO4^{3-}})$** a conjugate acid–base pair.',
          correction: 'Conjugate pairs MUST differ by **strictly $1\\text{ proton}$**! $\\ce{H2CO3}$ is conjugate ONLY to **$\\ce{HCO3-}$**, while $\\ce{HCO3-}$ is conjugate to **$\\ce{CO3^{2-}}$**!',
        },
      ],
      rapidSummary: [
        'Conjugate pair = differs by strictly ONE H⁺. Stronger acid HA ↔ Weaker conjugate base A⁻.',
        'Leveling Effect: Water converts ALL strong acids > H₃O⁺ (HClO₄, HI, HCl, HNO₃) to equal H₃O⁺ strength; acetic acid solvent distinguishes them!',
      ],
    },
    {
      id: 'mod-8-4-5',
      code: '4.5',
      title: 'Lewis Acids & Bases + Structural Strength Trends (HX, Oxyacids, $-I$)',
      shortTitle: 'Lewis & Acid Strength',
      priority: 'Very High',
      estimatedMinutes: 6,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Gilbert Lewis generalized acids as **electron-pair acceptors (vacant-orbital electrophiles: $\\ce{BF3, AlCl3, FeCl3, H+, CO2, Cu^{2+}}$)** and bases as **electron-pair donors (lone-pair/$\\pi$ nucleophiles: $\\ce{NH3, H2O, F-, OH-, CO}$)**.',
      keyPoints: [
        {
          id: 'kp-8-4-5a',
          text: '**Two Structural Rules Controlling $K_a$:** (1) **Down a Group** ($\\ce{HF < HCl < HBr < HI}$): falling **$H-X$ bond dissociation enthalpy** dominates, making $\\ce{HI}$ strongest and $\\ce{HF}$ weakest in water; (2) **Across a Period** ($\\ce{CH4 < NH3 < H2O < HF}$): rising **electronegativity & anion stability** dominates!',
        },
        {
          id: 'kp-8-4-5b',
          text: '**Oxyacid & Lewis Halide Traps:** Within same central atom oxoacids ($\\ce{HClO < HClO2 < HClO3 < HClO4}$), more terminal $=\\text{O}$ oxygen atoms strongly delocalize conjugate charge! Meanwhile in boron trihalides **$\\ce{BF3 < BCl3 < BBr3}$** Lewis acidity follows **back-bonding disruption** ($2p\\pi$–$2p\\pi$ in $\\ce{BF3}$ keeps it weakest Lewis acid)!',
        },
      ],
      rapidSummary: [
        'Lewis acid = vacant-orbital/π* acceptor (BF₃, Al³⁺, CO₂); note: Brønsted acid HA is NOT directly a Lewis acid until releasing H⁺!',
        'Acid strength: Down group governed by H–X bond weakness (HI >> HF); across period governed by A– electronegativity (HF >> CH₄).',
      ],
    },
  ],
  masterSummary: [
    'Water autoionization (ΔH = +56 kJ) raises Kw on heating → neutral pH = ½ pKw drops below 7 (pH 6.15 at 100 °C is NEUTRAL).',
    'Conjugate acid–base pairs differ strictly by ONE H⁺ (HClO₄ → ClO₄⁻ ultra-weak base).',
    'Lewis theory covers non-proton reactions (BF₃ + :NH₃, CO₂ + OH⁻, metal–ligand coordination); BF₃ < BCl₃ < BBr₃ acidity.',
  ],
  revisionChecklist: [
    'Compute neutral pH at 37 °C / 60 °C / 100 °C cleanly from Kw without saying pH < 7 is acidic.',
    'Write both conjugate acid (+H⁺) and base (−H⁺) for amphiprotic ions (HCO₃⁻, H₂PO₄⁻, HSO₄⁻).',
    'Distinguish H–X bond-strength group trend (HI > HF) vs electronegativity period trend (HF > CH₄).',
  ],
};
