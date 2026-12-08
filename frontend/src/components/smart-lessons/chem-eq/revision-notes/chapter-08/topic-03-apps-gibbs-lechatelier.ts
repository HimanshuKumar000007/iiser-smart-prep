import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_03_APPS_GIBBS_LECHATELIER: ChemTopicData = {
  id: 'ch8-topic-03',
  number: 3,
  title: 'Applications of K, Q vs K, ΔG & Le Chatelier’s Principle',
  shortTitle: 'Applications, ΔG & Le Chatelier',
  priority: 'Very High',
  estimatedMinutes: 32,
  recommendedModulesLabel: '6 Modules (3.1–3.6)',
  syllabusCoverage: [
    'Applications of K: Predicting Reaction Extent (K < 10⁻³ vs 10⁻³–10³ vs K > 10³)',
    'ICE Tables, Extent ξ, Dissociation α = √(Kp/(Kp + P)), Vapour Density M/M_mix & 5% Check',
    'Reaction Quotient Q vs K Direction Rule & Thermodynamic Bridge ΔG = ΔG° + RT ln Q',
    'Standard Gibbs Relation Δ_r G° = −2.303 RT log₁₀ K & Van ’t Hoff Temperature Equation',
    'Le Chatelier’s Principle via Q vs K Rigor (Concentration, P/V, Temperature, Catalyst)',
    'Constant-V vs Constant-P Inert Gas Trap & Industrial Haber / Contact Conditions',
  ],
  overviewSummary:
    'Combines stoichiometric ICE extent solving, degree of dissociation / vapour density formulas, Gibbs free-energy thermodynamics of equilibrium, and rigorous Q vs K perturbation responses including the inert gas constant-V vs constant-P distinction.',
  modules: [
    {
      id: 'mod-8-3-1',
      code: '3.1',
      title: 'Three Regimes of Equilibrium Extent from $K$ Magnitude',
      shortTitle: 'Extent from K Magnitude',
      priority: 'Core',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Without solving any algebra, the numerical order of **$K$** immediately forecasts composition: **$K > 10^3$** runs near completion to products, **$K < 10^{-3}$** barely leaves pure reactants, and **$10^{-3} \\le K \\le 10^3$** holds appreciable concentrations of both.',
      tables: [
        {
          title: 'Extent & Kinetic-Independence Rule from Equilibrium Constant K',
          headers: ['Magnitude Range', 'Equilibrium Composition', 'Benchmark Reaction', 'IAT Concept Check'],
          rows: [
            { cells: ['$K > 10^3$', 'Products strongly dominate', '$\\ce{H2(g) + Cl2(g) <=> 2HCl(g)}$ ($4\\times 10^{31}$)', 'High $K$ means huge equilibrium yield, **NOT necessarily fast rate**!'] },
            { cells: ['$10^{-3} \\le K \\le 10^3$', 'Both reactants & products comparable', '$\\ce{N2O4 <=> 2NO2}$ ($K \\approx 0.21$)', 'Requires full quadratic/bisection **ICE table**'] },
            { cells: ['$K < 10^{-3}$', 'Reactants remain $> 97\\%$', '$\\ce{N2 + O2 <=> 2NO}$ ($K \\approx 10^{-30}$ @ $298\\text{ K}$)', '$x$-approximation ($[\\text{R}]_0 - x \\approx [\\text{R}]_0$) usually holds'] },
          ],
        },
      ],
      rapidSummary: [
        'K measures thermodynamic favourability ONLY (reaction speed depends on activation barrier Ea, never on K!).',
      ],
    },
    {
      id: 'mod-8-3-2',
      code: '3.2',
      title: 'ICE Table Method, Degree of Dissociation ($\\alpha$) & Vapour Density Bridge',
      shortTitle: 'ICE Tables, α & Vapour Density',
      priority: 'Very High',
      estimatedMinutes: 7,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Writing Initial–Change–Equilibrium rows in stoichiometric extent $\\xi$ or **degree of dissociation $\\alpha$** maps partial pressures directly via mole fraction, linking gas dissociation directly to total pressure (**$\\alpha = \\sqrt{K_p/(K_p + P)}$** for $AB \\rightleftharpoons A + B$) and observed **vapour density ($D_{\\text{obs}} = D_{\\text{th}} / [1 + (n-1)\\alpha]$)**.',
      interactiveTool: 'ice-gibbs-lechatelier-lab',
      formulas: [
        {
          id: 'f-8-3-2',
          title: 'Gas Dissociation Degree (AB ⇌ A+B) & Vapour Density Formula',
          latex: 'K_p = \\frac{\\alpha^2 P}{1 - \\alpha^2} \\implies \\alpha = \\sqrt{\\frac{K_p}{K_p + P}}, \\qquad \\alpha = \\frac{D_{\\text{th}} - D_{\\text{obs}}}{(n - 1)\\,D_{\\text{obs}}} = \\frac{M_{\\text{th}} - M_{\\text{avg}}}{(n - 1)\\,M_{\\text{avg}}}',
          symbols: 'For $\\ce{2HI <=> H2 + I2}$ ($\\Delta n_g = 0$), $\\alpha$ is **independent of total $P$**; for $A \\rightleftharpoons n\\text{ products}$ ($\\ce{PCl5}$, $n=2$), $D_{\\text{obs}} = M_{\\text{mix}}/2$. Notice raising $P$ **suppresses $\\alpha$** whenever $n > 1$!',
          condition: 'Small-$x$ ICE approximation ($C - x \\approx C$) holds ONLY if $x/C \\le 5\\text{ percent}$!',
        },
      ],
      workedExamples: [
        {
          id: 'ex-8-3-2',
          title: 'Vapour Density Dissociation Check for $\\ce{PCl5(g) <=> PCl3(g) + Cl2(g)}$',
          prompt:
            'Pure $\\ce{PCl5}$ ($M_{\\text{th}} = 208.5\\text{ g/mol}$) heated to $523\\text{ K}$ has an equilibrium average molar mass $M_{\\text{avg}} = 139.0\\text{ g/mol}$ at $1\\text{ atm}$. Find $\\alpha$ and $K_p$.',
          steps: [
            '1 mol $\\ce{PCl5}$ gives $n = 2$ product gas particles $\\implies n - 1 = 1$.',
            '$\\alpha = \\frac{M_{\\text{th}} - M_{\\text{avg}}}{(2 - 1)M_{\\text{avg}}} = \\frac{208.5 - 139.0}{139.0} = \\frac{69.5}{139.0} = \\mathbf{0.50\\;(50\\%)}$.',
            'Plug $\\alpha = 0.50$ at $P = 1\\text{ atm}$ into $K_p = \\frac{\\alpha^2 P}{1 - \\alpha^2} = \\frac{0.25 \\times 1}{1 - 0.25} = \\mathbf{0.333\\text{ atm}}$.',
          ],
          finalAnswerLatex: '\\alpha = 50\\%, \\qquad K_p = \\frac{1}{3}\\text{ atm}',
          takeaway: 'Every $\\alpha$-to-$D_{\\text{obs}}$ IAT problem drops in 20 seconds with $D_{\\text{th}}/D_{\\text{obs}} = 1 + (n-1)\\alpha$!',
          isQuickCore: true,
        },
      ],
      rapidSummary: [
        'Binary gas dissociation PCl₅ ⇌ PCl₃ + Cl₂ obeys Kp = α²P / (1 − α²) (for N₂O₄ ⇌ 2NO₂: Kp = 4α²P / (1 − α²)).',
        'Always verify small-x assumption (x/C ≤ 5%); otherwise solve exact quadratic!',
      ],
    },
    {
      id: 'mod-8-3-3',
      code: '3.3',
      title: 'Reaction Quotient $Q$ vs Equilibrium Constant $K$ Direction Test',
      shortTitle: 'Q vs K Direction Test',
      priority: 'Very High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'At any arbitrary non-equilibrium snapshot, computing **$Q$** using identical active-mass form predicts net spontaneous drift instantly: **$Q < K \\implies \\text{Forward}$ ($\\to$)**, **$Q > K \\implies \\text{Reverse}$ ($\\leftarrow$)**, and **$Q = K \\implies \\text{Equilibrium}$**.',
      diagrams: ['q-vs-k-gibbs-basin'],
      rapidSummary: [
        'Q < K: insufficient products → shifts FORWARD; Q > K: excess products → shifts REVERSE; Q = K: zero net drift.',
      ],
    },
    {
      id: 'mod-8-3-4',
      code: '3.4',
      title: 'Gibbs Energy Isotherm ($\\Delta_r G = RT\\ln(Q/K)$) & Van ’t Hoff Temperature Slope',
      shortTitle: 'ΔG, K & Van ’t Hoff',
      priority: 'Very High',
      estimatedMinutes: 6,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Chemical equilibrium sits precisely at the **global minimum of Gibbs energy $G(\\xi)$** where $\\Delta_r G = 0$ and $\\Delta_r G^\\circ = -RT\\ln K$; varying temperature alters $K(T)$ cleanly along the **Van ’t Hoff equation** governed by $\\Delta_r H^\\circ$.',
      formulas: [
        {
          id: 'f-8-3-4',
          title: 'Thermodynamic Isotherm & Integrated Van ’t Hoff Relation',
          latex: '\\Delta_r G = \\Delta_r G^\\circ + RT\\ln Q = RT\\ln\\left(\\frac{Q}{K}\\right), \\qquad \\Delta_r G^\\circ = -2.303\\,RT\\log_{10} K, \\qquad \\log_{10}\\left(\\frac{K_2}{K_1}\\right) = \\frac{\\Delta_r H^\\circ}{2.303\\,R}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)',
          symbols: 'At $298\\text{ K}$, $\\mathbf{2.303\\,RT = 5.708\\text{ kJ/mol}}$. Plot $\\ln K$ vs $1/T$: **slope $= -\\Delta_r H^\\circ/R$** (positive slope means exothermic reaction!).',
          condition: 'Thermodynamic equilibrium ($\\Delta_r G = 0$) NEVER means $\\Delta_r G^\\circ = 0$ (unless $K = 1$)!',
        },
      ],
      rapidSummary: [
        'Exothermic (ΔH° < 0): heating DROPS K; Endothermic (ΔH° > 0): heating RAISES K.',
        'At 298 K, each −5.71 kJ/mol drop in Δ_rG° multiplies K by 10×!',
      ],
    },
    {
      id: 'mod-8-3-5',
      code: '3.5',
      title: 'Le Chatelier’s Principle via $Q$ vs $K$: Concentration, Pressure & Temperature',
      shortTitle: 'Le Chatelier via Q vs K',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'When any imposed variable disturbs an equilibrium ($Q \\ne K$), the system responds to partially counteract the perturbation until $Q = K$ again — remembering **ONLY Temperature shifts $K$ itself**, while Concentration and Pressure/Volume alter $Q$ temporarily!',
      diagrams: ['le-chatelier-inert-matrix'],
      keyPoints: [
        {
          id: 'kp-8-3-5a',
          text: '**Volume Compression Shortcut ($P \\uparrow, V \\downarrow$):** Multiplying every gas concentration by factor $f > 1$ scales $Q_{\\text{new}} = Q_{\\text{old}} \\cdot f^{\\Delta n_g}$: if $\\Delta n_g < 0$, $Q < K \\implies$ shifts toward **FEWER gas moles**; if $\\Delta n_g = 0$ (e.g. $\\ce{H2 + I2 <=> 2HI}$), **ZERO shift**!',
        },
      ],
      rapidSummary: [
        'Add reactant or remove product -> Q drops -> shifts forward (to same K!).',
        'Increase P (shrink V) -> shifts toward fewer total gas moles (zero shift if Δn_g = 0!).',
      ],
    },
    {
      id: 'mod-8-3-6',
      code: '3.6',
      title: 'The Inert Gas Trap (Const $V$ vs Const $P$) & Industrial Optimization',
      shortTitle: 'Inert Gas & Haber/Contact',
      priority: 'Very High',
      estimatedMinutes: 6,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Adding an unreactive gas like $\\ce{Ar}$ or $\\ce{He}$ causes **ZERO shift at constant Volume $V$** (each reactant partial pressure & $[\\text{X}_i]$ remains untouched!), whereas at **constant Total Pressure $P$**, expanding $V$ dilutes every reactant identically to lowering pressure — shifting toward **MORE gas moles**!',
      traps: [
        {
          id: 't-8-3-6',
          trap: 'Saying adding Argon gas ALWAYS causes no shift (forgetting Constant $P$), OR assuming $V_{\\text{inert}}$ shifts $\\ce{H2 + I2 <=> 2HI}$.',
          correction: 'At **Constant $V$**: NO shift ever (all molarities fixed). At **Constant $P$**: $V \\uparrow$ mimics lowering pressure $\\implies$ shifts toward **larger $n_{\\text{gas}}$** — yet STILL causes NO shift when $\\Delta n_g = 0$!',
        },
      ],
      rapidSummary: [
        'Haber Process (N₂ + 3H₂ ⇌ 2NH₃, ΔH = −92.4 kJ, Δn_g = −2): High P (200 atm), compromise T (~700 K), Fe + K₂O/Al₂O₃ catalyst.',
        'Contact Process (2SO₂ + O₂ ⇌ 2SO₃, ΔH < 0, Δn_g = −1): Excess O₂, ~2 atm, ~720 K, V₂O₅ catalyst.',
      ],
    },
  ],
  masterSummary: [
    'Use ICE extent + α = √(Kp/(Kp+P)) or vapour density (D_th/D_obs = 1 + (n−1)α) for gas dissociation.',
    'Direction comes from Q vs K (ΔG = RT ln(Q/K)); temperature dependence of K comes strictly from Van ’t Hoff ΔH°.',
    'Inert gas at constant V -> zero shift; inert gas at constant P -> volume rises -> toward MORE gas moles (unless Δn_g = 0).',
  ],
  revisionChecklist: [
    'Solve at least one ICE quadratic and check when x/C ≤ 5% fails.',
    'Explain why ΔG = 0 holds at equilibrium while ΔG° = −RT ln K ≠ 0 unless K = 1.',
    'Contrast constant-V vs constant-P Ar addition cleanly across Δn_g < 0, 0, and > 0.',
  ],
};
