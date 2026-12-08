import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_04_REACTION_ENTHALPY: ChemTopicData = {
  id: 'ch7-topic-04',
  number: 4,
  title: 'Enthalpy Change, ΔH of a Reaction – Reaction Enthalpy',
  shortTitle: 'Reaction Enthalpy (Δ_r H)',
  priority: 'Very High',
  estimatedMinutes: 20,
  recommendedModulesLabel: '4 Modules (4.1–4.4)',
  syllabusCoverage: [
    'Definition of enthalpy change of a reaction Δ_r H & standard reaction enthalpy Δ_r H° (298 K, 1 bar)',
    'Balanced thermochemical equations: stoichiometric scaling, sign inversion on reversal & state specification',
    'Factors affecting Δ_r H: allotropic forms, phase states, temperature & concentration',
    'Temperature dependence of reaction enthalpy — Kirchhoff’s equation Δ_r H(T₂) = Δ_r H(T₁) + Δ_r C_P ΔT',
  ],
  overviewSummary:
    'Formalizes standard reaction enthalpy Δ_rH°, thermochemical algebra rules, sensitivity to physical states/allotropes, and exact temperature adjustment using Kirchhoff’s heat-capacity law.',
  modules: [
    {
      id: 'mod-7-4-1',
      code: '4.1',
      title: 'Standard Reaction Enthalpy ($\\Delta_r H^\\circ$) & IUPAC $1\\text{ bar}$ Standard States',
      shortTitle: 'Standard Reaction Δ_rH°',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'The **enthalpy of reaction ($\\Delta_r H$)** measures the enthalpy difference between products and reactants at specified stoichiometric coefficients ($\\Delta_r H = \\sum a_i H_{\\text{prod}} - \\sum b_i H_{\\text{react}}$); appending $^\\circ$ locks every pure species to its **standard state at $1\\text{ bar}$** pressure (usually reported at $298.15\\text{ K}$).',
      diagrams: ['enthalpy-reaction-profile'],
      formulas: [
        {
          id: 'f-7-4-1',
          title: 'Reaction Enthalpy & Activation Energy Connection',
          latex: '\\Delta_r H^\\circ = \\sum \\nu_i H_m^\\circ(\\text{products}) - \\sum \\nu_i H_m^\\circ(\\text{reactants}) = E_{a,\\text{forward}} - E_{a,\\text{reverse}}',
          symbols: 'Units strictly write $\\text{kJ mol}^{-1}$ meaning "per mole of reaction equation as written"',
          units: '$\\text{kJ mol}^{-1}$',
          condition: 'Exothermic reaction ($\\Delta_r H < 0 \\implies H_P < H_R \\implies E_{a,f} < E_{a,r}$); Endothermic ($\\Delta_r H > 0 \\implies E_{a,f} > E_{a,r}$)',
        },
      ],
      rapidSummary: [
        'Thermodynamic Standard State = Pure substance at 1 bar (solute at 1 M), typically quoted at 298.15 K (25 °C).',
        'Remember kinetics tie-in: Δ_r H = E_a(forward) − E_a(reverse)!',
      ],
    },
    {
      id: 'mod-7-4-2',
      code: '4.2',
      title: 'Thermochemical Equations: Stoichiometric Scaling & Sign Reversal Rules',
      shortTitle: 'Equation Algebra',
      priority: 'Very High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Because enthalpy $H$ is an **extensive** state property, every thermochemical equation obeys exact algebraic linearity: **multiplying coefficients scales $\\Delta_r H$ identically**, and **reversing reactants $\\leftrightarrow$ products flips the sign** cleanly.',
      keyPoints: [
        {
          id: 'kp-7-4-2a',
          text: '**Fractional Coefficients Permitted:** Unlike stoichiometric balancing in basic chapters, thermochemical equations routinely write fractions like $\\ce{H2(g)} + \\frac{1}{2}\\ce{O2(g) -> H2O(l)}$ ($\\Delta H = -285.8\\text{ kJ}$) so the product equals **$1\\text{ mole}$**; doubling yields $2\\ce{H2} + \\ce{O2} \\to 2\\ce{H2O}$ ($\\Delta H = -571.6\\text{ kJ}$)!',
        },
        {
          id: 'kp-7-4-2b',
          text: '**Physical State Symbols Are Mandatory:** Never omit `(s)`, `(l)`, `(g)`, `(aq)`! $\\ce{H2O(l)}$ vs $\\ce{H2O(g)}$ differ cleanly by $\\Delta_{\\text{vap}}H^\\circ = +44.01\\text{ kJ/mol}$ at $298\\text{ K}$ ($-285.8$ vs $-241.8\\text{ kJ/mol}$)!',
        },
      ],
      traps: [
        {
          id: 't-7-4-2',
          trap: 'Forgetting to adjust $\\Delta H$ when reversing an equation OR ignoring `(l)` vs `(g)` water state.',
          correction: '1) Reversing flips **sign** ($\\Delta H_{\\text{rev}} = -\\Delta H_{\\text{fwd}}$); scaling by $k$ scales $\\Delta H$ by **$k$** (whereas $K_{\\text{eq}}$ raises to power **$k$** and flips to $1/K$!). 2) $\\ce{H2O(l)}$ is ALWAYS more exothermic by $44.0\\text{ kJ/mol}$ than $\\ce{H2O(g)}$!',
        },
      ],
      rapidSummary: [
        'Multiply equation by k → multiply ΔH by k; flip equation → negate ΔH (contrast: ΔG does the same, while K flips to K⁻ᵏ!).',
        'Phase check: H₂O(l) releases 44 kJ/mol MORE heat on formation than H₂O(g) at 298 K.',
      ],
    },
    {
      id: 'mod-7-4-3',
      code: '4.3',
      title: 'Factors Governing Reaction Enthalpy: Allotropes, Phase & Dilution',
      shortTitle: 'Allotrope & Phase Shifts',
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Reaction enthalpy depends strongly on the **chemical identity, allotropic crystal lattice, physical phase, temperature, and solvent dilution** of every participant.',
      tables: [
        {
          title: 'Reference Allotropes & Phase Corrections in Standard Enthalpies',
          headers: ['Element', 'Zero-Reference State ($\\Delta_f H^\\circ = 0$)', 'Non-Zero Allotrope ($\\Delta_f H^\\circ \\ne 0$)'],
          rows: [
            { cells: ['Carbon', '**Graphite**, $\\text{C}(s,\\text{graphite})$', 'Diamond ($+1.9\\text{ kJ/mol}$), Buckminsterfullerene'] },
            { cells: ['Sulfur', '**Rhombic sulfur**, $\\text{S}_8(s,\\alpha)$', 'Monoclinic sulfur $\\text{S}_8(s,\\beta)$ ($+0.33\\text{ kJ/mol atom}$)'] },
            { cells: ['Phosphorus', '**White phosphorus**, $\\text{P}_4(s,\\text{white})$ (NCERT standard!)', 'Red ($-17.6\\text{ kJ/mol}$) / Black phosphorus'] },
            { cells: ['Bromine / Iodine / Hg', '$\\ce{Br2(l)}$, $\\ce{I2(s)}$, $\\ce{Hg(l)}$ at $298\\text{ K}$', '$\\ce{Br2(g)}$ ($+30.9$), $\\ce{I2(g)}$ ($+62.4\\text{ kJ/mol}$)'] },
          ],
        },
      ],
      rapidSummary: [
        'Standard zero-reference allotropes (Δ_f H° = 0): C(graphite), S(rhombic), P₄(white — kinetics/convention even though black/red are more stable!), Br₂(l), I₂(s).',
        'Always verify whether bromine is written as Br₂(l) or Br₂(g) before reading Δ_f H°!',
      ],
    },
    {
      id: 'mod-7-4-4',
      code: '4.4',
      title: "Temperature Shift of Enthalpy: Kirchhoff's Equation ($\\Delta_r H(T_2)$)",
      shortTitle: "Kirchhoff's Equation",
      priority: 'High',
      estimatedMinutes: 5,
      syllabusTag: 'IISER Extension',
      conceptSnapshot:
        'When reactants and products possess different combined heat capacities ($\\Delta_r C_P \\ne 0$), reaction enthalpy shifts smoothly with temperature according to **Kirchhoff’s Equation** ($\\Delta_r C_P = \\sum \\nu C_{P,\\text{prod}} - \\sum \\nu C_{P,\\text{react}}$).',
      interactiveTool: 'kirchhoff-temp-lab',
      formulas: [
        {
          id: 'f-7-4-4',
          title: "Kirchhoff's Law (Differential & Integrated Forms)",
          latex: '\\left(\\frac{\\partial \\Delta_r H}{\\partial T}\\right)_P = \\Delta_r C_P \\;\\implies\\; \\Delta_r H(T_2) - \\Delta_r H(T_1) = \\Delta_r C_P (T_2 - T_1)',
          symbols: 'Similarly for internal energy at fixed volume: $\\Delta_r U(T_2) - \\Delta_r U(T_1) = \\Delta_r C_V (T_2 - T_1)$',
          units: 'Divide $\\Delta_r C_P\\;(\\text{J K}^{-1})$ by **$1000$** before adding to $\\Delta_r H\\;(\\text{kJ})$!',
          condition: 'Valid cleanly whenever heat capacities remain nearly constant across $T_1 \\to T_2$',
        },
      ],
      workedExamples: [
        {
          id: 'ex-7-4-4',
          title: 'Kirchhoff Enthalpy Shift for $\\ce{N2(g) + 3H2(g) -> 2NH3(g)}$ at $398\\text{ K}$',
          prompt:
            'If $\\Delta_r H^\\circ(298\\text{ K}) = -92.2\\text{ kJ/mol}$ and $\\Delta_r C_P = -42.0\\text{ J mol}^{-1}\\text{K}^{-1}$, compute $\\Delta_r H^\\circ$ at $398\\text{ K}$.',
          steps: [
            '$\\Delta T = 398 - 298 = +100\\text{ K}$.',
            'Convert shift to $\\text{kJ}$: $\\Delta_r C_P \\cdot \\Delta T = (-42.0 \\times 100) / 1000 = -4.20\\text{ kJ/mol}$.',
            '$\\Delta_r H^\\circ(398\\text{ K}) = -92.2 + (-4.20) = \\mathbf{-96.4\\text{ kJ/mol}}$.',
          ],
          finalAnswerLatex: '\\Delta_r H^\\circ(398\\text{ K}) = -96.4\\text{ kJ/mol}',
          takeaway: 'Remember units! Students repeatedly forget dividing $\\Delta C_P \\Delta T$ by $1000$ (`J` $\\to$ `kJ`), getting $-4292\\text{ kJ}$ absurdly!',
          isQuickCore: true,
        },
      ],
      rapidSummary: [
        'Kirchhoff: Δ_r H(T₂) = Δ_r H(T₁) + Δ_r C_P (T₂ − T₁)/1000 (when H is in kJ and C_P in J/K).',
        'If Δ_r C_P = 0, Δ_r H is temperature-independent across T₁ → T₂.',
      ],
    },
  ],
  masterSummary: [
    'Standard Δ_rH° refers to 1 bar pure species at given T (298.15 K) and equals E_a(fwd) − E_a(rev).',
    'Thermochemical equations scale linearly with k, flip signs cleanly on reversal, and depend strictly on physical state (H₂O(l) vs H₂O(g) by 44 kJ) & allotropes.',
    'Kirchhoff’s Equation tracks Δ_r H variation with temperature via Δ_r C_P (watch J vs kJ unit conversion!).',
  ],
  revisionChecklist: [
    'Recite zero-reference allotropes for C (graphite), S (rhombic), P (white), Br₂ (l), and I₂ (s).',
    'Scale and invert Δ_rH across multi-step equations accurately preserving (s/l/g) phase states.',
    'Calculate Δ_rH(T₂) with Kirchhoff’s law converting J to kJ accurately.',
  ],
};
