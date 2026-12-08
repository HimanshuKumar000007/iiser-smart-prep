import { ChemTopicData } from '../../../shared/chem-revision/types';

export const TOPIC_06_PERCENTAGE: ChemTopicData = {
  id: 'chem-ch1-topic-06',
  number: 6,
  title: 'Percentage Composition',
  shortTitle: 'Percentage Comp.',
  priority: 'High',
  estimatedMinutes: 18,
  syllabusCoverage: [
    'Mass percentage derivation %X = (a_x A_x / M) × 100',
    'Complete composition calculations (H2O, CO2, Glucose, CaCO3, H2SO4, Al2(SO4)3)',
    'Hydrated salts & water of crystallization (CuSO4·5H2O)',
    'Percentage purity vs. elemental mass percentage',
    'Reverse element-mass & missing-percentage problems',
    'Validated interactive chemical composition analyzer',
  ],
  overviewSummary:
    'Elemental mass percentage quantifies the exact mass contribution of each element inside one mole of a pure compound. Never confuse elemental mass percentage with atom-count percentage or with sample percentage purity of an impure bulk mineral.',
  modules: [
    {
      id: 'c1-t6-m1',
      code: '6.1',
      title: 'Mass Percentage of an Element',
      shortTitle: 'Mass Percentage',
      priority: 'High',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        String.raw`In one mole of a pure compound of molar mass $M$, an element $X$ occurring with subscript $a_X$ and atomic mass $A_X$ contributes mass $a_X A_X$, so its mass percentage is $(a_X A_X / M) \times 100$. All elemental mass percentages sum strictly to $100\%$ (up to decimal rounding).`,
      formulas: [
        {
          id: 't6-m1-pct',
          title: 'Elemental Mass Percentage Formula',
          latex: String.raw`\%\,X = \frac{\text{Mass of } X \text{ in } 1\,\mathrm{mol}\text{ compound}}{\text{Molar mass } M} \times 100 = \frac{a_X A_X}{M} \times 100`,
          symbols: String.raw`$a_X$: stoichiometric count of element $X$ per formula entity; $A_X$: atomic mass; $M$: molar mass`,
          units: String.raw`Dimensionless percentage ($\%$, sum $= 100\%$)`,
          commonMistake: String.raw`Reporting atom-count percentage (in $\ce{H2O}$, H is $2/3 = 66.7\%$ by atoms!) instead of mass percentage ($2/18 = 11.11\%$).`,
        },
      ],
    },
    {
      id: 'c1-t6-m2',
      code: '6.2',
      title: 'Benchmark Percentage Composition Calculations',
      shortTitle: 'Standard Compounds',
      priority: 'High',
      estimatedMinutes: 4,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Rapid recall benchmarks for H₂O, CO₂, Glucose (C₆H₁₂O₆), CaCO₃, H₂SO₄, and Al₂(SO₄)₃ accelerate stoichiometry and empirical cross-checks.',
      workedExamples: [
        {
          id: 't6-ex-1',
          title: 'Water (H₂O) & Carbon Dioxide (CO₂)',
          prompt: String.raw`Compute elemental mass percentages in $\ce{H2O}$ ($M=18$) and $\ce{CO2}$ ($M=44$).`,
          steps: [
            String.raw`In $\ce{H2O}$: $\% \mathrm{H} = \frac{2}{18}\times 100 \approx 11.11\%$; $\% \mathrm{O} = \frac{16}{18}\times 100 \approx 88.89\%$ (sum $= 100\%$).`,
            String.raw`In $\ce{CO2}$: $\% \mathrm{C} = \frac{12}{44}\times 100 \approx 27.27\%$; $\% \mathrm{O} = \frac{32}{44}\times 100 \approx 72.73\%$ (sum $= 100\%$).`,
          ],
          finalAnswerLatex: String.raw`\ce{H2O}: (11.11\%\,\mathrm{H},\,88.89\%\,\mathrm{O}); \qquad \ce{CO2}: (27.27\%\,\mathrm{C},\,72.73\%\,\mathrm{O})`,
          takeaway: 'Notice heavy oxygen dominates water by mass (88.89%) even though hydrogen has twice as many atoms!',
          isQuickCore: true,
        },
        {
          id: 't6-ex-2',
          title: 'Glucose, Calcium Carbonate, Sulfuric Acid & Aluminium Sulfate',
          prompt: String.raw`Calculate full mass % compositions for $\ce{C6H12O6}$ ($180$), $\ce{CaCO3}$ ($100$), $\ce{H2SO4}$ ($98$), and $\ce{Al2(SO4)3}$ ($342$).`,
          steps: [
            String.raw`$\ce{C6H12O6}$: $\% \mathrm{C} = \frac{72}{180}\times 100 = 40.00\%$, $\% \mathrm{H} = \frac{12}{180}\times 100 \approx 6.67\%$, $\% \mathrm{O} = \frac{96}{180}\times 100 \approx 53.33\%$.`,
            String.raw`$\ce{CaCO3}$ ($M=100$): $\% \mathrm{Ca}=40\%$, $\% \mathrm{C}=12\%$, $\% \mathrm{O}=48\%$.`,
            String.raw`$\ce{H2SO4}$ ($M=98$): $\% \mathrm{H} = \frac{2}{98}\times 100 \approx 2.04\%$, $\% \mathrm{S} = \frac{32}{98}\times 100 \approx 32.65\%$, $\% \mathrm{O} = \frac{64}{98}\times 100 \approx 65.31\%$.`,
            String.raw`$\ce{Al2(SO4)3}$ ($M=342$): $\% \mathrm{Al} = \frac{54}{342}\times 100 \approx 15.79\%$, $\% \mathrm{S} = \frac{96}{342}\times 100 \approx 28.07\%$, $\% \mathrm{O} = \frac{192}{342}\times 100 \approx 56.14\%$.`,
          ],
          finalAnswerLatex: String.raw`\text{Glucose: } 40\%\,\mathrm{C},\; 6.67\%\,\mathrm{H},\; 53.33\%\,\mathrm{O}; \quad \ce{CaCO3}: 40\%\,\mathrm{Ca},\,12\%\,\mathrm{C},\,48\%\,\mathrm{O}`,
          takeaway: 'Every compound with empirical formula CH₂O (formaldehyde, acetic acid, glucose) shares IDENTICAL 40% C, 6.67% H, 53.33% O!',
        },
      ],
    },
    {
      id: 'c1-t6-m3',
      code: '6.3',
      title: 'Percentage Composition of Hydrated Salts',
      shortTitle: 'Hydrated Salts',
      priority: 'High',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Water of crystallization consists of fixed stoichiometric water molecules trapped in an ionic crystal lattice (e.g., $\\ce{CuSO4.5H2O}$). Hydration mass must be counted in BOTH the numerator ($x \\times 18$) and denominator (total hydrated formula mass).',
      workedExamples: [
        {
          id: 't6-ex-3',
          title: 'Water of Crystallization Percentage in CuSO₄·5H₂O',
          prompt: String.raw`For blue vitriol $\ce{CuSO4.5H2O}$ ($\mathrm{Cu}=63.5,\,\mathrm{S}=32,\,\mathrm{O}=16,\,\mathrm{H}=1$), find % water and % anhydrous salt.`,
          steps: [
            String.raw`Anhydrous $\ce{CuSO4} = 63.5 + 32 + 64 = 159.5\,\mathrm{g\,mol^{-1}}$; $5\,\ce{H2O} = 5 \times 18 = 90\,\mathrm{g\,mol^{-1}}$.`,
            String.raw`Total hydrated formula mass $= 159.5 + 90 = 249.5\,\mathrm{g\,mol^{-1}}$.`,
            String.raw`$\ce{H2O}\% = \frac{90}{249.5}\times 100 \approx 36.07\%$; Anhydrous $\ce{CuSO4}\% = \frac{159.5}{249.5}\times 100 \approx 63.93\%$.`,
          ],
          finalAnswerLatex: String.raw`\%\,\ce{H2O} = \boxed{36.07\%}, \qquad \%\,\text{Anhydrous }\ce{CuSO4} = \boxed{63.93\%}`,
          takeaway: 'When calculating elemental % oxygen inside CuSO₄·5H₂O, include all 4 + 5 = 9 O atoms!',
          isQuickCore: true,
        },
      ],
    },
    {
      id: 'c1-t6-m4',
      code: '6.4',
      title: 'Percentage Purity (Stoichiometry Supporting Extension)',
      shortTitle: 'Percentage Purity',
      priority: 'High',
      estimatedMinutes: 3,
      syllabusTag: 'IISER Extension',
      isExtension: true,
      conceptSnapshot:
        'Minerals and commercial reagents contain inert gangue or impurities. Percentage purity gives the mass percentage of active pure compound inside the bulk sample — strictly distinct from elemental mass percentage inside a pure formula.',
      formulas: [
        {
          id: 't6-m4-purity',
          title: 'Sample Percentage Purity',
          latex: String.raw`\%\,\text{Purity} = \frac{m_{\text{pure substance}}}{m_{\text{total sample}}} \times 100 \implies m_{\text{pure}} = m_{\text{sample}} \times \frac{\%\,\text{Purity}}{100}`,
          commonMistake: 'Confusing 80% pure limestone (impure bulk rock) with 80% Ca in a formula.',
        },
      ],
      workedExamples: [
        {
          id: 't6-ex-4',
          title: 'Active Iron(III) Oxide in Haematite Ore',
          prompt: String.raw`A $500\text{ g}$ haematite ore sample has $70\%$ purity of $\ce{Fe2O3}$ ($M=160$). Calculate the pure $\ce{Fe2O3}$ mass and pure elemental iron ($\mathrm{Fe}$) recoverable.`,
          steps: [
            String.raw`Pure $\ce{Fe2O3}$ in ore $= 500 \times \frac{70}{100} = 350\text{ g}$.`,
            String.raw`Mass fraction of Fe inside $\ce{Fe2O3} = \frac{2 \times 56}{160} = \frac{112}{160} = 0.70$ (i.e. $70\%$).`,
            String.raw`Recoverable pure iron $= 350 \times 0.70 = 245\text{ g}$.`,
          ],
          finalAnswerLatex: String.raw`m_{\text{pure }\ce{Fe2O3}} = \boxed{350\text{ g}}, \qquad m_{\mathrm{Fe}} = \boxed{245\text{ g}}`,
          takeaway: 'Apply sample % purity first to isolate pure compound mass, then multiply by elemental mass fraction.',
        },
      ],
    },
    {
      id: 'c1-t6-m5',
      code: '6.5',
      title: 'Reverse Percentage Calculations',
      shortTitle: 'Reverse % Problems',
      priority: 'High',
      estimatedMinutes: 3,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'IISER questions frequently reverse percentage composition: finding minimum molar mass of an enzyme/hemoglobin from trace element %, or finding compound sample mass required to supply a target elemental mass.',
      workedExamples: [
        {
          id: 't6-ex-5',
          title: 'Minimum Molar Mass from Trace Sulfur Content',
          prompt: String.raw`Insulin contains $3.4\%$ sulfur by mass. Estimate the minimum possible molar mass of insulin ($A_{\mathrm{S}} = 32$).`,
          steps: [
            String.raw`Minimum molar mass requires at least $1$ sulfur atom ($32\text{ g/mol}$) per insulin molecule!`,
            String.raw`$3.4 = \frac{32}{M_{\min}} \times 100 \implies M_{\min} = \frac{3200}{3.4} \approx 941.2\text{ g/mol}$.`,
          ],
          finalAnswerLatex: String.raw`M_{\min} \approx \boxed{941.2\text{ g mol}^{-1}}`,
          takeaway: 'Set atom subscript $a_X = 1$ (least whole integer!) whenever asked for MINIMUM molecular mass.',
          isQuickCore: true,
        },
        {
          id: 't6-ex-6',
          title: 'Required Fertilizer Mass for Nitrogen Delivery',
          prompt: String.raw`How many grams of pure urea ($\ce{CO(NH2)2}$, $M = 60$) are needed to supply $56\text{ g}$ of nitrogen?`,
          steps: [
            String.raw`In $60\text{ g}$ urea there are $2 \times 14 = 28\text{ g}$ of N ($\%\mathrm{N} = 28/60 = 46.67\%$).`,
            String.raw`Required urea mass $= 56 \times \frac{60}{28} = 120\text{ g}$.`,
          ],
          finalAnswerLatex: String.raw`m_{\text{urea}} = \boxed{120\text{ g}}`,
          takeaway: String.raw`Mass ratio $M_{\text{compound}} / m_{X,\,\text{molar}}$ converts desired element mass directly back to compound mass.`,
        },
      ],
    },
    {
      id: 'c1-t6-m6',
      code: '6.6',
      title: 'Interactive Composition Analyzer',
      shortTitle: 'Composition Analyzer',
      priority: 'High',
      estimatedMinutes: 2,
      syllabusTag: 'NCERT Core',
      conceptSnapshot:
        'Test custom chemical formulas, compare mass percentage versus atom-count percentage, and inspect hydrated water mass fractions interactively.',
      interactiveTool: 'elemental-composition-analyzer',
    },
  ],
  masterSummary: [
    String.raw`Elemental Mass $\% = \frac{a_X A_X}{M} \times 100$; all elemental mass % sum to $100\%$.`,
    String.raw`Water $= 11.11\%\text{ H}, 88.89\%\text{ O}$; CO₂ $= 27.27\%\text{ C}, 72.73\%\text{ O}$; Glucose $= 40\%\text{ C}, 6.67\%\text{ H}, 53.33\%\text{ O}$.`,
    String.raw`Minimum molar mass from trace %: assume $1$ atom of trace element per molecule ($M_{\min} = 100 A_X / \%_X$).`,
    String.raw`Percentage purity applies to bulk sample mixtures; elemental mass % applies to a single pure formula.`,
  ],
  revisionChecklist: [
    'Can distinguish elemental mass % from atom-count % without mixing them up.',
    'Can compute water of crystallization % in hydrates like CuSO₄·5H₂O.',
    'Can solve minimum molar mass and pure-compound-from-ore problems rapidly.',
  ],
};
