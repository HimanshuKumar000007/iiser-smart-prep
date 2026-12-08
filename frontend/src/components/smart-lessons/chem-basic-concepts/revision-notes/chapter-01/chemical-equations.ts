import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_08_EQUATIONS: ChemTopicData = {
  id: 'chem-ch1-topic-08',
  number: 8,
  title: 'Chemical Equations',
  shortTitle: 'Chemical Equations',
  priority: 'High',
  estimatedMinutes: 20,
  syllabusCoverage: [
    'Symbolic representation, physical states, arrows, catalysts & conditions',
    'Conservation of atoms & net electric charge; coefficients vs. subscripts',
    'Step-by-step inspection & algebraic balancing',
    'General hydrocarbon & oxygenate combustion equations',
    'Quantitative interpretation: particle/mole/gas-volume vs. mass ratios',
    'Net ionic equations & spectator ions extension',
    'Interactive chemical equation balancer',
  ],
  overviewSummary:
    'A balanced chemical equation encodes both qualitative chemical identity (fixed molecular/lattice formulas) and quantitative atomic & charge conservation (adjustable stoichiometric coefficients). Coefficients give direct mole and ideal-gas volume ratios — NEVER direct mass ratios.',
  modules: [
    {
      id: 'c1-t8-m1',
      code: '8.1',
      title: 'Meaning and Representation of Chemical Equations',
      shortTitle: 'Equation Notation',
      priority: 'Core',
      estimatedMinutes: 2,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'A chemical equation represents reactants (LHS) transforming into products (RHS) via single forward arrows ($\\rightarrow$), reversible equilibrium double arrows ($\\rightleftharpoons$), physical-state labels $(s), (l), (g), (aq)$, and catalyst/thermal conditions placed over the arrow.',
      chemicalEquations: [
        {
          id: 't8-m1-eq',
          title: 'Catalyzed Haber–Bosch Equilibrium Annotation',
          ce: String.raw`\ce{N2(g) + 3H2(g) <=>[Fe / Mo,\; \Delta,\; 200\,atm] 2NH3(g)}`,
          note: '$(s)$ = solid, $(l)$ = liquid, $(g)$ = gas, $(aq)$ = aqueous solution in water; $\\Delta$ denotes heating.',
        },
      ],
    },
    {
      id: 'c1-t8-m2',
      code: '8.2',
      title: 'Atom Conservation, Charge Conservation & Subscripts vs. Coefficients',
      shortTitle: 'Coeff vs Subscript',
      priority: 'High',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Every element must have equal atom counts on LHS and RHS, and ionic equations must preserve identical net electric charge. Balance equations ONLY by adjusting **leading coefficients**, NEVER by altering formula subscripts.',
      diagrams: ['coeff-vs-subscript-stoich'],
      traps: [
        {
          id: 't8-m2-trap1',
          trap: String.raw`Balancing $\ce{H2 + O2 -> H2O}$ by modifying the product subscript to $\ce{H2O2}$.`,
          correction: String.raw`Changing $\ce{H2O}$ (water) to $\ce{H2O2}$ (hydrogen peroxide) fabricates an entirely different reactive chemical species! Always keep subscripts fixed and write $\ce{2H2 + O2 -> 2H2O}$.`,
        },
      ],
    },
    {
      id: 'c1-t8-m3',
      code: '8.3',
      title: 'Systematic Step-by-Step Balancing Method',
      shortTitle: 'Balancing Equations',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Systematic balancing sequence: (1) Leave free elemental species (like $\\ce{O2, H2, Fe}$) for last, (2) keep conserved polyatomic ions intact across both sides, (3) clear any fractional half-coefficients by multiplying the entire equation by 2, and (4) audit every element.',
      chemicalEquations: [
        { id: 't8-m3-1', title: 'Water Formation', ce: String.raw`\ce{2H2(g) + O2(g) -> 2H2O(l)}` },
        { id: 't8-m3-2', title: 'Ammonia Synthesis', ce: String.raw`\ce{N2(g) + 3H2(g) -> 2NH3(g)}` },
        { id: 't8-m3-3', title: 'Methane Combustion', ce: String.raw`\ce{CH4(g) + 2O2(g) -> CO2(g) + 2H2O(g)}` },
        { id: 't8-m3-4', title: 'Iron Oxidation', ce: String.raw`\ce{4Fe(s) + 3O2(g) -> 2Fe2O3(s)}`, note: String.raw`Clear fractional $2\,\ce{Fe} + \frac{3}{2}\,\ce{O2} \to \ce{Fe2O3}$ by $\times 2$.` },
        { id: 't8-m3-5', title: 'Aluminium Oxidation', ce: String.raw`\ce{4Al(s) + 3O2(g) -> 2Al2O3(s)}` },
        { id: 't8-m3-6', title: 'Limestone Thermal Calcination', ce: String.raw`\ce{CaCO3(s) ->[\Delta] CaO(s) + CO2(g)}` },
      ],
    },
    {
      id: 'c1-t8-m4',
      code: '8.4',
      title: 'General Hydrocarbon & Oxygenate Combustion Equations',
      shortTitle: 'Combustion Formulae',
      priority: 'Very High',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'For complete combustion in sufficient oxygen yielding exclusively $\\ce{CO2}$ and $\\ce{H2O}$: balance C first ($x$), then H ($y/2$), and finally solve O₂ coefficient.',
      formulas: [
        {
          id: 't8-m4-hc',
          title: 'Complete Hydrocarbon Combustion Formula',
          latex: String.raw`\ce{C_{\mathit{x}}H_{\mathit{y}}} + \left(x + \frac{y}{4}\right)\ce{O2 ->} \; x\,\ce{CO2} + \frac{y}{2}\,\ce{H2O}`,
          condition: 'Complete combustion to CO₂ and H₂O (insufficient O₂ forms CO/C soot).',
        },
        {
          id: 't8-m4-cho',
          title: 'Oxygenated Organic Combustion (Alcohols / Acids)',
          latex: String.raw`\ce{C_{\mathit{x}}H_{\mathit{y}}O_{\mathit{z}}} + \left(x + \frac{y}{4} - \frac{z}{2}\right)\ce{O2 ->} \; x\,\ce{CO2} + \frac{y}{2}\,\ce{H2O}`,
          commonMistake: String.raw`Forgetting to subtract $\frac{z}{2}$ contributed by internal oxygen in alcohols like ethanol ($\ce{C2H5OH}$)!`,
        },
      ],
      workedExamples: [
        {
          id: 't8-ex-1',
          title: 'Balancing Propane & Ethanol Combustion Rapidly',
          prompt: String.raw`Balance the complete combustion of (a) propane ($\ce{C3H8}$) and (b) ethanol ($\ce{C2H6O}$).`,
          steps: [
            String.raw`Propane ($x=3, y=8$): $\ce{O2}$ coeff $= 3 + 8/4 = 5 \implies \ce{C3H8 + 5O2 -> 3CO2 + 4H2O}$.`,
            String.raw`Ethanol ($x=2, y=6, z=1$): $\ce{O2}$ coeff $= 2 + 6/4 - 1/2 = 3 \implies \ce{C2H5OH + 3O2 -> 2CO2 + 3H2O}$.`,
          ],
          finalAnswerLatex: String.raw`\ce{C3H8 + 5O2 -> 3CO2 + 4H2O}; \qquad \ce{C2H5OH + 3O2 -> 2CO2 + 3H2O}`,
          takeaway: 'Knowing the $x + y/4 - z/2$ formula solves eudiometry & combustion stoichiometry in 3 seconds.',
          isQuickCore: true,
        },
      ],
    },
    {
      id: 'c1-t8-m5',
      code: '8.5',
      title: 'Quantitative Interpretation: Mole/Volume Ratios vs. Mass Ratios',
      shortTitle: 'Quantitative Ratios',
      priority: 'High',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Stoichiometric coefficients represent relative **numbers of entities (molecules/formula units)**, **mole ratios**, and **ideal-gas volume ratios** at constant $T, P$. They NEVER directly equal mass ratios because reactant and product molar masses differ.',
      tables: [
        {
          title: String.raw`Quantitative Decoding of $\ce{N2(g) + 3H2(g) -> 2NH3(g)}$`,
          headers: ['Quantity', String.raw`Nitrogen ($\ce{N2}$)`, String.raw`Hydrogen ($\ce{H2}$)`, String.raw`Ammonia ($\ce{NH3}$)`, 'Ratio'],
          rows: [
            { cells: ['Molecules', '$1$ molecule', '$3$ molecules', '$2$ molecules', '$1 : 3 : 2$'] },
            { cells: ['Moles', '$1\\text{ mol}$', '$3\\text{ mol}$', '$2\\text{ mol}$', '$1 : 3 : 2$'] },
            { cells: ['Gas Volume (const $T,P$)', '$22.4\\text{ L}$ (STP)', '$67.2\\text{ L}$', '$44.8\\text{ L}$', '$1 : 3 : 2$'] },
            { cells: ['Mass ($m = nM$)', '$28\\text{ g}$', '$6\\text{ g}$', '$34\\text{ g}$', '$14 : 3 : 17$ ($\\neq 1:3:2$!)'] },
          ],
        },
      ],
    },
    {
      id: 'c1-t8-m6',
      code: '8.6',
      title: 'Ionic Equations and Spectator Ions (Extension)',
      shortTitle: 'Ionic Equations',
      priority: 'Core',
      estimatedMinutes: 2,
      syllabusTag: 'IISER Extension',
      isExtension: true,
      conceptSnapshot:
        'In aqueous precipitation reactions, soluble strong electrolytes dissociate into free ions. Canceling unchanged spectator ions yields the **net ionic equation**, which must balance BOTH atom counts and total net electric charge.',
      chemicalEquations: [
        {
          id: 't8-m6-1',
          title: 'Molecular → Complete Ionic → Net Ionic Precipitation',
          ce: String.raw`\text{Net Ionic: }\ce{Ag+(aq) + Cl-(aq) -> AgCl(s)} \quad (\text{Spectators }\ce{Na+, NO3-}\text{ canceled})`,
          note: 'LHS charge $= (+1) + (-1) = 0$; RHS charge $= 0$. Atoms & charge conserved.',
        },
      ],
    },
    {
      id: 'c1-t8-m7',
      code: '8.7',
      title: 'Interactive Chemical Equation Balancer',
      shortTitle: 'Equation Balancer',
      priority: 'High',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Audit element counts, ionic net charge balance, and simplest whole-number coefficient ratios interactively.',
      interactiveTool: 'chemical-equation-balancer',
    },
  ],
  masterSummary: [
    'Coefficients alter entity quantities (moles, molecules, ideal gas volumes); subscripts define chemical formula identity and must stay untouched.',
    'General combustion: $x + y/4 - z/2$ moles $\\ce{O2}$ per mole $\\text{C}_x\\text{H}_y\\text{O}_z$.',
    'Coefficient ratios equal mole & gas-volume ratios at constant $T,P$ — multiply by molar mass $M_i$ to get mass ratios.',
  ],
  revisionChecklist: [
    'Can balance oxidation, synthesis, and hydrocarbon/alcohol combustion equations rapidly.',
    'Never attempts to convert coefficient ratios directly into gram ratios without $M_i$.',
    'Verifies both elemental atom count AND net electric charge in ionic equations.',
  ],
};
