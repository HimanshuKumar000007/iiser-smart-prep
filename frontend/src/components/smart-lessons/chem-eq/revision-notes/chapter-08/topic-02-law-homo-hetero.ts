import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_02_LAW_HOMO_HETERO: ChemTopicData = {
  id: 'ch8-topic-02',
  number: 2,
  title: 'Law of Equilibrium, K_c / K_p & Heterogeneous Systems',
  shortTitle: 'Law, Kc/Kp & Hetero',
  priority: 'Very High',
  estimatedMinutes: 30,
  recommendedModulesLabel: '6 Modules (2.1–2.6)',
  syllabusCoverage: [
    'Law of Chemical Equilibrium, Active Mass & Thermodynamic Dimensionless K',
    'K_c vs K_p Relations & Exact Bridge K_p = K_c(RT)^Δn_g (R Unit Matching)',
    'Algebra of Equilibrium Constants: Reversing (1/K), Scaling (K^n), Combining (K_1 K_2) & K_x',
    'Homogeneous Equilibria (Gas-Phase NH_3, HI & Aqueous Esterification)',
    'Heterogeneous Equilibria: Unit Activity of Pure Solids (s) & Pure Liquids (l)',
    'Heterogeneous Phase Exhaustion Boundary & Dissociation Pressure Rules',
  ],
  overviewSummary:
    'Formalizes active-mass reaction quotients into concentration (K_c) and partial-pressure (K_p) constants, stoichiometry transformation algebra, and why pure solid/liquid phases disappear from equilibrium expressions.',
  modules: [
    {
      id: 'mod-8-2-1',
      code: '2.1',
      title: 'Law of Chemical Equilibrium, Thermodynamic Activity & Temperature-Only Dependence',
      shortTitle: 'Law of Mass Action & K',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'For $a\\text{A} + b\\text{B} \\rightleftharpoons c\\text{C} + d\\text{D}$, the equilibrium constant **$K = \\frac{[\\text{C}]^c[\\text{D}]^d}{[\\text{A}]^a[\\text{B}]^b}$** (strictly in dimensionless **activities $a_i = C_i/C^\\circ$ or $P_i/P^\\circ$** where $C^\\circ = 1\\text{ M}, P^\\circ = 1\\text{ bar}$) depends **strictly on Temperature $T$ alone**!',
      formulas: [
        {
          id: 'f-8-2-1',
          title: 'Active Mass, Dimensionless Activity Quotient & Standard Reference States',
          latex: 'K_{\\text{eq}} = \\prod_i a_i^{\\nu_i} = \\frac{(a_{\\text{C}})^c(a_{\\text{D}})^d}{(a_{\\text{A}})^a(a_{\\text{B}})^b}, \\qquad a_{\\text{pure}(s),(l)} = 1, \\quad a_{\\text{gas}} = \\frac{P_i}{1\\text{ bar}}, \\quad a_{\\text{solute}} = \\frac{[\\text{M}_i]}{1\\text{ M}}',
          symbols: 'Thermodynamic $K_{\\text{eq}}$ is strictly **dimensionless** because each species term divides by standard state $1\\text{ M}$ or $1\\text{ bar}$! In numerical calculations, customary $K_c$ uses $(\\text{M})^{\\Delta n}$ units and $K_p$ uses $(\\text{bar})^{\\Delta n}$.',
          condition: '$K$ changes **ONLY when Temperature $T$ changes** (or stoichiometric coefficients change)!',
        },
      ],
      rapidSummary: [
        'K depends ONLY on temperature T and stoichiometric equation representation — NEVER on initial concentrations, pressure, volume, or catalysts.',
      ],
    },
    {
      id: 'mod-8-2-2',
      code: '2.2',
      title: 'Exact Bridge Between $K_p$ and $K_c$: $K_p = K_c(RT)^{\\Delta n_g}$ & Units Trap',
      shortTitle: 'Kp = Kc(RT)^Δn_g',
      priority: 'Very High',
      estimatedMinutes: 6,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Substituting ideal-gas partial pressure $P_i = [\\text{X}_i]RT$ converts concentration constant $K_c$ cleanly into partial-pressure constant **$K_p = K_c(RT)^{\\Delta n_g}$**, counting **strictly gaseous stoichiometric difference $\\Delta n_g = n_g(\\text{Prod}) - n_g(\\text{React})$**.',
      diagrams: ['kc-kp-heterogeneous-units'],
      interactiveTool: 'dynamic-kc-kp-algebra-lab',
      formulas: [
        {
          id: 'f-8-2-2',
          title: 'Ideal Gas Kp–Kc & Mole Fraction Kx Relations',
          latex: 'K_p = K_c (R T)^{\\Delta n_g}, \\qquad K_p = K_x \\, (P_{\\text{total}})^{\\Delta n_g}',
          symbols: '$R = \\mathbf{0.08314\\text{ L}\\cdot\\text{bar}\\;\\text{K}^{-1}\\text{mol}^{-1}}$ (if $P$ in **bar**) OR **$0.08206\\text{ L}\\cdot\\text{atm}\\;\\text{K}^{-1}\\text{mol}^{-1}$** (if $P$ in **atm**) — NEVER plug $8.314$ SI J into $K_p = K_c(RT)^{\\Delta n_g}$!',
          units: '$\\Delta n_g = 0 \\implies K_p = K_c = K_x$ identically!',
          commonMistake: 'Counting solids/liquids in Δn_g OR using R = 8.314 instead of 0.0831!',
        },
      ],
      workedExamples: [
        {
          id: 'ex-8-2-2',
          title: 'Converting $K_c$ to $K_p$ for Haber Synthesis at $500\\text{ K}$',
          prompt:
            'For $\\ce{N2(g) + 3H2(g) <=> 2NH3(g)}$ at $500\\text{ K}$, $K_c = 0.061\\text{ L}^2\\text{mol}^{-2}$. Calculate $K_p$ using IUPAC pressure units (bar).',
          steps: [
            'Count gaseous stoichiometry carefully: $\\Delta n_g = 2 - (1 + 3) = \\mathbf{-2}$.',
            'Select bar-matched gas constant $R = 0.08314\\text{ L}\\cdot\\text{bar mol}^{-1}\\text{K}^{-1} \\implies RT = 0.08314 \\times 500 = \\mathbf{41.57}$.',
            'Compute $K_p = K_c (RT)^{-2} = \\frac{0.061}{(41.57)^2} = \\frac{0.061}{1728.1} = \\mathbf{3.53 \\times 10^{-5}\\text{ bar}^{-2}}$.',
          ],
          finalAnswerLatex: 'K_p = 3.53 \\times 10^{-5}\\text{ bar}^{-2} \\quad (\\Delta n_g = -2 \\implies K_p \\ll K_c)',
          takeaway: 'Look out for negative exponents ($\\Delta n_g < 0$) making $K_p < K_c$ cleanly!',
          isQuickCore: true,
        },
      ],
      rapidSummary: [
        'Kp = Kc(RT)^Δn_g uses R = 0.0831 L·bar (NOT 8.314 J!), counting gaseous species ONLY.',
        'Only when Δn_g = 0 (like H₂ + I₂ <=> 2HI) do Kc = Kp = Kx coincide regardless of total P or T unit!',
      ],
    },
    {
      id: 'mod-8-2-3',
      code: '2.3',
      title: 'Equilibrium Constant Algebra: Reversing, Scaling & Adding Sequential Steps',
      shortTitle: 'Algebra of K (1/K, Kⁿ, K₁K₂)',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Because $K = e^{-\\Delta_r G^\\circ / RT}$ ties multiplicatively to additive standard Gibbs energies: reversing flips **$1/K$**, multiplying stoichiometric coefficients by $n$ raises **$K^n$**, and summing reaction steps **multiplies $K_1 \\times K_2$**!',
      traps: [
        {
          id: 't-8-2-3',
          trap: 'Adding equilibrium constants ($K_1 + K_2$) when adding two consecutive chemical equations (by false analogy with Hess’s $\\Delta H_1 + \\Delta H_2$)!',
          correction: '$\\Delta G^\\circ$ and $\\Delta H^\\circ$ **ADD**, which exponentiates into $K_{\\text{net}} = \\mathbf{K_1 \\times K_2}$ (**MULTIPLY** when summing equations, divide $K_1/K_2$ when subtracting)! Multiplying coefficients by $n$ raises **$K^n$** (halving takes $\\mathbf{\\sqrt{K}}$)!',
        },
      ],
      rapidSummary: [
        'Reverse equation -> 1/K; Multiply by n -> K^n; Halve -> √K; Sum steps -> K₁ × K₂.',
      ],
    },
    {
      id: 'mod-8-2-4',
      code: '2.4',
      title: 'Homogeneous Equilibria: Gas-Phase & Aqueous/Liquid Solution Systems',
      shortTitle: 'Homogeneous Equilibria',
      priority: 'Core',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'In **homogeneous equilibria**, every reactant and product occupies a single uniform phase (all gases or all miscible liquid/aqueous solutes), so EVERY active species remains inside $K_c$ or $K_p$ (unless water acts as pure abundant solvent $\\sim 55.5\\text{ M}$).',
      keyPoints: [
        {
          id: 'kp-8-2-4a',
          text: '**Pure-Liquid Trap ($\\ce{CH3COOH(l) + C2H5OH(l) <=> CH3COOC2H5(l) + H2O(l)}$):** In neat esterification without aqueous solvent, water is a stoichiometry-variable reaction product, so $[\\text{H}_2\\text{O}]$ **stays IN $K_c = 4.0$**! In dilute aqueous acid-base equilibria ($[\\text{H}_2\\text{O}] \\approx 55.5\\text{ M}$ constant), water is absorbed into $K_a, K_b, K_w$!',
        },
      ],
      rapidSummary: [
        'Homogeneous examples: N₂ + 3H₂ <=> 2NH₃, 2HI <=> H₂ + I₂, Fe³⁺(aq) + SCN⁻(aq) <=> [Fe(SCN)]²⁺(aq).',
        'Include H₂O inside Kc for non-aqueous esterification; omit dilute aqueous solvent H₂O (already folded into Ka/Kb/Kw).',
      ],
    },
    {
      id: 'mod-8-2-5',
      code: '2.5',
      title: 'Heterogeneous Equilibria: Unit Activity of Pure Solids & Pure Liquids',
      shortTitle: 'Heterogeneous Systems',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'In **heterogeneous equilibria** spanning multiple phases, pure condensed phases ($\\text{CaCO}_3(s),\\;\\text{CaO}(s),\\;\\text{C}(s),\\;\\text{H}_2\\text{O}(l)$) possess fixed intrinsic molar density independent of sample quantity ($a_{\\text{pure}(s),(l)} = 1$) — hence they **disappear from $K_c$ and $K_p$**!',
      tables: [
        {
          title: 'Classic Heterogeneous Equilibria & Unit-Activity Simplifications',
          headers: ['Balanced Heterogeneous Equilibrium', '$K_p$ Expression', '$\\Delta n_g$', 'Classic Conceptual Check'],
          rows: [
            { cells: ['$\\ce{CaCO3(s) <=> CaO(s) + CO2(g)}$', '$K_p = P_{\\ce{CO2}}$', '$+1$', 'Doubling $\\ce{CaCO3(s)}$ mass does **NOTHING** to $P_{\\ce{CO2}}$!'] },
            { cells: ['$\\ce{NH4HS(s) <=> NH3(g) + H2S(g)}$', '$K_p = P_{\\ce{NH3}} P_{\\ce{H2S}} = \\frac{1}{4}P_{\\text{total}}^2$', '$+2$', 'Starting from pure solid only gives $P_{\\ce{NH3}}=P_{\\ce{H2S}}=P_{\\text{tot}}/2$'] },
            { cells: ['$\\ce{NH2COONH4(s) <=> 2NH3(g) + CO2(g)}$', '$K_p = P_{\\ce{NH3}}^2 P_{\\ce{CO2}} = \\frac{4}{27}P_{\\text{tot}}^3$', '$+3$', 'Stoichiometric $2:1$ split gives $P_{\\ce{NH3}} = \\frac{2}{3}P_{\\text{tot}}$'] },
            { cells: ['$\\ce{C(s) + CO2(g) <=> 2CO(g)}$', '$K_p = P_{\\ce{CO}}^2 / P_{\\ce{CO2}}$', '$+1$', 'Pure $\\ce{C}(s)$ excluded; shifting $V$ shifts gas equilibrium!'] },
          ],
        },
      ],
      rapidSummary: [
        'Heterogeneous unit activity: pure (s) and pure (l) = 1 cleanly omitted from Qc, Qp, Kc, Kp (but still required in traces to maintain equilibrium!).',
      ],
    },
    {
      id: 'mod-8-2-6',
      code: '2.6',
      title: 'Heterogeneous Phase Exhaustion Boundary & Decomposition Pressure Rule',
      shortTitle: 'Phase Exhaustion Boundary',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'IISER Extension',
      conceptSnapshot:
        'Even though a pure solid’s *amount* drops out of $K_p$, equilibrium still requires **at least a microscopic trace of every solid/liquid phase present**: pump $P_{\\ce{CO2}}$ below $K_p$ into vacuum continuously and solid $\\ce{CaCO3}$ completely decomposes ($Q < K_p$ forever once CaO/CaCO₃ co-existence breaks)!',
      keyPoints: [
        {
          id: 'kp-8-2-6a',
          text: '**Hydrate Efflorescence vs Deliquescence ($\\ce{CuSO4\\cdot 5H2O(s) <=> CuSO4\\cdot 3H2O(s) + 2H2O(g)}$):** $K_p = P_{\\ce{H2O}}^2$. If ambient humidity $P_{\\text{ambient}}(\\ce{H2O}) < \\sqrt{K_p}$, the hydrated salt dehydrates completely; above $\\sqrt{K_p}$, anhydrous/lower hydrate absorbs atmospheric moisture!',
        },
      ],
      rapidSummary: [
        'Solid independence holds ONLY while both solids actually coexist! Exhausting a solid collapses the heterogeneous constraint.',
      ],
    },
  ],
  masterSummary: [
    'Kp = Kc(RT)^Δn_g strictly uses R = 0.08314 L·bar/mol·K (or 0.0821 L·atm) and counts gases only.',
    'Equation transformations: flip -> 1/K; multiply by n -> K^n; sum equations -> K₁ × K₂.',
    'Pure solids (s) & liquids (l) enter Q/K as unity (= 1), provided all phases are non-exhausted.',
  ],
  revisionChecklist: [
    'Verify sign of Δn_g and choose R matching bar vs atm before converting Kc ↔ Kp.',
    'Apply 1/K, √K, and K₁ × K₂ cleanly in Hess-style multi-step K problems.',
    'Work out Kp vs P_total numerically for NH₄HS(s) -> ¼ P_tot² and ammonium carbamate -> (4/27) P_tot³.',
  ],
};
