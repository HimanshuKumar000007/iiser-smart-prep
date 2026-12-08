import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_03_ENZYMES: ChemTopicData = {
  id: 'ch19-topic-03',
  number: 3,
  title: 'Enzymes: Globular Biocatalysts, Specificity & Activation Energy Reduction',
  shortTitle: 'Enzymes',
  priority: 'High',
  estimatedMinutes: 6,
  recommendedModulesLabel: '2 Modules (3.1 – 3.2)',
  syllabusCoverage: [
    'Globular Protein Architecture of Enzymes & Systematic -ase Nomenclature',
    'Substrate & Reaction Specificity (Maltase, Invertase/Sucrase, Urease, Oxidoreductases)',
    'Mechanism: Lowering Activation Energy (Ea) via Alternative Path & Temperature/pH Optima',
  ],
  overviewSummary:
    'Covers enzyme nature as globular proteins, extreme substrate selectivity, cofactor assistance, and thermodynamic/kinetic lowering of activation energy (illustrated by NCERT’s sucrose hydrolysis Ea drop).',
  modules: [
    {
      id: 'mod-19-3-1',
      code: '3.1',
      title: 'Globular Protein Catalysts, `-ase` Naming & Substrate Specificity',
      shortTitle: 'Nature & Specificity',
      priority: 'Core',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Biological reactions proceed smoothly at mild body temperature ($310\\text{ K}$) and physiological pH thanks to biological catalysts called **enzymes**. Nearly **all enzymes are globular proteins** folded to present a precise three-dimensional **active-site cleft** tailored strictly to one substrate geometry (**substrate specificity**, e.g., **maltase** hydrolyses ONLY maltose $\\to 2$ glucose while ignoring lactose or sucrose; **invertase/sucrase** splits sucrose; **urease** decomposes ONLY urea). Enzymes are generally named after the substrate or class of reaction using the suffix **`-ase`** (for example **oxidoreductases** catalyse simultaneous oxidation and reduction). Many enzymes also require a non-protein **cofactor** (inorganic metal ion like $\\ce{Zn^2+}$ or vitamin-derived coenzyme) for full catalytic turnover.',
      tables: [
        {
          title: 'Classic NCERT Enzymes & Selective Substrate Transformations',
          headers: ['Enzyme', 'Substrate', 'Reaction Product', 'Specificity Hallmark'],
          rows: [
            { cells: ['**Maltase**', 'Maltose ($\\alpha$-1,4)', '$2 \\times \\alpha$-D-(+)-Glucose', 'Rejects $\\beta$-1,4 cellulose & sucrose'] },
            { cells: ['**Invertase (Sucrase)**', 'Sucrose', 'D-(+)-Glucose + D-(−)-Fructose', 'Catalyses invert sugar hydrolysis ($+66.5^\\circ \\to -20^\\circ$)'] },
            { cells: ['**Urease**', 'Urea ($\\ce{NH2CONH2}$)', '$2\\;\\ce{NH3} + \\ce{CO2}$', 'Completely inactive even toward methylurea'] },
            { cells: ['**Oxidoreductases**', 'Matched redox pair', 'One substrate oxidised, one reduced', 'Class-named by reaction mechanism'] },
          ],
        },
      ],
      traps: [
        {
          id: 'trap-19-3-1',
          trap: 'Classifying enzymes structurally as fibrous proteins OR assuming enzymes alter reaction equilibrium ($\\Delta G$).',
          correction: 'Enzymes are **globular proteins** (sensitive to denaturation!). Like inorganic catalysts, an enzyme **NEVER shifts equilibrium constant $K$ or overall $\\Delta G$** — it strictly lowers the kinetic **activation barrier ($E_a$)** equally for forward and reverse paths!',
        },
      ],
      rapidSummary: [
        'Virtually all enzymes are **globular proteins** ending in **`-ase`** (named after substrate or reaction type).',
        'Extreme **substrate & stereochemical specificity** stems from chiral 3D active-site binding.',
      ],
    },
    {
      id: 'mod-19-3-2',
      code: '3.2',
      title: 'Activation Energy ($E_a$) Lowering & Thermal/pH Denaturation Sensitivity',
      shortTitle: 'Ea Drop & Activity Lab',
      priority: 'High',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Enzymes accelerate reactions by factors of $10^6–10^{12}$ by furnishing an **alternative reaction pathway of much lower activation energy ($E_a$)** via temporary enzyme–substrate (**ES**) complex formation. NCERT highlights a striking quantitative example for **sucrose hydrolysis**: whereas mineral-acid hydrolysis demands **$E_a = 6.22\\text{ kJ mol}^{-1}$**, catalysis by **sucrase (invertase)** drops the activation barrier all the way to **$2.15\\text{ kJ mol}^{-1}$**! Because catalysis depends strictly on native **$3^\\circ$ active-site geometry**, enzymatic velocity peaks cleanly around physiological temperature (**$\\sim 310\\text{ K}$ / $37\\,^\\circ\\text{C}$**) and optimum pH (**$5–7$** for most enzymes), then plunges sharply above $\\sim 330\\text{ K}$ due to **protein denaturation**.',
      interactiveTool: 'enzyme-biocatalysis-lab',
      formulas: [
        {
          id: 'fm-19-3-2',
          title: 'NCERT Activation Energy ($E_a$) Comparison — Sucrose Hydrolysis',
          latex: 'E_a(\\text{H}^+\\text{ acid path}) = 6.22\\text{ kJ mol}^{-1} \\quad\\longrightarrow\\quad E_a(\\text{Sucrase path}) = 2.15\\text{ kJ mol}^{-1}',
          symbols: 'Alternative ES mechanism slashes $E_a$ without altering $\\Delta H$ or equilibrium yield.',
        },
      ],
      traps: [
        {
          id: 'trap-19-3-2',
          trap: 'Thinking reaction rate rises indefinitely with temperature following pure Arrhenius scaling.',
          correction: 'Once temperature exceeds $\\sim 315–325\\text{ K}$, **thermal denaturation unfolds the globular enzyme’s active site**, causing activity to collapse rapidly to zero!',
        },
      ],
      rapidSummary: [
        'Enzymes lower **$E_a$** cleanly (NCERT: sucrose **$6.22 \\to 2.15\\text{ kJ mol}^{-1}$**) via alternative ES pathway.',
        'Rate shows a bell-shaped optimum around **$\\sim 310\\text{ K}$ & pH $5–7$** before heat/acid denaturation.',
      ],
    },
  ],
  masterSummary: [
    'Enzymes are water-soluble globular protein biocatalysts possessing high substrate specificity.',
    'They lower activation energy Ea (sucrose 6.22 -> 2.15 kJ/mol per NCERT) without altering reaction equilibrium.',
    'Optimum temperature (~310 K) and narrow pH windows guard native 3D active sites against denaturation.',
  ],
  revisionChecklist: [
    'Match maltase, invertase, urease, and oxidoreductases to their exact substrates/reactions.',
    'Quote NCERT activation energies for acid vs sucrase hydrolysis and explain why overheating kills enzymatic turnover.',
  ],
};
